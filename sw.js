// Service Worker: App offline verfügbar machen, Updates immer zuerst aus dem Netz holen.
const CACHE = "streamingfilter-v3";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./manifest-yellow.webmanifest", "./manifest-white.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/yellow/icon-192.png", "./icons/white/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;   // TMDB & Co. nie zwischenspeichern
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
