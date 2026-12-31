import { PHRASES, SLANG, SAY, LISTEN, GRAMMAR, READINGS, SCENARIOS, WRITE_PROMPTS, REGISTERS } from './content.js';
import * as st from './store.js';
import { S, update, today, uid } from './store.js';
import * as ai from './ai.js';
import { speak, stopSpeaking, canListen, listen, stopListening, similarity, diffWords, norm, frVoices, sortedVoices, voiceKey, voiceLabel, voiceQuality } from './speech.js';
import { VAPID_PUBLIC } from './config.js';
import { GUIDE } from './guide.js';
import * as notif from './notif.js';
import * as daily from './daily.js';
import * as gloss from './gloss.js';
import { DIALOGUES } from './dialogues.js';
import { SOURCES, shortSearch } from './ecoute.js';
import { VERBS, TENSES, PRON, PRON_EN, conj, variants, choices, spanish, verbOfCard, sentence, howBuilt } from './verbs.js';
import { judge } from './oral.js';
import * as petits from './petits.js';
import { REEL, pickSet as pickReel } from './reel.js';
import { wordOfHour, localNow, FIRST as WH_FIRST, LAST as WH_LAST } from './wordhour.js';
import * as bases from './bases.js';

const app = document.getElementById('app');
const tabs = document.getElementById('tabs');
const $ = (s, el = app) => el.querySelector(s);
const $$ = (s, el = app) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ALL_VOCAB = [...PHRASES, ...SLANG];
const byId = id => ALL_VOCAB.find(x => x.id === id);

// ---------- icons
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/></svg>',
  me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
};
const speakBtn = (text, cls = '') => `<button class="icon-btn ${cls}" data-say="${esc(text)}" aria-label="Écouter">${I.play}</button>`;
const regChip = r => { const R = REGISTERS[r] || REGISTERS[1]; return `<span class="chip ${R.tone}">${R.label}</span>`; };

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
}
function render(html, tab) {
  stopSpeaking(); stopListening();
  app.innerHTML = `<div class="fade-in">${html}</div>`;
  window.scrollTo(0, 0);
  setTab(tab);
}
// Active minutes per day, for the progress dashboard.
let lastTouch = Date.now();
['pointerdown', 'keydown', 'scroll'].forEach(ev => document.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - lastTouch > 120000) return;
  update(s => { s.mins = s.mins || {}; const d = today(); s.mins[d] = Math.round(((s.mins[d] || 0) + 0.5) * 10) / 10; });
}, 30000);

// English subtitles under the app's French, fading as your level goes up.
const glossCfg = () => ({ mode: S().settings.gloss || 'auto', lvl: gloss.levelNum(st.currentCefr()) });
let glossQueued = false;
function glossNow(reset) {
  glossQueued = false;
  const { mode, lvl } = glossCfg();
  if (reset) { gloss.clear(app); gloss.clear(tabs); }
  gloss.apply(app, mode, lvl); gloss.apply(tabs, mode, lvl);
}
new MutationObserver(() => { if (!glossQueued) { glossQueued = true; queueMicrotask(() => glossNow()); } }).observe(app, { childList: true, subtree: true, characterData: true });
function setTab(tab) {
  tabs.classList.toggle('hidden', !tab);
  $$('a', tabs).forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
}
const quiet = () => !!S().settings.quiet;
const quietBtn = () => `<button class="icon-btn quiet-btn${quiet() ? ' on' : ''}" data-quiet aria-label="${quiet() ? 'Mode silencieux activé' : 'Mode silencieux'}">${quiet() ? '🔇' : '🔊'}</button>`;
const topBar = (title, back = '#/') => `<div class="top"><a class="back" href="${back}" aria-label="Retour">${I.back}</a><h2>${title}</h2>${quietBtn()}</div>`;
// Loading cards show a running clock, so you can tell "working" from "stuck". Every Claude call has a time
// limit (2 min, one retry), so past that something is wrong and the card says so.
const loading = (msg, since = Date.now()) => `<div class="card loading-card" data-since="${since}"><div class="spinner"></div><div style="flex:1"><div>${esc(msg)}</div><div class="small muted elapsed" data-nogloss>0 s</div></div></div>`;
const waitNote = sec => sec < 25 ? '' : sec < 90 ? ' · más lento que de costumbre, sigue trabajando…' : sec < 300 ? ' · la conexión parece lenta; Pote reintenta y se rinde solo a los 5 min' : ' · algo anda mal: vuelve atrás e inténtalo de nuevo';
setInterval(() => {
  for (const el of document.querySelectorAll('[data-since]')) {
    const sec = Math.round((Date.now() - +el.dataset.since) / 1000), out = el.querySelector('.elapsed');
    if (out) out.textContent = `${sec < 60 ? sec + ' s' : Math.floor(sec / 60) + ' min ' + String(sec % 60).padStart(2, '0') + ' s'}${'short' in el.dataset ? (sec >= 90 ? ' ⚠️' : '') : waitNote(sec)}`;
  }
}, 1000);
// Same clock inside a busy button.
const busy = (b, msg = '') => { b.disabled = true; b.dataset.since = Date.now(); b.dataset.short = ''; b.innerHTML = `<span class="spinner"></span> ${msg} <span class="elapsed">0 s</span>`; };
const errorCard = e => e.message === 'NO_KEY'
  ? `<div class="card tint-beurre"><b>Branche Claude d'abord.</b><p class="small">Ajoute ta clé API dans <a href="#/settings">Réglages</a> pour les corrections et les conversations.</p></div>`
  : `<div class="card tint-rose"><b>Oups.</b><p class="small">${esc(e.message)}</p></div>`;

function ring(score, size = 64) {
  const r = 26, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, Math.round(score || 0)));
  const col = v >= 80 ? '#5FA273' : v >= 55 ? '#D9A93B' : '#D45A6E';
  return `<svg class="score-ring" viewBox="0 0 64 64" width="${size}" height="${size}"><circle cx="32" cy="32" r="${r}" fill="none" stroke="#EFE6D8" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * v / 100} ${c}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="17" font-weight="700" fill="#25304B">${v}</text></svg>`;
}

// iOS only lets a page speak after a user gesture: unlock speech on the first touch.
const unlockSpeech = () => { if (S().settings.autoplay !== false && !S().settings.quiet) try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {} document.removeEventListener('touchend', unlockSpeech); document.removeEventListener('click', unlockSpeech); };
document.addEventListener('touchend', unlockSpeech); document.addEventListener('click', unlockSpeech);
navigator.serviceWorker?.addEventListener('message', e => { if (e.data?.type === 'nav' && e.data.hash) location.hash = e.data.hash; });

// Quiet mode (🔇): Pote never speaks; listening drills are swapped for silent ones.
document.addEventListener('click', e => {
  if (!e.target.closest('[data-quiet]')) return;
  e.preventDefault(); e.stopPropagation();
  const on = !quiet();
  update(x => { x.settings.quiet = on; });
  if (on) stopSpeaking();
  $$('.quiet-btn').forEach(b => { b.classList.toggle('on', on); b.textContent = on ? '🔇' : '🔊'; });
  const q = $('#quiet'); if (q) q.checked = on;
  toast(on ? '🔇 Mode silencieux : Pote ne parle plus' : '🔊 Le son est revenu');
}, true);
let quietToast = 0;
addEventListener('pote-quiet', () => { if (Date.now() - quietToast > 4000) { quietToast = Date.now(); toast('🔇 Mode silencieux · touche 🔇 pour réactiver'); } });

// global tap-to-speak
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b && b.dataset.say) { e.preventDefault(); speak(b.dataset.say); }
});

// ================= HOME
// Mot de l'heure: same word as the hourly notification (js/wordhour.js).
function wordNow() { const { date, hour } = localNow(); return wordOfHour(date, hour, S().settings.slangLevel); }
let homeSlot = '';
const slotKey = () => { const w = wordNow(); return w.slot.date + w.slot.hour; };
// Back on screen with the home page open and a new hour: show the new word.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !location.hash.replace(/^#\/?/, '') && homeSlot && homeSlot !== slotKey() && !$('#hw')?.matches(':focus')) viewHome();
});
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

