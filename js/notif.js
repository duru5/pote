// Smarter reminders: the phone tells the reminder job (GitHub Actions) what it needs to know,
// through a secret GitHub gist that only holds this tiny status (no words, no journal, no keys):
//   - which days you practised (so it skips days you already did something)
//   - which hours you actually respond to (so it learns your times)
//   - how many cards are due
// The service worker also gets a "prompt" (a card you're learning) so a notification can ask
// you something real, e.g. « Comment on dit "I'm down" ? ». That one never leaves the phone.
import { S, update, today, dueCards } from './store.js';
import { streak } from './progress.js';

const META = 'pote-meta';           // Cache Storage bucket shared with the service worker
const RESPOND_WINDOW = 90 * 60000;  // practising within 90 min of a reminder counts as a response

async function readMeta(key) {
  try { const r = await (await caches.open(META)).match('/meta/' + key); return r ? await r.json() : null; } catch { return null; }
}
async function writeMeta(key, val) {
  try { await (await caches.open(META)).put('/meta/' + key, new Response(JSON.stringify(val), { headers: { 'content-type': 'application/json' } })); } catch {}
}

// Fold what the service worker logged (reminders received / tapped) into the app's stats.
export async function collect() {
  const log = await readMeta('log');
  if (!log || !log.length) return;
  update(s => {
    const n = s.notif = s.notif || { recv: {}, open: {}, last: null };
    for (const e of log) {
      const h = String(e.slot ?? new Date(e.ts).getHours());
      if (e.type === 'recv') { n.recv[h] = (n.recv[h] || 0) + 1; if (!n.last || e.ts > n.last.ts) n.last = { ts: e.ts, slot: h, done: false }; }
      if (e.type === 'open' && n.last && n.last.slot === h && !n.last.done) { n.open[h] = (n.open[h] || 0) + 1; n.last.done = true; }
    }
  });
  await writeMeta('log', []);
}
// Called when you do any activity: practising soon after a reminder counts as responding to it.
export function onPractice() {
  const n = S().notif;
  if (n && n.last && !n.last.done && Date.now() - n.last.ts < RESPOND_WINDOW) {
    update(s => { s.notif.open[s.notif.last.slot] = (s.notif.open[s.notif.last.slot] || 0) + 1; s.notif.last.done = true; });
  }
  schedule(true);
}

// Can this phone receive notifications, and when did the last one arrive? (Réglages)
export async function health() {
  const last = await readMeta('lastpush');
  if (!('Notification' in window) || !('serviceWorker' in navigator)) return { ok: false, last, why: 'Las notificaciones solo funcionan con la app instalada en la pantalla de inicio.' };
  if (Notification.permission !== 'granted') return { ok: false, last, why: 'Las notificaciones de Pote están apagadas en este teléfono. Ajustes del iPhone → Notificaciones → Pote.' };
  const reg = await navigator.serviceWorker.getRegistration(), sub = await reg?.pushManager?.getSubscription();
  if (!sub) return { ok: false, last, why: 'Este teléfono perdió su conexión con los recordatorios. Toca «Activer les rappels» y copia el código nuevo en GitHub (PUSH_SUBSCRIPTION).' };
  return { ok: true, last };
}

// A real question for the next notification: a card you're learning to say.
async function writePrompt() {
  const c = dueCards().find(c => c.kind !== 'fix' && c.stage === 'prod') || Object.values(S().cards).filter(c => c.kind !== 'fix').sort((a, b) => a.due - b.due)[0];
  await writeMeta('prompt', c ? { en: c.en, ts: Date.now() } : null);
}

