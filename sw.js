/* HBAYEF Smart Cache Engine v84 — Network-First for App Files, Safe Offline Fallback */
const CACHE_NAME = 'hbayef-os-v84';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (!url.protocol.startsWith('http')) return;
  if (url.hostname.includes('supabase.co')) return;

  const isSameOrigin = url.origin === self.location.origin;
  const isCode = req.mode === 'navigate' || /\.(html|js|css|json)(\?|$)/i.test(url.pathname + url.search);

  // HTML / JS / CSS / JSON: Network-First so new updates load right away when online
  if (isSameOrigin && isCode) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req).then(hit =>
          hit || (req.mode === 'navigate'
            ? caches.match('./index.html').then(idx => idx || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))
            : new Response('', { status: 503, statusText: 'Offline' }))
        )
      )
    );
    return;
  }

  // Static images / icons: Cache-First with safe fallback
  if (isSameOrigin) {
    e.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(req).then(cached => {
          if (cached) return cached;
          return fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') cache.put(req, res.clone());
            return res;
          }).catch(() => new Response('', { status: 504, statusText: 'Offline' }));
        })
      )
    );
  }
});
