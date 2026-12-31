// Keeps the app on the phone so it opens without internet. The version changes with every build.
const NAME = 'gym-fc40ffbef0', FILES = ["./", "body.bin", "exercises.json", "icon-192.png", "icon-512.png", "icon-mask.png", "index.html", "inter.woff2", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gym-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; // the Sheet always goes over the network
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, {ignoreSearch:true})).then(hit => hit || fetch(e.request)));
});
