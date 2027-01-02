// Local state: everything lives on the phone (localStorage). Nothing is sent anywhere
// except the text you ask Claude to grade.
const KEY = 'pote.v1';
const DAY = 86400000;

const fresh = () => ({
  settings: { apiKey: '', name: '', about: '', voice: '', rate: 0.95, slangLevel: 5, keyExpires: '', gloss: 'auto', ghToken: '', notifPaused: false },
  flags: {},        // keyOk, keyBad, credits: timestamps; guideSeen
  pendingBilan: null,
  cards: {},        // id -> {id, kind: vocab|fix, stage: recog|prod, fr, en, ex, exEn, note, reg, src, due, ivl, ease, reps, lapses, added}
  mistakes: [],     // {id, date, original, fixed, why, tag, hits, fixedCount}
  journal: [],      // {id, date, text, result}
  convos: [],       // {id, date, scenario, turns, debrief}
  bilans: [],       // {date, scores, cefr, summary, top, focus}
  days: {},         // 'YYYY-MM-DD' -> number of activities done
  done: {},         // lesson id -> date
  seenSlang: [],
  blocked: [],      // ids you never want to see ('Pas pour moi')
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
// Change only what `fn` touches, here and in the stored copy, without writing the rest of this page's state over it.
// For saves while the page is closing: another window may have stored something newer.
export function patch(fn) {
  fn(state);
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw) { fn(raw); localStorage.setItem(KEY, JSON.stringify(raw)); return; } } catch {}
  save();
}
export function resetAll() { state = fresh(); save(); }
export function exportJSON() { return JSON.stringify(state, null, 1); }
export function importJSON(txt) { const d = JSON.parse(txt); state = { ...fresh(), ...d }; save(); }

export const today = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
export const uid = () => Math.random().toString(36).slice(2, 10);

const tickHooks = [];
export const onTick = f => tickHooks.push(f);
export function tick(n = 1) { update(s => { const k = today(); s.days[k] = (s.days[k] || 0) + n; }); tickHooks.forEach(f => { try { f(); } catch {} }); }

// ---- Spaced repetition (SM-2 style, gentle). grade: 0 raté, 1 dur, 2 bien, 3 facile
// Every expression goes through two stages:
//   'recog' : see the French, remember what it means (your strength)
//   'prod'  : see the meaning/situation, say or type the French (your goal)
// A card moves from recog to prod once you remember it for 4+ days.
// Mistake cards (kind 'fix') show what you wrote and ask for the correction.
const HOUR = 3600000, MIN = 60000;
export const PROMOTE_DAYS = 4;

export function addCard(item, src = 'slang', { known = false } = {}) {
  if (state.cards[item.id]) return false;
  if ((state.blocked || []).includes(item.id)) return false;
  update(s => {
    s.cards[item.id] = { id: item.id, kind: 'vocab', fr: item.fr, en: item.en, ex: item.ex || '', exEn: item.exEn || '', note: item.note || '', reg: item.reg || 1, src, lang: looksEnglish(item.en) || looksEnglish(item.exEn) ? undefined : 'es',
      stage: known ? 'prod' : 'recog', due: Date.now() + (known ? 2 * DAY : 6 * HOUR), ivl: 0, ease: 2.4, reps: 0, lapses: 0, added: Date.now() };
  });
  try { dispatchEvent(new Event('pote-cards')); } catch {}
  return true;
}
export function hasCard(id) { return !!state.cards[id]; }
export function removeCard(id) { update(s => { delete s.cards[id]; }); }
export function blockItem(id) { update(s => { s.blocked = [...new Set([...(s.blocked || []), id])]; delete s.cards[id]; }); }
export const isBlocked = id => (state.blocked || []).includes(id);

