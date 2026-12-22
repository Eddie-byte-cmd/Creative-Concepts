const CACHE_NAME = 'creativeflow-v11';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './work.html',
  './offline.html',
  './assets/fonts.css',
  './style.css',
  './tailwind.generated.css',
  './script.js',
  './theme.js',
  './work.js',
  './offline.js',
  './theme-init.js',
  './manifest.json',
  './assets/fonts/inter-latin.woff2',
  './assets/fonts/playfair-display-700-latin.woff2',
  './assets/fonts/dancing-script-700-latin.woff2',
  './assets/fonts/poppins-300-latin.woff2',
  './assets/fonts/poppins-400-latin.woff2',
  './assets/fonts/poppins-500-latin.woff2',
  './assets/fonts/poppins-600-latin.woff2',
  './assets/fonts/poppins-700-latin.woff2',
  './assets/fonts/poppins-800-latin.woff2',
  './images/New Week.jpg',
  './images/Photo.jpg',
  './images/more.jpg',
  './images/motion fler 1.png',
  './design/first.jpg',
  './design/August flyer.jpg',
  './design/Welcome.jpg'
];

// Install Event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Service Worker: Caching Assets');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate Event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: Clearing Old Cache');
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request).then((response) => {
        if (response) return response;
        if (event.request.mode === 'navigate') {
          return caches.match('./offline.html');
        }
      });
    })
  );
});

// Push Notification Event (Phase 4)
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'New Design Update', body: 'Check out our latest work!' };
  const options = {
    body: data.body,
    icon: 'icons/icon-192x192.svg',
    badge: 'icons/icon-192x192.svg'
  };
  event.waitUntil(self.registration.showNotification(data.title, options));
});
