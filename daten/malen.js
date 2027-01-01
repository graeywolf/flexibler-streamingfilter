// Malecke: Pixelbilder nach Vorlage oder frei. Lädt erst beim Öffnen, die Vorlagen stehen in daten/malvorlagen.js (tools/malvorlagen.py).
// Ein gespeichertes Bild: { i: Nummer, v: Vorlage oder "", n: Stufe, w, h, p: [Farben], d: Felder als "farbe*anzahl,…" (0 = leer), t: zuletzt gemalt, s: 1 = steht im Raum }
// Nach eigenem Bild: v: "eigen", vp: [Farben der Vorlage], vd: Vorlage, ein Zeichen je Feld ("." = gehört nicht dazu). Das Foto selbst wird nicht gespeichert
// Ein Pinselbild: { i, v: "", b: kleine Vorschau als data-Adresse, z: Striche als Text, k: ihre Zahl, t, s }. Beim Öffnen wird neu gemalt, das bleibt scharf und klein
(() => {
  const PAPIER = "#f4f1ea", STUFEN = [[16, "Leicht"], [24, "Mittel"], [36, "Fein"], [56, "Sehr fein"]], HOECHST = 40, PINSEL_HOECHST = 15, EIGEN_HOECHST = 15, RAND = 2, BLATT = [720, 864], DICKE = [["Fein", 9], ["Mittel", 24], ["Dick", 60]];
  const FARBEN = {
    kraft: ["Kräftig", ["#1b1a28", "#ffffff", "#8c93a6", "#e5383b", "#ff7a1a", "#ffd028", "#8a5a34", "#7ac943", "#1f9d55", "#19b8c9", "#2f7be8", "#3b3fb0", "#9048d8", "#ff5fa8"]],
    zart: ["Zart", ["#6d6a80", "#fffaf0", "#d5d8e4", "#ffb3b3", "#ffcba4", "#fff0a8", "#e3cdb4", "#d2efb0", "#a9e2c0", "#b2ecee", "#b3d6ff", "#c3c4fa", "#dfc2fa", "#ffc6e2"]],
    natur: ["Natur", ["#33261f", "#5b4032", "#8b6748", "#b98d61", "#dcb98c", "#f3dcc0", "#a84f32", "#d08a3c", "#5c6b2f", "#37573d", "#8ba36a", "#5b8a99", "#2d4a63", "#9a9389"]] };
  const kl = (x, a, b) => Math.min(b, Math.max(a, x)), $ = (q, w = document) => w.querySelector(q);
  const SVG = d => `<svg class="zi" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, Z = {
    kopie: SVG('<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2.500"/>'),
    tropf: SVG('<path d="M12 3c-3.500 4.700-6 7.500-6 11.200a6 6 0 0 0 12 0C18 10.500 15.500 7.700 12 3z"/>'), pinsel: SVG('<path d="M20 3.500c-4 2-8 5.500-10 9l2.500 2.500c3.500-2 6-7 7.500-11.500zM9.500 13.500c-2 0-3.500 1.500-3.500 3.500 0 1.500-1 2.500-2.500 3 3.500 1.500 8.500 0 8.500-4z"/>'), stift: SVG('<path d="M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500"/>'), fuell: SVG('<path d="M10.500 4l8 8-7 7a2 2 0 0 1-2.800 0l-4.700-4.700a2 2 0 0 1 0-2.800zM4 13h14M20.500 15.500c1 1.500 1.500 2.300 1.500 3a1.500 1.500 0 0 1-3 0c0-.7.500-1.500 1.500-3z"/>'),
    radier: SVG('<path d="M9 19l-5-5a1.500 1.500 0 0 1 0-2L12 4a1.500 1.500 0 0 1 2 0l6 6a1.500 1.500 0 0 1 0 2l-7 7zM8 8l8 8M9 19h11"/>'), zurueck: SVG('<path d="M8 5L4 9l4 4M4 9h9a6 6 0 0 1 0 12h-3"/>'), vor: SVG('<path d="M16 5l4 4-4 4M20 9h-9a6 6 0 0 0 0 12h3"/>'), haken: SVG('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), hand: SVG('<path d="M7.500 12.500V6.200a1.400 1.400 0 0 1 2.800 0v4.300-6a1.400 1.400 0 0 1 2.800 0v6-5a1.400 1.400 0 0 1 2.800 0v5.500-3a1.400 1.400 0 0 1 2.800 0v6.500c0 4-2.600 6.500-6 6.500-3 0-4.500-1.300-6-3.800L4 13.700a1.400 1.400 0 0 1 2.300-1.500l1.200 1.600"/>'), ganz: SVG('<path d="M10 4v6H4M14 20v-6h6M10 10L4 4M14 14l6 6"/>') };
  let O = null, A = null, B = null, ansicht = "", raf = 0, spar = 0;

  // ---------- Farben ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hell = h => { const [r, g, b] = rgb(h); return r * .3 + g * .59 + b * .11 > 150; };
  const vonHsl = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); }; return "#" + f(0) + f(8) + f(4); };
  const zuHsl = x => { const [r, g, b] = rgb(x).map(v => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; return [d ? 60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };

  // ---------- Vorlagen und gespeicherte Bilder ----------
  const V = () => window.MALVORLAGEN;
  function vorlage(k, n) {   // mit Rand zum Weitermalen drumherum. z: Farbnummer je Feld, -1 = gehört nicht dazu
    const x = V()[k], [b, t] = x.z[n], w = b + RAND * 2, h = n + RAND * 2, z = new Int8Array(w * h).fill(-1);
    t.split("/").forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") z[(j + RAND) * w + i + RAND] = +c; }));
    return { w, h, z, p: x.p };
  }
  const packen = c => { const l = []; for (let i = 0; i < c.length;) { let n = 1; while (c[i + n] === c[i]) n++; l.push(n > 1 ? `${c[i]}*${n}` : c[i]); i += n; } return l.join(","); };
  const laden = e => { const c = O.lesen(e); if (!c) return null; const v = e.v === "eigen" ? eigeneVorlage(e) : e.v && V()[e.v]?.z[e.n] ? vorlage(e.v, e.n) : null; return { e, w: e.w, h: e.h, c, p: [...e.p], v: v && v.w === e.w && v.h === e.h ? v : null }; };
  function eigeneVorlage(e) {
    if (!Array.isArray(e.vp) || !e.vp.length || e.vp.length > 64 || !e.vp.every(f => /^#[0-9a-f]{6}$/.test(f)) || typeof e.vd !== "string" || e.vd.length !== e.w * e.h) return null;
    const z = Int8Array.from(e.vd, c => ABC.indexOf(c)); return z.every(n => n < e.vp.length) ? { w: e.w, h: e.h, z, p: e.vp } : null;
  }
  function neu(v, n) {
    const t = v ? vorlage(v, n) : null, w = t ? t.w : n, h = t ? t.h : n;
    return { e: { i: Date.now().toString(36), v, n, w, h }, w, h, c: new Uint16Array(w * h), p: [], v: t, frisch: true };
  }
  // Pinselbild: ein Blatt in fester Größe (M), R ist der Stand vor dem laufenden Strich
  const blatt = () => { const c = document.createElement("canvas"); [c.width, c.height] = BLATT; const g = c.getContext("2d", { willReadFrequently: true }); g.fillStyle = PAPIER; g.fillRect(0, 0, c.width, c.height); return c; };
  function neuPinsel(e) { const l = e ? striche(e.z) : []; if (!l) return null; const M = blatt(), b = { e: e || { i: Date.now().toString(36), v: "", k: 0 }, w: BLATT[0], h: BLATT[1], M, R: blatt(), v: null, p: [], l, lang: e ? e.z.length : 0 }; l.forEach(x => ziehen(M, x)); return b; }
  // Ein Strich: { t: "s" Pinsel, "r" Radierer, "f" Füllen, d: Dicke, f: Farbe, p: Punkte in halben Schritten }. Als Text: Art, Dicke, Farbe, dann Abstände zum vorigen Punkt
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", zeichen = n => n > -32 && n < 32 ? ABC[n + 32] : "!" + ABC[n + 4096 >> 7] + ABC[(n + 4096) % 128 >> 1] + ABC[(n + 4096) % 2];
  const alsStrich = x => { let a = 0, b = 0, t = x.t + x.d + x.f.slice(1); for (const [u, v] of x.p) { t += zeichen(u * 2 - a) + zeichen(v * 2 - b); a = u * 2; b = v * 2; } return t; };
  function striche(z) {
    if (typeof z !== "string") return null; const l = []; for (const t of z ? z.split(";") : []) {
      if (!/^[srf][0-2][0-9a-f]{6}[\w!-]+$/.test(t)) return null; const w = [], x = { t: t[0], d: +t[1], f: "#" + t.slice(2, 8), p: [] }; for (let i = 8; i < t.length;) if (t[i] === "!") { w.push((ABC.indexOf(t[i + 1]) << 7) + ABC.indexOf(t[i + 2]) * 2 + ABC.indexOf(t[i + 3]) - 4096); i += 4; } else w.push(ABC.indexOf(t[i++]) - 32);
      let a = 0, b = 0; for (let i = 0; i + 1 < w.length; i += 2) x.p.push([(a += w[i]) / 2, (b += w[i + 1]) / 2]); if (!x.p.length || !x.p.flat().every(Number.isFinite)) return null; l.push(x);
    } return l;
  }
  function ziehen(M, x) {   // einen Strich in einem Zug malen, durch die Mittelpunkte; gibt das veränderte Rechteck zurück
    const g = M.getContext("2d"), p = x.p; if (x.t === "f") return gross(M, ...p[0].map(Math.floor), x.f); const d = DICKE[x.d][1], u = p.map(q => q[0]), v = p.map(q => q[1]);
    g.lineCap = g.lineJoin = "round"; g.lineWidth = d; g.strokeStyle = g.fillStyle = x.t === "r" ? PAPIER : x.f; g.beginPath();
    if (p.length < 2) { g.arc(...p[0], d / 2, 0, 7); g.fill(); } else { g.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(...p.at(-1)); g.stroke(); }
    return [Math.min(...u) - d, Math.min(...v) - d, Math.max(...u) + d, Math.max(...v) + d];
  }
  let kennt = new Set();   // Bilder, die dieses Fenster schon einmal hatte
  function schreib() {   // zwei Fenster offen: Bilder aus dem anderen übernehmen, statt sie zu überschreiben
    const l = O.stand()?.l; if (Array.isArray(l)) for (const e of l) { if (!e?.i || !O.lesen(e)) continue; const i = A.l.findIndex(x => x.i === e.i); if (i < 0) { if (!kennt.has(e.i)) A.l.push(e); } else if (A.l[i] !== B?.e && e.t > A.l[i].t) A.l[i] = e; }
    A.l.forEach(e => kennt.add(e.i)); return O.schreiben(A);
  }
  function sichernPinsel() {
    if (!B.neu) return; B.neu = false; const z = B.l.map(alsStrich).join(";"), c = document.createElement("canvas"); [c.width, c.height] = [200, 240]; const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(B.M, 0, 0, 200, 240);
    B.lang = z.length; Object.assign(B.e, { b: c.toDataURL("image/webp", .85), z, k: B.l.length, t: Date.now() }); if (!A.l.includes(B.e)) A.l.unshift(B.e); schreib();
  }
  function sichern(gleich) {
    clearTimeout(spar); if (!B) return; if (!gleich) { spar = setTimeout(() => sichern(true), 500); return; } if (B.M) { sichernPinsel(); return; }
    if (!B.neu) return; B.neu = false;
    const nr = new Map(), p = [], c = B.c.map(x => { if (!x) return 0; if (!nr.has(x)) { p.push(B.p[x - 1]); nr.set(x, p.length); } return nr.get(x); });   // nur Farben, die noch vorkommen
    Object.assign(B.e, { p, d: packen(c), t: Date.now() }); if (!A.l.includes(B.e)) A.l.unshift(B.e); schreib();
  }
  function malen(g, B, x0, y0, s, geist) {   // geist: Unausgemaltes der Vorlage blass zeigen
    if (B.M) { g.imageSmoothingQuality = "high"; g.drawImage(B.M, x0, y0, B.w * s, B.h * s); return; }
    for (let i = 0; i < B.c.length; i++) {
      const f = B.c[i] ? B.p[B.c[i] - 1] : geist && B.v && B.v.z[i] >= 0 ? B.v.p[B.v.z[i]] : ""; if (!f) continue;
      const x = Math.round(x0 + i % B.w * s), y = Math.round(y0 + (i / B.w | 0) * s); g.globalAlpha = B.c[i] ? 1 : geist; g.fillStyle = f; g.fillRect(x, y, Math.round(x0 + (i % B.w + 1) * s) - x, Math.round(y0 + ((i / B.w | 0) + 1) * s) - y);
    }
    g.globalAlpha = 1;
  }
  const stand = B => { const da = B.v.p.map(() => 0), alle = B.v.p.map(() => 0); B.v.z.forEach((f, i) => { if (f < 0) return; alle[f]++; if (B.c[i]) da[f]++; }); return { da, alle, n: da.reduce((a, b) => a + b, 0), von: alle.reduce((a, b) => a + b, 0) }; };

  // ---------- Übersicht ----------
  function start() {
    sichern(true); B = null; ansicht = "start"; const n = A.o.n;
    O.kopf.innerHTML = `<h2>${O.zi("pinsel")} Malecke</h2>`;
    O.body.innerHTML = `<div class="mlstart"><div class="seg mlst" role="group" aria-label="Wie fein?">${STUFEN.map(([k, t]) => `<button data-mls="${k}" class="${k === n ? "on" : ""}" aria-pressed="${k === n}">${t}</button>`).join("")}</div>
      <h3>Nach Vorlage</h3><div class="mlg">${Object.keys(V()).map(k => `<button data-mlv="${k}"><canvas data-mlb="v:${k}"></canvas><span>${V()[k].n}</span></button>`).join("")}</div>
      <h3>Frei</h3><div class="mlzwei"><button class="mlfrei" data-mlt="blatt"><canvas data-mlb="p"></canvas><span><b>Pinsel</b><small>Leeres Blatt</small></span></button><button class="mlfrei" data-mlv=""><canvas data-mlb="f"></canvas><span><b>Kästchen</b><small>${n} × ${n}</small></span></button><button class="mlfrei mlbreit" data-mlt="foto"><canvas data-mlb="b"></canvas><span><b>Eigenes Bild</b><small>Foto in Kästchen verwandeln und ausmalen</small></span></button></div>
      <h3>Meine Bilder</h3>${A.l.length ? `<div class="mlg">${A.l.map((e, i) => `<button data-mle="${i}"><canvas data-mlb="e:${i}"></canvas><span>${titel(e)}${e.s ? O.zi("stern") : ""}</span></button>`).join("")}</div>` : `<p class="note">Noch keins. Such dir oben etwas aus, dein Bild sichert sich von selbst.</p>`}</div>`;
    O.body.querySelectorAll("[data-mlb]").forEach(klein);
  }
  const titel = e => e.v === "eigen" ? "Eigenes Bild" : e.v && V()[e.v]?.n || (e.b !== undefined || e.k !== undefined ? "Pinselbild" : "Frei gemalt");
  function klein(c) {
    const [a, k] = c.dataset.mlb.split(":"); if (a === "p") { probe(c); return; } if (a === "b") { fotoProbe(c); return; } if (a === "e" && A.l[k].b) { [c.width, c.height] = [200, 240]; bildAus(A.l[k].b).then(i => c.getContext("2d").drawImage(i, 0, 0, 200, 240), () => {}); return; } const b = a === "v" ? neu(k, A.o.n) : a === "e" ? laden(A.l[k]) : neu("", A.o.n); if (!b) return; const s = Math.max(2, Math.floor(200 / Math.max(b.w, b.h))); c.width = b.w * s; c.height = b.h * s; const g = c.getContext("2d"); g.fillStyle = PAPIER; g.fillRect(0, 0, c.width, c.height);
    if (a === "v") b.c = b.v.z.map(f => f + 1), b.p = b.v.p; malen(g, b, 0, 0, s, a === "e" ? .16 : 0);
    if (a === "f") { g.fillStyle = "#0000001c"; for (let i = 1; i < b.w; i++) { g.fillRect(i * s, 0, 1, c.height); g.fillRect(0, i * s, c.width, 1); } }
  }

  function probe(c) {   // kleines Beispiel: drei Pinselstriche
    [c.width, c.height] = [200, 200]; const g = c.getContext("2d"); g.fillStyle = PAPIER; g.fillRect(0, 0, 200, 200); g.lineCap = "round";
    for (const [f, d, y] of [["#2f7be8", 26, 52], ["#ff7a1a", 15, 104], ["#9048d8", 7, 150]]) { g.strokeStyle = f; g.lineWidth = d; g.beginPath(); g.moveTo(34, y + 12); g.bezierCurveTo(80, y - 34, 116, y + 44, 166, y - 6); g.stroke(); }
  }

  function fotoProbe(c) {   // links weich, rechts in Kästchen
    c.width = c.height = 200; const g = c.getContext("2d"), v = g.createLinearGradient(0, 0, 0, 200); v.addColorStop(0, "#4f8fe0"); v.addColorStop(.7, "#ffd0a0"); g.fillStyle = v; g.fillRect(0, 0, 200, 200); const k = (f, x, y, r) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }; k("#ffe27a", 118, 84, 34); k("#3f9a63", 40, 250, 120); k("#2c7550", 175, 262, 116);
    const q = document.createElement("canvas"), n = 10; q.width = q.height = n; q.getContext("2d").drawImage(c, 0, 0, n, n); g.save(); g.beginPath(); g.rect(100, 0, 100, 200); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(q, 0, 0, 200, 200); g.restore();
  }

  // ---------- Eigenes Bild als Vorlage ----------
  // E: { b: Foto (verkleinert), n: Kästchen an der langen Seite, k: Farben, a: Format, z: Vergrößerung, x, y: Mitte des Ausschnitts von 0 bis 1 }
  const GRADE = [[16, "Leicht"], [24, "Mittel"], [36, "Fein"], [56, "Sehr fein"], [80, "Extra"], [120, "Ultra"]], FARBZAHL = [[7, "7 Farben"], [14, "14 Farben"], [21, "21 Farben"]], FORMATE = [["ganz", "Ganzes Bild"], ["hoch", "Hochformat"], ["quadrat", "Quadrat"]]; let E = null;
  function fotoHolen() {
    if (A.l.length >= HOECHST || A.l.filter(x => x.v === "eigen").length >= EIGEN_HOECHST) { O.sag(`Es passen ${A.l.length >= HOECHST ? HOECHST : `${EIGEN_HOECHST} eigene`} Bilder hinein. Lösch erst eins unter „Meine Bilder“`); return; }
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.hidden = true; i.className = "mldatei"; i.onchange = () => { const f = i.files[0]; i.remove(); if (f) fotoAuf(f); }; $(".mldatei", O.body)?.remove(); O.body.append(i); i.click();
  }
  async function fotoAuf(f) {
    const u = URL.createObjectURL(f); let i; try { i = await bildAus(u); if (!i.naturalWidth) throw 0; } catch { O.sag("Dieses Bild lässt sich nicht öffnen. Versuch es mit JPG oder PNG"); return; } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); } if (ansicht !== "start") return;
    const s = Math.min(1, 1200 / Math.max(i.naturalWidth, i.naturalHeight)), b = document.createElement("canvas"); b.width = Math.max(1, Math.round(i.naturalWidth * s)); b.height = Math.max(1, Math.round(i.naturalHeight * s)); const g = b.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(i, 0, 0, b.width, b.height); ansicht = "foto"; E = { b, n: A.o.fn || 56, k: A.o.fk || 14, a: "ganz", z: 1, x: .5, y: .5 };
    O.kopf.innerHTML = `<button data-mlz aria-label="Zur Übersicht">←</button><h2>Eigenes Bild</h2>`; const seg = (n, l) => `<div class="mltabs" role="group">${l.map(([k, t]) => `<button data-mle${n}="${k}">${t}</button>`).join("")}</div>`;
    O.body.innerHTML = `<div class="mlmal mlfoto"><div class="mlb"><canvas aria-label="Vorschau"></canvas></div><p class="note"></p>${seg("a", FORMATE)}${seg("n", GRADE)}${seg("k", FARBZAHL)}<div class="btnrow"><button data-mlt="gleich">Nur verpixeln</button><button class="on" data-mlt="los">Ausmalen</button></div><p class="note">Das Foto bleibt auf deinem Gerät.</p></div>`; fotoRechnen();
  }
  function ausschnitt() {   // Kästchen-Maße und der Ausschnitt im Foto, immer innerhalb des Fotos
    const { b } = E, v = E.a === "hoch" ? 5 / 6 : E.a === "quadrat" ? 1 : kl(b.width / b.height, .34, 3), w = Math.max(2, Math.round(v >= 1 ? E.n : E.n * v)), h = Math.max(2, Math.round(v >= 1 ? E.n / v : E.n)), q = Math.min(b.width / w, b.height / h) / E.z, B = w * q, H = h * q;
    E.x = kl(E.x, B / 2 / b.width, 1 - B / 2 / b.width); E.y = kl(E.y, H / 2 / b.height, 1 - H / 2 / b.height); return { w, h, b_: B, H, l: E.x * b.width - B / 2, o: E.y * b.height - H / 2 };
  }
  function fotoRechnen(grob) {
    const r = ausschnitt(), S = E.n > 80 ? 4 : 6, c = document.createElement("canvas"); c.width = r.w * S; c.height = r.h * S; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(E.b, r.l, r.o, r.b_, r.H, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height).data, P = []; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) { let R = 0, G = 0, B = 0, a = 0; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = ((j * S + y) * c.width + i * S + x) * 4, t = d[k + 3]; R += d[k] * t; G += d[k + 1] * t; B += d[k + 2] * t; a += t; } P.push(a > S * S * 127 ? lab(R / a, G / a, B / a) : null); }   // Durchsichtiges gehört nicht zur Vorlage
    Object.assign(E, r, farben(P, E.k, r.w, grob ? 3 : 12)); fotoZeig();
  }
  // Farben zusammenfassen im Farbraum Oklab, dort entsprechen gleiche Abstände gleichen Unterschieden fürs Auge
  function lab(r, g, b) { const f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, R = f(r), G = f(g), B = f(b), l = Math.cbrt(.4122 * R + .5363 * G + .0515 * B), m = Math.cbrt(.2119 * R + .6807 * G + .1074 * B), s = Math.cbrt(.0883 * R + .2817 * G + .63 * B); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; }
  function ausLab([L, a, b]) { a *= 1.08; b *= 1.08; const l = (L + .3963 * a + .2158 * b) ** 3, m = (L - .1056 * a - .0639 * b) ** 3, s = (L - .0895 * a - 1.2915 * b) ** 3; return "#" + [4.0767 * l - 3.3077 * m + .231 * s, -1.2685 * l + 2.6098 * m - .3413 * s, -.0042 * l - .7034 * m + 1.7076 * s].map(v => { v = kl(v, 0, 1); return Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055)).toString(16).padStart(2, "0"); }).join(""); }
  function farben(P, k, w, runden) {
    const X = P.filter(Boolean), z = new Int8Array(P.length).fill(-1); if (!X.length) return { p: [], f: z }; const weit = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2, mitte = [0, 1, 2].map(i => X.reduce((s, x) => s + x[i], 0) / X.length);
    let M = [mitte]; const D = X.map(x => weit(x, mitte)); while (M.length < k) { let n = 0; D.forEach((d, i) => { if (d > D[n]) n = i; }); if (D[n] < 4e-4) break; const m = X[n]; M.push(m); X.forEach((x, i) => { D[i] = Math.min(D[i], weit(x, m)); }); }
    const nah = x => { let n = 0, d = 9; M.forEach((m, i) => { const q = weit(x, m); if (q < d) { d = q; n = i; } }); return n; };
    for (let r = 0; r < runden; r++) { const s = M.map(() => [0, 0, 0, 0]); for (const x of X) { const t = s[nah(x)]; t[0] += x[0]; t[1] += x[1]; t[2] += x[2]; t[3]++; } M = M.map((m, i) => s[i][3] ? [s[i][0] / s[i][3], s[i][1] / s[i][3], s[i][2] / s[i][3]] : m); }
    P.forEach((x, i) => { if (x) z[i] = nah(x); }); const alt = z.slice();   // einzelne Krümel in ähnlicher Farbe glätten, sonst wird Ausmalen mühsam
    alt.forEach((f, i) => { if (f < 0) return; const x = i % w, um = []; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]) if (x + a >= 0 && x + a < w) um.push(alt[i + a + b * w] ?? -1); if (um.includes(f)) return; const n = new Map(); um.forEach(q => q >= 0 && n.set(q, (n.get(q) || 0) + 1)); const [q, m] = [...n].sort((a, b) => b[1] - a[1])[0] || []; if (m >= 4 && weit(M[f], M[q]) < .02) z[i] = q; });
    const F = M.map(ausLab), zahl = new Map(); z.forEach(f => f >= 0 && zahl.set(F[f], (zahl.get(F[f]) || 0) + 1)); const p = [...zahl].sort((a, b) => b[1] - a[1]).map(x => x[0]); return { p, f: z.map(f => f < 0 ? -1 : p.indexOf(F[f])) };
  }
  function fotoZeig() {
    const C = $(".mlb canvas", O.body), r = C.parentNode.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1), s = Math.min(r.width / E.w, r.height / E.h), x0 = (r.width - E.w * s) / 2, y0 = (r.height - E.h * s) / 2, g = C.getContext("2d"); C.width = Math.round(r.width * d); C.height = Math.round(r.height * d); E.s = E.w * s / E.b_;
    const X = i => Math.round((x0 + i * s) * d), Y = j => Math.round((y0 + j * s) * d); g.fillStyle = PAPIER; g.fillRect(X(0), Y(0), X(E.w) - X(0), Y(E.h) - Y(0)); E.f.forEach((f, i) => { if (f < 0) return; const x = i % E.w, y = i / E.w | 0; g.fillStyle = E.p[f]; g.fillRect(X(x), Y(y), X(x + 1) - X(x), Y(y + 1) - Y(y)); });
    for (const k of "ank") O.body.querySelectorAll(`[data-mle${k}]`).forEach(b => { const an = b.dataset["mle" + k] === String(E[k]); b.classList.toggle("on", an); b.setAttribute("aria-pressed", an); }); $(".mlfoto .note", O.body).textContent = `${E.w} × ${E.h} Kästchen · mit den Fingern verschieben`;
  }
  let fraf = 0; const fotoBald = () => { fraf ||= requestAnimationFrame(() => { fraf = 0; if (ansicht === "foto") fotoRechnen(true); }); };
  function fotoFertig(gemalt) {
    if (!E.p.length) { O.sag("Auf diesem Ausschnitt ist nichts zu sehen"); return; } const e = { i: Date.now().toString(36), v: "eigen", n: E.n, w: E.w, h: E.h, vp: E.p, vd: Array.from(E.f, f => f < 0 ? "." : ABC[f]).join("") }, v = eigeneVorlage(e), c = new Uint16Array(e.w * e.h); E = null;
    if (gemalt) v.z.forEach((f, i) => { c[i] = f + 1; }); auf({ e, w: e.w, h: e.h, c, p: gemalt ? [...v.p] : [], v }); if (gemalt) { B.neu = true; fertig(); }
  }

  // ---------- Malen ----------
  function auf(b) {
    B = b; ansicht = "malen"; B.zur = []; B.wieder = []; B.werk = "stift"; B.hand = null; B.dick ??= 1; B.tab = B.v ? "vorlage" : "kraft"; B.f = B.v ? B.v.p[0] : FARBEN.kraft[1][3]; if (B.M) B.f = FARBEN.kraft[1][10]; B.fertig = B.v ? stand(B).n === stand(B).von : false; B.z = 1; B.x = B.y = 0;
    O.kopf.innerHTML = `<button data-mlz aria-label="Zur Übersicht">←</button><h2>${titel(B.e)}</h2><button class="mlteil" data-mlt="teilen">${O.zi("teilen")}Fertig</button>`;
    O.body.innerHTML = `<div class="mlmal">${B.v ? `<div class="mlstand"><div class="mlbalk"></div><b></b></div>` : ""}<div class="mlb"><canvas aria-label="Leinwand"></canvas><div class="mlnah" hidden><button class="mlganz" data-mlt="ganz">${Z.ganz}Ganzes Bild</button><button class="mlganz" data-mlt="hand" aria-label="Bewegen" aria-pressed="false">${Z.hand}</button></div></div>${B.M ? `<div class="mldick" role="group" aria-label="Wie dick?">${DICKE.map(([t, d], i) => `<button data-mld="${i}" aria-label="${t}"><i style="--d:${[5, 12, 24][i]}px"></i></button>`).join("")}</div>` : ""}
      <div class="mltabs">${[...(B.v ? [["vorlage", "Vorlage"]] : []), ...Object.entries(FARBEN).map(([k, [t]]) => [k, t]), ["eigen", "Eigene"]].map(([k, t]) => `<button data-mlf="${k}">${t}</button>`).join("")}<button class="mltr" data-mlf="tropf" aria-label="Gesammelte Farben">${Z.tropf}</button></div><div class="mlp"></div>
      <div class="mlw">${[["stift", B.M ? "Pinsel" : "Stift"], ["fuell", "Füllen"], ["radier", "Radierer"], ["zurueck", "Zurück"], ["vor", "Wieder"]].map(([k, t]) => `<button data-mlt="${k}">${B.M && k === "stift" ? Z.pinsel : Z[k]}<span>${t}</span></button>`).join("")}${B.v ? `<button data-mlt="zahlen"><b>123</b><span>Zahlen</span></button>` : ""}</div></div>`;
    palette(); knoepfe(); messen(); hinweis();
  }
  function palette() {
    const P = $(".mlp", O.body); O.body.querySelectorAll("[data-mlf]").forEach(b => { const an = b.dataset.mlf === B.tab; b.classList.toggle("on", an); b.setAttribute("aria-pressed", an); });
    if (B.tab === "eigen") {
      B.hsv ||= zuHsv(B.f);
      P.innerHTML = `<div class="mlmix"><div class="mlfeld" tabindex="0" role="slider" aria-label="Kraft und Helligkeit"><i></i></div><div class="mlton"><i></i><input type="range" data-mlr="h" min="0" max="359" value="${Math.round(B.hsv[0])}" aria-label="Farbton"></div></div><div class="mlfa">${A.f.map(knopf).join("") || `<small>Über das Feld ziehen, dann malen. Deine letzten Farben bleiben hier.</small>`}</div>`; mischZeig();
    } else if (B.tab === "tropf") {
      const l = O.farben(), e = l.find(x => x.f === B.f), t = document.createElement("span"); if (e) { const b = document.createElement("b"); b.textContent = e.f; t.append(b, e.a ? ` ${e.a}` : ""); } else t.textContent = l.length ? "Farbe antippen, dann malen" : "Noch leer. Hol dir Farben von Plakaten oder aus dem Raum";
      P.innerHTML = `<div class="mlges">${e ? `<button data-mlg="kopie" aria-label="Farbcode kopieren" data-help="Farbcode kopieren">${Z.kopie}</button><button data-mlg="weg" aria-label="Farbe entfernen" data-help="Farbe aus der Sammlung entfernen">${O.zi("muell")}</button>` : ""}</div><div class="mlfa mlgfa${l.length > 13 ? " voll" : ""}"><button class="mlhol" data-mlg="hol" aria-label="Farbtropfen holen">${Z.tropf}</button>${l.map((x, i) => knopf(x.f, i)).join("")}</div>`; $(".mlges", P).prepend(t);
    } else P.innerHTML = `<div class="mlfa${B.tab === "vorlage" && B.v.p.length > 14 ? " voll" : ""}">${(B.tab === "vorlage" ? B.v.p : FARBEN[B.tab][1]).map(knopf).join("")}</div>`;
    farbZeig();
  }
  const knopf = (f, i) => `<button data-mlc="${f}" style="background:${f};color:${hell(f) ? "#14141c" : "#fff"}" aria-label="Farbe ${i + 1}"></button>`;
  // Farbfeld: nach rechts kräftiger, nach oben heller. Gemerkt wird [Farbton, Kraft, Helle], sonst springt der Ring bei Schwarz und Grau
  const zuHsv = f => { const [h, s, l] = zuHsl(f), v = l + s * Math.min(l, 1 - l); return [h, v ? 2 * (1 - l / v) : 0, v]; }, vonHsv = ([h, s, v]) => { const l = v * (1 - s / 2), m = Math.min(l, 1 - l); return vonHsl(h, m ? (v - l) / m : 0, l); };
  function mischZeig() { const [h, s, v] = B.hsv, P = $(".mlmix", O.body); if (!P) return; P.style.setProperty("--mh", vonHsl(h, 1, .5)); P.style.setProperty("--mf", vonHsv(B.hsv)); const F = $(".mlfeld", P); F.style.setProperty("--x", s * 100 + "%"); F.style.setProperty("--y", (1 - v) * 100 + "%"); F.setAttribute("aria-valuenow", Math.round(v * 100)); F.setAttribute("aria-valuetext", `Kraft ${Math.round(s * 100)}, Helligkeit ${Math.round(v * 100)}`); }
  function mischen() { B.f = vonHsv(B.hsv); if (B.hand || B.werk === "radier") { B.hand = null; if (B.werk === "radier") B.werk = "stift"; knoepfe(); } mischZeig(); farbZeig(); zeichnen(); }
  let fzug = null;   // Finger auf dem Farbfeld
  function feldZug(e) { const r = fzug.F.getBoundingClientRect(); B.hsv = [B.hsv[0], kl((e.clientX - r.left) / r.width, 0, 1), 1 - kl((e.clientY - r.top) / r.height, 0, 1)]; mischen(); }
  function feldTaste(e) { const F = e.target.closest?.(".mlfeld"), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!F || !d) return; e.preventDefault(); B.hsv = [B.hsv[0], kl(B.hsv[1] + d[0] * .04, 0, 1), kl(B.hsv[2] + d[1] * .04, 0, 1)]; mischen(); }
  function dickZeig() { O.body.querySelectorAll("[data-mld]").forEach((b, i) => { b.classList.toggle("on", i === B.dick); b.setAttribute("aria-pressed", i === B.dick); b.style.setProperty("--f", B.werk === "radier" ? PAPIER : B.f); }); }
  function farbZeig() {   // gewählte Farbe, Haken bei fertigen, Zahlen
    if (B.M) dickZeig(); const S = B.v && stand(B); O.body.querySelectorAll("[data-mlc]").forEach((b, i) => { const an = b.dataset.mlc === B.f && B.werk !== "radier" && !B.hand; b.classList.toggle("on", an); b.setAttribute("aria-pressed", an); if (B.tab === "vorlage") { const voll = S.da[i] === S.alle[i]; b.innerHTML = !S.alle[i] ? "" : voll ? Z.haken : A.o.zahlen ? i + 1 : ""; b.hidden = !S.alle[i]; b.setAttribute("aria-label", `Farbe ${i + 1}, ${voll ? "fertig" : `noch ${S.alle[i] - S.da[i]}`}`); } });
    if (!S) return; $(".mlbalk", O.body).innerHTML = B.v.p.map((f, i) => S.alle[i] ? `<i style="flex:${S.alle[i]};--f:${f};--v:${(S.da[i] / S.alle[i] * 100).toFixed(1)}%"></i>` : "").join(""); $(".mlstand b", O.body).textContent = S.n === S.von ? "Fertig" : `${S.n} von ${S.von}`;
  }
  function knoepfe() {
    const H = $("[data-mlt=hand]", O.body); H.classList.toggle("on", !!B.hand); H.setAttribute("aria-pressed", !!B.hand);
    O.body.querySelectorAll(".mlw [data-mlt]").forEach(b => { const k = b.dataset.mlt, an = k === "zahlen" ? A.o.zahlen : k === B.werk && !B.hand; if (k === "zurueck") b.disabled = !B.zur.length; else if (k === "vor") b.disabled = !B.wieder.length; else { b.classList.toggle("on", !!an); b.setAttribute("aria-pressed", !!an); } });
  }
  function messen() { const C = $(".mlb canvas", O.body); if (!C) return; const r = C.parentNode.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); B.W = r.width; B.H = r.height; C.width = Math.round(r.width * d); C.height = Math.round(r.height * d); B.d = d; B.s0 = Math.min(r.width / B.w, r.height / B.h); halten(); zeichnen(); }
  const hoechstZ = () => B.M ? 8 : Math.max(1, 64 / B.s0);
  function halten() {   // Vergrößerung und Lage in Grenzen: Das Bild bleibt immer im Blick
    B.z = kl(B.z, 1, hoechstZ()); const s = B.s0 * B.z, mx = Math.max(0, (B.w * s - B.W) / 2), my = Math.max(0, (B.h * s - B.H) / 2) + (B.z > 1.05 ? 64 : 0); B.x = kl(B.x, -mx, mx); B.y = kl(B.y, -my, my); const g = $(".mlnah", O.body); if (g) g.hidden = B.z < 1.05; if (B.hand && B.z < 1.05) { B.hand = null; knoepfe(); farbZeig(); }
  }
  const lage = () => { const s = B.s0 * B.z; return [B.W / 2 + B.x - B.w * s / 2, B.H / 2 + B.y - B.h * s / 2, s]; };
  const zeichnen = () => { if (!raf) raf = requestAnimationFrame(bild); };
  function bild(t) {
    raf = 0; const C = ansicht === "malen" && $(".mlb canvas", O.body); if (!C) return; const g = C.getContext("2d"), [x0, y0, s] = lage(), d = B.d, X = i => Math.round((x0 + i * s) * d), Y = j => Math.round((y0 + j * s) * d);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, C.width, C.height); g.fillStyle = PAPIER; g.fillRect(X(0), Y(0), X(B.w) - X(0), Y(B.h) - Y(0)); if (B.M) { g.imageSmoothingQuality = "high"; g.drawImage(B.M, X(0), Y(0), X(B.w) - X(0), Y(B.h) - Y(0)); return; }
    const i0 = Math.max(0, Math.floor(-x0 / s)), i1 = Math.min(B.w, Math.ceil((B.W - x0) / s)), j0 = Math.max(0, Math.floor(-y0 / s)), j1 = Math.min(B.h, Math.ceil((B.H - y0) / s)), zahl = A.o.zahlen && s >= 9, L = Math.max(1, Math.round(d * .5)), w = B.welle ? (t - B.welle) / 1100 : 2;
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = `600 ${s * d * .5}px system-ui, sans-serif`;
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const k = j * B.w + i, x = X(i), y = Y(j), b = X(i + 1) - x, h = Y(j + 1) - y, c = B.c[k], v = B.v ? B.v.z[k] : -1;
      if (c) { g.fillStyle = B.p[c - 1]; g.fillRect(x, y, b, h); if (w < 1) { const q = 1 - Math.abs((i / B.w + j / B.h) / 2 * 1.3 - w * 1.6 + .15) * 7; if (q > 0) { g.fillStyle = `rgba(255,255,255,${q * .7})`; g.fillRect(x, y, b, h); } } continue; }
      if (v >= 0) { const an = B.v.p[v] === B.f && B.werk !== "radier"; g.globalAlpha = A.o.zahlen ? an ? .4 : .13 : an ? .62 : .3; g.fillStyle = B.v.p[v]; g.fillRect(x, y, b, h); g.globalAlpha = 1; if (s > 5) { g.fillStyle = "#1b1a2838"; g.fillRect(x, y, b, L); g.fillRect(x, y, L, h); g.fillRect(x, y + h, b, L); g.fillRect(x + b, y, L, h); }
        if (zahl) { g.fillStyle = an ? "#14141c" : "#14141c99"; g.fillText(v + 1, x + b / 2, y + h * .54); } else if (an) { g.fillStyle = "#14141c66"; const q = Math.max(1, b * .16); g.fillRect(x + (b - q) / 2, y + (h - q) / 2, q, q); } }
      else if (!B.v || s > 13) { g.fillStyle = "#1b1a2814"; g.fillRect(x, y, b, L); g.fillRect(x, y, L, h); }
    }
    if (w < 1) zeichnen(); else B.welle = 0;
  }
  const feld = (px, py) => { const r = $(".mlb canvas", O.body).getBoundingClientRect(), [x0, y0, s] = lage(), i = Math.floor((px - r.left - x0) / s), j = Math.floor((py - r.top - y0) / s); return [i, j]; };
  const nummer = f => { let n = B.p.indexOf(f) + 1; if (!n) { B.p.push(f); n = B.p.length; } return n; };
  function setzen(i, j) { if (i < 0 || j < 0 || i >= B.w || j >= B.h) return; const n = B.werk === "radier" ? 0 : nummer(B.f), k = j * B.w + i; if (B.c[k] !== n) { B.c[k] = n; B.zug.neu = true; } }
  function strich(a, b) { const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1); for (let q = 0; q <= n; q++) setzen(Math.round(a[0] + (b[0] - a[0]) * q / n), Math.round(a[1] + (b[1] - a[1]) * q / n)); }
  function fuellen(i, j) {   // zusammenhängende Fläche mit gleicher Farbe, bei Vorlagen auch mit gleicher Vorlagenfarbe
    if (i < 0 || j < 0 || i >= B.w || j >= B.h) return; const k = j * B.w + i, c = B.c[k], v = B.v ? B.v.z[k] : 0, n = nummer(B.f); if (c === n) return; const l = [k], da = new Uint8Array(B.c.length); da[k] = 1;
    while (l.length) { const q = l.pop(), x = q % B.w; B.c[q] = n; for (const [m, ok] of [[q - 1, x > 0], [q + 1, x < B.w - 1], [q - B.w, q >= B.w], [q + B.w, q < B.c.length - B.w]]) if (ok && !da[m] && B.c[m] === c && (!B.v || B.v.z[m] === v)) { da[m] = 1; l.push(m); } } B.zug.neu = true;
  }
  // Pinsel: im Laufen Stück für Stück, am Ende einmal sauber in einem Zug. Zum Zurücknehmen wird nur das veränderte Rechteck gemerkt
  const punkt = (px, py) => { const r = $(".mlb canvas", O.body).getBoundingClientRect(), [x0, y0, s] = lage(); return [(px - r.left - x0) / s, (py - r.top - y0) / s].map(v => Math.round(kl(v, -400, 1200) * 2) / 2); };
  function pinselAn(p) {
    if (B.lang > 25e4) { O.sag("Dieses Blatt ist voll. Fang ein neues an"); return; } if (B.werk === "fuell" && (p[0] < 0 || p[1] < 0 || p[0] >= B.w || p[1] >= B.h)) return;
    B.R.getContext("2d").drawImage(B.M, 0, 0); B.zug = { x: { t: { fuell: "f", radier: "r" }[B.werk] || "s", d: B.dick, f: B.f, p: [p] }, m: p }; if (B.werk !== "fuell") ziehen(B.M, B.zug.x); zeichnen();
  }
  function pinselZug(p) {
    const z = B.zug, l = z.x.p.at(-1), g = B.M.getContext("2d"); if (Math.hypot(p[0] - l[0], p[1] - l[1]) < Math.max(1, 3 / B.z)) return; const m = [(l[0] + p[0]) / 2, (l[1] + p[1]) / 2];
    g.beginPath(); g.moveTo(...z.m); g.quadraticCurveTo(...l, ...m); g.stroke(); z.m = m; z.x.p.push(p);
  }
  function pinselAus() {
    const { x } = B.zug; B.zug = null; B.M.getContext("2d").drawImage(B.R, 0, 0); const a = ziehen(B.M, x); zeichnen(); if (!a) return;
    const l = kl(Math.floor(a[0]), 0, B.w), o = kl(Math.floor(a[1]), 0, B.h), b = kl(Math.ceil(a[2]), 0, B.w) - l, h = kl(Math.ceil(a[3]), 0, B.h) - o; if (b < 1 || h < 1) return;
    B.zur.push({ x: l, y: o, d: B.R.getContext("2d").getImageData(l, o, b, h) }); if (B.zur.length > 40) B.zur.shift(); B.wieder = []; B.l.push(x); return true;
  }
  function gross(M, i, j, farbe) {   // Fläche füllen. Am weichen Rand der Striche wird anteilig gemischt, sonst bleibt ein Saum oder es gibt Treppchen
    const [W, H] = BLATT; if (i < 0 || j < 0 || i >= W || j >= H) return null; const g = M.getContext("2d"), D = g.getImageData(0, 0, W, H), q = D.data, alt = q.slice(), k = (j * W + i) * 4, [r0, g0, b0] = alt.slice(k, k + 3), f = rgb(farbe);
    if (f[0] === r0 && f[1] === g0 && f[2] === b0) return null; const weg = n => Math.max(Math.abs(alt[n * 4] - r0), Math.abs(alt[n * 4 + 1] - g0), Math.abs(alt[n * 4 + 2] - b0)), da = new Uint8Array(W * H), l = [j * W + i], rand = [[], []]; da[l[0]] = 1; let n, x0 = i, x1 = i, y0 = j, y1 = j;
    const um = (n, fn) => { const x = n % W; if (x > 0) fn(n - 1); if (x < W - 1) fn(n + 1); if (n >= W) fn(n - W); if (n < da.length - W) fn(n + W); };
    while ((n = l.pop()) !== undefined) { const x = n % W, y = n / W | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; q[n * 4] = f[0]; q[n * 4 + 1] = f[1]; q[n * 4 + 2] = f[2]; um(n, m => { if (da[m]) return; if (weg(m) < 7) { da[m] = 1; l.push(m); } else { da[m] = 2; rand[0].push(m); } }); }
    for (const n of rand[0]) um(n, m => { if (!da[m]) { da[m] = 3; rand[1].push(m); } });
    for (const n of rand.flat()) { const x = n % W, y = n / W | 0; let w = 1; for (let v = Math.max(0, y - 2); v <= Math.min(H - 1, y + 2); v++) for (let u = Math.max(0, x - 2); u <= Math.min(W - 1, x + 2); u++) w = Math.max(w, weg(v * W + u)); const a = 1 - weg(n) / w; for (let c = 0; c < 3; c++) q[n * 4 + c] = alt[n * 4 + c] + a * (f[c] - alt[k + c]); }
    g.putImageData(D, 0, 0); return [x0 - 3, y0 - 3, x1 + 4, y1 + 4];
  }
  function gemalt() {   // Zug ist fertig: merken, sichern, prüfen
    const z = B.zug; if (B.M) { if (!pinselAus()) return; } else { B.zug = null; if (!z?.neu) return; B.zur.push(z.alt); } if (B.zur.length > 80) B.zur.shift(); B.wieder = []; if (B.tab === "eigen" && B.werk !== "radier") { A.f = [B.f, ...A.f.filter(f => f !== B.f)].slice(0, 7); palette(); } geaendert();
  }
  function geaendert() {
    B.neu = true; sichern(); knoepfe(); farbZeig(); zeichnen(); if (!B.v) return; const S = stand(B), voll = S.n === S.von;
    if (voll && !B.fertig) { O.fertig(); if (!O.rm()) B.welle = performance.now(); B.z = 1; halten(); zeichnen(); O.sag("Fertig! Oben kannst du dein Bild teilen oder in den Raum stellen"); } B.fertig = voll; $(".mlteil", O.kopf).classList.toggle("on", voll);
  }
  function rueck(von, zu) { if (!von.length) return; if (B.M) { const a = von.pop(), g = B.M.getContext("2d"); zu.push({ x: a.x, y: a.y, l: a.l ? null : B.l.pop(), d: g.getImageData(a.x, a.y, a.d.width, a.d.height) }); if (a.l) B.l.push(a.l); g.putImageData(a.d, a.x, a.y); O.tipp(); geaendert(); return; } zu.push(B.c.slice()); B.c = von.pop(); O.tipp(); geaendert(); }
  function hinweis() {   // Gesten kurz zeigen, sonst findet sie niemand
    if (B.v) $(".mlteil", O.kopf).classList.toggle("on", B.fertig); if (A.o.wink) return; A.o.wink = 1; schreib(); const f = document.createElement("div"); f.className = "mbfinger"; f.innerHTML = "<i></i><i></i><b>Ein Finger malt<br>Zwei Finger vergrößern</b>"; $(".mlb", O.body).append(f); setTimeout(() => f.remove(), 3500);
  }

  // Ein Finger malt, zwei vergrößern und verschieben
  const F = new Map(); let griff = null;
  const zwei = () => { const [a, b] = [...F.values()]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])) }; };
  function runter(e) {
    if (ansicht !== "malen" && ansicht !== "foto" || !e.target.closest(".mlb canvas") || e.button > 0) return; e.preventDefault(); $(".mbfinger", O.body)?.remove(); F.set(e.pointerId, [e.clientX, e.clientY]); try { e.target.setPointerCapture(e.pointerId); } catch {}
    if (ansicht === "foto") { fotoGriff(); return; }
    if (F.size === 2) { if (B.zug) { if (B.M) B.M.getContext("2d").drawImage(B.R, 0, 0); else B.c = B.zug.alt; B.zug = null; zeichnen(); } griff = { ...zwei(), z: B.z, bx: B.x, by: B.y }; return; } if (F.size > 2 || griff) return; if (B.hand) { B.hand = { x: e.clientX, y: e.clientY, bx: B.x, by: B.y }; return; }
    if (B.M) { pinselAn(punkt(e.clientX, e.clientY)); return; }
    B.zug = { alt: B.c.slice(), neu: false }; const p = feld(e.clientX, e.clientY); if (B.werk === "fuell") fuellen(...p); else setzen(...p); B.zug.p = p; zeichnen();
  }
  function bewegt(e) {
    if (!F.has(e.pointerId)) return; F.set(e.pointerId, [e.clientX, e.clientY]);
    if (ansicht === "foto") { const n = fotoMitte(); E.z = kl(griff.z * n.d / griff.d, 1, 8); E.x = griff.ex - (n.x - griff.x) / (E.s * E.b.width); E.y = griff.ey - (n.y - griff.y) / (E.s * E.b.height); fotoBald(); return; }
    if (griff && F.size === 2) { const n = zwei(), r = $(".mlb canvas", O.body).getBoundingClientRect(); B.z = kl(griff.z * n.d / griff.d, 1, hoechstZ()); const q = B.z / griff.z, mx = r.left + r.width / 2, my = r.top + r.height / 2; B.x = n.x - mx - (griff.x - mx - griff.bx) * q; B.y = n.y - my - (griff.y - my - griff.by) * q; halten(); zeichnen(); return; }
    if (B?.hand && !griff) { B.x = B.hand.bx + e.clientX - B.hand.x; B.y = B.hand.by + e.clientY - B.hand.y; halten(); zeichnen(); return; }
    if (!B?.zug || B.werk === "fuell") return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { if (B.M) { pinselZug(punkt(q.clientX, q.clientY)); continue; } const p = feld(q.clientX, q.clientY); if (p[0] !== B.zug.p[0] || p[1] !== B.zug.p[1]) { strich(B.zug.p, p); B.zug.p = p; } } zeichnen();
  }
  const fotoMitte = () => F.size > 1 ? zwei() : { x: [...F.values()][0][0], y: [...F.values()][0][1], d: 1 }, fotoGriff = () => { griff = { ...fotoMitte(), z: E.z, ex: E.x, ey: E.y }; };
  function hoch(e) { if (!F.delete(e.pointerId)) return; if (ansicht === "foto") { if (F.size) fotoGriff(); else { griff = null; fotoRechnen(); } return; } if (!F.size) { griff = null; if (B?.zug) gemalt(); } }
  function rad(e) { if (ansicht === "foto" && e.target.closest(".mlb")) { e.preventDefault(); E.z = kl(E.z * Math.exp(-e.deltaY * .002), 1, 8); fotoBald(); return; } if (ansicht !== "malen" || !e.target.closest(".mlb")) return; e.preventDefault(); const r = $(".mlb canvas", O.body).getBoundingClientRect(), a = B.z, mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2; B.z = kl(a * Math.exp(-e.deltaY * .002), 1, hoechstZ()); B.x = mx - (mx - B.x) * B.z / a; B.y = my - (my - B.y) * B.z / a; halten(); zeichnen(); }

  // ---------- Fertig: teilen, speichern, in den Raum stellen ----------
  let T = null;
  function fertig() {
    sichern(true); if (!A.l.includes(B.e)) { O.sag(B.M ? "Male zuerst etwas" : "Male zuerst ein paar Kästchen"); return; } ansicht = "fertig"; T = { art: "staf", c: {} };
    O.kopf.innerHTML = `<button data-mlz aria-label="Weitermalen">←</button><h2>${titel(B.e)}</h2>`;
    O.body.innerHTML = `<div class="mlfertig"><div class="seg" role="group" aria-label="Was teilen?"><button data-mla="staf">Auf der Staffelei</button><button data-mla="nur">Nur das Bild</button></div><div class="mlvor"><span class="note">Einen Moment …</span></div>
      <div class="btnrow"><button class="on" data-mlt="senden">${O.zi("teilen")}Teilen</button><button data-mlt="laden">Speichern</button></div><div class="btnrow"><button data-mlt="raum">${O.zi("stern")}<span></span></button><button data-mlt="weg">${O.zi("muell")}Löschen</button></div></div>`; art("staf"); raumKnopf();
  }
  const raumKnopf = () => { const b = $("[data-mlt=raum]", O.body); b.classList.toggle("on", !!B.e.s); b.setAttribute("aria-pressed", !!B.e.s); $("span", b).textContent = B.e.s ? "Steht im Raum" : "In den Raum stellen"; };
  async function art(k) {
    T.art = k; O.body.querySelectorAll("[data-mla]").forEach(b => { b.classList.toggle("on", b.dataset.mla === k); b.setAttribute("aria-pressed", b.dataset.mla === k); }); const t = T; t.c[k] ||= k === "nur" ? nurBild(B) : staffelei(B); const c = await t.c[k]; if (T !== t || t.art !== k || ansicht !== "fertig") return; $(".mlvor", O.body).replaceChildren(c);
  }
  function nurBild(B) { const s = B.M ? 1.5 : Math.max(4, Math.floor(1200 / Math.max(B.w, B.h))), c = document.createElement("canvas"); c.width = B.w * s; c.height = B.h * s; const g = c.getContext("2d"); g.fillStyle = PAPIER; g.fillRect(0, 0, c.width, c.height); malen(g, B, 0, 0, s, 0); return c; }
  async function staffelei(B) {
    const W = 1080, H = 1350, c = document.createElement("canvas"), g = c.getContext("2d"); c.width = W; c.height = H; g.fillStyle = "#2a2138"; g.fillRect(0, 0, W, H);
    const R = await raumFoto(), f = Math.max(W / R.width, H / R.height) * 1.02, k = document.createElement("canvas"), q = 5;   // weich: klein rechnen und wieder groß, das kann jeder Browser
    k.width = Math.round(W / q); k.height = Math.round(H / q); const kg = k.getContext("2d"); kg.imageSmoothingQuality = "high"; kg.drawImage(R, (k.width - R.width * f / q) / 2, (k.height - R.height * f / q) / 2, R.width * f / q, R.height * f / q); g.imageSmoothingQuality = "high"; g.drawImage(k, 0, 0, W, H);
    if ("filter" in g) { g.filter = "blur(4px)"; g.drawImage(k, -8, -8, W + 16, H + 16); g.filter = "none"; }
    const v = g.createRadialGradient(W / 2, H * .45, W * .3, W / 2, H * .5, H * .75); v.addColorStop(0, "#0000"); v.addColorStop(1, "#0b081699"); g.fillStyle = v; g.fillRect(0, 0, W, H);
    const s = Math.min(640 / B.w, 700 / B.h), w = B.w * s, h = B.h * s, mx = W / 2, u = 960, l = mx - w / 2, o = u - h;   // u = Unterkante der Leinwand
    g.save(); g.filter = "filter" in g ? "blur(14px)" : "none"; g.fillStyle = "#0007"; g.beginPath(); g.ellipse(mx, 1283, 330, 26, 0, 0, 7); g.fill(); g.restore();
    const holz = (x1, y1, x2, y2, b) => { const a = Math.atan2(y2 - y1, x2 - x1), n = Math.hypot(x2 - x1, y2 - y1); g.save(); g.translate(x1, y1); g.rotate(a); const m = g.createLinearGradient(0, -b / 2, 0, b / 2); m.addColorStop(0, "#7d4f2c"); m.addColorStop(.45, "#c08a56"); m.addColorStop(1, "#e0ae78"); g.fillStyle = m; g.beginPath(); g.roundRect ? g.roundRect(0, -b / 2, n, b, b * .35) : g.rect(0, -b / 2, n, b); g.fill(); g.restore(); };
    holz(mx, o - 60, mx + 10, 1225, 20); holz(mx - 24, o - 90, mx - 300, 1290, 26); holz(mx + 24, o - 90, mx + 300, 1290, 26); holz(mx - 205, 1100, mx + 205, 1100, 18);
    g.save(); g.shadowColor = "#000a"; g.shadowBlur = 40; g.shadowOffsetY = 14; g.fillStyle = "#d9d3c4"; g.fillRect(l, o, w, h); g.restore(); g.fillStyle = PAPIER; g.fillRect(l, o, w, h); malen(g, B, l, o, s, 0); g.fillStyle = "#0000001f"; g.fillRect(l + w - 5, o, 5, h); g.fillRect(l, u - 5, w, 5); g.fillStyle = "#ffffff80"; g.fillRect(l, o, w, 3);
    g.save(); g.shadowColor = "#0008"; g.shadowBlur = 12; g.shadowOffsetY = 6; const br = Math.max(300, w / 2 + 40); holz(mx - br, u + 14, mx + br, u + 14, 34); holz(mx, o - 26, mx, o + 14, 58); g.restore(); return c;
  }
  // Der eigene Raum als Bild: eine Kopie samt Stilen in ein SVG, alle Bilder eingebettet. Klappt das nicht, das leere Zimmer
  const BILDER = new Map(), alsText = u => { if (!BILDER.has(u)) BILDER.set(u, fetch(u, { mode: "cors" }).then(r => r.ok ? r.blob() : Promise.reject()).then(b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); })).catch(() => { BILDER.delete(u); return ""; })); return BILDER.get(u); };
  const bildAus = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  async function raumFoto() {
    const X = O.raum(); try {
      if (!X?.offsetWidth) throw 0; const W = X.offsetWidth, H = X.offsetHeight, K = X.cloneNode(true), alt = [...X.querySelectorAll("canvas")];
      [...K.querySelectorAll("canvas")].forEach((c, i) => { const a = alt[i], s = getComputedStyle(a), b = document.createElement("img"); b.className = c.className; try { b.src = a.width && a.height ? a.toDataURL() : ""; } catch { } if (!b.getAttribute("src")) { c.remove(); return; } b.style.cssText = c.style.cssText; for (const p of ["position", "left", "top", "bottom", "width", "height", "transform", "transform-origin", "translate", "opacity", "mix-blend-mode", "clip-path"]) b.style.setProperty(p, s.getPropertyValue(p)); c.replaceWith(b); });
      K.querySelectorAll(".petsay, .rmstaf, .rmtuk, .rmscharf, .rgl, script, iframe, [hidden]").forEach(e => e.remove());
      const vars = {}; for (let e = X.parentElement; e; e = e.parentElement) for (const p of e.style) if (p.startsWith("--")) vars[p] ??= e.style.getPropertyValue(p);
      const ein = async t => { const l = [...new Set([...t.matchAll(/url\((["']?)([^"')]+)\1\)/g)].map(m => m[2]).filter(u => !/^(data:|#)/.test(u)))], d = await Promise.all(l.map(alsText)); l.forEach((u, i) => { t = t.replaceAll(u, d[i] || "data:,"); }); return t; };
      await Promise.all([...K.querySelectorAll("[style]"), K].map(async e => { const s = e.getAttribute("style"); if (s && s.includes("url(")) e.setAttribute("style", await ein(s)); })); await Promise.all([...K.querySelectorAll("img")].map(async e => { const s = e.getAttribute("src") || ""; if (s.startsWith("data:")) return; const d = await alsText(s); d ? e.setAttribute("src", d) : e.remove(); }));
      const defs = [...new Set([...K.querySelectorAll("use")].map(u => u.getAttribute("href") || u.getAttribute("xlink:href")))].map(q => q?.startsWith("#") && !K.querySelector(q) && document.querySelector(q)).filter(Boolean), sv = defs.length ? `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute">${defs.map(d => new XMLSerializer().serializeToString(d)).join("")}</svg>` : "";
      const css = [...document.querySelectorAll("style")].map(s => s.textContent).join("\n").replaceAll("]]>", ""), h = document.createElement("div"); for (const [k, w] of Object.entries(vars)) h.style.setProperty(k, await ein(w)); h.style.width = W + "px"; h.style.height = H + "px"; h.style.overflow = "hidden"; h.append(K);
      const text = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${Math.round(1000 * H / W)}" viewBox="0 0 ${W} ${H}"><style><![CDATA[${css}\n*, *::before, *::after { animation: none !important; transition: none !important; }]]></style>${sv}<foreignObject width="${W}" height="${H}">${new XMLSerializer().serializeToString(h)}</foreignObject></svg>`, i = await bildAus("data:image/svg+xml;charset=utf-8," + encodeURIComponent(text));
      const c = document.createElement("canvas"); c.width = 1000; c.height = Math.round(1000 * H / W); const g = c.getContext("2d"); g.drawImage(i, 0, 0, c.width, c.height); await new Promise(r => setTimeout(r, 120)); g.drawImage(i, 0, 0, c.width, c.height); const p = g.getImageData(c.width / 2, c.height * .9, 1, 1).data; if (!p[3]) throw 0; T && (T.raum = "eigen"); return c;   // zweimal: Eingebettete Bilder sind beim ersten Mal nicht immer schon da
    } catch { T && (T.raum = "leer"); return bildAus(O.zimmer()); }
  }
  async function hinaus(teilen) { const t = T, k = t.art, c = await t.c[k], b = await new Promise(r => c.toBlob(r, "image/png")), n = `${titel(B.e).toLowerCase().replace(/[^a-zäöüß]+/g, "-")}-gemalt.png`; if (b) teilen ? O.teile(b, n) : O.lade(b, n); }
  async function weg() { const e = B.e; if (!await O.loeschen(titel(e), B.M ? Math.max(1, B.l.length) : e.v ? stand(B).n : B.c.filter(Boolean).length, !!B.M)) return; A.l = A.l.filter(x => x !== e); schreib(); B = null; start(); O.raumNeu(); }

  function klick(e) {
    const q = s => e.target.closest(s), t = q("[data-mlt]")?.dataset.mlt, v = q("[data-mlv]"), b = q("[data-mle]"), s = q("[data-mls]"), f = q("[data-mlf]"), c = q("[data-mlc]"), a = q("[data-mla]"), k = q("[data-mld]"), E3 = q("[data-mlea], [data-mlen], [data-mlek]"); if (E3 || k || t || v || b || s || f || c || a) O.tipp();
    const G = q("[data-mlg]")?.dataset.mlg; if (G) { O.tipp(); if (G === "hol") O.tropfen(); else if (G === "weg") { const f = B.f; O.farbeWeg(f); window.MALEN.farbenNeu(); } else navigator.clipboard?.writeText(B.f).then(() => O.sag(`${B.f} kopiert`), () => O.sag("Kopieren ging nicht")); return; }
    if (q("[data-mlz]")) { O.tipp(); zurueck(); } else if (s) { A.o.n = +s.dataset.mls; schreib(); const y = O.body.scrollTop; start(); O.body.scrollTop = y; }
    else if (v) { if (A.l.length >= HOECHST) { O.sag(`Es passen ${HOECHST} Bilder hinein. Lösch erst eins unter „Meine Bilder“`); return; } auf(neu(v.dataset.mlv, A.o.n)); } else if (E3) { const x = E3.dataset; if (x.mlea) { E.a = x.mlea; E.z = 1; E.x = E.y = .5; } else if (x.mlen) A.o.fn = E.n = +x.mlen; else A.o.fk = E.k = +x.mlek; schreib(); fotoRechnen(); } else if (t === "foto") fotoHolen(); else if (t === "los" || t === "gleich") fotoFertig(t === "gleich"); else if (k) { B.dick = +k.dataset.mld; B.hand = null; if (B.werk === "fuell") B.werk = "stift"; knoepfe(); farbZeig(); }
    else if (b && A.l[b.dataset.mle].b) { const x = neuPinsel(A.l[b.dataset.mle]); x ? auf(x) : O.sag("Dieses Bild lässt sich nicht öffnen"); }
    else if (t === "blatt") { if (A.l.length >= HOECHST || A.l.filter(x => x.b).length >= PINSEL_HOECHST) O.sag(`Es passen ${A.l.length >= HOECHST ? `${HOECHST} Bilder` : `${PINSEL_HOECHST} Pinselbilder`} hinein. Lösch erst eins unter „Meine Bilder“`); else auf(neuPinsel()); } else if (b) { const x = laden(A.l[b.dataset.mle]); x ? auf(x) : O.sag("Dieses Bild lässt sich nicht öffnen"); }
    else if (f) { B.tab = f.dataset.mlf; B.hsv = null; palette(); messen(); } else if (c) { B.f = c.dataset.mlc; B.hand = null; B.hsv = zuHsv(B.f); if (B.werk === "radier") B.werk = "stift"; knoepfe(); farbZeig(); if (B.tab === "eigen" || B.tab === "tropf") { const y = $(".mlgfa", O.body)?.scrollTop; palette(); if (y) $(".mlgfa", O.body).scrollTop = y; } zeichnen(); } else if (a) art(a.dataset.mla);
    else if (t === "zurueck") rueck(B.zur, B.wieder); else if (t === "vor") rueck(B.wieder, B.zur); else if (t === "hand") { B.hand = B.hand ? null : {}; knoepfe(); farbZeig(); } else if (t === "ganz") { B.z = 1; halten(); zeichnen(); }
    else if (t === "zahlen") { A.o.zahlen = !A.o.zahlen; schreib(); knoepfe(); farbZeig(); zeichnen(); if (A.o.zahlen && B.s0 * B.z < 9) O.sag("Mit zwei Fingern vergrößern, dann siehst du die Zahlen"); }
    else if (t === "teilen") fertig(); else if (t === "senden") hinaus(true); else if (t === "laden") hinaus(false); else if (t === "weg") weg();
    else if (t === "raum") { const an = !B.e.s; A.l.forEach(x => delete x.s); if (an) B.e.s = 1; schreib(); raumKnopf(); O.raumNeu(); O.sag(an ? "Steht jetzt auf der Staffelei im Raum" : "Im Raum steht wieder dein neuestes Bild"); }
    else if (t) { B.werk = t; B.hand = null; knoepfe(); farbZeig(); zeichnen(); }
  }
  function regler(e) { if (e.target.dataset?.mlr !== "h") return; B.hsv = [+e.target.value, B.hsv[1], B.hsv[2]]; mischen(); }
  function zurueck() { if (ansicht === "fertig") { const b = B; T = null; const n = b.M ? b : laden(b.e); n ? auf(n) : start(); return true; } if (ansicht === "malen" || ansicht === "foto") { E = null; start(); return true; } return false; }
  let an = false;
  window.MALEN = {
    auf(o) {
      O = o; const x = o.stand() || {}; A = { l: Array.isArray(x.l) ? x.l.filter(e => e && o.lesen(e)) : [], f: Array.isArray(x.f) ? x.f.filter(f => /^#[0-9a-f]{6}$/.test(f)).slice(0, 7) : [], o: { n: 24, ...x.o } }; if (!STUFEN.some(s => s[0] === A.o.n)) A.o.n = 24; kennt = new Set(A.l.map(e => e.i));
      if (!an) { an = true; const d = O.dlg; d.addEventListener("click", klick); d.addEventListener("input", regler); d.addEventListener("keydown", feldTaste); d.addEventListener("pointerdown", e => { const F = e.target.closest?.(".mlfeld"); if (!F || fzug) return; e.preventDefault(); F.setPointerCapture(e.pointerId); fzug = { F, id: e.pointerId }; feldZug(e); }); d.addEventListener("pointermove", e => { if (fzug?.id === e.pointerId) feldZug(e); }); ["pointerup", "pointercancel"].forEach(n => d.addEventListener(n, e => { if (fzug?.id === e.pointerId) fzug = null; })); d.addEventListener("pointerdown", runter); d.addEventListener("pointermove", bewegt); ["pointerup", "pointercancel"].forEach(n => d.addEventListener(n, hoch)); d.addEventListener("wheel", rad, { passive: false }); d.addEventListener("close", () => { sichern(true); B = T = E = null; ansicht = ""; F.clear(); griff = null; O.body.innerHTML = ""; O.raumNeu(); }); addEventListener("resize", () => { if (ansicht === "malen") messen(); else if (ansicht === "foto") fotoZeig(); }); document.addEventListener("visibilitychange", () => { if (document.hidden) sichern(true); }); addEventListener("pagehide", () => sichern(true)); }
      start(); const e = o.bild && A.l.find(x => x.i === o.bild), b = e && (e.b ? neuPinsel(e) : laden(e)); if (b) auf(b);
    }, zurueck, farbenNeu() { if (ansicht === "malen" && B?.tab === "tropf") palette(); }, _: { get B() { return B; }, get T() { return T; }, get A() { return A; }, get E() { return E; }, eigene: eigeneVorlage, geaendert: () => geaendert(), lage, raumFoto } };
})();
