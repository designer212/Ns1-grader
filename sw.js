// NS1 grader service worker.
// IMPORTANT: change VERSION every time you upload changes, or phones keep the old files.
const VERSION = 'v1.0.0';
const CACHE = `ns1-grader-${VERSION}`;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './css/tailwind.css',
  './js/app.js',
  './js/config.js',
  './js/data.js',
  './js/feedback.js',
  './js/pwa.js',
  './vendor/jspdf.plugin.autotable.min.js',
  './vendor/jspdf.umd.min.js',
  './vendor/xlsx.full.min.js',
  './fonts/inter-latin-400-normal.woff2',
  './fonts/inter-latin-500-normal.woff2',
  './fonts/inter-latin-600-normal.woff2',
  './fonts/inter-latin-700-normal.woff2',
  './fonts/inter-latin-800-normal.woff2',
  './fonts/inter-latin-900-normal.woff2',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

// Start-screen photo from another website. Saved if possible; the app works without it.
const PHOTO = 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' })));
    try {
      await cache.put(PHOTO, await fetch(PHOTO, { mode: 'no-cors' }));
    } catch (e) { /* no photo yet */ }
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('ns1-grader-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.searchParams.has('ping')) return; // the connection check must use the network
  if (url.origin !== location.origin && request.url !== PHOTO) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = request.mode === 'navigate' ? await cache.match('./index.html') : await cache.match(request);
    return saved || fetch(request);
  })());
});