// Pure scheduling: what would happen to card c with this grade.
export function schedule(c, grade) {
  const n = { ...c };
  if (grade === 0) { n.lapses = (c.lapses || 0) + 1; n.reps = 0; n.ivl = 0; n.ease = Math.max(1.3, c.ease - 0.2); n.delay = 10 * MIN; return n; }
  n.reps = c.reps + 1;
  if (n.reps === 1) n.ivl = grade === 3 ? 3 : 1;
  else if (n.reps === 2) n.ivl = grade === 3 ? 7 : grade === 1 ? 2 : 4;
  else n.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * (grade === 1 ? 1.2 : grade === 3 ? c.ease * 1.3 : c.ease)));
  n.ease = Math.max(1.3, c.ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
  n.delay = n.ivl * DAY;
  // Promotion: you reliably recognise it, now learn to say it (starts fresh, back tomorrow).
  if (c.kind !== 'fix' && c.stage === 'recog' && n.ivl >= PROMOTE_DAYS) { n.stage = 'prod'; n.reps = 0; n.ivl = 0; n.delay = DAY; n.promoted = true; }
  return n;
}
export function delayLabel(ms) {
  if (ms < HOUR) return `${Math.round(ms / MIN)} min`;
  if (ms < DAY) return `${Math.round(ms / HOUR)} h`;
  const d = Math.round(ms / DAY);
  return d < 31 ? `${d} j` : `${Math.round(d / 30)} mois`;
}
export const previewLabel = (c, grade) => { const n = schedule(c, grade); return n.promoted ? '↑ niv. 2' : delayLabel(n.delay); };

export function review(id, grade) {
  let out = {};
  update(s => {
    const c = s.cards[id]; if (!c) return;
    const n = schedule(c, grade);
    out = { promoted: !!n.promoted };
    delete n.delay; delete n.promoted;
    n.due = Date.now() + schedule(c, grade).delay;
    n.last = Date.now();
    s.cards[id] = n;
    if (c.kind === 'fix') {
      const m = s.mistakes.find(x => x.id === c.mistakeId);
      if (m) { if (grade >= 2) m.fixedCount++; else m.hits++; }
    }
  });
  return out;
}
export const dueCards = () => Object.values(state.cards).filter(c => c.due <= Date.now()).sort((a, b) => a.due - b.due);
export function deckStats() {
  const cs = Object.values(state.cards);
  return { total: cs.length, recog: cs.filter(c => c.kind !== 'fix' && c.stage === 'recog').length, prod: cs.filter(c => c.kind !== 'fix' && c.stage === 'prod').length,
    fix: cs.filter(c => c.kind === 'fix').length, due: cs.filter(c => c.due <= Date.now()).length,
    solid: cs.filter(c => c.stage === 'prod' && c.ivl >= 21).length };
}