function viewHome() {
  const s = S(), d = new Date(), h = d.getHours();
  const hello = h < 5 ? 'Bonne nuit' : h < 18 ? 'Salut' : 'Bonsoir';
  const name = s.settings.name ? `, <em class="fancy">${esc(s.settings.name)}</em>` : '';
  const w = wordNow(); homeSlot = slotKey();
  const nextWord = h >= WH_LAST || h < WH_FIRST ? `prochain à ${WH_FIRST}h` : `prochain à ${h + 1}h`;
  const due = st.dueCards().length;
  const week = st.weekDays();
  const bilanDue = st.bilanDue();
  render(`
    <div class="row between"><div class="tricolore"></div><div class="row" style="gap:8px;margin-top:-14px">${quietBtn()}<a href="#/settings" class="icon-btn" aria-label="Réglages">${I.gear}</a></div></div>
    <div class="row between"><div class="tiny">${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]}</div><a class="chip ciel" href="#/me" style="text-decoration:none">Niveau ${esc(st.currentCefr() || '?')}</a></div>
    <h1 style="margin-top:4px">${hello}${name}.</h1>
    ${bilanPrompt()}
    <p class="muted" style="margin:6px 0 0">T'as combien de temps ?</p>
    <div class="times">
      <button class="time t2" data-go="#/session/2"><b>2</b><span>min · vite fait</span></button>
      <button class="time t5" data-go="#/session/5"><b>5</b><span>min · tranquille</span></button>
      <button class="time t10" data-go="#/session/10"><b>10</b><span>min · motivé</span></button>
    </div>
    <div class="card quickw">
      <textarea id="hw" rows="2" placeholder="Écris n'importe quoi à Pote… français, espagnol, tout mélangé." autocapitalize="sentences">${esc(sessionStorage.getItem('draft') || '')}</textarea>
      <div class="row between" style="margin-top:8px"><span class="small muted">✍️ Pote te corrige</span><button class="btn small" id="hwgo">Envoyer</button></div>
    </div>
    ${daily.homeCard()}
    ${statusBanners().replaceAll('margin:14px 0 0', 'margin:0 0 14px')}

    <div class="card tint-peche">
      <div class="row between"><span class="tiny">Mot de l'heure · ${w.slot.hour}h <span style="text-transform:none;letter-spacing:0;font-weight:400" class="muted">· ${nextWord}</span></span>${regChip(w.reg)}</div>
      <div class="row" style="margin-top:8px"><div class="big-fr" style="flex:1">${esc(w.fr)}</div>${speakBtn(w.fr)}</div>
      <div class="big-en" style="margin-top:2px">${esc(w.en)}</div>
      <div class="ex"><div class="fr">${esc(w.ex)}</div><div class="en">${esc(w.exEn)}</div></div>
      ${w.note ? `<div class="small muted">${esc(w.note)}</div>` : ''}
      <div style="margin-top:12px">${st.hasCard(w.id) ? '<span class="chip sage">✓ dans ton deck</span> <button class="linkish small" id="undowod">Annuler</button>' : `<button class="btn small soft" id="addwod">+ Ajouter à mon deck</button>`}</div>
    </div>

    <div class="grid2">
      <div class="tile" style="background:var(--rose)" data-go="#/journal"><span class="ico">✍️</span><div><h3>Brouillon</h3><p>Écris n'importe comment</p></div></div>
      <div class="tile" style="background:var(--lavande)" data-go="#/lessons#convos"><span class="ico">💬</span><div><h3>Discuter</h3><p>Conversations simulées</p></div></div>
      <div class="tile" style="background:var(--beurre)" data-go="#/lessons#reads"><span class="ico">📖</span><div><h3>Lire</h3><p>Histoires & textos</p></div></div>
      <div class="tile" style="background:var(--bleu-soft)" data-go="#/bilan"><span class="ico">🧭</span><div><h3>Bilan ${bilanDue ? '<span class="chip framboise" style="vertical-align:middle">dispo</span>' : ''}</h3><p>Ton niveau, chaque semaine</p></div></div>
    </div>
    <div class="card" id="basesrow" style="padding:4px 14px;margin-top:14px"></div>
    ${cleanupNote()}

    <div class="card" style="margin-top:14px">
      <div class="row between"><b>Cette semaine</b><span class="small muted">${due ? `${due} carte${due > 1 ? 's' : ''} à revoir` : 'Rien à revoir'}</span></div>
      <div class="week">${week.map((x, i) => `<div class="d">${'DLMMJVS'[x.d.getDay()]}<div class="dot ${x.n ? 'l' + Math.min(3, Math.ceil(x.n / 4)) : ''} ${i === 6 ? 'today' : ''}">${x.n || ''}</div></div>`).join('')}</div>
      <p class="small muted" style="margin:10px 0 0">Pas de série à tenir. Reviens quand t'as 2 minutes.</p>
    </div>
    ${S().flags?.guideSeen ? '' : `<div class="card tint-lavande"><b>Nouveau ici ? 👋</b><p class="small" style="margin:4px 0 10px">2 minutes pour comprendre comment tirer le max de Pote.</p><a class="btn small" href="#/guide">Lire le guide</a></div>`}
    ${ai.hasKey() ? '' : `<div class="card tint-sauge"><b>Branche ton pote</b><p class="small" style="margin:4px 0 10px">Les cartes, l'écoute et les lectures marchent déjà. Pour les corrections, le journal et les conversations, ajoute une clé API Claude.</p><a class="btn small" href="#/settings">Réglages</a></div>`}
  `, 'home');
  $$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  const { slot, ...card } = w;
  const add = $('#addwod'); if (add) add.onclick = () => { st.addCard(card); toast('Ajouté à ton deck'); viewHome(); };
  const bl = $('#bilanlater'); if (bl) bl.onclick = () => { localStorage.poteBilanSnooze = Date.now(); $('#bilanask').remove(); };
  const undo = $('#undowod'); if (undo) undo.onclick = () => { st.removeCard(w.id); toast('Retiré'); viewHome(); };
  const bs = bases.stats();
  $('#basesrow').innerHTML = `<div class="list-row" data-go="#/bases"><div class="ico" style="background:var(--sauge)">🧱</div><div class="meta"><b>Les bases · niveau ${bs.lvl + 1}/${bases.TIERS.length}</b><span>${esc(bs.name)} · ${bs.known}/${bs.total} sus</span></div><span class="small muted">3 min</span></div>`;
  $('#basesrow [data-go]').onclick = () => location.hash = '#/bases';
  const hw = $('#hw');
  hw.oninput = () => { sessionStorage.setItem('draft', hw.value); hw.rows = hw.value.length > 60 || hw.value.includes('\n') ? 5 : 2; };
  hw.oninput();
  $('#hwgo').onclick = () => {
    if (hw.value.trim().length < 3) { hw.focus(); return toast('Écris quelque chose d\'abord !'); }
    location.hash = '#/journal/envoyer';
  };
}

// ================= SESSIONS (micro-drills)
const cardReady = c => c.kind !== 'fix' || !!c.lesson || !!c.en || (ai.hasKey() && ai.online());
// Weekly quiz reminder at the top of home. "Plus tard" hides it for 3 hours, then it asks again.
function bilanPrompt() {
  const d = S().bilanDraft;
  if (d && d.i > 0 && d.i < d.steps.length && Date.now() - d.started < 4 * 864e5) return `<div class="card tint-ciel"><div class="row between"><b>🧭 Ton quiz est en pause</b><span class="chip ciel">${d.i}/${d.steps.length - 1}</span></div>
    <p class="small" style="margin:6px 0 12px">Tes réponses sont gardées. Reprends où t'en étais.</p><a class="btn block" href="#/bilan">Reprendre</a></div>`;
  if (!st.bilanDue() || Date.now() - (+localStorage.poteBilanSnooze || 0) < 3 * 3600e3) return '';
  const first = !S().bilans.length;
  return `<div class="card tint-ciel" id="bilanask"><div class="row between"><b>🧭 ${first ? 'Ton premier quiz de niveau' : 'Ton quiz de la semaine'}</b><span class="chip framboise">à faire</span></div>
    <p class="small" style="margin:6px 0 12px">${first ? 'Commence par là : ~8 minutes pour savoir où t\'en es.' : 'Pas encore fait cette semaine. ~8 minutes : écoute, vocabulaire, tes propres mots, un peu d\'écriture. Ça mesure tes progrès et adapte tes exercices.'}</p>
    <div class="grid2"><a class="btn" href="#/bilan">C'est parti</a><button class="btn soft" id="bilanlater">Plus tard</button></div></div>`;
}
function cleanupNote() {
  const c = S().cleanup; if (!c || (S().cleanupSeen || 0) >= c.date) return '';
  return `<div class="card tint-sauge" data-go="#/menage" style="margin-top:14px"><b>🧹 J'ai fait le ménage dans ton deck</b><p class="small" style="margin:4px 0 0">${c.removed.length} carte${c.removed.length > 1 ? 's' : ''} inutile${c.removed.length > 1 ? 's' : ''} retirée${c.removed.length > 1 ? 's' : ''}, ${c.changed.length} réécrite${c.changed.length > 1 ? 's' : ''}. Chaque erreur est devenue une mini-leçon. <u>Voir</u></p></div>`;
}
function viewMenage() {
  update(s => { s.cleanupSeen = Date.now(); });
  const c = S().cleanup || { removed: [], changed: [] };
  const left = Object.values(S().cards).filter(needsReview).length;
  render(`
    ${topBar('Ménage du deck', '#/pack/deck')}
    <p class="muted" style="margin:-6px 0 14px">Pote relit chaque carte que tu n'as pas choisie dans une liste : il retire celles qui n'apprennent rien, réécrit celles qui sont mal faites, et transforme chaque erreur en mini-leçon. Ensuite il relit régulièrement tes cartes (les nouvelles le lendemain, les autres une fois par mois) pour réécrire ce que personne ne dirait en vrai. Tu peux tout remettre.</p>
    ${S().flags?.reviewErr ? `<div class="card flat tint-rose small">Pote n’a pas pu relire tes cartes : ${esc(S().flags.reviewErr.msg)}</div>` : ''}
    ${left ? `<div class="card flat tint-ciel small">${left} carte${left > 1 ? 's' : ''} pas encore relue${left > 1 ? 's' : ''}${ai.hasKey() && ai.online() ? ' : Pote s’en occupe.' : ' (il faut être en ligne).'}</div>` : ''}
    <div class="card" style="padding:4px 16px"><h2 style="margin:12px 0 4px">Retirées (${c.removed.length})</h2>
      ${c.removed.map(({ card: v, reason }) => `<div class="slang"><div class="head"><div class="fr" style="flex:1">${v.kind === 'fix' ? `<s class="muted">${esc(v.orig)}</s> → ` : ''}${esc(v.fr)}</div><button class="btn small soft" data-back="${esc(v.id)}">Remettre</button></div><div class="small muted">${esc(reason)}</div></div>`).join('') || '<div class="empty">—</div>'}
    </div>
    <div class="card" style="padding:4px 16px"><h2 style="margin:12px 0 4px">Réécrites (${c.changed.length})</h2>
      ${c.changed.map(x => { const v = S().cards[x.id]; if (!v) return ''; return `<div class="slang"><div class="head"><div class="fr" style="flex:1">${esc(v.fr)}</div><button class="btn small soft" data-undo="${esc(x.id)}">Annuler</button></div><div>${esc(v.en)}</div><div class="small muted">Avant : ${x.was ? esc(x.was) : `${esc(x.prev.fr)}${x.prev.en !== v.en ? ` · ${esc(x.prev.en)}` : ''}`}</div><div class="small muted">${esc(x.reason)}</div></div>`; }).join('') || '<div class="empty">—</div>'}
    </div>
    <button class="btn soft block" id="again">Tout relire à nouveau</button>`, 'lessons');
  $$('[data-back]').forEach(b => b.onclick = () => { st.restoreCard(b.dataset.back); toast('Remise dans ton deck'); viewMenage(); });
  $$('[data-undo]').forEach(b => b.onclick = () => { st.revertChange(b.dataset.undo); toast('Remise comme avant'); viewMenage(); });
  $('#again').onclick = () => {
    update(s => { for (const v of Object.values(s.cards)) if (!v.keep) { delete v.reviewed; delete v.reviewTries; delete v.natAt; } delete s.flags?.natDay; });
    toast('Pote relit tout ton deck'); reviewDeck().then(() => { viewMenage(); naturalDeck(); });
  };
}
function buildSession(mins, only) {
  if (only === 'bases') { const out = []; for (let k = 0; k < 3; k++) { const it = makeItem('bases', out); if (it) out.push(it); } return out; }
  if (only) return [makeItem(only, [], true)].filter(Boolean);
  const n = mins <= 2 ? 4 : mins <= 5 ? 8 : 14;
  // Reviews first: what's about to slip matters more than something new.
  // Verbs always get their place (multiple choice, mixed tenses): 1 round in 2 min, 2 in 5 min, 3 in 10 min, plus a round
  // said out loud. Little words and real-speed listening take turns in 5 min; 10 min has both.
  const maxRev = mins <= 2 ? 2 : mins <= 5 ? 3 : 7;
  const maxNew = mins <= 2 ? 1 : mins <= 5 ? 2 : 3;
  const items = st.dueCards().filter(cardReady).slice(0, maxRev).map(c => ({ type: 'card', card: c, key: 'c' + c.id }));
  let nNew = 0;
  const add = t => {
    if (items.length >= n || (t === 'new' && nNew >= maxNew)) return;
    const it = makeItem(t, items); if (!it) return;
    items.push(it); if (it.type === 'new') nNew++;
  };
  const plan = mins <= 2 ? ['verb', ...shuffle(['oral', 'new', pick(['petits', 'reel', 'bases'])]), 'say']
    : mins <= 5 ? ['verb', 'verb', 'oral', pick(['petits', 'reel']), pick(['new', 'new', 'bases']), pick(['bases', 'grammar']), 'new', 'say']
    : ['verb', 'verb', 'verbtype', 'oral', 'petits', 'reel', 'new', 'say', 'bases', 'grammar', 'new', 'listen', 'speak', 'new'];
  plan.forEach(add);
  for (let k = 0; items.length < n && k < 20; k++) add(pick(['listen', 'say', 'new']));
  const reviews = items.filter(i => i.type === 'card'), rest = shuffle(items.filter(i => i.type !== 'card'));
  // Start with a review (warm-up), then mix.
  return [...reviews.slice(0, 1), ...shuffle([...reviews.slice(1), ...rest])];
}
function makeItem(type, existing = [], alone = false) {
  const used = new Set(existing.map(i => i.key));
  const s = S();
  const fresh = (arr, keyf) => arr.filter(x => !used.has(keyf(x)));
  // Quiet: nothing to listen to and nothing to say out loud.
  if (quiet() && type === 'oral') type = 'verb';
  if (quiet() && type === 'reel') type = existing.some(i => i.type === 'petits') ? 'bases' : 'petits';
  if (quiet() && (type === 'listen' || type === 'speak')) return makeItem(existing.some(i => i.type === 'bases') ? 'say' : 'bases', existing);
  if (type === 'bases') {
    const avoid = new Set(existing.filter(i => i.type === 'bases').flatMap(i => i.items.map(x => x.id)));
    const its = bases.pickSet(4, avoid); return its.length ? { type, items: its, key: 'bs' + existing.length } : makeItem('say', existing);
  }
  if (type === 'new') {
    const pool = fresh(ALL_VOCAB.filter(v => !st.hasCard(v.id) && !st.isBlocked(v.id) && v.reg <= s.settings.slangLevel), v => 'n' + v.id);
    const lvlFirst = pool.filter(v => PHRASES.includes(v));
    const it = pick(lvlFirst.length && Math.random() < 0.55 ? lvlFirst : pool);
    return it && { type, item: it, key: 'n' + it.id };
  }
  if (type === 'say') { const lvl = (s.bilans[0]?.cefr || 'A2').startsWith('B') ? 3 : 2; const it = pick(fresh(SAY.filter(x => x.lvl <= lvl), x => 's' + x.id)); return it && { type, item: it, key: 's' + it.id }; }
  if (type === 'listen') { const it = pick(fresh(LISTEN, x => 'l' + x.id)); return it && { type, item: it, key: 'l' + it.id }; }
  if (type === 'petits') return { type, items: petits.pickSet(4, s.petitStats), key: 'pm' + existing.length };
  if (type === 'reel') return { type, items: pickReel(3, s.reelStats), key: 'rl' + existing.length };
  if (type === 'verb' || type === 'verbtype' || type === 'oral') {
    const typed = type === 'verbtype', used = existing.filter(i => i.type === 'verb' || i.type === 'oral').flatMap(i => i.items);
    if (type === 'oral') return { type, items: pickVerbSet(alone ? 5 : 3, used), key: 'or' + existing.length };
    return { type: 'verb', typed, items: pickVerbSet(typed ? 3 : alone ? 8 : 4, used), key: 'vb' + existing.length };
  }
  if (type === 'grammar') { const it = pick(fresh(GRAMMAR, x => 'g' + x.id)); return it && { type, item: it, q: pick(it.quiz), key: 'g' + it.id }; }
  if (type === 'speak') {
    if (!canListen) return makeItem('listen', existing);
    const it = pick(fresh(LISTEN.filter(x => x.lvl <= 2), x => 'k' + x.id)); return it && { type, item: it, key: 'k' + it.id };
  }
  if (type === 'card') {
    // From a notification with nothing due yet: practise the card coming up soonest.
    const c = st.dueCards().find(c => cardReady(c) && !used.has('c' + c.id)) || (existing.length ? null : Object.values(s.cards).sort((a, b) => a.due - b.due)[0]);
    return c && { type, card: c, key: 'c' + c.id };
  }
  if (type === 'fix') { const c = Object.values(s.cards).filter(c => c.kind === 'fix' && cardReady(c)).sort((a, b) => a.due - b.due)[0]; return c ? { type: 'card', card: c, key: 'c' + c.id } : makeItem('say', existing); }
  return null;
}

const KIND = {
  card: ['Tu te souviens ?', 'ciel'], prod: ['À toi de le dire', 'peche'], new: ['Nouveau', 'beurre'], say: ['Comment on dit ?', 'lavande'], listen: ['Écoute', 'sage'],
  fix: ['Leçon perso', 'rose'], verb: ['Verb gym', 'beurre'], grammar: ['Grammaire de poche', 'ciel'], speak: ['Répète', 'sage'], bases: ['Les bases', 'sage'],
  oral: ['À voix haute', 'peche'], petits: ['Petits mots', 'ciel'], reel: ['Vrai français', 'sage'],
};

function viewSession(mins, only) {
  const items = buildSession(mins, only);
  let i = 0, score = 0;
  if (!items.length) { render(`${topBar('Session')}<div class="empty">Rien pour l'instant. Ajoute des mots depuis Leçons !</div>`); return; }
  const next = (ok, info = {}) => {
    const it = items[i];
    const type = it.type === 'card' ? (it.card.kind === 'fix' ? 'lesson' : 'card') : it.type;
    st.logAnswer({ type, id: it.card?.id || it.item?.id || '', ok: !!ok, ...info });
    if (ok) score++; st.tick(); i++; i < items.length ? step() : finish();
  };
  const step = () => {
    const it = items[i];
    const [label, tone] = it.type === 'card' ? (it.card.kind === 'fix' ? KIND.fix : it.card.stage === 'prod' ? KIND.prod : KIND.card) : KIND[it.type];
    render(`
      <div class="top"><a class="back" href="#/" aria-label="Quitter">${I.back}</a><div class="progress"><i style="width:${(i / items.length) * 100}%"></i></div><span class="small muted">${i + 1}/${items.length}</span>${quietBtn()}</div>
      <div class="card drill" id="drill"><div class="kind"><span class="chip ${tone}">${label}</span></div><div id="dbody" style="display:flex;flex-direction:column;flex:1"></div></div>`);
    DRILLS[it.type](it, $('#dbody'), next);
  };
  const finish = () => {
    const msg = score >= items.length * 0.8 ? 'Trop fort.' : score >= items.length * 0.5 ? 'Pas mal du tout.' : 'Ça rentre, petit à petit.';
    render(`
      <div style="text-align:center;padding-top:40px">
        <div class="tricolore" style="margin:0 auto 18px"></div>
        <h1>Bravo <em class="fancy">!</em></h1>
        <p class="muted">${items.length} activités · ${msg}</p>
        <div style="margin:22px auto">${ring(Math.round(score / items.length * 100), 110)}</div>
        <div class="stack" style="max-width:300px;margin:0 auto">
          <button class="btn block" id="again">Encore ${mins} min</button>
          <a class="btn block soft" href="#/">Retour</a>
        </div>
      </div>`, 'home');
    $('#again').onclick = () => viewSession(mins, only);
  };
  step();
}

const DRILLS = {
  bases(it, el, next) {
    let k = 0, right = 0;
    const step = () => {
      const x = it.items[k], m = bases.mode(x), bs = bases.stats();
      el.innerHTML = `<div class="row between"><span class="small muted">${esc(x.cat)}</span><span class="small muted">${k + 1}/${it.items.length}</span></div>
        <p class="small muted" style="margin:10px 0 2px">Comment on dit :</p>
        <div class="big-en" style="font-size:24px;font-weight:600;color:var(--ink)">${esc(x.es)}</div>
        ${m === 'choice' ? `<div class="options" style="margin-top:14px">${bases.options(x).map(o => `<button class="opt" data-id="${o.id}">${esc(o.fr)}</button>`).join('')}${IDK}</div>`
          : `<input id="ans" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="En français…" style="margin-top:14px">`}
        <div id="fb" style="min-height:22px;margin-top:10px"></div>
        <div class="next-bar"><button class="btn block ${m === 'choice' ? 'hidden' : ''}" id="ok">Vérifier</button></div>
        <p class="tiny" style="text-align:center;margin-top:8px;text-transform:none;letter-spacing:0">Les bases · niveau ${bs.lvl + 1} · ${bs.all}/${bs.of} sus</p>`;
      let done = false;
      const show = (ok, note = '') => {
        done = true; if (ok) right++;
        bases.record(x, ok);
        const g = bases.gender(x);
        $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><b>${ok ? '✓ ' : ''}${esc(x.fr)}</b>${g ? ` <span class="small muted">(${g})</span>` : ''} ${speakBtn(x.fr, 'tiny-btn')}${x.answers.length > 1 ? `<div class="small muted">aussi : ${esc(x.answers.slice(1).join(', '))}</div>` : ''}${note ? `<div class="small">${note}</div>` : ''}</div>`;
        speak(x.fr);
        const b = $('#ok', el); b.classList.remove('hidden'); b.textContent = k + 1 < it.items.length ? 'Suivant' : 'Fini';
      };
      const go = () => {
        if (done) { k++; return k < it.items.length ? step() : next(right >= Math.ceil(it.items.length * 0.75)); }
        const v = $('#ans', el)?.value || ''; if (!v.trim()) return $('#ans', el).focus();
        const r = bases.check(x, v);
        show(r.ok, r.ok ? (r.spelling ? `Attention à l'orthographe : <b>${esc(r.hit)}</b>` : '') : `Toi : ${esc(v)}`);
      };
      $('#ok', el).onclick = go;
      const a = $('#ans', el); if (a) { a.focus(); a.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }; }
      const lockOpts = () => { $$('.opt', el).forEach(o => { o.disabled = true; }); const k = $('[data-idk]', el); if (k) k.disabled = true; };
      $$('.opt', el).forEach(b => b.onclick = () => {
        if (done) return;
        const ok = b.dataset.id === x.id;
        lockOpts();
        b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $(`.opt[data-id="${x.id}"]`, el).classList.add('right');
        show(ok, ok ? 'La prochaine fois, tu l\'écris toi-même.' : '');
      });
      const idk = $('[data-idk]', el);
      if (idk) idk.onclick = () => { if (done) return; lockOpts(); idk.classList.add('chosen'); $(`.opt[data-id="${x.id}"]`, el).classList.add('right'); show(false); };
    };
    step();
  },
  card(it, el, next) {
    const c = it.card;
    const grades = `<div class="grades hidden" id="grades">${['Raté', 'Dur', 'Bien', 'Facile'].map((l, g) => `<button class="g${g}" data-g="${g}">${l}<small>${st.previewLabel(c, g)}</small></button>`).join('')}</div>`;
    const ex = c.ex ? `<div class="ex"><div class="fr">${esc(c.ex)} ${speakBtn(c.ex, 'tiny-btn')}</div><div class="en">${esc(c.exEn)}</div></div>` : '';
    const showGrades = suggest => {
      $('#grades', el).classList.remove('hidden');
      if (suggest != null) $(`#grades [data-g="${suggest}"]`, el).classList.add('suggest');
    };
    const bind = () => $$('#grades button', el).forEach(b => b.onclick = () => {
      const g = +b.dataset.g; const r = st.review(c.id, g);
      if (r.promoted) toast('↑ Niveau 2 : maintenant tu vas le dire toi-même');
      next(g >= 2);
    });
    if (needsReview(c) && c.kind === 'fix' && ai.hasKey() && ai.online() && !it.waited) {
      el.innerHTML = loading('Pote te prépare la leçon…');
      it.waited = true;
      const wait = reviewing ? reviewing.then(() => needsReview(S().cards[c.id] || {}) ? reviewDeck(S().cards[c.id]) : null) : reviewDeck(c);
      return Promise.race([wait, new Promise(z => setTimeout(z, 15000))]).then(() => {
        if (!document.body.contains(el)) return;
        const now = S().cards[c.id];
        if (!now) {
          const r = (S().cleanup?.removed || []).find(x => x.card.id === c.id);
          el.innerHTML = `<p class="small muted" style="margin:0">Carte retirée de ton deck</p><div class="fix-ctx" style="font-size:20px"><s>${esc(c.orig || c.fr)}</s></div><p class="small">${esc(r?.reason || 'Pas utile')}. Rien à travailler ici.</p><div class="next-bar"><button class="btn block" id="go">Suivant</button></div>`;
          $('#go', el).onclick = () => next(true); return;
        }
        it.card = now; DRILLS.card(it, el, next);
      });
    }
    if (c.kind === 'fix') return fixLesson(c, el, next, grades, showGrades, bind);
    return wordExercise(c, el, next);
  },
  new(it, el, next) {
    // A new phrase: learn it, then use it right away. "Je connais déjà" has to be proved.
    const v = it.item;
    el.innerHTML = `
      <div class="row between">${regChip(v.reg)}</div>
      <div class="row" style="margin-top:10px"><div class="big-fr" style="flex:1">${esc(v.fr)}</div>${speakBtn(v.fr)}</div>
      <div class="big-en" style="margin-top:4px">${esc(v.en)}</div>
      <div class="ex"><div class="row"><div class="fr" style="flex:1">${esc(v.ex)}</div>${speakBtn(v.ex)}</div><div class="en">${esc(v.exEn)}</div></div>
      ${v.note ? `<p class="small muted">${esc(v.note)}</p>` : ''}
      <div class="next-bar stack-col">
        <div class="grid2" style="width:100%"><button class="btn soft" id="know">Je la connais déjà</button><button class="btn" id="add">Je l'apprends</button></div>
        <button class="linkish small" id="block">Pas pour moi, ne plus me la montrer</button>
      </div>`;
    speak(v.fr, { auto: true });
    $('#block', el).onclick = () => { st.blockItem(v.id); toast('Ok, elle ne reviendra plus'); next(true, { mode: 'skip', q: v.fr }); };
    // Prove it: say it from English. Right → it goes in as known; wrong → as new.
    $('#know', el).onclick = () => {
      const c = { ...v, id: v.id, stage: 'prod' };
      exercise(el, c, 'translate', true, (g, info) => { st.addCard(v, 'slang', { known: g >= 2 }); if (g >= 2) toast('Ajoutée comme connue'); }, next);
    };
    // Learning it: use it once in a sentence (pick the right one).
    $('#add', el).onclick = () => {
      st.addCard(v);
      const c = { ...v, stage: 'recog' };
      exercise(el, c, localCloze(c) ? 'cloze' : 'meaning', false, () => {}, next);
    };
  },
  verb(it, el, next) {
    let k = 0, right = 0;
    const advance = () => { k++; k < it.items.length ? step() : next(right >= Math.ceil(it.items.length * 0.66), { mode: it.typed ? 'type' : 'choice' }); };
    const choose = x => {
      const opts = choices(x.v, x.i, x.t);
      el.innerHTML = `${verbCue(x)}<div class="options" style="margin-top:14px">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.fr)}</button>`).join('')}${IDK}</div>
        <div id="fb"></div><div class="small muted" style="margin-top:8px">${k + 1}/${it.items.length}</div>
        <div class="next-bar hidden" id="nb"><button class="btn block">Suivant</button></div>`;
      const pickOpt = b => {
        const o = b && opts[+b.dataset.i], ok = !!o?.ok; if (ok) right++;
        $$('.opt', el).forEach(z => { z.disabled = true; if (opts[+z.dataset.i].ok) z.classList.add('right'); });
        const i = $('[data-idk]', el); i.disabled = true; if (!b) i.classList.add('chosen');
        if (b && !ok) b.classList.add('wrong');
        logVerb(x, ok, false);
        $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><div class="row"><div style="flex:1">${ok ? '✓ ' : ''}${verbAnswer(x)}</div>${speakBtn(verbSentence(x).fr, 'tiny-btn')}</div>${o?.why ? `<div class="small">${esc(o.why)}</div>` : ''}${!ok && !/raíz|se arma/.test(o?.why || '') && howBuilt(x.v, x.t) ? `<div class="small muted">${esc(howBuilt(x.v, x.t))}</div>` : ''}</div>`;
        speak(verbSentence(x).fr); $('#nb', el).classList.remove('hidden');
      };
      $$('.opt', el).forEach(b => b.onclick = () => pickOpt(b));
      $('[data-idk]', el).onclick = () => pickOpt(null);
      $('#nb button', el).onclick = advance;
    };
    const step = () => {
      const x = it.items[k];
      if (!it.typed) return choose(x);
      el.innerHTML = `${verbCue(x)}<input id="ans" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="ex : je suis allé" style="margin-top:14px">
        <div id="fb" class="small" style="min-height:22px;margin-top:8px"></div><div class="small muted">${k + 1}/${it.items.length}</div>
        <div class="next-bar"><button class="btn block" id="ok">Vérifier</button></div>`;
      let done = false;
      const go = () => {
        if (done) return advance();
        const ok = checkVerb(x, $('#ans', el).value); done = true; if (ok) right++;
        logVerb(x, ok);
        $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? '✓ ' : '✗ '}${verbAnswer(x)}</div>`;
        speak(verbSentence(x).fr);
        $('#ok', el).textContent = 'Suivant';
      };
      $('#ok', el).onclick = go;
      $('#ans', el).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    };
    step();
  },
  listen(it, el, next) {
    const x = it.item;
    el.innerHTML = `
      <p style="margin:0 0 12px">Écoute et écris ce que t'entends.</p>
      <div class="row" style="gap:12px"><button class="btn bleu" id="play">${I.play.replace('<svg', '<svg width="18" height="18"')} Écouter</button><button class="btn soft small" id="slow">Lentement</button></div>
      <textarea id="ans" placeholder="Écris ici…" style="min-height:90px;margin-top:14px" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
      <div id="fb"></div>
      <div class="next-bar"><button class="btn block" id="go">Vérifier</button></div>`;
    $('#play', el).onclick = () => speak(x.fr);
    $('#slow', el).onclick = () => speak(x.fr, { rate: 0.65 });
    let checked = false, ok = false;
    $('#go', el).onclick = () => {
      if (checked) return next(ok);
      const a = $('#ans', el).value.trim();
      const sim = similarity(x.fr, a); ok = sim >= 0.75; checked = true;
      const words = diffWords(x.fr, a).map(w => `<span class="word ${w.ok ? 'ok' : 'miss'}">${esc(w.w)}</span>`).join(' ');
      $('#fb', el).innerHTML = `<div class="feedback ${sim >= .9 ? 'good' : sim >= .6 ? 'mid' : 'bad'}"><b>${sim >= .9 ? 'Parfait !' : sim >= .6 ? 'Presque !' : 'Pas facile celle-là.'}</b> <span class="small">${Math.round(sim * 100)}%</span><div class="natural">${words}</div><div class="small muted">${esc(x.en)}</div></div>`;
      $('#go', el).textContent = 'Suivant';
    };
  },
  say(it, el, next) {
    const x = it.item;
    el.innerHTML = `
      <p style="margin:0" class="big-en"><b>${esc(x.en)}</b></p>
      <button class="btn ghost small" id="hint" style="align-self:flex-start;padding-left:0">Un indice ?</button>
      <textarea id="ans" placeholder="En français… (même approximatif)" style="min-height:90px"></textarea>
      <div id="fb"></div>
      <div class="next-bar"><button class="btn block" id="go">${ai.hasKey() && ai.online() ? 'Vérifier avec Pote' : 'Voir la réponse'}</button></div>`;
    $('#hint', el).onclick = e => { e.target.outerHTML = `<p class="small muted">💡 ${esc(x.hint)}</p>`; };
    let stage = 0, ok = false;
    const selfRate = () => {
      const a = $('#ans', el).value.trim(), sim = a ? Math.max(...x.models.map(m => similarity(m, a))) : -1;
      $('#fb', el).innerHTML = `<div class="feedback mid"><div class="small muted">Version naturelle :</div><div class="row"><div class="natural" style="flex:1">${esc(x.models[0])}</div>${speakBtn(x.models[0])}</div>${x.models[1] ? `<div class="small">ou : ${esc(x.models[1])}</div>` : ''}</div>
        ${sim >= 0 ? `<div class="small" style="margin-top:6px">${sim >= 0.8 ? '✓ Très proche.' : sim >= 0.5 ? 'Pas loin.' : a ? 'Compare bien.' : ''}</div>` : ''}
        <div class="next-bar"><button class="btn block" id="nx">Suivant</button></div>`;
      $('#go', el).classList.add('hidden');
      $('#nx', el).onclick = () => next(sim >= 0.8, { mode: 'local', q: x.en, a });
    };
    $('#go', el).onclick = async () => {
      if (stage === 2) return next(ok, { mode: 'claude', q: x.en, a: it.said || '' });
      const a = $('#ans', el).value.trim();
      if (!ai.hasKey() || !a || !ai.online()) return selfRate();
      stage = 1; const btn = $('#go', el); busy(btn, 'Pote réfléchit…');
      try {
        const r = await ai.checkAnswer(x.en, a, x.models);
        ok = r.verdict === 'parfait'; it.said = a;
        st.logMistakes(r.corrections || [], 'drill', a);
        const cls = { parfait: 'good', presque: 'mid', pas_encore: 'bad' }[r.verdict];
        const title = { parfait: 'Parfait !', presque: 'Presque !', pas_encore: 'Pas encore.' }[r.verdict];
        $('#fb', el).innerHTML = `<div class="feedback ${cls}"><b>${title}</b>
          ${r.better && r.verdict !== 'parfait' ? `<div class="small" style="margin-top:6px">Corrigé : ${esc(r.better)}</div>` : ''}
          <div class="small muted" style="margin-top:6px">Comme un Parisien :</div><div class="row"><div class="natural" style="flex:1">${esc(r.natural)}</div>${speakBtn(r.natural)}</div>
          <div class="small">${esc(r.why)}</div></div>`;
        stage = 2; btn.disabled = false; btn.textContent = 'Suivant';
      } catch (e) { $('#fb', el).innerHTML = errorCard(e); btn.disabled = false; btn.textContent = 'Voir la réponse'; stage = 0; $('#go', el).onclick = selfRate; }
    };
  },
  grammar(it, el, next) {
    const g = it.item, q = it.q;
    el.innerHTML = `
      <h3>${esc(g.title)}</h3><p class="small muted" style="margin:2px 0 0">${esc(g.hook)}</p>
      <div class="grammar-body">${g.body}</div>
      <div class="card flat tint-beurre" style="margin:10px 0 0;padding:14px"><b>${esc(q.q)}</b><div class="options">${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}${IDK}</div></div>
      <div class="next-bar hidden" id="nb"><button class="btn block">Suivant</button></div>`;
    let ok = false;
    const pickOpt = b => {
      ok = !!b && +b.dataset.i === q.a;
      $$('.opt', el).forEach(o => { o.disabled = true; if (+o.dataset.i === q.a) o.classList.add('right'); });
      const k = $('[data-idk]', el); k.disabled = true; if (!b) k.classList.add('chosen');
      if (b && !ok) b.classList.add('wrong');
      $('#nb', el).classList.remove('hidden');
    };
    $$('.opt', el).forEach(b => b.onclick = () => pickOpt(b));
    $('[data-idk]', el).onclick = () => pickOpt(null);
    $('#nb button', el).onclick = () => next(ok);
  },
  speak(it, el, next) {
    const x = it.item;
    el.innerHTML = `
      <p class="small muted" style="margin:0 0 8px">Écoute, puis répète à voix haute.</p>
      <div class="row"><div class="big-fr" style="flex:1;font-size:26px">${esc(x.fr)}</div>${speakBtn(x.fr)}</div>
      <div class="small muted">${esc(x.en)}</div>
      <div style="text-align:center;margin:26px 0 8px"><button class="btn rose" id="rec" style="padding:18px 26px">${I.mic.replace('<svg', '<svg width="20" height="20"')} Parler</button></div>
      <div id="fb"></div>
      <div class="next-bar grid2"><button class="btn soft" id="skip">Passer</button><button class="btn" id="go" disabled>Suivant</button></div>`;
    let ok = false;
    $('#rec', el).onclick = async () => {
      const b = $('#rec', el); b.disabled = true; b.innerHTML = '<span class="spinner"></span> J\'écoute…';
      try {
        const alts = await listen();
        const best = alts.map(a => ({ a, s: similarity(x.fr, a) })).sort((p, q) => q.s - p.s)[0];
        ok = best.s >= 0.75;
        const words = diffWords(x.fr, best.a).map(w => `<span class="word ${w.ok ? 'ok' : 'miss'}">${esc(w.w)}</span>`).join(' ');
        $('#fb', el).innerHTML = `<div class="feedback ${best.s >= .9 ? 'good' : best.s >= .6 ? 'mid' : 'bad'}"><b>${Math.round(best.s * 100)}%</b> <span class="small">compris : « ${esc(best.a)} »</span><div class="natural">${words}</div><div class="small muted">Les mots soulignés n'ont pas été reconnus. Réessaie en articulant.</div></div>`;
      } catch (e) { $('#fb', el).innerHTML = `<div class="feedback mid small">Micro indisponible (${esc(e.message)}). Sur iPhone : Réglages → Safari → Micro, ou passe.</div>`; }
      b.disabled = false; b.innerHTML = `${I.mic.replace('<svg', '<svg width="20" height="20"')} Encore`;
      $('#go', el).disabled = false;
    };
    $('#go', el).onclick = () => next(ok);
    $('#skip', el).onclick = () => next(false);
  },
  // Say it: the Spanish sentence, then the French out loud. The phone turns speech into text and the sound is compared
  // (oral.js). If the microphone doesn't work inside the app, the keyboard's own microphone does the same job.
  oral(it, el, next) {
    let k = 0, right = 0;
    const micOk = () => canListen && !S().flags?.micOff;
    const setMic = off => update(s => { s.flags = { ...(s.flags || {}), micOff: off ? Date.now() : 0 }; });
    const micIcon = I.mic.replace('<svg', '<svg width="20" height="20"');
    const step = (note = '') => {
      const x = it.items[k]; let verdict = null, busyMic = false, quietTries = 0;
      const mic = micOk();
      el.innerHTML = `${verbCue(x)}
        ${mic ? `<div style="text-align:center;margin:20px 0 4px"><button class="btn rose" id="rec" style="padding:16px 26px">${micIcon} Dilo en francés</button><div class="small muted" id="mst" style="margin-top:8px" data-nogloss>Toca y di la frase completa.</div></div>`
          : `<textarea id="ans" rows="2" placeholder="Di la frase en francés…" autocapitalize="off" autocomplete="off" spellcheck="false" style="margin-top:14px"></textarea>
            <p class="small muted" style="margin:6px 0 0" data-nogloss>Toca el 🎤 del teclado del iPhone y habla. El teclado tiene que estar en francés (🌐).</p>`}
        <div id="fb" data-nogloss>${note ? `<div class="feedback mid small">${esc(note)}</div>` : ''}</div>
        <div class="row between" style="margin-top:8px"><span class="small muted">${k + 1}/${it.items.length}</span>${canListen ? `<button class="linkish small" id="swap" data-nogloss>${mic ? '⌨️ Usar el teclado' : '🎤 Probar el micrófono'}</button>` : ''}</div>
        <div class="next-bar stack-col"><button class="btn block ${mic ? 'hidden' : ''}" id="ok">Vérifier</button>${IDK}</div>`;
      const alive = () => document.body.contains(el) && el.contains(fb);
      const fb = $('#fb', el);
      const settle = (ok, heard, why = '') => {
        verdict = ok;
        ['#rec', '#ans', '#swap', '[data-idk]'].forEach(q => { const n = $(q, el); if (n) n.disabled = true; });
        $('#rec', el)?.parentElement.remove(); $('#swap', el)?.classList.add('hidden'); $('[data-idk]', el).classList.add('hidden');
        fb.innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><div class="row"><div style="flex:1">${ok ? '✓ ' : ''}${verbAnswer(x)}</div>${speakBtn(verbSentence(x).fr, 'tiny-btn')}</div>
          ${heard ? `<div class="small muted">Te oí: « ${esc(heard)} »</div>` : ''}${why ? `<div class="small">${esc(why)}</div>` : ''}
          ${!ok && heard ? '<button class="linkish small" id="fair" style="margin-top:6px">🙋 Me oyó mal: lo dije bien</button>' : ''}</div>`;
        const f = $('#fair', el); if (f) f.onclick = () => { stopSpeaking(); settle(true, ''); };
        speak(verbSentence(x).fr);
        const b = $('#ok', el); b.classList.remove('hidden'); b.textContent = 'Suivant';
      };
      const hear = alts => {
        const r = judge(x, verbSentence(x).tail, alts);
        if (r.unclear) { fb.innerHTML = `<div class="feedback mid small">No te entendí bien${r.heard ? `: « ${esc(r.heard)} »` : ''}. Otra vez, sin prisa. <button class="linkish small" id="fair">🙋 Lo dije bien</button></div>`; $('#fair', el).onclick = () => settle(true, ''); return; }
        settle(r.ok, r.heard, r.why);
      };
      const rec = $('#rec', el);
      if (rec) rec.onclick = async () => {
        if (busyMic) return; busyMic = true; fb.innerHTML = '';
        rec.innerHTML = '<span class="spinner"></span> Te escucho…';
        try { const alts = await listen(); if (!alive() || verdict != null) return; hear(alts); }
        catch (e) {
          if (!alive() || verdict != null) return;
          const soft = e.message === 'no-speech' || e.message === 'aborted';
          if (!soft && e.message !== 'network') { setMic(true); return step('El micrófono no funciona dentro de la app. Usa el del teclado: hace lo mismo.'); }
          fb.innerHTML = `<div class="feedback mid small">${soft ? 'No oí nada. Toca y habla enseguida.' : 'El reconocimiento de voz necesita internet.'}${++quietTries >= 2 || !soft ? ' Si no funciona, prueba « Usar el teclado ».' : ''}</div>`;
        }
        busyMic = false; if (verdict == null) rec.innerHTML = `${micIcon} Dilo en francés`;
      };
      const sw = $('#swap', el); if (sw) sw.onclick = () => { stopListening(); setMic(mic); step(); };
      $('[data-idk]', el).onclick = () => { stopListening(); settle(false, '', howBuilt(x.v, x.t)); };
      const go = () => {
        if (verdict == null) { const a = $('#ans', el)?.value.trim(); return a ? hear([a]) : $('#ans', el)?.focus(); }
        stopSpeaking(); if (verdict) right++;
        logVerb(x, verdict, false); // no card on a miss: the phone may simply have misheard
        k++; k < it.items.length ? step() : next(right >= Math.ceil(it.items.length * 0.66), { mode: mic ? 'voice' : 'keyboard' });
      };
      $('#ok', el).onclick = go;
      const a = $('#ans', el); if (a) a.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    };
    step();
  },
  petits(it, el, next) {
    choiceRound(it, el, next, 'petitStats', x => ({
      top: `<p class="small muted" style="margin:0 0 2px">En español dirías:</p><div class="es">${esc(x.es)}</div><p class="small muted" style="margin:0 0 2px">En francés:</p>
        <div class="fr-gap">${esc(x.before)}<span class="blank">___</span>${esc(x.after)}</div>`,
      opts: x.opts, right: x.opts[0],
      after: `<b>${esc(petits.full(x))}</b>`, why: x.tip || petits.RULES[x.cat].rule, more: x.tip ? petits.RULES[x.cat].rule : '', say: petits.full(x),
    }));
  },
  reel(it, el, next) {
    choiceRound(it, el, next, 'reelStats', x => ({
      top: `<p style="margin:0 0 12px" data-nogloss>Así suena de verdad. ¿Qué quiere decir?</p><div class="row" style="gap:12px"><button class="btn bleu" data-say="${esc(x.say)}">${I.play.replace('<svg', '<svg width="18" height="18"')} Écouter</button></div>`,
      opts: [x.es, ...x.wrong], right: x.es, auto: x.say, after: ladder(x),
    }));
  },
};
// Three ways to say it, slow to fast, each with its own play button.
const ladder = x => `<div class="say3">${[['Como en el libro', x.clear, x.clear], ['Normal', x.mid, x.mid], ['En la calle', x.real, x.say]].map(([l, t, s]) => `<div class="row"><div style="flex:1"><span class="small muted">${l}</span><b>${esc(t)}</b></div>${speakBtn(s, 'tiny-btn')}</div>`).join('')}</div><div class="small">${esc(x.es)} · ${esc(x.note)}</div>`;
// A round of multiple choice over a fixed list; remembers what you miss (stats key) so it comes back first.
function choiceRound(it, el, next, key, show) {
  let k = 0, right = 0;
  const step = () => {
    const x = it.items[k], v = show(x), opts = shuffle(v.opts);
    el.innerHTML = `<div class="verb-cue" data-nogloss>${v.top}</div><div class="options${v.opts.every(o => o.length < 7) ? ' two' : ''}" style="margin-top:14px" data-nogloss>${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}${IDK}</div>
      <div id="fb" data-nogloss></div><div class="small muted" style="margin-top:8px">${k + 1}/${it.items.length}</div>
      <div class="next-bar hidden" id="nb"><button class="btn block">Suivant</button></div>`;
    if (v.auto) speak(v.auto, { auto: true });
    const done = b => {
      const ok = !!b && opts[+b.dataset.i] === v.right; if (ok) right++;
      $$('.opt', el).forEach(z => { z.disabled = true; if (opts[+z.dataset.i] === v.right) z.classList.add('right'); });
      const i = $('[data-idk]', el); i.disabled = true; if (!b) i.classList.add('chosen');
      if (b && !ok) b.classList.add('wrong');
      update(s => { const m = s[key] = s[key] || {}, r = m[x.id] || { n: 0, ok: 0 }; r.n++; if (ok) r.ok++; m[x.id] = r; });
      $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}"><div class="row"><div style="flex:1">${v.after}</div>${v.say ? speakBtn(v.say, 'tiny-btn') : ''}</div>${v.why ? `<div class="small">${esc(v.why)}</div>` : ''}${!ok && v.more ? `<div class="small muted">${esc(v.more)}</div>` : ''}</div>`;
      if (v.say) speak(v.say);
      $('#nb', el).classList.remove('hidden');
    };
    $$('.opt', el).forEach(b => b.onclick = () => done(b));
    $('[data-idk]', el).onclick = () => done(null);
    $('#nb button', el).onclick = () => { k++; k < it.items.length ? step() : next(right >= Math.ceil(it.items.length * 0.66), { mode: 'choice' }); };
  };
  step();
}

