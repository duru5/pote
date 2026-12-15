// Écoute du jour: real French, in clips of a minute or less. Links go to each channel's YouTube Shorts tab
// (a swipeable feed of ≤60 s clips; opens in the YouTube app on iPhone). Nothing is copied.
// Channels checked Dec 2026: each had a full, active, French Shorts feed.
const shorts = h => `https://www.youtube.com/@${h}/shorts`;

export const SOURCES = [
  { id: 'konbini', name: 'Konbini', h: 'konbini', lvl: 'B1', kind: 'natif', what: 'Celebridades y artistas hablando súper relajado',
    listen: 'el argot y las muletillas: "genre", "du coup", "trop", "grave", "ouf". Aquí nadie dice "ne".' },
  { id: 'fa', name: 'Français Authentique', h: 'francaisauthentique', lvl: 'A2–B1', kind: 'apprenants', what: 'Una expresión cotidiana por clip, explicada en francés claro',
    listen: 'la expresión del clip. Escríbela abajo para que no se te olvide.' },
  { id: 'hugo', name: 'HugoDécrypte · Actus', h: 'Hugodecrypteactus', lvl: 'B1', kind: 'natif', what: 'Las noticias del día explicadas rápido, para menores de 30',
    listen: 'la velocidad. Repítelo dos veces; fíjate cómo "il y a" se vuelve "y a" y "je suis" se vuelve "chuis".' },
  { id: 'parisien', name: 'Le Parisien', h: 'LeParisien', lvl: 'B1', kind: 'natif', what: 'La vida en París: métro, conciertos, barrios, precios',
    listen: 'palabras de París: le Navigo, le périph, la banlieue, le RER. Parisinos de verdad en la calle.' },
  { id: 'pierre', name: 'Français avec Pierre', h: 'Francaisavecpierre', lvl: 'A2', kind: 'apprenants', what: 'Tips cortos de vocabulario y gramática, despacio y claro',
    listen: 'frases completas. Aquí puedes seguir casi todo, así que disfrútalo.' },
  { id: 'inter', name: 'France Inter', h: 'franceinter', lvl: 'B1–B2', kind: 'natif', what: 'Entrevistas de radio: gente contando historias',
    listen: 'cómo cuenta la gente una historia: "et là", "du coup", "bref", "en fait".' },
  { id: 'brut', name: 'Brut', h: 'BrutFR', lvl: 'B1', kind: 'natif', what: 'Historias reales con subtítulos en francés incrustados',
    listen: 'lee junto con los subtítulos y luego repítelo sin verlos.' },
  { id: 'tv5', name: 'TV5MONDE', h: 'TV5MONDE', lvl: 'A2–B1', kind: 'natif', what: 'Gente de todo el mundo francófono',
    listen: 'los acentos: Bélgica, Quebec, África Occidental, Suiza. Mismo idioma, distinta música.' },
];
SOURCES.forEach(s => { s.url = shorts(s.h); });

// Optional: a topic search limited to videos under 4 minutes (YouTube's own duration filter).
export const shortSearch = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIYAQ%253D%253D`;
