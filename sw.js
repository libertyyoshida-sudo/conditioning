// Service worker: offline app shell + cache the on-device AI model after first use.
const VERSION = 'cond-v20';
const SHELL = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png',
  'js/app.js', 'js/i18n.js', 'js/i18n-more.js', 'js/exchange.js', 'js/points.js', 'js/lingo.js', 'js/sound.js', 'js/shout.js', 'js/walk.js', 'js/store.js', 'js/ui.js', 'js/logic.js', 'js/exercises.js', 'js/sports.js', 'js/pose.js', 'js/avatar.js', 'data/motions.json',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Never cache API or auth traffic (authenticated, per-user data).
  if (/\/(v1|neondb)\//.test(url.pathname)) return;
  const isModel = url.pathname.includes('/vendor/');
  if (isModel) {
    // cache first for large model/wasm files (vendored, versioned)
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return r;
      })),
    );
  } else if (url.origin === location.origin) {
    // network first, fall back to cache
    // revalidate with the server (ETag) so a new release shows on the next load, not after the HTTP cache expires
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' }).then((r) => {
        const copy = r.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true })),
    );
  }
});
