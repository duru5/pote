// Écoute du jour: real French media, linked (never copied). One source + one topic per day.
// Links are searches, so they always work and always show something fresh.
const yt = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const SOURCES = [
  { id: 'easy', name: 'Easy French', where: 'YouTube', lvl: 'A2–B1', what: 'Street interviews in Paris, French + English subtitles',
    listen: 'how people start answers ("bah", "alors", "en fait"), and dropped "ne" ("je sais pas").', url: t => yt(`Easy French ${t.q}`) },
  { id: 'hugo', name: 'HugoDécrypte', where: 'YouTube', lvl: 'B1', what: 'News explained fast for under-30s',
    listen: 'the speed. Pick 60 s and replay it twice; notice how "il y a" becomes "y a".', url: t => yt(`HugoDécrypte ${t.q}`) },
  { id: 'konbini', name: 'Konbini', where: 'YouTube', lvl: 'B1', what: 'Celebrity interviews, very casual (Fast & Curious etc.)',
    listen: 'slang and fillers: "genre", "du coup", "trop", "grave", "ouf".', url: t => yt(`Konbini interview ${t.q}`) },
  { id: 'inner', name: 'innerFrench', where: 'YouTube / podcast', lvl: 'A2–B1', what: 'Clear, natural French for learners, interesting topics',
    listen: 'whole sentences. This is the one where you can follow almost everything: enjoy it.', url: t => yt(`innerFrench ${t.q}`) },
  { id: 'brut', name: 'Brut', where: 'YouTube', lvl: 'B1', what: 'Short real-life stories, French subtitles burned in',
    listen: 'read along with the subtitles, then replay without looking.', url: t => yt(`Brut ${t.q}`) },
  { id: 'pieds', name: 'Les Pieds sur terre', where: 'Radio France', lvl: 'B1–B2', what: 'Real people telling their stories (radio documentary)',
    listen: 'just the first 90 s. Everyday spoken French, no script.', url: t => `https://www.radiofrance.fr/recherche?term=${encodeURIComponent('pieds sur terre ' + t.q)}` },
  { id: 'micro', name: 'Micro-trottoir', where: 'YouTube', lvl: 'A2–B1', what: 'Random street interviews ("micro-trottoir")',
    listen: 'different accents and ages. Notice how fast young people talk vs older people.', url: t => yt(`micro trottoir Paris ${t.q}`) },
];

export const TOPICS = [
  { fr: 'la bouffe', en: 'food', q: 'nourriture' }, { fr: 'le boulot', en: 'work', q: 'travail' }, { fr: "l'amour", en: 'dating & love', q: 'amour' },
  { fr: 'Paris', en: 'Paris life', q: 'Paris' }, { fr: 'le foot', en: 'football', q: 'foot' }, { fr: 'les vacances', en: 'holidays', q: 'vacances' },
  { fr: "l'argent", en: 'money', q: 'argent' }, { fr: 'la musique', en: 'music', q: 'musique' }, { fr: 'les études', en: 'studying', q: 'études' },
  { fr: 'le logement', en: 'housing', q: 'logement' }, { fr: 'les réseaux sociaux', en: 'social media', q: 'réseaux sociaux' }, { fr: 'le sport', en: 'sport', q: 'sport' },
  { fr: 'la fête', en: 'going out', q: 'soirée' }, { fr: 'les Américains', en: 'what the French think of Americans', q: 'américains' },
];