// ================= JOURNAL
function viewJournal(autoSend = false) {
  const s = S();
  const prompt = pick(WRITE_PROMPTS);
  render(`
    <div class="tricolore"></div>
    <h1>Brouillon</h1>
    <p class="muted" style="margin:6px 0 16px">Écris n'importe comment : français, anglais, espagnol, tout mélangé. Pote t'aide à le dire naturellement.</p>
    <div class="card">
      <button class="chip lavande" id="idea" style="border:0;cursor:pointer;margin-bottom:10px">💡 ${esc(prompt)}</button>
      <textarea id="txt" placeholder="hier j'ai went au bar avec mes amis et c'était trop lit…">${esc(sessionStorage.getItem('draft') || '')}</textarea>
      <div class="row" style="margin:12px 0 4px;gap:8px">
        <button class="chip ciel mode on" data-m="fix" style="border:0;cursor:pointer;padding:7px 12px">Corrige-moi</button>
        <button class="chip mode" data-m="think" style="border:1px solid var(--line);background:var(--card);cursor:pointer;padding:7px 12px">Aide-moi à réfléchir</button>
      </div>
      <button class="btn block" id="send" style="margin-top:12px">Envoyer à Pote</button>
    </div>
    <div class="card tint-ciel">
      <b>Une question rapide ?</b>
      <p class="small" style="margin:2px 0 10px">« C'est quoi la différence entre <i>chelou</i> et <i>bizarre</i> ? », « Comment on dit <i>awkward</i> ? »</p>
      <div class="row"><input type="text" id="q" placeholder="Demande à Pote…"><button class="btn bleu" id="askb">→</button></div>
      <div id="answer"></div>
    </div>
    ${s.journal.length ? `<div class="section-title"><h2>Tes brouillons</h2><span class="small muted">${s.journal.length}</span></div>
    <div class="card" style="padding:4px 14px">${s.journal.slice(0, 30).map(j => `<div class="list-row" data-go="#/journal/${j.id}"><div class="ico" style="background:${j.result ? 'var(--rose)' : 'var(--beurre)'}">${j.result ? Math.round(j.result.score) : '⏳'}</div><div class="meta"><b>${esc(j.text.slice(0, 48))}${j.text.length > 48 ? '…' : ''}</b><span>${new Date(j.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}${j.result ? ' · ' + esc(j.result.level) : ' · en attente de connexion'}</span></div></div>`).join('')}</div>` : ''}
  `, 'journal');
  let mode = 'fix';
  $('#txt').oninput = e => sessionStorage.setItem('draft', e.target.value);
  $('#idea').onclick = () => { const t = $('#txt'); if (!t.value) t.placeholder = prompt; t.focus(); };
  $$('.mode').forEach(b => b.onclick = () => {
    mode = b.dataset.m;
    $$('.mode').forEach(x => { const on = x === b; x.className = `chip mode ${on ? 'ciel on' : ''}`; x.style.border = on ? '0' : '1px solid var(--line)'; x.style.background = on ? '' : 'var(--card)'; });
  });
  $$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  $('#send').onclick = async () => {
    const text = $('#txt').value.trim();
    if (text.length < 3) return toast('Écris quelque chose d\'abord !');
    if (!ai.hasKey()) { $('#send').insertAdjacentHTML('afterend', errorCard(new Error('NO_KEY'))); return; }
    const queue = () => {
      update(s => s.journal.unshift({ id: uid(), date: Date.now(), text, mode, result: null, pending: true }));
      sessionStorage.removeItem('draft'); st.tick(2);
      toast('Sauvé ✈️ Pote corrige dès que t\'es en ligne'); viewJournal();
    };
    if (!ai.online()) return queue();
    const b = $('#send'); busy(b, 'Pote lit ton brouillon…');
    try {
      const result = await ai.gradeJournal(text, mode);
      const id = uid();
      update(s => s.journal.unshift({ id, date: Date.now(), text, mode, result }));
      st.logMistakes(result.corrections, 'journal', text);
      st.tick(2);
      sessionStorage.removeItem('draft');
      location.hash = `#/journal/${id}`;
    } catch (e) {
      if (e.code === 'OFFLINE') return queue();
      b.disabled = false; b.textContent = 'Envoyer à Pote'; b.insertAdjacentHTML('afterend', errorCard(e));
    }
  };
  // The last question stays here, with its replies, until a new one is asked.
  const talk = first => chatThread($('#answer'), { load: () => S().askThread || [], save: t => update(s => { s.askThread = t; }), first });
  if (S().askThread?.length) talk();
  const askIt = () => {
    const q = $('#q').value.trim(); if (!q) return;
    $('#q').value = ''; $('#q').blur(); update(s => { s.askThread = []; }); talk(q);
  };
  $('#askb').onclick = askIt;
  $('#q').onkeydown = e => { if (e.key === 'Enter') askIt(); };
  if (autoSend && $('#txt').value.trim()) $('#send').click();
}

// A conversation with Pote under a question or a correction: bubbles, then a Répondre button that opens a text box.
// load/save: where the thread is kept; lead: messages Pote needs for context but that are already on screen.
function chatThread(box, { load, save, first = '', lead = [] }) {
  const draw = (sending = '', err = null) => {
    const t = load();
    box.innerHTML = `${t.length || sending ? `<div class="thread">${[...t, ...(sending ? [{ who: 'me', text: sending }] : [])].map(m => `<div class="bubble ${m.who === 'me' ? 'me' : 'them'}">${esc(m.text)}</div>`).join('')}</div>` : ''}
      ${sending && !err ? `<div class="row" style="margin-top:12px" data-since="${Date.now()}" data-short><div class="spinner"></div><span class="small elapsed">0 s</span></div>` : ''}
      ${err ? errorCard(err) : ''}
      ${sending && !err ? '' : `<button class="btn small soft" data-reply style="margin-top:12px">↩︎ Répondre</button>
      <div class="hidden" data-rbox style="margin-top:12px"><textarea rows="2" placeholder="Réponds à Pote…" style="min-height:64px"></textarea><button class="btn small" data-rsend style="margin-top:8px">Envoyer</button></div>`}`;
    const open = $('[data-reply]', box); if (!open) return;
    const ta = $('textarea', box), show = () => { open.classList.add('hidden'); $('[data-rbox]', box).classList.remove('hidden'); };
    open.onclick = () => { show(); ta.focus(); };
    if (err) { show(); ta.value = sending; } // nothing typed is lost
    $('[data-rsend]', box).onclick = () => { const v = ta.value.trim(); v ? send(v) : ta.focus(); };
  };
  const send = async text => {
    const before = load(); draw(text);
    let err = null, a;
    try { a = await ai.askPote([...lead, ...before, { who: 'me', text }]); } catch (e) { err = e; }
    if (!err) { if (load().length === before.length) save([...before, { who: 'me', text }, { who: 'pote', text: a }]); st.tick(); }
    if (!document.body.contains(box)) return;
    err ? draw(text, err) : draw();
  };
  first ? send(first) : draw();
}

function viewJournalEntry(id) {
  const j = S().journal.find(x => x.id === id);
  if (!j) return viewJournal();
  if (!j.result) {
    render(`${topBar('Brouillon', '#/journal')}<div class="card"><p style="white-space:pre-wrap;margin:0">${esc(j.text)}</p></div>
      <div class="card tint-beurre"><b>⏳ En attente</b><p class="small" style="margin:4px 0 10px">Pote corrigera ce brouillon automatiquement dès que t'auras du réseau.</p>
      <button class="btn small" id="now" ${ai.online() ? '' : 'disabled'}>Corriger maintenant</button> <button class="btn small soft" id="del">Supprimer</button></div>`, 'journal');
    $('#now').onclick = async () => { $('#now').disabled = true; await processQueue(true); const k = S().journal.find(x => x.id === id); if (k?.result) viewJournalEntry(id); else { $('#now').disabled = false; } };
    $('#del').onclick = () => { update(s => { s.journal = s.journal.filter(x => x.id !== id); }); location.hash = '#/journal'; };
    return;
  }
  const r = j.result;
  const versions = `
    <div class="version v-natural"><div class="row between"><span class="lab">Naturel (à l'oral)</span>${speakBtn(r.versions.natural)}</div><div class="txt">${esc(r.versions.natural)}</div></div>
    <div class="version v-correct"><div class="row between"><span class="lab">Correct</span>${speakBtn(r.versions.correct)}</div><div class="txt">${esc(r.versions.correct)}</div></div>
    <div class="version v-texto"><div class="row between"><span class="lab">Par texto</span></div><div class="txt">${esc(r.versions.texto)}</div></div>`;
  const think = j.mode === 'think' && r.think?.length;
  render(`
    ${topBar('Brouillon', '#/journal')}
    <div class="card">
      <div class="row" style="gap:14px">${ring(r.score)}<div><div class="tiny">Niveau estimé ${esc(r.level)}</div><div style="margin-top:4px">${esc(r.intent)}</div></div></div>
      <details style="margin-top:12px"><summary class="small muted">Ce que t'as écrit ▾</summary><p style="white-space:pre-wrap;margin:8px 0 0">${esc(j.text)}</p></details>
    </div>
    <div class="card tint-peche"><div class="pote-says"><div class="avatar">P</div><div>${esc(r.pote)}</div></div><div id="jthread"></div></div>
    ${think ? `<div class="card tint-lavande"><b>Réfléchis d'abord…</b><ol style="padding-left:20px;margin:10px 0">${r.think.map(q => `<li style="margin:6px 0">${esc(q)}</li>`).join('')}</ol>
      <textarea id="retry" placeholder="Réessaie avec ces indices…" style="min-height:90px"></textarea>
      <div id="retryfb"></div>
      <div class="grid2" style="margin-top:10px"><button class="btn" id="recheck">Vérifier</button><button class="btn soft" id="reveal">Voir les versions</button></div></div>
      <div id="vers" class="card hidden"><b>3 façons de le dire</b>${versions}</div>`
    : `<div class="card"><b>3 façons de le dire</b>${versions}</div>`}
    ${r.corrections.length ? `<div class="card"><b>Corrections</b>${r.corrections.map(c => `<div class="fix"><div><span class="o">${esc(c.original)}</span> → <span class="f">${esc(c.fixed)}</span></div><div class="small muted" style="margin-top:3px">${esc(c.why)} <span class="chip rose" style="margin-left:4px">${esc(c.tag)}</span></div></div>`).join('')}</div>` : ''}
    ${r.vocab.length ? `<div class="card tint-sauge"><b>À garder</b>${r.vocab.map((v, i) => `<div class="fix row"><div style="flex:1"><b>${esc(v.fr)}</b> · ${esc(v.en)}<div class="small muted">${esc(v.note)}</div></div>${speakBtn(v.fr)}<button class="icon-btn" data-add="${i}" aria-label="Ajouter">＋</button></div>`).join('')}</div>` : ''}
  `, 'journal');
  chatThread($('#jthread'), {
    load: () => S().journal.find(x => x.id === id)?.thread || [],
    save: t => update(s => { const e = s.journal.find(x => x.id === id); if (e) e.thread = t; }),
    lead: [{ who: 'me', text: `I wrote this: « ${j.text} »` }, { who: 'pote', text: `${r.pote}\n\nNatural version: ${r.versions.natural}${r.corrections.length ? `\nCorrections: ${r.corrections.map(c => `${c.original} → ${c.fixed} (${c.why})`).join('; ')}` : ''}` }],
  });
  if (think) {
    $('#reveal').onclick = () => { $('#vers').classList.remove('hidden'); $('#reveal').classList.add('hidden'); $('#vers').scrollIntoView({ behavior: 'smooth' }); };
    $('#recheck').onclick = async () => {
      const a = $('#retry').value.trim(); if (!a) return toast('Écris ta nouvelle version !');
      const b = $('#recheck'); b.disabled = true; b.innerHTML = '<span class="spinner"></span>';
      try {
        const c = await ai.checkAnswer(`Say this in French: ${r.intent}`, a, [r.versions.natural, r.versions.correct]);
        st.logMistakes(c.corrections || [], 'journal', a);
        const cls = { parfait: 'good', presque: 'mid', pas_encore: 'bad' }[c.verdict];
        $('#retryfb').innerHTML = `<div class="feedback ${cls}"><b>${c.verdict === 'parfait' ? 'Parfait !' : c.verdict === 'presque' ? 'Presque !' : 'Pas encore.'}</b> <span class="small">${Math.round(c.score)}/100</span>${c.verdict !== 'parfait' ? `<div class="small" style="margin-top:6px">Corrigé : ${esc(c.better)}</div>` : ''}<div class="small" style="margin-top:4px">${esc(c.why)}</div></div>`;
      } catch (e) { $('#retryfb').innerHTML = errorCard(e); }
      b.disabled = false; b.textContent = 'Vérifier';
    };
  }
  $$('[data-add]').forEach(b => b.onclick = () => {
    const v = r.vocab[+b.dataset.add];
    st.addCard({ id: 'j' + id + b.dataset.add, fr: v.fr, en: v.en, note: v.note, reg: 2 }, 'journal');
    b.textContent = '✓'; b.disabled = true; toast('Ajouté à ton deck');
  });
}

// ================= LESSONS
// ================= SITUATION KITS (#/kit, #/kit/<id>)
function viewKit(id) {
  const s = S(), kits = s.kits || [];
  if (id) {
    const k = kits.find(x => x.id === id); if (!k) return viewKit();
    render(`${topBar(esc(k.title), '#/kit')}
      <p class="muted" style="margin:-6px 0 12px">${esc(k.situation)}${k.when ? ' · ' + esc(k.when) : ''}</p>
      <div class="card tint-sauge flat"><div class="small" data-nogloss>${esc(k.intro)}</div></div>
      <div class="section-title"><h2>À dire</h2><button class="btn small soft" id="addall">＋ Tout ajouter à mon deck</button></div>
      <div class="card" style="padding:4px 16px">${k.phrases.map(v => `<div class="slang"><div class="head"><div class="fr">${esc(v.fr)}</div>${regChip(v.reg || 1)}${speakBtn(v.fr)}</div><div>${esc(v.en)}</div>${v.note ? `<div class="note">${esc(v.note)}</div>` : ''}</div>`).join('')}</div>
      <div class="section-title"><h2>On va te demander</h2></div>
      <div class="card" style="padding:4px 16px">${k.questions.map(q => `<div class="slang"><div class="head"><div class="fr">${esc(q.q)}</div>${speakBtn(q.q)}</div><div class="small muted">${esc(q.en)}</div>
        <details style="margin-top:6px"><summary class="small" style="color:var(--bleu)">Une réponse possible</summary><div class="ex"><div class="fr">${esc(q.answer)} ${speakBtn(q.answer, 'tiny-btn')}</div><div class="en">${esc(q.answer_en)}</div></div></details></div>`).join('')}</div>
      <div class="card tint-beurre"><b>Bon à savoir</b><ul style="padding-left:18px;margin:8px 0 0" data-nogloss>${k.tips.map(t => `<li class="small">${esc(t)}</li>`).join('')}</ul></div>
      <div class="card tint-lavande"><b>Répète la scène</b><p class="small" style="margin:4px 0 10px" data-nogloss>${esc(k.scenario.sub)} · Objetivo: ${esc(k.scenario.goal)}</p>
        <div class="grid2"><a class="btn" href="#/convo/${k.scenario.id}">💬 Discuter</a><a class="btn soft" href="#/convo/${k.scenario.id}/appel">📞 Appel</a></div></div>
      <button class="btn small ghost" id="del" style="color:var(--framboise)">Supprimer ce kit</button>`, 'lessons');
    $('#addall').onclick = () => { let n = 0; k.phrases.forEach((v, i) => { if (st.addCard({ id: `kt:${k.id}:${i}`, fr: v.fr, en: v.en, note: v.note, reg: v.reg || 1 }, 'kit')) n++; }); toast(`${n} ajouté${n > 1 ? 's' : ''}`); };
    $('#del').onclick = () => { if (confirm('Supprimer ce kit ?')) { update(x => { x.kits = (x.kits || []).filter(y => y.id !== k.id); }); location.hash = '#/kit'; } };
    return;
  }
  render(`${topBar('Kit situation', '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px" data-nogloss>¿Se viene algo? Descríbelo (en cualquier idioma). Pote te arma un kit de 10 minutos: frases que vas a necesitar, preguntas que te van a hacer, tips y una simulación para ensayar. Se guarda para usarlo sin conexión.</p>
    <div class="card">
      <label class="field"><span>C'est quoi, la situation ?</span><textarea id="sit" style="min-height:80px" placeholder="ex : dîner chez des amis français samedi / I'm meeting my partner's parents / entretien d'embauche en visio"></textarea></label>
      <label class="field"><span>Quand ? (optionnel)</span><input type="text" id="when" placeholder="samedi soir, en mars…"></label>
      <button class="btn block" id="mk">Prépare-moi un kit</button><div id="out"></div>
    </div>
    ${kits.length ? `<div class="section-title"><h2>Mes kits</h2></div><div class="card" style="padding:4px 14px">${kits.map(k => `<div class="list-row" data-go="#/kit/${k.id}"><div class="ico" style="background:var(--sauge)">🎒</div><div class="meta"><b>${esc(k.title)}</b><span>${esc(k.situation)}</span></div></div>`).join('')}</div>` : ''}`, 'lessons');
  $$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  $('#mk').onclick = async () => {
    const sit = $('#sit').value.trim(); if (!sit) return $('#sit').focus();
    const btn = $('#mk'); busy(btn, 'Pote prépare ton kit…');
    try {
      const r = await ai.genKit(sit, $('#when').value.trim(), st.currentCefr());
      const kid = uid();
      update(x => { x.kits = [{ id: kid, date: Date.now(), situation: sit, when: $('#when').value.trim(), ...r, scenario: { ...r.scenario, id: 'k' + kid, lvl: st.currentCefr() || 'A2' } }, ...(x.kits || [])].slice(0, 20); });
      st.tick(); location.hash = '#/kit/' + kid;
    } catch (e) { $('#out').innerHTML = errorCard(e); btn.disabled = false; btn.textContent = 'Réessaie'; }
  };
}

// ================= ÉCOUTE DU JOUR (#/ecoute)
const dayIndex = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
function viewEcoute() {
  const s = S(), di = dayIndex();
  const log = (s.ecoute || {})[today()] || {};
  // Learner channels come up more often below B1.
  const lvl = gloss.levelNum(st.currentCefr());
  const pool = SOURCES.flatMap(x => Array(x.kind === 'apprenants' && lvl < 3 ? 2 : 1).fill(x));
  const pickId = sessionStorage.getItem('ecsrc') || log.src;
  const src = SOURCES.find(x => x.id === pickId) || pool[di % pool.length];
  render(`${topBar('Écoute du jour', '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px" data-nogloss>Francés de verdad a velocidad real, un clip de un minuto o menos. No tienes que entender todo; la idea es acostumbrarte a cómo habla la gente de verdad.</p>
    <div class="card tint-peche">
      <div class="row between"><span class="tiny">Aujourd'hui</span><span class="chip ${src.kind === 'apprenants' ? 'sage' : 'ciel'}">${src.kind === 'apprenants' ? 'pour apprenants' : 'vrais Français'}</span></div>
      <h2 style="margin:4px 0 2px">${esc(src.name)}</h2><p class="small muted" style="margin:0 0 10px" data-nogloss>${esc(src.what)} · ${esc(src.lvl)}</p>
      <a class="btn block" id="open" href="${esc(src.url)}" target="_blank" rel="noopener">▶ Ouvrir les Shorts</a>
      <p class="small muted" style="margin:8px 0 0" data-nogloss>Abre los Shorts del canal en YouTube: clips de 60 s o menos. Elige el que se vea divertido.</p>
    </div>
    <div class="card"><b>Comment écouter</b><ol class="small" style="padding-left:18px;margin:8px 0 0" data-nogloss>
      <li>Ve un clip <b>sin subtítulos</b>. Agarra lo que puedas.</li>
      <li>Velo otra vez <b>con subtítulos</b> (⋯ → Subtítulos). Fíjate en lo que se te fue.</li>
      <li>Regresa aquí y anota lo que entendiste.</li></ol>
      <p class="small muted" style="margin:10px 0 0" data-nogloss>Pon atención a: ${esc(src.listen)}</p></div>
    <div class="card"><b>T'as compris quoi ?</b>
      <label class="field" style="margin-top:8px"><span>Qui parle, de quoi ? (en français si tu peux)</span><textarea id="gist" style="min-height:70px">${esc(log.gist || '')}</textarea></label>
      <label class="field"><span>Des mots ou expressions entendus</span><input type="text" id="words" value="${esc(log.words || '')}" placeholder="ex : genre, du coup, chelou"></label>
      <div class="grid2"><button class="btn soft" id="save">Enregistrer</button><button class="btn" id="tojournal">Corriger en brouillon</button></div>
    </div>
    <div class="section-title"><h2>Autres chaînes</h2><span class="small muted">clips courts</span></div>
    <div class="card" style="padding:4px 14px">${SOURCES.filter(x => x.id !== src.id).map(x => `<div class="list-row" data-src="${x.id}"><div class="ico" style="background:${x.kind === 'apprenants' ? 'var(--sauge)' : 'var(--bleu-soft)'}">▶</div><div class="meta"><b>${esc(x.name)}</b><span data-nogloss>${esc(x.what)} · ${esc(x.lvl)}</span></div></div>`).join('')}</div>
    <div class="card flat"><b class="small">Un sujet précis ?</b>
      <div class="row" style="margin-top:8px"><input type="text" id="topic" placeholder="ex : la bouffe, le foot, Paris"><button class="btn bleu" id="tsearch">→</button></div>
      <p class="small muted" style="margin:6px 0 0" data-nogloss>Busca en YouTube videos en francés de menos de 4 minutos.</p></div>
    ${Object.keys(s.ecoute || {}).length ? `<p class="small muted" style="text-align:center">${Object.keys(s.ecoute).length} écoute${Object.keys(s.ecoute).length > 1 ? 's' : ''} au total</p>` : ''}`, 'lessons');
  const save = () => {
    const gist = $('#gist').value.trim(), words = $('#words').value.trim();
    update(x => { x.ecoute = x.ecoute || {}; x.ecoute[today()] = { src: src.id, gist, words }; });
    if (!log.gist && !log.words && (gist || words)) st.tick(2);
    return gist;
  };
  $('#save').onclick = () => { save(); toast('Enregistré'); };
  $('#tojournal').onclick = () => { const g = save(); sessionStorage.setItem('draft', g || ''); location.hash = '#/journal'; };
  $$('[data-src]').forEach(r => r.onclick = () => { sessionStorage.setItem('ecsrc', r.dataset.src); viewEcoute(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  const ts = () => { const q = $('#topic').value.trim(); if (q) window.open(shortSearch(q + ' français'), '_blank', 'noopener'); };
  $('#tsearch').onclick = ts; $('#topic').onkeydown = e => { if (e.key === 'Enter') ts(); };
}

// ================= BACKUP
async function doBackup() {
  const data = st.exportJSON().replace(/"apiKey":\s*"[^"]*"/, '"apiKey": ""').replace(/"ghToken":\s*"[^"]*"/, '"ghToken": ""');
  const name = `pote-sauvegarde-${today()}.json`;
  const file = new File([data], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'Pote' });
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); }
    update(x => { x.lastBackup = Date.now(); });
    toast('Sauvegardé ✓');
    refreshHome();
  } catch (e) { if (e.name !== 'AbortError') toast('Sauvegarde impossible : ' + e.message); }
}
document.addEventListener('click', e => { if (e.target.closest('[data-backup]')) doBackup(); });

