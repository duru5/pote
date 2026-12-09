// Écoute du jour: real French, in clips of a minute or less. Links go to each channel's YouTube Shorts tab
// (a swipeable feed of ≤60 s clips; opens in the YouTube app on iPhone). Nothing is copied.
// Channels checked Dec 2026: each had a full, active, French Shorts feed.
const shorts = h => `https://www.youtube.com/@${h}/shorts`;

export const SOURCES = [
  { id: 'konbini', name: 'Konbini', h: 'konbini', lvl: 'B1', kind: 'natif', what: 'Celebrities and artists talking very casually',
    listen: 'slang and fillers: "genre", "du coup", "trop", "grave", "ouf". Nobody here says "ne".' },
  { id: 'fa', name: 'Français Authentique', h: 'francaisauthentique', lvl: 'A2–B1', kind: 'apprenants', what: 'One everyday expression per clip, explained in clear French',
    listen: 'the expression of the clip. Write it below so you remember it.' },
  { id: 'hugo', name: 'HugoDécrypte · Actus', h: 'Hugodecrypteactus', lvl: 'B1', kind: 'natif', what: "Today's news explained fast, for under-30s",
    listen: 'the speed. Replay twice; notice how "il y a" becomes "y a" and "je suis" becomes "chuis".' },
  { id: 'parisien', name: 'Le Parisien', h: 'LeParisien', lvl: 'B1', kind: 'natif', what: 'Paris life: métro, concerts, neighbourhoods, prices',
    listen: 'Paris words: le Navigo, le périph, la banlieue, le RER. Real Parisians in the street.' },
  { id: 'pierre', name: 'Français avec Pierre', h: 'Francaisavecpierre', lvl: 'A2', kind: 'apprenants', what: 'Short tips on vocabulary and grammar, slow and clear',
    listen: 'whole sentences. You can follow almost everything here, so enjoy it.' },
  { id: 'inter', name: 'France Inter', h: 'franceinter', lvl: 'B1–B2', kind: 'natif', what: 'Radio interviews: people telling stories',
    listen: 'how people tell a story: "et là", "du coup", "bref", "en fait".' },
  { id: 'brut', name: 'Brut', h: 'BrutFR', lvl: 'B1', kind: 'natif', what: 'Real-life stories with French subtitles burned in',
    listen: 'read along with the subtitles, then replay without looking at them.' },
  { id: 'tv5', name: 'TV5MONDE', h: 'TV5MONDE', lvl: 'A2–B1', kind: 'natif', what: 'People from all over the French-speaking world',
    listen: 'the accents: Belgium, Québec, West Africa, Switzerland. Same language, different music.' },
];
SOURCES.forEach(s => { s.url = shorts(s.h); });

// Optional: a topic search limited to videos under 4 minutes (YouTube's own duration filter).
export const shortSearch = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIYAQ%253D%253D`;
