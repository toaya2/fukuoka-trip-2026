const CACHE_NAME = 'fukuoka-trip-offline-v25';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './editor.js',
  './manifest.webmanifest',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/hero-fukuoka.jpg',
  './assets/fukuoka-2026-map.kml',
  './assets/shop/cezanne.jpg',
  './assets/shop/fino.jpg',
  './assets/shop/dove.jpg',
  './assets/shop/kate.jpg',
  './assets/shop/suppin.jpg',
  './assets/shop/momori.jpg',
  './assets/shop/nivea.jpg',
  './assets/shop/canmake.jpg',
  './assets/shop/muji-cable.jpg',
  './assets/shop/ebisu-61.webp',
  './assets/shop/mintia-mango.jpg',
  './assets/shop/kai-brow.jpg'
];

const CDN_HOSTS = [
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key.startsWith('fukuoka-trip-') && key !== CACHE_NAME)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache live FX API responses in SW (app.js handles offline FX via localStorage)
  if (url.hostname === 'open.er-api.com' || url.hostname === 'api.frankfurter.dev') {
    return;
  }

  // Same-origin: Network-first, fallback to cache (ignoring ?v=... query string)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            const cleanUrl = new URL(req.url);
            cleanUrl.search = '';
            caches.open(CACHE_NAME).then(cache => cache.put(cleanUrl.toString(), copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req, { ignoreSearch: true });
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  // CDN Fonts & Icons: Cache-first so icons & fonts work offline after first load
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        });
      })
    );
  }
});
