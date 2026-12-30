// Farbtropfen: ein kleiner Knopf über der ganzen App. Antippen = scharf, Finger auflegen zeigt eine Lupe, Loslassen merkt sich die Farbe. Lange drücken räumt ihn weg.
// Der Browser darf keine Bildpunkte vom Bildschirm lesen. Darum wird die Stelle unter dem Finger nachgemalt: Bilder, Zeichenflächen, Farben, Verläufe und einfache Zeichen, von hinten nach vorn
(() => {
  const N = 11, GR = 13, H = (N - 1) / 2, LANG = 550, B = new Map();
  let O = null, el = null, scharf = false, S = null, raf = 0;
  const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d", { willReadFrequently: true }), p1 = document.createElement("canvas"); p1.width = p1.height = 1;
  const hex = d => "#" + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, "0")).join("");

  // ---------- Stelle nachmalen ----------
  // Bilder von TMDB brauchen eine zweite, lesbare Fassung, mit Zusatz in der Adresse: TMDB schickt die Leseerlaubnis nur auf Nachfrage, im Zwischenspeicher liegt das angezeigte Bild schon ohne. Gleich nach dem Laden wird neu gemalt
  function bild(u, eigen) {
    let e = B.get(u); if (!e) { if (B.size > 60) B.delete(B.keys().next().value); e = { ok: 0 }; const i = e.i = new Image(); if (!eigen) i.crossOrigin = "anonymous"; e.p = new Promise(r => { i.onload = () => { e.ok = 1; r(); neu(); }; i.onerror = () => { e.ok = -1; r(); }; }); i.src = eigen ? u : u + (u.includes("?") ? "&" : "?") + "ft"; B.set(u, e); } return e;
  }
  const nah = u => { try { const x = new URL(u, document.baseURI); return x.protocol === "data:" || x.protocol === "blob:" || x.origin === location.origin; } catch { return false; } };
  const teile = s => { const l = []; let t = 0, a = 0; for (let i = 0; i < s.length; i++) { const z = s[i]; if (z === "(") t++; else if (z === ")") t--; else if (z === "," && !t) { l.push(s.slice(a, i).trim()); a = i + 1; } } l.push(s.slice(a).trim()); return l; };
  const mass = (v, ganz, k) => v.endsWith("%") ? parseFloat(v) / 100 * ganz : parseFloat(v) * k;
  function lage(gr, pos, r, w, h, k) {   // background-size und -position in Punkte umrechnen
    let W, Z; if (gr === "cover" || gr === "contain") { const f = Math[gr === "cover" ? "max" : "min"](r.width / w, r.height / h); W = w * f; Z = h * f; } else { const [a, b = "auto"] = gr.split(" "); W = a === "auto" ? 0 : mass(a, r.width, k); Z = b === "auto" ? 0 : mass(b, r.height, k); if (!W && !Z) { W = w * k; Z = h * k; } else if (!W) W = Z * w / h; else if (!Z) Z = W * h / w; }
    const [x = "0%", y = "0%"] = pos.split(" "), P = (v, f) => v.endsWith("%") ? parseFloat(v) / 100 * f : parseFloat(v) * k || 0; return [r.left + P(x, r.width - W), r.top + P(y, r.height - Z), W, Z];
  }
  function form(e) { const v = n => e[n].baseVal.value; switch (e.tagName) { case "path": return new Path2D(e.getAttribute("d") || ""); case "circle": { const p = new Path2D(); p.arc(v("cx"), v("cy"), v("r"), 0, 7); return p; } case "ellipse": { const p = new Path2D(); p.ellipse(v("cx"), v("cy"), v("rx"), v("ry"), 0, 0, 7); return p; } case "rect": { const p = new Path2D(); p.roundRect(v("x"), v("y"), v("width"), v("height"), v("rx") || 0); return p; } case "line": return new Path2D(`M${v("x1")} ${v("y1")}L${v("x2")} ${v("y2")}`); case "polygon": case "polyline": return new Path2D("M" + e.getAttribute("points") + (e.tagName === "polygon" ? "Z" : "")); } return null; }
  function lesbar(q) { try { const x = p1.getContext("2d", { willReadFrequently: true }); x.drawImage(q, 0, 0, 1, 1); x.getImageData(0, 0, 1, 1); return true; } catch { p1.width = 1; return false; } }
  function schicht(e, x0, y0, st) {
    const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (s.visibility === "hidden" || !r.width || !r.height) return; let a = 1, f = ""; for (let v = e; v && v.nodeType === 1; v = v.parentElement) { const q = v === e ? s : getComputedStyle(v); a *= +q.opacity; if (q.filter !== "none") f += (q.filter.match(/(brightness|contrast|saturate|grayscale|sepia|hue-rotate|invert)\([^)]*\)/g) || []).join(" ") + " "; } if (a < .02) return;
    const k = e.offsetWidth ? r.width / e.offsetWidth : 1, warte = b => { if (!b.ok) st.warte.push(b.p); else if (b.ok < 0) st.zu = true; return b.ok === 1; }; g.save(); g.globalAlpha = a; if (f.trim()) g.filter = f.trim(); if (s.mixBlendMode !== "normal") g.globalCompositeOperation = s.mixBlendMode; g.translate(-x0, -y0);
    if (e instanceof SVGElement && !(e instanceof SVGSVGElement)) {
      const M = e.getScreenCTM?.(); if (e.tagName === "image") { const u = e.href.baseVal; if (u) { const b = bild(u, nah(u)); if (warte(b)) g.drawImage(b.i, r.left, r.top, r.width, r.height); } }
      else if (M) { const p = form(e); if (p) { g.transform(M.a, M.b, M.c, M.d, M.e, M.f); if (/^rgb/.test(s.fill)) { g.globalAlpha = a * +s.fillOpacity; g.fillStyle = s.fill; g.fill(p, s.fillRule); } if (/^rgb/.test(s.stroke) && parseFloat(s.strokeWidth)) { g.globalAlpha = a * +s.strokeOpacity; g.strokeStyle = s.stroke; g.lineWidth = parseFloat(s.strokeWidth) / (s.vectorEffect === "non-scaling-stroke" ? Math.hypot(M.a, M.b) || 1 : 1); g.lineCap = s.strokeLinecap; g.stroke(p); } } } g.restore(); return;
    }
    g.beginPath(); g.rect(r.left, r.top, r.width, r.height); g.clip(); if (s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.webkitBackgroundClip !== "text") { g.fillStyle = s.backgroundColor; g.fillRect(r.left, r.top, r.width, r.height); if (a === 1 && s.backgroundColor.startsWith("rgb(")) st.zu = false; }
    if (s.backgroundImage !== "none" && s.webkitBackgroundClip !== "text") {
      const l = teile(s.backgroundImage), gr = teile(s.backgroundSize), ps = teile(s.backgroundPosition), bm = teile(s.backgroundBlendMode); for (let i = l.length - 1; i >= 0; i--) {
        const m = /^url\((["']?)(.*)\1\)$/.exec(l[i]), G = gr[i % gr.length], P = ps[i % ps.length]; if (l[i] === "none") continue; if (bm[i % bm.length] !== "normal" && bm[i % bm.length]) g.globalCompositeOperation = bm[i % bm.length];
        if (m) { const u = m[2].replace(/\\(.)/g, "$1"), b = bild(u, nah(u)); if (warte(b) && b.i.naturalWidth) { const [x, y, w, h] = lage(G, P, r, b.i.naturalWidth, b.i.naturalHeight, k); g.imageSmoothingQuality = "high"; g.drawImage(b.i, x, y, w, h); } }
        else if (/gradient\(/.test(l[i])) { const w = Math.max(1, Math.round(r.width / k)), h = Math.max(1, Math.round(r.height / k)), u = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px;background:${l[i].replace(/"/g, "'").replace(/&/g, "&amp;").replace(/</g, "&lt;")} ${P} / ${G}"></div></foreignObject></svg>`), b = bild(u, true); if (warte(b)) g.drawImage(b.i, r.left, r.top, r.width, r.height); }
        g.globalCompositeOperation = s.mixBlendMode === "normal" ? "source-over" : s.mixBlendMode; } }
    if (e instanceof HTMLImageElement) { const u = e.currentSrc || e.src; if (u) { const b = nah(u) && e.complete && e.naturalWidth ? { ok: 1, i: e } : bild(u, nah(u)); if (warte(b)) { const w = b.i.naturalWidth || 1, h = b.i.naturalHeight || 1, o = s.objectFit; let W = r.width, Z = r.height; if (o === "cover" || o === "contain") { const q = Math[o === "cover" ? "max" : "min"](W / w, Z / h); W = w * q; Z = h * q; } const [px, py] = s.objectPosition.split(" "), q = (v, m) => v?.endsWith("%") ? parseFloat(v) / 100 * m : parseFloat(v) || 0; g.imageSmoothingQuality = "high"; g.drawImage(b.i, r.left + q(px, r.width - W), r.top + q(py, r.height - Z), W, Z); } } }
    else if (e instanceof HTMLCanvasElement && e.width && e.height) { if (lesbar(e)) g.drawImage(e, r.left, r.top, r.width, r.height); else st.zu = true; } else if (e instanceof HTMLVideoElement || e instanceof HTMLIFrameElement) st.zu = true;
    g.restore();
  }
  function malen(x, y) {   // elf mal elf Bildpunkte rund um den Finger
    const st = { warte: [], zu: false, l: [] }, da = new Set(), in1 = q => q && !el.contains(q) && q !== el; document.documentElement.classList.add("ftles");
    try { st.l = document.elementsFromPoint(x, y).filter(in1); st.l.forEach(e => da.add(e)); for (const [a, b] of [[-H, -H], [H, -H], [-H, H], [H, H]]) { const l = document.elementsFromPoint(x + a, y + b).filter(in1); l.forEach((e, i) => { if (da.has(e)) return; const n = l.slice(i + 1).find(q => da.has(q)), j = n ? st.l.indexOf(n) : st.l.length; st.l.splice(j, 0, e); da.add(e); }); } } finally { document.documentElement.classList.remove("ftles"); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = "none"; g.globalCompositeOperation = "source-over"; g.fillStyle = getComputedStyle(document.body).backgroundColor; g.fillRect(0, 0, N, N); for (let i = st.l.length - 1; i >= 0; i--) try { schicht(st.l[i], x - H - .5, y - H - .5, st); } catch { g.restore(); }
    try { st.d = g.getImageData(0, 0, N, N).data; st.f = hex(st.d.subarray((H * N + H) * 4)); } catch { c.width = N; st.zu = true; st.d = null; st.f = ""; } return st;
  }

  // ---------- Lupe ----------
  const q = s => el.querySelector(s);
  function neu() { if (S && !raf) raf = requestAnimationFrame(() => { raf = 0; if (S) zeigen(); }); }
  function zeigen() {
    S.st = malen(S.x, S.y); const L = q(".ftlup"), k = q(".ftlup canvas"), x = k.getContext("2d"), D = S.st.d; k.width = k.height = N * GR; if (D) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { x.fillStyle = hex(D.subarray((j * N + i) * 4)); x.fillRect(i * GR, j * GR, GR, GR); }
    x.strokeStyle = "#000a"; x.lineWidth = 4; x.strokeRect(H * GR, H * GR, GR, GR); x.strokeStyle = "#fff"; x.lineWidth = 2; x.strokeRect(H * GR, H * GR, GR, GR); const gut = S.st.f && !S.st.zu && !S.st.warte.length; q(".ftlup b").textContent = gut ? S.st.f : S.st.zu ? "nicht lesbar" : "lädt …"; L.style.setProperty("--f", gut ? S.st.f : "#444");
    const G = 150, oben = S.y - G - 72; L.hidden = false; L.style.left = Math.min(innerWidth - G - 6, Math.max(6, S.x - G / 2)) + "px"; L.style.top = (oben > 6 ? oben : S.y + 48) + "px";
  }
  const stelle = e => { S.x = Math.min(innerWidth - 1, Math.max(0, e.clientX)); S.y = Math.min(innerHeight - 1, Math.max(0, e.clientY)); neu(); };
  async function nehmen() {
    const s = S; if (raf) { cancelAnimationFrame(raf); raf = 0; } let st = malen(s.x, s.y); for (let i = 0; i < 3 && st.warte.length; i++) { await Promise.race([Promise.all(st.warte), new Promise(r => setTimeout(r, 1800))]); if (S !== s) return; st = malen(s.x, s.y); }
    S = null; q(".ftlup").hidden = true; setzen(false); if (!st.f || st.warte.length || st.zu) { O.sag("Hier lässt sich die Farbe gerade nicht lesen"); return; } O.gemerkt(st.f, st.l); farbe(st.f);
  }

  // ---------- Knopf ----------
  function setzen(an) { scharf = an; el.classList.toggle("scharf", an); q(".ftb").setAttribute("aria-pressed", an); q(".fthin").hidden = !an; if (!an) { S = null; q(".ftlup").hidden = true; } }
  function farbe(f) { el.style.setProperty("--f", f || "#57b8ff"); }
  function platz(p) { const y = Math.min(innerHeight - 150, Math.max(70, (p?.y ?? .42) * innerHeight)); const b = q(".ftb"); b.style.top = y + "px"; b.style.left = p?.l ? "8px" : "auto"; b.style.right = p?.l ? "auto" : "8px"; }
  function sitz() {   // immer im obersten Fenster, sonst liegt er dahinter oder lässt sich nicht antippen
    if (!el || el.hidden) return; const h = O.oben() || document.body, zu = !el.matches(":popover-open"); if (el.parentElement !== h || zu) { if (!zu) try { el.hidePopover(); } catch { } if (el.parentElement !== h) h.append(el); try { el.showPopover(); } catch { } }
  }
  function bauen() {
    el = document.createElement("div"); el.id = "ftp"; el.popover = "manual"; el.innerHTML = `<div class="fthin" hidden>Finger auflegen, hinschieben, loslassen</div><div class="ftlup" hidden><canvas></canvas><b></b></div><button class="ftb" aria-pressed="false" aria-label="Farbtropfen: Farbe aufnehmen. Lange drücken räumt ihn weg"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5C17 15 11 21 11 29a13 13 0 0 0 26 0C37 21 31 15 24 5z"/><path class="gl" d="M17 29a7 7 0 0 0 6 7"/></svg></button>`;
    const b = q(".ftb"); let z = null, t = 0;
    b.addEventListener("pointerdown", e => { e.stopPropagation(); e.preventDefault(); b.setPointerCapture(e.pointerId); z = { x: e.clientX, y: e.clientY, zog: false, lang: false }; clearTimeout(t); t = setTimeout(() => { if (z && !z.zog) { z.lang = true; weg(true); } }, LANG); });
    b.addEventListener("pointermove", e => { if (!z || z.lang) return; if (!z.zog && Math.hypot(e.clientX - z.x, e.clientY - z.y) > 9) { z.zog = true; clearTimeout(t); } if (z.zog) { b.style.right = "auto"; b.style.left = e.clientX - 26 + "px"; b.style.top = e.clientY - 26 + "px"; } });
    const ende = e => { clearTimeout(t); if (!z) return; const s = z; z = null; if (s.lang) return; if (s.zog) { const p = { l: e.clientX < innerWidth / 2, y: (e.clientY - 26) / innerHeight }; platz(p); O.ort(p); } else if (e.type === "pointerup") { O.tipp(); setzen(!scharf); } }; b.addEventListener("pointerup", ende); b.addEventListener("pointercancel", ende); b.addEventListener("contextmenu", e => e.preventDefault()); b.addEventListener("click", e => { e.stopPropagation(); if (!e.detail) setzen(!scharf); });   // detail 0 = Tastatur
    el.addEventListener("pointerdown", e => { if (!scharf || S || e.target.closest(".ftb")) return; e.preventDefault(); el.setPointerCapture(e.pointerId); S = { id: e.pointerId }; stelle(e); }); el.addEventListener("pointermove", e => { if (S?.id === e.pointerId) stelle(e); });
    el.addEventListener("pointerup", e => { if (S?.id !== e.pointerId) return; stelle(e); S.id = -1; nehmen(); }); el.addEventListener("pointercancel", e => { if (S?.id === e.pointerId) { S = null; q(".ftlup").hidden = true; } });
    for (const n of ["click", "touchstart", "touchend", "touchmove", "mousedown", "mouseup", "contextmenu"]) el.addEventListener(n, e => { e.stopPropagation(); if (n === "contextmenu") e.preventDefault(); }, { passive: n !== "contextmenu" });
    new MutationObserver(sitz).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] }); document.addEventListener("click", () => setTimeout(sitz, 80), true); addEventListener("resize", () => el && platz(O.wo())); document.addEventListener("keydown", e => { if (e.key === "Escape" && scharf) { e.preventDefault(); e.stopPropagation(); setzen(false); } }, true);
  }
  let fest = false;
  function weg(sagen) { if (!el) return; setzen(false); try { el.hidePopover(); } catch { } el.hidden = true; O.weg(sagen); }
  window.TROPFEN = { zeig(o) { O = o; if (!fest) { fest = true; bauen(); } el.hidden = false; farbe(o.letzte()); sitz(); platz(o.wo()); }, weg, scharf: a => setzen(a), _: { malen, get el() { return el; }, get scharf() { return scharf; } } };
})();
