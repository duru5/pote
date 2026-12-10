// Smart reminders. Run every hour by .github/workflows/nudge.yml; most runs decide to stay quiet.
// Secrets: VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION. Variables: KEY_EXPIRES (YYYY-MM-DD), POTE_GIST (optional).
//
// Each day it picks (at most) 2 reminder hours:
//   - the hours you respond to most (tapped it, or practised within 90 min), learned from the app's status gist
//   - about 1 day in 4, the second slot explores a new hour, so it keeps learning
// and it stays quiet on days you've already practised. Without POTE_GIST it falls back to 8h and 18h.
// Separately, every hour from 7h to 22h it sends the "Mot de l'heure" (same word the app shows),
// unless it's switched off in Réglages or reminders are paused.
import * as webpush from 'web-push';
import { SAY, SLANG, PHRASES } from '../js/content.js';
import { wordOfHour, FIRST, LAST } from '../js/wordhour.js';

const env = process.env;
// The hourly timer (cron-job.org) starts the job through workflow_dispatch with source=timer; that's a
// normal hourly run. A dispatch without it (the Run button on GitHub) is a manual test: sends right away.
const FORCE = env.GITHUB_EVENT_NAME === 'workflow_dispatch' && env.TRIGGER_SOURCE !== 'timer';
const DEFAULT_TZ = 'America/Los_Angeles';
const WINDOW = [8, 21];            // never before 8h or after 21h local
const PER_DAY = 2, MIN_GAP = 4;    // at most 2 reminders, at least 4 h apart
const DEFAULTS = [8, 18];

// ---------- status from the phone (secret gist written by the app)
async function getStatus() {
  if (!env.POTE_GIST) return null;
  // 1) API (exact, may be rate-limited on shared runners)  2) raw file (CDN, can lag ~5 min)
  try {
    const r = await fetch(`https://api.github.com/gists/${env.POTE_GIST}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (r.ok) { const f = (await r.json()).files['pote-status.json']; return JSON.parse(f.truncated ? await (await fetch(f.raw_url)).text() : f.content); }
    console.log('gist api', r.status);
  } catch (e) { console.log('gist api error', e.message); }
  try {
    const owner = env.GITHUB_REPOSITORY_OWNER || 'me';
    const r = await fetch(`https://gist.githubusercontent.com/${owner}/${env.POTE_GIST}/raw/pote-status.json?t=${Date.now()}`);
    if (r.ok) return JSON.parse(await r.text());
    console.log('gist raw', r.status);
  } catch (e) { console.log('gist raw error', e.message); }
  return null;
}

// ---------- local time helpers
const localParts = (tz, d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: +p.hour };
};
// Deterministic per day, so every hourly run agrees on today's plan.
const seeded = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };

export function plan(status, date) {
  const rnd = seeded(date);
  const recv = status?.recv || {}, open = status?.open || {};
  const hours = []; for (let h = WINDOW[0]; h <= WINDOW[1]; h++) hours.push(h);
  // Response rate with a gentle prior (defaults start a little ahead).
  const score = h => ((open[h] || 0) + (DEFAULTS.includes(h) ? 1.2 : 0.8)) / ((recv[h] || 0) + 2);
  const ranked = hours.slice().sort((a, b) => score(b) - score(a) || a - b);
  const picked = [];
  for (const h of ranked) { if (picked.every(p => Math.abs(p - h) >= MIN_GAP)) picked.push(h); if (picked.length === PER_DAY) break; }
  const explore = status && rnd() < 0.25;
  if (explore) {
    const options = hours.filter(h => !picked.includes(h) && Math.abs(h - picked[0]) >= MIN_GAP);
    if (options.length) picked[1] = options[Math.floor(rnd() * options.length)];
  }
  return { slots: picked.sort((a, b) => a - b), explore, scores: Object.fromEntries(hours.map(h => [h, +score(h).toFixed(2)])) };
}

// ---------- what to say
const pick = a => a[Math.floor(Math.random() * a.length)];
function message(hour, status, isLast) {
  const due = status?.due || 0;
  if (due >= 8) return { body: `${due} cartes à revoir. 2 minutes et c'est réglé.`, url: './#/session/2' };
  const opts = [];
  const s = pick(SAY.filter(x => x.lvl <= 2)); opts.push({ body: `Comment on dit « ${s.en} » ?`, url: './#/drill/say' });
  const w = pick([...SLANG.filter(x => x.reg <= 3), ...PHRASES]); opts.push({ body: `« ${w.fr} », tu connais ? 30 secondes.`, url: './#/drill/new' });
  opts.push({ body: 'Verb gym : 60 secondes, combien de verbes ?', url: './#/verbs/go' });
  if (hour < 12) opts.push({ body: "Un mot d'argot avec ton café ? ☕", url: './#/drill/new' });
  if (hour >= 17) opts.push({ body: 'Raconte ta journée en 2 phrases. Je corrige.', url: './#/journal' }, { body: "Pas encore de français aujourd'hui. 2 minutes ?", url: './#/session/2' });
  if (due >= 3) opts.push({ body: `${due} cartes t'attendent. 2 minutes chrono.`, url: './#/session/2' });
  return pick(isLast ? opts.slice(-2) : opts);
}

