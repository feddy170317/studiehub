// Auto-increment version: updated on each deploy
const CACHE_VERSION = '20261225-002'; // Format: YYYYMMDD-NNN
const CACHE_NAME = `studiehub-${CACHE_VERSION}`;
const urlsToCache = [
  '/',
  '/index.html',
  '/assets/app.css',
  '/assets/app.js',
  '/content.json',
  '/manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
  // Immediately activate the new Service Worker
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => !name.includes(CACHE_VERSION))
          .map(name => {
            console.log('Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    })
  );
  // Immediately claim all clients
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Network-first for external/third-party resources
  const isExternal = event.request.url.includes('youtube') ||
                     event.request.url.includes('youtu.be') ||
                     event.request.url.includes('cdn') ||
                     !event.request.url.includes(self.location.origin);

  if (isExternal) {
    return event.respondWith(
      fetch(event.request)
        .catch(() => caches.match(event.request))
    );
  }

  // Network-first for undervisningsvideoerne, ELE1-træningen/tavlen og den fælles videomotor (opdateres løbende; mp4/mp3 hentes med Range og caches ikke)
  // SEP3-rapporten (sep3-rapport/) opdateres løbende: altid nyeste PDF og meta.json
  if (/\/html\/(.+\/(video|opgaver|traening|lab3d)|video-motor)\//.test(event.request.url) || /\.(mp4|mp3)$/.test(event.request.url) ||
      /\/sep3-rapport\//.test(event.request.url) || /\/(vaeddeloeb|portfolio)\//.test(event.request.url)) {
    // Sider og undertekster: forbi browserens HTTP-cache (GitHub Pages: max-age=600), så nye videoer ses med det samme
    const frisk = event.request.method === 'GET' && !event.request.headers.has('range') && !/\.(mp4|mp3)$/.test(event.request.url);
    return event.respondWith(
      (frisk ? fetch(event.request.url, { cache: 'no-cache' }) : fetch(event.request))
        .catch(() => caches.match(event.request))
    );
  }

  // Mimbro (tusindfryd/): selve siden altid nyest fra nettet, ellers hang enheder med Studiehub fast i en gammel udgave.
  // Kopien i cachen bruges kun uden net. klasse/kl<N>.js?v=… skifter adresse, når de ændres, og må gerne caches.
  if (event.request.method === 'GET' && /\/tusindfryd\/(index\.html)?(\?.*)?$/.test(event.request.url)) {
    return event.respondWith(
      fetch(event.request.url, { cache: 'no-cache' }).then(response => {
        if (response && response.status === 200) {
          const kopi = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, kopi));
        }
        return response;
      }).catch(() => caches.match(event.request))
    );
  }

  // Stale-while-revalidate for content.json (always up-to-date)
  if (event.request.url.endsWith('content.json')) {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        const fetchPromise = fetch(event.request).then(response => {
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });
            // Notify all clients of update
            self.clients.matchAll().then(clients => {
              clients.forEach(client => {
                client.postMessage({ type: 'CONTENT_UPDATED' });
              });
            });
          }
          return response;
        }).catch(() => cachedResponse);
        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // Cache-first for app assets
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseToCache);
        });
        return response;
      });
    })
  );
});
