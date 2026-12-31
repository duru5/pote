// Verb gym: the 20 verbs that carry most conversations, in the 6 tenses you need to talk:
// présent (now), passé composé (what happened), futur proche (aller + verb: what's going to happen),
// futur simple (what will happen: later, a promise, a maybe), imparfait (how things were, habits), conditionnel (would). fut = its stem, the endings are the same for every verb
// (conditionnel uses it too).
// pres = [je, tu, il/elle/on, nous, vous, ils/elles]; aux = auxiliary in the passé composé; pp = past participle.
export const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const PRON_EN = ['yo', 'tú (informal)', 'él / ella', 'nosotros', 'ustedes, o usted (formal)', 'ellos / ellas'];

export const VERBS = [
  { inf: 'être', fut: 'ser', en: 'ser / estar', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], aux: 'avoir', pp: 'été', ex: "J'ai été malade toute la semaine." },
  { inf: 'avoir', fut: 'aur', en: 'tener / haber', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], aux: 'avoir', pp: 'eu', ex: "J'ai eu de la chance." },
  { inf: 'aller', fut: 'ir', en: 'ir', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], aux: 'être', pp: 'allé', ex: 'Je suis allé au ciné hier.' },
  { inf: 'faire', fut: 'fer', en: 'hacer', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], aux: 'avoir', pp: 'fait', ex: "T'as fait quoi ce week-end ?" },
  { inf: 'pouvoir', fut: 'pourr', en: 'poder', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], aux: 'avoir', pp: 'pu', ex: "J'ai pas pu venir, désolé." },
  { inf: 'vouloir', fut: 'voudr', en: 'querer', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], aux: 'avoir', pp: 'voulu', ex: 'Tu veux un verre ?' },
  { inf: 'dire', fut: 'dir', en: 'decir', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], aux: 'avoir', pp: 'dit', ex: "Il m'a dit qu'il venait." },
  { inf: 'venir', fut: 'viendr', en: 'venir', pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], aux: 'être', pp: 'venu', ex: 'Tu viens ce soir ?' },
  { inf: 'prendre', fut: 'prendr', en: 'tomar / agarrar', pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], aux: 'avoir', pp: 'pris', ex: 'Je prends un café.' },
  { inf: 'savoir', fut: 'saur', en: 'saber', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], aux: 'avoir', pp: 'su', ex: 'Je sais pas.' },
  { inf: 'voir', fut: 'verr', en: 'ver', pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], aux: 'avoir', pp: 'vu', ex: "T'as vu le match ?" },
  { inf: 'devoir', fut: 'devr', en: 'deber / tener que', pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], aux: 'avoir', pp: 'dû', ex: 'Je dois y aller.' },
  { inf: 'mettre', fut: 'mettr', en: 'poner / ponerse', pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], aux: 'avoir', pp: 'mis', ex: "J'ai mis une heure à venir." },
  { inf: 'parler', fut: 'parler', en: 'hablar', pres: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], aux: 'avoir', pp: 'parlé', ex: 'On a parlé toute la nuit.' },
  { inf: 'aimer', fut: 'aimer', en: 'gustar / amar', pres: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], aux: 'avoir', pp: 'aimé', ex: "J'ai trop aimé ce film." },
  { inf: 'sortir', fut: 'sortir', en: 'salir', pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], aux: 'être', pp: 'sorti', ex: 'On sort ce soir ?' },
  { inf: 'partir', fut: 'partir', en: 'irse / partir', pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], aux: 'être', pp: 'parti', ex: 'Il est parti tôt.' },
  { inf: 'comprendre', fut: 'comprendr', en: 'entender / comprender', pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], aux: 'avoir', pp: 'compris', ex: "J'ai pas compris." },
  { inf: 'attendre', fut: 'attendr', en: 'esperar', pres: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], aux: 'avoir', pp: 'attendu', ex: "Attends, j'arrive !" },
  { inf: 'boire', fut: 'boir', en: 'beber / tomar', pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], aux: 'avoir', pp: 'bu', ex: "On a bu un verre en terrasse." },
];