// API key expiry heads-up (repo variable KEY_EXPIRES), on the first reminder of the day.
function keyNotice(date) {
  const K = env.KEY_EXPIRES;
  if (!K || !/^\d{4}-\d{2}-\d{2}$/.test(K)) return null;
  const days = Math.round((Date.parse(K) - Date.parse(date)) / 864e5);
  if (days > 5) return null;
  const body = days < 0 ? 'Ta clé API Claude a expiré. Crée-en une nouvelle sur platform.claude.com (et mets à jour KEY_EXPIRES).'
    : days === 0 ? "Ta clé API Claude expire aujourd'hui ! Pense à en créer une nouvelle."
    : `Ta clé API Claude expire dans ${days} jour${days > 1 ? 's' : ''}. Pense à la renouveler.`;
  return { body, url: './#/settings', tag: 'pote-key' };
}

// Only the first run of each hour does anything: the timer fires at :01, GitHub's own schedule (:20)
// is a backup that stays quiet when the timer already ran.
const OFFSET = 0;
const ghApi = path => fetch(`https://api.github.com/repos/${env.GITHUB_REPOSITORY}${path}`, { headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${env.GITHUB_TOKEN}` } });
// When this run was scheduled (it may start minutes later).
async function runCreated() {
  try { if (env.GITHUB_TOKEN && env.GITHUB_RUN_ID) { const r = await ghApi(`/actions/runs/${env.GITHUB_RUN_ID}`); if (r.ok) return Date.parse((await r.json()).created_at); } } catch {}
  return Date.now();
}
async function earlierRunThisHour(slotMs) {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) return false;
  try {
    const since = new Date(slotMs + OFFSET).toISOString().slice(0, 19) + 'Z';
    const r = await ghApi(`/actions/workflows/nudge.yml/runs?per_page=30&created=%3E%3D${since}`);
    if (!r.ok) { console.log('runs api', r.status); return false; }
    const mine = +env.GITHUB_RUN_ID;
    return (await r.json()).workflow_runs.some(x => x.id < mine && Math.floor((Date.parse(x.created_at) - OFFSET) / 36e5) * 36e5 === slotMs && !['failure', 'cancelled', 'startup_failure'].includes(x.conclusion));
  } catch (e) { console.log('runs api error', e.message); return false; }
}

// ---------- main
if (import.meta.url === `file://${process.argv[1]}`) {
  if (!env.VAPID_PUBLIC || !env.VAPID_PRIVATE || !env.PUSH_SUBSCRIPTION) { console.log('Push secrets not set yet; skipping.'); process.exit(0); }
  const status = await getStatus();
  const tz = status?.tz || DEFAULT_TZ;
  // A run belongs to the hour it was created in (it may start a few minutes later).
  const slotMs = Math.floor((await runCreated() - OFFSET) / 36e5) * 36e5;
  const { date, hour } = localParts(tz, new Date(FORCE ? Date.now() : slotMs + OFFSET));
  if (!FORCE && await earlierRunThisHour(slotMs)) { console.log('An earlier run already handled this hour. Quiet.'); process.exit(0); }
  const p = plan(status, date);
  const practicedToday = !!status?.practiced?.includes(date);
  const stale = status ? Math.round((Date.now() - status.updated) / 36e5) : null;
  console.log(JSON.stringify({ date, hour, tz, slots: p.slots, explore: p.explore, practicedToday, paused: !!status?.paused, statusAgeHours: stale, scores: p.scores }));

  webpush.setVapidDetails(env.VAPID_SUBJECT || 'mailto:pote-app@example.com', env.VAPID_PUBLIC, env.VAPID_PRIVATE);
  const send = (n, ttl) => webpush.sendNotification(JSON.parse(env.PUSH_SUBSCRIPTION), JSON.stringify({ title: 'Pote', ...n }), { TTL: ttl });

  // 1) Mot de l'heure. Expires before the next one so a late phone never shows a stale word.
  if (FORCE || (hour >= FIRST && hour <= LAST && status?.wordHour !== false && !status?.paused)) {
    const w = wordOfHour(date, hour, status?.slang);
    await send({ title: `Mot de l'heure · ${w.slot.hour}h`, body: `${w.fr} : ${w.en}`, url: './#/', tag: 'pote-word', kind: 'word' }, 3000);
    console.log('word:', w.fr);
  } else console.log('No word this hour.');

  // 2) Reminder, on today's reminder hours only.
  let why = '';
  if (!FORCE) {
    const key = hour === p.slots[0] ? keyNotice(date) : null;
    if (!p.slots.includes(hour)) why = 'Not a reminder hour.';
    else if (status?.paused) why = 'Paused from the app.';
    else if (practicedToday && !key) why = 'Already practised today.';
  }
  if (why) { console.log(why, 'No reminder.'); process.exit(0); }
  const n = (hour === p.slots[0] || FORCE ? keyNotice(date) : null) || { ...message(hour, status, hour === p.slots[p.slots.length - 1]), kind: 'nudge' };
  await send({ slot: hour, ...n }, 3600);
  console.log('sent:', n.body);
}
