// Nätverk först för sidan, så att nya versioner syns direkt. Cachen används bara utan nät.
const CACHE = 'bussar-v2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'leaflet/leaflet.js', 'leaflet/leaflet.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = e.request.mode === 'navigate' || /\.(html|webmanifest)$|\/$/.test(u.pathname);
  const net = () => fetch(e.request, {cache: 'no-cache'}).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; });
  e.respondWith(fresh
    ? net().catch(() => caches.match(e.request, {ignoreSearch: true}).then(h => h || caches.match('index.html')))
    : caches.match(e.request, {ignoreSearch: true}).then(hit => hit || net()));
});