export const TENSES = {
  pres: { fr: 'présent', en: 'ahora / normalmente' },
  pc: { fr: 'passé composé', en: 'lo que pasó (pasado)' },
  fp: { fr: 'futur proche', en: "lo que va a pasar (voy a…)" },
  fs: { fr: 'futur simple', en: "lo que pasará (iré, haré…)" },
  imp: { fr: 'imparfait', en: 'cómo era, qué hacías (iba, hacía…)' },
  cd: { fr: 'conditionnel', en: 'lo que harías (iría, haría…)' },
};
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'], ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ALLER = ['vais', 'vas', 'va', 'allons', 'allez', 'vont'];
const FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']; // imparfait and conditionnel share these endings
export const impStem = v => v.inf === 'être' ? 'ét' : v.pres[3].replace(/ons$/, ''); // nous prenons → pren-
const elide = (p, w) => (p === 'je' && /^[aeéèêiouh]/i.test(w) ? "j'" : p + ' ') + w;

// The answer for verb v, person i (0–5), tense t. Returns the full form with the pronoun.
export function conj(v, i, t) {
  const p = PRON[i];
  if (t === 'pres') return elide(p, v.pres[i]);
  if (t === 'fp') return elide(p, ALLER[i]) + ' ' + v.inf;
  if (t === 'fs') return elide(p, v.fut + FUT[i]);
  if (t === 'imp') return elide(p, impStem(v) + IMP[i]);
  if (t === 'cd') return elide(p, v.fut + IMP[i]);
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
  if (v.aux === 'être' && t === 'pc' && i === 4) out.push(base.replace(/s$/, '')); // one person, formal: vous êtes allé
  if (i === 2) out.push(base.replace(/^il /, 'elle ').replace(/^il /, 'on '), base.replace(/^il /, 'on '));
  if (i === 5) out.push(base.replace(/^ils /, 'elles '));
  if (i === 0 && t === 'pres' && v.inf === 'être') out.push('chuis', "j'suis");
  return out;
}

