// Offline cache + push notifications. Bump VERSION on every deploy.
const VERSION = 'pote-v1.4.0';
const CORE = ['./', 'index.html', 'styles.css?v=7', 'manifest.webmanifest', 'js/app.js?v=7', 'js/content.js', 'js/store.js', 'js/ai.js', 'js/speech.js', 'js/config.js', 'js/guide.js', 'js/gloss.js', 'js/verbs.js', 'js/dialogues.js', 'js/ecoute.js',
  'vendor/anthropic-sdk.mjs', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Same-origin files: use the network if it answers within 2.5 s (so updates land), otherwise the cache.
// On a plane or bad wifi the app opens from the cache instead of hanging.
function networkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const done = r => { if (!settled && r) { settled = true; resolve(r); } };
    const fromCache = () => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined));
    fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      done(r);
    }, () => fromCache().then(r => done(r || Response.error())));
    setTimeout(() => fromCache().then(r => { if (r) done(r); }), 2500);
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
  if (url.origin === location.origin) e.respondWith(networkFirst(e.request));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(e.request));
});

self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(data.title || 'Pote', {
    body: data.body || 'T\'as 2 minutes ?',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
    data: { url: data.url || './#/session/2' }, tag: data.tag || 'pote-nudge',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL(e.notification.data.url, self.registration.scope);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list[0];
    if (c) { c.postMessage({ type: 'nav', hash: target.hash }); return c.focus(); }
    return self.clients.openWindow(target.href);
  }));
});
