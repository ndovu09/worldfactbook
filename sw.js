/* Service worker: keeps the factbook working offline.
   When you change any file, raise VERSION so visitors get the update prompt. */
const VERSION = '2.0.2';
const CACHE = 'wfb-' + VERSION;
const SHELL = [
  './', 'index.html', 'app.css', 'app.js', 'i18n.js', 'data.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  // Delete only this app's older caches – never other sites' caches on the same domain.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('wfb-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // OpenStreetMap map: always from the network
  if (req.mode === 'navigate') {
    // Pages: try the network first so updates arrive quickly, fall back to the cached app.
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res; })
      .catch(() => caches.match('index.html', { ignoreSearch: true })));
    return;
  }
  // Files: cache first (fast and offline), then fill the cache from the network.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
