// Mathebuch: Formeln als Bilder zum Verstellen. Lädt erst beim Öffnen. Rechnen und Malen stehen je Formel in FORMELN, alles andere ist gemeinsam.
// Neue Formel: Eintrag in FORMELN mit regler, start, mal(g, v, R, farbe, e, papier). Gemalt wird um den Nullpunkt, R ist der Radius der Bildfläche, e von 0 bis 1 das Entstehen.
(() => {
  const TAU = Math.PI * 2, GOLD = 180 * (3 - Math.sqrt(5)), kl = (x, a, b) => Math.min(b, Math.max(a, x)), ggt = (a, b) => b ? ggt(b, a % b) : a;
  const de = (x, n = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: n, maximumFractionDigits: n }), zuf = (a, b) => a + Math.random() * (b - a), aus = l => l[Math.floor(Math.random() * l.length)];

  // ---------- Farben ----------
  const PAL = {
    glut: ["Glut", "#120a14", ["#5b1a6e", "#d92b62", "#ff7a2f", "#ffd76a"]], ozean: ["Ozean", "#06121c", ["#1b3fa8", "#1fa2d6", "#5cf0d0", "#eafff5"]],
    neon: ["Neon", "#0b0a18", ["#ff2fb0", "#8a5bff", "#2fd4ff", "#6dffb0"]], gold: ["Gold", "#110d08", ["#6b3f12", "#c98a22", "#ffd977", "#fff6da"]],
    bogen: ["Regenbogen", "#0c0d13", ["#ff4d5e", "#ffb52e", "#5fd96a", "#35b4ff", "#a56bff", "#ff4d5e"]], kreide: ["Kreide", "#14231d", ["#9fc4b4", "#f4f1e4", "#ffd9a8"]],
    tinte: ["", "#fbf3dd", ["#5a2a9c", "#b01f62", "#d4531c"]] };
  const LUT = {}, farbe = k => LUT[k] ||= (() => { const s = PAL[k][2].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))), l = []; for (let i = 0; i < 256; i++) { const x = i / 255 * (s.length - 1), a = Math.min(s.length - 2, x | 0), f = x - a; l.push(`rgb(${s[a].map((c, j) => Math.round(c + (s[a + 1][j] - c) * f)).join()})`); } return t => l[kl(t * 255 | 0, 0, 255)]; })();

  // ---------- Formeln ----------
  const FORMELN = {
    kreise: {
      name: "Multiplikationskreise", satz: "Jeder Punkt wird mit seinem Vielfachen verbunden. Mehr passiert hier nicht.", papier: "<i>n</i> → <i>k</i> · <i>n</i>",
      regler: [{ k: "k", name: "Malnehmen mit", min: 2, max: 60, schritt: .05, fein: 1, fmt: v => de(v, v % 1 ? 2 : 0), fang: v => Math.abs(v - Math.round(v)) < .13 ? Math.round(v) : v, marken: [2, 10, 20, 30, 40, 50, 60] }, { k: "n", name: "Punkte", min: 12, max: 600, schritt: 1, fein: 1, fmt: v => de(v) }],
      start: { k: 2, n: 240, p: "glut" }, formel: (v, w) => `<i>n</i> → ${w("k")} · <i>n</i> <small>auf ${w("n")} Punkten</small>`,
      hier: v => v.k % 1 || v.k > v.n / 8 ? "" : v.k === 2 ? "Herzkurve: ein Bogen, eine Spitze" : v.k === 3 ? "Nierenkurve: so spiegelt sich Licht in einer Tasse" : `${v.k - 1} Bögen, immer einer weniger als die Zahl`,
      zufall: () => ({ k: aus([zuf(2, 12), Math.round(zuf(2, 14)), Math.round(zuf(14, 60)), Math.round(zuf(2, 30)) + .5]), n: Math.round(aus([zuf(90, 200), zuf(200, 520)])) }),
      lauf(v, dt) { v.k += dt * .16; if (v.k > 60) v.k = 2; },
      mal(g, v, R, f, e, papier, z) {
        const n = Math.round(v.n), k = 1 + (v.k - 1) * e, T = 28, eimer = Array.from({ length: T }, () => []);
        for (let i = 0; i < n; i++) { const a = i / n * TAU, b = a * k, l = Math.abs(Math.sin((b - a) / 2)); eimer[Math.min(T - 1, l * T | 0)].push(a, b); }
        g.lineWidth = Math.max(.55, 1.5 - n / 520) * R / 190 / z; g.globalAlpha = papier ? .8 : kl(1.05 - n / 900, .42, .95);
        eimer.forEach((l, i) => { if (!l.length) return; g.strokeStyle = f(1 - i / (T - 1) * .92); g.beginPath(); for (let j = 0; j < l.length; j += 2) { g.moveTo(-Math.cos(l[j]) * R, Math.sin(l[j]) * R); g.lineTo(-Math.cos(l[j + 1]) * R, Math.sin(l[j + 1]) * R); } g.stroke(); });
        g.globalAlpha = .5; g.strokeStyle = f(.6); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke();
        if (n <= 160) { g.globalAlpha = 1; g.fillStyle = f(1); const q = kl(150 / n, 1, 3) * R / 190 / z ** .5; g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU, x = -Math.cos(a) * R, y = Math.sin(a) * R; g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } g.fill(); }
      } },
    spiro: {
      name: "Spirograph", satz: "Ein Rad rollt im Ring, ein Stift steckt im Rad.", papier: "(<i>R</i>−<i>r</i>) cos <i>t</i> + <i>d</i> cos <sup><i>R</i>−<i>r</i></sup>⁄<sub><i>r</i></sub> <i>t</i>", ein: 5200, malt: "Zeichnen",
      regler: [{ k: "r", name: "Zähne am Rad", min: 12, max: 84, schritt: 1, fein: 1, fmt: v => de(v), marken: [24, 36, 48, 60, 72] }, { k: "d", name: "Stift", min: 10, max: 130, schritt: 1, fein: 1, fmt: v => v < 34 ? "innen" : v < 75 ? "mittig" : v < 101 ? "am Rand" : "außerhalb", marken: [100] }, { k: "l", name: "Lagen", min: 1, max: 8, schritt: 1, fein: 1, fmt: v => de(v) }],
      start: { r: 52, d: 88, l: 3, p: "neon" }, formel: (v, w) => `<i>x</i> = (96 − ${w("r")}) · cos <i>t</i> + ${w("d", de(v.d * v.r / 100))} · cos(${de((96 - v.r) / v.r, 2)} <i>t</i>)`,
      hier: v => { const u = v.r / ggt(96, v.r), s = 96 / ggt(96, v.r); return v.r === 48 ? "Genau halb so groß: Der Stift malt nur noch ein Oval" : `${s} Zacken, nach ${u === 1 ? "einer Runde" : u + " Runden"} schließt sich die Linie`; },
      zufall: () => ({ r: aus([20, 21, 27, 28, 30, 33, 36, 39, 40, 42, 44, 45, 51, 52, 54, 56, 57, 60, 63, 66, 68, 70, 72, 76]), d: Math.round(zuf(40, 118)), l: Math.round(zuf(1, 7)) }),
      mal(g, v, R, f, e, papier, z) {
        const r = Math.round(v.r), l = Math.round(v.l), u = r / ggt(96, r), q = 96 - r, S = R / Math.max(96, q + r * v.d / 100), je = kl(Math.floor((e < 1 ? 26000 : 64000) / (u * l)), 60, 220), ges = u * je, stift = j => r * v.d / 100 * (1 - j * .1), O = (t, d) => [(q * Math.cos(t) + d * Math.cos(q / r * t)) * S, (q * Math.sin(t) - d * Math.sin(q / r * t)) * S];
        g.lineWidth = (papier ? 2.2 : kl(2.1 - u * .022 - l * .05, .7, 2)) * R / 190 / z; g.lineJoin = "round"; g.globalAlpha = papier ? .85 : kl(1.05 - u / 60, .5, .95);
        const fertig = e * l; let kopf = null;
        for (let j = 0; j < l; j++) { const anteil = kl(fertig - j, 0, 1); if (!anteil) break; const bis = ges * anteil, d = stift(j), st = Math.max(12, Math.ceil(ges / 96)); for (let a = 0; a < bis; a += st) { const c = a / ges, w = l > 1 ? j / (l - 1) * .8 + .1 + Math.sin(c * TAU) * .1 : .5 - .5 * Math.cos(c * TAU); g.strokeStyle = f(w); g.beginPath(); for (let i = a; ; i++) { const k = Math.min(i, a + st, bis); g.lineTo(...O(k / je * TAU, d)); if (k >= a + st || k >= bis) break; } g.stroke(); } if (anteil < 1) kopf = [bis / je * TAU, d]; }
        if (kopf && e < 1) {   // Ring, Rad und Stift, solange gezeichnet wird
          const [t, d] = kopf, x = q * Math.cos(t) * S, y = q * Math.sin(t) * S, [px, py] = O(t, d); g.globalAlpha = .5; g.strokeStyle = papier ? "#3a2c4a" : "#fff"; g.lineWidth = 1.2 * R / 190 / z;
          const zahn = (cx, cy, rr, n, dr, w) => { g.beginPath(); for (let i = 0; i <= n * 4; i++) { const a = w + i / (n * 4) * TAU, h = rr + (i % 4 < 2 ? dr : 0); g.lineTo(cx + Math.cos(a) * h, cy + Math.sin(a) * h); } g.stroke(); };
          zahn(0, 0, 96 * S, 96, 1.6 * S, 0); zahn(x, y, r * S, r, -1.6 * S, -q / r * t); g.beginPath(); g.moveTo(x, y); g.lineTo(px, py); g.stroke(); g.globalAlpha = 1; g.fillStyle = "#fff"; g.beginPath(); g.arc(px, py, 4 * R / 190 / z, 0, TAU); g.fill();
        }
      } },
    gold: {
      name: "Goldener Winkel", satz: "Punkt setzen, ein Stück weiterdrehen, nächster Punkt.", papier: "<i>n</i> · 137,5°",
      regler: [{ k: "w", name: "Drehung", min: 90, max: 180, schritt: .01, fein: .01, fmt: v => de(v, 2) + "°", zu: v => { const d = v - GOLD, m = d < 0 ? GOLD - 90 : 180 - GOLD; return .5 + Math.sign(d) * .5 * Math.cbrt(Math.abs(d) / m); }, von: x => { const u = x * 2 - 1, m = u < 0 ? GOLD - 90 : 180 - GOLD; return GOLD + u ** 3 * m; }, fang: v => { for (const [m, d] of [[GOLD, .012], [90, .6], [99.5, .35], [120, .5], [135, .08], [144, .25], [180, .8]]) if (Math.abs(v - m) < d) return m; return v; }, marken: [90, 120, GOLD, 144, 180] },
        { k: "n", name: "Kerne", min: 30, max: 2000, schritt: 10, fein: 10, fmt: v => de(v) }, { k: "a", name: "Spiralen", min: 0, max: 8, schritt: 1, fein: 1, fmt: v => v ? de(ARME[v]) : "aus" }],
      start: { w: GOLD, n: 900, a: 0, p: "gold" }, formel: (v, w) => `<i>φ</i> = <i>n</i> · ${w("w")} <small>für ${w("n")} Kerne</small>`,
      hier: v => { const n = m => Math.abs(v.w - m) < .006; return n(GOLD) ? "Der Goldene Winkel: So sitzen die Kerne einer Sonnenblume" : n(180) ? "Halbe Drehung: zwei Reihen" : n(90) ? "Vierteldrehung: vier Reihen" : n(120) ? "Dritteldrehung: drei Reihen" : n(144) ? "Fünf Reihen, mehr nicht" : n(135) ? "Acht Reihen" : n(99.5) ? "Der zweite Trick der Pflanzen: 99,5°" : Math.abs(v.w - GOLD) < .4 ? "Nur " + de(Math.abs(v.w - GOLD), 2) + "° daneben, und die Lücken reißen auf" : ""; },
      zufall: () => ({ w: aus([GOLD, GOLD + zuf(-.6, .6), GOLD + zuf(-6, 6), 99.5, zuf(92, 178)]), n: Math.round(zuf(40, 160)) * 10, a: aus([0, 0, 3, 4, 5, 6]) }),
      lauf(v, dt) { v.w += dt * .035; if (v.w > 180) v.w = 90; },
      mal(g, v, R, f, e, papier, z) {
        const n = Math.round(v.n * e), c = R * .965 / Math.sqrt(v.n), w = v.w * Math.PI / 180, A = ARME[Math.round(v.a)], T = A || 40, P = i => { const a = i * w - Math.PI / 2, q = c * Math.sqrt(i); return [Math.cos(a) * q, Math.sin(a) * q]; }, wert = i => A ? (i % A) / Math.max(1, A - 1) : (Math.floor(i / v.n * T) + .5) / T;
        if (A) { g.globalAlpha = .55; g.lineWidth = c * .34; g.lineCap = "round"; for (let s = 0; s < A; s++) { g.strokeStyle = f(wert(s)); g.beginPath(); for (let i = s + (s ? 0 : A); i < n; i += A) g.lineTo(...P(i)); g.stroke(); } }
        g.globalAlpha = 1; for (let t = 0; t < T; t++) { g.fillStyle = f(A ? t / Math.max(1, A - 1) : 1 - (t + .5) / T * .95); g.beginPath(); const von = A ? t : Math.ceil(t / T * v.n), bis = A ? n : Math.min(n, Math.ceil((t + 1) / T * v.n)); for (let i = Math.max(1, von); i < bis; i += A || 1) { const [x, y] = P(i), q = c * (.42 + .34 * Math.sqrt(i / v.n)); g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } g.fill(); }
      } } };
  const ARME = [0, 2, 3, 5, 8, 13, 21, 34, 55], IDS = Object.keys(FORMELN);

  // ---------- Bedienung ----------
  let H, M = null, raf = 0, alt = 0, merk = 0; const $ = s => H.body.querySelector(s), W = k => FORMELN[M.id].regler.find(r => r.k === k);
  const zu = (r, v) => r.zu ? r.zu(v) : (v - r.min) / (r.max - r.min), von = (r, x) => r.von ? r.von(x) : r.min + x * (r.max - r.min), rund = (r, v) => { v = kl(v, r.min, r.max); const f = r.fang?.(v); return f !== undefined && f !== v ? f : +(Math.round(v / r.schritt) * r.schritt).toFixed(4); };
  function flaeche(c, id, v, p, e = 1, papier = false, sicht = null) {   // malt eine Formel auf eine Fläche beliebiger Größe
    const g = c.getContext("2d"), z = sicht?.z || 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    if (papier) g.clearRect(0, 0, c.width, c.height); else { g.fillStyle = PAL[p][1]; g.fillRect(0, 0, c.width, c.height); }
    const R = Math.min(c.width, c.height) * .47; g.translate(c.width / 2 + (sicht?.x || 0) * R, c.height / 2 + (sicht?.y || 0) * R); g.scale(z, z); g.globalCompositeOperation = papier ? "multiply" : id === "gold" ? "source-over" : "lighter"; FORMELN[id].mal(g, v, R, farbe(p), e, papier, z);
  }
  const sichern = () => { clearTimeout(merk); merk = setTimeout(() => { if (M) { const a = H.lesen(); a[M.id] = { ...M.v, p: M.p }; H.schreiben(a); } }, 400); };
  function inhalt() {
    halt(); M = null; H.dlg.classList.remove("mbgross", "mbbild"); H.kopf.innerHTML = `<h2>${H.zi("buch")} Mathebuch</h2>`;
    H.body.innerHTML = `<div class="mbseite"><p class="mbvor">Formel antippen, dann an den Reglern drehen.</p>${IDS.map(id => { const f = FORMELN[id]; return `<button class="mbform" data-mb="${id}"><canvas width="300" height="300"></canvas><span><b>${f.name}</b><span class="mbf">${f.papier}</span><small>${f.satz}</small></span></button>`; }).join("")}</div>`;
    H.body.querySelectorAll("[data-mb]").forEach(b => { const s = FORMELN[b.dataset.mb].start; flaeche(b.querySelector("canvas"), b.dataset.mb, { ...s, ...{ kreise: { n: 90 }, spiro: { r: 36, l: 3 }, gold: { n: 260 } }[b.dataset.mb] }, "tinte", 1, true); });
  }
  const PLAY = '<path d="M8 5.500v13l11-6.500z"/>', PAUSE = '<path d="M8.500 5.500v13M15.500 5.500v13"/>', ikon = p => `<svg class="zi" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  function auf(id) {
    const f = FORMELN[id], a = H.lesen()[id] || {}, v = { ...f.start }; for (const r of f.regler) if (Number.isFinite(a[r.k])) v[r.k] = kl(a[r.k], r.min, r.max);
    halt(); M = { id, v, p: PAL[a.p] && a.p !== "tinte" ? a.p : f.start.p, e: H.rm() ? 1 : 0, an: false, t: 0, lahm: 0, pause: 0, s: { x: 0, y: 0, z: 1 } }; H.dlg.classList.add("mbbild"); H.dlg.classList.remove("mbgross");
    H.kopf.innerHTML = `<button class="mbk" data-mbx="inhalt" aria-label="Zum Inhalt">${H.zi("buch")}</button><h2>${f.name.replace("onsk", "ons\u00ADk")}</h2><button class="mbk" data-mbx="vor" aria-label="Vorige Formel">‹</button><button class="mbk" data-mbx="nach" aria-label="Nächste Formel">›</button>`;
    H.body.innerHTML = `<div class="mbbuehne"><canvas aria-label="${f.name}, Bild. Antippen zeigt es groß"></canvas></div><div class="mbunten"><div class="mbformel"></div><div class="mbhier" aria-live="polite"></div>
      ${f.regler.map((r, i) => `<div class="mbr" style="--mc:${["#ffb547", "#5cc8ff", "#ff8fcb"][i]}"><div class="mbrk"><span>${r.name}</span><b data-mbw="${r.k}"></b></div><div class="mbrz"><button data-mbf="${r.k}" data-r="-1" aria-label="${r.name} kleiner">−</button><div class="mbsp">${(r.marken || []).map(m => `<i style="left:${zu(r, m) * 100}%"></i>`).join("")}<input type="range" min="0" max="1000" step="any" data-mbr="${r.k}" aria-label="${r.name}"></div><button data-mbf="${r.k}" data-r="1" aria-label="${r.name} größer">+</button></div></div>`).join("")}
      <div class="mbp" role="group" aria-label="Farben">${Object.entries(PAL).filter(([k]) => k !== "tinte").map(([k, [n, , l]]) => `<button data-mbp="${k}" aria-label="${n}" title="${n}" style="background:linear-gradient(135deg,${l.join()})"></button>`).join("")}</div>
      <div class="mba"><button data-mbx="lauf"></button><button data-mbx="zufall">🎲 Zufall</button><button data-mbx="start">${ikon('<path d="M4 5v5h5M4.500 10a8 8 0 1 1-.5 4"/>')} Anfang</button><button data-mbx="teilen">${H.zi("teilen") || ikon('<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8"/>')} Bild</button></div></div>`;
    zeig(); mass(); beob.disconnect(); beob.observe($(".mbbuehne")); los();
  }
  function zeig() {
    const f = FORMELN[M.id]; for (const r of f.regler) { const t = r.fmt(M.v[r.k]), i = $(`[data-mbr="${r.k}"]`); $(`[data-mbw="${r.k}"]`).textContent = t; i.value = zu(r, M.v[r.k]) * 1000; i.setAttribute("aria-valuetext", t); i.style.setProperty("--w", i.value / 10 + "%"); }
    $(".mbformel").innerHTML = f.formel(M.v, (k, t) => `<b style="color:${["#ffb547", "#5cc8ff", "#ff8fcb"][f.regler.indexOf(W(k))]}">${t ?? W(k).fmt(M.v[k])}</b>`); $(".mbhier").textContent = f.hier(M.v) || "";
    H.body.querySelectorAll("[data-mbp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mbp === M.p)); knopf();
  }
  const knopf = () => { const b = $('[data-mbx="lauf"]'), an = M.an; if (b.dataset.an === String(an)) return; b.dataset.an = an; b.classList.toggle("an", an); b.innerHTML = `${ikon(an ? PAUSE : PLAY)} ${an ? "Anhalten" : FORMELN[M.id].malt || "Bewegen"}`; };
  function mass() { const b = $(".mbbuehne"), c = b?.firstElementChild; if (!c || !b.clientWidth) return; const d = M.lahm > 5 && (M.e < 1 || M.an) ? 1 : Math.min(2, devicePixelRatio || 1), w = Math.round(b.clientWidth * d), h = Math.round(b.clientHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } mal(); }
  const beob = new ResizeObserver(() => M && mass()), mal = () => { const c = M && $(".mbbuehne canvas"); if (c) flaeche(c, M.id, M.v, M.p, weich(M.e), false, M.s); }, weich = e => FORMELN[M.id].ein ? e : 1 - (1 - e) ** 3;
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  function los() { if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } }
  function takt(n) {   // läuft nur, solange sich etwas bewegt und das Fenster zu sehen ist
    raf = 0; if (!M || !H.dlg.open || document.hidden) return; const dt = alt ? Math.min(.05, (n - alt) / 1000) : 0, f = FORMELN[M.id]; alt = n; if (dt > .038) { if (++M.lahm === 6) mass(); }   // ruckelt es, wird in Bewegung gröber gemalt und im Stillstand wieder scharf
    if (M.e < 1) M.e = Math.min(1, M.e + dt * 1000 / (f.ein || 1500)); else if (M.an) { if (f.lauf) f.lauf(M.v, dt); else if ((M.pause += dt) > 1.6) { M.pause = 0; Object.assign(M.v, f.zufall()); M.e = 0; } zeig(); }
    if (M.an && (M.t += dt) > 60) { M.an = false; knopf(); sichern(); }   // nach einer Minute Ruhe, schont den Akku
    if (M.e < 1 || M.an || M.lahm < 6) mal(); else mass(); if (M.e < 1 || M.an) raf = requestAnimationFrame(takt);
  }
  const neu = () => { M.e = 1; M.pause = 0; zeig(); sichern(); if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } };
  function setz(k, v) { const r = W(k), w = rund(r, v), vor = M.v[k], f = r.fang?.(w + 1e-3); if (w === vor) return; M.v[k] = w; if (f === w || r.marken?.some(m => Math.abs(m - w) < 1e-6)) H.tick(); M.an = false; neu(); }
  const ganz = (r, d) => { let v = M.v[r.k]; if (r.fein === 1 && v % 1) v = d > 0 ? Math.floor(v) : Math.ceil(v); return +(v + d * r.fein).toFixed(4); };
  let hz = 0; const loslassen = () => { clearTimeout(hz); hz = 0; };
  function drueck(k, d) { const r = W(k); let n = 0; const t = () => { M.v[k] = kl(ganz(r, d), r.min, r.max); M.an = false; neu(); if (n === 0) H.tick(); n++; hz = setTimeout(t, n === 1 ? 420 : n < 12 ? 90 : 35); }; t(); }
  async function bild() {
    const c = document.createElement("canvas"), f = FORMELN[M.id]; c.width = c.height = 1600; flaeche(c, M.id, M.v, M.p, 1, false, M.s); const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = .8; g.fillStyle = "#fff"; g.font = "italic 34px Georgia, serif"; g.textAlign = "left"; g.fillText($(".mbformel").textContent.trim(), 36, 1564);
    c.toBlob(b => b && H.teile(b, f.name.toLowerCase().replace(/ /g, "-") + ".png"), "image/png");
  }
  function klick(e) {
    const q = s => e.target.closest(s), id = q("[data-mb]")?.dataset.mb, p = q("[data-mbp]")?.dataset.mbp, x = q("[data-mbx]")?.dataset.mbx; if (id) { H.tipp(); auf(id); return; } if (!M) return;
    if (p) { H.tipp(); M.p = p; zeig(); sichern(); mal(); } else if (x) { H.tipp(); const f = FORMELN[M.id];
      if (x === "inhalt") inhalt(); else if (x === "vor" || x === "nach") auf(IDS[(IDS.indexOf(M.id) + (x === "vor" ? IDS.length - 1 : 1)) % IDS.length]);
      else if (x === "lauf") { M.an = !M.an; M.t = 0; M.pause = 0; if (M.an && f.ein) M.e = 0; else if (!M.an) M.e = 1; knopf(); los(); if (!M.an) { sichern(); mass(); } }
      else if (x === "zufall" || x === "start") { const w = x === "start" ? f.start : f.zufall(); for (const r of f.regler) M.v[r.k] = rund(r, w[r.k]); M.p = x === "start" ? f.start.p : aus(Object.keys(PAL).filter(k => k !== "tinte" && k !== M.p)); M.s = { x: 0, y: 0, z: 1 }; M.an = false; M.e = H.rm() ? 1 : 0; zeig(); sichern(); los(); } else if (x === "teilen") bild(); }
  }
  // Bild: ziehen, mit zwei Fingern vergrößern, einmal tippen = groß, zweimal = Ansicht zurück
  const F = new Map(); let weg = 0, tz = 0, tt = 0;
  const lage = () => { const l = [...F.values()], b = $(".mbbuehne").getBoundingClientRect(), R = Math.min(b.width, b.height) * .47, m = l.reduce((s, p) => [s[0] + p[0] / l.length, s[1] + p[1] / l.length], [0, 0]); return { x: (m[0] - b.left - b.width / 2) / R, y: (m[1] - b.top - b.height / 2) / R, d: l.length > 1 ? Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1]) : 0 }; };
  const zoom = (z, x, y) => { const s = M.s, n = kl(z, 1, 40), q = n / s.z; s.x = x - (x - s.x) * q; s.y = y - (y - s.y) * q; s.z = n; grenze(); }, grenze = () => { const s = M.s, m = s.z - 1 + (s.z > 1 ? .5 : 0); s.x = kl(s.x, -m, m); s.y = kl(s.y, -m, m); };
  const malBald = () => { if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } };
  function runter(e) { const f = e.target.closest?.("[data-mbf]"); if (f && M) { e.preventDefault(); loslassen(); drueck(f.dataset.mbf, Number(f.dataset.r)); return; } if (!M || !e.target.matches?.(".mbbuehne canvas")) return; if (!F.size) weg = 0; F.set(e.pointerId, [e.clientX, e.clientY]); try { e.target.setPointerCapture(e.pointerId); } catch {} }
  function ziehen(e) { if (!M || !F.has(e.pointerId)) return; const a = lage(); F.set(e.pointerId, [e.clientX, e.clientY]); const b = lage(); weg += Math.hypot(b.x - a.x, b.y - a.y) + Math.abs(b.d - a.d) / 100; if (weg < .04) return; if (a.d && b.d) zoom(M.s.z * b.d / a.d, a.x, a.y); M.s.x += b.x - a.x; M.s.y += b.y - a.y; grenze(); malBald(); }
  function hoch(e) { loslassen(); if (!F.delete(e.pointerId) || F.size || !M || weg >= .04 || e.type === "pointercancel") return; clearTimeout(tz); if (e.timeStamp - tt < 300) { tt = 0; M.s = { x: 0, y: 0, z: 1 }; malBald(); return; } tt = e.timeStamp; tz = setTimeout(() => M && H.dlg.classList.toggle("mbgross"), 300); }
  window.MATHE = {
    auf(h) {
      const erst = !H; H = h; F.clear(); if (erst) {
        H.dlg.addEventListener("click", klick); H.dlg.addEventListener("pointerdown", runter); H.dlg.addEventListener("pointermove", ziehen); for (const n of ["pointerup", "pointercancel"]) H.dlg.addEventListener(n, hoch);
        H.dlg.addEventListener("keydown", e => { const f = e.target.closest?.("[data-mbf]"); if (f && M && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); drueck(f.dataset.mbf, Number(f.dataset.r)); loslassen(); } });
        H.dlg.addEventListener("wheel", e => { if (!M || !e.target.matches(".mbbuehne canvas")) return; e.preventDefault(); const b = $(".mbbuehne").getBoundingClientRect(), R = Math.min(b.width, b.height) * .47; zoom(M.s.z * Math.exp(-e.deltaY / 400), (e.clientX - b.left - b.width / 2) / R, (e.clientY - b.top - b.height / 2) / R); malBald(); }, { passive: false });
        H.dlg.addEventListener("input", e => { const k = e.target.dataset?.mbr; if (k && M) setz(k, von(W(k), e.target.value / 1000)); });
        H.dlg.addEventListener("close", () => { halt(); loslassen(); F.clear(); clearTimeout(tz); }); document.addEventListener("visibilitychange", () => { if (!document.hidden && M && H.dlg.open) los(); });
      } inhalt();
    },
    zurueck() { if (!M) return false; if (H.dlg.classList.contains("mbgross")) H.dlg.classList.remove("mbgross"); else inhalt(); return true; },   // Zurück-Geste: erst Bild klein, dann Inhalt, dann raus
    formeln: FORMELN, stand: () => M, oeffne: auf
  };
})();
