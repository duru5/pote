// Verb gym: the 20 verbs that carry most conversations, in the 3 tenses you need to talk:
// présent (now), passé composé (what happened), futur proche (aller + verb: what's going to happen).
// pres = [je, tu, il/elle/on, nous, vous, ils/elles]; aux = auxiliary in the passé composé; pp = past participle.
export const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const PRON_EN = ['I', 'you', 'he / she', 'we', 'you (plural / polite)', 'they'];

export const VERBS = [
  { inf: 'être', en: 'to be', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], aux: 'avoir', pp: 'été', ex: "J'ai été malade toute la semaine." },
  { inf: 'avoir', en: 'to have', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], aux: 'avoir', pp: 'eu', ex: "J'ai eu de la chance." },
  { inf: 'aller', en: 'to go', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], aux: 'être', pp: 'allé', ex: 'Je suis allé au ciné hier.' },
  { inf: 'faire', en: 'to do / make', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], aux: 'avoir', pp: 'fait', ex: "T'as fait quoi ce week-end ?" },
  { inf: 'pouvoir', en: 'can / to be able', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], aux: 'avoir', pp: 'pu', ex: "J'ai pas pu venir, désolé." },
  { inf: 'vouloir', en: 'to want', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], aux: 'avoir', pp: 'voulu', ex: 'Tu veux un verre ?' },
  { inf: 'dire', en: 'to say / tell', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], aux: 'avoir', pp: 'dit', ex: "Il m'a dit qu'il venait." },
  { inf: 'venir', en: 'to come', pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], aux: 'être', pp: 'venu', ex: 'Tu viens ce soir ?' },
  { inf: 'prendre', en: 'to take / have (food, drink)', pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], aux: 'avoir', pp: 'pris', ex: 'Je prends un café.' },
  { inf: 'savoir', en: 'to know (a fact)', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], aux: 'avoir', pp: 'su', ex: 'Je sais pas.' },
  { inf: 'voir', en: 'to see', pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], aux: 'avoir', pp: 'vu', ex: "T'as vu le match ?" },
  { inf: 'devoir', en: 'must / to have to', pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], aux: 'avoir', pp: 'dû', ex: 'Je dois y aller.' },
  { inf: 'mettre', en: 'to put / put on', pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], aux: 'avoir', pp: 'mis', ex: "J'ai mis une heure à venir." },
  { inf: 'parler', en: 'to speak / talk', pres: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], aux: 'avoir', pp: 'parlé', ex: 'On a parlé toute la nuit.' },
  { inf: 'aimer', en: 'to like / love', pres: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], aux: 'avoir', pp: 'aimé', ex: "J'ai trop aimé ce film." },
  { inf: 'sortir', en: 'to go out', pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], aux: 'être', pp: 'sorti', ex: 'On sort ce soir ?' },
  { inf: 'partir', en: 'to leave', pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], aux: 'être', pp: 'parti', ex: 'Il est parti tôt.' },
  { inf: 'comprendre', en: 'to understand', pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], aux: 'avoir', pp: 'compris', ex: "J'ai pas compris." },
  { inf: 'attendre', en: 'to wait (for)', pres: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], aux: 'avoir', pp: 'attendu', ex: "Attends, j'arrive !" },
  { inf: 'boire', en: 'to drink', pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], aux: 'avoir', pp: 'bu', ex: "On a bu un verre en terrasse." },
];

export const TENSES = {
  pres: { fr: 'présent', en: 'now / usually' },
  pc: { fr: 'passé composé', en: 'what happened (past)' },
  fp: { fr: 'futur proche', en: "what's going to happen" },
};
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'], ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ALLER = ['vais', 'vas', 'va', 'allons', 'allez', 'vont'];
const elide = (p, w) => (p === 'je' && /^[aeéèêiouh]/i.test(w) ? "j'" : p + ' ') + w;

// The answer for verb v, person i (0–5), tense t. Returns the full form with the pronoun.
export function conj(v, i, t) {
  const p = PRON[i];
  if (t === 'pres') return elide(p, v.pres[i]);
  if (t === 'fp') return elide(p, ALLER[i]) + ' ' + v.inf;
  const aux = v.aux === 'être' ? ETRE : AVOIR;
  let pp = v.pp;
  if (v.aux === 'être' && i >= 3) pp += 's'; // nous sommes allés (feminine -e/-es accepted too)
  return elide(p, aux[i]) + ' ' + pp;
}
// Spoken shortcuts the checker accepts too.
export function variants(v, i, t) {
  const base = conj(v, i, t);
  const out = [base];
  if (v.aux === 'être' && t === 'pc') out.push(base + 'e', base.replace(/s$/, 'es'));
  if (i === 2) out.push(base.replace(/^il /, 'elle ').replace(/^il /, 'on '), base.replace(/^il /, 'on '));
  if (i === 5) out.push(base.replace(/^ils /, 'elles '));
  if (i === 0 && t === 'pres' && v.inf === 'être') out.push('chuis', "j'suis");
  return out;
}