export function status() {
  const s = S(), days = Object.keys(s.days || {}).filter(d => s.days[d] > 0).sort().slice(-14);
  return {
    v: 1, updated: Date.now(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    practiced: days, today: today(), due: dueCards().length,
    recv: s.notif?.recv || {}, open: s.notif?.open || {}, paused: !!s.settings.notifPaused,
    wordHour: s.settings.wordNotif !== false, slang: s.settings.slangLevel,
    streak: streak().n, // for the evening « ta série s'arrête ce soir »
  };
}

const GH = 'https://api.github.com';
const gh = (path, opt = {}) => fetch(GH + path, { ...opt, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${S().settings.ghToken}`, ...(opt.headers || {}) } });

// Creates the gist on first use; returns its id.
export async function sync() {
  await collect(); await writePrompt();
  const s = S();
  if (!s.settings.ghToken || navigator.onLine === false) return null;
  const files = { 'pote-status.json': { content: JSON.stringify(status(), null, 1) } };
  let res;
  if (s.gistId) res = await gh(`/gists/${s.gistId}`, { method: 'PATCH', body: JSON.stringify({ files }) });
  if (!s.gistId || res.status === 404) {
    res = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Pote: reminder status (practice days, best hours). No personal content.', public: false, files }) });
    if (res.ok) { const j = await res.json(); update(x => { x.gistId = j.id; }); }
  }
  if (res.status === 401 || res.status === 403) throw new Error(`GitHub a refusé le jeton (${res.status}). Il lui faut la permission « Gists : read and write ».`);
  if (!res.ok) throw new Error(`GitHub : erreur ${res.status}`);
  update(x => { x.lastSync = Date.now(); });
  backupToGist().catch(e => console.warn('backup', e.message));
  return S().gistId;
}

// Debounced background sync. First activity of the day syncs right away so today's reminders get skipped.
let timer = null;
export function schedule(practice = false) {
  const s = S();
  const firstToday = practice && s.lastSyncPractice !== today();
  if (firstToday) update(x => { x.lastSyncPractice = today(); });
  clearTimeout(timer);
  timer = setTimeout(() => sync().catch(e => console.warn('sync', e.message)), firstToday ? 500 : 120000);
}

// ---------- Automatic backup to a second secret gist (same gist-only token).
// Once a day at most, only if something changed. Keys (Claude + GitHub) are never included.
// GitHub keeps every revision of a gist, so older backups stay reachable too.
const BACKUP_FILE = 'pote-backup.json';
const cleanExport = () => { const d = JSON.parse(JSON.stringify(S())); d.settings.apiKey = ''; d.settings.ghToken = ''; return JSON.stringify(d); };
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };

async function findBackupGist() {
  const r = await gh('/gists?per_page=100');
  if (!r.ok) return null;
  const g = (await r.json()).find(x => x.files && x.files[BACKUP_FILE]);
  return g ? g.id : null;
}
export async function backupToGist({ force = false } = {}) {
  const s = S();
  if (!s.settings.ghToken || navigator.onLine === false) return { skipped: 'no-token' };
  const data = cleanExport();
  // Ignore fields that change on every sync, so "nothing changed" really means nothing.
  const h = hash(data.replace(/"(lastSync|lastGistBackup|backupHash|lastSyncPractice)":[^,}]*/g, ''));
  if (!force && s.backupHash === h && Date.now() - (s.lastGistBackup || 0) < 7 * 864e5) return { skipped: 'unchanged' };
  if (!force && Date.now() - (s.lastGistBackup || 0) < 20 * 3600e3) return { skipped: 'recent' };
  const files = { [BACKUP_FILE]: { content: data } };
  let id = s.backupGistId || await findBackupGist(), res;
  if (id) res = await gh(`/gists/${id}`, { method: 'PATCH', body: JSON.stringify({ files }) });
  if (!id || res.status === 404) {
    res = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Pote: automatic backup of my French progress (secret).', public: false, files }) });
    if (res.ok) id = (await res.json()).id;
  }
  if (!res.ok) throw new Error(`Sauvegarde GitHub : erreur ${res.status}`);
  update(x => { x.backupGistId = id; x.lastGistBackup = Date.now(); x.backupHash = h; });
  return { ok: true, id };
}
// Returns the backup's JSON text (works on a new phone too: it finds the gist with the token).
export async function fetchBackup() {
  const id = S().backupGistId || await findBackupGist();
  if (!id) throw new Error('Aucune sauvegarde trouvée sur GitHub.');
  const r = await gh(`/gists/${id}`);
  if (!r.ok) throw new Error(`GitHub : erreur ${r.status}`);
  const g = await r.json(), f = g.files[BACKUP_FILE];
  const txt = f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
  return { id, txt, date: Date.parse(g.updated_at) };
}
