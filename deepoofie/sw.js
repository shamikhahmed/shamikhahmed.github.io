const NAME = 'poof-v2-1414b4038210.bin', FILES = ['./', '1414b4038210.bin', 'icon-180.png', 'splash.jpg', 'delius.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('poof-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const ask = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then((c) => c.match(ask)).then((r) => r || fetch(e.request).then((r) => { if (r.ok && /\.(bin|png|jpg)$/.test(new URL(e.request.url).pathname)) { const k = r.clone(); caches.open(NAME).then((c) => c.put(e.request, k)); } return r; })));
});