// Spanish forms [yo, tú, él, nosotros, ellos/ustedes]: present, past, infinitive and future stem. The subject is always written out, because
// "van a poder" alone can be ustedes (vous) or ellos (ils).
const ES = {
  'être': ['soy eres es somos son', 'fui fuiste fue fuimos fueron', 'ser', 'ser'],
  'avoir': ['tengo tienes tiene tenemos tienen', 'tuve tuviste tuvo tuvimos tuvieron', 'tener', 'tendr'],
  'aller': ['voy vas va vamos van', 'fui fuiste fue fuimos fueron', 'ir', 'ir'],
  'faire': ['hago haces hace hacemos hacen', 'hice hiciste hizo hicimos hicieron', 'hacer', 'har'],
  'pouvoir': ['puedo puedes puede podemos pueden', 'pude pudiste pudo pudimos pudieron', 'poder', 'podr'],
  'vouloir': ['quiero quieres quiere queremos quieren', 'quise quisiste quiso quisimos quisieron', 'querer', 'querr'],
  'dire': ['digo dices dice decimos dicen', 'dije dijiste dijo dijimos dijeron', 'decir', 'dir'],
  'venir': ['vengo vienes viene venimos vienen', 'vine viniste vino vinimos vinieron', 'venir', 'vendr'],
  'prendre': ['tomo tomas toma tomamos toman', 'tomé tomaste tomó tomamos tomaron', 'tomar', 'tomar'],
  'savoir': ['sé sabes sabe sabemos saben', 'supe supiste supo supimos supieron', 'saber', 'sabr'],
  'voir': ['veo ves ve vemos ven', 'vi viste vio vimos vieron', 'ver', 'ver'],
  'devoir': ['tengo_que tienes_que tiene_que tenemos_que tienen_que', 'tuve_que tuviste_que tuvo_que tuvimos_que tuvieron_que', 'tener que', 'tendr'],
  'mettre': ['pongo pones pone ponemos ponen', 'puse pusiste puso pusimos pusieron', 'poner', 'pondr'],
  'parler': ['hablo hablas habla hablamos hablan', 'hablé hablaste habló hablamos hablaron', 'hablar', 'hablar'],
  'aimer': ['me_gusta te_gusta le_gusta nos_gusta les_gusta', 'me_gustó te_gustó le_gustó nos_gustó les_gustó', 'gustar', 'gustar'],
  'sortir': ['salgo sales sale salimos salen', 'salí saliste salió salimos salieron', 'salir', 'saldr'],
  'partir': ['me_voy te_vas se_va nos_vamos se_van', 'me_fui te_fuiste se_fue nos_fuimos se_fueron', 'irse', 'ir'],
  'comprendre': ['entiendo entiendes entiende entendemos entienden', 'entendí entendiste entendió entendimos entendieron', 'entender', 'entender'],
  'attendre': ['espero esperas espera esperamos esperan', 'esperé esperaste esperó esperamos esperaron', 'esperar', 'esperar'],
  'boire': ['bebo bebes bebe bebemos beben', 'bebí bebiste bebió bebimos bebieron', 'beber', 'beber'],
};
const ES_WHO = ['yo', 'tú', 'él / ella', 'nosotros', 'ustedes', 'ellos / ellas'];
const A_WHO = ['a mí', 'a ti', 'a él / ella', 'a nosotros', 'a ustedes', 'a ellos / ellas']; // gustar: "a mí me gusta"
const ESTAR = ['estoy estás está estamos están', 'estuve estuviste estuvo estuvimos estuvieron', 'estar', 'estar'];
// imparfait: era, iba, veía are irregular; the rest is -aba or -ía. conditionnel: future stem + -ía, except quisiera and debería.
const IA = ['ía', 'ías', 'ía', 'íamos', 'ían'], ABA = ['aba', 'abas', 'aba', 'ábamos', 'aban'];
const REFL = ['me', 'te', 'se', 'nos', 'se'], LE = ['me', 'te', 'le', 'nos', 'les'];
function esImp(v, k, inf) {
  if (inf === 'ser') return ['era', 'eras', 'era', 'éramos', 'eran'][k];
  if (inf === 'ir') return ['iba', 'ibas', 'iba', 'íbamos', 'iban'][k];
  if (v.inf === 'partir') return `${REFL[k]} ${esImp({}, k, 'ir')}`;
  if (v.inf === 'aimer') return `${LE[k]} gustaba`;
  if (v.inf === 'devoir') return `ten${IA[k]} que`;
  if (inf === 'ver') return 've' + IA[k];
  return inf.slice(0, -2) + (inf.endsWith('ar') ? ABA : IA)[k];
}
function esCond(v, k, fut) {
  if (v.inf === 'vouloir') return ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisieran'][k];
  if (v.inf === 'devoir') return 'deber' + IA[k];
  if (v.inf === 'aimer') return `${LE[k]} gustaría`;
  return (v.inf === 'partir' ? REFL[k] + ' ' : '') + fut + IA[k];
}
const VA = ES.aller[0].split(' ');
// k: 0 yo, 1 tú, 2 él/usted, 3 nosotros, 4 ellos/ustedes
function esForm(v, k, t, [pres, past, inf, fut] = ES[v.inf]) {
  if (t === 'imp') return esImp(v, k, inf);
  if (t === 'cd') return esCond(v, k, fut);
  if (t === 'fs') {
    const f = fut + ['é', 'ás', 'á', 'emos', 'án'][k];
    return v.inf === 'aimer' ? `${['me', 'te', 'le', 'nos', 'les'][k]} gustará` : v.inf === 'partir' ? `${['me', 'te', 'se', 'nos', 'se'][k]} ${f}` : v.inf === 'devoir' ? f + ' que' : f;
  }
  if (t !== 'fp') return (t === 'pc' ? past : pres).split(' ')[k].replace('_', ' ');
  if (v.inf === 'partir') return `${['me', 'te', 'se', 'nos', 'se'][k]} ${VA[k]} a ir`;
  if (v.inf === 'aimer') return `${['me', 'te', 'le', 'nos', 'les'][k]} va a gustar`;
  return `${VA[k]} a ${inf}`;
}
export function spanish(v, i, t) {
  const [pres, past] = ES[v.inf], k = Math.min(i, 4), form = esForm(v, k, t);
  // "hablamos", "salimos"… are the same now and in the past: say which one.
  const same = (t === 'pres' || t === 'pc') && pres.split(' ')[k] === past.split(' ')[k] ? (t === 'pc' ? ', ayer' : ', ahora') : '';
  return `${(v.inf === 'aimer' ? A_WHO : ES_WHO)[i]} ${form}${same}${i === 4 ? ' (o usted, formal)' : ''}`;
}
// How the tense is built, for this verb (Spanish), shown after a miss.
export function howBuilt(v, t) {
  if (t === 'imp') return v.inf === 'être' ? 'Imparfait de être: raíz « ét- » + ais, ais, ait, ions, iez, aient.' : `Imparfait: nous ${v.pres[3]} → « ${impStem(v)}- » + ais, ais, ait, ions, iez, aient.`;
  if (t === 'cd') return `Condicional: la raíz del futuro « ${v.fut}- » + ais, ais, ait, ions, iez, aient.`;
  if (t === 'fs') return `Futur simple: « ${v.fut}- » + ai, as, a, ons, ez, ont.`;
  return '';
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
  const tense = mix(Object.keys(TENSES).filter(k => k !== t)).map(k => ({ k, fr: conj(v, i, k), why: `Eso es ${TENSES[k].fr}: ${spanish(v, i, k)}.` }));
  const person = mix([0, 1, 2, 3, 4, 5].filter(j => j !== i)).map(j => {
    const w = t === 'pres' ? v.pres[j] : t === 'fp' ? ALLER[j] : t === 'fs' ? v.fut + FUT[j] : t === 'imp' ? impStem(v) + IMP[j] : t === 'cd' ? v.fut + IMP[j] : (v.aux === 'être' ? ETRE : AVOIR)[j];
    return { fr: elide(p, w) + (t === 'fp' ? ' ' + v.inf : t === 'pc' ? ' ' + pp : ''), why: `« ${w} » va con « ${WHO[j]} », no con « ${WHO[i]} ».` };
  });
  // Not for sortir: "j'ai sorti le chien" is fine French.
  const aux = t === 'pc' && v.aux === 'être' && v.inf !== 'sortir' ? [{ fr: elide(p, AVOIR[i]) + ' ' + pp, why: `En passé composé, « ${v.inf} » va con être, no con avoir.` }] : [];
  // The classic slip with irregular futures: building it on the infinitive (« je venirai »).
  const reg = v.inf.replace(/e$/, '');
  if (t === 'fs' && reg !== v.fut) aux.push({ fr: elide(p, reg + FUT[i]), why: `El futuro de « ${v.inf} » es irregular: se arma con « ${v.fut}- ».` });
  if (t === 'cd' && reg !== v.fut) aux.push({ fr: elide(p, reg + IMP[i]), why: `El condicional usa la raíz del futuro, irregular en « ${v.inf} »: « ${v.fut}- ».` });
  // Building the imparfait on the "ils" form instead of "nous" (« je viennais »).
  const ils = /ent$/.test(v.pres[5]) ? v.pres[5].replace(/ent$/, '') : '';
  if (t === 'imp' && ils && ils !== impStem(v)) aux.push({ fr: elide(p, ils + IMP[i]), why: `El imparfait se arma con la forma de nous: « nous ${v.pres[3]} » → « ${impStem(v)}- ».` });
  // The two that sound almost the same go head to head: je serai / je serais.
  const twin = { fs: 'cd', cd: 'fs' }[t]; if (twin) tense.sort((a, b) => (b.k === twin) - (a.k === twin));
  const seen = new Set(variants(v, i, t)), out = [];
  for (const c of [tense[0], ...aux, ...person, ...tense.slice(1)]) if (out.length < 3 && !seen.has(c.fr)) { seen.add(c.fr); out.push(c); }
  return mix([{ fr: right, ok: true }, ...out]);
}

