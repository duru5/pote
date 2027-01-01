// Claude calls. The API key lives only in this phone's localStorage (Réglages).
// The SDK (official @anthropic-ai/sdk 1.18.0, bundled into vendor/) loads lazily.
const SDK_URL = '../vendor/anthropic-sdk.mjs';
let Anthropic = null;
import { S, update, topTags, openMistakes, NAT_FIELDS, cardFields } from './store.js';

const MODEL = 'claude-opus-5-5';      // Brouillon, check-ins, debriefs, kits, stories, the daily conversation check
const FAST = 'claude-sonnet-5-5';      // quick drill checks, chat turns, card review: half the price
// $ per million tokens (platform.claude.com pricing, Dec 2026). Used only for the cost estimate on Moi.
const PRICE = { 'claude-opus-5-5': { in: 4, out: 20, cr: 0.2 }, 'claude-sonnet-5-5': { in: 2, out: 10, cr: 0.1 } };
function logUsage(model, u, feat = 'autre') {
  if (!u) return;
  const r = PRICE[Object.keys(PRICE).find(k => String(model).startsWith(k))] || PRICE[MODEL];
  const cost = ((u.input_tokens || 0) * r.in + (u.cache_creation_input_tokens || 0) * r.in * 1.25 + (u.cache_read_input_tokens || 0) * r.cr + (u.output_tokens || 0) * r.out) / 1e6;
  const m = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 7);
  update(s => {
    s.usage = s.usage || {};
    const x = s.usage[m] || { cost: 0, calls: 0, tokens: 0 };
    x.cost += cost; x.calls++; x.tokens += (u.input_tokens || 0) + (u.output_tokens || 0);
    x.feat = x.feat || {}; const f = x.feat[feat] || { cost: 0, calls: 0 }; f.cost += cost; f.calls++; x.feat[feat] = f;
    s.usage[m] = x;
    const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    s.usageDay = s.usageDay || {}; s.usageDay[d] = (s.usageDay[d] || 0) + cost;
    for (const k of Object.keys(s.usageDay).sort().slice(0, -62)) delete s.usageDay[k];
  });
}
let client = null, clientKey = '';

export const hasKey = () => !!S().settings.apiKey;
export const online = () => navigator.onLine !== false;
// Errors callers can branch on: e.code = 'OFFLINE' | 'NO_KEY' | 'KEY' | 'CREDITS'
const err = (msg, code) => Object.assign(new Error(msg), { code });
const flag = (k, v) => update(s => { s.flags = s.flags || {}; if (v === null) delete s.flags[k]; else s.flags[k] = v; });

async function getClient() {
  const key = S().settings.apiKey;
  if (!key) throw err('NO_KEY', 'NO_KEY');
  if (!online()) throw err('Pas de connexion. T\'es hors ligne ?', 'OFFLINE');
  if (!/^sk-ant-[\x21-\x7e]+$/.test(key)) throw new Error(`Cette clé n'a pas l'air bonne : elle doit commencer par « sk-ant- » et faire ~100 caractères (la tienne en fait ${key.length}). Recopie-la en entier depuis platform.claude.com.`);
  if (!Anthropic) {
    try { Anthropic = (await import(SDK_URL)).default; }
    catch (e) { throw new Error(`Impossible de charger le module Claude (${e.message}). Recharge l'app.`); }
  }
  if (!client || clientKey !== key) {
    client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true, maxRetries: 1, timeout: 120000 });
    clientKey = key;
  }
  return client;
}

function persona() {
  const st = S().settings;
  const tags = topTags(4).map(([t, n]) => `${t} (${n}x)`).join(', ') || 'none yet';
  const recent = openMistakes().slice(0, 6).map(m => `"${m.original}" → "${m.fixed}"`).join('; ') || 'none yet';
  const lastBilan = S().bilans[0];
  return `You are "Pote", a chill Parisian friend in your late 20s who helps the learner speak modern, real-life French.

Voice: warm, casual, a little teasing (never mean). You tutoie. Explanations are in Spanish (short, plain, natural Latin American Spanish), French examples are modern spoken Paris French. Celebrate wins briefly. No lectures, no grammar jargon unless it helps; when you do use a grammar term, explain it in one plain phrase.

Teach real French as people speak it in 2026: dropped "ne", "on" for "nous", fillers (du coup, en fait, genre), current slang, verlan, anglicismes, and swear words when natural. Always be honest about register (courant / familier / argot / vulgaire) so the learner knows when something is fine to say. Flag slang that sounds dated or try-hard.

LANGUAGE RULE: the app's base language is SPANISH. Every translation, explanation, note, "why", summary, tip and question you write for the learner is in Spanish, never English. Some JSON fields are named "en" or "*_en" for historical reasons: they hold the SPANISH translation.

REAL CONVERSATION RULE: every French sentence you write must be something a Parisian would actually say out loud in that situation. Say each thing once: never stack two markers that do the same job ("Franchement, … c'est la vérité", "En fait, en réalité…", "du coup donc"), no padding added just to fit a word in, no textbook word order. The Spanish must be just as natural.

WHO RULE: Spanish drops the subject, so "van a poder" can be ustedes (vous) or ellos (ils), and "va" can be él, ella or usted (vous). Whenever the learner has to produce French from Spanish, the Spanish must make the person unmistakable: write ustedes / usted / ellos / ellas / él / ella (or name them: "mis papás van a poder"). Say whether it's formal: for one person use tú for « tu » and usted for « vous »; if the scene doesn't show it, add "(formal)" or "(informal)".

Learner profile:
- Speaks English and Spanish; chose Spanish as the base language to keep practising it too, and because French and Spanish share structures, sayings and cognates. Point out those bridges (and false friends) when they help.
- When a French phrase is built in a way that sounds odd translated word for word (e.g. "direction le sud", "il y a deux jours", "ça fait longtemps"), don't just translate it: say how a native would say the same thing in Spanish ("rumbo al sur") and name the French pattern in a few words so the learner can reuse it.
- Comprehension is ahead of production: understands ~20% of everyday conversation; forming sentences is the hardest part; grammar knowledge is near zero.
- Goal: hold casual conversations in modern Paris French. Learns in 2–10 minute bursts.
${st.name ? `- Name: ${st.name}.` : ''}${st.about ? `\n- About them (use for relevant examples): ${st.about}` : ''}
- Recurring mistake types: ${tags}.
- Recent mistakes: ${recent}.
${lastBilan ? `- Last weekly check-in: ${lastBilan.cefr}; focus areas: ${(lastBilan.focus || []).join('; ')}.` : ''}`;
}