// ================= OFFLINE DIALOGUES
function viewDialogue(id) {
  const d = DIALOGUES.find(x => x.id === id);
  if (!d) return viewLessons('offline');
  let k = 0, pts = 0;
  const log = [];
  render(`${topBar(esc(d.title), '#/lessons#offline')}
    <div class="card tint-sauge flat" style="margin-top:-6px"><div class="small" data-nogloss>${esc(d.sub)}. Primero intenta tu propia respuesta (opcional), luego elige la más natural.</div></div>
    <div class="chat static" id="chat"></div><div id="act"></div>`, null);
  const chat = $('#chat'), act = $('#act');
  const them = (fr, en) => { chat.insertAdjacentHTML('beforeend', `<div class="bubble them"><span class="txt">${esc(fr)}</span><div class="acts"><button data-say="${esc(fr)}">▶ Écouter</button>${en ? `<button class="enb">ES</button>` : ''}</div>${en ? `<div class="tr hidden">${esc(en)}</div>` : ''}</div>`); const b = chat.lastElementChild.querySelector('.enb'); if (b) b.onclick = () => b.closest('.bubble').querySelector('.tr').classList.toggle('hidden'); speak(fr, { auto: true }); };
  const me = fr => chat.insertAdjacentHTML('beforeend', `<div class="bubble me">${esc(fr)}</div>`);
  const step = () => {
    const x = d.steps[k];
    them(x.them, x.en);
    act.innerHTML = `<div class="card"><b>Ta réponse ?</b>
      <textarea id="mine" placeholder="Essaie d'abord toi-même… (optionnel)" style="min-height:60px;margin-top:8px" autocapitalize="off" spellcheck="false"></textarea>
      <button class="btn block" id="show" style="margin-top:10px">Voir les choix</button></div>`;
    $('#show').onclick = () => {
      const mine = $('#mine').value.trim();
      const opts = shuffle(x.opts.map((o, i) => ({ ...o, i })));
      act.innerHTML = `<div class="card"><b>Choisis</b><div class="options">${opts.map(o => `<button class="opt" data-i="${o.i}">${esc(o.fr)}</button>`).join('')}</div><div id="fb"></div></div>`;
      $$('.opt', act).forEach(b => b.onclick = () => {
        const o = x.opts[+b.dataset.i], best = x.opts.find(y => y.q === 2);
        $$('.opt', act).forEach(y => { y.disabled = true; const q = x.opts[+y.dataset.i].q; y.classList.add(q === 2 ? 'right' : q === 0 ? 'wrong' : 'meh'); });
        pts += o.q; log.push({ them: x.them, mine, pick: o, best });
        const sim = mine ? similarity(best.fr, mine) : 0;
        $('#fb', act).innerHTML = `<div class="feedback ${o.q === 2 ? 'good' : o.q === 1 ? 'mid' : 'bad'}"><b>${o.q === 2 ? 'Nickel !' : o.q === 1 ? 'Ça passe, mais…' : 'Aïe.'}</b>
          <div class="small">${esc(o.en)}</div><div class="small" style="margin-top:6px">${esc(o.why)}</div>
          ${o.q < 2 ? `<div class="row" style="margin-top:8px"><div class="natural" style="flex:1">${esc(best.fr)}</div>${speakBtn(best.fr)}</div>` : ''}
          ${mine ? `<div class="small muted" style="margin-top:8px">Toi : « ${esc(mine)} »${sim >= 0.6 ? ' · très proche 👌' : sim >= 0.35 ? ' · pas loin' : ''}</div>` : ''}</div>
          <button class="btn block" id="nx" style="margin-top:12px">Suivant</button>`;
        $('#nx').onclick = () => {
          me(o.fr); them(o.r, '');
          k++;
          if (k < d.steps.length) return setTimeout(step, 300);
          finish();
        };
      });
    };
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };
  const finish = () => {
    const max = d.steps.length * 2, score = Math.round(pts / max * 100);
    update(s => { s.done[d.id] = Date.now(); }); st.tick(2);
    act.innerHTML = `<div class="card"><div class="row" style="gap:14px">${ring(score)}<div><b>Fini !</b><div class="small muted">${pts}/${max} points</div></div></div></div>
      <div class="card tint-peche"><b>Phrases à voler</b>${log.map(l => `<div class="fix row"><div style="flex:1"><b>${esc(l.best.fr)}</b><div class="small muted">${esc(l.best.en)}</div></div>${speakBtn(l.best.fr)}</div>`).join('')}
      <button class="btn small soft" id="addp" style="margin-top:10px">＋ Tout ajouter à mon deck</button></div>
      <a class="btn block soft" href="#/lessons#offline">Retour</a>`;
    $('#addp').onclick = () => { let n = 0; log.forEach((l, i) => { if (st.addCard({ id: `dl:${d.id}:${i}`, fr: l.best.fr, en: l.best.en, note: l.best.why, reg: 2 }, 'dialogue')) n++; }); toast(`${n} ajouté${n > 1 ? 's' : ''}`); $('#addp').disabled = true; };
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };
  step();
}

// ================= PETITS MOTS + VRAI FRANÇAIS (reference pages)
const got = (key, id) => { const r = S()[key]?.[id]; return r ? `<span class="small muted">${r.ok}/${r.n}</span>` : ''; };
function viewPetits() {
  render(`${topBar('Petits mots', '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px" data-nogloss>Las palabritas que el español dice de otra forma, o no dice. Aprende la idea, y luego practícalas en frases.</p>
    <a class="btn block" href="#/drill/petits" style="margin-bottom:14px">C'est parti</a>
    ${Object.entries(petits.RULES).map(([c, r]) => `<div class="card" data-nogloss><h3>${esc(r.t)}</h3><p class="small" style="margin:4px 0 6px">${esc(r.rule)}</p>
      ${petits.PETITS.filter(x => x.cat === c).map(x => `<div class="ex"><div class="row"><div class="fr" style="flex:1">${esc(x.before)}<b>${esc(x.opts[0])}</b>${esc(x.opts[0].endsWith("'") ? x.after.trimStart() : x.after)}</div>${got('petitStats', x.id)}${speakBtn(petits.full(x), 'tiny-btn')}</div><div class="en">${esc(x.es)}</div></div>`).join('')}</div>`).join('')}`, 'lessons');
}
function viewReel() {
  render(`${topBar('Vrai français', '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px" data-nogloss>La misma frase de tres formas: como en el libro, como la dice todo el mundo, y como suena rápido en la calle.</p>
    <a class="btn block" href="#/drill/reel" style="margin-bottom:14px">C'est parti</a>
    ${REEL.map(x => `<div class="card" data-nogloss style="padding:12px 16px">${ladder(x)}${got('reelStats', x.id)}</div>`).join('')}`, 'lessons');
}

// ================= VERB GYM
const vkey = (v, i, t) => `${v.inf}|${t}|${i}`;
function pickVerbItem(tenses, avoid = '') {
  const vs = S().verbStats || {};
  let best, bestW = -1;
  for (let k = 0; k < 24; k++) {
    const v = pick(VERBS), i = Math.floor(Math.random() * 6), t = pick(tenses);
    const st_ = vs[vkey(v, i, t)] || { n: 0, ok: 0 };
    // Unseen and often-missed forms weigh more; a little randomness keeps it fresh.
    const w = (st_.n ? 1 - st_.ok / st_.n : 0.7) + Math.random() * 0.6;
    if (vkey(v, i, t) !== avoid && w > bestW) { best = { v, i, t }; bestW = w; }
  }
  return best;
}
// A round of different forms: tenses take turns, and forms you've been missing come back first.
function pickVerbSet(n, used = []) {
  const ts = shuffle(S().verbTenses || Object.keys(TENSES)), seen = new Set(used.map(x => vkey(x.v, x.i, x.t))), out = [];
  const add = x => { const k = vkey(x.v, x.i, x.t); if (seen.has(k)) return; seen.add(k); out.push(x); };
  const weak = shuffle(Object.entries(S().verbStats || {}).filter(([, r]) => r.n && r.ok / r.n < 0.6)).map(([k]) => verbOfCard(k)).filter(x => x && ts.includes(x.t));
  for (const x of weak) if (out.length < n / 2) add(x);
  for (let k = 0; out.length < n && k < 200; k++) add(pickVerbItem([ts.find(t => !out.some(x => x.t === t)) || ts[k % ts.length]]));
  return shuffle(out);
}
function checkVerb(it, answer) {
  // Just the form, or the whole sentence.
  const end = ' ' + norm(verbSentence(it).tail); let a = norm(answer); if (a.endsWith(end)) a = a.slice(0, -end.length).trim();
  return variants(it.v, it.i, it.t).some(x => norm(x) === a || norm(x.replace(/^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/, '')) === a);
}
// A miss while typing becomes a card. In multiple choice it doesn't (the form comes back in the next rounds), so the deck isn't flooded.
function logVerb(it, ok, card = true) {
  update(s => {
    s.verbStats = s.verbStats || {};
    const k = vkey(it.v, it.i, it.t), r = s.verbStats[k] || { n: 0, ok: 0 };
    r.n++; if (ok) r.ok++; s.verbStats[k] = r;
  });
  if (!ok && card) st.addCard({ id: 'vb:' + vkey(it.v, it.i, it.t), fr: conj(it.v, it.i, it.t), en: spanish(it.v, it.i, it.t), ex: sentence(it.v, it.i, it.t).fr, exEn: sentence(it.v, it.i, it.t).es, note: `${it.v.inf} · ${TENSES[it.t].fr}`, reg: 1 }, 'verbs', { known: true });
}
// The example sentence stays the same for as long as the question is on screen.
const verbSentence = it => sentence(it.v, it.i, it.t, it.n ??= Math.floor(Math.random() * 4));
// The question: a Spanish sentence, the French one with a hole, and which verb, person and tense it is.
const verbCue = it => {
  const x = verbSentence(it);
  return `<div class="verb-cue" data-nogloss><p class="small muted">En español dirías:</p>
  <div class="es">${esc(x.who)} <b>${esc(x.verb)}</b> ${esc(x.rest)}.</div>
  <p class="small muted">En francés:</p>
  <div class="fr-gap"><span class="blank">______</span> ${esc(x.tail)}.</div>
  <div class="what"><span class="inf">${esc(it.v.inf)}</span><span class="who">${PRON[it.i]}<small>${x.usted ? 'usted (formal)' : it.i === 4 ? 'ustedes' : esc(PRON_EN[it.i])}</small></span><span class="chip ${it.t === 'pres' ? 'sage' : it.t === 'pc' ? 'rose' : it.t === 'fp' ? 'lavande' : it.t === 'imp' ? 'beurre' : it.t === 'cd' ? 'peche' : 'ciel'}">${TENSES[it.t].fr}</span></div></div>`;
};
// After answering: the whole sentence with the form in bold, and its Spanish.
const verbAnswer = it => {
  const x = verbSentence(it), form = conj(it.v, it.i, it.t);
  return `<b>${esc(x.fr.slice(0, form.length))}</b>${esc(x.fr.slice(form.length))}<div class="small">${esc(x.es)}</div>`;
};

function viewVerbs(which) {
  const s = S();
  if (which && which !== 'go') {
    const v = VERBS.find(x => x.inf === decodeURIComponent(which)); if (!v) return viewVerbs();
    render(`${topBar(v.inf, '#/verbs')}<p class="muted" style="margin:-6px 0 12px">${esc(v.en)}</p>
      <div class="card">${[['pres', 'imp'], ['pc', 'fp'], ['fs', 'cd']].map(ts => `<table class="conj"><tr><th></th>${ts.map(t => `<th>${TENSES[t].fr}</th>`).join('')}</tr>
      ${PRON.map((p, i) => `<tr><td class="muted">${i === 2 ? 'il/elle/on' : i === 5 ? 'ils/elles' : p}</td>${ts.map(t => `<td>${esc(conj(v, i, t).replace(/^(je |tu |il |nous |vous |ils )/, ''))}</td>`).join('')}</tr>`).join('')}</table>`).join('')}</div>
      <div class="card tint-beurre"><div class="row"><b style="flex:1">${esc(v.ex)}</b>${speakBtn(v.ex)}</div>
      <p class="small muted" style="margin:6px 0 0" data-nogloss>Passé composé con <b>${v.aux}</b>${v.aux === 'être' ? ': el participio concuerda como un adjetivo (elle est allée, ils sont allés).' : '.'}</p></div>`, 'lessons');
    return;
  }
  if (which === 'go') return verbRound();
  const vs = s.verbStats || {};
  const weak = Object.entries(vs).filter(([, r]) => r.n >= 2 && r.ok / r.n < 0.6).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).slice(0, 6);
  const tried = Object.values(vs).reduce((a, r) => a + r.n, 0);
  const tsel = s.verbTenses || Object.keys(TENSES);
  render(`${topBar('Verb gym', '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px" data-nogloss>20 verbos sostienen casi todas las conversaciones. 60 segundos, todas las formas que puedas. Acentos opcionales. Los fallos se vuelven tarjetas.</p>
    <div class="card">
      <b>Temps</b><div class="chips" style="margin-top:8px">${Object.entries(TENSES).map(([k, t]) => `<button class="chip-toggle ${tsel.includes(k) ? 'on' : ''}" data-t="${k}">${t.fr}<small>${esc(t.en)}</small></button>`).join('')}</div>
      <button class="btn block" style="margin-top:14px" id="go">C'est parti · 60 s</button>
      <p class="small muted" style="margin:10px 0 0">${s.verbBest ? `Record : <b>${s.verbBest}</b> · ` : ''}${tried} formes essayées</p>
    </div>
    ${weak.length ? `<div class="card"><b>À retravailler</b>${weak.map(([k, r]) => { const [inf, t, i] = k.split('|'); const v = VERBS.find(x => x.inf === inf); return `<div class="fix small row"><span style="flex:1"><b>${esc(conj(v, +i, t))}</b> <span class="muted">· ${TENSES[t].fr}</span></span><span class="muted">${r.ok}/${r.n}</span></div>`; }).join('')}</div>` : ''}
    <div class="section-title"><h2>Les 20 verbes</h2></div>
    <div class="card" style="padding:4px 14px">${VERBS.map(v => `<div class="list-row" data-go="#/verbs/${encodeURIComponent(v.inf)}"><div class="meta"><b>${esc(v.inf)}</b><span>${esc(v.en)}</span></div></div>`).join('')}</div>`, 'lessons');
  $$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  $$('[data-t]').forEach(b => b.onclick = () => {
    let t = S().verbTenses || Object.keys(TENSES);
    t = t.includes(b.dataset.t) ? t.filter(x => x !== b.dataset.t) : [...t, b.dataset.t];
    if (!t.length) return;
    update(x => { x.verbTenses = t; }); viewVerbs();
  });
  $('#go').onclick = () => verbRound();
}

function verbRound() {
  const tenses = S().verbTenses || Object.keys(TENSES);
  const end = Date.now() + 60000;
  let score = 0, tries = 0, it = pickVerbItem(tenses), missed = [], timer;
  render(`<div class="top"><a class="back" href="#/verbs" aria-label="Quitter">${I.back}</a><div class="progress"><i id="tbar" style="width:100%"></i></div><span class="small muted" id="sc">0</span></div>
    <div class="card drill"><div class="kind"><span class="chip beurre">Verb gym</span></div><div id="cue"></div>
    <input id="ans" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="ex : je suis allé" style="margin-top:14px">
    <div id="fb" class="small" style="min-height:22px;margin-top:8px"></div>
    <div class="next-bar grid2"><button class="btn soft" id="skip">Passer</button><button class="btn" id="ok">Vérifier</button></div></div>`, null);
  const show = () => { if (!document.getElementById('cue')) return; $('#cue').innerHTML = verbCue(it); $('#ans').value = ''; $('#ans').focus(); };
  const next = () => { it = pickVerbItem(tenses, vkey(it.v, it.i, it.t)); show(); };
  const submit = skip => {
    const ok = !skip && checkVerb(it, $('#ans').value);
    tries++; if (ok) score++; else missed.push(it);
    logVerb(it, ok);
    $('#sc').textContent = score;
    $('#fb').innerHTML = ok ? '<span style="color:var(--sauge-ink)">✓ ' + esc(conj(it.v, it.i, it.t)) + '</span>' : '✗ ' + verbAnswer(it);
    if (!document.getElementById('cue')) return;
    ok ? next() : setTimeout(next, 2200);
  };
  $('#ok').onclick = () => submit(false);
  $('#skip').onclick = () => submit(true);
  $('#ans').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submit(false); } };
  show();
  timer = setInterval(() => {
    const left = end - Date.now();
    if (!document.getElementById('tbar')) return clearInterval(timer);
    $('#tbar').style.width = Math.max(0, left / 600) + '%';
    if (left > 0) return;
    clearInterval(timer);
    const best = Math.max(S().verbBest || 0, score);
    const rec = score > (S().verbBest || 0) && score > 0;
    update(x => { x.verbBest = best; }); st.tick();
    render(`<div style="text-align:center;padding-top:40px"><div class="tricolore" style="margin:0 auto 18px"></div>
      <h1>${score} <em class="fancy">en 60 s</em></h1><p class="muted">${tries} essais${rec ? ' · nouveau record !' : ` · record : ${best}`}</p></div>
      ${missed.length ? `<div class="card"><b>À retravailler</b>${missed.slice(0, 8).map(m => `<div class="fix row"><span style="flex:1"><b>${esc(conj(m.v, m.i, m.t))}</b> <span class="small muted">· ${esc(m.v.en)} · ${TENSES[m.t].fr}</span></span>${speakBtn(conj(m.v, m.i, m.t))}</div>`).join('')}<p class="small muted" style="margin:8px 0 0" data-nogloss>Ya están en tu mazo, para practicar decirlos.</p></div>` : ''}
      <div class="stack" style="max-width:300px;margin:0 auto"><button class="btn block" id="again">Encore 60 s</button><a class="btn block soft" href="#/verbs">Retour</a></div>`, 'lessons');
    $('#again').onclick = () => verbRound();
  }, 200);
}

function viewLessons(anchor) {
  const s = S();
  const stories = s.stories || [];
  const done = id => s.done[id] ? '<span class="check">✓</span>' : '';
  const row = (href, ico, bg, title, sub, extra = '') => `<div class="list-row" data-go="${href}"><div class="ico" style="background:${bg}">${ico}</div><div class="meta"><b>${esc(title)}</b><span>${esc(sub)}</span></div>${extra}</div>`;
  render(`
    <div class="tricolore"></div>
    <h1>Leçons</h1>
    <p class="muted" style="margin:6px 0 4px">Pour quand t'as 10–15 minutes.</p>

    <div class="section-title"><h2>Entraînement</h2></div>
    <div class="grid2">
      <div class="tile" style="background:var(--beurre)" data-go="#/verbs"><span class="ico">💪</span><div><h3>Verb gym</h3><p>60 secondes</p></div></div>
      <div class="tile" style="background:var(--peche)" data-go="#/ecoute"><span class="ico">🎧</span><div><h3>Écoute du jour</h3><p>Du vrai français</p></div></div>
      <div class="tile" style="background:var(--sauge)" data-go="#/kit"><span class="ico">🎒</span><div><h3>Kit situation</h3><p>Prépare un moment</p></div></div>
      <div class="tile" style="background:var(--lavande)" data-go="#/lessons#offline"><span class="ico">🗺️</span><div><h3>Dialogues</h3><p>Sans internet</p></div></div>
    </div>
    <div class="card" style="padding:4px 14px;margin-top:14px">
      ${row('#/drill/oral', '🎤', 'var(--peche)', 'À voix haute', 'Di las frases, Pote te escucha')}
      ${row('#/petits', '🧷', 'var(--bleu-soft)', 'Petits mots', 'y, en, le, lui, dont…')}
      ${row('#/reel', '🏃', 'var(--sauge)', 'Vrai français', "je ne sais pas → chépa")}
    </div>

    <div class="section-title" id="convos"><h2>Discuter</h2><span class="small muted">avec Pote en personnage</span></div>
    <div class="card" style="padding:4px 14px">${SCENARIOS.map(c => row(`#/convo/${c.id}`, '💬', 'var(--lavande)', c.title, `${c.sub} · ${c.lvl}`, done(c.id))).join('')}</div>

    <div class="section-title" id="offline"><h2>Dialogues</h2><span class="small muted">sans internet</span></div>
    <div class="card" style="padding:4px 14px">${DIALOGUES.map(d => row(`#/dial/${d.id}`, '🗺️', 'var(--sauge)', d.title, `${d.sub} · ${d.lvl}`, done(d.id))).join('')}</div>

    <div class="section-title" id="reads"><h2>Lire</h2><button class="btn small soft" id="gen">✨ Nouvelle histoire</button></div>
    <div class="card" style="padding:4px 14px">
      ${[...stories, ...READINGS].map(r => row(`#/read/${r.id}`, '📖', 'var(--beurre)', r.title, `${r.sub} · ${r.lvl}`, done(r.id))).join('')}
    </div>

    <div class="section-title"><h2>Argot & gros mots</h2></div>
    <div class="grid2">
      <div class="tile" style="background:var(--sauge)" data-go="#/pack/phrases"><span class="ico">🧩</span><div><h3>Les essentiels</h3><p>${PHRASES.length} phrases toutes faites</p></div></div>
      <div class="tile" style="background:var(--lavande)" data-go="#/pack/argot"><span class="ico">🛹</span><div><h3>Argot & verlan</h3><p>${SLANG.filter(x => x.pack !== 'gros').length} expressions</p></div></div>
      <div class="tile" style="background:var(--rose)" data-go="#/pack/gros"><span class="ico">🤬</span><div><h3>Gros mots</h3><p>Quand, comment, à qui</p></div></div>
      <div class="tile" style="background:var(--bleu-soft)" data-go="#/pack/deck"><span class="ico">🗂️</span><div><h3>Mon deck</h3><p>${Object.keys(s.cards).length} cartes</p></div></div>
    </div>

    <div class="section-title"><h2>Grammaire de poche</h2><span class="small muted">60 secondes chacune</span></div>
    <div class="card" style="padding:4px 14px">${GRAMMAR.map(g => row(`#/grammar/${g.id}`, '✏️', 'var(--bleu-soft)', g.title, g.hook, done(g.id))).join('')}</div>
  `, 'lessons');
  $$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
  $('#gen').onclick = genStoryFlow;
  if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 50);
}

async function genStoryFlow() {
  const theme = prompt('Un thème ? (ex : soirée, boulot, foot, rencontre…) Laisse vide pour une surprise.');
  if (theme === null) return;
  render(`${topBar('Nouvelle histoire', '#/lessons')}${loading('Pote écrit une histoire pour toi…')}`, 'lessons');
  try {
    const r = await ai.genStory(theme, S().bilans[0]?.cefr);
    r.id = 'ai' + uid(); r.mins = 6; r.gen = true;
    update(s => { s.stories = [r, ...(s.stories || [])].slice(0, 20); });
    location.hash = `#/read/${r.id}`;
  } catch (e) { render(`${topBar('Nouvelle histoire', '#/lessons')}${errorCard(e)}`, 'lessons'); }
}

