// Sends one push notification to your phone. Run by .github/workflows/nudge.yml.
// Needs secrets: VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION (JSON copied from the app).
import webpush from 'web-push';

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

const { VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION, VAPID_SUBJECT } = process.env;
if (!VAPID_PUBLIC || !VAPID_PRIVATE || !PUSH_SUBSCRIPTION) {
  console.log('Push secrets not set yet; skipping.');
  process.exit(0);
}
webpush.setVapidDetails(VAPID_SUBJECT || 'mailto:pote-app@example.com', VAPID_PUBLIC, VAPID_PRIVATE);
const sub = JSON.parse(PUSH_SUBSCRIPTION);
const n = NUDGES[Math.floor(Math.random() * NUDGES.length)];
await webpush.sendNotification(sub, JSON.stringify({ title: 'Pote', ...n }), { TTL: 3600 });
console.log('sent:', n.body);
