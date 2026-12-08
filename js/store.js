// Local state: everything lives on the phone (localStorage). Nothing is sent anywhere
// except the text you ask Claude to grade.
const KEY = 'pote.v1';
const DAY = 86400000;

const fresh = () => ({
  settings: { apiKey: '', name: '', about: '', voice: '', rate: 0.95, slangLevel: 5, keyExpires: '' },
  flags: {},        // keyOk, keyBad, credits: timestamps; guideSeen
  pendingBilan: null,
  cards: {},        // id -> {id, fr, en, ex, exEn, note, reg, src, due, ivl, ease, reps, lapses, added}
  mistakes: [],     // {id, date, original, fixed, why, tag, hits, fixedCount}
  journal: [],      // {id, date, text, result}
  convos: [],       // {id, date, scenario, turns, debrief}
  bilans: [],       // {date, scores, cefr, summary, top, focus}
  days: {},         // 'YYYY-MM-DD' -> number of activities done
  done: {},         // lesson id -> date
  seenSlang: [],
  startedAt: Date.now(),
});

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw) {
      const base = fresh();
      return { ...base, ...raw, settings: { ...base.settings, ...raw.settings } };
    }
  } catch (e) { console.warn('state reset', e); }
  return fresh();
}

export const S = () => state;
export function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
export function update(fn) { fn(state); save(); }
export function resetAll() { state = fresh(); save(); }
export function exportJSON() { return JSON.stringify(state, null, 1); }
export function importJSON(txt) { const d = JSON.parse(txt); state = { ...fresh(), ...d }; save(); }

export const today = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
export const uid = () => Math.random().toString(36).slice(2, 10);

export function tick(n = 1) { update(s => { const k = today(); s.days[k] = (s.days[k] || 0) + n; }); }

// ---- Spaced repetition (SM-2 style, gentle). grade: 0 again, 1 hard, 2 good, 3 easy
export function addCard(item, src = 'slang') {
  if (state.cards[item.id]) return false;
  update(s => {
    s.cards[item.id] = { id: item.id, fr: item.fr, en: item.en, ex: item.ex || '', exEn: item.exEn || '', note: item.note || '', reg: item.reg || 1, src,
      due: Date.now() + 6 * 3600000, ivl: 0, ease: 2.4, reps: 0, lapses: 0, added: Date.now() };
  });
  return true;
}
export function hasCard(id) { return !!state.cards[id]; }
export function removeCard(id) { update(s => { delete s.cards[id]; }); }

export function review(id, grade) {
  update(s => {
    const c = s.cards[id]; if (!c) return;
    if (grade === 0) { c.lapses++; c.reps = 0; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 10 * 60000; return; }
    c.reps++;
    if (c.reps === 1) c.ivl = grade === 3 ? 3 : 1;
    else if (c.reps === 2) c.ivl = grade === 3 ? 7 : grade === 1 ? 2 : 4;
    else c.ivl = Math.round(c.ivl * (grade === 1 ? 1.2 : grade === 3 ? c.ease * 1.3 : c.ease));
    c.ease = Math.max(1.3, c.ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
    c.due = Date.now() + c.ivl * DAY;
  });
}
export const dueCards = () => Object.values(state.cards).filter(c => c.due <= Date.now()).sort((a, b) => a.due - b.due);

// ---- Error profile
export function logMistakes(list, source) {
  update(s => {
    for (const m of list) {
      if (!m.original || !m.fixed || m.original.trim() === m.fixed.trim()) continue;
      const dup = s.mistakes.find(x => x.original.toLowerCase() === m.original.toLowerCase());
      if (dup) { dup.hits++; continue; }
      s.mistakes.unshift({ id: uid(), date: Date.now(), original: m.original, fixed: m.fixed, why: m.why || '', tag: m.tag || 'autre', hits: 1, fixedCount: 0, source });
    }
    s.mistakes = s.mistakes.slice(0, 300);
  });
}
export function mistakeFixed(id, ok) {
  update(s => { const m = s.mistakes.find(x => x.id === id); if (m) { if (ok) m.fixedCount++; else m.hits++; } });
}
export function topTags(n = 5) {
  const counts = {};
  for (const m of state.mistakes) if (m.fixedCount < 3) counts[m.tag] = (counts[m.tag] || 0) + m.hits;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, n);
}
export function openMistakes() { return state.mistakes.filter(m => m.fixedCount < 2); }

export function weekDays() {
  const out = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) { const d = new Date(now.getTime() - i * DAY); out.push({ d, k: today(d), n: state.days[today(d)] || 0 }); }
  return out;
}

export function bilanDue() {
  const last = state.bilans[0];
  if (!last) return true; // first one any time
  return Date.now() - last.date > 6 * DAY;
}

export function daysUntil(dateStr) {
  if (!dateStr) return null;
  return Math.round((Date.parse(dateStr) - Date.parse(today())) / 86400000); // 0 = expires today
}
