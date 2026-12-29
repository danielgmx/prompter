const CACHE = 'prompter-v3';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './acceso.js'];
self.addEventListener('install', event => { self.skipWaiting(); event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))); });
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('prompter-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Primero la red (para recibir actualizaciones); la copia guardada solo si no hay internet.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request, { cache: 'no-cache' }).then(response => {
    if (response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy))); }
    return response;
  }).catch(() => caches.match(event.request)));
});
