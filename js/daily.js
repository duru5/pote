// Histoire du jour: a one-minute story a day. Tap a word (or select a phrase) to hear it and add it to your deck.
import * as st from './store.js';
import { S, update, today } from './store.js';
import * as ai from './ai.js';
import { speak } from './speech.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hash = t => 'h' + Math.abs([...String(t).toLowerCase().trim()].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)).toString(36);
export const cardId = w => hash(w.fr || w.text);

let pending = null, phrasePending = null;
export const get = date => (S().dailies || []).find(x => x.date === date);
// Generates today's story once (shared promise), so it's ready offline later.
export function ensure() {
  const d = today();
  if (get(d)) return Promise.resolve(get(d));
  if (!ai.hasKey() || !ai.online()) return Promise.resolve(null);
  if (pending) return pending;
  const s = S();
  const reuse = Object.values(s.cards).filter(c => c.kind === 'vocab' && c.reps < 4).sort(() => Math.random() - 0.5).slice(0, 5).map(c => c.fr);
  const avoid = (s.dailies || []).slice(0, 8).map(x => x.story.title);
  pending = ai.genDaily({ lvl: st.currentCefr(), date: d, reuse, avoid }).then(story => {
    update(x => { x.dailies = [{ date: d, story, done: false }, ...(x.dailies || []).filter(y => y.date !== d)].slice(0, 30); });
    return get(d);
  }).finally(() => { pending = null; });
  return pending;
}

