// Minutes of real practice. Time only counts between one touch (or key) and the next, on a practice page, so
// leaving Pote open adds nothing. No DOM here: app.js feeds it the touches.
const SEC = 1000;
// Pages that count, and the longest pause that still looks like thinking or reading there.
const ANSWER = 45 * SEC, READ = 90 * SEC;
export const PAUSE = {
  session: ANSWER, bases: ANSWER, drill: ANSWER, verbs: ANSWER, petits: ANSWER, reel: ANSWER, dial: ANSWER, convo: ANSWER, bilan: ANSWER, pack: ANSWER,
  journal: READ, read: READ, histoire: READ, grammar: READ, kit: READ, ecoute: READ,
  write: ANSWER, // the writing box on the home screen
};
export const AWAY = 10 * SEC;      // a longer pause means you were gone: only this much of it counts
export const CLIP_MAX = 180 * SEC; // Écoute: most a clip watched on YouTube can count, and only once you note what you caught

export function meter(add) {
  let last = 0, page = '';
  return {
    // You opened a page yourself: the clock starts there (or stops, if it isn't practice).
    open(p, now = Date.now()) { page = PAUSE[p] ? p : ''; last = page ? now : 0; },
    touch(p, now = Date.now()) {
      if (!PAUSE[p]) { page = ''; last = 0; return; }
      const gap = now - last;
      if (last && p === page && gap > 0) add(gap <= PAUSE[p] ? gap : AWAY);
      page = p; last = now;
    },
    // Screen locked or another app: nothing counts until you touch Pote again.
    stop() { last = 0; },
  };
}

// ---- daily goal
export const MIN_GOALS = [5, 10, 15, 20, 30];
export const minGoal = s => MIN_GOALS.includes(+s.settings.minGoal) ? +s.settings.minGoal : 10;
// `prac` holds the minutes counted this way (since v2.6); `mins` is the older, more generous count, kept for the charts.
export const allMins = s => ({ ...(s.mins || {}), ...(s.prac || {}) });
export function dayMins(s, day) {
  const goal = minGoal(s), ms = (s.prac || {})[day] || 0;
  return { min: Math.floor(ms + 1e-6), goal, pct: Math.min(100, Math.floor(ms / goal * 100 + 1e-6)), done: ms + 1e-6 >= goal };
}
