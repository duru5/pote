// Sends one push notification to your phone. Run by .github/workflows/nudge.yml.
// Needs secrets: VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION (JSON copied from the app).
import * as webpush from 'web-push';

const NUDGES = [
  { body: "2 min ? Ton pote a un mot d'argot pour toi.", url: './#/drill/new' },
  { body: "Petit défi : comment on dit « I can't be bothered » ?", url: './#/drill/say' },
  { body: "T'as 60 secondes ? Écoute et écris.", url: './#/drill/listen' },
  { body: "Raconte ta journée en 2 phrases. Je corrige.", url: './#/journal' },
  { body: "Tes cartes t'attendent. 2 minutes chrono.", url: './#/session/2' },
  { body: "Corrige une phrase que t'as écrite cette semaine.", url: './#/drill/fix' },
  { body: "Une règle de grammaire en 60 secondes ?", url: './#/drill/grammar' },
  { body: "Répète après moi (à voix haute) 🎙️", url: './#/drill/speak' },
  { body: "Wesh ! 5 minutes de français ?", url: './#/session/5' },
];

const { VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION, VAPID_SUBJECT, KEY_EXPIRES } = process.env;

// API key expiry heads-up (repo variable KEY_EXPIRES = YYYY-MM-DD). Sent on the morning run only.
function keyNotice() {
  if (!KEY_EXPIRES || !/^\d{4}-\d{2}-\d{2}$/.test(KEY_EXPIRES)) return null;
  const morning = new Date().getUTCHours() >= 14 && new Date().getUTCHours() <= 18;
  if (!morning && process.env.GITHUB_EVENT_NAME !== 'workflow_dispatch') return null;
  const todayPT = new Date(Date.now() - 8 * 3600000).toISOString().slice(0, 10);
  const days = Math.round((Date.parse(KEY_EXPIRES) - Date.parse(todayPT)) / 86400000);
  if (days > 5) return null;
  const body = days < 0 ? 'Ta clé API Claude a expiré. Crée-en une nouvelle sur platform.claude.com (et mets à jour KEY_EXPIRES).'
    : days === 0 ? 'Ta clé API Claude expire aujourd\'hui ! Pense à en créer une nouvelle.'
    : `Ta clé API Claude expire dans ${days} jour${days > 1 ? 's' : ''}. Pense à la renouveler.`;
  return { body, url: './#/settings', tag: 'pote-key' };
}
if (!VAPID_PUBLIC || !VAPID_PRIVATE || !PUSH_SUBSCRIPTION) {
  console.log('Push secrets not set yet; skipping.');
  process.exit(0);
}
webpush.setVapidDetails(VAPID_SUBJECT || 'mailto:pote-app@example.com', VAPID_PUBLIC, VAPID_PRIVATE);
const sub = JSON.parse(PUSH_SUBSCRIPTION);
const n = keyNotice() || NUDGES[Math.floor(Math.random() * NUDGES.length)];
await webpush.sendNotification(sub, JSON.stringify({ title: 'Pote', ...n }), { TTL: 3600 });
console.log('sent:', n.body);
