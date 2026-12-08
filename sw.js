// Offline cache + push notifications. Bump VERSION on every deploy.
const VERSION = 'pote-v1.0.2';
const CORE = ['./', 'index.html', 'styles.css?v=3', 'manifest.webmanifest', 'js/app.js?v=3', 'js/content.js', 'js/store.js', 'js/ai.js', 'js/speech.js', 'js/config.js', 'vendor/anthropic-sdk.mjs',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname === 'api.anthropic.com') return; // never cache API calls
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  const isSdk = url.hostname === 'esm.sh';
  if (url.origin === location.origin) {
    // network first for our own files so updates land quickly, cache fallback offline
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
  } else if (isFont || isSdk) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })));
  }
});

self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(data.title || 'Pote', {
    body: data.body || 'T\'as 2 minutes ?',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
    data: { url: data.url || './#/session/2' }, tag: 'pote-nudge',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL(e.notification.data.url, self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(target); return c.focus(); } }
    return self.clients.openWindow(target);
  }));
});
