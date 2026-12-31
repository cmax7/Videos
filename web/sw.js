// Permite jugar sin conexión lo que ya se abrió. Siempre intenta primero la versión nueva.
const C = 'nejo-14';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const clave = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(clave, copia))); } return r; }).catch(async () => (await caches.match(clave)) || Response.error()));
});
