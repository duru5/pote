// Streak, level bar and trends for Aujourd'hui and Moi. No DOM here.
import { S, today, currentCefr } from './store.js';
import { allMins } from './minutes.js';

const DAY = 864e5;
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const GOALS = ['A2', 'B1', 'B2', 'C1'];

// ---- streak: days in a row with at least one activity. Today still open doesn't break it.
const dayKey = back => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - back); return today(d); };
export function streak() {
  const days = S().days || {}, doneToday = days[dayKey(0)] > 0;
  let n = 0; while (days[dayKey(n + (doneToday ? 0 : 1))] > 0) n++;
  let best = 0, run = 0, prev = null;
  for (const k of Object.keys(days).filter(k => days[k] > 0).sort()) {
    const t = Date.parse(k + 'T12:00Z'); run = prev !== null && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1; prev = t; best = Math.max(best, run);
  }
  return { n, best: Math.max(best, n), doneToday };
}

// ---- level as a number: A2- = 1.15, A2 = 1.4, A2+ = 1.7, B1- = 2.15… 2 = « B1 reached »
export function pos(cefr) {
  const m = /([ABC][12])\s*([+-])?/.exec(String(cefr || '').replace('−', '-')); if (!m) return null;
  return LEVELS.indexOf(m[1]) + (m[2] === '+' ? 0.7 : m[2] === '-' ? 0.15 : 0.4);
}
const measured = () => (S().bilans || []).filter(b => pos(b.cefr) !== null).map(b => ({ t: b.date, cefr: b.cefr, p: pos(b.cefr), scores: b.scores || {} })).sort((a, b) => a.t - b.t);
export function goal() {
  const g = S().settings.goal; if (GOALS.includes(g)) return g;
  const p = pos(currentCefr()) ?? 0; return LEVELS[Math.min(4, Math.max(2, Math.floor(p) + 1))]; // B1 to begin with, then the next level
}
// The bar runs from the level you started at to your goal. `solid` is what the last quiz measured; `extra` is a small
// estimate from right answers since then (at most a third of a level), until the next quiz confirms it or not.
export const MAX_EXTRA = 0.3;
export function level() {
  const ms = measured(), g = goal(), target = LEVELS.indexOf(g); if (!ms.length) return { goal: g, cur: '', solid: 0, extra: 0, from: null, right: 0 };
  const last = ms.at(-1), start = Math.min(Math.floor(ms[0].p), target - 1);
  const right = (S().answers || []).filter(a => a.ok && a.t > last.t).length;
  const pct = p => Math.max(0, Math.min(100, Math.round((p - start) / (target - start) * 100)));
  const solid = pct(last.p), extra = solid >= 100 ? 0 : Math.min(99, pct(last.p + Math.min(MAX_EXTRA, right / 1000))) - solid;
  return { goal: g, cur: last.cefr, solid, extra: Math.max(0, extra), from: LEVELS[start], right, reached: last.p >= target, when: pace(ms, last.p, target) };
}
// Weeks left at the pace of the quizzes so far. Only said when there's enough to go on.
function pace(ms, p, target) {
  if (p >= target || ms.length < 3) return null;
  const a = ms.slice(-6), span = (a.at(-1).t - a[0].t) / (7 * DAY); if (span < 2) return null;
  const mt = a.reduce((s, x) => s + x.t, 0) / a.length, mp = a.reduce((s, x) => s + x.p, 0) / a.length;
  const perWeek = a.reduce((s, x) => s + (x.t - mt) * (x.p - mp), 0) / a.reduce((s, x) => s + (x.t - mt) ** 2, 0) * 7 * DAY;
  const w = (target - p) / perWeek; return perWeek > 0.01 && w <= 104 ? Math.max(1, Math.round(w)) : null;
}
export const history = (n = 8) => measured().slice(-n);

// ---- trends: the last 7 days against the 7 before (so a Monday doesn't look like a collapse)
export function trends() {
  const s = S(), now = Date.now(), sum = (m, a, b) => { let t = 0; for (let k = a; k < b; k++) t += (m || {})[dayKey(k)] || 0; return t; };
  const ans = (from, to) => { const x = (s.answers || []).filter(a => a.t > now - from * DAY && a.t <= now - to * DAY); return { n: x.length, pct: x.length >= 10 ? Math.round(x.filter(a => a.ok).length / x.length * 100) : null }; };
  // Minutes are counted more strictly since v2.6: no ↑↓ while the two weeks mix both ways of counting.
  const all = allMins(s), since = Object.keys(s.prac || {}).sort()[0], sameCount = !since || since <= dayKey(13);
  const a1 = ans(7, 0), a0 = ans(14, 7), days = (a, b) => { let t = 0; for (let k = a; k < b; k++) if ((s.days || {})[dayKey(k)] > 0) t++; return t; };
  return { pct: a1.pct, pct0: a0.pct, n: a1.n, n0: a0.n, mins: Math.round(sum(all, 0, 7)), mins0: Math.round(sum(all, 7, 14)), sameCount, days: days(0, 7), days0: days(7, 14) };
}
// Each skill in the last quiz against the one before.
export function skills() {
  const ms = measured(); if (!ms.length) return [];
  const a = ms.at(-1).scores, b = ms.at(-2)?.scores || {};
  return [['comprehension', 'Compréhension'], ['listening', 'Écoute'], ['vocab', 'Vocab & argot'], ['production', 'Expression']].filter(([k]) => typeof a[k] === 'number').map(([k, l]) => ({ l, v: a[k], d: typeof b[k] === 'number' ? a[k] - b[k] : null }));
}
