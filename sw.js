// Service Worker: App startet sofort aus dem Speicher und holt die neue Fassung im Hintergrund.
const CACHE = "streamingfilter-v9";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./manifest-yellow.webmanifest", "./manifest-white.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/yellow/icon-192.png", "./icons/white/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
// alte Speicher (auch angesammelte Kopien früherer Update-Prüfungen) aufräumen
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("streamingfilter-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;   // TMDB & Co. nie zwischenspeichern
  if (url.pathname.includes("/beta/")) return;   // Beta nie zwischenspeichern (eigener Test-Kanal)
  if (e.request.mode === "navigate" && ["go", "title", "text", "url"].some(p => url.searchParams.has(p))) {   // Kurzbefehl vom App-Symbol oder „Teilen“ aus einer anderen App: gleiche App-Hülle, auch offline
    const fresh = fetch("./", { cache: "no-cache" }).then(res => { if (res.ok) { const copy = res.clone(); return caches.open(CACHE).then(c => c.put("./", copy)).then(() => res); } return res; });
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(caches.match("./").then(hit => hit || fresh).catch(() => caches.match("./index.html"))); return;
  }
  if (url.search) return;   // Update-Prüfung (version.json?u=…) immer frisch aus dem Netz, nie speichern
  const net = fetch(e.request, { cache: "no-cache" }).then(   // immer beim Server nachfragen (kostet bei gleicher Datei nur ein paar Bytes)
  res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  });
  e.respondWith(caches.match(e.request).then(hit => {
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }   // sofort aus dem Speicher, im Hintergrund aktualisieren
    return net.catch(() => caches.match("./index.html"));
  }));
});
