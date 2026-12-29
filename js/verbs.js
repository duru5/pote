// Verb gym: the 20 verbs that carry most conversations, in the 3 tenses you need to talk:
// présent (now), passé composé (what happened), futur proche (aller + verb: what's going to happen).
// pres = [je, tu, il/elle/on, nous, vous, ils/elles]; aux = auxiliary in the passé composé; pp = past participle.
export const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const PRON_EN = ['yo', 'tú (informal)', 'él / ella', 'nosotros', 'ustedes, o usted (formal)', 'ellos / ellas'];

export const VERBS = [
  { inf: 'être', en: 'ser / estar', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], aux: 'avoir', pp: 'été', ex: "J'ai été malade toute la semaine." },
  { inf: 'avoir', en: 'tener / haber', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], aux: 'avoir', pp: 'eu', ex: "J'ai eu de la chance." },
  { inf: 'aller', en: 'ir', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], aux: 'être', pp: 'allé', ex: 'Je suis allé au ciné hier.' },
  { inf: 'faire', en: 'hacer', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], aux: 'avoir', pp: 'fait', ex: "T'as fait quoi ce week-end ?" },
  { inf: 'pouvoir', en: 'poder', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], aux: 'avoir', pp: 'pu', ex: "J'ai pas pu venir, désolé." },
  { inf: 'vouloir', en: 'querer', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], aux: 'avoir', pp: 'voulu', ex: 'Tu veux un verre ?' },
  { inf: 'dire', en: 'decir', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], aux: 'avoir', pp: 'dit', ex: "Il m'a dit qu'il venait." },
  { inf: 'venir', en: 'venir', pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], aux: 'être', pp: 'venu', ex: 'Tu viens ce soir ?' },
  { inf: 'prendre', en: 'tomar / agarrar', pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], aux: 'avoir', pp: 'pris', ex: 'Je prends un café.' },
  { inf: 'savoir', en: 'saber', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], aux: 'avoir', pp: 'su', ex: 'Je sais pas.' },
  { inf: 'voir', en: 'ver', pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], aux: 'avoir', pp: 'vu', ex: "T'as vu le match ?" },
  { inf: 'devoir', en: 'deber / tener que', pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], aux: 'avoir', pp: 'dû', ex: 'Je dois y aller.' },
  { inf: 'mettre', en: 'poner / ponerse', pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], aux: 'avoir', pp: 'mis', ex: "J'ai mis une heure à venir." },
  { inf: 'parler', en: 'hablar', pres: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], aux: 'avoir', pp: 'parlé', ex: 'On a parlé toute la nuit.' },
  { inf: 'aimer', en: 'gustar / amar', pres: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], aux: 'avoir', pp: 'aimé', ex: "J'ai trop aimé ce film." },
  { inf: 'sortir', en: 'salir', pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], aux: 'être', pp: 'sorti', ex: 'On sort ce soir ?' },
  { inf: 'partir', en: 'irse / partir', pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], aux: 'être', pp: 'parti', ex: 'Il est parti tôt.' },
  { inf: 'comprendre', en: 'entender / comprender', pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], aux: 'avoir', pp: 'compris', ex: "J'ai pas compris." },
  { inf: 'attendre', en: 'esperar', pres: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], aux: 'avoir', pp: 'attendu', ex: "Attends, j'arrive !" },
  { inf: 'boire', en: 'beber / tomar', pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], aux: 'avoir', pp: 'bu', ex: "On a bu un verre en terrasse." },
];

