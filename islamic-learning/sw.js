
/* Royal Islamic Learning - Updated Service Worker */

const CACHE_NAME = 'royal-learning-shell-v2';

const APP_SHELL = [
  './',
  './index.html',
  './css/style.css',
  './css/tokens.css',
  './css/themes.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js',
  './js/data/translations.js',
  './js/modules/settings.js',
  './js/modules/gallery.js',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/images/mirahmad.jpg',
  './assets/images/misbah.jpg',
  './assets/images/hakimullah.jpg'
];

/* Install */
self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      // Cache available files without failing the whole installation
      await Promise.all(
        APP_SHELL.map(async path => {
          try {
            const url = new URL(path, self.registration.scope);
            const response = await fetch(url, {
              cache: 'reload'
            });

            if (response.ok) {
              await cache.put(url, response.clone());
            }
          } catch (error) {
            console.warn('Cache skipped:', path);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

/* Activate */
self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith('royal-learning-') &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

/* Fetch */
self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (response.ok) {
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        if (request.mode === 'navigate') {
          return (
            await cache.match('./index.html') ||
            await cache.match('./')
          );
        }

        return new Response('Offline - Please reconnect.', {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8'
          }
        });
      }
    })()
  );
});
