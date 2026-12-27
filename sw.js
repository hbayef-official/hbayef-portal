/* HBAYEF Foundation OS — Fresh & Fast Cache Engine (v70) */
const CACHE_NAME = 'hbayef-os-v70';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.url.includes('supabase.co')) return;
  const isDoc = req.mode === 'navigate' || /\.(html|js|css)(\?|$)/i.test(req.url);
  e.respondWith(
    fetch(isDoc ? new Request(req, { cache: 'no-cache' }) : req)
      .then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const cl = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, cl)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
