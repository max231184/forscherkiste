// Macht die App offline nutzbar: zuerst aus dem Netz (damit Updates ankommen), sonst aus dem Speicher.
const CACHE = 'forscherkiste-1';
const FILES = ['./', 'index.html', 'styles.css', 'app.js', 'store.js', 'content.js', 'config.js',
  'vendor/supabase.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('forscherkiste-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Datenbank nie zwischenspeichern
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request.url, { cache: 'no-cache' }).then((r) => {
      if (r.ok) cache.put(e.request.url.split('?')[0], r.clone());
      return r;
    });
    if (!saved) return net;
    net.catch(() => {});
    const slow = new Promise((ok) => setTimeout(() => ok(saved), 2500));
    return Promise.race([net.then((r) => (r.ok ? r : saved)).catch(() => saved), slow]);
  })());
});
