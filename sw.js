/* HBAYEF Foundation OS — Network-First Cache Engine (sw.js v50) */
const CACHE_NAME = 'hbayef-os-v53';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.status === 200 && res.type === 'basic') {
        const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
