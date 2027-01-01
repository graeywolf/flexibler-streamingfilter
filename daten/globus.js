// 🌍 Drehort-Globus: wo Filme und Serien gedreht wurden. Orte aus Wikidata (CC0), Umrisse aus Natural Earth (gemeinfrei), Bilder und Titel von TMDB
// Punkt = genauer Ort, Ring = Gegend (Bundesstaat, Insel, Gebirge), ganze Länder leuchten als Fläche
(() => {
  const TAU = Math.PI * 2, RAD = Math.PI / 180, ZMAX = 90, GOLD = "#ffc14d", BLAU = "#6aa5ff", GRAU = "#9fb0cf";
  let O = null, D = null, K = null, K2 = null, laedt2 = false, cv = null, g = null, W = 0, H = 0, dpr = 1, R = 100, run = 0;
  const S = { lon: 10, lat: 30, z: 1, f: "alle", wahl: null, weg: null, vx: 0, vy: 0, flug: null, such: false, dreh: false };
  const $ = s => O.dlg.querySelector(s), esc = s => O.esc(s), rm = () => O.rm(), key = t => (t[0] ? "tv:" : "movie:") + t[1], zahl = n => n.toLocaleString("de-DE"), viel = (n, a, b) => `${zahl(n)} ${n === 1 ? a : b}`;
  const vec = (lat, lon) => { const a = lat * RAD, o = lon * RAD, c = Math.cos(a); return [c * Math.cos(o), c * Math.sin(o), Math.sin(a)]; }, flach = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").trim();

  // ---------- Karte ----------
  function karte(d) {
    const A = d.a.map(a => { let x = 0, y = 0; return a.map(p => { x += p[0]; y += p[1]; return [x * d.s[0] + d.v[0], y * d.s[1] + d.v[1]]; }); }), nutzt = new Uint8Array(A.length);
    const laender = d.g.map(([iso, polys]) => ({ iso, r: polys.flatMap(p => p.map(ring => {
      const l = []; ring.forEach((i, n) => { nutzt[i < 0 ? ~i : i]++; const a = i < 0 ? A[~i].slice().reverse() : A[i]; l.push(...(n ? a.slice(1) : a)); });
      const p3 = new Float32Array(l.length * 3); let m = [0, 0, 0]; l.forEach(([o, a], i) => { const v = vec(a, o); p3.set(v, i * 3); m = [m[0] + v[0], m[1] + v[1], m[2] + v[2]]; }); const n = Math.hypot(...m) || 1; m = m.map(x => x / n); let c = 1; for (let i = 0; i < l.length; i++) c = Math.min(c, m[0] * p3[i * 3] + m[1] * p3[i * 3 + 1] + m[2] * p3[i * 3 + 2]);
      return { l, p3, m, w: Math.acos(Math.max(-1, Math.min(1, c))) };
    })) }));
    return { laender };
  }
  // Blickrichtung: e = rechts, n = oben, f = zum Betrachter
  let e, n, f;
  const blick = () => { const o = S.lon * RAD, a = S.lat * RAD, so = Math.sin(o), co = Math.cos(o), sa = Math.sin(a), ca = Math.cos(a); e = [-so, co, 0]; n = [-sa * co, -sa * so, ca]; f = [ca * co, ca * so, sa]; R = Math.min(W, H) * .46 * S.z; };
  const auf = v => [W / 2 + R * (v[0] * e[0] + v[1] * e[1]), H / 2 - R * (v[0] * n[0] + v[1] * n[1] + v[2] * n[2]), v[0] * f[0] + v[1] * f[1] + v[2] * f[2]];
  function ort2(x, y) { const a = (x - W / 2) / R, b = (H / 2 - y) / R, q = a * a + b * b; if (q > 1) return null; const c = Math.sqrt(1 - q), v = [0, 1, 2].map(i => a * e[i] + b * n[i] + c * f[i]); return [Math.asin(v[2]) / RAD, Math.atan2(v[1], v[0]) / RAD]; }
  function ringPfad(r, sicht) {   // was hinter dem Rand liegt, läuft am Rand entlang
    const c = r.m[0] * f[0] + r.m[1] * f[1] + r.m[2] * f[2], w = Math.acos(Math.max(-1, Math.min(1, c))); if (w - r.w > sicht) return; const p = r.p3, L = p.length; let da = false, an = null;
    if (w + r.w > 1.55) { let v = false; for (let i = 0; i < L; i += 3) if (p[i] * f[0] + p[i + 1] * f[1] + p[i + 2] * f[2] > 0) { v = true; break; } if (!v) return; }
    for (let i = 0; i < L; i += 3) {
      const a = p[i], b = p[i + 1], z = p[i + 2], t = a * f[0] + b * f[1] + z * f[2]; let x = a * e[0] + b * e[1], y = a * n[0] + b * n[1] + z * n[2];
      if (t < 0) { const q = Math.atan2(y, x); if (an != null) { let u = q - an; u -= Math.round(u / TAU) * TAU; for (let j = 1; j < Math.abs(u) / .15; j++) { const s = an + Math.sign(u) * .15 * j; g.lineTo(W / 2 + R * Math.cos(s), H / 2 - R * Math.sin(s)); } } an = q; x = Math.cos(q); y = Math.sin(q); } else an = null;
      if (da) g.lineTo(W / 2 + R * x, H / 2 - R * y); else { g.moveTo(W / 2 + R * x, H / 2 - R * y); da = true; }
    } g.closePath();
  }

  // ---------- Daten ----------
  function bauen() {
    D.v = D.o.map(o => vec(o[1], o[2])); D.an = D.o.map(() => []); D.t.forEach((t, i) => t[4].forEach(o => D.an[o].push(i))); D.iso = new Map(D.l.map((l, i) => [l[1], i]));
    D.landT = D.l.map(() => new Set()); D.t.forEach((t, i) => t[4].forEach(o => { const l = D.o[o][3]; if (l >= 0) D.landT[l].add(i); })); D.landO = D.l.map((l, i) => { let b = null; D.o.forEach((o, j) => { if (o[3] === i && o[4] === 2) b = j; }); return b; });
  }
  let stand = null;   // je Titel: 1 gesehen, 2 gemerkt
  function eigene() { stand = D.t.map(t => O.stand(key(t))); D.da = stand.map((s, i) => S.f === "alle" || S.f === "seen" && s === 1 || S.f === "watch" && s === 2); cl.clear(); }
  const zaehl = l => { let a = 0, s = 0, w = 0; for (const i of l) if (D.da[i]) { a++; if (stand[i] === 1) s++; else if (stand[i] === 2) w++; } return [a, s, w]; };
  // Nahe Orte zusammenfassen, je Zoomstufe einmal gerechnet
  const cl = new Map();
  function haufen() {
    const st = Math.round(Math.log(S.z) / Math.log(1.3)), k = st + "|" + Math.round(Math.min(W, H) / 40); if (cl.has(k)) return cl.get(k);
    const r = 25 / (Math.min(W, H) * .46 * 1.3 ** st), grenz = Math.cos(r), zelle = Math.max(r, .0005) * 1.01, gitter = new Map(), aus = [], l = [];
    D.o.forEach((o, i) => { if (o[4] === 2) return; const c = zaehl(D.an[i]); if (c[0]) l.push([i, ...c]); }); l.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const Z = v => v.map(x => Math.floor(x / zelle));
    for (const x of l) {
      const v = D.v[x[0]], q = Z(v); let bei = null, best = grenz;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const h of gitter.get(`${q[0] + a},${q[1] + b},${q[2] + c}`) || []) { const d = h.v[0] * v[0] + h.v[1] * v[1] + h.v[2] * v[2]; if (d > best && (D.o[x[0]][4] === h.art)) { best = d; bei = h; } }
      if (bei) { bei.o.push(x[0]); bei.n += x[1]; bei.s += x[2]; bei.w += x[3]; } else { const h = { v, o: [x[0]], n: x[1], s: x[2], w: x[3], art: D.o[x[0]][4] }; aus.push(h); const s = q.join(); gitter.has(s) ? gitter.get(s).push(h) : gitter.set(s, [h]); }
    }
    for (const h of aus) if (h.o.length > 1 && /studio/i.test(D.o[h.o[0]][0])) { const a = zaehl(D.an[h.o[0]])[0], j = h.o.findIndex(o => !/studio/i.test(D.o[o][0])); if (j > 0 && zaehl(D.an[h.o[j]])[0] > a * .4) h.o.unshift(h.o.splice(j, 1)[0]); }   // die Stadt ist als Name verständlicher als das Studio daneben
    aus.sort((a, b) => a.n - b.n); if (cl.size > 12) cl.clear(); cl.set(k, aus); return aus;
  }

  // ---------- Zeichnen ----------
  let soll = false, gezeigt = [], laufend = 0;
  function malen() { if (soll) return; soll = true; requestAnimationFrame(bild); }
  const gross = h => Math.min(15, 2.6 + 1.5 * Math.log2(1 + h.n) * (S.z < 1.6 ? .78 : 1));
  function bild(t) {
    soll = false; if (!O.dlg.open || !cv?.isConnected || !W) return; bewegen(t); blick(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); const mx = W / 2, my = H / 2, ganz = R < Math.hypot(W, H) / 2;
    if (ganz) { const s = g.createRadialGradient(mx, my, R * .97, mx, my, R * 1.14); s.addColorStop(0, "rgba(106,165,255,.34)"); s.addColorStop(1, "rgba(106,165,255,0)"); g.fillStyle = s; g.beginPath(); g.arc(mx, my, R * 1.14, 0, TAU); g.fill(); }
    const m = g.createRadialGradient(mx - R * .35, my - R * .4, R * .1, mx, my, R); m.addColorStop(0, "#1b2b4d"); m.addColorStop(1, "#0c1428"); g.fillStyle = m; g.beginPath(); g.arc(mx, my, R, 0, TAU); g.fill(); g.save(); g.beginPath(); g.arc(mx, my, R, 0, TAU); g.clip();
    const sicht = Math.min(Math.PI / 2, Math.asin(Math.min(1, Math.hypot(W, H) / 2 / R)) + .02), fein = S.z > 2.4 && K2 ? K2 : K; if (S.z > 2.4 && !K2) feiner();
    for (const l of fein.laender) {
      const i = D.iso.get(l.iso), c = i == null ? [0, 0, 0] : landZ(i); g.beginPath(); for (const r of l.r) ringPfad(r, sicht);
      const an = S.wahl?.land === i && i != null; g.fillStyle = an ? "#49618f" : "#2c3a58"; g.fill("evenodd"); if (c[1] || c[2]) { g.globalAlpha = Math.min(.5, .12 + .075 * Math.log2(1 + Math.max(c[1], c[2]))); g.fillStyle = c[1] ? GOLD : BLAU; g.fill("evenodd"); g.globalAlpha = 1; }
      g.strokeStyle = an ? "#fff" : "rgba(12,18,34,.85)"; g.lineWidth = an ? 1.6 : .8; g.stroke();
    }
    if (ganz) { const s = g.createRadialGradient(mx - R * .3, my - R * .35, R * .5, mx, my, R); s.addColorStop(0, "rgba(6,9,18,0)"); s.addColorStop(1, "rgba(6,9,18,.55)"); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    g.restore(); gezeigt = []; const weg = S.weg;
    for (const h of haufen()) { const p = auf(h.v); if (p[2] < .04 || p[0] < -20 || p[1] < -20 || p[0] > W + 20 || p[1] > H + 20) continue; gezeigt.push([h, p[0], p[1], gross(h), p[2]]); }
    g.globalAlpha = weg ? .22 : 1;
    for (const [h, x, y, r, z] of gezeigt) {
      const c = h.s ? GOLD : h.w ? BLAU : GRAU, an = S.wahl?.h && S.wahl.h.o[0] === h.o[0], a = (weg ? .22 : 1) * Math.min(1, .35 + z * 1.2); g.globalAlpha = a;
      if (h.art === 1) { g.setLineDash([3, 3]); g.strokeStyle = c; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, r + 2, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = a * .18; g.fillStyle = c; g.fill(); }
      else { g.globalAlpha = a * (h.s || h.w ? .28 : .16); g.fillStyle = c; g.beginPath(); g.arc(x, y, r + 4, 0, TAU); g.fill(); g.globalAlpha = a * (h.s || h.w ? .95 : .72); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
      if (an) { g.globalAlpha = 1; g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 5, 0, TAU); g.stroke(); }
    }
    g.globalAlpha = 1; if (weg) wegMalen(weg, t); else namen(); if (laufend || S.flug || S.dreh || Math.abs(S.vx) + Math.abs(S.vy) > 0) malen();
  }
  const landC = { m: null, l: [] };
  function landZ(i) { if (landC.m !== D.da) { landC.m = D.da; landC.l = D.l.map((_, j) => zaehl(D.landT[j])); } return landC.l[i]; }
  function namen() {
    const belegt = [[W - 150, H - 52, W, H]]; g.font = "600 12px system-ui, sans-serif"; g.textBaseline = "middle"; g.lineJoin = "round"; const hoechst = S.z < 1.5 ? 7 : 16; let k = 0;
    const setz = (t, x, y, r, farbe) => { const b = g.measureText(t).width, s = x + r + 6 + b > W - 4 ? x - r - 6 - b : x + r + 6, q = [s - 3, y - 9, s + b + 3, y + 9]; if (q[0] < 2 || q[1] < 46 || q[3] > H - 4 || belegt.some(a => a[0] < q[2] && a[2] > q[0] && a[1] < q[3] && a[3] > q[1])) return false; belegt.push(q); g.strokeStyle = "rgba(8,12,24,.9)"; g.lineWidth = 3.5; g.strokeText(t, s, y); g.fillStyle = farbe; g.fillText(t, s, y); return true; };
    const l = gezeigt.filter(x => x[4] > .3).sort((a, b) => (S.wahl?.h?.o[0] === b[0].o[0]) - (S.wahl?.h?.o[0] === a[0].o[0]) || b[0].n - a[0].n); for (const [h, x, y, r] of l) { if (k >= hoechst) break; if (setz(D.o[h.o[0]][0], x, y, r, h.s ? "#ffe2a8" : h.w ? "#cfe0ff" : "#dfe6f4")) k++; }
  }
  function wegMalen(w, t) {   // alle Orte eines Titels, mit Bögen in einer Reihenfolge, die kurz bleibt
    const l = w.l, p = l.map(o => D.v[o]), dauer = 260, a = rm() ? 1e9 : t - (w.t0 ??= t); g.lineWidth = 2; g.strokeStyle = GOLD; g.lineCap = "round"; let fertig = true;
    for (let i = 1; i < p.length; i++) { const q = Math.min(1, Math.max(0, a / dauer - (i - 1))); if (q < 1) fertig = false; if (q <= 0) break; const A = p[i - 1], B = p[i], om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))); if (om < 1e-5) continue; g.beginPath(); let an = false; const N = 28; for (let j = 0; j <= N * q; j++) { const s = j / N, u = Math.sin((1 - s) * om) / Math.sin(om), v = Math.sin(s * om) / Math.sin(om), h = 1 + Math.sin(s * Math.PI) * om * .09, x = auf([0, 1, 2].map(c => (A[c] * u + B[c] * v) * h)); if (x[2] < 0) { an = false; continue; } an ? g.lineTo(x[0], x[1]) : g.moveTo(x[0], x[1]); an = true; } g.globalAlpha = .8; g.stroke(); g.globalAlpha = 1; }
    gezeigt = []; l.forEach((o, i) => { if (a / dauer < i - .1) return; const x = auf(p[i]); if (x[2] < .02) return; g.fillStyle = "#0b1020"; g.strokeStyle = GOLD; g.lineWidth = 2.5; if (D.o[o][4]) g.setLineDash([3, 3]); g.beginPath(); g.arc(x[0], x[1], 7, 0, TAU); g.fill(); g.stroke(); g.setLineDash([]); if (!D.o[o][4]) { g.fillStyle = GOLD; g.beginPath(); g.arc(x[0], x[1], 3.2, 0, TAU); g.fill(); } gezeigt.push([{ o: [o], n: 1e4 - i, s: 1, w: 0, v: p[i], art: D.o[o][4] }, x[0], x[1], 8, x[2]]); });
    namen(); laufend = fertig ? 0 : 1;
  }

  // ---------- Bewegung ----------
  let letzt = 0;
  function bewegen(t) {
    const dt = Math.min(50, t - letzt || 16); letzt = t;
    if (S.flug) { const x = S.flug; x.t0 ??= t; const q = Math.min(1, (t - x.t0) / x.d), s = q < .5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2; S.lon = x.a[0] + x.w[0] * s; S.lat = x.a[1] + x.w[1] * s; S.z = Math.exp(x.a[2] + (x.b - x.a[2]) * s - x.hoch * Math.sin(Math.PI * s)); if (q >= 1) S.flug = null; }
    else if (!zeiger.size) { if (S.dreh) { S.lon += dt * .004; if ((S.dreh += dt) > 4e4) S.dreh = 0; } else if (S.vx || S.vy) { S.lon += S.vx * dt; S.lat += S.vy * dt; const b = .994 ** dt; S.vx *= b; S.vy *= b; if (Math.hypot(S.vx, S.vy) * R * RAD < .012) S.vx = S.vy = 0; } }
    S.lat = Math.max(-88, Math.min(88, S.lat)); S.lon = ((S.lon + 540) % 360 + 360) % 360 - 180; S.z = Math.max(1, Math.min(ZMAX, S.z));
  }
  function flieg(lat, lon, z = S.z) {
    S.dreh = false; S.vx = S.vy = 0; z = Math.max(1, Math.min(ZMAX, z)); let w = lon - S.lon; w -= Math.round(w / 360) * 360; const A = vec(S.lat, S.lon), B = vec(lat, lon), om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
    if (rm()) { S.lon = lon; S.lat = lat; S.z = z; S.flug = null; } else S.flug = { a: [S.lon, S.lat, Math.log(S.z)], w: [w, lat - S.lat], b: Math.log(z), hoch: Math.max(0, Math.min(Math.log(Math.min(S.z, z)), om * 1.2)), d: 550 + Math.min(900, om * 700) }; malen();
  }
  const zeiger = new Map(); let weit = 0, tat = null, doppel = 0;
  function greifen() {
    const xy = ev => { const r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }, los = ev => { if (!zeiger.delete(ev.pointerId)) return; if (zeiger.size) { tat = null; weit = 99; return; } if (performance.now() - (tat?.t || 0) > 70 || rm()) S.vx = S.vy = 0; if (weit < 8 && ev.type === "pointerup") tippen(...xy(ev)); malen(); };
    cv.addEventListener("pointerdown", ev => { cv.setPointerCapture(ev.pointerId); if (!zeiger.size) weit = 0; zeiger.set(ev.pointerId, xy(ev)); S.dreh = false; S.flug = null; S.vx = S.vy = 0; tat = { t: performance.now() }; });
    cv.addEventListener("pointermove", ev => {
      const a = zeiger.get(ev.pointerId); if (!a) return; const b = xy(ev), l = [...zeiger.values()]; if (l.length > 2) return;
      if (l.length === 2) { const o = l.find(x => x !== a), d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(b[0] - o[0], b[1] - o[1]), m0 = [(a[0] + o[0]) / 2, (a[1] + o[1]) / 2], m1 = [(b[0] + o[0]) / 2, (b[1] + o[1]) / 2]; zoomAn(m0, m1, d1 / Math.max(20, d0)); weit = 99; zeiger.set(ev.pointerId, b); malen(); return; }
      const dx = b[0] - a[0], dy = b[1] - a[1], t = performance.now(), dt = Math.max(1, t - (tat?.t || t)); weit += Math.hypot(dx, dy); if (weit < 8) return; zeiger.set(ev.pointerId, b); const g1 = 1 / (R * RAD), q = 1 / Math.max(.35, Math.cos(S.lat * RAD)), vx = -dx * g1 * q, vy = dy * g1; S.lon += vx; S.lat += vy; S.vx = S.vx * .5 + vx / dt * .5; S.vy = S.vy * .5 + vy / dt * .5; tat = { t }; malen();
    });
    cv.addEventListener("pointerup", los); cv.addEventListener("pointercancel", los); cv.addEventListener("wheel", ev => { ev.preventDefault(); S.dreh = false; S.flug = null; const p = xy(ev); zoomAn(p, p, Math.exp(-ev.deltaY * .0016)); malen(); }, { passive: false });
  }
  function zoomAn(p0, p1, k) { blick(); const a = ort2(...p0); S.z = Math.max(1, Math.min(ZMAX, S.z * k)); blick(); const b = ort2(...p1); if (a && b && S.z > 1.05) { let w = a[1] - b[1]; w -= Math.round(w / 360) * 360; if (Math.abs(w) < 40) { S.lon += w; S.lat = Math.max(-88, Math.min(88, S.lat + a[0] - b[0])); } } }
  function tippen(x, y) {
    const t = performance.now(); if (t - doppel < 300) { doppel = 0; const o = ort2(x, y); if (o) flieg(o[0], o[1], S.z * 2.4); return; } doppel = t; blick();
    let b = null, bd = 26; for (const q of gezeigt) { const d = Math.max(q[0].art ? 8 : 0, Math.hypot(q[1] - x, q[2] - y) - q[3]); if (d < bd) { bd = d; b = q[0]; } } if (b) { O.tipp(); ortZeig(b); return; }
    const o = ort2(x, y), i = o && landBei(...o); if (i != null) { O.tipp(); landZeig(i); } else if (S.wahl || S.weg) { O.tipp(); uebersicht(); }
  }
  function landBei(lat, lon) { for (const l of (K2 || K).laender) { let d = false; for (const r of l.r) { const p = r.l; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > lat) !== (p[j][1] > lat) && lon < (p[j][0] - p[i][0]) * (lat - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d; } if (d) return D.iso.get(l.iso) ?? null; } return null; }

  // ---------- Unten: Übersicht, Ort, Land, Weg eines Titels ----------
  const reihe = l => [...new Set(l)].filter(i => D.da[i]).sort((a, b) => (stand[b] === 1) * 2 + (stand[b] === 2) - (stand[a] === 1) * 2 - (stand[a] === 2) || D.t[b][3] - D.t[a][3]);
  const knopf = i => { const t = D.t[i], m = t[4].length; return `<div class="gbt" data-gt="${i}"><button data-gbauf="${i}" aria-label="${esc(t[2])}"><span>${esc(t[2])}</span>${stand[i] ? `<em class="${stand[i] === 1 ? "s" : "w"}">${O.zi(stand[i] === 1 ? "known" : "stern")}</em>` : ""}</button>${m > 1 ? `<button class="gbweg" data-gbweg="${i}" aria-label="Alle ${m} Drehorte von ${esc(t[2])} zeigen">${WEG}${m} Orte</button>` : `<small>${t[0] ? "Serie" : "Film"}</small>`}</div>`; };
  const WEG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18C6 8 18 16 19 6"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="6" r="2.4"/></svg>';
  function unten(h, zurueck = true) { const U = $("#gbU"); U.innerHTML = (zurueck ? `<button class="gbz" data-gbz aria-label="Zur Übersicht">✕</button>` : "") + h; U.scrollTop = 0; }
  function titelZeig(kopf, l) { const r = ++run, n = 24; let bis = n; unten(`${kopf}<div class="gbr">${l.slice(0, n).map(knopf).join("")}</div>`); const B = $(".gbr"); const nach = async von => { for (let i = von; i < Math.min(bis, l.length); i += 6) await Promise.all(l.slice(i, Math.min(bis, i + 6)).map(async j => { try { const u = await O.plakat(D.t[j][0], D.t[j][1], D.t[j][2]), b = B.querySelector(`[data-gt="${j}"] button`); if (r === run && b && u) { b.style.backgroundImage = `url('${u}')`; b.classList.add("da"); } } catch {} if (r !== run) throw 0; })).catch(() => { i = 1e9; }); };
    nach(0); B.addEventListener("scroll", () => { if (r === run && bis < l.length && B.scrollLeft + B.clientWidth > B.scrollWidth - 300) { const v = bis; bis += n; B.insertAdjacentHTML("beforeend", l.slice(v, bis).map(knopf).join("")); nach(v); } }, { passive: true }); }
  const eig = c => [c[1] ? `<i class="s">${zahl(c[1])} gesehen</i>` : "", c[2] ? `<i class="w">${zahl(c[2])} gemerkt</i>` : ""].join("");
  const landN = o => D.o[o][3] >= 0 ? D.l[D.o[o][3]][0] : "";
  function ortZeig(h, nur) {
    S.weg = null; S.wahl = { h }; const os = nur != null ? [nur] : h.o, l = reihe(os.flatMap(o => D.an[o])), c = zaehl(new Set(l)), o = os[0], mehr = h.o.length > 1;
    titelZeig(`<div class="gbk"><b>${esc(D.o[o][0])}</b><span>${[D.o[o][4] === 1 ? "Gegend" : "", esc(landN(o)), viel(c[0], "Titel", "Titel"), eig(c)].filter(Boolean).join(" · ")}</span></div>${mehr ? `<div class="gbo"><button data-gbo="-1" class="${nur == null ? "on" : ""}">Alle ${zahl(h.o.length)} Orte hier</button>${h.o.slice(0, 30).map(x => `<button data-gbo="${x}" class="${nur === x ? "on" : ""}">${esc(D.o[x][0])} <small>${zaehl(D.an[x])[0]}</small></button>`).join("")}</div>` : ""}`, l);
    if (nur != null) flieg(D.o[nur][1], D.o[nur][2], Math.max(S.z, 14)); else malen();
  }
  function landZeig(i, hin) {
    S.weg = null; S.wahl = { land: i }; const l = reihe([...D.landT[i]]), c = zaehl(D.landT[i]), b = D.landO[i], nur = b == null ? 0 : reihe(D.an[b]).filter(t => !D.t[t][4].some(o => o !== b && D.o[o][3] === i)).length;
    if (l.length) titelZeig(`<div class="gbk"><b>${esc(D.l[i][0])}</b><span>${[viel(c[0], "Titel", "Titel"), eig(c), nur ? `bei ${zahl(nur)} ist nur das Land bekannt` : ""].filter(Boolean).join(" · ")}</span></div>`, l); else { run++; unten(`<div class="gbk"><b>${esc(D.l[i][0])}</b><span>${S.f === "alle" ? "Hier ist kein Titel bekannt" : "Hier ist noch keiner deiner Titel entstanden"}</span></div>${S.f === "alle" ? "" : `<button class="gballe" data-gbf="alle">Alle Titel zeigen</button>`}`); }
    if (hin) { const o = mitte(i); if (o) flieg(o[0], o[1], o[2]); } else malen();
  }
  function mitte(i) { const l = K.laender.find(x => x.iso === D.l[i][1]), r = l?.r.reduce((a, b) => b.w > a.w ? b : a); if (!r) { const o = D.o.find(x => x[3] === i); return o && [o[1], o[2], 6]; } return [Math.asin(r.m[2]) / RAD, Math.atan2(r.m[1], r.m[0]) / RAD, Math.max(1.3, Math.min(9, .75 / r.w))]; }
  function wegZeig(i) {
    const t = D.t[i], offen = [...t[4]].sort((a, b) => D.o[a][2] - D.o[b][2]), l = [offen.shift()]; while (offen.length) { const v = D.v[l.at(-1)]; let b = 0, bd = -2; offen.forEach((o, j) => { const d = v[0] * D.v[o][0] + v[1] * D.v[o][1] + v[2] * D.v[o][2]; if (d > bd) { bd = d; b = j; } }); l.push(offen.splice(b, 1)[0]); }
    S.wahl = null; S.weg = { i, l }; laufend = 1; run++; const r = run, laender = new Set(l.map(o => D.o[o][3]).filter(x => x >= 0)).size;
    unten(`<div class="gbwt">${knopf(i)}<div class="gbk"><b>${esc(t[2])}</b><span>${[t[0] ? "Serie" : "Film", viel(l.length, "Drehort", "Drehorte"), laender > 1 ? laender + " Länder" : ""].filter(Boolean).join(" · ")}</span><div class="gbo">${l.map(o => `<button data-gbf2="${o}">${esc(D.o[o][0])}</button>`).join("")}</div></div></div>`);
    O.plakat(t[0], t[1], t[2]).then(u => { const b = $(".gbwt [data-gbauf]"); if (r === run && b && u) { b.style.backgroundImage = `url('${u}')`; b.classList.add("da"); } }).catch(() => {});
    let m = [0, 0, 0]; l.forEach(o => { m = m.map((x, c) => x + D.v[o][c]); }); const q = Math.hypot(...m) || 1; m = m.map(x => x / q); const w = Math.max(...l.map(o => Math.acos(Math.max(-1, Math.min(1, m[0] * D.v[o][0] + m[1] * D.v[o][1] + m[2] * D.v[o][2]))))); flieg(Math.asin(m[2]) / RAD, Math.atan2(m[1], m[0]) / RAD, Math.min(24, .62 / Math.sin(Math.max(.02, Math.min(1.2, w)))));
  }
  function uebersicht() {   // dein Anteil an der Welt: Länder als Balken, daneben die Zahlen
    run++; S.wahl = S.weg = null; laufend = 0; const wer = S.f === "watch" ? 2 : S.f === "seen" || stand.includes(1) ? 1 : 0, C = D.l.map((_, i) => { const c = zaehl(D.landT[i]); return [i, wer ? c[wer] : c[0]]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1]), leer = S.f !== "alle" && !C.length, mx = C[0]?.[1] || 1, orte = D.o.reduce((a, o, j) => a + (o[4] < 2 && D.an[j].some(t => D.da[t] && (!wer || stand[t] === wer)) ? 1 : 0), 0);
    const wort = wer === 1 ? "Deine gesehenen Titel" : wer === 2 ? "Deine Merkliste" : "Alle Titel";
    unten(leer ? `<div class="gbk"><b>Noch nichts auf der Karte</b><span>${S.f === "seen" ? "Markierst du Titel als gesehen, leuchten ihre Drehorte hier golden." : "Merkst du dir Titel, leuchten ihre Drehorte hier blau."}</span></div><button class="gballe" data-gbf="alle">Alle Titel zeigen</button>`
      : `<div class="gbzahl"><div><b>${zahl(C.length)}</b><span>${C.length === 1 ? "Land" : "Länder"}</span></div><div><b>${zahl(orte)}</b><span>${orte === 1 ? "Ort" : "Orte"}</span></div><p>${wort}<br><small>${D.q === "erfunden" ? "Erfundene Beispiele" : "Tipp auf einen Punkt oder ein Land"}</small></p></div><div class="gbl ${wer === 1 ? "s" : wer === 2 ? "w" : ""}">${C.slice(0, 6).map(([i, n]) => `<button data-gbl="${i}"><span>${esc(D.l[i][0])}</span><i style="--b:${Math.max(3, n / mx * 100).toFixed(1)}%"></i><b>${zahl(n)}</b></button>`).join("")}</div>`, false); malen();
  }
  function irgendwo() { const eigen = D.o.map((o, i) => i).filter(i => D.o[i][4] === 0 && D.an[i].filter(t => D.da[t]).length >= (S.f === "alle" ? 3 : 1)); if (!eigen.length) { O.sag("Hier ist noch kein Ort zu sehen"); return; } const i = eigen[Math.random() * eigen.length | 0], c = zaehl(D.an[i]); ortZeig({ o: [i], n: c[0], s: c[1], w: c[2], v: D.v[i], art: 0 }); flieg(D.o[i][1], D.o[i][2], 7); }
  // ---------- Suche ----------
  function suchen(q) {
    const s = flach(q), B = $("#gbS"); if (s.length < 2) { B.innerHTML = ""; B.hidden = true; return; } D.fo ||= D.o.map(o => flach(o[0])); D.ft ||= D.t.map(t => flach(t[2])); D.fl ||= D.l.map(l => flach(l[0]));
    const fund = (F, n, gew) => { const a = []; F.forEach((x, i) => { const p = x.indexOf(s); if (p >= 0) a.push([i, (x === s ? 2 : !p || x[p - 1] === " " ? 1 : 0) * 1e5 + gew(i)]); }); return a.sort((x, y) => y[1] - x[1]).slice(0, n).map(x => x[0]); };
    const l = fund(D.fl, 2, i => D.landT[i].size), o = fund(D.fo, 5, i => D.an[i].length).filter(i => D.o[i][4] < 2), t = fund(D.ft, 8, i => D.t[i][3]);
    B.hidden = false; B.innerHTML = l.map(i => `<button data-gbs="l${i}">${O.zi("haus")}<b>${esc(D.l[i][0])}</b><small>Land</small></button>`).join("") + o.map(i => `<button data-gbs="o${i}"><em></em><b>${esc(D.o[i][0])}</b><small>${esc(landN(i))} · ${viel(D.an[i].length, "Titel", "Titel")}</small></button>`).join("") + t.map(i => `<button data-gbs="t${i}">${WEG}<b>${esc(D.t[i][2])}</b><small>${D.t[i][0] ? "Serie" : "Film"} · ${viel(D.t[i][4].length, "Drehort", "Drehorte")}</small></button>`).join("") || `<p>Nichts gefunden. Nicht zu jedem Titel sind Drehorte bekannt.</p>`;
  }
  function gefunden(k) { const i = +k.slice(1); suchZu(); if (k[0] !== "t" && S.f !== "alle") filter("alle", true); if (k[0] === "l") landZeig(i, true); else if (k[0] === "t") wegZeig(i); else { const c = zaehl(D.an[i]); ortZeig({ o: [i], n: c[0], s: c[1], w: c[2], v: D.v[i], art: D.o[i][4] }); flieg(D.o[i][1], D.o[i][2], D.o[i][4] ? 5 : 12); } }
  function suchZu() { S.such = false; $("#gbQ").blur(); $("#gbQ").value = ""; $("#gbS").innerHTML = ""; $("#gbS").hidden = true; O.dlg.classList.remove("gbsu"); }
  function filter(k, still) { S.f = k; eigene(); O.dlg.querySelectorAll("#gbF button").forEach(b => { b.classList.toggle("on", b.dataset.gbf === k); b.setAttribute("aria-pressed", b.dataset.gbf === k); }); if (!still) uebersicht(); }
  function info() { const I = $("#gbI"); I.hidden = !I.hidden; if (!I.hidden) I.innerHTML = `<b>Was die Zeichen bedeuten</b><p><em class="p"></em>Punkt: ein genauer Ort. Je größer, desto mehr Titel.</p><p><em class="r"></em>Ring: eine ganze Gegend, zum Beispiel ein Bundesstaat. Genauer ist es nicht bekannt.</p><p><em class="f"></em>Leuchtendes Land: Hier entstanden Titel von dir.</p><b>Woher kommen die Orte?</b><p>Aus <a href="https://www.wikidata.org/wiki/Property:P915" target="_blank" rel="noopener">Wikidata</a>, einer freien Datenbank, die Freiwillige pflegen. ${zahl(D.t.length)} Titel stehen auf der Karte. Einträge können fehlen oder ungenau sein. Die Umrisse stammen von Natural Earth, Plakate und Titel von TMDB.</p>`; }

  async function feiner() { if (laedt2 || K2) return; laedt2 = true; try { K2 = karte(await O.holen("weltfein")); malen(); } catch { setTimeout(() => { laedt2 = false; }, 2e4); } }
  function messen() { if (!cv?.isConnected) return; const r = cv.parentElement, w = r.clientWidth, h = r.clientHeight; if (!w || W === w && H === h) return; W = w; H = h; dpr = Math.min(2.5, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; cl.clear(); malen(); }
  function klick(ev) {
    const q = s => ev.target.closest(s), d = (s, k) => q(s)?.dataset[k]; let v;
    if ((v = d("[data-gbf]", "gbf"))) { O.tipp(); filter(v); } else if (q("[data-gbz]")) { O.tipp(); uebersicht(); } else if ((v = d("[data-gbl]", "gbl"))) { O.tipp(); landZeig(+v, true); } else if ((v = d("[data-gbauf]", "gbauf"))) { const t = D.t[+v]; O.tipp(); O.auf(t[0] ? "tv" : "movie", t[1]); } else if ((v = d("[data-gbweg]", "gbweg"))) { O.tipp(); wegZeig(+v); }
    else if ((v = d("[data-gbo]", "gbo"))) { O.tipp(); ortZeig(S.wahl.h, +v < 0 ? null : +v); } else if ((v = d("[data-gbf2]", "gbf2"))) { O.tipp(); flieg(D.o[+v][1], D.o[+v][2], Math.max(S.z, 10)); } else if (q("#gbW")) { O.tipp(); irgendwo(); } else if (q("#gbInf")) { O.tipp(); info(); } else if (q("#gbLupe")) { O.tipp(); if (S.such) suchZu(); else { S.such = true; O.dlg.classList.add("gbsu"); $("#gbQ").focus(); } } else if ((v = d("[data-gbs]", "gbs"))) { O.tipp(); gefunden(v); }
    if (!q("#gbI") && !q("#gbInf")) $("#gbI").hidden = true;
  }
  window.GLOBUS = {
    async auf(o) {
      O = o; O.body.innerHTML = `<div class="gbkopf"><div id="gbF" class="segs" role="group" aria-label="Welche Titel?">${[["alle", "Alle"], ["seen", "Gesehen"], ["watch", "Gemerkt"]].map(([k, l]) => `<button data-gbf="${k}" class="${k}${S.f === k ? " on" : ""}" aria-pressed="${S.f === k}"><i></i>${l}</button>`).join("")}</div><button id="gbLupe" aria-label="Ort oder Titel suchen"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2 20.5 20.5"/></svg></button><button id="gbInf" aria-label="Was bedeuten die Zeichen?">ⓘ</button><input id="gbQ" type="search" placeholder="Ort, Land oder Titel" aria-label="Ort, Land oder Titel suchen" autocomplete="off" enterkeyhint="search"></div><div id="gbS" hidden></div><div id="gbI" hidden></div><div id="gbG"><canvas aria-label="Drehbare Weltkugel mit Drehorten" role="img"></canvas><button id="gbW">Irgendwohin</button></div><div id="gbU"><p class="gblad">Die Welt wird geladen …</p></div>`;
      cv = $("#gbG canvas"); g = cv.getContext("2d"); W = H = 0;
      try { if (!D) { const [d, k] = await Promise.all([O.holen("drehorte"), O.holen("welt")]); D = d; bauen(); K = karte(k); } } catch { $("#gbU").innerHTML = `<p class="gblad">Der Globus braucht beim ersten Mal Netz. Schließen und noch einmal öffnen.</p>`; return; }
      if (!O.body.contains(cv)) return; if (O.body._gb) O.body.removeEventListener("click", O.body._gb); O.body.addEventListener("click", O.body._gb = klick); $("#gbQ").addEventListener("input", ev => suchen(ev.target.value)); greifen(); new ResizeObserver(messen).observe($("#gbG")); S.such = false; O.dlg.classList.remove("gbsu"); Object.assign(S, { vx: 0, vy: 0, flug: null, z: 1, lat: 30, dreh: rm() ? 0 : 1 }); zeiger.clear(); eigene(); messen(); uebersicht();
    },
    neu() { if (D && O?.dlg.open && cv?.isConnected) { eigene(); const w = S.wahl, x = S.weg; if (x) wegZeig(x.i); else if (w?.h) ortZeig(w.h); else if (w?.land != null) landZeig(w.land); else uebersicht(); } },
    _: { S, flieg, ortZeig, landZeig, wegZeig, uebersicht, suchen, auf: v => { blick(); return auf(v); }, get D() { return D; }, get K2() { return K2; }, get gezeigt() { return gezeigt; }, get stand() { return stand; } }
  };
})();