// Wrap each glossed expression (longest first, first occurrence per sentence) in a tappable span.
function markSentence(fr, words) {
  const order = words.map((w, i) => [w, i]).filter(([w]) => w.text && w.text.length > 1).sort((a, b) => b[0].text.length - a[0].text.length);
  let out = esc(fr); const slots = [];
  for (const [w, i] of order) {
    const t = esc(w.text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^\\p{L}\\u0001])(${t})(?=[^\\p{L}\\u0001]|$)`, 'iu');
    out = out.replace(re, (m, pre, word) => { slots.push(`<span class="tw${w.ph ? ' ph' : ''}" data-w="${i}">${word}</span>`); return `${pre}\u0001${slots.length - 1}\u0001`; });
  }
  return out.replace(/\u0001(\d+)\u0001/g, (m, k) => slots[+k]);
}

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

export function view(date, h) {
  const { render, topBar, toast, I, errorCard, loading } = h;
  const d = date || today();
  const entry = get(d);
  if (!entry) {
    if (date && date !== today()) { location.hash = '#/histoire'; return; }
    if (!ai.hasKey()) return render(`${topBar('Histoire du jour', '#/')}<div class="card tint-beurre"><b>Il faut une clé API</b><p class="small" style="margin:4px 0 10px">L'histoire du jour est écrite par Pote (une fois par jour, environ 1 centime). En attendant, les lectures dans Leçons marchent hors ligne.</p><a class="btn small" href="#/lessons#reads">Voir les lectures</a></div>`, 'home');
    if (!ai.online()) return render(`${topBar('Histoire du jour', '#/')}<div class="card tint-beurre"><b>Hors ligne</b><p class="small" style="margin:4px 0 10px">L'histoire de demain se prépare toute seule quand t'as du réseau. Les lectures dans Leçons marchent hors ligne.</p><a class="btn small" href="#/lessons#reads">Voir les lectures</a></div>`, 'home');
    render(`${topBar('Histoire du jour', '#/')}${loading('Pote écrit ton histoire…')}`, 'home');
    return ensure().then(() => { if (location.hash.startsWith('#/histoire')) view(date, h); })
      .catch(e => render(`${topBar('Histoire du jour', '#/')}${errorCard(e)}`, 'home'));
  }
  const { story } = entry;
  // Glossary words, plus "tournures": phrases French builds differently from English/Spanish.
  const PH = (story.phrases || []).map(p => ({ text: p.text, fr: p.text, en: p.en, es: p.es, literal: p.literal, how: p.how, reg: 1, ph: true }));
  const W = [...(story.words || []), ...PH];
  if (!story.phrases && ai.hasKey() && ai.online() && !phrasePending) {
    phrasePending = ai.storyPhrases(story.sentences).then(ph => {
      update(x => { const e = (x.dailies || []).find(y => y.date === d); if (e) e.story.phrases = ph; });
      if (location.hash.replace(/^#\/?/, '').split('/')[0] === 'histoire' && !document.getElementById('wsheet')?.matches(':not(.hidden)')) view(date, h);
    }).catch(() => {}).finally(() => { phrasePending = null; });
  }
  const added = () => W.map((w, i) => [w, i]).filter(([w]) => st.hasCard(cardId(w)));
  const others = (S().dailies || []).filter(x => x.date !== d).slice(0, 10);
  const pretty = x => new Date(x + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  render(`
    ${topBar('Histoire du jour', '#/')}
    <p class="muted" style="margin:-8px 0 14px">${d === today() ? "Aujourd'hui" : pretty(d)} · ${S().dailies.length > 1 ? `n° ${S().dailies.length - S().dailies.findIndex(x => x.date === d)}` : 'n° 1'}</p>
    <div class="card">
      <div class="row between" style="gap:10px"><h2 style="margin:0">${esc(story.title)}</h2><button class="icon-btn" id="all" aria-label="Tout lire">${I.play}</button></div>
      <div class="small muted" style="margin:2px 0 12px" data-nogloss>${esc(story.title_en)}</div>
      <p class="small muted" style="margin:0 0 10px">Touche un mot pour l'entendre et l'ajouter à ton deck. Sélectionne une expression pour l'ajouter.${PH.length ? ' <span class="ph-key">Souligné en violet</span> : une tournure à la française.' : ''}</p>
      <div class="story" id="story">${story.sentences.map((x, i) => `<span class="sent" data-s="${i}">${markSentence(x.fr, W)}</span> `).join('')}</div>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn ghost small" id="trb">Traduction</button></div>
      <div class="para-en hidden" id="tr">${story.sentences.map(x => esc(x.en)).join(' ')}</div>
    </div>
    ${PH.length ? `<div class="card"><b>Tournures à la française</b><p class="small muted" style="margin:2px 0 8px" data-nogloss>How French puts it, and how you'd actually say it.</p>${PH.map(p => `<div class="turn" data-say="${esc(p.fr)}"><div class="fr">${esc(p.fr)}</div>${p.literal ? `<div class="small muted" data-nogloss>word for word: <s>${esc(p.literal)}</s></div>` : ''}<div class="small" data-nogloss>🇬🇧 ${esc(p.en)} · 🇪🇸 ${esc(p.es)}</div>${p.how ? `<div class="small muted" data-nogloss>${esc(p.how)}</div>` : ''}</div>`).join('')}</div>` : (story.phrases ? '' : (ai.hasKey() && ai.online() ? '<p class="small muted" style="text-align:center"><span class="spinner" style="display:inline-block;vertical-align:middle;width:14px;height:14px"></span> Pote repère les tournures à la française…</p>' : ''))}
    <div class="card tint-sauge" id="addedbox"></div>
    ${entry.done ? '<p class="small muted" style="text-align:center">✓ Lue</p>' : '<button class="btn block" id="done">J\'ai fini ✓</button>'}
    ${others.length ? `<div class="section-title"><h2>Histoires précédentes</h2></div><div class="card" style="padding:4px 14px">${others.map(x => `<a class="list-row" href="#/histoire/${x.date}" style="text-decoration:none;color:inherit"><div class="ico" style="background:var(--beurre)">${x.done ? '✓' : '📰'}</div><div class="meta"><b>${esc(x.story.title)}</b><span>${pretty(x.date)}</span></div></a>`).join('')}</div>` : ''}
  `, 'home');

  const box = document.getElementById('addedbox');
  const drawAdded = () => {
    const a = added();
    box.innerHTML = a.length ? `<b>Ajoutés à ton deck</b> <span class="small muted">${a.length}</span><div class="chips" style="margin-top:8px">${a.map(([w, i]) => `<span class="chip">${esc(w.fr)} · <i>${esc(w.en)}</i> <button class="chip-x" data-rmw="${i}" aria-label="Retirer ${esc(w.fr)}">✕</button></span>`).join('')}</div>` : `<span class="small muted">Les mots que tu touches arrivent ici, et dans tes révisions.</span>`;
    box.querySelectorAll('[data-rmw]').forEach(b => b.onclick = e => { e.stopPropagation(); const w = W[+b.dataset.rmw]; st.removeCard(cardId(w)); toast(`« ${w.fr} » retiré`); drawAdded(); });
    document.querySelectorAll('.tw').forEach(el => el.classList.toggle('added', st.hasCard(cardId(W[+el.dataset.w]))));
  };
  drawAdded();

  // Bottom sheet for the tapped word.
  let sheet = document.getElementById('wsheet'); sheet?.remove();
  sheet = document.createElement('div'); sheet.id = 'wsheet'; sheet.className = 'wsheet hidden'; document.body.appendChild(sheet);
  // Make room so the panel never hides the end of the page, and give it a close button.
  new MutationObserver(() => {
    const open = !sheet.classList.contains('hidden');
    document.body.classList.toggle('sheet-open', open);
    if (open && !sheet.querySelector('.ws-x')) sheet.insertAdjacentHTML('afterbegin', '<button class="ws-x" aria-label="Fermer">✕</button>');
  }).observe(sheet, { attributes: true, childList: true });
  sheet.addEventListener('click', e => { if (e.target.closest('.ws-x')) sheet.classList.add('hidden'); });
  addEventListener('hashchange', () => { sheet.remove(); bar.remove(); document.body.classList.remove('sheet-open'); }, { once: true });
  const sentenceOf = el => story.sentences[+(el?.closest('.sent')?.dataset.s ?? 0)] || story.sentences[0];
  const addW = (w, sent) => {
    const en = w.ph || (w.es && w.how) ? `${w.en} · ${w.es}` : w.en;
    const note = [w.how, w.note].filter(Boolean).join(' ');
    const ok = st.addCard({ id: cardId(w), fr: w.fr, en, ex: sent.fr, exEn: sent.en, note, reg: w.reg || 1 }, 'histoire');
    if (!ok && st.isBlocked(cardId(w))) toast('Tu avais mis ce mot de côté');
    drawAdded(); return ok;
  };
  const showSheet = (w, sent, { justAdded } = {}) => {
    const has = st.hasCard(cardId(w));
    const turn = w.ph || w.literal;
    sheet.innerHTML = `<div class="row between" style="gap:10px"><div style="min-width:0"><div class="big-fr" style="font-size:22px">${esc(w.fr)}</div>
        ${turn ? `${w.literal ? `<div class="small muted">word for word: <s>${esc(w.literal)}</s></div>` : ''}<div>🇬🇧 ${esc(w.en)}</div><div>🇪🇸 ${esc(w.es)}</div>${w.how ? `<div class="small muted">${esc(w.how)}</div>` : ''}`
          : `<div>${esc(w.en)}${w.es ? ` <span class="small muted">· 🇪🇸 ${esc(w.es)}</span>` : ''}</div>`}
        ${w.note ? `<div class="small muted">${esc(w.note)}</div>` : ''}</div>
      <button class="icon-btn" data-say aria-label="Écouter">${I.play}</button></div>
      <div class="row between" style="margin-top:10px"><span class="small">${has ? (justAdded ? '✓ Ajouté à ton deck' : '✓ Dans ton deck') : ''}</span>
      ${has ? (justAdded ? '<button class="btn soft small" data-rm>↩︎ Annuler</button>' : '<button class="btn ghost small" data-rm>Retirer</button>') : '<button class="btn small" data-add>+ Ajouter</button>'}</div>`;
    sheet.classList.remove('hidden');
    sheet.querySelector('[data-say]').onclick = () => speak(w.fr, { rate: 0.85 });
    const rm = sheet.querySelector('[data-rm]'); if (rm) rm.onclick = () => { st.removeCard(cardId(w)); drawAdded(); toast(justAdded ? 'Annulé : pas ajouté' : 'Retiré de ton deck'); showSheet(w, sent); };
    const ad = sheet.querySelector('[data-add]'); if (ad) ad.onclick = () => { addW(w, sent); showSheet(w, sent, { justAdded: true }); };
  };
  // A word Pote didn't gloss: one tiny call (fraction of a cent), then it's saved with the story.
  const lookup = async (text, sent) => {
    const known = W.find(w => w.text.toLowerCase() === text.toLowerCase() || w.fr.toLowerCase() === text.toLowerCase());
    if (known) return known;
    if (!ai.hasKey() || !ai.online()) { toast('Hors ligne : je ne peux pas traduire ce mot'); return null; }
    sheet.innerHTML = `<div class="small muted"><span class="spinner"></span> « ${esc(text)} »…</div>`; sheet.classList.remove('hidden');
    try {
      const g = await ai.glossWord(text, sent.fr);
      const w = { text, ...g };
      update(x => { const e = (x.dailies || []).find(y => y.date === d); if (e) e.story.words.push(w); });
      W.push(w); return w;
    } catch (e) { sheet.innerHTML = errorCard(e); return null; }
  };

  const storyEl = document.getElementById('story');
  storyEl.addEventListener('click', async e => {
    if (String(getSelection()).trim()) return;
    const t = e.target.closest('.tw');
    if (t) {
      const w = W[+t.dataset.w], sent = sentenceOf(t);
      speak(w.text, { rate: 0.85 });
      const fresh = !st.hasCard(cardId(w)) && addW(w, sent);
      return showSheet(w, sent, { justAdded: fresh });
    }
    const word = wordAt(e.clientX, e.clientY); if (!word) return;
    speak(word, { rate: 0.85 });
    const sent = sentenceOf(e.target);
    sheet.innerHTML = `<div class="row between"><div class="big-fr" style="font-size:22px">${esc(word)}</div><button class="btn small" data-tr>Traduire & ajouter</button></div>`;
    sheet.classList.remove('hidden');
    sheet.querySelector('[data-tr]').onclick = async () => { const w = await lookup(word, sent); if (w) { addW(w, sent); showSheet(w, sent, { justAdded: true }); } };
  });

  // Selection bar: hear it, or add the whole expression.
  let bar = document.getElementById('selbar'); bar?.remove();
  bar = document.createElement('div'); bar.id = 'selbar'; bar.className = 'hear-pill hidden';
  bar.innerHTML = '<button data-h>🔊</button><span class="sel-t"></span><button data-a>+ Ajouter</button>';
  document.body.appendChild(bar);
  bar.onpointerdown = e => e.preventDefault();
  let selText = '', selSent = story.sentences[0];
  const onSel = () => {
    if (!document.body.contains(bar)) return document.removeEventListener('selectionchange', onSel);
    const s = getSelection(), t = String(s).trim().replace(/\s+/g, ' ');
    const inside = t && s.anchorNode && storyEl.contains(s.anchorNode);
    bar.classList.toggle('hidden', !inside);
    if (inside) { selText = t.replace(/^[«»"“”,.;:!?\s]+|[«»"“”,.;:!?\s]+$/g, ''); selSent = sentenceOf(s.anchorNode.parentElement); bar.querySelector('.sel-t').textContent = `« ${selText.length > 26 ? selText.slice(0, 26) + '…' : selText} »`; }
  };
  document.addEventListener('selectionchange', onSel);
  bar.querySelector('[data-h]').onclick = () => speak(selText, { rate: 0.9 });
  bar.querySelector('[data-a]').onclick = async () => {
    const text = selText, sent = selSent;
    getSelection().removeAllRanges(); bar.classList.add('hidden');
    const w = await lookup(text, sent); if (w) { addW(w, sent); showSheet(w, sent, { justAdded: true }); }
  };

  document.addEventListener('click', function close(e) {
    if (!document.body.contains(sheet)) return document.removeEventListener('click', close);
    if (!sheet.contains(e.target) && !storyEl.contains(e.target)) sheet.classList.add('hidden');
  });
  document.getElementById('all').onclick = () => speak(story.sentences.map(x => x.fr).join(' '));
  document.getElementById('trb').onclick = () => document.getElementById('tr').classList.toggle('hidden');
  const done = document.getElementById('done');
  if (done) done.onclick = () => { update(x => { const e = x.dailies.find(y => y.date === d); if (e) e.done = true; }); st.tick(2); toast(`Nickel ! ${added().length} mot${added().length > 1 ? 's' : ''} ajouté${added().length > 1 ? 's' : ''}`); location.hash = '#/'; };
}

// Home card.
export function homeCard() {
  const e = get(today());
  return `<a class="card tint-beurre daily-card" href="#/histoire" style="display:block;text-decoration:none;color:inherit">
    <div class="row between"><span class="tiny">📰 Histoire du jour</span>${e?.done ? '<span class="chip sage">✓ lue</span>' : '<span class="small muted">1 min</span>'}</div>
    <div class="big-fr" style="font-size:21px;margin-top:6px">${e ? esc(e.story.title) : 'Une mini-histoire, juste pour toi'}</div>
    <div class="small muted" style="margin-top:2px" data-nogloss>${e ? esc(e.story.title_en) : 'Tap any word you don\'t know: it goes straight into your deck.'}</div>
  </a>`;
}