// timeout: no call may hang forever (a plane's wifi with no internet, a dropped connection). Default 2 min, one retry.
async function ask({ system, messages, schema, effort = 'low', max_tokens = 8000, fast = false, feat, timeout = 120000 }) {
  const c = await getClient();
  const body = {
    model: fast ? FAST : MODEL, max_tokens,
    system: system || persona(),
    messages,
    output_config: { effort, ...(schema ? { format: { type: 'json_schema', schema } } : {}) },
    // Refusal fallback only on the main model (that's where it's documented); fast calls just retry as an error.
    ...(fast ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }),
  };
  let res;
  try {
    res = await c.beta.messages.create(body, { timeout, maxRetries: 1 });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) {
      const workedBefore = !!S().flags?.keyOk;
      flag('keyBad', Date.now());
      if (workedBefore && e.status === 401) throw err('Ta clé API ne marche plus : elle a sûrement expiré ou été supprimée. Crée une nouvelle clé sur platform.claude.com et colle-la dans Réglages.', 'KEY');
      const key = S().settings.apiKey, kind = (key.match(/^sk-ant-[a-z]+\d*/) || ['?'])[0];
      const hint = kind.startsWith('sk-ant-api') ? 'Clé révoquée, mal copiée, ou dans un autre workspace ?'
        : kind.startsWith('sk-ant-oat') ? 'Ça, c\'est un jeton de connexion Claude Code, pas une clé API. Crée une clé dans platform.claude.com → API Keys.'
        : kind.startsWith('sk-ant-admin') ? 'Ça, c\'est une clé Admin. Il faut une clé API normale (platform.claude.com → API Keys).'
        : 'Il faut une clé API normale qui commence par « sk-ant-api ».';
      throw err(`Clé API refusée (${e.status}). Ta clé : ${kind}…, ${key.length} caractères. ${hint} [${e.error?.error?.message || e.message}]`, 'KEY');
    }
    const apiMsg = String(e.error?.error?.message || e.message || '');
    if (e instanceof Anthropic.APIError && /credit balance|billing|spend limit|insufficient/i.test(apiMsg)) {
      flag('credits', Date.now());
      throw err('Plus de crédits API (ou limite de dépense atteinte). Recharge sur platform.claude.com → Billing. Tout le reste de l\'app marche sans.', 'CREDITS');
    }
    if (e instanceof Anthropic.RateLimitError) throw new Error('Trop de requêtes, réessaie dans une minute.');
    if (e instanceof Anthropic.APIConnectionError) {
      const why = [e.message, e.cause && e.cause.message].filter(Boolean).join(' · ');
      if (!online()) throw err('Pas de connexion. T\'es hors ligne ?', 'OFFLINE');
      throw err(`Impossible de joindre Claude (${why}). Connexion faible, bloqueur de contenu ou VPN ? Réessaie.`, 'OFFLINE');
    }
    if (e instanceof Anthropic.APIError) throw new Error(`Erreur API (${e.status}): ${e.message}`);
    throw e;
  }
  logUsage(res.model || body.model, res.usage, feat);
  const f = S().flags || {};
  if (f.keyBad || f.credits || !f.keyOk) update(s => { s.flags = { ...(s.flags || {}), keyOk: Date.now() }; delete s.flags.keyBad; delete s.flags.credits; });
  if (res.stop_reason === 'refusal') throw new Error('Claude a refusé cette demande. Reformule ?');
  if (res.stop_reason === 'max_tokens') throw new Error('Réponse coupée (trop longue). Réessaie avec un texte plus court.');
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('');
  return schema ? JSON.parse(text) : text;
}