// How each verb is used in a real sentence, per tense: [what follows in French, the same in Spanish]. The endings never
// change with the person, so one line works for je, tu, ils… Spanish for être here is estar.
const USE = {
  'être': { pres: [['à la maison', 'en casa'], ['en vacances', 'de vacaciones']], pc: [["à Paris l'an dernier", 'en París el año pasado'], ['à Lyon deux fois', 'en Lyon dos veces']], fp: [['à la maison ce soir', 'en casa esta noche'], ['en vacances demain', 'de vacaciones mañana']], fs: [['à la maison demain soir', 'en casa mañana en la noche'], ["à Paris l'an prochain", 'en París el año que viene']], imp: [['à la maison hier soir', 'en casa anoche'], ['en vacances à ce moment-là', 'de vacaciones en ese momento']], cd: [['mieux au soleil', 'mejor al sol'], ["en vacances, dans l'idéal", 'de vacaciones, idealmente']] },
  'avoir': { pres: [['faim', 'hambre'], ['le temps', 'tiempo']], pc: [['de la chance hier', 'suerte ayer'], ['un problème ce matin', 'un problema esta mañana']], fp: [['froid ce soir', 'frío esta noche'], ['le temps demain', 'tiempo mañana']], fs: [['le temps demain', 'tiempo mañana'], ['un chien un jour', 'un perro algún día']], imp: [['faim ce matin', 'hambre esta mañana'], ["un chien à l'époque", 'un perro en esa época']], cd: [['plus de temps sans le travail', 'más tiempo sin el trabajo'], ['froid sans manteau', 'frío sin abrigo']] },
  'aller': { pres: [['au travail à vélo', 'al trabajo en bici'], ['au marché le dimanche', 'al mercado los domingos']], pc: [['au ciné hier', 'al cine ayer'], ['à Lyon ce week-end', 'a Lyon este fin de semana']], fp: [['à la plage demain', 'a la playa mañana'], ['au resto ce soir', 'a un restaurante esta noche']], fs: [['à Marseille un jour', 'a Marsella algún día'], ["au Japon l'an prochain", 'a Japón el año que viene']], imp: [['à la plage tous les étés', 'a la playa todos los veranos'], ['au marché le dimanche, avant', 'al mercado los domingos, antes']], cd: [['bien au ciné ce soir', 'con gusto al cine esta noche'], ["au Japon avec plus d'argent", 'a Japón con más dinero']] },
  'faire': { pres: [['les courses le samedi', 'las compras los sábados'], ['du sport le matin', 'ejercicio en la mañana']], pc: [['du sport hier', 'ejercicio ayer'], ['un gâteau hier', 'un pastel ayer']], fp: [['les courses demain', 'las compras mañana'], ['un gâteau ce soir', 'un pastel esta noche']], fs: [['le ménage demain', 'la limpieza mañana'], ['une fête cet été', 'una fiesta este verano']], imp: [['du sport avant', 'ejercicio antes'], ['la cuisine tous les soirs', 'de comer todas las noches']], cd: [['du sport avec plus de temps', 'ejercicio con más tiempo'], ['une fête à la maison, si possible', 'una fiesta en casa, si se puede']] },
  'pouvoir': { pres: [['venir ce soir', 'venir esta noche'], ['payer par carte', 'pagar con tarjeta']], pc: [['dormir un peu', 'dormir un poco'], ['venir hier', 'venir ayer']], fp: [['venir demain', 'venir mañana'], ['dormir ce week-end', 'dormir este fin de semana']], fs: [["dormir dans l'avion", 'dormir en el avión'], ['venir la prochaine fois', 'venir la próxima vez']], imp: [["dormir toute la journée à l'époque", 'dormir todo el día en esa época'], ["manger n'importe quoi avant", 'comer cualquier cosa antes']], cd: [['venir demain, si besoin', 'venir mañana, si hace falta'], ['faire mieux', 'hacerlo mejor']] },
  'vouloir': { pres: [['un café', 'un café'], ['rentrer à la maison', 'volver a casa']], pc: [['essayer', 'probar'], ['payer hier soir', 'pagar anoche']], fp: [['manger après', 'comer después'], ['un dessert', 'un postre']], fs: [['rentrer plus tard', 'volver más tarde'], ['un dessert', 'un postre']], imp: [["un chien à l'époque", 'un perro en esa época'], ['rentrer tôt hier', 'volver temprano ayer']], cd: [["un café, s'il vous plaît", 'un café, por favor'], ['voir la mer', 'ver el mar']] },
  'dire': { pres: [['la vérité', 'la verdad'], ['toujours oui', 'siempre que sí']], pc: [["n'importe quoi", 'puras tonterías'], ['la vérité hier soir', 'la verdad anoche']], fp: [['oui', 'que sí'], ['la vérité demain', 'la verdad mañana']], fs: [['la vérité un jour', 'la verdad algún día'], ["oui, c'est sûr", 'que sí, seguro']], imp: [['toujours la même chose', 'siempre lo mismo'], ['souvent des bêtises', 'muchas veces tonterías']], cd: [['la même chose', 'lo mismo'], ['oui sans hésiter', 'que sí sin dudarlo']] },
  'venir': { pres: [['ici le vendredi', 'aquí los viernes'], ['en métro', 'en metro']], pc: [['à la fête samedi', 'a la fiesta el sábado'], ['en métro hier', 'en metro ayer']], fp: [['à la fête demain', 'a la fiesta mañana'], ['en train', 'en tren']], fs: [['la semaine prochaine', 'la semana que viene'], ['à Paris cet été', 'a París este verano']], imp: [['ici tous les étés', 'aquí todos los veranos'], ['en bus avant', 'en autobús antes']], cd: [['avec plaisir', 'con gusto'], ['plus souvent en voiture', 'más seguido en coche']] },
  'prendre': { pres: [['le métro tous les jours', 'el metro todos los días'], ['un café le matin', 'un café en la mañana']], pc: [['un taxi hier soir', 'un taxi anoche'], ['le métro hier', 'el metro ayer']], fp: [['un taxi ce soir', 'un taxi esta noche'], ['un café après', 'un café después']], fs: [['le train de 8h', 'el tren de las 8'], ['un taxi si besoin', 'un taxi si hace falta']], imp: [['le bus avant', 'el autobús antes'], ['un café tous les matins à Paris', 'un café todas las mañanas en París']], cd: [['bien un café', 'con gusto un café'], ["le train, c'est moins cher", 'el tren, es más barato']] },
  'savoir': { pres: [["où c'est", 'dónde es'], ['la réponse', 'la respuesta']], pc: [['quoi dire', 'qué decir'], ['la vérité hier', 'la verdad ayer']], fp: [['la vérité demain', 'la verdad mañana'], ['quoi faire', 'qué hacer']], fs: [['la réponse demain', 'la respuesta mañana'], ['quoi faire', 'qué hacer']], imp: [['la réponse hier', 'la respuesta ayer'], ['nager à cinq ans', 'nadar a los cinco años']], cd: [['quoi faire dans ce cas', 'qué hacer en ese caso'], ["la réponse avec un peu d'aide", 'la respuesta con un poco de ayuda']] },
  'voir': { pres: [["la tour Eiffel d'ici", 'la torre Eiffel desde aquí'], ['le problème', 'el problema']], pc: [['ce film hier', 'esa película ayer'], ['Paul ce matin', 'a Paul esta mañana']], fp: [['Paul demain', 'a Paul mañana'], ['un film ce soir', 'una película esta noche']], fs: [['Paul la semaine prochaine', 'a Paul la semana que viene'], ['la mer cet été', 'el mar este verano']], imp: [['Paul tous les jours avant', 'a Paul todos los días antes'], ['la mer depuis la fenêtre', 'el mar desde la ventana']], cd: [['mieux avec des lunettes', 'mejor con lentes'], ['plus de films avec plus de temps', 'más películas con más tiempo']] },
  'devoir': { pres: [['travailler demain', 'trabajar mañana'], ['payer le loyer', 'pagar la renta']], pc: [['attendre une heure', 'esperar una hora'], ['travailler hier', 'trabajar ayer']], fp: [['attendre un peu', 'esperar un poco'], ['travailler ce week-end', 'trabajar este fin de semana']], fs: [['attendre un peu', 'esperar un poco'], ['travailler cet été', 'trabajar este verano']], imp: [['travailler le week-end avant', 'trabajar los fines de semana antes'], ['rentrer avant minuit', 'volver antes de medianoche']], cd: [['dormir plus', 'dormir más'], ['arrêter le café', 'dejar el café']] },
  'mettre': { pres: [['la table', 'la mesa'], ['trop de sucre', 'demasiada azúcar']], pc: [['de la musique hier soir', 'música anoche'], ['trop de sel', 'demasiada sal']], fp: [['un film ce soir', 'una película esta noche'], ['la table', 'la mesa']], fs: [['la table plus tard', 'la mesa más tarde'], ['de la musique à la fête', 'música en la fiesta']], imp: [['trop de sel avant', 'demasiada sal antes'], ['la table tous les soirs', 'la mesa todas las noches']], cd: [['moins de sel', 'menos sal'], ['la table dehors', 'la mesa afuera']] },
  'parler': { pres: [['un peu français', 'un poco de francés'], ['trop vite', 'demasiado rápido']], pc: [['avec Paul hier', 'con Paul ayer'], ['de politique hier soir', 'de política anoche']], fp: [['avec Paul demain', 'con Paul mañana'], ['français à Paris', 'francés en París']], fs: [['français un jour', 'francés algún día'], ['avec Paul lundi', 'con Paul el lunes']], imp: [['trop vite avant', 'demasiado rápido antes'], ['anglais au travail', 'inglés en el trabajo']], cd: [['mieux avec plus de pratique', 'mejor con más práctica'], ['français tous les jours à Paris', 'francés todos los días en París']] },
  'aimer': { pres: [['cette chanson', 'esta canción'], ['le café', 'el café']], pc: [['ce film', 'esta película'], ["le concert d'hier", 'el concierto de ayer']], fp: [['ce resto', 'este restaurante'], ['la surprise', 'la sorpresa']], fs: [['ce film', 'esta película'], ['la surprise', 'la sorpresa']], imp: [["cette chanson à l'époque", 'esta canción en esa época'], ["l'école", 'la escuela']], cd: [['voir la mer', 'ver el mar'], ['vivre à Paris', 'vivir en París']] },
  'sortir': { pres: [['tous les samedis', 'todos los sábados'], ['du travail à 18h', 'del trabajo a las 6']], pc: [['hier soir', 'anoche'], ['avec des amis samedi dernier', 'con amigos el sábado pasado']], fp: [['ce soir', 'esta noche'], ['avec des amis demain', 'con amigos mañana']], fs: [['avec des amis samedi', 'con amigos el sábado'], ['plus tard', 'más tarde']], imp: [["tous les samedis à l'époque", 'todos los sábados en esa época'], ["tous les week-ends l'an dernier", 'todos los fines de semana el año pasado']], cd: [['bien ce soir', 'con gusto esta noche'], ['plus souvent avec moins de travail', 'más seguido con menos trabajo']] },
  'partir': { pres: [['demain matin', 'mañana en la mañana'], ['en vacances lundi', 'de vacaciones el lunes']], pc: [['tôt hier', 'temprano ayer'], ['en vacances lundi dernier', 'de vacaciones el lunes pasado']], fp: [['dans dix minutes', 'en diez minutos'], ['en vacances cet été', 'de vacaciones este verano']], fs: [['en vacances en août', 'de vacaciones en agosto'], ['après le film', 'después de la película']], imp: [['en vacances en août, avant', 'de vacaciones en agosto, antes'], ['au travail à 7h', 'al trabajo a las 7']], cd: [['bien en vacances', 'con gusto de vacaciones'], ['plus tôt sans ce rendez-vous', 'más temprano sin esta cita']] },
  'comprendre': { pres: [['la question', 'la pregunta'], ["l'espagnol", 'el español']], pc: [['le problème hier', 'el problema ayer'], ['la blague', 'el chiste']], fp: [['plus tard', 'más tarde'], ['le film sans sous-titres', 'la película sin subtítulos']], fs: [['un jour', 'algún día'], ['tout dans un an', 'todo en un año']], imp: [['un peu au début', 'un poco al principio'], ["tout sauf l'accent", 'todo menos el acento']], cd: [['mieux avec des sous-titres', 'mejor con subtítulos'], ['tout sans le bruit', 'todo sin el ruido']] },
  'attendre': { pres: [['le bus', 'el autobús'], ['Paul devant le café', 'a Paul afuera del café']], pc: [['une heure hier', 'una hora ayer'], ['Paul hier soir', 'a Paul anoche']], fp: [['le prochain bus', 'el próximo autobús'], ['ici', 'aquí']], fs: [['Paul à la gare', 'a Paul en la estación'], ['devant le ciné', 'afuera del cine']], imp: [['le bus sous la pluie', 'el autobús bajo la lluvia'], ['une réponse depuis lundi', 'una respuesta desde el lunes']], cd: [['dehors sans cette pluie', 'afuera sin esta lluvia'], ['des heures pour ce concert', 'horas por este concierto']] },
  'boire': { pres: [['un café le matin', 'un café en la mañana'], ['trop de café', 'demasiado café']], pc: [['un verre hier soir', 'un trago anoche'], ["beaucoup d'eau hier", 'mucha agua ayer']], fp: [['un verre ce soir', 'un trago esta noche'], ["de l'eau", 'agua']], fs: [['un café plus tard', 'un café más tarde'], ['un verre après le travail', 'un trago después del trabajo']], imp: [['trop de café avant', 'demasiado café antes'], ['un chocolat chaud tous les hivers', 'un chocolate caliente todos los inviernos']], cd: [['bien un verre', 'con gusto un trago'], ['moins de café en vacances', 'menos café en vacaciones']] },
};
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
// A whole sentence for one form. n picks the example; for vous, odd n asks for usted (one person, formal) and even n
// for ustedes. With être verbs the ending would change (allé / allés), so those stay with ustedes.
// → { fr, tail, who, verb, rest, es }: French sentence, what follows the blank, and the Spanish in parts.
export function sentence(v, i, t, n = 0) {
  const uses = USE[v.inf][t], [tail, rest] = uses[n % uses.length];
  const usted = i === 4 && Math.floor(n / uses.length) % 2 === 1 && !(t === 'pc' && v.aux === 'être');
  const verb = esForm(v, usted ? 2 : Math.min(i, 4), t, v.inf === 'être' ? ESTAR : undefined);
  const name = usted ? 'usted' : ['yo', 'tú', 'él', 'nosotros', 'ustedes', 'ellos'][i];
  const who = cap(v.inf !== 'aimer' ? name : `a ${['mí', 'ti'][i] || name}`);
  return { fr: `${cap(conj(v, i, t))} ${tail}.`, tail, who, verb, rest, usted, es: `${who} ${verb} ${rest}.` };
}
