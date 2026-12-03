/* Prodomo service worker
 * - App files: network-first (so new deploys show up), cache fallback (works offline)
 * - Fonts / Chart.js from CDNs: cached after the first online visit
 * Bump CACHE_VERSION when you change this file's strategy.
 */
const CACHE_VERSION = 'v1';
const APP_CACHE = 'prodomo-app-' + CACHE_VERSION;
const CDN_CACHE = 'prodomo-cdn-' + CACHE_VERSION;

const APP_SHELL = [
  './',
  'index.html',
  'styles.css',
  'styles-legacy.css',
  'app.js',
  'manifest.json',
  'assets/favicon.png',
  'assets/logo-dark.png',
  'assets/logo-light.png',
  'assets/mascot-favicon.png',
  'assets/mascot-logo.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png'
];

const CDN_HOSTS = [
  'cdn.jsdelivr.net',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const app = await caches.open(APP_CACHE);
      await app.addAll(APP_SHELL);

      // Pre-cache the Chart.js CDN script (opaque response is fine for <script>)
      const cdn = await caches.open(CDN_CACHE);
      try {
        await cdn.add(new Request(
          'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js',
          { mode: 'no-cors' }
        ));
      } catch (e) { /* offline during install: it will be cached on first online load */ }

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = [APP_CACHE, CDN_CACHE];
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((n) => n.startsWith('prodomo-') && !keep.includes(n))
          .map((n) => caches.delete(n))
      );
      await self.clients.claim();
    })()
  );
});

function networkFirst(request, cacheName) {
  return caches.open(cacheName).then((cache) => {
    return new Promise((resolve) => {
      let settled = false;
      const fallback = () =>
        cache.match(request, { ignoreSearch: true }).then((hit) => hit || null);

      const timer = setTimeout(() => {
        fallback().then((hit) => {
          if (hit && !settled) { settled = true; resolve(hit); }
        });
      }, NETWORK_TIMEOUT_MS);

      fetch(request)
        .then((response) => {
          clearTimeout(timer);
          if (response && response.ok) cache.put(request, response.clone());
          if (!settled) { settled = true; resolve(response); }
        })
        .catch(() => {
          clearTimeout(timer);
          fallback().then((hit) => {
            if (settled) return;
            settled = true;
            resolve(hit || Response.error());
          });
        });
    });
  });
}

function cacheFirst(request, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(request).then((hit) => {
      if (hit) {
        // refresh in the background
        fetch(request).then((r) => {
          if (r && (r.ok || r.type === 'opaque')) cache.put(request, r.clone());
        }).catch(() => {});
        return hit;
      }
      return fetch(request).then((r) => {
        if (r && (r.ok || r.type === 'opaque')) cache.put(request, r.clone());
        return r;
      });
    })
  );
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(request, CDN_CACHE));
    return;
  }

  if (url.origin === self.location.origin) {
    // Page navigations fall back to the cached app shell when offline
    if (request.mode === 'navigate') {
      event.respondWith(
        networkFirst(request, APP_CACHE).then((res) =>
          res && res.type !== 'error' ? res : caches.match('index.html')
        )
      );
      return;
    }
    event.respondWith(networkFirst(request, APP_CACHE));
  }
});