// ---- Error profile. Every new mistake also becomes a 'fix' card, so it comes back until it's fixed.
function mistakeCard(s, m) {
  const id = 'm' + m.id;
  if (s.cards[id] || m.noCard) return;
  s.cards[id] = { id, kind: 'fix', mistakeId: m.id, orig: m.original, ctx: m.context || '', fr: m.fixed, en: m.why || '', note: m.tag, reg: 1, src: m.source || 'mistake', lang: m.lang,
    stage: 'prod', due: Date.now() + 20 * HOUR, ivl: 0, ease: 2.2, reps: 0, lapses: 0, added: Date.now() };
}
// The sentence a mistake came from, so a fix card never shows a lone word with no context.
const norm = t => String(t || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
export function findContext(frag, text) {
  if (!frag || !text) return '';
  const f = norm(frag), sents = String(text).split(/(?<=[.!?…\n])\s+/).map(x => x.trim()).filter(Boolean);
  const hit = sents.find(x => norm(x).includes(f));
  if (hit) return hit.length > 260 ? hit.slice(0, 260) + '…' : hit;
  return '';
}
export function logMistakes(list, source, text = '') {
  update(s => {
    for (const m of list) {
      if (!m.original || !m.fixed || m.original.trim() === m.fixed.trim()) continue;
      const dup = s.mistakes.find(x => x.original.toLowerCase() === m.original.toLowerCase());
      if (dup) { dup.hits++; const c = s.cards['m' + dup.id]; if (c) { c.due = Math.min(c.due, Date.now() + DAY); } else mistakeCard(s, dup); continue; }
      const nm = { id: uid(), date: Date.now(), original: m.original, fixed: m.fixed, why: m.why || '', tag: m.tag || 'autre', hits: 1, fixedCount: 0, source, context: findContext(m.original, text), lang: 'es' };
      s.mistakes.unshift(nm);
      mistakeCard(s, nm);
    }
    s.mistakes = s.mistakes.slice(0, 300);
  });
  try { dispatchEvent(new Event('pote-mistakes')); } catch {}
}
// Fill in context for mistakes saved before v1.6, from the journal and saved conversations.
export function backfillContext() {
  if (state.ctxVersion === 1) return;
  update(s => {
    const texts = [...s.journal.map(j => j.text), ...s.convos.flatMap(c => (c.turns || []).filter(t => t.who === 'me').map(t => t.text))];
    for (const m of s.mistakes) {
      if (!m.context) for (const t of texts) { const c = findContext(m.original, t); if (c) { m.context = c; break; } }
      const c = s.cards['m' + m.id]; if (c && !c.ctx && m.context) c.ctx = m.context;
    }
    s.ctxVersion = 1;
  });
}
// One-time upgrade of data saved by v1.0/v1.1.
export function migrateCards(lookup) {
  if (state.cardsVersion === 2) return;
  update(s => {
    for (const c of Object.values(s.cards)) { c.kind = c.kind || 'vocab'; c.stage = c.stage || (c.ivl >= PROMOTE_DAYS ? 'prod' : 'recog'); }
    // "Je connais" used to drop words for good: bring them back as words to practise saying.
    for (const id of s.seenSlang || []) {
      if (s.cards[id]) continue;
      const it = lookup(id); if (!it) continue;
      s.cards[id] = { id, kind: 'vocab', fr: it.fr, en: it.en, ex: it.ex || '', exEn: it.exEn || '', note: it.note || '', reg: it.reg || 1, src: 'slang',
        stage: 'prod', due: Date.now() + 2 * DAY, ivl: 0, ease: 2.4, reps: 0, lapses: 0, added: Date.now() };
    }
    for (const m of s.mistakes.filter(x => x.fixedCount < 2).slice(0, 25)) mistakeCard(s, m);
    s.cardsVersion = 2;
  });
}
// ---- Every answer is kept (on the phone, and in the gist backup) so progress can be measured over time.
// {t, type, mode, id, ok, q, a}: type = card|lesson|new|bases|verb|say|listen|grammar|speak|bilan
export function logAnswer(e) {
  update(s => { s.answers = [...(s.answers || []), { t: Date.now(), ...e, q: String(e.q || '').slice(0, 120), a: String(e.a || '').slice(0, 120) }].slice(-5000); });
}
export function answerStats(weeks = 8) {
  const all = state.answers || [], ws = weekStart();
  const out = [];
  for (let k = weeks - 1; k >= 0; k--) {
    const from = ws - k * 7 * DAY, to = from + 7 * DAY;
    const a = all.filter(x => x.t >= from && x.t < to);
    out.push({ from, n: a.length, ok: a.filter(x => x.ok).length, pct: a.length ? Math.round(a.filter(x => x.ok).length / a.length * 100) : null });
  }
  const byType = (from, to) => {
    const m = {};
    for (const x of all.filter(x => x.t >= from && x.t < to)) { const k = x.type === 'card' ? `card:${x.mode || '?'}` : x.type; (m[k] = m[k] || { n: 0, ok: 0 }); m[k].n++; if (x.ok) m[k].ok++; }
    return m;
  };
  return { weeks: out, thisWeek: byType(ws, Infinity), lastWeek: byType(ws - 7 * DAY, ws), total: all.length };
}
// Recently missed deck items (for the weekly quiz).
export function recentMisses(days = 14) {
  const since = Date.now() - days * DAY, seen = new Set(), out = [];
  for (const x of [...(state.answers || [])].reverse()) {
    if (x.t < since) break;
    if ((x.type === 'card' || x.type === 'lesson') && !x.ok && x.id && !seen.has(x.id) && state.cards[x.id]) { seen.add(x.id); out.push(state.cards[x.id]); }
  }
  return out;
}

// ---- Deck review results (see ai.reviewCards). Removed cards are kept in a log so they can come back.
export const CURATED = ['slang', 'kit', 'verbs']; // their French and Spanish are never rewritten
export function applyReview(cards, items) {
  const log = { removed: [], changed: [] };
  update(s => {
    for (const c of cards) {
      const card = s.cards[c.id]; if (!card) continue;
      const it = items.find(x => x.id === c.id);
      if (!it) { card.reviewTries = (card.reviewTries || 0) + 1; if (card.reviewTries >= 2) card.reviewed = true; continue; }
      const locked = card.keep || card.reviewed || CURATED.includes(card.src);
      if (it.verdict === 'drop' && !locked) {
        delete s.cards[c.id];
        const m = card.kind === 'fix' && s.mistakes.find(x => x.id === card.mistakeId); if (m) m.noCard = true;
        log.removed.push({ card, reason: it.reason });
        continue;
      }
      if (it.verdict === 'fix' && !locked) {
        const prev = { fr: card.fr, en: card.en, ex: card.ex || '', exEn: card.exEn || '' };
        if (it.fr) card.fr = it.fr; if (it.en) card.en = it.en;
        if (card.kind !== 'fix' && it.ex) { card.ex = it.ex; card.exEn = it.exEn || ''; }
        if (prev.fr !== card.fr || prev.en !== card.en || prev.ex !== (card.ex || '')) log.changed.push({ id: c.id, prev, reason: it.reason });
      }
      if (card.kind === 'fix') {
        if (it.ctx_ok === false) card.ctx = '';
        if (it.meant && it.gap_en && it.say_en && it.say_fr && it.wrong1 && it.wrong2) {
          card.lesson = { meant: it.meant, rule: it.rule, ex: [[it.ex1_fr, it.ex1_en], [it.ex2_fr, it.ex2_en]].filter(x => x[0]),
            gap: { before: it.gap_before, after: it.gap_after, en: it.gap_en, wrong: [it.wrong1, it.wrong2] }, say: { en: it.say_en, fr: it.say_fr } };
          delete card.use;
        } else card.reviewTries = (card.reviewTries || 0) + 1;
      }
      if (card.kind !== 'fix') {
        const alt = [it.mean_wrong1, it.mean_wrong2].filter(x => x && x.trim() && x.trim() !== card.en);
        if (alt.length === 2) card.alt = alt;
        if (hasEnglish(card)) delete card.lang; // Pote slipped into English: it gets translated next
        if (it.cloze_en && (it.cloze_before || it.cloze_after) && it.convo_a && it.convo_en) {
          card.drill = { cloze: { before: it.cloze_before, after: it.cloze_after, en: it.cloze_en },
            convo: { a: it.convo_a, aEn: it.convo_a_en, before: it.convo_before, after: it.convo_after, en: it.convo_en } };
        } else card.reviewTries = (card.reviewTries || 0) + 1;
      }
      card.reviewed = true;
    }
    if (log.removed.length || log.changed.length) {
      const prev = s.cleanup || { removed: [], changed: [] };
      s.cleanup = { date: Date.now(), removed: [...log.removed, ...prev.removed].slice(0, 80), changed: [...log.changed, ...prev.changed].slice(0, 80) };
    }
  });
  return log;
}
// Verb cards always say who: "ustedes van a poder (o usted, formal)", never a bare "van a poder" (vous or ils?).
// Their example is a sentence with that exact form, so the card can also be asked in context.
export function fixVerbCards(textOf) {
  const todo = Object.values(state.cards).map(c => [c, c.src === 'verbs' && textOf(c.id)]).filter(([c, x]) => x && Object.keys(x).some(k => c[k] !== x[k]));
  if (todo.length) update(() => { for (const [c, x] of todo) Object.assign(c, x); });
}
// ---- Naturalness check (ai.naturalCards): every card is read again when it's new, then about once a month.
// Sentences nobody would say, or Spanish that doesn't tell who it's about, get rewritten.
const NAT_EVERY = 30 * DAY;
export const needsNatural = c => !c.keep && !(c.natAt > Date.now() - NAT_EVERY);
// Cards whose French is an infinitive or starts with se / s': the ones whose sentences could come out broken (« j'ai avoir la flemme »).
export const verbish = c => /^(se |s['’])|^(ne pas |en |y )?\p{L}+(er|ir|re)(?!\p{L})/iu.test(String(c.fr || '').trim());
export const natSnap = c => JSON.stringify([c.fr, c.en, c.ex, c.drill, c.lesson]);
const PATHS = { fr: ['fr'], en: ['en'], ex: ['ex'], exEn: ['exEn'],
  cloze_before: ['drill', 'cloze', 'before'], cloze_after: ['drill', 'cloze', 'after'], cloze_en: ['drill', 'cloze', 'en'],
  convo_a: ['drill', 'convo', 'a'], convo_a_en: ['drill', 'convo', 'aEn'], convo_before: ['drill', 'convo', 'before'], convo_after: ['drill', 'convo', 'after'], convo_en: ['drill', 'convo', 'en'],
  meant: ['lesson', 'meant'], rule: ['lesson', 'rule'], ex1_fr: ['lesson', 'ex', 0, 0], ex1_en: ['lesson', 'ex', 0, 1], ex2_fr: ['lesson', 'ex', 1, 0], ex2_en: ['lesson', 'ex', 1, 1],
  gap_before: ['lesson', 'gap', 'before'], gap_after: ['lesson', 'gap', 'after'], gap_en: ['lesson', 'gap', 'en'], wrong1: ['lesson', 'gap', 'wrong', 0], wrong2: ['lesson', 'gap', 'wrong', 1],
  say_en: ['lesson', 'say', 'en'], say_fr: ['lesson', 'say', 'fr'] };
export const NAT_FIELDS = Object.keys(PATHS);
const walk = (o, path) => path.reduce((x, k) => x?.[k], o);
export const cardFields = c => Object.fromEntries(NAT_FIELDS.map(f => [f, walk(c, PATHS[f])]).filter(([, v]) => typeof v === 'string' && v));
const plain = t => String(t || '').normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
// list: [{id, snap}] as sent; a card that changed meanwhile is left for next time. Returns how many were rewritten.
export function applyNatural(list, items) {
  const changed = [];
  update(s => {
    for (const { id, snap } of list) {
      const card = s.cards[id]; if (!card || natSnap(card) !== snap) continue;
      card.natAt = Date.now();
      const it = items.find(x => x.id === id); if (!it?.changes?.length) continue;
      const prev = JSON.parse(JSON.stringify({ fr: card.fr, en: card.en, ex: card.ex || '', exEn: card.exEn || '', drill: card.drill || null, lesson: card.lesson || null }));
      const next = JSON.parse(JSON.stringify(prev)), locked = CURATED.includes(card.src), was = [];
      for (const { field, value } of it.changes) {
        const path = PATHS[field], old = path && walk(next, path);
        if (typeof old !== 'string' || (locked && path.length === 1)) continue;
        const side = /_(before|after)$/.exec(field)?.[1];
        let v = side ? String(value).replace(/\s+/g, ' ') : String(value).trim();
        if (side === 'before') { v = v.trimStart(); if (v && !/[\s'’«(-]$/.test(v)) v += ' '; }
        if (side === 'after') { v = v.trimEnd(); if (/^[\p{L}\d?!:;»]/u.test(v)) v = ' ' + v; }
        if ((!v && !side) || v === old) continue;
        const at = walk(next, path.slice(0, -1)); at[path.at(-1)] = v;
        if (!side) was.push(old);
      }
      // The sentence to say must still use what the card teaches, or a right answer would be marked wrong.
      if (next.fr === prev.fr && next.lesson?.say && next.lesson.say.fr !== prev.lesson.say.fr && !plain(next.lesson.say.fr).includes(plain(next.fr))) next.lesson.say = prev.lesson.say;
      if (JSON.stringify(next) === JSON.stringify(prev)) continue;
      Object.assign(card, next);
      // New French: its exercises were built around the old one, so they're written again (see needsReview).
      if (next.fr !== prev.fr) { delete card.drill; delete card.lesson; delete card.alt; card.reviewed = true; delete card.reviewTries; }
      changed.push({ id, prev, was: was[0] || '', reason: it.reason || '' });
    }
    if (changed.length) {
      const p = s.cleanup || { removed: [], changed: [] };
      s.cleanup = { ...p, date: Date.now(), changed: [...changed, ...p.changed].slice(0, 80) };
    }
  });
  return changed.length;
}
// Bring back a card the review removed; it won't be removed again.
export function restoreCard(id) {
  update(s => {
    const k = (s.cleanup?.removed || []).findIndex(x => x.card.id === id); if (k < 0) return;
    const { card } = s.cleanup.removed[k];
    s.cards[id] = { ...card, keep: true, reviewed: true };
    const m = card.kind === 'fix' && s.mistakes.find(x => x.id === card.mistakeId); if (m) delete m.noCard;
    s.cleanup.removed.splice(k, 1);
  });
}
// Put back what the review rewrote on one card.
export function revertChange(id) {
  update(s => {
    const k = (s.cleanup?.changed || []).findIndex(x => x.id === id); if (k < 0) return;
    const { prev } = s.cleanup.changed[k], card = s.cards[id];
    if (card) Object.assign(card, prev, { keep: true });
    s.cleanup.changed.splice(k, 1);
  });
}
// ---- v2.0: Spanish is the base language. Old cards (English translations) are moved over once:
// cards from the built-in lists are refreshed from them right away (offline); the rest go to Pote in batches.
export const needsSpanish = c => c.lang !== 'es' && (c.esTries || 0) < 3;
// English left in a card (an exercise written before v2.0, an old story's word…): counted by small words that
// only English uses. Two or more and more than the Spanish ones means the card goes back to be translated.
const EN_W = /\b(the|you|your|you're|are|is|isn't|it's|i'm|what|when|where|why|how|works|doing|don't|can't|we|they|this|that|with|have|has|get|got|go|going|be|been|was|were|of|to|and|my|me|it|for|do|did|at|on|by|just|so|really|like)\b/gi;
const ES_W = /\b(el|la|los|las|que|de|del|es|está|para|con|tú|te|un|una|y|en|lo|se|por|mi|qué|cómo|cuándo|nos|vamos|muy|pero|sí|ya|le|me)\b/gi;
export const looksEnglish = t => { const x = String(t || ''); const e = (x.match(EN_W) || []).length; return e >= 2 && e > (x.match(ES_W) || []).length; };
export const hasEnglish = c => {
  const d = c.drill || {}, l = c.lesson || {};
  return [c.kind === 'fix' ? '' : c.en, c.exEn, d.cloze?.en, d.convo?.aEn, d.convo?.en, l.meant, l.rule, l.ex?.[0]?.[1], l.ex?.[1]?.[1], l.gap?.en, l.say?.en].some(looksEnglish);
};
// Once per version: any card marked Spanish that still has English is sent back.
export function rescanEnglish() {
  if (state.flags?.esScan === 2) return;
  update(s => {
    for (const c of Object.values(s.cards)) if (hasEnglish(c)) { delete c.lang; delete c.esTries; }
    s.flags = { ...(s.flags || {}), esScan: 2 };
  });
}
export function refreshFromContent(lookup) {
  update(s => {
    for (const c of Object.values(s.cards)) {
      if (c.lang === 'es' || c.kind === 'fix') continue;
      const it = lookup(c.id); if (!it || it.fr !== c.fr) continue;
      c.en = it.en; if (it.exEn && c.ex === it.ex) c.exEn = it.exEn; if (it.note) c.note = it.note;
      c.enDone = true; // translations done; still wants near-miss wrong answers and Spanish exercises
    }
  });
}
export function applySpanish(cards, items) {
  update(s => {
    for (const c of cards) {
      const card = s.cards[c.id]; if (!card) continue;
      const it = items.find(x => x.id === c.id);
      if (!it || !it.en) { card.esTries = (card.esTries || 0) + 1; continue; }
      if (card.src !== 'verbs') card.en = it.en; if (card.exEn && it.exEn) card.exEn = it.exEn;
      const d = card.drill;
      if (d?.cloze && it.cloze_en) d.cloze.en = it.cloze_en;
      if (d?.convo) { if (it.convo_a_en) d.convo.aEn = it.convo_a_en; if (it.convo_en) d.convo.en = it.convo_en; }
      const l = card.lesson;
      if (l) {
        if (it.meant) l.meant = it.meant; if (it.rule) l.rule = it.rule;
        if (l.ex?.[0] && it.ex1_en) l.ex[0][1] = it.ex1_en; if (l.ex?.[1] && it.ex2_en) l.ex[1][1] = it.ex2_en;
        if (l.gap && it.gap_en) l.gap.en = it.gap_en; if (l.say && it.say_en) l.say.en = it.say_en;
      }
      const alt = [it.mean_wrong1, it.mean_wrong2].filter(x => x && x.trim() && x.trim() !== card.en);
      if (alt.length === 2) card.alt = alt;
      card.lang = 'es'; delete card.enDone; delete card.esTries;
    }
  });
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

export const currentCefr = () => (state.bilans.find(b => /[ABC][12]/.test(b.cefr || '')) || {}).cefr || '';
// Weeks start on Monday. The quiz is due once per calendar week.
export function weekStart(t = Date.now()) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
export function bilanDue() {
  const last = state.bilans.find(b => !b.pending || b.scores);
  if (!last) return true; // first one any time
  return last.date < weekStart();
}

export function daysUntil(dateStr) {
  if (!dateStr) return null;
  return Math.round((Date.parse(dateStr) - Date.parse(today())) / 86400000); // 0 = expires today
}
