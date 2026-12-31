// Text-to-speech (built into iOS) and optional speech recognition for "Répète".
import { S } from './store.js';

const synth = window.speechSynthesis;
let voices = [];
const PREFERRED = ['Thomas', 'Audrey', 'Aurélie', 'Marie', 'Amélie', 'Google français'];

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('fr'));
}
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

export function frVoices() { loadVoices(); return voices; }

// iOS names both quality levels the same ("Thomas"), so identify voices by voiceURI
// and read the quality from it (…compact… / …enhanced… / …premium…).
export const voiceKey = v => v.voiceURI || v.name;
export function voiceQuality(v) {
  const u = `${v.voiceURI} ${v.name}`.toLowerCase();
  return /premium/.test(u) ? 3 : /enhanced|amélior/.test(u) ? 2 : /compact|eloquence/.test(u) ? 0 : 1;
}
const QLABEL = ['basique', 'standard', 'améliorée', 'premium'];
const REGION = { 'fr-FR': 'France', 'fr-CA': 'Québec', 'fr-BE': 'Belgique', 'fr-CH': 'Suisse' };
export function voiceLabel(v) {
  const lang = v.lang.replace('_', '-');
  return `${v.name} · ${QLABEL[voiceQuality(v)]} · ${REGION[lang] || lang}`;
}
// Best first: France French, then quality.
export function sortedVoices() {
  const fr = l => l.replace('_', '-') === 'fr-FR' ? 1 : 0;
  return frVoices().slice().sort((a, b) => fr(b.lang) - fr(a.lang) || voiceQuality(b) - voiceQuality(a) || a.name.localeCompare(b.name));
}
function pickVoice() {
  const want = S().settings.voice;
  if (want) {
    const v = voices.find(v => voiceKey(v) === want) || voices.find(v => v.name === want); // older saves used the name
    if (v) return v;
  }
  const frFR = voices.filter(v => v.lang.replace('_', '-') === 'fr-FR');
  const pool = (frFR.length ? frFR : voices).slice().sort((a, b) => voiceQuality(b) - voiceQuality(a));
  const best = voiceQuality(pool[0] || {}) ;
  const top = pool.filter(v => voiceQuality(v) === best);
  for (const n of PREFERRED) { const m = top.find(v => v.name.includes(n)); if (m) return m; }
  return top[0] || pool[0];
}

// auto: true for speech the app starts on its own (a card opening, a reply arriving).
// It never plays when "Lecture automatique" is off or the app isn't on screen.
export function speak(text, { rate, onend, auto = false } = {}) {
  if (!synth) return;
  // Quiet mode: say nothing. A tap on a play button gets a hint about how to turn sound back on.
  if (S().settings.quiet) { if (!auto) dispatchEvent(new Event('pote-quiet')); return; }
  if (auto && (S().settings.autoplay === false || document.visibilityState !== 'visible')) return;
  synth.cancel();
  const clean = text.replace(/<[^>]+>/g, '').replace(/[😂👀🍻]/gu, '');
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = 'fr-FR';
  const v = pickVoice(); if (v) u.voice = v;
  u.rate = rate ?? S().settings.rate ?? 0.95;
  if (onend) u.onend = onend;
  synth.speak(u);
}
export const stopSpeaking = () => synth && synth.cancel();
// Leaving the app (home screen, lock, another app) always stops any speech.
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') { stopSpeaking(); stopListening(); } });
window.addEventListener('pagehide', () => { stopSpeaking(); stopListening(); });

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Rec;

let live = null;
export const stopListening = () => { const r = live; live = null; if (r) try { r.abort(); } catch {} };
// On iPhone, a home-screen app may refuse the microphone ("service-not-allowed") or just never answer. A time limit
// turns that silence into an error ("hang"), so the screen can offer the keyboard's own microphone instead.
export function listen({ maxMs = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!Rec) return reject(new Error('unsupported'));
    const r = new Rec();
    r.lang = 'fr-FR'; r.interimResults = false; r.maxAlternatives = 3;
    let done = false, started = false;
    stopSpeaking(); stopListening(); live = r;
    const end = f => { if (done) return; done = true; clearTimeout(dog); if (live === r) live = null; f(); };
    const dog = setTimeout(() => { end(() => reject(new Error(started ? 'no-speech' : 'hang'))); try { r.abort(); } catch {} }, maxMs + 4000);
    r.onstart = () => { started = true; };
    r.onresult = e => end(() => resolve([...e.results[0]].map(a => a.transcript)));
    r.onerror = e => end(() => reject(new Error(e.error)));
    r.onend = () => end(() => reject(new Error('no-speech')));
    try { r.start(); } catch (e) { return end(() => reject(new Error('hang'))); }
    setTimeout(() => { try { r.stop(); } catch {} }, maxMs);
  });
}

// Similarity for dictation / repeat: word-level, accent- and punctuation-insensitive.
export function norm(s) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
export function similarity(a, b) {
  const A = norm(a).split(' '), B = norm(b).split(' ');
  const dp = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = 0; i <= A.length; i++) dp[i][0] = i;
  for (let j = 0; j <= B.length; j++) dp[0][j] = j;
  for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++)
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
  return Math.max(0, 1 - dp[A.length][B.length] / Math.max(A.length, B.length));
}
// Word-by-word diff for showing what you missed.
export function diffWords(target, attempt) {
  const T = target.split(/\s+/), got = new Set(norm(attempt).split(' '));
  return T.map(w => ({ w, ok: norm(w).split(' ').every(p => !p || got.has(p)) }));
}