// ---------- schemas
const obj = (props, req = Object.keys(props)) => ({ type: 'object', properties: props, required: req, additionalProperties: false });
const str = { type: 'string' }, num = { type: 'number' }, bool = { type: 'boolean' };
const arr = items => ({ type: 'array', items });
const TAGS = ['genre', 'conjugaison', 'temps', 'être/avoir', 'négation', 'prépositions', 'ordre des mots', 'vocabulaire', 'faux ami', 'anglicisme', 'espagnolisme', 'registre', 'orthographe', 'accord', 'pronoms', 'articles', 'autre'];
const correction = obj({ original: str, fixed: str, why: str, tag: { type: 'string', enum: TAGS } });

const JOURNAL = obj({
  intent: str,
  score: num,
  level: str,
  versions: obj({ correct: str, natural: str, texto: str }),
  corrections: arr(correction),
  vocab: arr(obj({ fr: str, en: str, note: str })),
  think: arr(str),
  pote: str,
});

export async function gradeJournal(text, mode) {
  const think = mode === 'think';
  return ask({ feat: 'brouillon', 
    effort: 'low', // graded the same as medium in a blind test (Dec 2026), 38% cheaper
    schema: JOURNAL,
    messages: [{ role: 'user', content: `Journal entry (may mix French, English and Spanish, may be broken):
"""${text}"""

Do this:
1. intent: one sentence in Spanish of what they were trying to say.
2. score: 0–100 for how well the French they attempted works (ignore the parts in English/Spanish when scoring accuracy, but reward attempting French). level: CEFR estimate for this entry (e.g. "A2").
3. versions: the whole entry rewritten in French three ways: correct (grammatically correct, neutral), natural (how a Parisian in their 20s would actually say it out loud), texto (how they'd text it, abbreviations and all).
4. corrections: the 3–8 most useful fixes, each with the learner's original fragment, the fixed fragment, a one-line why in Spanish, and a tag. Include English/Spanish fragments too: original = the non-French bit, fixed = how to say it, tag = "vocabulaire" (or "espagnolisme" if it's a Spanish word or structure).
5. vocab: 2–5 new words or expressions worth keeping from your versions (prefer high-frequency spoken stuff and slang), en = Spanish meaning, with a short note (Spanish) on register or usage.
6. think: ${think ? '3 guiding questions in Spanish that would help them find the natural version themselves (Socratic, not giving the answer away). Order them easiest first.' : 'an empty array.'}
7. pote: 1–2 sentences as their chill friend: react to what they said (the content, not just the grammar), plus one encouraging or teasing line. Mostly Spanish, a bit of French.` }],
  });
}

const CHECK = obj({ verdict: { type: 'string', enum: ['parfait', 'presque', 'pas_encore'] }, score: num, better: str, natural: str, why: str, corrections: arr(correction) });

export async function checkAnswer(prompt, answer, models = []) {
  return ask({ feat: 'exercices', 
    schema: CHECK, fast: true,
    messages: [{ role: 'user', content: `Mini-drill. The learner was asked: "${prompt}"
${models.length ? `Reference answers: ${models.join(' | ')}` : ''}
Their answer: "${answer}"

Grade it. verdict: parfait (natural and correct; small accent slips are fine), presque (understandable with errors or stiff), pas_encore (wrong meaning or mostly not French). score 0–100. better: their answer minimally corrected. natural: how a Parisian would say it. why: one or two short lines in Spanish, chill tone. If the Spanish doesn't make clear who it's about or how formal it is, any person or tu/vous it allows is correct: never mark that down. corrections: only real errors in the learner's own words (each fix keeps their meaning; never "you should have said something else", never style preferences when their French was already correct, never accent-only slips). Empty if the answer was fine or wasn't a real attempt ("idk", "no sé", English, Spanish).` }],
  });
}

const CONVO = obj({ reply: str, reply_en: str, correction: obj({ needed: bool, original: str, fixed: str, why: str, tag: { type: 'string', enum: TAGS } }), suggestions: arr(str) });

export async function convoTurn(sc, turns) {
  const system = `${persona()}

ROLE-PLAY. You are playing: ${sc.role}
Scene: ${sc.title}: ${sc.sub}. The learner's goal: ${sc.goal}
Stay in character in French. Keep replies short (1–3 sentences) and spoken, at a level the learner can follow (around A2–B1), with natural fillers and a little slang where it fits the character. Ask questions so the conversation keeps going. If the learner writes in English or Spanish, react naturally in French (like a patient friend would) and keep going.
For each turn return: reply (in character, French), reply_en (its Spanish translation), correction (about the learner's LAST message only: needed=false if it was fine or it was not an attempt at French; otherwise the single most useful fix, why in Spanish), suggestions (2 short things the learner could say next, in simple French).`;
  const messages = turns.map(t => ({ role: t.who === 'me' ? 'user' : 'assistant', content: t.text }));
  if (!messages.length || messages[0].role !== 'user') messages.unshift({ role: 'user', content: '(The scene starts. Say your opening line.)' });
  return ask({ feat: 'discuter', system, schema: CONVO, messages, fast: true });
}