// Free, on-device: tap a word to hear it, or select a phrase and tap the 🔊 pill. No API call.
function wordAt(x, y) {
  let node, off;
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return ''; node = p.offsetNode; off = p.offset; }
  else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return ''; node = r.startContainer; off = r.startOffset; }
  if (!node || node.nodeType !== 3) return '';
  const t = node.textContent, isW = ch => /[\p{L}'’-]/u.test(ch);
  let a = off, b = off;
  while (a > 0 && isW(t[a - 1])) a--;
  while (b < t.length && isW(t[b])) b++;
  return t.slice(a, b).replace(/^['’-]+|['’-]+$/g, '');
}
function tapToHear(sel, onWord) {
  $$(sel).forEach(p => p.addEventListener('click', e => {
    if (String(getSelection()).trim()) return;
    const w = wordAt(e.clientX, e.clientY);
    if (w || e.target.closest('.gl')) onWord(w, e.target);
  }));
  let pill = $('#hearsel'); pill?.remove();
  pill = document.createElement('button'); pill.id = 'hearsel'; pill.className = 'hear-pill hidden'; document.body.appendChild(pill);
  const onSel = () => {
    if (!document.body.contains(pill)) return document.removeEventListener('selectionchange', onSel);
    const s = getSelection(), t = String(s).trim();
    const inside = t && s.anchorNode && $$(sel).some(p => p.contains(s.anchorNode));
    pill.classList.toggle('hidden', !inside);
    if (inside) { pill.dataset.t = t; pill.textContent = `🔊 « ${t.length > 34 ? t.slice(0, 34) + '…' : t} »`; }
  };
  document.addEventListener('selectionchange', onSel);
  pill.onpointerdown = e => e.preventDefault(); // keep the selection
  pill.onclick = () => speak(pill.dataset.t, { rate: 0.9 });
  addEventListener('hashchange', () => pill.remove(), { once: true });
}

function viewRead(id) {
  const r = [...(S().stories || []), ...READINGS].find(x => x.id === id);
  if (!r) return viewLessons();
  const gloss = (r.gloss || []).filter(g => g && g[0]).sort((a, b) => b[0].length - a[0].length);
  const mark = html => {
    // highlight glossary words (first occurrence per paragraph), only outside tags
    // placeholders keep later (shorter) terms from matching inside earlier highlights
    let out = html; const slots = [];
    for (const [w, en] of gloss) {
      const re = new RegExp(`(^|[^\\p{L}>\\u0001])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^\\p{L}\\u0001]|$)`, 'iu');
      out = out.replace(re, (m, pre, word) => { slots.push(`<span class="gl" data-gl="${esc(en)}">${word}</span>`); return `${pre}\u0001${slots.length - 1}\u0001`; });
    }
    return out.replace(/\u0001(\d+)\u0001/g, (m, i) => slots[+i]);
  };
  render(`
    ${topBar(esc(r.title), '#/lessons#reads')}
    <p class="muted" style="margin:-8px 0 14px">${esc(r.sub)} · <span class="chip beurre">${esc(r.lvl)}</span></p>
    <div class="card">
      <div class="row between" style="margin-bottom:4px"><span class="small muted">Touche un mot pour l'entendre. Sélectionne une phrase pour l'écouter.</span><button class="btn small soft" id="all">Tout lire ${I.play.replace('<svg', '<svg width="16" height="16"')}</button></div>
      ${r.paras.map((p, i) => `<div class="para-wrap"><p class="para">${mark(r.gen ? esc(p.fr) : p.fr)}</p>
        <div class="row" style="gap:8px">${speakBtn(p.fr.replace(/<[^>]+>/g, ''))}<button class="btn ghost small" data-tr="${i}">Traduction</button></div>
        <div class="para-en hidden" id="tr${i}">${esc(p.en)}</div></div>`).join('')}
    </div>
    <div class="card tint-beurre"><b>T'as compris ?</b>
      ${r.quiz.map((q, qi) => `<div style="margin-top:14px"><div>${esc(q.q)}</div><div class="options" data-q="${qi}">${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}${IDK}</div></div>`).join('')}
      <div id="qres" style="margin-top:12px"></div>
    </div>`, 'lessons');
  $$('[data-tr]').forEach(b => b.onclick = () => $('#tr' + b.dataset.tr).classList.toggle('hidden'));
  let pop;
  tapToHear('.para', (word, el) => {
    pop?.remove();
    const g = el.closest('.gl');
    if (g) { pop = document.createElement('div'); pop.className = 'pop'; pop.textContent = `${g.textContent} = ${g.dataset.gl}`; document.body.appendChild(pop); setTimeout(() => pop?.remove(), 2600); }
    speak(g ? g.textContent : word, { rate: 0.85 });
  });
  $('#all').onclick = () => speak(r.paras.map(p => p.fr.replace(/<[^>]+>/g, '')).join(' '));
  let answered = 0, right = 0;
  $$('.options').forEach(box => {
    const q = r.quiz[+box.dataset.q];
    const pickOpt = b => {
      const ok = !!b && +b.dataset.i === q.a; answered++; if (ok) right++;
      $$('.opt', box).forEach(o => { o.disabled = true; if (+o.dataset.i === q.a) o.classList.add('right'); });
      const k = $('[data-idk]', box); k.disabled = true; if (!b) k.classList.add('chosen');
      if (b && !ok) b.classList.add('wrong');
      st.logAnswer({ type: 'read', mode: b ? 'choice' : 'idk', id: r.id, ok, q: q.q, a: b ? q.options[+b.dataset.i] : IDK_SAID });
      if (answered === r.quiz.length) {
        update(s => { s.done[r.id] = Date.now(); }); st.tick(3);
        $('#qres').innerHTML = `<div class="feedback ${right === answered ? 'good' : 'mid'}"><b>${right}/${answered}</b> ${right === answered ? 'Nickel !' : 'Relis les paragraphes en touchant les mots soulignés.'}</div>`;
      }
    };
    $$('.opt', box).forEach(b => b.onclick = () => pickOpt(b));
    $('[data-idk]', box).onclick = () => pickOpt(null);
  });
}

