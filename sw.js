// Offline cache + push notifications. Bump VERSION on every deploy.
const VERSION = 'pote-v2.6.0';
const CORE = ['./', 'index.html', 'styles.css?v=32', 'manifest.webmanifest', 'js/app.js?v=32', 'js/content.js', 'js/store.js', 'js/progress.js', 'js/minutes.js', 'js/ai.js', 'js/speech.js', 'js/config.js', 'js/guide.js', 'js/gloss.js', 'js/verbs.js', 'js/petits.js', 'js/reel.js', 'js/dialogues.js', 'js/ecoute.js', 'js/notif.js', 'js/daily.js', 'js/wordhour.js', 'js/bases.js',
  'vendor/anthropic-sdk.mjs', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'pote-meta').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Same-origin files: use the network if it answers within 2.5 s (so updates land), otherwise the cache.
// On a plane or bad wifi the app opens from the cache instead of hanging.
function networkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const done = r => { if (!settled && r) { settled = true; resolve(r); } };
    const fromCache = () => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined));
    // no-cache: always revalidate with the server, so a fresh deploy isn't hidden by the browser's own 10-min cache.
    fetch(req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(req, { cache: 'no-cache' })).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      done(r);
    }, () => fromCache().then(r => done(r || Response.error())));
    setTimeout(() => fromCache().then(r => { if (r) done(r); }), 2500);
    // Never leave a request hanging (a stuck request = a blank app): retry once, then give up.
    setTimeout(() => { if (!settled) fetch(req.url, { cache: 'reload' }).then(done, () => done(Response.error())); }, 8000);
    setTimeout(() => done(Response.error()), 20000);
  });
}
// Fonts: cache first (they never change).
function cacheFirst(req) {
  return caches.match(req).then(hit => hit || fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; }));
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname === 'api.anthropic.com') return; // never cache API calls
  if (url.searchParams.has('check')) return; // update checks always go to the network
  if (url.origin === location.origin) e.respondWith(networkFirst(e.request));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(e.request));
});

// Reminder bookkeeping shared with the app (Cache Storage 'pote-meta'): what arrived, what got tapped.
async function meta(key, val) {
  const c = await caches.open('pote-meta');
  if (val === undefined) { const r = await c.match('/meta/' + key); return r ? r.json() : null; }
  return c.put('/meta/' + key, new Response(JSON.stringify(val), { headers: { 'content-type': 'application/json' } }));
}
async function logEvent(ev) { const l = (await meta('log')) || []; l.push(ev); await meta('log', l.slice(-200)); }

self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = { body: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    // Half of the regular nudges become a real question from a card you're learning (stays on the phone).
    if (data.kind === 'nudge') {
      const p = await meta('prompt').catch(() => null);
      if (p && p.en && Date.now() - p.ts < 4 * 864e5 && Math.random() < 0.5) { data.body = `Comment on dit « ${p.en} » ? Réponds en 1 min.`; data.url = './#/drill/card'; }
    }
    // The hourly word isn't a reminder: keep it out of the "which hours do you respond to" stats.
    if (data.kind !== 'word') await logEvent({ type: 'recv', slot: data.slot, ts: Date.now() }).catch(() => {});
    await meta('lastpush', Date.now()).catch(() => {});
    // A notification with the same tag replaces the old one without a sound on iPhone: clear the old one and use a new tag.
    const kind = data.tag || 'pote-nudge';
    try { for (const n of await self.registration.getNotifications()) if ((n.tag || '').startsWith(kind)) n.close(); } catch {}
    await self.registration.showNotification(data.title || 'Pote', {
      body: data.body || 'T\'as 2 minutes ?',
      icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
      data: { url: data.url || './#/session/2', slot: data.slot, kind: data.kind }, tag: `${kind}-${Date.now()}`,
    });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.notification.data.kind !== 'word') logEvent({ type: 'open', slot: e.notification.data.slot, ts: Date.now() }).catch(() => {});
  const target = new URL(e.notification.data.url, self.registration.scope);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list[0];
    if (c) { c.postMessage({ type: 'nav', hash: target.hash }); return c.focus(); }
    return self.clients.openWindow(target.href);
  }));
});
