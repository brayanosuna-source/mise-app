// Service worker de OP Cocina: la app abre aunque no haya señal; siempre intenta traer la versión nueva primero.
const CACHE = 'op-cocina-v1';
const BASE = ['./', 'index.html', 'native.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'op-carga.js', 'img/op-logo-tinta.png', 'img/op-logo-crema.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Datos (Supabase) y otros orígenes: siempre red, sin guardar
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});
