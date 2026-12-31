// "À voix haute": was that the right verb form? Speech recognition writes down what it heard, and it picks one of several
// spellings that sound the same (je serai / je serais, il parle / ils parlent). So answers are compared by sound, against
// the right sentence and against the likely wrong ones (another tense, another person); the closest one wins.
import { TENSES, PRON, conj, variants, choices } from './verbs.js';

const SAME = { est: 'E', es: 'E', et: 'E', ai: 'E', eu: 'y', eus: 'y', ont: '5', sont: 's5', ils: 'il', elles: 'El', elle: 'El', je: 'j', j: 'j', chuis: 'j syi', jsuis: 'j syi', a: 'a', as: 'a', les: 'lE', des: 'dE', mes: 'mE', ces: 'sE', ses: 'sE', femme: 'fam', '7h': 'sEt9r', '8h': 'yit9r', '18h': 'dizyit9r' };
// One French word → a rough sound key (5 = on, 1 = in/un, 2 = an/en, 9 = eu, E = é/è/ai/er). Good enough to tell forms apart.
function word(w) {
  if (SAME[w]) return SAME[w];
  let voiced = /[^aeiouéèêàâ]es?$/.test(w); // porte, mettent: the last consonant is pronounced; met, sort: it isn't
  if (/^[a-zà-ÿ]{3,}ient$/.test(w)) w = /(v|t)ient$/.test(w) ? w.replace(/ient$/, 'i1') : w.replace(/ient$/, 'i'); // vient, not "étudient"
  else if (w.length > 4 && /ent$/.test(w) && !/aient$/.test(w)) { voiced = /[^aeiou]ent$/.test(w); w = w.replace(/ent$/, ''); } // ils prennent, ils voient
  w = w.replace(/(aient|ais|ait|ai|ées|ée|és|é|er|ez|et|ès|êt)$/, 'E')
    .replace(/[éèêë]/g, 'E').replace(/[àâ]/g, 'a').replace(/[îï]/g, 'i').replace(/ô/g, 'o').replace(/[ûù]/g, 'u').replace(/ç/g, 's').replace(/œu?/g, '9')
    .replace(/eaux?|aux?/g, 'o').replace(/ai|ei/g, 'E').replace(/oi|oy/g, 'wa').replace(/eu/g, '9').replace(/ou/g, 'U')
    .replace(/(o)[nm](?![aeiouyE9Unm])/g, '5').replace(/(a|e)[nm](?![aeiouyE9Unm])/g, '2').replace(/(i|u|y)[nm](?![aeiouyE9Unm])/g, '1')
    .replace(/e(?=(.)\1)/g, 'E').replace(/ph/g, 'f').replace(/ch/g, 'S').replace(/qu|q/g, 'k').replace(/c(?=[eiyE9])/g, 's').replace(/c/g, 'k').replace(/g(?=[eiyE9])/g, 'j')
    .replace(/u/g, 'y').replace(/h/g, '').replace(/z/g, 's').replace(/(.)\1/g, '$1');
  if (voiced) return w.replace(/es?$/, '') || w;
  return (w.length > 2 && w.replace(/[stdpx]+$/, '').replace(/e$/, '')) || w;
}
export function sound(s) {
  return String(s).toLowerCase().replace(/[’']/g, ' ').replace(/(\d+) (h|heures?)\b/g, '$1h').replace(/[^a-z0-9à-ÿœ ]/g, ' ').trim().split(/\s+/).map(word).join('').replace(/\s/g, '');
}
function dist(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(r[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = r; }
  return row[b.length];
}
// it = { v, i, t }, tail = what follows the verb, alts = what the phone understood (best first).
// → { ok, heard, why } or { unclear: true, heard } when it matches nothing well enough to judge.
export function judge({ v, i, t }, tail, alts) {
  const forms = variants(v, i, t), rightSounds = new Set(forms.map(sound));
  const wrong = [];
  for (const k in TENSES) if (k !== t) for (const f of variants(v, i, k)) wrong.push({ f, why: `Eso es ${TENSES[k].fr}: « ${conj(v, i, k)} ».` });
  for (let j = 0; j < 6; j++) if (j !== i) for (const f of variants(v, j, t)) wrong.push({ f, why: `Eso es con « ${PRON[j]} »: « ${conj(v, j, t)} ».` });
  for (let n = 0; n < 3; n++) for (const c of choices(v, i, t)) if (!c.ok) wrong.push({ f: c.fr, why: c.why });
  const all = [...forms.map(f => ({ f, ok: true })), ...wrong.filter(w => !rightSounds.has(sound(w.f)))];
  let best = null;
  for (const heard of alts.filter(a => a && a.trim())) {
    const h = sound(heard);
    for (const c of all) for (const target of [sound(c.f + ' ' + tail), sound(c.f)]) {
      const d = dist(h, target), r = d / Math.max(target.length, 1);
      // A tie goes to the right answer; so does any of the phone's guesses that matches it exactly.
      if (!best || d < best.d || (d === best.d && c.ok && !best.ok)) best = { d, r, ok: !!c.ok, why: c.why || '', heard };
    }
  }
  if (!best || best.r > 0.34) return { unclear: true, heard: alts[0] || '' };
  return { ok: best.ok, heard: best.heard, why: best.why };
}