export const TENSES = {
  pres: { fr: 'présent', en: 'ahora / normalmente' },
  pc: { fr: 'passé composé', en: 'lo que pasó (pasado)' },
  fp: { fr: 'futur proche', en: "lo que va a pasar" },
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

// Spanish forms [yo, tú, él, nosotros, ellos/ustedes]: present and past. The subject is always written out, because
// "van a poder" alone can be ustedes (vous) or ellos (ils).
const ES = {
  'être': ['soy eres es somos son', 'fui fuiste fue fuimos fueron', 'ser'],
  'avoir': ['tengo tienes tiene tenemos tienen', 'tuve tuviste tuvo tuvimos tuvieron', 'tener'],
  'aller': ['voy vas va vamos van', 'fui fuiste fue fuimos fueron', 'ir'],
  'faire': ['hago haces hace hacemos hacen', 'hice hiciste hizo hicimos hicieron', 'hacer'],
  'pouvoir': ['puedo puedes puede podemos pueden', 'pude pudiste pudo pudimos pudieron', 'poder'],
  'vouloir': ['quiero quieres quiere queremos quieren', 'quise quisiste quiso quisimos quisieron', 'querer'],
  'dire': ['digo dices dice decimos dicen', 'dije dijiste dijo dijimos dijeron', 'decir'],
  'venir': ['vengo vienes viene venimos vienen', 'vine viniste vino vinimos vinieron', 'venir'],
  'prendre': ['tomo tomas toma tomamos toman', 'tomé tomaste tomó tomamos tomaron', 'tomar'],
  'savoir': ['sé sabes sabe sabemos saben', 'supe supiste supo supimos supieron', 'saber'],
  'voir': ['veo ves ve vemos ven', 'vi viste vio vimos vieron', 'ver'],
  'devoir': ['debo debes debe debemos deben', 'debí debiste debió debimos debieron', 'deber'],
  'mettre': ['pongo pones pone ponemos ponen', 'puse pusiste puso pusimos pusieron', 'poner'],
  'parler': ['hablo hablas habla hablamos hablan', 'hablé hablaste habló hablamos hablaron', 'hablar'],
  'aimer': ['amo amas ama amamos aman', 'amé amaste amó amamos amaron', 'amar'],
  'sortir': ['salgo sales sale salimos salen', 'salí saliste salió salimos salieron', 'salir'],
  'partir': ['me_voy te_vas se_va nos_vamos se_van', 'me_fui te_fuiste se_fue nos_fuimos se_fueron', 'irse'],
  'comprendre': ['entiendo entiendes entiende entendemos entienden', 'entendí entendiste entendió entendimos entendieron', 'entender'],
  'attendre': ['espero esperas espera esperamos esperan', 'esperé esperaste esperó esperamos esperaron', 'esperar'],
  'boire': ['bebo bebes bebe bebemos beben', 'bebí bebiste bebió bebimos bebieron', 'beber'],
};
const ES_WHO = ['yo', 'tú', 'él / ella', 'nosotros', 'ustedes', 'ellos / ellas'];
export function spanish(v, i, t) {
  const [pres, past, inf] = ES[v.inf], k = Math.min(i, 4);
  const form = t === 'fp' ? (v.inf === 'partir' ? `${['me', 'te', 'se', 'nos', 'se'][k]} ${ES.aller[0].split(' ')[k]} a ir` : `${ES.aller[0].split(' ')[k]} a ${inf}`)
    : (t === 'pc' ? past : pres).split(' ')[k].replace('_', ' ');
  // "hablamos", "salimos"… are the same now and in the past: say which one.
  const same = t !== 'fp' && pres.split(' ')[k] === past.split(' ')[k] ? (t === 'pc' ? ', ayer' : ', ahora') : '';
  return `${ES_WHO[i]} ${form}${same}${i === 4 ? ' (o usted, formal)' : ''}`;
}
// Card ids look like vb:pouvoir|fp|4.
export function verbOfCard(id) {
  const [inf, t, i] = String(id).replace(/^vb:/, '').split('|'), v = VERBS.find(x => x.inf === inf);
  return v && TENSES[t] && PRON[+i] ? { v, i: +i, t } : null;
}
// Multiple choice: the right form plus 3 believable wrong ones, each with a one-line reason (Spanish). The pronoun is
// the same in all four, so only the conjugation decides: another tense, another person's ending, avoir instead of être.
const WHO = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
export function choices(v, i, t, rnd = Math.random) {
  const mix = a => a.map(x => [rnd(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const p = PRON[i], right = conj(v, i, t), pp = conj(v, i, 'pc').split(' ').pop();
  const tense = mix(Object.keys(TENSES).filter(k => k !== t)).map(k => ({ fr: conj(v, i, k), why: `Eso es ${TENSES[k].fr}: ${spanish(v, i, k)}.` }));
  const person = mix([0, 1, 2, 3, 4, 5].filter(j => j !== i)).map(j => {
    const w = t === 'pres' ? v.pres[j] : t === 'fp' ? ALLER[j] : (v.aux === 'être' ? ETRE : AVOIR)[j];
    return { fr: elide(p, w) + (t === 'pres' ? '' : ' ' + (t === 'fp' ? v.inf : pp)), why: `« ${w} » va con « ${WHO[j]} », no con « ${WHO[i]} ».` };
  });
  // Not for sortir: "j'ai sorti le chien" is fine French.
  const aux = t === 'pc' && v.aux === 'être' && v.inf !== 'sortir' ? [{ fr: elide(p, AVOIR[i]) + ' ' + pp, why: `En passé composé, « ${v.inf} » va con être, no con avoir.` }] : [];
  const seen = new Set(variants(v, i, t)), out = [];
  for (const c of [tense[0], ...aux, ...person, ...tense.slice(1)]) if (out.length < 3 && !seen.has(c.fr)) { seen.add(c.fr); out.push(c); }
  return mix([{ fr: right, ok: true }, ...out]);
}