// Fix cards: show the sentence the mistake came from, with the part to fix highlighted.
const SRC_FR = { journal: 'ton brouillon', convo: 'une conversation', drill: 'un exercice', bilan: 'ton bilan' };
// ---------- Word-card exercises (no more "do you know it?" + self-rating)
// Modes: cloze (fill the blank in a sentence), convo (complete a conversation), translate (English → French),
// meaning (French → pick the English). First stage (recog): pick from 3; second stage (prod): type it.
// Graded automatically: right 2 (Bien), close 1 (Dur), wrong 0 (Raté). Every answer is logged.
const variantsOf = fr => String(fr || '').split(/\s+\/\s+/).map(v => v.replace(/\(e\)|\(s\)|…|\.\.\./g, '').trim()).filter(Boolean);
const squash = x => fold(x).replace(/[' ]/g, '');
function lev(a, b) {
  const m = a.length, n = b.length; if (!m || !n) return m || n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
// 2 right, 1 close (small slip), 0 wrong. Accents, apostrophes, spaces and capitals don't count.
function gradeTyped(target, typed, fullSentence = '') {
  const a = squash(typed); if (!a) return 0;
  let best = 0;
  for (const v of variantsOf(target)) {
    const b = squash(v); if (!b) continue;
    if (a === b || (fullSentence && a === squash(fullSentence))) return 2;
    const d = lev(a, b), r = d / Math.max(a.length, b.length);
    if (d <= 1 && b.length >= 6) return 2;
    if (r <= 0.3) best = Math.max(best, 1);
  }
  if (fullSentence && similarity(fullSentence, typed) >= 0.85) return 2;
  return best;
}
// A blank made from the card's own example, when it contains the phrase.
function localCloze(c) {
  const ex = String(c.ex || ''), v = variantsOf(c.fr)[0]; if (!ex || !v) return null;
  const at = ex.toLowerCase().indexOf(v.toLowerCase()); if (at < 0) return null;
  return { before: ex.slice(0, at), after: ex.slice(at + v.length), en: c.exEn || '', ans: ex.slice(at, at + v.length) };
}
function distractors(c, n = 2) {
  const used = new Set([squash(c.fr)]), maxReg = Math.min(S().settings.slangLevel || 2, 3);
  const pool = [...shuffle(Object.values(S().cards).filter(x => x.kind !== 'fix' && (x.reg || 1) <= maxReg)), ...shuffle(ALL_VOCAB.filter(x => (x.reg || 1) <= maxReg))];
  const len = variantsOf(c.fr)[0]?.length || 8, out = [];
  for (const x of pool.sort((a, b) => Math.abs(variantsOf(a.fr)[0]?.length - len) - Math.abs(variantsOf(b.fr)[0]?.length - len) + (Math.random() - 0.5) * 12)) {
    const f = variantsOf(x.fr)[0]; if (!f || used.has(squash(f))) continue; used.add(squash(f)); out.push(f); if (out.length >= n) break;
  }
  return out;
}
// Wrong meanings that can't be ruled out by length or by one familiar word: Pote's near misses for this card
// (same sentence, one or two details changed) when it has them, else lookalikes from the deck: similar length
// and shape, sharing words with the right answer. 3 wrong + the right one.
const words = t => fold(t).split(' ').filter(w => w.length > 2);
const isEs = x => !x.kind || x.lang === 'es' || !!x.enDone; // built-in lists are Spanish; old deck cards until moved over
function lookalikes(target, pool, n, seen = new Set()) {
  const L = Math.max(4, String(target).length), W = new Set(words(target)), slash = / \/ /.test(target), q = /\?\s*$/.test(target);
  seen = new Set([fold(target), ...seen]);
  const scored = [];
  for (const e of pool) {
    const f = fold(e); if (!e || !f || seen.has(f)) continue; seen.add(f);
    const shared = words(e).filter(w => W.has(w)).length;
    scored.push([Math.abs(e.length - L) / L - shared * 0.25 + (/ \/ /.test(e) !== slash ? 0.3 : 0) + (/\?\s*$/.test(e) !== q ? 0.3 : 0) + Math.random() * 0.25, e]);
  }
  return scored.sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
}
function meaningDistractors(c, n = 3) {
  const alt = (c.alt || []).filter(a => fold(a) && fold(a) !== fold(c.en)).slice(0, 2);
  const es = isEs(c);
  const pool = [...(es ? ALL_VOCAB : []), ...Object.values(S().cards).filter(x => x.kind !== 'fix' && x.id !== c.id && isEs(x) === es)].map(x => String(x.en || ''));
  return [...alt, ...lookalikes(c.en, pool, n - alt.length, new Set(alt.map(fold)))];
}
function pickMode(c) {
  const modes = [];
  if (c.drill?.cloze || localCloze(c)) modes.push('cloze');
  if (c.drill?.convo) modes.push('convo');
  modes.push(c.stage === 'prod' ? 'translate' : 'meaning');
  const fresh = modes.filter(m => m !== c.lastMode);
  return pick(fresh.length ? fresh : modes);
}
function wordExercise(c, el, next) {
  const mode = pickMode(c);
  update(s => { if (s.cards[c.id]) s.cards[c.id].lastMode = mode; });
  exercise(el, c, mode, c.stage === 'prod', (g) => {
    const r = st.review(c.id, g);
    if (r.promoted) toast('↑ Niveau 2 : maintenant tu vas le dire toi-même');
  }, next, true);
}
// Spanish drops the subject ("van a poder": ustedes or ellos?). When the French needs « vous » or « ils/elles » and the
// Spanish doesn't say so, show who it is. Works on any card right away, before Pote has reread it.
function whoHint(fr, es) {
  const f = String(fr || '').replace(/s['’ ]?il (vous|te) pla[iî]t/gi, ''), e = String(es || '');
  const who = /\bvous\b/i.test(f) && !/\busted(es)?\b|formal/i.test(e) ? 'ustedes, o usted (formal)' : /\b(ils|elles)\b/i.test(f) && !/\bvous\b/i.test(f) && !/\bell[oa]s\b/i.test(e) ? 'ellos / ellas' : '';
  return who ? `<div class="who-hint" data-nogloss><span class="chip lavande">👥 ${who}</span></div>` : '';
}
// Renders one exercise. typed: type the answer, else pick from 3. onGrade(g, info) stores the result.
function exercise(el, c, mode, typed, onGrade, next, scheduled = false) {
  const v = variantsOf(c.fr)[0] || c.fr;
  const g = mode === 'cloze' ? (c.drill?.cloze || localCloze(c)) : null, k = mode === 'convo' ? c.drill.convo : null;
  const gap = g || (k && { before: k.before, after: k.after, en: k.en });
  const answerText = g?.ans || v;
  const full = gap ? `${gap.before}${answerText}${gap.after}`.replace(/\s+/g, ' ').trim() : v;
  const blank = gap ? `« ${esc(gap.before)}<span class="blank">______</span>${esc(gap.after)} »` : '';
  const prompt = mode === 'cloze' ? `<p class="small muted" style="margin:0">Complète la phrase :</p><div class="fix-ctx">${blank}</div><div class="small" style="margin:-2px 0 8px">${esc(gap.en)}</div>${whoHint(answerText, gap.en)}`
    : mode === 'convo' ? `<p class="small muted" style="margin:0">Complète la conversation :</p>
        <div class="convo-mini"><div class="bubble them">${esc(k.a)}<div class="tiny" style="text-transform:none;letter-spacing:0">${esc(k.aEn || '')}</div></div>
        <div class="bubble me">${blank}<div class="tiny" style="text-transform:none;letter-spacing:0">${esc(k.en)}</div></div></div>${whoHint(answerText, k.en)}`
    : mode === 'translate' ? `<p class="small muted" style="margin:0">Comment tu dis en français :</p><div class="big-en" style="font-size:22px;font-weight:600;color:var(--ink);margin:6px 0 8px">${esc(c.en)}</div>${whoHint(c.fr, c.en)}`
    : `<p class="small muted" style="margin:0">Ça veut dire quoi ?</p><div class="row" style="margin:6px 0 8px"><div class="big-fr" style="flex:1">${esc(c.fr)}</div>${speakBtn(c.fr)}</div>`;
  // Options look alike (same capital letter or not), so the case never gives the answer away.
  const capFirst = gap ? !gap.before.trim() : /^[A-ZÀ-Ý]/.test(answerText);
  const likeAnswer = o => { const f = o.charAt(0); return (capFirst ? f.toUpperCase() : f.toLowerCase()) + o.slice(1); };
  const opts = mode === 'meaning' ? shuffle([c.en, ...meaningDistractors(c)]) : shuffle([answerText, ...distractors(c, 3).map(likeAnswer)]);
  const right = mode === 'meaning' ? c.en : answerText;
  el.innerHTML = `<div class="row between">${regChip(c.reg || 1)}<span class="tiny">${typed ? 'Écris-le' : 'Choisis'}</span></div>${prompt}
    ${typed ? `<input id="ans" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${mode === 'translate' ? 'En français…' : 'Ce qui manque…'}">
      <div class="next-bar" id="reveal"><button class="btn block">Vérifier</button></div>`
    : `<div class="options">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}${IDK}</div>`}
    <div id="fb"></div><div class="next-bar hidden" id="nb"><button class="btn block">Suivant</button></div>`;
  if (mode === 'meaning') speak(c.fr, { auto: true });
  let done = false;
  const finishWith = (grade, said) => {
    if (done) return; done = true;
    const show = mode === 'meaning' ? `<div class="row"><div class="natural" style="flex:1"><b>${esc(c.fr)}</b> = ${esc(c.en)}</div>${speakBtn(c.fr)}</div>`
      : `<div class="row"><div class="natural" style="flex:1">${gap ? `${esc(gap.before)}<b>${esc(answerText)}</b>${esc(gap.after)}` : `<b>${esc(c.fr)}</b>`}</div>${speakBtn(full)}</div>`;
    const due = scheduled ? st.previewLabel(S().cards[c.id] || c, grade) : '';
    const fbHtml = g2 => `<div class="feedback ${g2 === 2 ? 'good' : g2 === 1 ? 'mid' : 'bad'}"><b>${g2 === 2 ? 'Oui !' : g2 === 1 ? 'Presque.' : 'Pas encore.'}</b>${show}
      ${said && g2 < 2 ? `<div class="small muted">Toi : ${esc(said)}</div>` : ''}${c.ex && mode !== 'cloze' ? `<div class="small muted">${esc(c.ex)}</div>` : ''}
      ${due ? `<div class="tiny" style="text-transform:none;letter-spacing:0;margin-top:6px">Revient ${g2 === 0 ? 'dans 10 min' : `dans ${esc(st.previewLabel(S().cards[c.id] || c, g2))}`}</div>` : ''}
      ${g2 < 2 && typed ? '<button class="linkish small" id="iwasright">J\'avais bon, compte-le juste</button>' : ''}</div>`;
    $('#fb', el).innerHTML = fbHtml(grade);
    $('#reveal', el)?.classList.add('hidden'); $('#nb', el).classList.remove('hidden');
    speak(mode === 'meaning' ? c.fr : full);
    let final = grade;
    const ov = $('#iwasright', el); if (ov) ov.onclick = () => { final = 2; $('#fb', el).innerHTML = fbHtml(2).replace('Oui !', 'Compté juste ✓'); };
    $('#nb button', el).onclick = () => { onGrade(final, {}); next(final >= 2, { mode, grade: final, q: mode === 'translate' ? c.en : mode === 'meaning' ? c.fr : full, a: said || '', override: final !== grade || undefined }); };
    void due;
  };
  if (typed) {
    const go = () => { const a = $('#ans', el).value.trim(); finishWith(mode === 'meaning' ? 0 : gradeTyped(answerText, a, mode === 'translate' ? '' : full), a); };
    $('#reveal button', el).onclick = go;
    $('#ans', el).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  } else {
    const lock = () => { $$('.opt', el).forEach(o => { o.disabled = true; if (opts[+o.dataset.i] === right) o.classList.add('right'); }); const k = $('[data-idk]', el); if (k) k.disabled = true; };
    $$('.opt', el).forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.i] === right;
      lock();
      if (!ok) b.classList.add('wrong');
      finishWith(ok ? 2 : 0, ok ? '' : opts[+b.dataset.i]);
    });
    $('[data-idk]', el).onclick = e => { lock(); e.currentTarget.classList.add('chosen'); finishWith(0, IDK_SAID); };
  }
}

// "Je sais pas" on every multiple choice: if you don't know, say so instead of guessing. It counts as not known
// (the card comes back soon, the quiz scores it wrong) so a lucky guess never looks like learning.
const IDK = '<button class="idk" data-idk>🤷 Je sais pas</button>';
const IDK_SAID = 'je sais pas';
// A mistake card is a tiny lesson, never "fix your fragment":
//  first time (or after a miss): learn it (meaning, rule, examples), then pick it in a new sentence;
//  after that: say it yourself from an English sentence.
const fold = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
function mistakeWhere(c) {
  const m = (S().mistakes || []).find(x => x.id === c.mistakeId);
  const where = m ? `${SRC_FR[m.source] || 'tes notes'}, ${new Date(m.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}` : '';
  return `<p class="tiny" style="margin:12px 0 0;text-transform:none;letter-spacing:0">D'où ça vient : tu avais écrit <s>${esc(c.orig)}</s>${where ? ` (${esc(where)})` : ''}</p>`;
}
function fixLesson(c, el, next, grades, showGrades, bind) {
  const L = c.lesson;
  const tag = c.note && c.note !== 'autre' ? `<span class="chip rose">${esc(c.note)}</span>` : '';
  const teach = () => `
    <div class="row between"><p class="small muted" style="margin:0">${L ? `Pour dire <b style="color:var(--ink)">« ${esc(L.meant)} »</b>` : 'La bonne façon de dire'} :</p>${tag}</div>
    <div class="row" style="margin:6px 0 2px"><div class="big-fr" style="flex:1">${esc(c.fr)}</div>${speakBtn(c.fr)}</div>
    <p class="small" style="margin:4px 0 8px">${esc(L ? L.rule : c.en)}</p>
    ${L ? L.ex.map(([fr, en]) => `<div class="ex"><div class="fr">${esc(fr)} ${speakBtn(fr, 'tiny-btn')}</div><div class="en">${esc(en)}</div></div>`).join('') : ''}`;
  // Nothing generated yet (offline): just teach it. Still useful, never a riddle.
  if (!L) {
    el.innerHTML = `${teach()}${mistakeWhere(c)}<div class="next-bar"><button class="btn block" id="go">Compris</button></div>`;
    $('#go', el).onclick = () => { st.review(c.id, 1); next(true, { mode: 'teach' }); };
    return;
  }
  const learn = !c.reps;
  if (learn) {
    const g = L.gap, full = `${g.before}${c.fr}${g.after}`.replace(/\s+/g, ' ').trim();
    const opts = [c.fr, ...g.wrong].map((o, k) => ({ o, k })).sort(() => Math.random() - 0.5);
    el.innerHTML = `${teach()}
      <div class="card flat tint-beurre" style="margin:14px 0 0;padding:14px">
        <p class="small muted" style="margin:0 0 6px">À toi : lequel va dans le trou ?</p>
        <div class="fix-ctx" style="margin:0">« ${esc(g.before)}<span class="blank">______</span>${esc(g.after)} »</div>
        <div class="small" style="margin:2px 0 4px">${esc(g.en)}</div>${whoHint(c.fr, g.en)}
        <div class="options">${opts.map(x => `<button class="opt" data-k="${x.k}">${esc(x.o)}</button>`).join('')}${IDK}</div>
      </div>
      <div id="fb"></div>${mistakeWhere(c)}
      <div class="next-bar hidden" id="nb"><button class="btn block">Suivant</button></div>`;
    let ok = false;
    const pickOpt = b => {
      ok = !!b && b.dataset.k === '0';
      $$('.opt', el).forEach(o => { o.disabled = true; if (o.dataset.k === '0') o.classList.add('right'); });
      const k = $('[data-idk]', el); k.disabled = true; if (!b) k.classList.add('chosen');
      if (b && !ok) b.classList.add('wrong');
      $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'mid'}"><b>${ok ? 'Oui !' : 'Pas tout à fait.'}</b><div class="row"><div class="natural" style="flex:1">${esc(g.before)}<b>${esc(c.fr)}</b>${esc(g.after)}</div>${speakBtn(full)}</div>${ok ? '<div class="small muted">La prochaine fois, tu le diras toi-même.</div>' : '<div class="small muted">On le revoit dans 10 minutes.</div>'}</div>`;
      speak(full); $('#nb', el).classList.remove('hidden');
    };
    $$('.opt', el).forEach(b => b.onclick = () => pickOpt(b));
    $('[data-idk]', el).onclick = () => pickOpt(null);
    $('#nb button', el).onclick = () => { st.review(c.id, ok ? 2 : 0); next(ok, { mode: 'pick', q: full }); };
    return;
  }
  // Review: produce it from meaning.
  const s = L.say;
  el.innerHTML = `
    <div class="row between"><p class="small muted" style="margin:0">Dis-le en français :</p>${tag}</div>
    <div class="big-en" style="font-size:22px;font-weight:600;color:var(--ink);margin:6px 0 4px">${esc(s.en)}</div>${whoHint(s.fr, s.en)}
    <button class="btn ghost small" id="hint" style="align-self:flex-start;padding-left:0">Un indice ?</button>
    <textarea id="ans" placeholder="En français… (même approximatif)" style="min-height:70px" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
    <div id="fb"></div>
    <div class="next-bar" id="reveal"><button class="btn block">Vérifier</button></div>`;
  $('#hint', el).onclick = e => { e.target.outerHTML = `<div class="small" style="margin:0 0 8px;color:var(--ink-soft)">💡 « ${esc(L.meant)} » → ${esc(L.rule)}</div>`; };
  const check = () => {
    const a = $('#ans', el).value.trim();
    const squash = x => fold(x).replace(/[' ]/g, '');
    const ok = !!a && (squash(a).includes(squash(c.fr)) || similarity(s.fr, a) >= 0.8);
    const at = s.fr.toLowerCase().indexOf(c.fr.toLowerCase());
    const shown = at >= 0 ? `${esc(s.fr.slice(0, at))}<b>${esc(s.fr.slice(at, at + c.fr.length))}</b>${esc(s.fr.slice(at + c.fr.length))}` : esc(s.fr);
    $('#fb', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'mid'}"><b>${ok ? 'Bien vu !' : a ? 'Presque. La clé :' : 'La réponse :'}</b>
      <div class="row"><div class="natural" style="flex:1">${shown}</div>${speakBtn(s.fr)}</div>
      ${!ok && a ? `<div class="small muted">Toi : ${esc(a)}</div>` : ''}<div class="small">${esc(c.fr)} : ${esc(L.rule)}</div></div>`;
    $('#reveal', el).classList.add('hidden'); $('#hint', el)?.remove(); speak(s.fr);
    let final = ok ? 2 : 0;
    $('#fb', el).insertAdjacentHTML('beforeend', `${ok ? '' : '<button class="linkish small" id="iwasright">J\'avais bon, compte-le juste</button>'}<div class="next-bar"><button class="btn block" id="nx">Suivant</button></div>`);
    const ov = $('#iwasright', el); if (ov) ov.onclick = () => { final = 2; ov.outerHTML = '<div class="small">Compté juste ✓</div>'; };
    $('#nx', el).onclick = () => { st.review(c.id, final); next(final >= 2, { mode: 'say', grade: final, q: s.en, a, override: final !== (ok ? 2 : 0) || undefined }); };
  };
  $('#reveal button', el).onclick = check;
  $('#ans', el).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
}
const stageChip = c => c.kind === 'fix' ? '<span class="stage fix">erreur</span>' : c.stage === 'prod' ? '<span class="stage prod">à dire</span>' : '<span class="stage recog">à reconnaître</span>';
function viewPack(which) {
  const s = S();
  let list, title, intro = '';
  if (which === 'phrases') { list = PHRASES; title = 'Les essentiels'; intro = 'Des phrases toutes faites. Apprends-les en bloc, pas mot par mot : c\'est le raccourci pour parler sans construire chaque phrase.'; }
  else if (which === 'argot') { list = SLANG.filter(x => x.pack !== 'gros'); title = 'Argot & verlan'; intro = 'Le verlan inverse les syllabes : fou → ouf, louche → chelou, énervé → vénère. Tout est à jour pour 2026.'; }
  else if (which === 'gros') { list = SLANG.filter(x => x.pack === 'gros'); title = 'Gros mots'; intro = 'Le registre compte plus que le mot. Entre potes, « putain » c\'est de la ponctuation. Devant un inconnu, préfère « mince ».'; }
  else { const d = st.deckStats(); list = Object.values(s.cards).sort((a, b) => b.added - a.added); title = 'Mon deck'; intro = list.length ? `${d.due} à revoir maintenant · ${d.recog} à reconnaître · ${d.prod} à dire · ${d.fix} erreurs à corriger. Tout ce que tu croises arrive ici tout seul.` : 'Vide pour l\'instant. Fais une session : chaque expression vue arrive ici.'; }
  render(`
    ${topBar(title, '#/lessons')}
    <p class="muted" style="margin:-6px 0 14px">${esc(intro)}</p>
    ${which === 'deck' ? `<a class="btn small soft" href="#/menage" style="margin-bottom:12px">🧹 Ménage du deck</a>` : ''}
    ${which !== 'deck' ? `<button class="btn small soft" id="addall" style="margin-bottom:12px">＋ Tout ajouter à mon deck</button>` : ''}
    <div class="card" style="padding:4px 16px">${list.map(v => `
      <div class="slang">
        <div class="head"><div class="fr">${esc(v.fr)}</div>${which === 'deck' ? stageChip(v) : regChip(v.reg)}${speakBtn(v.fr)}${which === 'deck' ? `<button class="icon-btn" data-rm="${v.id}" aria-label="Retirer">✕</button>` : `<button class="icon-btn ${st.hasCard(v.id) ? 'on' : ''}" data-add="${v.id}" aria-label="Ajouter">${st.hasCard(v.id) ? '✓' : '＋'}</button>`}</div>
        ${v.kind === 'fix' ? `<div class="small"><s class="muted">${esc(v.orig)}</s>${v.ctx && v.ctx !== v.orig ? `<div class="tiny" style="text-transform:none;letter-spacing:0">« ${esc(v.ctx.slice(0, 90))}${v.ctx.length > 90 ? '…' : ''} »</div>` : ''}</div>` : ''}<div>${esc(v.en)}</div>
        ${v.ex ? `<div class="ex"><div class="fr">${esc(v.ex)}</div><div class="en">${esc(v.exEn)}</div></div>` : ''}
        ${v.note ? `<div class="note">${esc(v.note)}</div>` : ''}
      </div>`).join('') || '<div class="empty">—</div>'}</div>`, 'lessons');
  $$('[data-add]').forEach(b => b.onclick = () => {
    const v = byId(b.dataset.add);
    if (st.hasCard(v.id)) { st.removeCard(v.id); b.textContent = '＋'; b.classList.remove('on'); }
    else { if (st.isBlocked(v.id)) update(s => { s.blocked = s.blocked.filter(x => x !== v.id); }); st.addCard(v); b.textContent = '✓'; b.classList.add('on'); }
  });
  $$('[data-rm]').forEach(b => b.onclick = () => { st.removeCard(b.dataset.rm); viewPack('deck'); });
  const aa = $('#addall'); if (aa) aa.onclick = () => { let n = 0; list.forEach(v => { if (st.addCard(v)) n++; }); toast(`${n} ajouté${n > 1 ? 's' : ''}`); viewPack(which); };
}

function viewGrammar(id) {
  const g = GRAMMAR.find(x => x.id === id);
  if (!g) return viewLessons();
  render(`
    ${topBar('Grammaire de poche', '#/lessons')}
    <div class="card"><h2>${esc(g.title)}</h2><p class="muted small" style="margin:4px 0 0">${esc(g.hook)}</p><div class="grammar-body">${g.body}</div></div>
    ${g.quiz.map((q, qi) => `<div class="card tint-beurre"><b>${esc(q.q)}</b><div class="options" data-q="${qi}">${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}${IDK}</div></div>`).join('')}`, 'lessons');
  let n = 0;
  $$('.options').forEach(box => {
    const q = g.quiz[+box.dataset.q];
    const pickOpt = b => {
      $$('.opt', box).forEach(o => { o.disabled = true; if (+o.dataset.i === q.a) o.classList.add('right'); });
      const k = $('[data-idk]', box); k.disabled = true; if (!b) k.classList.add('chosen');
      if (b && +b.dataset.i !== q.a) b.classList.add('wrong');
      if (++n === g.quiz.length) { update(s => { s.done[g.id] = Date.now(); }); st.tick(); }
    };
    $$('.opt', box).forEach(b => b.onclick = () => pickOpt(b));
    $('[data-idk]', box).onclick = () => pickOpt(null);
  });
}

// ================= CONVERSATION
function viewConvo(id) {
  const sc = SCENARIOS.find(x => x.id === id) || (S().kits || []).map(k => k.scenario).find(x => x.id === id);
  if (!sc) return viewLessons();
  const turns = [{ who: 'them', text: sc.opener, en: '' }];
  let sugg = [], busy = false, call = location.hash.endsWith('/appel'), listening = false;
  render(`
    ${topBar(esc(sc.title), '#/lessons#convos')}
    <div class="card tint-lavande flat" style="margin-top:-6px"><div class="small"><b>Ton objectif :</b> ${esc(sc.goal)}</div><div class="small muted" style="margin-top:4px">Écris comme tu peux, même en mélangeant. Touche « ES » pour traduire.</div></div>
    ${ai.online() ? '' : `<div class="card tint-beurre flat"><b>✈️ Hors ligne</b><p class="small" style="margin:4px 0 0">Les conversations ont besoin d'internet. En attendant : lis <a href="#/read/r4">le groupe WhatsApp</a>, fais une session de 5 min, ou écris un brouillon (corrigé à l'atterrissage).</p></div>`}
    <div class="chat" id="chat"></div>
    <div class="composer"><div class="inner">
      <div class="sug" id="sug"></div>
      <div class="row" id="typerow"><textarea id="msg" placeholder="Réponds en français…" rows="1"></textarea>${canListen ? `<button class="btn soft" id="mic" style="padding:12px 14px" aria-label="Parler">${I.mic.replace('<svg', '<svg width="20" height="20"')}</button>` : ''}<button class="btn bleu" id="send" style="padding:12px 16px">→</button></div>
      ${canListen ? `<button class="btn block bleu hidden" id="talk">${I.mic.replace('<svg', '<svg width="20" height="20"')} Appuie et parle</button>` : ''}
      <div class="row between" style="margin-top:6px"><button class="btn ghost small" id="help">Aide-moi</button>${canListen ? `<button class="btn ghost small" id="callmode">📞 Mode appel</button>` : ''}<button class="btn ghost small" id="end">Terminer & débrief</button></div>
    </div></div>`, null);
  const chat = $('#chat');
  const draw = () => {
    chat.innerHTML = turns.map((t, i) => t.who === 'them'
      ? `<div class="bubble them ${call ? 'blur' : ''}"><span class="txt">${esc(t.text)}</span><div class="acts"><button data-say="${esc(t.text)}">▶ Écouter</button>${t.en ? `<button data-en="${i}">ES</button>` : ''}</div><div class="tr hidden" id="en${i}">${esc(t.en)}</div></div>`
      : `<div class="bubble me">${esc(t.text)}</div>${t.corr ? `<div class="tipnote">💡 <b>${esc(t.corr.fixed)}</b><br><span class="small">${esc(t.corr.why)}</span></div>` : ''}`).join('')
      + (busy ? `<div class="bubble them"><span class="typing"><i></i><i></i><i></i></span></div>` : '');
    $$('[data-en]', chat).forEach(b => b.onclick = () => $('#en' + b.dataset.en).classList.toggle('hidden'));
    $$('.bubble.blur .txt', chat).forEach(b => b.onclick = () => b.parentElement.classList.remove('blur'));
    $('#sug').innerHTML = sugg.map(s => `<button>${esc(s)}</button>`).join('');
    $$('#sug button').forEach(b => b.onclick = () => { $('#msg').value = b.textContent; $('#msg').focus(); });
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };
  draw(); speak(sc.opener, { auto: true });
  const send = async () => {
    const text = $('#msg').value.trim();
    if (!text || busy) return;
    if (!ai.hasKey()) { chat.insertAdjacentHTML('beforeend', errorCard(new Error('NO_KEY'))); return; }
    turns.push({ who: 'me', text }); $('#msg').value = ''; busy = true; sugg = []; draw();
    try {
      const r = await ai.convoTurn(sc, turns);
      if (r.correction?.needed) { turns[turns.length - 1].corr = r.correction; st.logMistakes([r.correction], 'convo', text); }
      turns.push({ who: 'them', text: r.reply, en: r.reply_en });
      sugg = r.suggestions || [];
      busy = false; draw(); speak(r.reply, { auto: true }); st.tick();
      update(s => { s.stats = s.stats || {}; s.stats.convoTurns = (s.stats.convoTurns || 0) + 1; if (call) s.stats.spokenTurns = (s.stats.spokenTurns || 0) + 1; });
    } catch (e) { busy = false; turns.pop(); draw(); chat.insertAdjacentHTML('beforeend', errorCard(e)); $('#msg').value = text; }
  };
  $('#send').onclick = send;
  // Voice: the mic fills the box (edit, then send). Call mode: talk only, replies are heard first and their text is blurred.
  const hear = async (btn, auto) => {
    if (listening || busy) return;
    stopSpeaking(); listening = true; const was = btn.innerHTML; btn.classList.add('rec'); btn.innerHTML = auto ? '● J\'écoute… parle' : '●';
    try { const alts = await listen({ maxMs: 15000 }); $('#msg').value = alts[0] || ''; if (auto && alts[0]) send(); }
    catch (e) { toast(e.message === 'not-allowed' ? 'Autorise le micro dans Réglages iPhone' : 'Rien entendu, réessaie'); }
    listening = false; btn.classList.remove('rec'); btn.innerHTML = was;
  };
  const setCall = on => {
    call = on;
    $('#typerow').classList.toggle('hidden', on); const t = $('#talk'); if (t) t.classList.toggle('hidden', !on);
    const c = $('#callmode'); if (c) c.textContent = on ? '⌨️ Mode texte' : '📞 Mode appel';
    draw();
  };
  if ($('#mic')) $('#mic').onclick = () => hear($('#mic'), false);
  if ($('#talk')) $('#talk').onclick = () => hear($('#talk'), true);
  if ($('#callmode')) $('#callmode').onclick = () => setCall(!call);
  if (call) setCall(true);
  $('#msg').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  $('#help').onclick = () => {
    if (sugg.length) { $('#sug').scrollIntoView(); return; }
    sugg = ['Attends, je réfléchis…', 'Tu peux répéter ?', 'Comment on dit… ?']; draw();
  };
  $('#end').onclick = async () => {
    if (turns.filter(t => t.who === 'me').length < 2) return toast('Encore un ou deux messages d\'abord !');
    render(`${topBar('Débrief', '#/lessons#convos')}${loading('Pote analyse ta conversation…')}`, 'lessons');
    try {
      const d = await ai.convoDebrief(sc, turns);
      st.logMistakes(d.work_on, 'convo', turns.filter(t => t.who === 'me').map(t => t.text).join('\n'));
      update(s => { s.convos.unshift({ id: uid(), date: Date.now(), scenario: sc.id, turns, debrief: d }); s.convos = s.convos.slice(0, 30); s.done[sc.id] = Date.now(); });
      st.tick(3);
      render(`
        ${topBar('Débrief · ' + esc(sc.title), '#/lessons#convos')}
        <div class="card"><div class="row" style="gap:14px">${ring(d.score)}<div>${esc(d.summary)}</div></div></div>
        <div class="card tint-sauge"><b>Ce qui a marché</b><ul style="padding-left:18px;margin:8px 0 0">${d.went_well.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        ${d.work_on.length ? `<div class="card"><b>À retravailler</b>${d.work_on.map(c => `<div class="fix"><div><span class="o">${esc(c.original)}</span> → <span class="f">${esc(c.fixed)}</span></div><div class="small muted">${esc(c.why)}</div></div>`).join('')}</div>` : ''}
        <div class="card tint-peche"><b>Phrases à voler</b>${d.phrases.map((p, i) => `<div class="fix row"><div style="flex:1"><b>${esc(p.fr)}</b><div class="small muted">${esc(p.en)}${p.note ? ' · ' + esc(p.note) : ''}</div></div>${speakBtn(p.fr)}<button class="icon-btn" data-add="${i}">＋</button></div>`).join('')}</div>
        <a class="btn block soft" href="#/convo/${sc.id}">Recommencer</a>`, 'lessons');
      $$('[data-add]').forEach(b => b.onclick = () => { const p = d.phrases[+b.dataset.add]; st.addCard({ id: 'v' + uid(), fr: p.fr, en: p.en, note: p.note, reg: 2 }, 'convo'); b.textContent = '✓'; b.disabled = true; });
    } catch (e) { render(`${topBar('Débrief', '#/lessons')}${errorCard(e)}`, 'lessons'); }
  };
}

// ================= BILAN (weekly assessment)
// Every answer is saved on the phone as you go (s.bilanDraft), so leaving, a crash, a reload or no signal
// never loses the quiz: opening it again picks up where you were. At the end the automatic parts are scored
// on the phone at once; the written part goes to Pote in the background (with a time limit) and the result
// page fills in when it's back, or as soon as there's signal.
function newBilanDraft() {
  const reading = pick(READINGS.filter(r => r.paras.length <= 4));
  const steps = [{ kind: 'intro' }];
  for (let k = 0; k < 4; k++) steps.push({ kind: 'listen', k }); // adaptive
  shuffle(ALL_VOCAB.filter(v => v.reg <= 4)).slice(0, 5).forEach(v => steps.push({ kind: 'vocab', id: v.id }));
  // Your own words: things you missed lately, else cards you've been learning (typed, Spanish → French).
  const mine = [...st.recentMisses(), ...shuffle(Object.values(S().cards).filter(c => c.kind !== 'fix' && c.reps))].filter((c, i, a) => a.findIndex(x => x.id === c.id) === i).slice(0, 4);
  mine.forEach(c => steps.push({ kind: 'mine', id: c.id }));
  steps.push({ kind: 'read', id: reading.id });
  [1, 2, 3].forEach(l => steps.push({ kind: 'prod', id: pick(SAY.filter(x => x.lvl === l)).id }));
  steps.push({ kind: 'free', prompt: pick(WRITE_PROMPTS) });
  return { started: Date.now(), steps, i: 0, qi: 0, lvl: 2, usedListen: [], typing: null,
    R: { mine: [], listen: [], vocab: [], read: { correct: 0, total: reading.quiz.length }, prod: [], free: null } };
}
function viewBilan() {
  const old = S().bilanDraft;
  const D = old && old.steps?.length && Date.now() - old.started < 4 * 864e5 ? old : newBilanDraft();
  const save = () => update(s => { s.bilanDraft = D; });
  save();
  const { steps, R } = D;
  const go = () => { D.i++; D.qi = 0; D.typing = null; save(); D.i < steps.length ? step() : finish(); };
  const head = () => `<div class="top"><a class="back" href="#/me" aria-label="Quitter">${I.back}</a><div class="progress"><i style="width:${(D.i / steps.length) * 100}%"></i></div><span class="small muted">${D.i}/${steps.length - 1}</span></div>`;
  const mcq = (q, options) => `<div class="options">${options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}${IDK}</div>`;
  const bindMcq = (a, cb) => {
    let done = false;
    const pickOpt = b => {
      if (done) return; done = true;
      $$('.opt').forEach(o => { o.disabled = true; if (+o.dataset.k === a) o.classList.add('right'); });
      const k = $('[data-idk]'); if (k) { k.disabled = true; if (!b) k.classList.add('chosen'); }
      const ok = !!b && +b.dataset.k === a; if (b && !ok) b.classList.add('wrong');
      setTimeout(() => cb(ok, !b), b ? 700 : 1100);
    };
    $$('.opt').forEach(b => b.onclick = () => pickOpt(b));
    const k = $('[data-idk]'); if (k) k.onclick = () => pickOpt(null);
  };
  const step = () => {
    const s = steps[D.i];
    if (s.kind === 'intro') {
      const nMine = steps.filter(x => x.kind === 'mine').length;
      render(`${topBar('Le Bilan', '#/me')}
        <div class="card tint-ciel"><h2>Ton check-in de la semaine</h2><p>~8 minutes. Écoute, vocabulaire, lecture, et un peu d'écriture. Pas de stress : ça sert juste à adapter tes exercices.</p>
        <ul class="small" style="padding-left:18px"><li>4 écoutes</li><li>5 expressions</li>${nMine ? `<li>${nMine} de tes propres mots</li>` : ''}<li>1 petit texte</li><li>3 phrases à traduire + 1 à écrire</li></ul>
        <p class="small muted" data-nogloss>Si no sabes una respuesta, toca « 🤷 Je sais pas » en vez de adivinar. Cada respuesta se guarda al momento: puedes salir y retomarlo, incluso sin conexión.</p>
        ${ai.hasKey() ? '' : '<p class="small"><b>Sans clé API</b>, seules les parties automatiques seront notées.</p>'}
        <button class="btn block" id="start">C'est parti</button></div>`, null);
      $('#start').onclick = () => { speak(' '); go(); };
    } else if (s.kind === 'listen') {
      const used = new Set(D.usedListen);
      const pool = LISTEN.filter(x => x.lvl === D.lvl && !used.has(x.id));
      const x = pick(pool.length ? pool : LISTEN.filter(x => !used.has(x.id)));
      const opts = shuffle([x.en, ...lookalikes(x.en, LISTEN.filter(y => y.id !== x.id).map(y => y.en), 3)]);
      render(`${head()}<div class="card drill"><span class="chip sage" style="align-self:flex-start">Écoute · ${s.k + 1}/4</span>
        <p>Écoute et choisis le sens.</p><div class="row"><button class="btn bleu" id="p">${I.play.replace('<svg', '<svg width="18" height="18"')} Écouter</button><button class="btn soft small" id="ps">Lentement</button></div>
        ${mcq('', opts)}</div>`, null);
      $('#p').onclick = () => speak(x.fr); $('#ps').onclick = () => speak(x.fr, { rate: 0.65 });
      speak(x.fr, { auto: true });
      bindMcq(opts.indexOf(x.en), (ok, idk) => {
        D.usedListen.push(x.id); R.listen.push({ lvl: x.lvl, ok }); D.lvl = Math.max(1, Math.min(3, D.lvl + (ok ? 1 : -1)));
        st.logAnswer({ type: 'bilan', mode: 'listen', id: x.id, ok, q: x.fr, a: idk ? IDK_SAID : '' }); go();
      });
    } else if (s.kind === 'vocab') {
      const v = byId(s.id); if (!v) return go();
      const opts = shuffle([v.en, ...lookalikes(v.en, ALL_VOCAB.filter(y => y.id !== v.id).map(y => y.en), 3)]);
      render(`${head()}<div class="card drill"><span class="chip beurre" style="align-self:flex-start">Vocabulaire</span>
        <div class="big-fr" style="margin:12px 0 4px">${esc(v.fr)}</div><p class="small muted">Ça veut dire…</p>${mcq('', opts)}</div>`, null);
      bindMcq(opts.indexOf(v.en), (ok, idk) => { R.vocab.push({ reg: v.reg, ok }); st.logAnswer({ type: 'bilan', mode: 'vocab', id: v.id, ok, q: v.fr, a: idk ? IDK_SAID : '' }); go(); });
    } else if (s.kind === 'mine') {
      const c = S().cards[s.id]; if (!c) return go();
      const isFix = c.kind === 'fix', en = isFix ? (c.lesson?.say.en || c.en) : c.en, target = isFix ? (c.lesson?.say.fr || c.fr) : c.fr;
      render(`${head()}<div class="card drill"><span class="chip rose" style="align-self:flex-start">Tes mots</span>
        <p class="small muted" style="margin:10px 0 0">Comment tu dis :</p><p class="big-en"><b>${esc(en)}</b></p>${whoHint(target, en)}
        <input id="a" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="En français…"><div id="fb"></div>
        <div class="next-bar"><button class="btn block" id="n">Vérifier</button></div></div>`, null);
      let done = false;
      const fin = () => {
        if (done) return go(); done = true;
        const a = $('#a').value.trim(), g = isFix && c.lesson ? (squash(a).includes(squash(c.fr)) || similarity(target, a) >= 0.8 ? 2 : 0) : gradeTyped(c.fr, a);
        R.mine.push({ fr: target, en, a, ok: g >= 1 }); save();
        st.logAnswer({ type: 'bilan', mode: 'mine', id: c.id, ok: g >= 1, q: en, a });
        $('#fb').innerHTML = `<div class="feedback ${g === 2 ? 'good' : g ? 'mid' : 'bad'}"><b>${g === 2 ? 'Oui !' : g ? 'Presque.' : 'Pas encore.'}</b> ${esc(target)}</div>`;
        $('#n').textContent = 'Suivant';
      };
      $('#n').onclick = fin; $('#a').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); fin(); } };
    } else if (s.kind === 'read') {
      const r = READINGS.find(x => x.id === s.id); if (!r) return go();
      const drawQ = () => {
        const q = r.quiz[D.qi];
        render(`${head()}<div class="card"><span class="chip beurre">Lecture</span><h3 style="margin-top:8px">${esc(r.title)}</h3>${r.paras.map(p => `<p class="para" style="font-size:17px">${p.fr}</p>`).join('')}</div>
          <div class="card tint-beurre"><b>${esc(q.q)}</b>${mcq('', q.options)}</div>`, null);
        window.scrollTo(0, 0);
        bindMcq(q.a, (ok, idk) => {
          if (ok) R.read.correct++;
          st.logAnswer({ type: 'bilan', mode: 'read', id: r.id, ok, q: q.q, a: idk ? IDK_SAID : '' });
          D.qi++; save(); D.qi < r.quiz.length ? drawQ() : go();
        });
      };
      drawQ();
    } else if (s.kind === 'prod' || s.kind === 'free') {
      const isFree = s.kind === 'free', item = isFree ? null : SAY.find(x => x.id === s.id);
      if (!isFree && !item) return go();
      const draft = D.typing?.i === D.i ? D.typing.v : '';
      render(`${head()}<div class="card drill"><span class="chip lavande" style="align-self:flex-start">${isFree ? 'Expression libre' : 'Comment on dit ?'}</span>
        <p class="big-en"><b>${esc(isFree ? s.prompt : item.en)}</b></p>
        ${isFree ? '<p class="small muted" style="margin-top:-6px">3 à 5 phrases. Mélange si tu bloques.</p>' : ''}
        <textarea id="a" style="min-height:${isFree ? 160 : 90}px" placeholder="En français…">${esc(draft)}</textarea>
        <div class="next-bar"><button class="btn block" id="n">Suivant</button></div></div>`, null);
      // What you type is kept too, so nothing is lost if you leave mid-sentence.
      let t = 0; $('#a').oninput = () => { clearTimeout(t); t = setTimeout(() => { D.typing = { i: D.i, v: $('#a')?.value || '' }; save(); }, 400); };
      $('#n').onclick = () => { clearTimeout(t); const a = $('#a').value.trim(); if (isFree) R.free = { prompt: s.prompt, answer: a }; else R.prod.push({ prompt: item.en, answer: a, models: item.models }); go(); };
    }
  };
  const pct = arr => arr.length ? Math.round(arr.filter(x => x.ok).length / arr.length * 100) : 0;
  // Never waits on Claude: store the result now, grade the written part in the background.
  const finish = () => {
    const objective = { listening: pct(R.listen), vocab: pct([...R.vocab, ...R.mine]), comprehension: R.read.total ? Math.round(R.read.correct / R.read.total * 100) : 0 };
    const key = ai.hasKey();
    const b = { date: Date.now(), scores: { ...objective, production: null }, cefr: '—', top: [], focus: [], items: [],
      summary: !key ? 'Parties automatiques seulement (pas de clé API).' : ai.online() ? 'Écoute, vocab et lecture notés. Pote corrige ta partie écrite…' : 'Écoute, vocab et lecture notés. Ta partie écrite sera corrigée dès que t\'as du réseau.',
      ...(key ? { pending: { production: R.prod, free: R.free, listen: R.listen, vocab: R.vocab, read: R.read, mine: R.mine } } : {}) };
    update(s => { s.bilans.unshift(b); delete s.bilanDraft; });
    st.tick(5);
    location.hash = '#/bilan/0';
    if (key) processQueue();
  };
  if (D.i > 0 && D.i < steps.length) {
    render(`${topBar('Le Bilan', '#/me')}
      <div class="card tint-ciel"><h2>On reprend ?</h2><p>T'en étais à la question ${D.i} sur ${steps.length - 1}. Tes réponses sont gardées.</p>
      <button class="btn block" id="resume">Reprendre</button><button class="btn soft block" id="restart" style="margin-top:8px">Recommencer à zéro</button></div>`, null);
    $('#resume').onclick = () => { speak(' '); step(); };
    $('#restart').onclick = () => { update(s => { delete s.bilanDraft; }); viewBilan(); };
  } else if (D.i >= steps.length) finish();
  else step();
}

