const CACHE_NAME = 'juanita-v1';
const urlsToCache = [
  './index.html',
  './menu.html',
  './postres.html',
  './contacto.html',
  './style.css',
  './style.min.css',
  './script.js',
  './imagenes/logo.jpg',
  './imagenes/facebook.png',
  './imagenes/instagram.png',
  './imagenes/gorjeo.png',
  './imagenes/redes-sociales.png',
  './imagenes/pambazos.jpg',
  './imagenes/sopes.jpg',
  './imagenes/Quesadillas.jpg',
  './imagenes/Tacos de suadero.jpg',
  './imagenes/Gringas.jpg',
  './imagenes/Jugodelvalle.jpg',
  './imagenes/paydelimon.jpg',
  './imagenes/fresasconcrema.jpg',
  './imagenes/carlotalimon.jpg',
  './imagenes/pambazos.jpg',
  './imagenes/sopes.jpg',
  './imagenes/Quesadillas.jpg',
  './imagenes/Tacos de suadero.jpg',
  './imagenes/Gringas.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
});
