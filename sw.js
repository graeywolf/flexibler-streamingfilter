// Service Worker: App startet sofort aus dem Speicher und holt die neue Fassung im Hintergrund.
const CACHE = "streamingfilter-v10";
const SHELL = ["./", "./index.html", "./daten/mathe.js", "./daten/malen.js", "./daten/malvorlagen.js", "./daten/farbtropfen.js", "./daten/radio.js", "./daten/countdown.js", "./daten/timer.js", "./daten/globus.js", "./bilder/raum/symbole.webp", "./bilder/raum/wecker.webp", "./manifest.webmanifest", "./manifest-yellow.webmanifest", "./manifest-white.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/yellow/icon-192.png", "./icons/white/icon-192.png"];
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

// ===== Neue Staffeln, auch wenn die App zu ist (v4.58) =====
// Android weckt diesen Teil ab und zu. Die Liste (su_hg) legt die App ab, hier wird nur gelesen. Gemeldetes steht in su_hgs.
const hgDb = () => new Promise((ok, no) => { const r = indexedDB.open("streamingfilter", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const hgKv = async (k, v) => { const db = await hgDb(); try { return await new Promise((ok, no) => { const t = db.transaction("kv", v === undefined ? "readonly" : "readwrite"), st = t.objectStore("kv"), q = v === undefined ? st.get(k) : st.put(v, k); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } };
let hgAktiv = null;
const hgLauf = probe => hgAktiv ||= hgPruef(probe).finally(() => { hgAktiv = null; });
async function hgPruef(probe) {
  const o = await hgKv("su_hg"); if (!o?.key) return { aus: true };
  if (!probe && (await self.clients.matchAll({ type: "window", includeUncontrolled: true })).some(c => c.visibilityState === "visible" && !c.url.includes("/beta/"))) return {};   // die offene App prüft selbst
  const S = await hgKv("su_hgs") || {}, gem = S.gem || {}, v4 = o.key.startsWith("eyJ"); let gut = 0, neu = 0, stop = false;
  const hol = async (pfad, p = {}) => { const u = new URL("https://api.themoviedb.org/3" + pfad); for (const k in p) u.searchParams.set(k, p[k]); if (!v4) u.searchParams.set("api_key", o.key); const r = await fetch(u, { headers: v4 ? { Authorization: "Bearer " + o.key } : {}, signal: AbortSignal.timeout?.(20000) }); if (r.status === 401 || r.status === 429) stop = true; if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); };
  const heute = new Date().toLocaleDateString("sv"), ab = o.l.length > 60 ? (S.ab || 0) % o.l.length : 0, l = [...o.l.slice(ab), ...o.l.slice(0, ab)].slice(0, 60);   // höchstens 60 Serien je Lauf, der Rest beim nächsten Mal
  const eine = async x => {
    const d = await hol("/tv/" + x.id, { language: o.lang }), n = Math.max(0, ...(d.seasons || []).filter(s => s.season_number > 0 && s.air_date && s.air_date <= heute).map(s => s.season_number)), g = gem[x.k]; gut++;
    if (!n || n <= x.s || g && g.s >= n && g.on) return;
    const r = await hol(`/tv/${x.id}/season/${n}/watch/providers`), de = r.results?.[o.region] || {}, m = new Map(); for (const p of [...(de.flatrate || []), ...(de.ads || []), ...(de.free || [])]) { const a = o.P[p.provider_id]; if (a) m.set(a[0], a[1]); }
    const G = [...m].sort((a, b) => b[1] - a[1]), H = G.filter(a => a[1] || !/channel/i.test(a[0])), wo = (H.length ? H : G).map(a => a[0]).slice(0, 4), mein = G.some(a => a[1]);
    if (!wo.length && n <= Math.max(x.st || 0, g?.s || 0)) return;
    await self.registration.showNotification(d.name || x.t, { body: wo.length ? `Staffel ${n} ist online bei ${wo.join(", ")}${mein ? "" : " – hast du gerade nicht"}` : `Staffel ${n} ist gestartet, hier aber noch bei keinem Dienst`, icon: x.p ? "https://image.tmdb.org/t/p/w185" + x.p : "./icons/icon-192.png", tag: `hg:${x.k}`, data: { type: "tv", id: x.id } });
    gem[x.k] = { s: n, on: wo.length ? 1 : 0 }; neu++;
  };
  const warte = [...l]; await Promise.all([1, 2, 3].map(async () => { while (warte.length && !stop) await eine(warte.shift()).catch(() => {}); }));
  const da = new Set(o.l.map(x => x.k)); for (const k in gem) if (!da.has(k)) delete gem[k];
  if (gut || !l.length) await hgKv("su_hgs", { gem, last: Date.now(), n: gut, neu: neu ? Date.now() : S.neu || 0, ab: ab + l.length });
  return { gut, neu, fehler: l.length > 0 && !gut };
}
// Mate-Saison (v4.75): Tage und Texte legt die App in su_matehg ab. Kommt ohne Netz und ohne Schlüssel aus
async function mateLauf() {
  const o = await hgKv("su_matehg"); if (!o?.ev?.length) return; if ((await self.clients.matchAll({ type: "window", includeUncontrolled: true })).some(c => c.visibilityState === "visible" && !c.url.includes("/beta/"))) return;
  const heute = new Date().toLocaleDateString("sv"), gem = o.gem || []; let neu = 0;
  for (const [t, titel, text] of o.ev) { const d = heute.slice(0, 4) + "-" + t, n = (Date.parse(heute) - Date.parse(d)) / 864e5; if (!(n >= 0 && n <= 10) || gem.includes(d)) continue; await self.registration.showNotification(titel, { body: text, icon: "./icons/icon-192.png", tag: "mate:" + d, data: {} }); gem.push(d); neu++; }
  if (neu) await hgKv("su_matehg", { ...o, gem: gem.slice(-12) });
}
self.addEventListener("periodicsync", e => { if (e.tag === "staffeln") e.waitUntil(hgLauf()); else if (e.tag === "mate") e.waitUntil(mateLauf()); });
self.addEventListener("message", e => {
  if (e.data?.hg !== "probe") return;
  e.waitUntil(hgLauf(true).catch(() => ({ fehler: true })).then(async r => {
    if (!r.fehler && !r.neu) await self.registration.showNotification("🔔 Mitteilungen funktionieren", { body: r.gut ? `${r.gut} ${r.gut === 1 ? "Serie" : "Serien"} geprüft, gerade keine neue Staffel` : "Noch keine Serie mit ⭐ oder ❤ dabei", icon: "./icons/icon-192.png", tag: "hg:probe", data: {} });
    e.source?.postMessage({ hg: r });
  }));
});
// Mitteilung angetippt: App nach vorn holen oder öffnen, gleich beim richtigen Titel
self.addEventListener("notificationclick", e => {
  e.notification.close(); const d = e.notification.data || {}, ok = /^(movie|tv)$/.test(d.type) && Number(d.id) > 0;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async l => {
    const c = l.find(c => c.url.startsWith(self.registration.scope) && !c.url.includes("/beta/") && !c.url.includes("demo=1"));
    if (c) { if (ok) c.postMessage({ auf: [d.type, Number(d.id)] }); return c.focus(); }
    return self.clients.openWindow(ok ? `./?go=${d.type}-${d.id}` : "./");
  }));
});