const DEBRIEF = obj({ summary: str, went_well: arr(str), work_on: arr(correction), phrases: arr(obj({ fr: str, en: str, note: str })), score: num });

export async function convoDebrief(sc, turns) {
  const log = turns.map(t => `${t.who === 'me' ? 'LEARNER' : 'CHARACTER'}: ${t.text}`).join('\n');
  return ask({ feat: 'discuter', 
    effort: 'medium', schema: DEBRIEF,
    messages: [{ role: 'user', content: `Debrief this role-play ("${sc.title}", goal: ${sc.goal}).\n\n${log}\n\nsummary: 2 sentences, chill friend tone, Spanish. went_well: 2–3 specific things (Spanish). work_on: the 3–5 most useful corrections from the learner's lines. phrases: 3–5 natural phrases from this scene they should steal (en = Spanish meaning, note in Spanish). score 0–100 for how well they reached the goal.` }],
  });
}

const BILAN = obj({
  scores: obj({ comprehension: num, listening: num, vocab: num, production: num }),
  cefr: str, summary: str,
  top: arr(obj({ issue: str, example: str, fix: str })),
  focus: arr(str),
  items: arr(obj({ prompt: str, answer: str, better: str, ok: bool })),
});

export async function gradeBilan(payload) {
  return ask({ feat: 'bilan', timeout: 150000,
    effort: 'medium', schema: BILAN,
    messages: [{ role: 'user', content: `Weekly check-in ("Le Bilan"). Objective parts already scored on the phone:
- Listening: ${payload.listening.correct}/${payload.listening.total} (by difficulty: ${payload.listening.detail})
- Vocab & slang: ${payload.vocab.correct}/${payload.vocab.total} (${payload.vocab.detail})
- Reading comprehension: ${payload.reading.correct}/${payload.reading.total}

Production (Spanish prompt → learner's French):
${payload.production.map((p, i) => `${i + 1}. "${p.prompt}" → "${p.answer || '(blank)'}"`).join('\n')}

${payload.mine?.length ? `Their own deck words (Spanish → French, typed):\n${payload.mine.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n` : ''}${payload.history ? `Practice history: ${payload.history}\n\n` : ''}Free writing, prompt "${payload.free.prompt}":
"""${payload.free.answer || '(blank)'}"""

Score each area 0–100 (comprehension = reading; for listening and vocab, scale the raw score but weight harder items more). Give an overall CEFR estimate with +/- (e.g. "A2+"). Use the deck words and practice history to judge retention and trend (say in the summary whether they're improving vs previous weeks). summary: 2–3 sentences in Spanish, chill friend tone, honest. top: the 3 most important recurring issues across production + free writing + the learner's mistake history, each with an example from their answers and the fix (issue in Spanish). focus: 3 concrete things to practise this week (short, Spanish). items: one entry per production prompt plus the free writing (prompt, their answer, a better version, ok if broadly correct).` }],
  });
}

const STORY = obj({
  title: str, sub: str, lvl: str,
  paras: arr(obj({ fr: str, en: str })),
  gloss: arr(arr(str)),
  quiz: arr(obj({ q: str, options: arr(str), a: num })),
});

export async function genStory(theme, lvl) {
  return ask({ feat: 'lectures', 
    effort: 'medium', schema: STORY, max_tokens: 12000,
    messages: [{ role: 'user', content: `Write a short, fun reading for the learner, set in present-day Paris${theme ? `, theme: ${theme}` : ''}. Level ${lvl || 'A2–B1'}. 3–5 short paragraphs of natural modern French with some dialogue, a bit of current slang, maybe a joke. Each paragraph with a Spanish translation (field en). gloss: 8–12 [french word as it appears in the text, Spanish meaning] pairs. quiz: 3 multiple-choice comprehension questions in Spanish with 3 options each and a = index of the correct one; the wrong options must be plausible (same length and style as the right one, mentioning things from the story) so only someone who understood the French can pick right. sub: one-line Spanish teaser. lvl: CEFR.` }],
  });
}

const KIT = obj({
  title: str, intro: str,
  phrases: arr(obj({ fr: str, en: str, note: str, reg: num })),
  questions: arr(obj({ q: str, en: str, answer: str, answer_en: str })),
  tips: arr(str),
  scenario: obj({ title: str, sub: str, role: str, goal: str, opener: str }),
});
export async function genKit(situation, when, lvl) {
  return ask({ feat: 'kits', 
    effort: 'medium', schema: KIT, max_tokens: 12000,
    messages: [{ role: 'user', content: `Build a "situation kit" so the learner is ready for this real upcoming moment: "${situation}"${when ? ` (when: ${when})` : ''}. Their level: ${lvl || 'A2'}. Modern spoken Paris French.
title: short French title. intro: one chill Spanish sentence about the vibe of this situation.
phrases: 10 phrases they will most likely NEED to say, natural spoken French (not textbook), each with its Spanish meaning (field en), a short usage note in Spanish, and reg (1 courant, 2 familier, 3 argot; no vulgar).
questions: 5 questions people will probably ASK them in French, each with Spanish (field en), plus a simple model answer they could give (French + Spanish in answer_en), adapted to what you know about them.
tips: 3 short cultural or practical tips in Spanish (bise or not, tu or vous, timing, what to bring…).
scenario: a role-play to rehearse it: title (French), sub (Spanish, one line), role (who you play, in French, with personality and tu/vous), goal (Spanish), opener (the character's first line in French).` }],
  });
}

// msgs: the conversation so far, [{ who: 'me' | 'pote', text }], ending with what the learner just wrote (or just a question).
// Long threads send the opening exchange plus the latest ones, so a chat doesn't get more expensive with every reply.
export async function askPote(msgs) {
  if (typeof msgs === 'string') msgs = [{ who: 'me', text: msgs }];
  if (msgs.length > 13) msgs = [...msgs.slice(0, 2), ...msgs.slice(-11)];
  const last = msgs.at(-1).text, before = msgs.slice(0, -1).map(m => ({ role: m.who === 'me' ? 'user' : 'assistant', content: m.text }));
  return ask({ feat: 'questions', 
    effort: 'low', max_tokens: 4000, fast: true,
    messages: [...before, { role: 'user', content: `${last}\n\n(${before.length ? "This continues the conversation above: build on it, don't repeat what you already said. If they answered in French with a mistake that matters, give the natural version first. " : ''}Answer as Pote: short and practical, explanations in Spanish, examples in natural spoken French with their Spanish meaning, register labels on any slang. Plain text, no markdown headers; you may use short lines.)` }],
  });
}

export async function testKey() {
  return ask({ feat: 'autre', effort: 'low', max_tokens: 200, system: 'Reply with one short friendly sentence in French.', messages: [{ role: 'user', content: 'Dis bonjour.' }] });
}

// ---------- Histoire du jour: one cheap call a day. Every word a learner might not know comes glossed,
// so tapping words to add them costs nothing.
const PHRASE = obj({ text: str, literal: str, en: str, es: str, how: str });
const DAILY = obj({
  title: str, title_en: str,
  sentences: arr(obj({ fr: str, en: str })),
  words: arr(obj({ text: str, fr: str, en: str, reg: num, note: str })),
  phrases: arr(PHRASE),
});
const DAILY_TOPICS = ['a small disaster at work', 'a weird neighbour', 'a first date that goes sideways', 'the métro at rush hour', 'a market on Sunday morning', 'a group chat drama', 'a bakery queue', 'a lost phone', 'a football match at the bar', 'a rainy weekend', 'a flatmate argument', 'a job interview', 'a wedding', 'the doctor', 'a delivery that never comes', 'a road trip', 'a birthday surprise', 'a gym fail', 'a cat that escapes', 'a terrible haircut', 'apartment hunting', 'a strike day', 'a summer heatwave', 'meeting an old friend', 'a cooking disaster', 'a concert', 'a train delay', 'a dinner with the in-laws', 'a dating app', 'a museum visit'];
export async function genDaily({ lvl, date, reuse = [], avoid = [] }) {
  const seed = [...date].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7);
  const topic = DAILY_TOPICS[Math.abs(seed) % DAILY_TOPICS.length];
  return ask({ feat: 'histoire', fast: true, effort: 'low', schema: DAILY, max_tokens: 6000,
    messages: [{ role: 'user', content: `Write today's "histoire du jour": a tiny story that reads in about a minute, like a 60-second video. Topic: ${topic}. Level: ${lvl || 'A2'} (stretch slightly above it).
- 6–9 short sentences, 80–130 words in total, modern spoken Paris French (dropped "ne", "on", a little slang, at most one dialogue line or two). Give it a small twist or punchline at the end.${reuse.length ? `\n- Naturally reuse a few of these words the learner is studying: ${reuse.join(', ')}.` : ''}${avoid.length ? `\n- Don't repeat these recent titles: ${avoid.join(' / ')}.` : ''}
- title: short French title. title_en: its Spanish translation.
- sentences: each with its Spanish translation (field en).
- words: a glossary of EVERY word or expression a ${lvl || 'A2'} learner might not know, at least 25 entries. text = exactly as it appears in the sentence (same spelling, case and apostrophes, so it can be found in the text). fr = dictionary form to learn (infinitive for verbs, "le/la" + noun, the whole idiom for expressions). Multi-word expressions are one entry (e.g. "en avoir marre", "du coup"). en = short Spanish meaning in this context. reg: 1 courant, 2 familier, 3 argot. note: very short usage note in Spanish or "".
- phrases: the 2–5 spots in the story that a learner would understand but could never produce, because the French is put together differently from Spanish (word-for-word it sounds unnatural). Example: "direction le sud" → literal "dirección el sur", es "rumbo al sur", en "rumbo al sur", how "El francés usa direction + lugar sin preposición, como un letrero: direction la plage, direction Paris". text = exactly as it appears in the story (same spelling, case, apostrophes). literal = word-for-word Spanish. es = what a native Spanish speaker would actually say; en = the same Spanish (legacy field). how = one short line in Spanish naming the French pattern so it can be reused. Skip phrases that translate naturally.` }],
  });
}
// Wrong answers for the meaning quiz: near misses you can only rule out by knowing the actual French words.
const NEAR = `two WRONG Spanish translations that someone who only half-understands the French would find believable. Same length, same structure and same topic as the right Spanish, so length or one familiar word gives nothing away; change one or two key details that the French words decide (a different verb or noun, who does it, when, a number, yes/no, a word that looks or sounds alike in French, e.g. « poisson »/« poison », « bon plan »/« bon plat »). Each must be clearly wrong for this French, never a valid paraphrase.`;
// One-time move of the deck to Spanish: every card's translations, plus near-miss wrong answers for the meaning quiz.
const ES_CARDS = obj({ items: arr(obj({ id: str, en: str, exEn: str, cloze_en: str, convo_a_en: str, convo_en: str, meant: str, rule: str, ex1_en: str, ex2_en: str, gap_en: str, say_en: str, mean_wrong1: str, mean_wrong2: str })) });
export async function cardsToSpanish(list) {
  const L = c => {
    const d = c.drill || {}, l = c.lesson || {};
    const f = { fr: c.fr, en: c.en, ex: c.ex, exEn: c.exEn, cloze_en: d.cloze?.en, convo_a: d.convo?.a, convo_a_en: d.convo?.aEn, convo_en: d.convo?.en,
      meant: l.meant, rule: l.rule, ex1_en: l.ex?.[0]?.[1], ex2_en: l.ex?.[1]?.[1], gap_en: l.gap?.en, say_en: l.say?.en, say_fr: l.say?.fr };
    return `- id ${c.id} · ${c.kind === 'fix' ? 'MISTAKE' : 'WORD'} card · ${Object.entries(f).filter(([, v]) => v).map(([k, v]) => `${k}: ${cut(v, 200)}`).join(' · ')}`;
  };
  return (await ask({ feat: 'exercices', fast: true, effort: 'low', schema: ES_CARDS, max_tokens: 12000, timeout: 180000,
    messages: [{ role: 'user', content: `The learner's flashcards are moving from English to Spanish as the base language. For each card return the same id and, in natural Latin American Spanish (what a native would say, not word for word; keep register: slang stays slangy), the Spanish for each English field it has: en, exEn, cloze_en, convo_a_en, convo_en, meant, rule, ex1_en, ex2_en, gap_en, say_en. A field the card doesn't have = "". If a field is already Spanish, return it as is. Keep any French inside rule/en exactly as is.
For WORD cards also write mean_wrong1, mean_wrong2: ${NEAR} For MISTAKE cards mean_wrong1 = mean_wrong2 = "".

Cards:
${list.map(L).join('\n')}` }],
  })).items;
}
// Deck review: every card the learner didn't pick from a curated list is checked once.
// Junk goes (with a reason they can see and undo), weak cards get rewritten, and every
// mistake card gets a fresh fill-the-blank sentence so it's practised in context.
const REVIEW = obj({ items: arr(obj({ id: str, verdict: { type: 'string', enum: ['keep', 'fix', 'drop'] }, reason: str, ctx_ok: bool,
  fr: str, en: str, ex: str, exEn: str,
  cloze_before: str, cloze_after: str, cloze_en: str, convo_a: str, convo_a_en: str, convo_before: str, convo_after: str, convo_en: str,
  meant: str, rule: str, ex1_fr: str, ex1_en: str, ex2_fr: str, ex2_en: str, gap_before: str, gap_after: str, gap_en: str, wrong1: str, wrong2: str, say_en: str, say_fr: str, mean_wrong1: str, mean_wrong2: str })) });
const cut = (x, n) => String(x || '').replace(/\s+/g, ' ').slice(0, n);
export async function reviewCards(list, others = []) {
  const line = c => c.kind === 'fix'
    ? `- id ${c.id} · MISTAKE card (from ${c.src}): wrote « ${cut(c.orig, 120)} » → correction « ${cut(c.fr, 120)} »${c.en ? ` · why: ${cut(c.en, 200)}` : ''}${c.ctx ? ` · their sentence: « ${cut(c.ctx, 200)} »` : ''}${c.reviewed ? ' · LOCKED (verdict keep, fr stays exactly as is, only write the lesson)' : ''}`
    : `- id ${c.id} · WORD card (from ${c.src})${c.reviewed || c.keep || ['slang', 'kit', 'verbs'].includes(c.src) ? ' · LOCKED (verdict keep, only write the exercises)' : ''}: « ${cut(c.fr, 120)} » = ${cut(c.en, 120)}${c.ex ? ` · example « ${cut(c.ex, 140)} » (${cut(c.exEn, 140)})` : ''}`;
  const rest = others.length ? `\n\nOther cards already in the deck (for spotting duplicates only, don't return them): ${others.map(c => `« ${cut(c.fr, 60)} »`).join(', ')}` : '';
  // Sonnet on purpose: in a blind test its fill-the-blank sentences were better than Opus's. It thinks more, hence the room.
  return (await ask({ feat: 'exercices', fast: true, effort: 'low', schema: REVIEW, max_tokens: 24000, timeout: 240000,
    messages: [{ role: 'user', content: `Review these flashcards from the learner's spaced-repetition deck. Every card should teach something real that they'll use when speaking or texting. Return one item per card, same id.

verdict:
- drop when the card is junk: the learner's original was already fine French and the "correction" is only another way to say it; the correction changes the meaning or answers a different question; only an accent or capital is missing (the app already accepts those); it's a name, a typo of a non-word with nothing to learn, or garbled; it repeats the lesson of another card (keep the clearest one, drop the others); a word card whose French is not a real reusable expression.
- fix when the card is worth keeping but badly made: the correction should be the minimal fixed form of exactly what they wrote (no "a / b" alternatives, no parentheses); why should be one plain line in Spanish; a word card's en must be in Spanish, what a native Spanish speaker would say, always with the subject when the verb form leaves it open (e.g. "ustedes van a hacer", never a bare "van a hacer" or "ellos · hacer · futuro"); any card still in English must be fixed into Spanish; a word card's example must contain the French and match it.
- keep when it's already good.
Apply the REAL CONVERSATION RULE and the WHO RULE to everything you write: all examples, exercises and their Spanish (cloze_en, convo_en, gap_en, say_en…).
reason: 2–8 words in Spanish saying why (shown to the learner, e.g. "tu versión ya estaba bien", "misma lección que c'est pas grave", "traducción más clara").
ctx_ok: for a mistake card, false if "their sentence" doesn't actually contain what they wrote; true otherwise (and for word cards).
fr, en: the final French and Spanish for the card (mistake card: fr = correction, en = the one-line why in Spanish). ex, exEn: the final example and its Spanish for a word card, "" for mistake cards. On keep, repeat the card's current values (translated to Spanish if they were in English).
Word cards you keep or fix get two exercises (all "" for mistake cards and drops). ${FITS}
- cloze_before, cloze_after, cloze_en: a NEW short everyday sentence (6–14 words, modern spoken Paris French) with the card's fr in it; cloze_before + fr + cloze_after = the whole sentence; cloze_en = its natural Spanish.
- convo_a, convo_a_en: a short line someone says to the learner (+ Spanish). convo_before, convo_after: the learner's natural reply around the fr (before + fr + after = the reply). convo_en: the reply in Spanish. The situation must make the fr the obvious thing to say.
- mean_wrong1, mean_wrong2: for the meaning quiz (French shown, pick its Spanish). ${NEAR}
If fr has alternatives ("a / b") or "…", use the first alternative without the "…".

Mistake cards you keep or fix become a tiny lesson for a learner with almost no grammar (all "" for word cards and drops). Never ask them to "fix" their fragment; teach the thing, then let them use it:
- meant: what they were trying to say, in plain Spanish (e.g. "era / fue").
- rule: one short Spanish line that makes it click, contrasting with what they wrote when useful (e.g. "c'était = era/fue (c' + était). « cette » es «esta», « a » es «tiene»: mismo sonido, palabras distintas.").
- ex1_fr/ex1_en, ex2_fr/ex2_en: two short everyday sentences (modern spoken Paris French) using fr, with natural Spanish.
- gap_before, gap_after, gap_en: a NEW short sentence (6–14 words) where fr is exactly what's needed; the same rule about fr fitting letter for letter applies; gap_before + fr + gap_after is the whole sentence; gap_en is its natural Spanish.
- wrong1, wrong2: two wrong options for that gap. wrong1 = their own mistake if it fits the gap grammatically as a confusion (e.g. "Cette a"), else a typical learner confusion; wrong2 = another plausible confusion. Neither may also be correct.
- say_en, say_fr: a different short sentence they'd really say (6–12 words) needing fr; say_en (in Spanish) is what they'll be asked to say, say_fr the natural French with fr in it.
mean_wrong1, mean_wrong2: "" for mistake cards and drops.

Cards:
${list.map(line).join('\n')}${rest}` }],
  })).items;
}

// Regular read-through of the deck: does each sentence sound like a real conversation, and does the Spanish say who it's about?
// Only the fields that need it come back, so a clean batch costs almost nothing to answer.
// The blank is filled with fr exactly as it is, so a verb in the infinitive needs a sentence that takes an infinitive.
const FITS = `The blank is filled with fr letter for letter, never conjugated or adapted, so the whole sentence must be correct French with fr exactly as it is. When fr is an infinitive, the words before it must take an infinitive: « je vais [galérer] », « j'ai pas envie de [bosser] », « faut pas [avoir la flemme] »; never « j'ai [avoir la flemme] », « on a [galérer] », « je [kiffer] ». When fr starts with se / s', the subject must be il, elle, on, ils, elles or nobody: « il sait [se débrouiller] », « faut [se débrouiller] »; never « je vais [se débrouiller] ». Gender and number must fit too.`;
const NATURAL = obj({ items: arr(obj({ id: str, reason: str, changes: arr(obj({ field: { type: 'string', enum: NAT_FIELDS }, value: str })) })) });
export async function naturalCards(list) {
  // The sentences as the learner will see them once the blank is filled: in pieces, « je » + « kiffer » goes unnoticed.
  const whole = c => [['cloze', c.drill?.cloze], ['convo', c.drill?.convo], ['gap', c.lesson?.gap]].filter(([, x]) => x)
    .map(([k, x]) => `\n    ${k} filled in: « ${`${x.before || ''}[${c.fr}]${x.after || ''}`.replace(/\s+/g, ' ').trim()} »`).join('');
  const line = c => `- id ${c.id} · ${c.kind === 'fix' ? 'MISTAKE' : 'WORD'} card${['slang', 'kit', 'verbs'].includes(c.src) ? ' · fr, en, ex, exEn LOCKED' : ''} · ${Object.entries(cardFields(c)).map(([k, v]) => `${k}: « ${v.replace(/\s+/g, ' ').slice(0, 260)} »`).join(' · ')}${whole(c)}`;
  return (await ask({ feat: 'exercices', effort: 'low', schema: NATURAL, max_tokens: 12000, timeout: 240000,
    messages: [{ role: 'user', content: `Conversation check. Read these flashcards out loud in your head, as a Parisian talking to a friend, and return ONLY the cards with a real problem (an empty list is a good answer). Don't change things that are merely a matter of taste.

Problems to fix:
0. Broken French, the most serious one: read every "filled in" sentence word by word, with what's in [ ] exactly as written. ${FITS} Fix it by rewriting the words around the blank (and the Spanish), not fr.
1. Not how people talk: redundant ("Franchement, le resto était super bon, c'est la vérité": « franchement » already says it, so « Franchement, le resto était super bon. »), padded to fit a word in, stiff or bookish, odd word order, a situation nobody would be in, a reply that doesn't answer the line before it.
2. The French expected doesn't match the Spanish asked: it says more, less or something else than the Spanish.
3. WHO RULE broken: the learner sees the Spanish and must produce the French, but the Spanish leaves the person open ("van a poder" → « vous allez pouvoir » or « ils vont pouvoir »?) or tu/vous can't be known.

How the fields work: cloze_before + fr + cloze_after is one sentence (cloze_en its Spanish); convo_a is said to the learner, convo_before + fr + convo_after is the reply (convo_en); gap_before + fr + gap_after is one sentence (gap_en), wrong1 and wrong2 are its wrong options; say_en is what the learner is asked to say and say_fr the expected answer, which must contain fr. On a MISTAKE card fr is the correction and en the one-line why.
For each problem card: id, reason (2–8 words in Spanish, shown to the learner, e.g. "sonaba redundante", "no decía si era ustedes o ellos"), changes = only the fields to replace, with their full new value. Change French and its Spanish together so they still match, and keep fr inside its sentences. Change fr itself only when the card's own French is the problem (then also change en on a WORD card). Only use fields the card has; never the LOCKED ones.

Cards:
${list.map(line).join('\n')}` }],
  })).items;
}

// For stories written before phrases existed.
const PHRASES_ONLY = obj({ phrases: arr(PHRASE) });
export async function storyPhrases(sentences) {
  return (await ask({ feat: 'histoire', fast: true, effort: 'low', schema: PHRASES_ONLY, max_tokens: 1500,
    messages: [{ role: 'user', content: `Story: « ${sentences.map(x => x.fr).join(' ')} »\n\nphrases: the 2–5 spots in the story that a learner would understand but could never produce, because the French is put together differently from Spanish (word-for-word it sounds unnatural). Example: "direction le sud" → literal "dirección el sur", es "rumbo al sur", en "rumbo al sur", how "El francés usa direction + lugar sin preposición, como un letrero: direction la plage, direction Paris". text = exactly as it appears in the story (same spelling, case, apostrophes). literal = word-for-word Spanish. es = what a native Spanish speaker would actually say; en = the same Spanish (legacy field). how = one short line in Spanish naming the French pattern so it can be reused. Skip phrases that translate naturally.` }],
  })).phrases;
}
const GLOSS1 = obj({ fr: str, en: str, reg: num, note: str, literal: str, es: str, how: str });
export async function glossWord(text, sentence) {
  return ask({ feat: 'histoire', fast: true, effort: 'low', schema: GLOSS1, max_tokens: 400,
    messages: [{ role: 'user', content: `In this sentence: « ${sentence} », what does « ${text} » mean? fr = dictionary form to learn (infinitive for verbs, le/la + noun, whole expression for idioms). es = short Spanish meaning in this context, said the way a native Spanish speaker would; en = the same Spanish (legacy field). reg 1 courant, 2 familier, 3 argot. note = very short usage note in Spanish or "". If it's a phrase built differently from Spanish (sounds odd word for word), literal = word-for-word Spanish and how = one short line in Spanish naming the French pattern; otherwise literal = "" and how = "".` }],
  });
}