function bars(sc) {
  const rows = [['Compréhension', sc.comprehension, '#7C9CD6'], ['Écoute', sc.listening, '#8EC29A'], ['Vocab & argot', sc.vocab, '#E8B04B'], ['Expression', sc.production, '#E88B97']];
  return `<div class="bars">${rows.map(([l, v, c]) => `<div class="bar-row"><span>${l}</span><div class="bar"><i style="width:${v ?? 0}%;background:${c}"></i></div><b>${v ?? '—'}</b></div>`).join('')}</div>`;
}

function viewBilanResult(idx) {
  const b = S().bilans[+idx];
  if (!b) return viewMe();
  render(`
    ${topBar('Ton bilan', '#/me')}
    <div class="card tint-ciel"><div class="tiny">${new Date(b.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</div>
      <div class="row between" style="margin-top:4px"><h1>${esc(b.cefr)}</h1></div><p style="margin:8px 0 14px">${esc(b.summary)}</p>${bars(b.scores)}</div>
    ${(() => { const prev = S().bilans.slice(+idx + 1).find(x => /[ABC][12]/.test(x.cefr || '')); return prev && gloss.levelNum(b.cefr) > gloss.levelNum(prev.cefr) ? `<div class="card tint-sauge"><b>🎉 Nouveau niveau !</b><p class="small" style="margin:4px 0 0" data-nogloss>${esc(prev.cefr)} → ${esc(b.cefr)}. Algunos subtítulos en español acaban de desaparecer: ya no los necesitas.</p></div>` : ''; })()}
    ${b.top?.length ? `<div class="card"><b>Tes 3 points à travailler</b>${b.top.map(t => `<div class="fix"><b>${esc(t.issue)}</b><div class="small"><span class="o">${esc(t.example)}</span> → <span class="f">${esc(t.fix)}</span></div></div>`).join('')}</div>` : ''}
    ${b.focus?.length ? `<div class="card tint-sauge"><b>Cette semaine</b><ul style="padding-left:18px;margin:8px 0 0">${b.focus.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
    ${b.pending ? (bilanGrading === b.date
      ? `<div class="card tint-beurre" data-since="${bilanGradingSince}"><div class="row" style="gap:10px"><span class="spinner" style="width:18px;height:18px"></span><b>Pote corrige ta partie écrite…</b></div><div class="small muted elapsed" style="margin-top:4px" data-nogloss>0 s</div><p class="small" style="margin:6px 0 0" data-nogloss>Suele tardar 1 o 2 minutos. Tus respuestas ya están guardadas: puedes salir de esta página, se termina sola.</p></div>`
      : `<div class="card tint-beurre"><b>⏳ Partie écrite en attente</b><p class="small" style="margin:4px 0 10px">${ai.online() ? 'Elle sera corrigée automatiquement.' : 'Elle sera corrigée automatiquement dès que t\'auras du réseau.'}${b.gradeErr ? `<br><span class="muted">Dernier essai : ${esc(b.gradeErr)}</span>` : ''}</p><button class="btn small" id="gradenow" ${ai.online() ? '' : 'disabled'}>Corriger maintenant</button></div>`) : ''}
    ${b.items?.length ? `<div class="card"><b>Tes réponses</b>${b.items.map(x => `<div class="fix"><div class="small muted">${esc(x.prompt)}</div><div>${x.ok ? '✓' : '✗'} ${esc(x.answer || '—')}</div><div class="f small">${esc(x.better)}</div></div>`).join('')}</div>` : ''}
  `, 'me');
  const gn = $('#gradenow'); if (gn) gn.onclick = async () => { busy(gn); await processQueue(true); viewBilanResult(idx); };
}

// ================= ME
const LADDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
const weekStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
function weekly(points, n = 8) {
  // points: [[timestamp, value]] → last n weeks (Mon–Sun), oldest first
  const now = weekStart(Date.now()), W = 7 * 864e5;
  const out = Array.from({ length: n }, (_, i) => ({ start: now - (n - 1 - i) * W, v: 0 }));
  for (const [t, v] of points) { const k = Math.round((weekStart(t) - out[0].start) / W); if (k >= 0 && k < n) out[k].v += v; }
  return out;
}
function barChart(id, data, unit, fmt = v => Math.round(v)) {
  const max = Math.max(1, ...data.map(d => d.v));
  const lbl = d => `semaine du ${new Date(d.start).getDate()} ${MOIS[new Date(d.start).getMonth()]}`;
  return `<div class="bars-v" id="${id}" role="img" aria-label="${data.map(d => `${lbl(d)}: ${fmt(d.v)} ${unit}`).join(', ')}">
    ${data.map((d, i) => `<button class="bv" data-tip="${esc(lbl(d))} · ${fmt(d.v)} ${unit}" aria-label="${esc(lbl(d))}: ${fmt(d.v)} ${unit}"><i style="height:${d.v ? Math.max(4, d.v / max * 100) : 0}%"></i>${i === data.length - 1 ? `<span class="lab">${fmt(d.v)}</span>` : ''}</button>`).join('')}
  </div><div class="tiny chart-cap" id="${id}-cap">cette semaine · ${fmt(data[data.length - 1].v)} ${unit}</div>`;
}
function answersCard() {
  const a = st.answerStats(8);
  if (!a.total) return `<div class="card"><b>Tes réponses</b><p class="small muted" style="margin:6px 0 0">Chaque réponse que tu donnes est notée ici, semaine après semaine. Fais une session pour commencer.</p></div>`;
  const rows = Object.entries(a.thisWeek).sort((x, y) => y[1].n - x[1].n).map(([k, v]) => {
    const p = Math.round(v.ok / v.n * 100), lw = a.lastWeek[k], lp = lw ? Math.round(lw.ok / lw.n * 100) : null;
    return `<div class="arow"><div>${esc(MODE_FR[k] || k)}<small>${v.n} réponse${v.n > 1 ? 's' : ''}${lp == null ? '' : ` · ${p - lp >= 0 ? '+' : ''}${p - lp} pts vs sem. dernière`}</small></div><div class="bar"><i style="width:${p}%;background:${p >= 75 ? '#8EC29A' : p >= 50 ? '#E8B04B' : '#E88B97'}"></i></div><b>${p}%</b></div>`;
  }).join('');
  const max = Math.max(...a.weeks.map(w => w.n), 1);
  return `<div class="card" id="answers"><div class="row between"><b>Tes réponses</b><span class="small muted">${a.total} au total</span></div>
    <p class="small muted" style="margin:4px 0 10px">Bonnes réponses par semaine (hauteur = combien tu as répondu).</p>
    <div class="weekbars">${a.weeks.map(w => `<div class="wb"><div class="col" style="height:${Math.max(6, Math.round(w.n / max * 70))}px;background:${w.pct == null ? 'var(--line)' : w.pct >= 75 ? '#8EC29A' : w.pct >= 50 ? '#E8B04B' : '#E88B97'}"></div><b>${w.pct == null ? '–' : w.pct + '%'}</b><span>${new Date(w.from).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span></div>`).join('')}</div>
    ${rows ? `<div class="small muted" style="margin:14px 0 6px">Cette semaine, par exercice :</div><div>${rows}</div>` : '<p class="small muted">Rien encore cette semaine.</p>'}</div>`;
}
function progressCard(s) {
  const mins = weekly(Object.entries(s.mins || {}).map(([d, v]) => [new Date(d + 'T12:00').getTime(), v]));
  const words = weekly(Object.values(s.cards).filter(c => c.kind !== 'fix').map(c => [c.added || Date.now(), 1]));
  const D = 864e5, now = Date.now();
  const tagCount = (from, to) => { const m = {}; s.mistakes.filter(x => x.date >= from && x.date < to).forEach(x => { m[x.tag] = (m[x.tag] || 0) + 1; }); return m; };
  const recent = tagCount(now - 14 * D, now + 1), before = tagCount(now - 28 * D, now - 14 * D);
  const tags = [...new Set([...Object.keys(recent), ...Object.keys(before)])].map(t => [t, before[t] || 0, recent[t] || 0]).sort((a, b) => (b[1] + b[2]) - (a[1] + a[2])).slice(0, 5);
  return `<div class="card"><b>Tes progrès</b>
    <div class="chart-title">Minutes par semaine</div>${barChart('chm', mins, 'min')}
    <div class="chart-title">Mots ajoutés au deck</div>${barChart('chw', words, 'mots')}
    ${tags.length ? `<div class="chart-title">Erreurs : 2 dernières semaines vs 2 d'avant</div>
      <table class="trend"><tr><th></th><th>avant</th><th>récent</th><th></th></tr>${tags.map(([t, a, b]) => `<tr><td>${esc(t)}</td><td>${a}</td><td><b>${b}</b></td><td>${b < a ? '↓ mieux' : b > a ? '↑' : '='}</td></tr>`).join('')}</table>` : ''}
  </div>
  ${costCard(s)}`;
}
// API spend, estimated from the tokens each call reports. Shown on Moi and in Réglages.
const FEAT_FR = { histoire: '📰 Histoire du jour', discuter: '💬 Discuter', brouillon: '✍️ Brouillon', exercices: '🎯 Exercices', questions: '❓ Questions', bilan: '🧭 Bilan', kits: '🧳 Kits', lectures: '📖 Lectures', autre: 'Autre' };
const usd = v => v < 0.01 && v > 0 ? '< 0,01 $' : v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $';
function costCard(s) {
  const now = new Date(), m = st.today().slice(0, 7), pm = st.today(new Date(now.getFullYear(), now.getMonth() - 1, 15)).slice(0, 7);
  const u = (s.usage || {})[m] || { cost: 0, calls: 0 }, up = (s.usage || {})[pm];
  const day = s.usageDay || {}, td = day[st.today()] || 0;
  const wk = [...Array(7)].reduce((a, _, i) => a + (day[st.today(new Date(Date.now() - i * 864e5))] || 0), 0);
  const days = now.getDate(), proj = u.cost / days * new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const feats = Object.entries(u.feat || {}).sort((a, b) => b[1].cost - a[1].cost);
  const chat = (u.feat || {}).discuter;
  const tracked = Object.values(u.feat || {}).reduce((a, f) => a + f.cost, 0), older = u.cost - tracked;
  return `<div class="card"><div class="row between"><b>Coût API</b><span class="small muted">estimation</span></div>
    <div class="grid2" style="margin-top:10px">
      <div class="card flat tint-ciel" style="margin:0"><div class="tiny">Ce mois-ci</div><div class="big-fr">${usd(u.cost)}</div><div class="small muted">${u.calls} appels${days >= 3 && u.cost ? ` · ~${usd(proj)} fin du mois` : ''}</div></div>
      <div class="card flat" style="margin:0"><div class="tiny">Mois dernier</div><div class="big-fr">${up ? usd(up.cost) : '—'}</div><div class="small muted">${up ? up.calls + ' appels' : ''}</div></div>
      <div class="card flat" style="margin:0"><div class="tiny">Aujourd'hui</div><div class="big-fr" style="font-size:20px">${usd(td)}</div></div>
      <div class="card flat" style="margin:0"><div class="tiny">7 derniers jours</div><div class="big-fr" style="font-size:20px">${usd(wk)}</div></div>
    </div>
    ${feats.length ? `<div class="chart-title">Ce mois-ci, par activité</div>
      <table class="trend cost">${feats.map(([k, f]) => `<tr><td>${FEAT_FR[k] || esc(k)}</td><td>${f.calls}×</td><td><b>${usd(f.cost)}</b></td><td class="muted">${usd(f.cost / f.calls)}/appel</td></tr>`).join('')}
      ${older > 0.005 ? `<tr><td class="muted">Avant le suivi détaillé</td><td></td><td>${usd(older)}</td><td></td></tr>` : ''}</table>` : ''}
    <p class="small muted" style="margin:10px 0 0" data-nogloss>${chat ? `Un mensaje de chat cuesta unos ${usd(chat.cost / chat.calls).replace(' $', '')} $ (${Math.round(1 / (chat.cost / chat.calls))} mensajes por dólar). ` : ''}Estimado con los tokens que reporta cada llamada, a precio de lista. Las respuestas del chat y las revisiones rápidas usan el modelo Sonnet, más barato; la corrección del diario, los check-ins y los kits usan Opus. Tocar para oír y todas las voces son gratis (en el teléfono). Tu factura exacta está en platform.claude.com → Usage.</p>
  </div>`;
}
function bindCharts() {
  $$('.bars-v .bv').forEach(b => b.onclick = () => {
    const box = b.parentElement; $$('.bv', box).forEach(x => x.classList.toggle('on', x === b));
    $('#' + box.id + '-cap').textContent = b.dataset.tip;
  });
}
function levelCard(s) {
  const cur = st.currentCefr(), n = gloss.levelNum(cur), mode = s.settings.gloss || 'auto';
  const r = gloss.remaining(n), nxt = gloss.remaining(n + 1);
  return `<div class="card">
    <div class="row between"><b>Ton niveau</b><span class="small muted">${cur ? esc(cur) : 'Pas encore mesuré'}</span></div>
    <div class="ladder">${LADDER.map((l, i) => `<div class="${i + 1 < n ? 'past' : i + 1 === n && cur ? 'now' : ''}"><span>${l}</span></div>`).join('')}</div>
    <p class="small muted" style="margin:10px 0 0" data-nogloss>Tu nivel viene de <b>Le Bilan</b>, el check-in semanal (~8 min).
      ${mode === 'auto' ? `Subtítulos en español visibles: <b>${r.now}</b>${n < 4 ? `; en ${LADDER[n]} bajan a ${nxt.now}` : ''}.` : mode === 'always' ? 'Subtítulos en español: siempre.' : 'Subtítulos en español: apagados.'}</p>
  </div>`;
}
function viewMe() {
  const s = S();
  const b = s.bilans[0];
  const tags = st.topTags(6);
  const max = tags[0]?.[1] || 1;
  const total = Object.values(s.days).reduce((a, n) => a + n, 0);
  render(`
    <div class="row between"><div class="tricolore"></div><a href="#/settings" class="icon-btn" aria-label="Réglages" style="margin-top:-14px">${I.gear}</a></div>
    <h1>Moi</h1>
    ${levelCard(s)}
    <div class="grid2" style="margin:0 0 14px">
      <div class="card flat tint-peche" style="margin:0"><div class="tiny">Cartes</div><div class="big-fr">${Object.keys(s.cards).length}</div></div>
      <div class="card flat tint-sauge" style="margin:0"><div class="tiny">Activités</div><div class="big-fr">${total}</div></div>
    </div>
    <div class="card">
      <div class="row between"><b>Le Bilan</b>${st.bilanDue() ? '<span class="chip framboise">dispo</span>' : `<span class="small muted">prochain dans ${Math.max(1, 7 - Math.floor((Date.now() - b.date) / 86400000))} j</span>`}</div>
      ${b ? `<div style="margin-top:12px">${bars(b.scores)}</div>` : '<p class="small muted">Fais ton premier bilan pour savoir où t\'en es.</p>'}
      ${s.bilans.length > 1 ? `<div class="small muted" style="margin-top:10px">Historique : ${s.bilans.slice(0, 8).map((x, i) => `<a href="#/bilan/${i}">${esc(x.cefr)}</a>`).reverse().join(' → ')}</div>` : ''}
      <div class="row" style="margin-top:14px;gap:8px"><a class="btn small" href="#/bilan">${st.bilanDue() ? 'Commencer' : 'Refaire'} le bilan</a>${b ? `<a class="btn small soft" href="#/bilan/0">Détails</a>` : ''}</div>
    </div>
    <div class="card">
      <b>Tes erreurs fréquentes</b>
      ${tags.length ? `<div class="bars" style="margin-top:12px">${tags.map(([t, n]) => `<div class="bar-row"><span>${esc(t)}</span><div class="bar"><i style="width:${n / max * 100}%;background:#E88B97"></i></div><b>${n}</b></div>`).join('')}</div>
      <details style="margin-top:12px"><summary class="small" style="color:var(--bleu)">Voir les dernières ▾</summary>${st.openMistakes().slice(0, 15).map(m => `<div class="fix small"><span class="o">${esc(m.original)}</span> → <span class="f">${esc(m.fixed)}</span><div class="muted">${esc(m.why)}</div></div>`).join('')}</details>`
      : '<p class="small muted">Rien encore. Écris un brouillon et Pote commencera à repérer tes habitudes.</p>'}
    </div>
    ${progressCard(s)}
    ${answersCard()}
    <div class="card"><div class="row between"><b>Mon deck</b><a href="#/pack/deck" class="small">Voir</a></div>
      ${(d => `<div class="grid2" style="margin-top:12px;gap:8px;grid-template-columns:repeat(3,1fr)">
        <div class="card flat tint-ciel" style="margin:0;padding:10px"><div class="tiny">À reconnaître</div><div class="big-fr">${d.recog}</div></div>
        <div class="card flat" style="margin:0;padding:10px;background:var(--peche)"><div class="tiny">À dire</div><div class="big-fr">${d.prod}</div></div>
        <div class="card flat tint-rose" style="margin:0;padding:10px"><div class="tiny">Erreurs</div><div class="big-fr">${d.fix}</div></div></div>
      <p class="small muted" style="margin:10px 0 0">${d.due} à revoir · ${d.solid} solides (3 sem.+) · ${s.journal.length} brouillons · ${s.convos.length} conversations</p>`)(st.deckStats())}</div>
  `, 'me');
  bindCharts();
}

// ================= SETTINGS
function notifStats() {
  const n = S().notif; if (!n || !Object.keys(n.recv).length) return '';
  const hs = Object.keys(n.recv).sort((a, b) => a - b);
  return `<div class="small muted" style="margin-top:8px" data-nogloss>Tu tasa de respuesta por hora: ${hs.map(h => `${h}h ${n.open[h] || 0}/${n.recv[h]}`).join(' · ')}</div>`;
}
function viewSettings() {
  const s = S().settings;
  const voices = sortedVoices();
  const selVoice = voices.some(v => voiceKey(v) === s.voice) ? s.voice : (v => v ? voiceKey(v) : '')(voices.find(v => v.name === s.voice));
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  render(`
    ${topBar('Réglages', '#/')}
    <div class="card">
      <label class="field"><span>Ton prénom</span><input type="text" id="name" value="${esc(s.name)}" placeholder="Pour que Pote te salue"></label>
      <label class="field"><span>Quelques infos sur toi (pour des exemples perso)</span><textarea id="about" style="min-height:80px" placeholder="ex : j'habite en Californie, j'aime le foot américain et la cuisine…">${esc(s.about)}</textarea></label>
      <label class="field"><span>Argot & gros mots dans les exercices</span>
        <select id="slang"><option value="2" ${s.slangLevel == 2 ? 'selected' : ''}>Familier seulement</option><option value="3" ${s.slangLevel == 3 ? 'selected' : ''}>+ argot</option><option value="4" ${s.slangLevel == 4 ? 'selected' : ''}>+ gros mots</option><option value="5" ${s.slangLevel == 5 ? 'selected' : ''}>Tout (même les insultes)</option></select></label>
      <label class="field"><span>Sous-titres espagnols</span>
        <select id="glossm"><option value="auto" ${(s.gloss || 'auto') === 'auto' ? 'selected' : ''}>Selon mon niveau · según mi nivel</option><option value="always" ${s.gloss === 'always' ? 'selected' : ''}>Toujours · siempre</option><option value="never" ${s.gloss === 'never' ? 'selected' : ''}>Jamais · nunca</option></select></label>
    </div>
    <div class="card">
      <b>Clé API Claude</b>
      <p class="small muted" style="margin:4px 0 10px">Pour le journal, les corrections, les conversations et le bilan. Elle reste sur ce téléphone. Crée-la sur platform.claude.com → API Keys (pense à mettre une limite de dépense).</p>
      <input type="password" id="key" value="${esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off">
      <div class="row" style="margin-top:10px;gap:8px"><button class="btn small" id="test">Tester</button><span id="testres" class="small"></span></div>
      <label class="field" style="margin:14px 0 0"><span>Ta clé expire le… (je te préviens 5 jours avant)</span><input type="date" id="kexp" value="${esc(s.keyExpires)}"></label>
    </div>
    ${costCard(S())}
    <div class="card">
      <b>Voix</b>
      <label class="field" style="margin-top:10px"><span>Voix française</span><select id="voice"><option value="">Automatique (la meilleure)</option>${voices.map(v => `<option value="${esc(voiceKey(v))}" ${voiceKey(v) === selVoice ? 'selected' : ''}>${esc(voiceLabel(v))}</option>`).join('')}</select></label>
      ${voices.length && !voices.some(v => voiceQuality(v) >= 2) ? `<p class="small muted" style="margin:6px 0 0" data-nogloss>Todavía no hay voz mejorada en este teléfono. Para una voz mucho más humana: Ajustes del iPhone → Accesibilidad → Contenido leído → Voces → Francés → toca Thomas o Audrey y descarga la versión <b>Mejorada</b> o <b>Premium</b>, luego elígela aquí.</p>` : ''}
      <label class="field"><span>Vitesse : <b id="ratev">${s.rate}</b></span><input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label>
      <label class="field row between" style="margin-top:10px;align-items:center"><span>Lecture automatique</span><input type="checkbox" id="autoplay" ${s.autoplay === false ? '' : 'checked'} style="width:auto"></label>
      <label class="field row between" style="margin-top:10px;align-items:center"><span>🔇 Mode silencieux <span class="small muted" data-nogloss>(nada de audio; también con el botón 🔊 de arriba)</span></span><input type="checkbox" id="quiet" ${s.quiet ? 'checked' : ''} style="width:auto"></label>
      <p class="small muted" style="margin:-4px 0 10px" data-nogloss>Lee en voz alta las tarjetas nuevas y las respuestas, solo mientras la app está abierta en pantalla. Apagado = audio solo cuando tocas ▶.</p>
      <button class="btn small soft" data-say="Salut ! Ça va ? On se capte ce soir pour boire un verre ?">▶ Tester la voix</button>
      <p class="small muted" style="margin:10px 0 0">Astuce iPhone : Réglages → Accessibilité → Contenu énoncé → Voix → Français. Télécharge une voix « Améliorée » (Thomas ou Audrey), c'est beaucoup plus naturel.</p>
    </div>
    <div class="card">
      <b>Rappels (notifications)</b>
      <p class="small muted" style="margin:4px 0 10px">${standalone ? 'Active les notifs, puis copie le code dans GitHub (voir SETUP.md).' : 'Ajoute d\'abord l\'app à ton écran d\'accueil (Partager → Sur l\'écran d\'accueil), puis reviens ici depuis l\'app.'}</p>
      <button class="btn small" id="notif" ${standalone && 'PushManager' in window ? '' : 'disabled'}>Activer les rappels</button>
      <div id="subout"></div>
      <div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px">
        <b>Rappels intelligents</b>
        <p class="small muted" style="margin:4px 0 8px" data-nogloss>Permite que los recordatorios se salten los días que ya practicaste y aprendan a qué horas sí respondes. Necesita un token de GitHub que solo pueda tocar gists (instrucciones en SETUP.md). La app guarda un gist secreto pequeñito con días de práctica y estadísticas por hora, nada de lo que escribiste.</p>
        <input type="password" id="ghtok" value="${esc(s.ghToken || '')}" placeholder="github_pat_…" autocomplete="off">
        <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn small soft" id="ghsync">Synchroniser</button>
          <label class="small row" style="gap:6px;align-items:center"><input type="checkbox" id="npause" ${s.notifPaused ? 'checked' : ''} style="width:auto"> Pause (vacances)</label>
          <label class="small row" style="gap:6px;align-items:center"><input type="checkbox" id="wnotif" ${s.wordNotif === false ? '' : 'checked'} style="width:auto"> Mot de l'heure (7h–22h)</label></div>
        <div id="ghout" class="small" style="margin-top:8px">${S().gistId ? `Gist : <code>${esc(S().gistId)}</code>${S().lastSync ? ` · synchro ${new Date(S().lastSync).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : ''}` : ''}</div>
        ${notifStats()}
      </div>
    </div>
    <div class="card">
      <b>Mes données</b>
      <p class="small muted" style="margin:4px 0 10px">Tout est stocké sur ce téléphone. Exporte de temps en temps pour une sauvegarde.</p>
      <div class="card flat ${S().lastGistBackup ? 'tint-sauge' : ''}" style="margin:0 0 12px;padding:12px">
        <b class="small">☁️ Sauvegarde auto sur GitHub</b>
        <p class="small muted" style="margin:4px 0 8px" data-nogloss>${s.ghToken ? (S().lastGistBackup ? `Activado. Último respaldo ${new Date(S().lastGistBackup).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}. Diario cuando algo cambia, en un gist secreto (nunca incluye las claves). Se puede restaurar en un teléfono nuevo con el mismo token.` : 'Activado. El primer respaldo se hace en la próxima sincronización.') : 'Agrega el token de GitHub en Rappels intelligents (arriba) para activarlo.'}</p>
        ${s.ghToken ? `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small soft" id="gbk">Sauvegarder maintenant</button><button class="btn small soft" id="grs">Restaurer depuis GitHub</button></div><div id="gbout" class="small" style="margin-top:6px"></div>` : ''}
      </div>
      ${S().lastBackup ? `<p class="small muted" style="margin:0 0 8px">Dernier fichier exporté : ${new Date(S().lastBackup).toLocaleDateString('fr-FR')}.</p>` : ''}
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small soft" id="exp">Exporter</button><button class="btn small soft" id="imp">Importer</button><button class="btn small soft" id="reset" style="color:var(--framboise)">Tout effacer</button></div>
    </div>
    <a class="btn block soft" href="#/guide" style="margin-bottom:14px">📘 Le guide de Pote</a>
    <p class="small muted" style="text-align:center">Pote · v${window.POTE_VERSION || ''}</p>
    <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px"><button class="btn small soft" id="upd">Chercher une mise à jour</button></div>
    <p id="updout" class="small muted" style="text-align:center;margin:0 0 14px"></p>
  `, null);
  // Never hangs: every step has a time limit, and it always ends with a message or a reload.
  $('#upd').onclick = async () => {
    const b = $('#upd'), out = $('#updout');
    b.disabled = true; b.innerHTML = '<span class="spinner"></span>'; out.textContent = 'Je vérifie…';
    const live = await liveVersion();
    if (!live) { out.textContent = 'Pas de réponse du serveur. T\'es en ligne ? Réessaie dans un instant.'; b.disabled = false; b.textContent = 'Chercher une mise à jour'; return; }
    if (live === window.POTE_VERSION) { out.textContent = `À jour ✓ (v${live})`; b.disabled = false; b.textContent = 'Chercher une mise à jour'; navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {}); return; }
    out.textContent = `Version ${live} trouvée, je la télécharge…`;
    await installUpdate(n => { out.textContent = `Version ${live} : ${n}`; });
  };
  const set = (k, v) => update(x => { x.settings[k] = v; });
  $('#name').onchange = e => set('name', e.target.value.trim());
  $('#about').onchange = e => set('about', e.target.value.trim());
  $('#slang').onchange = e => { set('slangLevel', +e.target.value); notif.sync().catch(() => {}); };
  $('#glossm').onchange = e => { set('gloss', e.target.value); glossNow(true); };
  $('#key').onchange = e => { set('apiKey', e.target.value.replace(/\s+/g, '')); update(x => { delete x.flags.keyBad; delete x.flags.credits; delete x.flags.keyOk; }); };
  $('#kexp').onchange = e => set('keyExpires', e.target.value);
  $('#autoplay').onchange = e => set('autoplay', e.target.checked);
  $('#ghtok').onchange = e => set('ghToken', e.target.value.trim());
  $('#npause').onchange = e => { set('notifPaused', e.target.checked); notif.sync().catch(() => {}); };
  $('#wnotif').onchange = e => { set('wordNotif', e.target.checked); notif.sync().catch(() => {}); };
  $('#quiet').onchange = e => { set('quiet', e.target.checked); if (e.target.checked) stopSpeaking(); $$('.quiet-btn').forEach(b => { b.classList.toggle('on', e.target.checked); b.textContent = e.target.checked ? '🔇' : '🔊'; }); };
  $('#ghsync').onclick = async () => {
    set('ghToken', $('#ghtok').value.trim());
    const b = $('#ghsync'); b.disabled = true; b.innerHTML = '<span class="spinner"></span>';
    try { const id = await notif.sync(); $('#ghout').innerHTML = id ? `✓ Synchro OK. Gist : <code>${esc(id)}</code><br><span class="muted" data-nogloss>Paso único: agrega este ID como la variable del repo POTE_GIST (SETUP.md), o mándaselo a Claude.</span>` : 'Ajoute un jeton d\'abord.'; }
    catch (e) { $('#ghout').innerHTML = `<span style="color:var(--framboise)">${esc(e.message)}</span>`; }
    b.disabled = false; b.textContent = 'Synchroniser';
  };
  $('#voice').onchange = e => { stopSpeaking(); set('voice', e.target.value); }; // never auto-plays: use ▶ Tester la voix
  $('#rate').oninput = e => { set('rate', +e.target.value); $('#ratev').textContent = e.target.value; };
  $('#test').onclick = async () => {
    set('apiKey', $('#key').value.replace(/\s+/g, ''));
    $('#testres').innerHTML = '<span class="spinner" style="display:inline-block;vertical-align:middle"></span>';
    try { const r = await ai.testKey(); $('#testres').innerHTML = `<span class="check">✓</span> ${esc(r)}`; }
    catch (e) { $('#testres').innerHTML = `<span style="color:var(--framboise)">${esc(e.message === 'NO_KEY' ? 'Colle ta clé d\'abord.' : e.message)}</span>`; }
  };
  $('#notif').onclick = async () => {
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error('Permission refusée');
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(VAPID_PUBLIC) });
      const json = JSON.stringify(sub);
      $('#subout').innerHTML = `<p class="small" style="margin:12px 0 6px">✓ Activé. Copie ce code dans le secret GitHub <b>PUSH_SUBSCRIPTION</b> :</p><pre class="code">${esc(json)}</pre><button class="btn small soft" id="copy">Copier</button>`;
      $('#copy').onclick = async () => { await navigator.clipboard.writeText(json); toast('Copié !'); };
    } catch (e) { $('#subout').innerHTML = `<p class="small" style="color:var(--framboise)">${esc(e.message)}</p>`; }
  };
  $('#exp').onclick = () => doBackup();
  if ($('#gbk')) $('#gbk').onclick = async () => {
    const b = $('#gbk'); b.disabled = true; b.innerHTML = '<span class="spinner"></span>';
    try { await notif.backupToGist({ force: true }); toast('Sauvegardé sur GitHub ✓'); viewSettings(); }
    catch (e) { $('#gbout').innerHTML = `<span style="color:var(--framboise)">${esc(e.message)}</span>`; b.disabled = false; b.textContent = 'Sauvegarder maintenant'; }
  };
  if ($('#grs')) $('#grs').onclick = async () => {
    try {
      const { txt, date } = await notif.fetchBackup();
      if (!confirm(`Remplacer ta progression sur ce téléphone par la sauvegarde du ${new Date(date).toLocaleString('fr-FR')} ?`)) return;
      restore(txt);
    } catch (e) { $('#gbout').innerHTML = `<span style="color:var(--framboise)">${esc(e.message)}</span>`; }
  };
  const restore = t => { try { const key = S().settings.apiKey, gtok = S().settings.ghToken; st.importJSON(t); update(x => { if (!x.settings.apiKey) x.settings.apiKey = key; if (!x.settings.ghToken) x.settings.ghToken = gtok; }); toast('Importé'); viewSettings(); } catch { toast('Fichier invalide'); } };
  $('#imp').onclick = () => { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json,text/plain'; f.onchange = async () => { if (f.files[0]) restore(await f.files[0].text()); }; f.click(); };
  $('#reset').onclick = () => { if (confirm('Effacer toute ta progression ? Impossible à annuler.')) { st.resetAll(); toast('Effacé'); location.hash = '#/'; } };
}
function b64ToU8(b64) {
  const pad = '='.repeat((4 - b64.length % 4) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
}

// ================= GUIDE
function viewGuide() {
  update(s => { s.flags = { ...(s.flags || {}), guideSeen: Date.now() }; });
  render(`${topBar('Le guide', '#/')}<div class="guide">${GUIDE}</div>
    <div class="grid2" style="margin-bottom:10px"><a class="btn" href="#/session/2">2 min, go</a><a class="btn soft" href="#/journal">Écrire un brouillon</a></div>`, null);
}

// ================= STATUS, OFFLINE QUEUE
function statusBanners() {
  const s = S(), f = s.flags || {}, out = [];
  const card = (tint, html) => `<div class="card ${tint} flat" style="margin:14px 0 0">${html}</div>`;
  if (!ai.online()) out.push(card('tint-ciel', `<b>✈️ Mode hors ligne</b><p class="small" style="margin:4px 0 0">Sessions, cartes, les bases, verbes, dialogues, lectures, argot, grammaire et le bilan marchent. Tout est enregistré sur le téléphone à chaque réponse. Tes brouillons et la partie écrite du bilan sont corrigés à l'atterrissage.</p>`));
  const esLeft = Object.values(s.cards).filter(st.needsSpanish).length;
  if (esLeft) out.push(card('tint-beurre', `<b>🇪🇸 Ton deck passe à l'espagnol</b><p class="small" style="margin:4px 0 0" data-nogloss>${esLeft} tarjeta${esLeft > 1 ? 's' : ''} por traducir${ai.hasKey() && ai.online() ? ' · Pote está en eso (deja la app abierta un minuto).' : ' · se hace sola en cuanto tengas conexión.'}${S().flags?.esErr ? ` Último error: ${esc(S().flags.esErr)}` : ''}</p>`));
  if (s.settings.apiKey) {
    const d = st.daysUntil(s.settings.keyExpires);
    if (f.keyBad) out.push(card('tint-rose', `<b>🔑 Ta clé API ne marche plus</b><p class="small" style="margin:4px 0 10px">Elle a sûrement expiré. Crée une nouvelle clé sur platform.claude.com et colle-la dans Réglages.</p><a class="btn small" href="#/settings">Réglages</a>`));
    else if (d !== null && d < 0) out.push(card('tint-rose', `<b>🔑 Ta clé API a expiré</b><p class="small" style="margin:4px 0 10px">Crée une nouvelle clé sur platform.claude.com, colle-la dans Réglages et mets à jour la date.</p><a class="btn small" href="#/settings">Réglages</a>`));
    else if (d !== null && d <= 5) out.push(card('tint-beurre', `<b>🔑 Ta clé API expire ${d === 0 ? 'aujourd\'hui' : d === 1 ? 'demain' : `dans ${d} jours`}</b><p class="small" style="margin:4px 0 10px">Pense à en créer une nouvelle sur platform.claude.com.</p><a class="btn small soft" href="#/settings">Réglages</a>`));
    else if (!s.settings.keyExpires) out.push(card('', `<div class="row between"><span class="small">🔑 Quand expire ta clé API ? Je te préviendrai.</span><a class="btn small soft" href="#/settings">Ajouter</a></div>`));
    if (f.credits) out.push(card('tint-rose', `<b>💳 Plus de crédits API</b><p class="small" style="margin:4px 0 0">Recharge sur platform.claude.com → Billing (ou monte ta limite de dépense). Tout ce qui n'utilise pas Claude marche encore.</p>`));
  }
  const hasData = Object.keys(s.cards).length >= 5 || s.journal.length > 0;
  const gistOk = s.lastGistBackup && Date.now() - s.lastGistBackup < 8 * 864e5;
  if (hasData && !gistOk && (!s.lastBackup || Date.now() - s.lastBackup > 7 * 864e5)) out.push(card('tint-sauge', `<div class="row between"><span class="small"><b>💾 Sauvegarde de la semaine</b><br><span class="muted" data-nogloss>Un toque → "Guardar en Archivos" (iCloud). Perder el teléfono ≠ perder tu progreso.</span></span><button class="btn small" data-backup>Sauvegarder</button></div>`));
  const pend = s.journal.filter(j => !j.result).length + s.bilans.filter(b => b.pending).length;
  if (pend) out.push(card('', `<span class="small">⏳ ${pend} correction${pend > 1 ? 's' : ''} en attente${ai.online() ? '…' : ' de réseau'}</span>`));
  return out.join('');
}

// Weekly accuracy from the answer log, for the quiz grader and the Moi page.
const MODE_FR = { 'card:cloze': 'phrases à compléter', 'card:convo': 'conversations', 'card:translate': 'traduire (écrit)', 'card:meaning': 'sens (choix)', lesson: 'leçons perso', bases: 'les bases', oral: 'à voix haute', petits: 'petits mots', reel: 'vrai français', verb: 'verbes', say: 'comment on dit', listen: 'écoute', grammar: 'grammaire', speak: 'répète', new: 'nouveaux mots', bilan: 'quiz' };
function answerSummary() {
  const a = st.answerStats(6);
  const wk = a.weeks.filter(w => w.n).map(w => `${new Date(w.from).toISOString().slice(5, 10)}: ${w.pct}% of ${w.n}`).join(', ');
  const tw = Object.entries(a.thisWeek).map(([k, v]) => `${k} ${Math.round(v.ok / v.n * 100)}% (${v.n})`).join(', ');
  return a.total ? `Weekly accuracy on practice answers: ${wk}. This week by exercise: ${tw || 'none'}.` : 'No practice answers logged yet.';
}
async function gradeBilanPayload(P) {
  const r = await ai.gradeBilan({
    listening: { correct: P.listen.filter(x => x.ok).length, total: P.listen.length, detail: P.listen.map(x => `lvl${x.lvl}:${x.ok ? '✓' : '✗'}`).join(' ') },
    vocab: { correct: P.vocab.filter(x => x.ok).length, total: P.vocab.length, detail: P.vocab.map(x => `${REGISTERS[x.reg].label}:${x.ok ? '✓' : '✗'}`).join(' ') },
    reading: P.read, production: P.production, free: P.free,
    mine: (P.mine || []).map(x => `"${x.en}" → "${x.a || '(blank)'}" (target ${x.fr}) ${x.ok ? '✓' : '✗'}`),
    history: answerSummary(),
  });
  st.logMistakes(r.items.filter(x => !x.ok && x.answer).map(x => ({ original: x.answer, fixed: x.better, why: '', tag: 'autre' })), 'bilan');
  return r;
}

// Grades journal entries and check-ins that were saved while offline.
let queueBusy = false, bilanGrading = 0, bilanGradingSince = 0;
const refreshBilanPage = () => { const m = location.hash.match(/^#\/bilan\/(\d+)$/); if (m) viewBilanResult(m[1]); };
async function processQueue(loud = false) {
  if (queueBusy || !ai.online() || !ai.hasKey()) return;
  queueBusy = true;
  let done = 0;
  try {
    for (const j of S().journal.filter(x => !x.result)) {
      try {
        const result = await ai.gradeJournal(j.text, j.mode || 'fix');
        update(s => { const k = s.journal.find(x => x.id === j.id); if (k) { k.result = result; delete k.pending; } });
        st.logMistakes(result.corrections, 'journal', j.text); done++;
      } catch (e) { if (loud) toast(e.message); break; }
    }
    // A check-in that keeps failing for a reason other than the network stops retrying by itself after 3 tries
    // (the result page still has a button).
    for (const b of S().bilans.filter(x => x.pending && (loud || (x.tries || 0) < 3))) {
      bilanGrading = b.date; bilanGradingSince = Date.now(); refreshBilanPage();
      try {
        const r = await gradeBilanPayload(b.pending);
        update(s => { const k = s.bilans.find(x => x.date === b.date); if (k) { Object.assign(k, r); delete k.pending; delete k.gradeErr; delete k.tries; } });
        done++;
      } catch (e) {
        update(s => { const k = s.bilans.find(x => x.date === b.date); if (k) { k.gradeErr = e.message; if (e.code !== 'OFFLINE') k.tries = (k.tries || 0) + 1; } });
        if (loud) toast(e.message); break;
      } finally { bilanGrading = 0; refreshBilanPage(); }
    }
  } finally { queueBusy = false; }
  if (done) { toast(`✓ ${done} correction${done > 1 ? 's' : ''} prête${done > 1 ? 's' : ''}`); if (/^(#\/?|#\/journal)?$/.test(location.hash)) route(); }
}

// ================= ROUTER
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, anchor] = h.split('#');
  const [a, b] = path.split('/');
  switch (a) {
    case '': case undefined: return viewHome();
    case 'session': return viewSession(+b || 5);
    case 'bases': return viewSession(3, 'bases');
    case 'drill': return viewSession(2, b);
    case 'journal': return b === 'envoyer' ? viewJournal(true) : b ? viewJournalEntry(b) : viewJournal();
    case 'lessons': return viewLessons(anchor);
    case 'read': return viewRead(b);
    case 'histoire': return daily.view(b, { render, topBar, toast, I, errorCard, loading });
    case 'pack': return viewPack(b);
    case 'menage': return viewMenage();
    case 'grammar': return viewGrammar(b);
    case 'convo': return viewConvo(b);
    case 'verbs': return viewVerbs(b);
    case 'petits': return viewPetits();
    case 'reel': return viewReel();
    case 'dial': return viewDialogue(b);
    case 'kit': return viewKit(b);
    case 'ecoute': return viewEcoute();
    case 'bilan': return b !== undefined ? viewBilanResult(b) : viewBilan();
    case 'me': return viewMe();
    case 'settings': return viewSettings();
    case 'guide': return viewGuide();
    default: return viewHome();
  }
}
st.migrateCards(byId); st.backfillContext(); st.refreshFromContent(byId); st.rescanEnglish();
// v2.3: the futur simple is new; if tenses were picked by hand before, it joins them once (it can be turned off).
if (!S().flags?.fsAdded) update(s => { if (s.verbTenses && !s.verbTenses.includes('fs')) s.verbTenses = [...s.verbTenses, 'fs']; s.flags = { ...(s.flags || {}), fsAdded: 1 }; });
// v2.4: same for the imparfait and the conditionnel.
if (!S().flags?.impAdded) update(s => { if (s.verbTenses) s.verbTenses = [...new Set([...s.verbTenses, 'imp', 'cd'])]; s.flags = { ...(s.flags || {}), impAdded: 1 }; });
st.fixVerbCards(id => { const x = verbOfCard(id); if (!x) return null; const y = sentence(x.v, x.i, x.t); return { en: spanish(x.v, x.i, x.t), ex: y.fr, exEn: y.es }; });
// Every card that didn't come from a curated list gets checked once by Pote (in the background,
// in batches): junk is removed, weak cards rewritten, and mistake cards get a fill-the-blank sentence.
const CURATED = new Set(st.CURATED);
const needsReview = c => (c.reviewTries || 0) < 2 && (CURATED.has(c.src) ? !c.drill : !c.reviewed || (c.kind === 'fix' ? !c.lesson : !c.drill));
let reviewing = null;
function reviewDeck(only) {
  if (reviewing) return reviewing;
  if (!ai.hasKey() || !ai.online()) return Promise.resolve();
  const all = Object.values(S().cards);
  // One card when a session is waiting on it (fast); otherwise small batches in the background.
  const todo = only ? [only].filter(needsReview) : all.filter(needsReview).sort((a, b) => a.due - b.due).slice(0, 15);
  if (!todo.length) return Promise.resolve();
  const ids = new Set(todo.map(c => c.id)), others = all.filter(c => !ids.has(c.id));
  reviewing = ai.reviewCards(todo, others).then(items => {
    const log = st.applyReview(todo, items);
    if ((log.removed.length || log.changed.length) && (location.hash || '#/') === '#/') viewHome();
    if (S().flags?.reviewErr) update(s => { delete s.flags.reviewErr; });
    if (Object.values(S().cards).some(needsReview)) setTimeout(() => reviewDeck(), 1500); else setTimeout(() => naturalDeck(), 2000);
  }).catch(e => { update(s => { s.flags = { ...(s.flags || {}), reviewErr: { at: Date.now(), msg: String(e.message || e).slice(0, 200) } }; }); })
    .finally(() => { reviewing = null; });
  return reviewing;
}
// v2.0: move old cards to Spanish (translations + near-miss wrong answers), 25 at a time.
let esBusy = null;
function spanishDeck() {
  if (esBusy) return esBusy;
  if (!ai.hasKey() || !ai.online()) return Promise.resolve();
  const todo = Object.values(S().cards).filter(st.needsSpanish).sort((a, b) => a.due - b.due).slice(0, 25);
  if (!todo.length) return Promise.resolve();
  esBusy = ai.cardsToSpanish(todo).then(items => {
    st.applySpanish(todo, items);
    if (S().flags?.esErr) update(s => { delete s.flags.esErr; });
    if (Object.values(S().cards).some(st.needsSpanish)) setTimeout(() => spanishDeck(), 1000);
    else if ((location.hash || '#/') === '#/') viewHome();
  }).catch(e => { update(s => { s.flags = { ...(s.flags || {}), esErr: String(e.message || e).slice(0, 160) }; }); })
    .finally(() => { esBusy = null; });
  return esBusy;
}
setTimeout(() => spanishDeck(), 2000);
let reviewTimer = 0;
addEventListener('pote-mistakes', () => { clearTimeout(reviewTimer); reviewTimer = setTimeout(() => reviewDeck(), 2500); });
addEventListener('pote-cards', () => { clearTimeout(reviewTimer); reviewTimer = setTimeout(() => reviewDeck(), 2500); });
setTimeout(() => reviewDeck(), 2500);
// Conversation check, once a day at most: new cards, plus the ones not reread for a month (20 a day of those).
// Runs after the other two so it reads finished cards. If it fails, it tries again next time the app opens.
let natBusy = null;
function naturalDeck() {
  if (natBusy || S().flags?.natDay === st.today() || !ai.hasKey() || !ai.online()) return natBusy || Promise.resolve();
  if (reviewing || esBusy) return Promise.resolve(reviewing || esBusy).then(() => new Promise(z => setTimeout(z, 3000))).then(naturalDeck);
  const ready = Object.values(S().cards).filter(c => st.needsNatural(c) && !needsReview(c) && !st.needsSpanish(c)).sort((a, b) => a.due - b.due);
  const fresh = ready.filter(c => !c.natAt), unfinished = Object.values(S().cards).some(c => needsReview(c) || st.needsSpanish(c));
  if (unfinished && !fresh.length) return Promise.resolve(); // called again when those are done
  const todo = (fresh.length ? fresh : ready).slice(0, 20);
  const dayDone = () => unfinished || update(s => { s.flags = { ...(s.flags || {}), natDay: st.today() }; });
  if (!todo.length) { if (Object.keys(S().cards).length) dayDone(); return Promise.resolve(); }
  const sent = todo.map(c => ({ id: c.id, snap: st.natSnap(c) }));
  natBusy = ai.naturalCards(todo).then(items => {
    const n = st.applyNatural(sent, items);
    if (fresh.length > todo.length) setTimeout(() => naturalDeck(), 1500); else dayDone();
    if (n) { refreshHome(); if (Object.values(S().cards).some(needsReview)) setTimeout(() => reviewDeck(), 1000); }
  }).catch(e => console.warn('natural', e)).finally(() => { natBusy = null; });
  return natBusy;
}
setTimeout(() => naturalDeck(), 8000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(() => naturalDeck(), 8000); });
daily.ensure().then(e => { if (e && (location.hash || '#/') === '#/') viewHome(); }).catch(() => {});
st.onTick(() => notif.onPractice());
notif.sync().catch(() => {});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') notif.sync().catch(() => {}); });
window.addEventListener('hashchange', route);
const refreshHome = () => { if (!location.hash || location.hash === '#/') viewHome(); };
window.addEventListener('online', () => { refreshHome(); processQueue(); spanishDeck(); reviewDeck(); });
window.addEventListener('offline', refreshHome);
route();
window.__poteBooted = true; try { sessionStorage.poteBootRetry = 0; } catch {}
setTimeout(() => processQueue(), 1500);

// Updates. iOS keeps a home-screen app paused in memory for days, so it rarely reloads by itself:
// check for a new version each time Pote comes back on screen, and switch to it once it's installed
// (right away on the home screen; elsewhere a bar offers it, so a session in progress isn't lost).
let updatePending = false;
function applyUpdate() { location.reload(); }
function updateBar() {
  if (document.getElementById('updbar')) return;
  const b = document.createElement('button'); b.id = 'updbar'; b.className = 'toast'; b.style.cursor = 'pointer';
  b.textContent = 'Nouvelle version de Pote · Toucher pour recharger';
  b.onclick = applyUpdate; document.body.appendChild(b);
}
const atHome = () => !location.hash.replace(/^#\/?/, '');
const within = (ms, p) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(z => setTimeout(() => z(null), ms))]);
// The version on the server right now (null if it can't be reached in 8 s).
async function liveVersion() {
  // sw.js isn't in the offline cache, so even an older service worker can't answer this from its cache.
  const r = await within(8000, fetch(`sw.js?check=${Date.now()}`, { cache: 'no-store' }).then(r => r.ok ? r.text() : null));
  return r ? (r.match(/VERSION = 'pote-v([^']+)'/) || [])[1] || null : null;
}
// Fetch every app file fresh, drop the old copies, and reload. The service worker itself is kept
// (unregistering it would also cancel the push subscription, i.e. the notifications).
async function installUpdate(progress = () => {}) {
  const go = () => { try { sessionStorage.poteJustUpdated = Date.now(); } catch {} location.replace(`./?u=${Date.now()}#/settings`); };
  const stop = setTimeout(go, 25000);
  try {
    const sw = await within(8000, fetch(`sw.js?check=${Date.now()}`, { cache: 'no-store' }).then(r => r.text()));
    const files = sw ? [...((sw.match(/const CORE = \[([\s\S]*?)\];/) || [])[1] || '').matchAll(/'([^']+)'/g)].map(m => m[1]) : [];
    let n = 0;
    progress('téléchargement…');
    await within(15000, Promise.all(files.map(f => fetch(f, { cache: 'reload' }).then(() => progress(`téléchargement ${++n}/${files.length}`)).catch(() => {}))));
    const keys = await within(3000, caches.keys()) || [];
    await within(3000, Promise.all(keys.filter(k => k !== 'pote-meta').map(k => caches.delete(k))));
    progress('rechargement…');
    await within(4000, navigator.serviceWorker?.getRegistration().then(r => r?.update()));
  } finally { clearTimeout(stop); go(); }
}
async function checkUpdate(force) {
  const reg = await within(8000, navigator.serviceWorker?.getRegistration());
  if (!reg) return false;
  await within(8000, reg.update());
  const w = reg.installing || reg.waiting;
  if (!w) return false;
  if (force && w.state === 'installed') w.postMessage('skip');
  return true;
}
const hardRefresh = () => installUpdate();
window.poteUpdate = { checkUpdate, hardRefresh };
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || updatePending) return;
    // Right after « Chercher une mise à jour » this page already runs the new files: just let the new worker take over.
    if (Date.now() - (+sessionStorage.poteJustUpdated || 0) < 120e3) return;
    updatePending = true;
    if (atHome() || document.hidden) applyUpdate(); else updateBar();
  });
  addEventListener('hashchange', () => { if (updatePending && atHome()) applyUpdate(); });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
    let last = Date.now();
    const check = () => { if (Date.now() - last > 60e3) { last = Date.now(); reg.update().catch(() => {}); } };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    addEventListener('focus', check);
    setInterval(() => { if (!document.hidden) check(); }, 30 * 60e3);
  }).catch(e => console.warn('sw', e));
}
