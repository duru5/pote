// Les bases: the everyday words you understand when reading but can't find when speaking
// (dimanche, juillet, soixante-dix…). Five levels; the next one opens once most of the current
// one is solid. New words start as multiple choice, then you type them. Offline, no tokens.
import { S, update } from './store.js';

// 'English|español|français;other accepted answers|gender of an l\' noun'
const T = [
  { name: 'Les indispensables', cats: {
    'Les jours': ['Monday|lunes|lundi', 'Tuesday|martes|mardi', 'Wednesday|miércoles|mercredi', 'Thursday|jueves|jeudi', 'Friday|viernes|vendredi', 'Saturday|sábado|samedi', 'Sunday|domingo|dimanche'],
    'Les chiffres': ['one|uno|un;une', 'two|dos|deux', 'three|tres|trois', 'four|cuatro|quatre', 'five|cinco|cinq', 'six|seis|six', 'seven|siete|sept', 'eight|ocho|huit', 'nine|nueve|neuf', 'ten|diez|dix'],
    'Les questions': ['who?|¿quién?|qui', 'what?|¿qué?|quoi;qu\'est-ce que', 'where?|¿dónde?|où', 'when?|¿cuándo?|quand', 'why?|¿por qué?|pourquoi', 'how?|¿cómo?|comment', 'how much? / how many?|¿cuánto?|combien'],
    'Le temps': ['today|hoy|aujourd\'hui', 'tomorrow|mañana|demain', 'yesterday|ayer|hier', 'now|ahora|maintenant'],
    'La famille': ['mother|la madre|la mère;maman', 'father|el padre|le père;papa', 'brother|el hermano|le frère', 'sister|la hermana|la sœur', 'friend (a guy)|un amigo|un ami;un pote;un copain'],
    'Les couleurs': ['red|rojo|rouge', 'blue|azul|bleu', 'green|verde|vert', 'black|negro|noir', 'white|blanco|blanc', 'yellow|amarillo|jaune'],
  } },
  { name: 'Le calendrier', cats: {
    'Les mois': ['January|enero|janvier', 'February|febrero|février', 'March|marzo|mars', 'April|abril|avril', 'May|mayo|mai', 'June|junio|juin', 'July|julio|juillet', 'August|agosto|août', 'September|septiembre|septembre', 'October|octubre|octobre', 'November|noviembre|novembre', 'December|diciembre|décembre'],
    'Les saisons': ['summer|el verano|l\'été|m', 'winter|el invierno|l\'hiver|m', 'spring|la primavera|le printemps', 'fall / autumn|el otoño|l\'automne|m'],
    'Les chiffres': ['eleven|once|onze', 'twelve|doce|douze', 'fifteen|quince|quinze', 'twenty|veinte|vingt', 'thirty|treinta|trente', 'forty|cuarenta|quarante', 'fifty|cincuenta|cinquante', 'sixty|sesenta|soixante', 'a hundred|cien|cent', 'a thousand|mil|mille'],
    'Le temps': ['day|el día|le jour;la journée', 'week|la semana|la semaine', 'month|el mes|le mois', 'year|el año|l\'an;l\'année;un an|m', 'weekend|el fin de semana|le week-end;le weekend', 'morning|la mañana|le matin', 'evening|la tarde / la noche|le soir', 'night|la noche|la nuit', 'hour|la hora|l\'heure;une heure|f'],
  } },
  { name: 'La vie de tous les jours', cats: {
    'À table': ['bread|el pan|le pain', 'water|el agua|l\'eau|f', 'coffee|el café|le café', 'wine|el vino|le vin', 'beer|la cerveza|la bière', 'cheese|el queso|le fromage', 'chicken|el pollo|le poulet', 'fish|el pescado|le poisson', 'meat|la carne|la viande', 'vegetables|las verduras|les légumes', 'egg|el huevo|l\'œuf;un œuf|m', 'the check / the bill|la cuenta|l\'addition|f'],
    'En ville': ['train station|la estación de tren|la gare', 'airport|el aeropuerto|l\'aéroport|m', 'bakery|la panadería|la boulangerie', 'pharmacy|la farmacia|la pharmacie', 'street|la calle|la rue', 'city / town|la ciudad|la ville', 'beach|la playa|la plage', 'house|la casa|la maison', 'work (the job)|el trabajo|le travail;le boulot', 'store / shop|la tienda|le magasin'],
    'La météo': ['it\'s cold|hace frío|il fait froid', 'it\'s hot|hace calor|il fait chaud', 'it\'s raining|está lloviendo|il pleut', 'it\'s nice out|hace buen tiempo|il fait beau'],
    'Les verbes': ['to eat|comer|manger', 'to drink|beber|boire', 'to sleep|dormir|dormir', 'to work|trabajar|travailler;bosser', 'to buy|comprar|acheter', 'to pay|pagar|payer', 'to wait|esperar|attendre', 'to look for|buscar|chercher', 'to find|encontrar|trouver', 'to understand|entender|comprendre', 'to know (a fact)|saber|savoir', 'to know (someone, a place)|conocer|connaître', 'to go out|salir|sortir', 'to leave (a place)|irse|partir'],
  } },
  { name: 'Pour raconter', cats: {
    'Les liens': ['because|porque|parce que;car', 'but|pero|mais', 'so|entonces|donc;alors;du coup', 'then / after that|luego|puis;ensuite;après', 'also / too|también|aussi', 'maybe|quizás|peut-être', 'always|siempre|toujours', 'never|nunca|jamais', 'often|a menudo|souvent', 'sometimes|a veces|parfois;des fois', 'already|ya|déjà', 'not yet|todavía no|pas encore', 'soon|pronto|bientôt', 'early|temprano|tôt'],
    'Quand ?': ['last week|la semana pasada|la semaine dernière', 'next week|la semana que viene|la semaine prochaine', 'every day|todos los días|tous les jours', 'this morning|esta mañana|ce matin', 'tonight|esta noche|ce soir', 'the day after tomorrow|pasado mañana|après-demain', 'two days ago|hace dos días|il y a deux jours'],
    'Comment ça va': ['big|grande|grand', 'small|pequeño|petit', 'expensive|caro|cher', 'easy|fácil|facile', 'hard / difficult|difícil|difficile;dur', 'tired|cansado|fatigué;crevé', 'happy|contento|content;heureux', 'I\'m hungry|tengo hambre|j\'ai faim', 'I\'m thirsty|tengo sed|j\'ai soif', 'I\'m hot (feeling)|tengo calor|j\'ai chaud', 'I\'m cold (feeling)|tengo frío|j\'ai froid'],
  } },
  { name: 'Les pièges', cats: {
    'Les chiffres': ['twenty-one|veintiuno|vingt et un', 'seventy|setenta|soixante-dix', 'seventy-five|setenta y cinco|soixante-quinze', 'eighty|ochenta|quatre-vingts;quatre-vingt', 'ninety|noventa|quatre-vingt-dix', 'ninety-nine|noventa y nueve|quatre-vingt-dix-neuf'],
    'Où ?': ['on the left|a la izquierda|à gauche', 'on the right|a la derecha|à droite', 'straight ahead|todo recto|tout droit', 'next to|al lado de|à côté de', 'in front of|delante de|devant', 'behind|detrás de|derrière', 'across from|enfrente de|en face de', 'near|cerca de|près de', 'far|lejos|loin', 'headed south|rumbo al sur|direction le sud;vers le sud'],
    "L'heure": ['noon|el mediodía|midi', 'midnight|la medianoche|minuit', 'it\'s 3:30|son las tres y media|il est trois heures et demie;il est 3h30', 'it\'s 3:15|son las tres y cuarto|il est trois heures et quart;il est 3h15'],
    'À la française': ['I\'m 30 (years old)|tengo 30 años|j\'ai trente ans;j\'ai 30 ans', 'I miss you|te extraño|tu me manques', 'I\'ve lived here for two years|vivo aquí desde hace dos años|j\'habite ici depuis deux ans', 'I just ate|acabo de comer|je viens de manger', 'I\'m going to leave|voy a irme|je vais partir'],
  } },
];

