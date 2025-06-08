
const CACHE_NAME = 'zempro-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png',
  '/manifest.json'
];

// Installation du service worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Activation du service worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Interception des requêtes
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retourner la réponse mise en cache si elle existe
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Gestion des notifications push
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification ZEMPRO',
    icon: '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png',
    badge: '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Voir détails',
        icon: '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png'
      },
      {
        action: 'close',
        title: 'Fermer',
        icon: '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('ZEMPRO', options)
  );
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
