// "Petits mots": y, en, le/la/les, lui/leur, dont, qui/que/où. The words Spanish says differently or leaves out,
// practised inside a sentence. es = the whole Spanish sentence; the French has a hole; opts[0] is the right one.
export const RULES = {
  y: { t: 'y', rule: '« Y » = ahí, o « en/a eso »: reemplaza à + lugar o cosa.' },
  en: { t: 'en', rule: '« En » = de eso, o una cantidad: reemplaza de/du/des + algo. En español muchas veces no se dice.' },
  le: { t: 'le / la / les', rule: '« Le, la, les » = lo, la, los/las: la persona o cosa recibe la acción directamente.' },
  lui: { t: 'lui / leur', rule: '« Lui, leur » = le, les: el verbo lleva « à » + persona (parler à, dire à, écrire à).' },
  dont: { t: 'dont', rule: '« Dont » = del que, de la que, cuyo: el verbo o la palabra pide « de » (parler de, avoir besoin de).' },
  rel: { t: 'qui / que / où', rule: '« Qui » hace la acción; « que » la recibe; « où » = donde, y también cuando (le jour où).' },
};
const L = (id, cat, es, before, after, opts, tip = '') => ({ id, cat, es, before, after, opts: opts.split(' '), tip });
export const PETITS = [
  L('y1', 'y', 'Vamos (ahí) seguido.', 'On ', ' va souvent.', 'y en le lui', 'En francés no se puede decir solo « on va »: hace falta « y ».'),
  L('y2', 'y', 'Pensamos en eso seguido.', 'On ', ' pense souvent.', 'y en les lui', 'Penser à quelque chose → y penser.'),
  L('y3', 'y', '¿Ya has ido (ahí)?', 'Tu ', ' es déjà allé ?', 'y en le lui'),
  L('y4', 'y', '¿París? Vivimos ahí desde hace un año.', 'Paris ? On ', ' habite depuis un an.', 'y en la lui'),
  L('y5', 'y', '¿El francés? Te estás acostumbrando.', "Le français ? Tu t'", ' habitues.', 'y en le lui', "S'habituer à quelque chose → s'y habituer."),
  L('y6', 'y', '¿La fiesta? Nosotros vamos a ir.', 'La fête ? Nous, on va ', ' aller.', 'y en la lui', '« Y » va justo antes del infinitivo: on va y aller.'),
  L('e1', 'en', '¿Café? Sí quieres, ¿no?', 'Du café ? Tu ', ' veux, non ?', 'en y le lui'),
  L('e2', 'en', '¿Hermanos? Él tiene dos.', 'Des frères ? Il ', ' a deux.', 'en y les leur', 'Con un número siempre va « en »: il en a deux.'),
  L('e3', 'en', '¿Hablamos de eso mañana?', 'On ', ' parle demain ?', 'en y le lui', 'Parler de quelque chose → en parler.'),
  L('e4', 'en', '¿Lo necesitas?', 'Tu ', ' as besoin ?', 'en le y lui', 'En español es « lo », pero en francés es avoir besoin DE → en.'),
  L('e5', 'en', '¿Te acuerdas de eso?', "Tu t'", ' souviens ?', 'en y le lui', "Se souvenir de quelque chose → s'en souvenir."),
  L('e6', 'en', '¿Pan? Todavía hay.', 'Du pain ? Il y ', ' a encore.', 'en y le lui', '« Hay » a secas = il y en a.'),
  L('l1', 'le', '¿Tu hermano? Lo conozco bien.', 'Ton frère ? Je ', ' connais bien.', 'le lui en y'),
  L('l2', 'le', '¿La llave? La busco por todos lados.', 'La clé ? Je ', ' cherche partout.', 'la le lui en', 'Chercher no lleva « à » ni « pour »: je la cherche.'),
  L('l3', 'le', '¿Los boletos? Tú los tienes, ¿no?', 'Les billets ? Tu ', ' as, non ?', 'les en leur y'),
  L('l4', 'le', '¿Esa película? Me parece malísima.', 'Ce film ? Je ', ' trouve nul.', 'le y en lui', 'Trouver + algo + adjetivo: je le trouve nul.'),
  L('l5', 'le', '¿Los vecinos? Les ayudamos seguido.', 'Les voisins ? On ', ' aide souvent.', 'les leur en y', 'En español « les », pero aider es directo: aider quelqu\'un → on les aide.'),
  L('l6', 'le', '¿Marie? La esperamos desde hace una hora.', "Marie ? Nous, on ", ' attend depuis une heure.', "l' lui en y"),
  L('i1', 'lui', '¿Paul? Le hablo todos los días.', 'Paul ? Je ', ' parle tous les jours.', 'lui le en y'),
  L('i2', 'lui', '¿Marie? Le escribí ayer.', 'Marie ? Je ', ' ai écrit hier.', 'lui la leur les', '« Lui » sirve para él y para ella.'),
  L('i3', 'lui', '¿Mis papás? Les llamo los domingos.', 'Mes parents ? Je ', ' téléphone le dimanche.', 'leur les lui en', 'Téléphoner à quelqu\'un → leur. (Con appeler sería « je les appelle ».)'),
  L('i4', 'lui', '¿Los niños? Diles que vengan.', 'Les enfants ? Dis-', ' de venir.', 'leur les lui en'),
  L('i5', 'lui', 'Le dije la verdad a Paul.', 'Paul ? Je ', ' ai dit la vérité.', 'lui le en leur'),
  L('i6', 'lui', '¿Le preguntaste a tu jefa?', 'Et ta cheffe, tu ', ' as demandé ?', 'lui la en leur', "Demander à quelqu'un → lui."),
  L('d1', 'dont', 'Es la película de la que te hablé.', "C'est le film ", " je t'ai parlé.", 'dont que qui où'),
  L('d2', 'dont', 'Es el libro que necesito.', "C'est le livre ", " j'ai besoin.", 'dont que qui où', 'En español « que », pero avoir besoin DE → dont.'),
  L('d3', 'dont', 'Tengo una amiga cuyo hermano es chef.', "J'ai une amie ", ' le frère est chef.', 'dont que qui où'),
  L('d4', 'dont', 'Me gusta la forma en que habla.', "J'aime la façon ", ' il parle.', 'dont où que qui', 'La façon dont = la forma en que.'),
  L('d5', 'dont', 'Es justo lo que tengo ganas de hacer.', "C'est exactement ce ", " j'ai envie.", 'dont que qui où', 'Avoir envie DE → ce dont j\'ai envie.'),
  L('r1', 'rel', '¿Conoces al tipo que está hablando?', 'Tu connais le mec ', ' parle ?', 'qui que dont où'),
  L('r2', 'rel', 'La película que vi ayer estuvo genial.', 'Le film ', " j'ai vu hier était génial.", 'que qui dont où'),
  L('r3', 'rel', 'Es el restaurante donde comimos.', "C'est le resto ", ' on a mangé.', 'où que qui dont'),
  L('r4', 'rel', 'Llovía el día que llegué.', 'Il pleuvait le jour ', ' je suis arrivé.', 'où que qui dont', 'Para el tiempo también es « où »: le jour où, le moment où.'),
  L('r5', 'rel', 'Hoy pago yo.', "Aujourd'hui, c'est moi ", ' paie.', 'qui que dont où', "C'est moi qui + verbo: así se dice « pago yo »."),
  L('r6', 'rel', 'Las personas que conozco aquí son muy buena onda.', 'Les gens ', ' je connais ici sont super sympas.', 'que qui dont où'),
];
export const full = x => (x.before + x.opts[0] + x.after).replace(/' /g, "'");
// A round: words you've missed first, then new ones, never two of the same kind in a round of 4.
export function pickSet(n, stats = {}, used = new Set(), rnd = Math.random) {
  const w = x => { const r = stats[x.id]; return (r ? 1 - r.ok / r.n : 0.6) + rnd() * 0.35; };
  const pool = PETITS.filter(x => !used.has(x.id)).map(x => [w(x), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  const out = [], cats = new Set();
  for (const x of pool) if (out.length < n && !cats.has(x.cat)) { cats.add(x.cat); out.push(x); }
  for (const x of pool) if (out.length < n && !out.includes(x)) out.push(x);
  return out;
}