const hash = t => 'b' + Math.abs([...t].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)).toString(36);
export const TIERS = T.map(t => t.name);
export const ITEMS = T.flatMap((t, tier) => Object.entries(t.cats).flatMap(([cat, list]) => list.map(line => {
  const [en, es, fr, g] = line.split('|');
  const answers = fr.split(';');
  return { id: hash(answers[0]), tier, cat, en, es, fr: answers[0], answers, g };
})));

// Matching: case, accents, punctuation and a leading article don't decide right/wrong; we point them out.
const plain = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/[’`]/g, "'").replace(/[^a-z0-9' -]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
const noArt = s => s.replace(/^(le|la|les|un|une|des|l') ?/, '').replace(/^l'/, '');
export function check(item, typed) {
  const t = noArt(plain(typed));
  if (!t) return { ok: false };
  const hit = item.answers.find(a => noArt(plain(a)) === t);
  if (!hit) return { ok: false };
  // Right word, but the spelling (accents, hyphens) differs from the real thing: say so.
  const low = x => x.toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().replace(/^(le|la|les|un|une|des) |^l'/, '');
  return { ok: true, hit, spelling: !item.answers.some(a => low(a) === low(typed)) };
}
export function gender(item) {
  const f = item.fr;
  if (/^(la|une) /.test(f) || item.g === 'f') return 'féminin';
  if (/^(le|un) /.test(f) || item.g === 'm') return 'masculin';
  return '';
}

// Progress: a small Leitner box per word.
const GAP = [10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 21 * 864e5];
const P = () => S().bases || {};
export const known = it => (P()[it.id]?.box || 0) >= 2;
export function level() {
  let t = 0;
  while (t < T.length - 1) {
    const items = ITEMS.filter(i => i.tier === t);
    if (items.filter(known).length / items.length < 0.75) break;
    t++;
  }
  return t;
}
export function stats() {
  const lvl = level(), items = ITEMS.filter(i => i.tier === lvl);
  return { lvl, name: T[lvl].name, known: items.filter(known).length, total: items.length, all: ITEMS.filter(known).length, of: ITEMS.length };
}
export function record(item, ok) {
  update(s => {
    s.bases = s.bases || {};
    const p = s.bases[item.id] || { box: 0, seen: 0, right: 0 };
    p.seen++; if (ok) p.right++;
    p.box = ok ? Math.min(4, p.box + 1) : 0;
    p.due = Date.now() + GAP[p.box];
    s.bases[item.id] = p;
  });
}
// Multiple choice until you've got it right once; typing after that.
export const mode = it => (P()[it.id]?.right || 0) ? 'type' : 'choice';
export function options(item) {
  const same = ITEMS.filter(i => i.id !== item.id && i.cat === item.cat && i.tier <= item.tier + 1);
  const pool = same.length >= 3 ? same : ITEMS.filter(i => i.id !== item.id && i.tier === item.tier);
  return [item, ...pool.sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
}
// n questions: what's due first, then new words from your level, then the shakiest ones.
export function pickSet(n = 4, avoid = new Set()) {
  const p = P(), now = Date.now(), lvl = level();
  const open = ITEMS.filter(i => i.tier <= lvl && !avoid.has(i.id));
  const due = open.filter(i => p[i.id] && p[i.id].due <= now).sort((a, b) => p[a.id].due - p[b.id].due);
  const fresh = open.filter(i => !p[i.id]).sort((a, b) => a.tier - b.tier || Math.random() - 0.5);
  const shaky = open.filter(i => p[i.id] && p[i.id].due > now).sort((a, b) => p[a.id].box - p[b.id].box || p[a.id].due - p[b.id].due);
  const out = [];
  for (const src of [due.slice(0, 2), fresh.slice(0, 2), due.slice(2), fresh.slice(2), shaky]) for (const i of src) { if (out.length < n && !out.includes(i)) out.push(i); }
  return out.sort(() => Math.random() - 0.5);
}
