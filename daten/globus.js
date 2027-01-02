// 🌍 Drehort-Globus: wo Filme und Serien gedreht wurden. Orte aus Wikidata (CC0), Umrisse aus Natural Earth (gemeinfrei), Bilder und Titel von TMDB
// Fotos von Wikimedia Commons, Texte aus Wikipedia, beides erst beim Ansehen geladen. Zwei Karten: „Gedreht“ (P915) und „Spielt“ (P840)
// Punkt = genauer Ort, Ring = Gegend (Bundesstaat, Insel, Gebirge), ganze Länder leuchten als Fläche
(() => {
  const TAU = Math.PI * 2, RAD = Math.PI / 180, ZMAX = 90, GOLD = "#ffc14d", BLAU = "#6aa5ff", GRAU = "#9fb0cf", TUERK = "#4fd8c4";
  let O = null, D = null, K = null, K2 = null, laedt2 = false, cv = null, g = null, W = 0, H = 0, dpr = 1, R = 100, run = 0;
  const S = { lon: 10, lat: 30, z: 1, f: "alle", wahl: null, weg: null, vx: 0, vy: 0, flug: null, such: false, dreh: false, m: "dreh", farbe: false, g: 0, reise: null };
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
  const orteVon = t => t[S.m === "spiel" ? 6 : 4], hatOrt = o => D.o[o][4] !== 3;
  function bauen() {
    D.v = D.o.map(o => o[4] === 3 ? [0, 0, 0] : vec(o[1], o[2])); D.iso = new Map(D.l.map((l, i) => [l[1], i])); D.key = new Map(D.t.map((t, i) => [key(t), i])); D.fo = D.ft = null;
    D.landO = D.l.map(() => null); D.o.forEach((o, j) => { if (o[4] === 2 && o[3] >= 0) D.landO[o[3]] = j; });
    D.je = Object.fromEntries([["dreh", 4], ["spiel", 6]].map(([m, f]) => { const an = D.o.map(() => []), landT = D.l.map(() => new Set()); D.t.forEach((t, i) => t[f].forEach(o => { an[o].push(i); const l = D.o[o][3]; if (l >= 0) landT[l].add(i); })); return [m, { an, landT }]; })); modus(S.m);
  }
  function modus(m) { S.m = m; Object.assign(D, D.je[m]); cl.clear(); landC.m = null; }
  let stand = null;   // je Titel: 1 gesehen, 2 gemerkt
  function eigene() { stand = D.t.map(t => O.stand(key(t))); D.da = stand.map((s, i) => (S.f === "alle" || S.f === "seen" && s === 1 || S.f === "watch" && s === 2) && (!S.g || D.t[i][5].includes(S.g))); cl.clear(); }
  const zaehl = l => { let a = 0, s = 0, w = 0; for (const i of l) if (D.da[i]) { a++; if (stand[i] === 1) s++; else if (stand[i] === 2) w++; } return [a, s, w]; };
  // Nahe Orte zusammenfassen, je Zoomstufe einmal gerechnet
  const cl = new Map();
  function haufen() {
    const st = Math.round(Math.log(S.z) / Math.log(1.3)), k = st + "|" + Math.round(Math.min(W, H) / 40); if (cl.has(k)) return cl.get(k);
    const r = 25 / (Math.min(W, H) * .46 * 1.3 ** st), grenz = Math.cos(r), zelle = Math.max(r, .0005) * 1.01, gitter = new Map(), aus = [], l = [];
    D.o.forEach((o, i) => { if (o[4] > 1) return; const c = zaehl(D.an[i]); if (c[0]) l.push([i, ...c]); }); l.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const Z = v => v.map(x => Math.floor(x / zelle));
    for (const x of l) {
      const v = D.v[x[0]], q = Z(v); let bei = null, best = grenz;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const h of gitter.get(`${q[0] + a},${q[1] + b},${q[2] + c}`) || []) { const d = h.v[0] * v[0] + h.v[1] * v[1] + h.v[2] * v[2]; if (d > best && (D.o[x[0]][4] === h.art)) { best = d; bei = h; } }
      if (bei) { bei.o.push(x[0]); bei.n += x[1]; bei.s += x[2]; bei.w += x[3]; } else { const h = { v, o: [x[0]], n: x[1], s: x[2], w: x[3], art: D.o[x[0]][4] }; aus.push(h); const s = q.join(); gitter.has(s) ? gitter.get(s).push(h) : gitter.set(s, [h]); }
    }
    for (const h of aus) if (h.o.length > 1 && /studio/i.test(D.o[h.o[0]][0])) { const a = zaehl(D.an[h.o[0]])[0], j = h.o.findIndex(o => !/studio/i.test(D.o[o][0])); if (j > 0 && zaehl(D.an[h.o[j]])[0] > a * .4) h.o.unshift(h.o.splice(j, 1)[0]); }   // die Stadt ist als Name verständlicher als das Studio daneben
    aus.sort((a, b) => a.n - b.n); if (cl.size > 12) cl.clear(); cl.set(k, aus); return aus;
  }

  // Genres: je Titel zählt das eigenste (steht vorn), je Punkt gewinnt das häufigste
  const genres = l => { const n = {}; for (const i of new Set(l)) if (D.da[i]) { const g = S.g || D.t[i][5][0]; if (g) n[g] = (n[g] || 0) + 1; } return Object.entries(n).map(([g, n]) => [+g, n]).sort((a, b) => b[1] - a[1]); };
  const farbG = g => O.gfarbe(g) || GRAU, farbe = h => S.farbe ? (h.gf ??= (x => x ? farbG(x[0]) : GRAU)(genres(h.o.flatMap(o => D.an[o]))[0])) : h.s ? GOLD : h.w ? BLAU : GRAU;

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
    g.restore(); gezeigt = []; const weg = S.weg || S.reise;
    for (const h of haufen()) { const p = auf(h.v); if (p[2] < .04 || p[0] < -20 || p[1] < -20 || p[0] > W + 20 || p[1] > H + 20) continue; gezeigt.push([h, p[0], p[1], gross(h), p[2]]); }
    g.globalAlpha = weg ? .22 : 1;
    for (const [h, x, y, r, z] of gezeigt) {
      const c = farbe(h), an = S.wahl?.h && S.wahl.h.o[0] === h.o[0], a = (weg ? .22 : 1) * Math.min(1, .35 + z * 1.2); g.globalAlpha = a;
      if (h.art === 1) { g.setLineDash([3, 3]); g.strokeStyle = c; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, r + 2, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = a * .18; g.fillStyle = c; g.fill(); }
      else { g.globalAlpha = a * (h.s || h.w ? .28 : .16); g.fillStyle = c; g.beginPath(); g.arc(x, y, r + 4, 0, TAU); g.fill(); g.globalAlpha = a * (h.s || h.w ? .95 : .72); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
      if (S.farbe && (h.s || h.w) && !h.art) { g.globalAlpha = a; g.strokeStyle = h.s ? GOLD : BLAU; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 2.5, 0, TAU); g.stroke(); }
      if (an) { g.globalAlpha = 1; g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 5, 0, TAU); g.stroke(); }
    }
    g.globalAlpha = 1; if (S.reise) reiseMalen(); else if (weg) wegMalen(weg, t); else namen(); const Z = $("#gbAll"), nah = (S.flug ? Math.exp(S.flug.b) : S.z) > 1.15 && !S.reise; if (Z.hidden === nah) Z.hidden = !nah; if (laufend || S.flug || S.dreh || Math.abs(S.vx) + Math.abs(S.vy) > 0) malen();
  }
  const landC = { m: null, l: [] };
  function landZ(i) { if (landC.m !== D.da) { landC.m = D.da; landC.l = D.l.map((_, j) => zaehl(D.landT[j])); } return landC.l[i]; }
  function namen() {
    const belegt = [[W - 150, H - 52, W, H], [0, H - 52, 175, H], ...($("#gbAll").hidden ? [] : [[W - 60, H - 104, W, H - 52]])]; g.font = "600 12px system-ui, sans-serif"; g.textBaseline = "middle"; g.lineJoin = "round"; const hoechst = S.z < 1.5 ? 7 : 16; let k = 0;
    const setz = (t, x, y, r, farbe) => { const b = g.measureText(t).width, s = x + r + 6 + b > W - 4 ? x - r - 6 - b : x + r + 6, q = [s - 3, y - 9, s + b + 3, y + 9]; if (q[0] < 2 || q[1] < 46 || q[3] > H - 4 || belegt.some(a => a[0] < q[2] && a[2] > q[0] && a[1] < q[3] && a[3] > q[1])) return false; belegt.push(q); g.strokeStyle = "rgba(8,12,24,.9)"; g.lineWidth = 3.5; g.strokeText(t, s, y); g.fillStyle = farbe; g.fillText(t, s, y); return true; };
    const l = gezeigt.filter(x => x[4] > .3).sort((a, b) => (S.wahl?.h?.o[0] === b[0].o[0]) - (S.wahl?.h?.o[0] === a[0].o[0]) || b[0].n - a[0].n); for (const [h, x, y, r] of l) { if (k >= hoechst) break; if (setz(D.o[h.o[0]][0], x, y, r, h.s ? "#ffe2a8" : h.w ? "#cfe0ff" : "#dfe6f4")) k++; }
  }
  function bogen(A, B, q) {   // Bogen von A nach B, bis zum Anteil q
    const om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))); if (om < 1e-5) return; g.beginPath(); let an = false; const N = 28;
    for (let j = 0; j <= N * q; j++) { const s = j / N, u = Math.sin((1 - s) * om) / Math.sin(om), v = Math.sin(s * om) / Math.sin(om), h = 1 + Math.sin(s * Math.PI) * om * .09, x = auf([0, 1, 2].map(c => (A[c] * u + B[c] * v) * h)); if (x[2] < 0) { an = false; continue; } an ? g.lineTo(x[0], x[1]) : g.moveTo(x[0], x[1]); an = true; } g.stroke();
  }
  function wegMalen(w, t) {   // alle Orte eines Titels. Gold = gedreht, türkise Raute = spielt hier, beides zusammen = beides. Die gewählte Ebene hat die Bögen, die andere ist blass
    const spielt = w.m === "spiel", l = spielt ? w.sp : w.l, neben = spielt ? w.l : w.sp, F = spielt ? TUERK : GOLD, p = l.map(o => D.v[o]), dauer = 260, a = rm() ? 1e9 : t - (w.t0 ??= t); g.lineWidth = 2; g.strokeStyle = F; g.lineCap = "round"; g.globalAlpha = .8; let fertig = true;
    for (let i = 1; i < p.length; i++) { const q = Math.min(1, Math.max(0, a / dauer - (i - 1))); if (q < 1) fertig = false; if (q <= 0) break; bogen(p[i - 1], p[i], q); } g.globalAlpha = 1; gezeigt = [];
    const raute = (x, r) => { g.beginPath(); g.moveTo(x[0], x[1] - r); g.lineTo(x[0] + r, x[1]); g.lineTo(x[0], x[1] + r); g.lineTo(x[0] - r, x[1]); g.closePath(); }; const punkt = (o, f, s, i, a = 1) => { const x = auf(D.v[o]); if (x[2] < .02) return; g.fillStyle = "#0b1020"; g.strokeStyle = f; g.lineWidth = 2.5; g.globalAlpha = a; if (D.o[o][4]) g.setLineDash([3, 3]); if (s) raute(x, 9); else { g.beginPath(); g.arc(x[0], x[1], 7, 0, TAU); } g.fill(); g.stroke(); g.setLineDash([]); if (!D.o[o][4]) { g.fillStyle = f; g.beginPath(); g.arc(x[0], x[1], 3.2, 0, TAU); g.fill(); } if (w.l.includes(o) && w.sp.includes(o)) { g.globalAlpha = .8; g.strokeStyle = TUERK; g.lineWidth = 2.2; raute(x, 13.5); g.stroke(); g.globalAlpha = .16; g.fillStyle = TUERK; g.fill(); } g.globalAlpha = 1; gezeigt.push([{ o: [o], n: 1e4 - i, s: s ? 0 : 1, w: 0, v: D.v[o], art: D.o[o][4] }, x[0], x[1], 8, x[2]]); };
    neben.forEach((o, i) => { if (!l.includes(o)) punkt(o, spielt ? GOLD : TUERK, !spielt, 500 + i, .5); }); l.forEach((o, i) => { if (a / dauer >= i - .1) { const b = w.l.includes(o); punkt(o, b ? GOLD : TUERK, !b, i); } });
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
  function flieg(lat, lon, z = S.z, k = 1) {
    S.dreh = false; S.vx = S.vy = 0; z = Math.max(1, Math.min(ZMAX, z)); let w = lon - S.lon; w -= Math.round(w / 360) * 360; const A = vec(S.lat, S.lon), B = vec(lat, lon), om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
    if (rm()) { S.lon = lon; S.lat = lat; S.z = z; S.flug = null; } else S.flug = { a: [S.lon, S.lat, Math.log(S.z)], w: [w, lat - S.lat], b: Math.log(z), hoch: Math.max(0, Math.min(Math.log(Math.min(S.z, z)), om * 1.2)), d: (550 + Math.min(900, om * 700)) / k }; malen();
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
    let b = null, bd = 26; for (const q of gezeigt) { const d = Math.max(q[0].art ? 8 : 0, Math.hypot(q[1] - x, q[2] - y) - q[3]); if (d < bd) { bd = d; b = q[0]; } } if (b) { O.tipp(); if (S.reise) return; ortZeig(b); return; }
    const o = ort2(x, y), i = o && landBei(...o); if (S.reise) return; if (i != null) { O.tipp(); landZeig(i); } else if (S.wahl && !S.wahl.genre || S.weg) { O.tipp(); uebersicht(); }
  }
  function landBei(lat, lon) { for (const l of (K2 || K).laender) { let d = false; for (const r of l.r) { const p = r.l; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > lat) !== (p[j][1] > lat) && lon < (p[j][0] - p[i][0]) * (lat - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d; } if (d) return D.iso.get(l.iso) ?? null; } return null; }

  // ---------- Unten: Übersicht, Ort, Land, Weg eines Titels ----------
  const reihe = l => [...new Set(l)].filter(i => D.da[i]).sort((a, b) => (stand[b] === 1) * 2 + (stand[b] === 2) - (stand[a] === 1) * 2 - (stand[a] === 2) || D.t[b][3] - D.t[a][3]);
  const knopf = i => { const t = D.t[i], m = new Set([...t[4], ...t[6]]).size; return `<div class="gbt" data-gt="${i}"><button data-gbauf="${i}" aria-label="${esc(t[2])}"><span>${esc(t[2])}</span>${stand[i] ? `<em class="${stand[i] === 1 ? "s" : "w"}">${O.zi(stand[i] === 1 ? "known" : "stern")}</em>` : ""}</button>${m > 1 ? `<button class="gbweg" data-gbweg="${i}" aria-label="Alle ${m} Orte von ${esc(t[2])} zeigen">${WEG}${m} Orte</button>` : `<small>${t[0] ? "Serie" : "Film"}</small>`}</div>`; };
  const WEG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18C6 8 18 16 19 6"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="6" r="2.4"/></svg>';
  function unten(h, zurueck = true) { const U = $("#gbU"); U.innerHTML = (zurueck ? `<button class="gbz" data-gbz aria-label="Zur Übersicht">✕</button>` : "") + h; U.scrollTop = 0; O.dlg.classList.toggle("gbrei", !!S.reise); }
  function titelZeig(kopf, l, ab) { const r = ++run, n = 24; let bis = Math.max(n, ab || 0); unten(`${kopf}<div class="gbr">${l.slice(0, bis).map(knopf).join("")}</div>`); const B = $(".gbr"); const nach = async von => { for (let i = von; i < Math.min(bis, l.length); i += 6) await Promise.all(l.slice(i, Math.min(bis, i + 6)).map(async j => { try { const u = await O.plakat(D.t[j][0], D.t[j][1], D.t[j][2]), b = B.querySelector(`[data-gt="${j}"] button`); if (r === run && b && u) { b.style.backgroundImage = `url('${u}')`; b.classList.add("da"); } } catch {} if (r !== run) throw 0; })).catch(() => { i = 1e9; }); };
    nach(0); B.addEventListener("scroll", () => { if (r === run && bis < l.length && B.scrollLeft + B.clientWidth > B.scrollWidth - 300) { const v = bis; bis += n; B.insertAdjacentHTML("beforeend", l.slice(v, bis).map(knopf).join("")); nach(v); } }, { passive: true }); }
  const eig = c => [c[1] ? `<i class="s">${zahl(c[1])} gesehen</i>` : "", c[2] ? `<i class="w">${zahl(c[2])} gemerkt</i>` : ""].join("");
  const landN = o => D.o[o][3] >= 0 ? D.l[D.o[o][3]][0] : "";
  const ERF = "Ohne Platz auf der Karte", balken = l => { const G = genres(l), n = G.reduce((a, x) => a + x[1], 0); return n < 2 ? "" : `<div class="gbge"><div aria-hidden="true">${G.map(([g, x]) => `<i style="flex:${x};background:${farbG(g)}"></i>`).join("")}</div><small>${G.slice(0, 4).map(([g, x]) => `<span><i style="background:${farbG(g)}"></i>${esc(O.gname(g))} <b>${zahl(x)}</b></span>`).join("")}</small></div>`; };
  const meta = o => D.m?.[o] || ["", "", ""], foto = (o, b) => { const n = meta(o)[0]; return n ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(n).replace(/'/g, "%27")}?width=${b}` : ""; }, wikiUrl = w => { const [l, ...t] = w.split(":"); return `https://${l}.wikipedia.org/wiki/${encodeURIComponent(t.join(":").replace(/ /g, "_"))}`; };
  let mLaedt = null; const orteLaden = () => D.m ? Promise.resolve() : mLaedt ||= O.holen("orte").then(x => { if (x.id === D.id) D.m = x.m; }).catch(() => {}).finally(() => { mLaedt = null; });
  function karteFuellen(o) {   // Foto, Kurztext und Link, sobald sie da sind
    const r = run; orteLaden().then(() => { const K = $(".gbka"); if (r !== run || !K || !D.m) return; const m = meta(o), B = K.querySelector(".gbfo"), T = K.querySelector(".gbtx"); if (T && m[1]) T.textContent = m[1]; K.classList.toggle("ohne", !m[0]); if (!m[0]) return;
      const im = new Image(); im.onload = () => { if (r === run && B.isConnected) { B.style.backgroundImage = `url('${im.src}')`; B.classList.add("da"); } }; im.onerror = () => { if (r === run) K.classList.add("ohne"); }; im.src = foto(o, 330); });
  }
  function ortZeig(h, nur) {
    S.weg = S.reise = null; laufend = 0; S.wahl = { h, nur }; const os = nur != null ? [nur] : h.o, l = reihe(os.flatMap(o => D.an[o])), c = zaehl(new Set(l)), o = os[0], mehr = h.o.length > 1, erf = !hatOrt(o);
    titelZeig(`<div class="gbka"><button class="gbfo" data-gbfo="${o}" aria-label="Mehr über ${esc(D.o[o][0])}">${O.zi("bild")}</button><div class="gbk"><b>${esc(D.o[o][0])}</b><span class="gbtx"></span><span>${[D.o[o][4] === 1 ? "Gegend" : erf ? ERF : "", esc(landN(o)), viel(c[0], "Titel", "Titel"), eig(c)].filter(Boolean).join(" · ")}</span><button class="gbmeh" data-gbfo="${o}">Mehr über diesen Ort</button></div></div>${balken(l)}${mehr ? `<div class="gbo"><button data-gbo="-1" class="${nur == null ? "on" : ""}">Alle ${zahl(h.o.length)} Orte hier</button>${h.o.slice(0, 30).map(x => `<button data-gbo="${x}" class="${nur === x ? "on" : ""}">${esc(D.o[x][0])} <small>${zaehl(D.an[x])[0]}</small></button>`).join("")}</div>` : ""}`, l); karteFuellen(o);
    if (nur != null) flieg(D.o[nur][1], D.o[nur][2], Math.max(S.z, 14)); else malen();
  }
  function landZeig(i, hin) {
    S.weg = S.reise = null; laufend = 0; S.wahl = { land: i }; const l = reihe([...D.landT[i]]), c = zaehl(D.landT[i]), b = D.landO[i], nur = b == null ? 0 : reihe(D.an[b]).filter(t => !orteVon(D.t[t]).some(o => o !== b && D.o[o][3] === i)).length;
    if (l.length) titelZeig(`<div class="gbk"><b>${esc(D.l[i][0])}</b><span>${[viel(c[0], "Titel", "Titel"), eig(c), nur ? `bei ${zahl(nur)} ist nur das Land bekannt` : ""].filter(Boolean).join(" · ")}</span></div>${balken(l)}`, l); else { run++; unten(`<div class="gbk"><b>${esc(D.l[i][0])}</b><span>${S.g ? "Hier ist kein Titel mit dem Genre " + esc(O.gname(S.g)) + " zu sehen" : S.f === "alle" ? "Hier ist kein Titel bekannt" : S.m === "spiel" ? "Hier spielt noch keiner deiner Titel" : "Hier ist noch keiner deiner Titel entstanden"}</span></div>${S.g ? `<button class="gballe" data-gbg="${S.g}">Alle Genres zeigen</button>` : S.f === "alle" ? "" : `<button class="gballe" data-gbf="alle">Alle Titel zeigen</button>`}`); }
    if (hin) { const o = mitte(i); if (o) flieg(o[0], o[1], o[2]); } else malen();
  }
  function mitte(i) { const l = K.laender.find(x => x.iso === D.l[i][1]), r = l?.r.reduce((a, b) => b.w > a.w ? b : a); if (!r) { const o = D.o.find(x => x[3] === i); return o && [o[1], o[2], 6]; } return [Math.asin(r.m[2]) / RAD, Math.atan2(r.m[1], r.m[0]) / RAD, Math.max(1.3, Math.min(9, .75 / r.w))]; }
  const kette = l => { const offen = [...l].sort((a, b) => D.o[a][2] - D.o[b][2]), k = offen.length ? [offen.shift()] : []; while (offen.length) { const v = D.v[k.at(-1)]; let b = 0, bd = -2; offen.forEach((o, j) => { const d = v[0] * D.v[o][0] + v[1] * D.v[o][1] + v[2] * D.v[o][2]; if (d > bd) { bd = d; b = j; } }); k.push(offen.splice(b, 1)[0]); } return k; };   // immer zum nächstgelegenen Ort
  function wegZeig(i) {
    const t = D.t[i], l = kette(t[4]), sp = kette(t[6].filter(hatOrt)), m = (S.m === "spiel" ? sp : l).length || !(l.length + sp.length) ? S.m : S.m === "spiel" ? "dreh" : "spiel"; S.wahl = S.reise = null; S.weg = { i, l, sp, m }; laufend = 1; run++; const r = run, laender = new Set((m === "spiel" ? sp : l).map(o => D.o[o][3]).filter(x => x >= 0)).size;
    const chips = (k, n, l) => l.length ? `<small class="gbnm ${k}"><i></i>${n}</small><div class="gbo">${l.map(o => hatOrt(o) ? `<button data-gbf2="${o}" data-e="${k}">${esc(D.o[o][0])}</button>` : `<em>${esc(D.o[o][0])}</em>`).join("")}</div>` : "";
    unten(`<div class="gbwt">${knopf(i)}<div class="gbk"><b>${esc(t[2])}</b><span>${[t[0] ? "Serie" : "Film", S.m === "spiel" ? t[6].length ? viel(t[6].length, "Schauplatz", "Schauplätze") : "kein Schauplatz bekannt" : l.length ? viel(l.length, "Drehort", "Drehorte") : "kein Drehort bekannt", laender > 1 ? laender + " Länder" : ""].filter(Boolean).join(" · ")}</span></div></div><div class="gbwo">${chips("sp", "Spielt in", t[6])}${chips("dr", "Gedreht in", l)}</div><button class="gbmeh gbmw" hidden></button>`);
    O.plakat(t[0], t[1], t[2]).then(u => { const b = $(".gbwt [data-gbauf]"); if (r === run && b && u) { b.style.backgroundImage = `url('${u}')`; b.classList.add("da"); } }).catch(() => {});
    if (sp.length + l.length) rahmen(m === "spiel" ? sp : l); else malen();
  }
  function rahmen(l, hoechst = 24) { let m = [0, 0, 0]; l.forEach(o => { m = m.map((x, c) => x + D.v[o][c]); }); const q = Math.hypot(...m) || 1; m = m.map(x => x / q); const w = Math.max(...l.map(o => Math.acos(Math.max(-1, Math.min(1, m[0] * D.v[o][0] + m[1] * D.v[o][1] + m[2] * D.v[o][2]))))); flieg(Math.asin(m[2]) / RAD, Math.atan2(m[1], m[0]) / RAD, Math.min(hoechst, .62 / Math.sin(Math.max(.02, Math.min(1.2, w))))); }

  // ---------- Filmreise: gesehene Titel nach dem Tag des Ansehens, gemerkte nach dem Tag des Merkens ----------
  const gemerkt = () => S.f === "watch", RF = () => S.reise?.w ? BLAU : GOLD;
  const km = (a, b) => 6371 * Math.acos(Math.max(-1, Math.min(1, D.v[a][0] * D.v[b][0] + D.v[a][1] * D.v[b][1] + D.v[a][2] * D.v[b][2]))), rund = n => zahl(n < 100 ? Math.round(n) : Math.round(n / 10) * 10);
  function reiseListe() {   // je Titel ein Ort: lieber ein genauer als ein Land, lieber draußen als im Studio
    const l = []; for (const [k, ts] of gemerkt() ? O.gemerkt() : O.gesehen()) { const i = D.key.get(k); if (i == null) continue; const o = [...orteVon(D.t[i])].filter(hatOrt).sort((a, b) => (D.o[a][4] * 2 + /studio/i.test(D.o[a][0])) - (D.o[b][4] * 2 + /studio/i.test(D.o[b][0])))[0]; if (o != null) l.push({ i, o, ts, km: 0 }); }
    l.forEach((x, n) => { x.km = n ? l[n - 1].km + km(l[n - 1].o, x.o) : 0; }); return l;
  }
  const PL = { an: '<path d="M8 5.5v13l10.5-6.5z"/>', aus: '<path d="M8 5.5v13M16 5.5v13"/>', vor: '<path d="M9 5l7 7-7 7"/>', zur: '<path d="M15 5l-7 7 7 7"/>' }, ps = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${PL[k]}</svg>`;
  let uhr = 0; const halt = () => { clearTimeout(uhr); uhr = 0; };
  function reiseAuf() {
    const l = reiseListe(); if (l.length < 2) { O.sag(`Dafür brauchst du zwei ${gemerkt() ? "gemerkte" : "gesehene"} Titel mit Datum und bekanntem Ort`); return; }
    halt(); laufend = 0; S.wahl = S.weg = null; S.reise = { w: gemerkt(), l, p: 0, an: !rm(), x: S.reise?.x || 1 }; run++;
    unten(`<div class="gbre"><div class="gbt"><button data-gbauf="" aria-label="Titel öffnen"><span></span></button></div><div class="gbk"><b></b><span class="gbrw"></span><span class="gbrz"></span></div></div><input type="range" id="gbRp" min="0" max="${l.length - 1}" value="0" aria-label="Halt der Reise"><div class="gbrk"><button data-gbr="zur" aria-label="Ein Titel zurück">${ps("zur")}</button><button data-gbr="an" class="an"></button><button data-gbr="vor" aria-label="Ein Titel weiter">${ps("vor")}</button><button data-gbr="x" aria-label="Tempo">1×</button></div>`);
    $("#gbRp").addEventListener("input", ev => { S.reise.an = false; reiseHin(+ev.target.value, true); }); reiseHin(0);
  }
  function reiseHin(p, schnell) {
    const R0 = S.reise; if (!R0) return; halt(); const L = R0.l; R0.p = Math.max(0, Math.min(L.length - 1, p)); R0.ende = false; const x = L[R0.p], t = D.t[x.i], vor = L[R0.p - 1], r = ++run; $("#gbRp").value = R0.p;
    const b = $(".gbre [data-gbauf]"); b.dataset.gbauf = x.i; b.classList.remove("da"); b.style.backgroundImage = ""; b.firstChild.textContent = t[2]; b.setAttribute("aria-label", t[2] + " öffnen"); $(".gbre .gbk b").textContent = t[2]; $(".gbrw").textContent = [D.o[x.o][0], landN(x.o) !== D.o[x.o][0] ? landN(x.o) : "", (R0.w ? "gemerkt " : "") + new Date(x.ts).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" })].filter(Boolean).join(" · "); $(".gbrz").innerHTML = `Titel ${zahl(R0.p + 1)} von ${zahl(L.length)} · <i class="s">${rund(x.km)} km</i>`; reiseKnopf();
    if (!schnell || !R0.pl) { clearTimeout(R0.pl); R0.pl = setTimeout(() => { R0.pl = 0; const y = S.reise?.l[S.reise.p]; if (!y) return; const t = D.t[y.i], q = run; O.plakat(t[0], t[1], t[2]).then(u => { const b = $(".gbre [data-gbauf]"); if (q === run && b && u) { b.style.backgroundImage = `url('${u}')`; b.classList.add("da"); } }).catch(() => {}); }, schnell ? 250 : 0); }
    const weit = vor ? km(vor.o, x.o) : 9e3, z = Math.max(1.35, Math.min(5, 9e3 / Math.max(900, weit))); R0.t0 = 0; flieg(D.o[x.o][1], D.o[x.o][2], z, schnell ? 3 : R0.x);
    if (R0.an) uhr = setTimeout(() => { if (r !== run || !S.reise || !O.dlg.open) return; if (document.hidden) { S.reise.an = false; reiseKnopf(); return; } if (R0.p < L.length - 1) reiseHin(R0.p + 1); else reiseEnde(); }, (1000 + Math.min(900, weit / 6371 * 700) + 1100) / R0.x);
  }
  function reiseKnopf() { const b = $(".gbrk .an"), R0 = S.reise; if (b && R0) { b.innerHTML = ps(R0.an ? "aus" : "an") + `<span>${R0.an ? "Anhalten" : R0.ende ? "Noch einmal" : "Weiter"}</span>`; } }
  function reiseEnde() {
    const R0 = S.reise, L = R0.l; halt(); R0.an = false; R0.ende = true; let w = 0; for (let i = 1; i < L.length; i++) if (km(L[i - 1].o, L[i].o) > km(L[Math.max(0, w - 1)].o, L[w].o)) w = i; const ges = L.at(-1).km, um = ges / 40030, la = new Set(L.map(x => D.o[x.o][3]).filter(x => x >= 0)).size;
    $(".gbre .gbk b").textContent = `${rund(ges)} Kilometer mit ${zahl(L.length)} Titeln`; $(".gbrw").textContent = `${um >= 1 ? `${um.toLocaleString("de-DE", { maximumFractionDigits: 1 })}-mal um die Erde` : `${Math.round(um * 100)} % einmal um die Erde`} · ${viel(la, "Land", "Länder")}`; $(".gbrz").textContent = w ? `Weitester Sprung: ${D.o[L[w - 1].o][0]} → ${D.o[L[w].o][0]}, ${rund(km(L[w - 1].o, L[w].o))} km` : ""; reiseKnopf(); flieg(20, S.lon, 1);
  }
  function reiseMalen() {
    const { l, p, ende } = S.reise, ab = ende ? 0 : Math.max(1, p - 14), x = S.flug, q = ende || !x ? 1 : Math.min(1, (performance.now() - (x.t0 ?? performance.now())) / x.d); g.strokeStyle = RF(); g.lineCap = "round";
    for (let i = Math.max(1, ab); i <= p; i++) { g.globalAlpha = ende ? Math.max(.16, .7 - l.length * .004) : .85 - (p - i) * .055; g.lineWidth = i === p && !ende ? 2.6 : 1.5; bogen(D.v[l[i - 1].o], D.v[l[i].o], i === p ? q : 1); }
    gezeigt = []; const da = new Set(); for (let i = p; i >= 0; i--) { const o = l[i].o; if (da.has(o)) continue; da.add(o); const y = auf(D.v[o]); if (y[2] < .02) continue; const hier = i === p && !ende; g.globalAlpha = hier ? .25 : .9; g.fillStyle = RF(); if (hier) { g.beginPath(); g.arc(y[0], y[1], 15, 0, TAU); g.fill(); g.globalAlpha = 1; } g.beginPath(); g.arc(y[0], y[1], hier ? 6.5 : 2.8, 0, TAU); g.fill(); if (hier || i >= p - 3 || ende) gezeigt.push([{ o: [o], n: 1e4 + i, s: S.reise.w ? 0 : 1, w: 1, v: D.v[o], art: 0 }, y[0], y[1], hier ? 8 : 3, y[2]]); }
    g.globalAlpha = 1; namen();
  }

  // ---------- Ortsblatt: großes Foto, Wikipedia, was dort gedreht wurde ----------
  const api = async (wo, p) => { const r = await fetch(`https://${wo}/w/api.php?` + new URLSearchParams({ format: "json", formatversion: 2, origin: "*", ...p })); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }, rein = h => { const d = new DOMParser().parseFromString(h || "", "text/html"); return d.body.textContent.replace(/\s+/g, " ").trim(); };
  const extern = (u, t, k = "") => `<a href="${esc(u)}" target="_blank" rel="noopener"${k ? ` class="${k}"` : ""}>${t}</a>`, M = s => O.blatt.querySelector(s);
  let bl = null;
  async function blattAuf(o, film) {
    const n = D.o[o][0], ich = bl = { o }; O.blattAuf(); const B = O.blattB; B.scrollTop = 0; B.innerHTML = `<h2>${esc(n)}</h2><p class="note">Lade …</p>`; await orteLaden(); if (bl !== ich) return; const [bild, text, wiki] = meta(o), alle = reihe([...D.je.dreh.an[o]]), l = alle.slice(0, 12), sp = reihe([...D.je.spiel.an[o]]).filter(i => !alle.includes(i)).length;
    if (film != null && D.t[film][4].includes(o)) { const j = l.indexOf(film); if (j >= 0) l.splice(j, 1); l.unshift(film); }
    B.innerHTML = `${bild ? `<figure class="gbF"><div><img alt="${esc(n)}" src="${esc(foto(o, 960))}"></div><figcaption>${extern("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(bild.replace(/ /g, "_")), "Foto: Wikimedia Commons")}</figcaption></figure>` : ""}<h2>${esc(n)}</h2><p class="gbsub">${[esc(text), esc(landN(o)) !== esc(n) ? esc(landN(o)) : ""].filter(Boolean).join(" · ")}</p>${wiki ? `<div class="gbW"><p class="note">Lade Wikipedia …</p></div>` : ""}${l.length ? `<h3>Hier gedreht</h3><p class="note">Antippen sucht im Wikipedia-Artikel nach den Dreharbeiten. Kann etwas über die Handlung verraten.</p><div class="gbD">${l.map(i => `<details data-gbd="${i}"><summary><span>${esc(D.t[i][2])}</span>${stand[i] ? `<em class="${stand[i] === 1 ? "s" : "w"}">${O.zi(stand[i] === 1 ? "known" : "stern")}</em>` : ""}${O.pf}</summary><div></div></details>`).join("")}</div>${alle.length > l.length ? `<p class="note">und ${zahl(alle.length - l.length)} weitere auf dem Globus</p>` : ""}` : ""}${sp ? `<p class="note">${viel(sp, "weiterer Titel spielt", "weitere Titel spielen")} hier, ohne dass ein Dreh vor Ort bekannt ist.</p>` : ""}`;
    const im = M(".gbF img"); if (im) { im.onerror = () => im.closest(".gbF")?.remove(); api("commons.wikimedia.org", { action: "query", prop: "imageinfo", iiprop: "extmetadata", iiextmetadatafilter: "Artist|LicenseShortName", titles: "File:" + bild }).then(r => { const e = r.query?.pages?.[0]?.imageinfo?.[0]?.extmetadata, a = rein(e?.Artist?.value).slice(0, 80), z = rein(e?.LicenseShortName?.value); if (bl === ich && M(".gbF figcaption a") && (a || z)) M(".gbF figcaption a").textContent = ["Foto: " + (a || "Wikimedia Commons"), z].filter(Boolean).join(" · "); }).catch(() => {}); }
    if (wiki) { const [sl, ...w] = wiki.split(":"), W = M(".gbW"), link = extern(wikiUrl(wiki), sl === "de" ? "Wikipedia" : "Wikipedia (englisch)", "gbwl"); api(sl + ".wikipedia.org", { action: "query", prop: "extracts", exintro: 1, explaintext: 1, redirects: 1, titles: w.join(":") }).then(r => { const t = saetze(r.query?.pages?.[0]?.extract || "").slice(0, 3).join(" "); if (bl === ich) W.innerHTML = `${t ? `<p lang="${sl}">${esc(t)}</p>` : ""}${link}`; }).catch(() => { if (bl === ich) W.innerHTML = link; }); }
    if (film != null) { const d = M(`[data-gbd="${film}"]`); if (d) d.open = true; }
  }
  // Abkürzungen und Ordnungszahlen beenden keinen Satz
  const saetze = t => { const aus = []; for (const z of String(t).split(/\n+/)) { let a = ""; for (const s of z.split(/(?<=[.!?]["“”»)]?)\s+(?=["„“»(]?[A-ZÄÖÜ0-9])/)) { a += (a ? " " : "") + s; if (/(^|[\s(])(\d{1,2}|[A-Za-z]|bzw|ca|engl|dt|Dr|Mr|Mrs|Ms|St|Nr|No|Jr|Sr|vs|sog|Jh|Chr|etc|inkl|usw|vgl|[a-z]\.\s?[A-Za-z])\.$/.test(a)) continue; aus.push(a.trim()); a = ""; } if (a.trim()) aus.push(a.trim()); } return aus.filter(Boolean); };
  const DREH = { de: /gedreht|dreharbeit|drehort|drehtag|gefilmt|aufnahmen|kulisse|schauplatz|nachgebaut|studiogelände/i, en: /\b(film(ed|ing)|shot|shoot(ing)?|principal photography|locations?|set (was|were)|sets? built|backlot|stood in|doubled)\b/i }, ALLG = { de: /dreharbeit|gedreht (wurde|in|im|auf)|drehort|(wurde|wurden)\b.*\bgedreht/i, en: /\b(principal photography|(filmed|shot) (at|in|on|around)|filming (took|began|started|locations?)|shooting (took|began|started|locations?))\b/i }, NICHT = /^(handlung|inhalt|plot|synopsis|premise|besetzung|cast|figuren|characters|episoden|episodes|weblinks|einzelnachweise|references|external links|see also|literatur|soundtrack|music|auszeichnungen|accolades|awards|reception|rezeption|kritik)/i;
  function stellen(text, sl, ort) {   // Sätze über den Dreh: zuerst die, in denen der Ort vorkommt
    const nam = [ort, ort.replace(/\s*\(.*\)|,.*| Drehort$/g, "")].map(flach).filter(x => x.length > 2), mit = [], so = []; let raus = false; for (const z of text.split("\n")) { const k = /^(=+)\s*(.+?)\s*=+$/.exec(z); if (k) { if (k[1].length === 2 || NICHT.test(k[2])) raus = NICHT.test(k[2]); continue; } if (raus) continue; for (const s of saetze(z)) { if (s.length < 30 || s.length > 420 || !DREH[sl].test(s)) continue; if (nam.some(n => flach(s).includes(n))) mit.push(s); else if (ALLG[sl].test(s)) so.push(s); } } return { mit, so };
  }
  async function dreh(i, o, Z) {
    const ich = bl; Z.innerHTML = `<p class="note">Suche im Artikel …</p>`; const t = D.t[i], n = D.o[o][0];
    try {
      const rows = await O.sparql(`SELECT ?a ?s WHERE { ?f wdt:${t[0] ? "P4983" : "P4947"} "${t[1]}" . VALUES ?s { <https://de.wikipedia.org/> <https://en.wikipedia.org/> } ?a schema:about ?f ; schema:isPartOf ?s . }`), F = [];
      for (const sl of ["de", "en"]) { const a = rows.find(x => x.s.value.includes("//" + sl + "."))?.a.value; if (!a) continue; const name = decodeURIComponent(a.split("/wiki/")[1]).replace(/_/g, " "); try { const r = await api(sl + ".wikipedia.org", { action: "query", prop: "extracts", explaintext: 1, redirects: 1, titles: name }); F.push({ sl, a, ...stellen(r.query?.pages?.[0]?.extract || "", sl, n) }); } catch { F.fehl = 1; } if (F.at(-1)?.sl === sl && F.at(-1).mit.length > 1) break; }
      if (bl !== ich || !Z.isConnected) return; const mit = F.filter(x => x.mit.length), L = mit.length ? mit : F.filter(x => x.so.length).slice(0, 1);
      if (!F.length && F.fehl) throw 0; Z.innerHTML = L.length ? (mit.length ? "" : `<p class="note">${esc(n)} kommt im Artikel beim Dreh nicht vor. Allgemein steht dort:</p>`) + L.map(x => (mit.length ? x.mit : x.so).slice(0, mit.length ? 3 : 2).map(s => `<blockquote lang="${x.sl}">${esc(s)}</blockquote>`).join("") + `<p class="gbq">${extern(x.a, x.sl === "de" ? "Wikipedia" : "Wikipedia (englisch)")} · CC BY-SA 4.0</p>`).join("") : `<p class="note">${F.length ? "Der Artikel verrät nichts über den Dreh." : "Zu diesem Titel gibt es keinen passenden Artikel."}</p>${F[0] ? `<p class="gbq">${extern(F[0].a, "Artikel ansehen")}</p>` : ""}`; Z.dataset.da = 1;
    } catch { if (bl === ich && Z.isConnected) Z.innerHTML = `<p class="note">Wikipedia ist gerade nicht erreichbar.</p><button class="small">Noch einmal</button>`, Z.lastElementChild.onclick = () => dreh(i, o, Z); }
  }
  // Ein Genre: Balken und Genres bleiben oben, darunter klappen die Titel auf. hin: dorthin fliegen, wo deine Titel am dichtesten liegen
  function genreZeig(hin) {
    halt(); S.weg = S.reise = null; laufend = 0; S.wahl = { genre: S.g }; const l = reihe(D.an.flat()), c = zaehl(new Set(l)), alt = S.gx?.k === S.g + S.f + S.m ? S.gx : null;
    const B = $("#gbU .gbgl"), x = B && B.closest(".eine") ? B.scrollLeft : null, offen = !!$("#gbU .gbgw.eine");
    titelZeig(`${genreWahl(true)}<div class="gbk gbgk"><b>${esc(O.gname(S.g))}</b><span>${l.length ? [viel(c[0], "Titel", "Titel"), eig(c)].filter(Boolean).join(" · ") : S.f === "seen" ? "Hier hast du noch keinen Titel gesehen" : "Davon hast du dir keinen Titel gemerkt"}</span></div>`, l, alt?.bis); S.gx = { k: S.g + S.f + S.m, x: alt?.x || 0, bis: 24 };
    const G = $("#gbU .gbgl"), an = G.querySelector(".on"), P = $("#gbU .gbr"); if (x != null) G.scrollLeft = x; if (an && (x == null || an.offsetLeft < G.scrollLeft || an.offsetLeft + an.offsetWidth > G.scrollLeft + G.clientWidth)) G.scrollLeft = an.offsetLeft - 40; if (alt) P.scrollLeft = alt.x; P.addEventListener("scroll", () => { if (S.gx) Object.assign(S.gx, { x: P.scrollLeft, bis: P.children.length }); }, { passive: true }); if (!offen && !rm()) P.animate([{ opacity: 0, translate: "0 -26px" }, { opacity: 1, translate: "0 0" }], { duration: 260, easing: "cubic-bezier(.2, .8, .3, 1)" });
    const eigen = l.filter(i => stand[i]); if (hin && eigen.length) { const z = dichte(eigen); if (z.length) rahmen(z, 4.5); } else malen();
  }
  function dichte(l) {   // die Orte rund um die Stelle, an der die meisten dieser Titel liegen (Umkreis etwa 2000 km)
    const n = new Map(); for (const i of l) for (const o of orteVon(D.t[i])) if (hatOrt(o)) n.set(o, (n.get(o) || 0) + 1); const P = [...n].sort((a, b) => b[1] - a[1]).slice(0, 400), nah = a => P.filter(([b]) => D.v[a][0] * D.v[b][0] + D.v[a][1] * D.v[b][1] + D.v[a][2] * D.v[b][2] > .95); let best = [], bn = 0;
    for (const [o] of P) { const k = nah(o), s = k.reduce((a, x) => a + x[1], 0); if (s > bn) { bn = s; best = k; } } return best.map(x => x[0]);
  }
  function uebersicht(hin) {   // dein Anteil an der Welt: Länder als Balken, daneben die Zahlen
    if (S.g) return genreZeig(hin === true); halt(); run++; S.wahl = S.weg = S.reise = null; laufend = 0; const wer = S.f === "watch" ? 2 : S.f === "seen" || stand.includes(1) ? 1 : 0, C = D.l.map((_, i) => { const c = zaehl(D.landT[i]); return [i, wer ? c[wer] : c[0]]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1]), leer = S.f !== "alle" && !C.length, mx = C[0]?.[1] || 1, orte = D.o.reduce((a, o, j) => a + (o[4] < 2 && D.an[j].some(t => D.da[t] && (!wer || stand[t] === wer)) ? 1 : 0), 0);
    const wort = wer === 1 ? "Deine gesehenen Titel" : wer === 2 ? "Deine Merkliste" : "Alle Titel";
    unten(leer ? `<div class="gbk"><b>Noch nichts auf der Karte</b><span>${S.f === "seen" ? "Markierst du Titel als gesehen, leuchten ihre Orte hier golden." : "Merkst du dir Titel, leuchten ihre Orte hier blau."}</span></div><button class="gballe" data-gbf="alle">Alle Titel zeigen</button>`
      : `<div class="gbzahl"><div><b>${zahl(C.length)}</b><span>${C.length === 1 ? "Land" : "Länder"}</span></div><div><b>${zahl(orte)}</b><span>${orte === 1 ? "Ort" : "Orte"}</span></div><p>${wort}<br><small>${S.farbe ? "Genre antippen zeigt nur dieses" : "Tipp auf einen Punkt oder ein Land"}</small></p></div>${S.farbe ? genreWahl() : `<div class="gbl ${wer === 1 ? "s" : wer === 2 ? "w" : ""}">${C.slice(0, 6).map(([i, n]) => `<button data-gbl="${i}"><span>${esc(D.l[i][0])}</span><i style="--b:${Math.max(3, n / mx * 100).toFixed(1)}%"></i><b>${zahl(n)}</b></button>`).join("")}</div>`}`, false); malen();
  }
  function genreWahl(eine) {   // Balken und Legende zugleich: antippen zeigt nur dieses Genre
    const g0 = S.g; S.g = 0; const alt = D.da; D.da = stand.map(s => S.f === "alle" || S.f === "seen" && s === 1 || S.f === "watch" && s === 2); const N = {}; for (const i of new Set(D.an.flat())) if (D.da[i]) for (const g of D.t[i][5]) N[g] = (N[g] || 0) + 1; const G = Object.entries(N).map(([g, n]) => [+g, n]).sort((a, b) => b[1] - a[1]); S.g = g0; D.da = alt;
    return `<div class="gbgw${eine ? " eine" : ""}"><div class="gbge" aria-hidden="true"><div>${G.map(([g, n]) => `<i style="flex:${n};background:${farbG(g)}${g0 && g0 !== g ? ";opacity:.25" : ""}"></i>`).join("")}</div></div><div class="gbgl">${G.map(([g, n]) => `<button data-gbg="${g}" class="${g0 === g ? "on" : ""}" aria-pressed="${g0 === g}"><i style="background:${farbG(g)}"></i>${esc(O.gname(g))} <b>${zahl(n)}</b></button>`).join("")}</div></div>`;
  }
  function schalter() { O.dlg.querySelectorAll("#gbM button").forEach(b => { const an = b.dataset.gbm === S.m; b.classList.toggle("on", an); b.setAttribute("aria-pressed", an); }); const f = $("#gbFa"); f.classList.toggle("on", S.farbe); f.setAttribute("aria-pressed", S.farbe); const R1 = $("#gbR"); R1.hidden = reiseListe().length < 2; R1.textContent = "Filmreise" + ({ seen: " gesehen", watch: " gemerkt" }[S.f] || ""); R1.classList.toggle("w", gemerkt()); }
  function neuZeigen() { const w = S.wahl, x = S.weg; if (S.reise) { malen(); return; } if (x) wegZeig(x.i); else if (w?.h) { const h = w.h, c = zaehl(h.o.flatMap(o => D.an[o])); if (!c[0]) return uebersicht(); ortZeig({ ...h, gf: undefined, n: c[0], s: c[1], w: c[2] }, w.nur); } else if (w?.land != null) landZeig(w.land); else uebersicht(); }
  function irgendwo() { S.reise = null; halt(); const eigen = D.o.map((o, i) => i).filter(i => D.o[i][4] === 0 && D.an[i].filter(t => D.da[t]).length >= (S.f === "alle" ? 3 : 1)); if (!eigen.length) { O.sag("Hier ist noch kein Ort zu sehen"); return; } const i = eigen[Math.random() * eigen.length | 0], c = zaehl(D.an[i]); ortZeig({ o: [i], n: c[0], s: c[1], w: c[2], v: D.v[i], art: 0 }); flieg(D.o[i][1], D.o[i][2], 7); }
  // ---------- Suche ----------
  function suchen(q) {
    const s = flach(q), B = $("#gbS"); if (s.length < 2) { B.innerHTML = ""; B.hidden = true; return; } D.fo ||= D.o.map(o => flach(o[0])); D.ft ||= D.t.map(t => flach(t[2])); D.fl ||= D.l.map(l => flach(l[0]));
    const fund = (F, n, gew) => { const a = []; F.forEach((x, i) => { const p = x.indexOf(s); if (p >= 0) a.push([i, (x === s ? 2 : !p || x[p - 1] === " " ? 1 : 0) * 1e5 + gew(i)]); }); return a.sort((x, y) => y[1] - x[1]).slice(0, n).map(x => x[0]); };
    const l = fund(D.fl, 2, i => D.landT[i].size), o = fund(D.fo, 5, i => D.je.dreh.an[i].length + D.je.spiel.an[i].length).filter(i => D.o[i][4] !== 2), t = fund(D.ft, 8, i => D.t[i][3]);
    B.hidden = false; B.innerHTML = l.map(i => `<button data-gbs="l${i}">${O.zi("haus")}<b>${esc(D.l[i][0])}</b><small>Land</small></button>`).join("") + o.map(i => `<button data-gbs="o${i}"><em></em><b>${esc(D.o[i][0])}</b><small>${[hatOrt(i) ? esc(landN(i)) : ERF, viel(new Set([...D.je.dreh.an[i], ...D.je.spiel.an[i]]).size, "Titel", "Titel")].filter(Boolean).join(" · ")}</small></button>`).join("") + t.map(i => `<button data-gbs="t${i}">${WEG}<b>${esc(D.t[i][2])}</b><small>${D.t[i][0] ? "Serie" : "Film"} · ${D.t[i][4].length ? viel(D.t[i][4].length, "Drehort", "Drehorte") : viel(D.t[i][6].length, "Schauplatz", "Schauplätze")}</small></button>`).join("") || `<p>Nichts gefunden. Nicht zu jedem Titel sind Orte bekannt.</p>`;
  }
  function gefunden(k) { const i = +k.slice(1); suchZu(); if (k[0] !== "t" && (S.f !== "alle" || S.g)) { S.g = 0; filter("alle", true); } if (k[0] === "o" && !D.an[i].length) { modus(S.m === "dreh" ? "spiel" : "dreh"); eigene(); schalter(); } if (k[0] === "l") landZeig(i, true); else if (k[0] === "t") wegZeig(i); else { const c = zaehl(D.an[i]); ortZeig({ o: [i], n: c[0], s: c[1], w: c[2], v: D.v[i], art: D.o[i][4] }); if (hatOrt(i)) flieg(D.o[i][1], D.o[i][2], D.o[i][4] ? 5 : 12); } }
  function suchZu() { S.such = false; $("#gbQ").blur(); $("#gbQ").value = ""; $("#gbS").innerHTML = ""; $("#gbS").hidden = true; O.dlg.classList.remove("gbsu"); }
  function filter(k, still) { S.f = k; eigene(); if (S.g && !D.an.flat().some(i => D.da[i])) { S.g = 0; eigene(); } O.dlg.querySelectorAll("#gbF button").forEach(b => { b.classList.toggle("on", b.dataset.gbf === k); b.setAttribute("aria-pressed", b.dataset.gbf === k); }); schalter(); if (!still) uebersicht(true); }
  function info() { const I = $("#gbI"); I.hidden = !I.hidden; if (!I.hidden) I.innerHTML = `<b>Was die Zeichen bedeuten</b><p><em class="p"></em>Punkt: ein genauer Ort. Je größer, desto mehr Titel.</p><p><em class="r"></em>Ring: eine ganze Gegend, zum Beispiel ein Bundesstaat. Genauer ist es nicht bekannt.</p><p><em class="f"></em>Leuchtendes Land: Hier sind Orte aus deinen Titeln.</p><p><em class="t"></em>Raute bei einem einzelnen Titel: Hier spielt er. Kreis und Raute zusammen: Hier spielt er und wurde auch gedreht.</p><b>Genres</b><p>Ein Punkt hat die Farbe des Genres, das dort am häufigsten ist. Ein goldener Rand heißt gesehen, ein blauer gemerkt.</p><b>Was sagen die Linien?</b><p>Bei einem Titel verbinden sie die Orte auf dem kürzesten Weg: golden die Drehorte, türkis die Schauplätze. Oben links schaltest du um. Das ist <b class="nicht">nicht</b> die Reihenfolge, in der gedreht wurde, denn die ist fast nie bekannt. Bei der Filmreise folgen sie der Reihenfolge, in der du die Titel gesehen oder gemerkt hast. Gemerktes reist, wenn oben „Gemerkt“ gewählt ist.</p><b>Woher kommt das alles?</b><p>Orte und Genres aus ${extern("https://www.wikidata.org/wiki/Property:P915", "Wikidata")}, Fotos von Wikimedia Commons, Texte aus Wikipedia. Das pflegen Freiwillige, Einträge können fehlen oder ungenau sein. ${zahl(D.t.filter(t => t[4].length).length)} Titel haben einen Drehort, ${zahl(D.t.filter(t => t[6].length).length)} einen Schauplatz. Umrisse von Natural Earth, Plakate und Titel von TMDB.</p>`; }

  async function feiner() { if (laedt2 || K2) return; laedt2 = true; try { K2 = karte(await O.holen("weltfein")); malen(); } catch { setTimeout(() => { laedt2 = false; }, 2e4); } }
  function messen() { if (!cv?.isConnected) return; const r = cv.parentElement, w = r.clientWidth, h = r.clientHeight; if (!w || W === w && H === h) return; W = w; H = h; dpr = Math.min(2.5, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; cl.clear(); malen(); }
  function klick(ev) {
    const q = s => ev.target.closest(s), d = (s, k) => q(s)?.dataset[k]; let v;
    if ((v = d("[data-gbf]", "gbf"))) { O.tipp(); filter(v); } else if ((v = d("[data-gbm]", "gbm"))) { O.tipp(); halt(); S.reise = null; modus(v); eigene(); schalter(); neuZeigen(); } else if (q("#gbFa")) { O.tipp(); S.farbe = !S.farbe; if (!S.farbe && S.g) { S.g = 0; eigene(); } cl.clear(); schalter(); if (!S.reise && !S.weg) neuZeigen(); else malen(); } else if ((v = d("[data-gbg]", "gbg"))) { O.tipp(); S.g = S.g === +v ? 0 : +v; eigene(); if (S.wahl?.land != null) neuZeigen(); else uebersicht(true); }
    else if (q("#gbR")) { O.tipp(); reiseAuf(); } else if ((v = d("[data-gbr]", "gbr"))) { O.tipp(); const R0 = S.reise; if (v === "vor" || v === "zur") reiseHin(R0.p + (v === "vor" ? 1 : -1)); else if (v === "x") { R0.x = { 1: 2, 2: 4, 4: 1 }[R0.x]; q("[data-gbr]").textContent = R0.x + "×"; } else if (R0.an) { R0.an = false; halt(); run++; reiseKnopf(); } else { R0.an = true; reiseHin(R0.ende ? 0 : R0.p + (R0.p < R0.l.length - 1 ? 1 : 0)); if (R0.p === R0.l.length - 1 && !R0.ende) reiseKnopf(); } }
    else if ((v = d("[data-gbfo]", "gbfo"))) { O.tipp(); blattAuf(+v, S.weg?.i); } else if (q("[data-gbz]")) { O.tipp(); if (S.wahl?.genre) { S.g = 0; eigene(); } uebersicht(); } else if ((v = d("[data-gbl]", "gbl"))) { O.tipp(); landZeig(+v, true); } else if ((v = d("[data-gbauf]", "gbauf"))) { const t = D.t[+v]; O.tipp(); if (S.wahl?.genre) { wegZeig(+v); return; } if (S.reise?.an) { S.reise.an = false; halt(); reiseKnopf(); } O.auf(t[0] ? "tv" : "movie", t[1]); } else if ((v = d("[data-gbweg]", "gbweg"))) { O.tipp(); wegZeig(+v); }
    else if ((v = d("[data-gbo]", "gbo"))) { O.tipp(); ortZeig(S.wahl.h, +v < 0 ? null : +v); } else if ((v = d("[data-gbf2]", "gbf2"))) { O.tipp(); const em = q("[data-gbf2]").dataset.e === "sp" ? "spiel" : "dreh"; if (S.weg && S.weg.m !== em) { modus(em); eigene(); schalter(); S.weg.m = em; S.weg.t0 = null; laufend = 1; } flieg(D.o[+v][1], D.o[+v][2], Math.max(S.z, 10)); O.dlg.querySelectorAll("[data-gbf2]").forEach(b => b.classList.toggle("on", b === q("[data-gbf2]"))); const M2 = $(".gbmw"); M2.hidden = false; M2.dataset.gbfo = v; M2.textContent = "Mehr über " + D.o[+v][0]; } else if (q("#gbW")) { O.tipp(); irgendwo(); } else if (q("#gbAll")) { O.tipp(); flieg(S.lat * .6, S.lon, 1); } else if (q("#gbInf")) { O.tipp(); info(); } else if (q("#gbLupe")) { O.tipp(); if (S.such) suchZu(); else { S.such = true; O.dlg.classList.add("gbsu"); $("#gbQ").focus(); } } else if ((v = d("[data-gbs]", "gbs"))) { O.tipp(); gefunden(v); }
    if (!q("#gbI") && !q("#gbInf")) $("#gbI").hidden = true;
  }
  function zeig(z) {   // ein Titel von außen: { k, t, l: [[Name, Breite, Länge, ISO-Nummer, "dreh"|"spiel"],…] }, fehlt er in den Daten, kommt er für diese Sitzung dazu
    let i = D.key.get(z.k); if (i == null) { if (!z.l?.length) return; const o = (n, a, b, iso, hat) => { let j = D.o.findIndex(x => x[0] === n && (hat ? Math.abs(x[1] - a) < .3 && Math.abs(x[2] - b) < .3 : x[4] === 3)); if (j < 0) { j = D.o.length; D.o.push([n, a || 0, b || 0, D.iso.get(iso) ?? -1, hat ? 0 : 3]); } return j; }, f = m => [...new Set(z.l.filter(x => x[4] === m).map(x => o(x[0], x[1], x[2], x[3], x[1] != null)))]; i = D.t.length; D.t.push([z.k.startsWith("tv") ? 1 : 0, +z.k.split(":")[1], z.t, 0, f("dreh").filter(hatOrt), z.g || [], f("spiel")]); bauen(); eigene(); }
    wegZeig(i);
  }
  async function ortVon(l, holen) {   // der erste Titel der Liste mit bekanntem Drehort: [Schlüssel, Ort, Breite, Länge]
    const d = D || await holen("drehorte"), m = new Map(d.t.map(t => [key(t), t])); for (const k of l) { const t = m.get(k), o = t?.[4].map(o => d.o[o]).filter(o => o[4] !== 3).sort((a, b) => a[4] - b[4] || /studio/i.test(a[0]) - /studio/i.test(b[0]))[0]; if (o) return [k, o[0], o[1], o[2], t[2]]; } return null;
  }
  async function klein(c, punkte, holen, mitte) {   // kleine stehende Kugel, für den Raum und das Titel-Fenster. punkte: [[Breite, Länge, Farbe],…]
    if (!K) K = karte(await holen("welt")); if (!c.isConnected) return; const alt = [g, W, H, dpr, S.lon, S.lat, S.z], b = c.clientWidth || 60; dpr = Math.min(3, devicePixelRatio || 1) * (c.dataset.x || 1); c.width = c.height = Math.round(b * dpr); g = c.getContext("2d"); W = H = b; const P = punkte.map(p => [vec(p[0], p[1]), p[2]]); let m = [0, 0, 0]; P.forEach(p => { m = m.map((x, i) => x + p[0][i]); }); const q = Math.hypot(...m) || 1;
    S.lat = mitte ? mitte[0] : P.length ? Math.max(-50, Math.min(50, Math.asin(m[2] / q) / RAD - 8)) : 25; S.lon = mitte ? mitte[1] : P.length ? Math.atan2(m[1], m[0]) / RAD + 12 : 15; S.z = 1.06; blick(); g.setTransform(dpr, 0, 0, dpr, 0, 0); const r = R, x = W / 2, v = g.createRadialGradient(x - r * .4, x - r * .45, r * .05, x, x, r); v.addColorStop(0, "#4b87c9"); v.addColorStop(1, "#17386f"); g.fillStyle = v; g.beginPath(); g.arc(x, x, r, 0, TAU); g.fill(); g.save(); g.clip();
    for (const l of K.laender) { g.beginPath(); for (const z of l.r) ringPfad(z, Math.PI / 2); g.fillStyle = "#8fc58a"; g.fill("evenodd"); } const s = g.createRadialGradient(x - r * .35, x - r * .4, r * .3, x, x, r); s.addColorStop(0, "rgba(6,9,18,0)"); s.addColorStop(1, "rgba(6,9,18,.5)"); g.fillStyle = s; g.fillRect(0, 0, W, W); g.restore();
    for (const [p, f] of P) { const y = auf(p); if (y[2] < .02) continue; const d = Math.max(2.6, b * .045); g.fillStyle = f; g.strokeStyle = "#1a1420"; g.lineWidth = d * .45; g.beginPath(); g.arc(y[0], y[1], d, 0, TAU); g.stroke(); g.fill(); } [g, W, H, dpr, S.lon, S.lat, S.z] = alt; if (W) blick(); return true;
  }
  window.GLOBUS = {
    async auf(o) {
      O = o; O.body.innerHTML = `<div class="gbkopf"><div id="gbF" class="segs" role="group" aria-label="Welche Titel?">${[["alle", "Alle"], ["seen", "Gesehen"], ["watch", "Gemerkt"]].map(([k, l]) => `<button data-gbf="${k}" class="${k}${S.f === k ? " on" : ""}" aria-pressed="${S.f === k}"><i></i>${l}</button>`).join("")}</div><button id="gbLupe" aria-label="Ort oder Titel suchen"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2 20.5 20.5"/></svg></button><button id="gbInf" aria-label="Was bedeuten die Zeichen?">ⓘ</button><input id="gbQ" type="search" placeholder="Ort, Land oder Titel" aria-label="Ort, Land oder Titel suchen" autocomplete="off" enterkeyhint="search"></div><div id="gbS" hidden></div><div id="gbI" hidden></div><div id="gbG"><canvas aria-label="Drehbare Weltkugel mit Drehorten" role="img"></canvas><div id="gbM" class="segs" role="group" aria-label="Welche Orte?"><button data-gbm="dreh" class="on">Gedreht</button><button data-gbm="spiel">Spielt</button></div><button id="gbFa" aria-pressed="false"><i></i>Genres</button><button id="gbR" hidden>Filmreise</button><button id="gbW">Irgendwohin</button><button id="gbAll" hidden aria-label="Ganze Kugel zeigen"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.600"/><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/></svg></button></div><div id="gbU"><p class="gblad">Die Welt wird geladen …</p></div>`;
      const ich = cv = $("#gbG canvas"); g = cv.getContext("2d"); W = H = 0;
      try { if (!D) { const [d, k] = await Promise.all([O.holen("drehorte"), O.holen("welt")]); if (!D) { D = d; bauen(); K = karte(k); } } } catch { if (cv === ich) $("#gbU").innerHTML = `<p class="gblad">Der Globus braucht beim ersten Mal Netz. Schließen und noch einmal öffnen.</p>`; return; }
      if (cv !== ich || !O.body.contains(cv)) return; if (O.body._gb) O.body.removeEventListener("click", O.body._gb); O.body.addEventListener("click", O.body._gb = klick); if (!O.blattB._gb) { O.blattB._gb = 1; O.blattB.addEventListener("toggle", ev => { const x = ev.target; if (x.open && x.dataset.gbd && !x.lastElementChild.dataset.da) dreh(+x.dataset.gbd, bl.o, x.lastElementChild); }, true); } $("#gbQ").addEventListener("input", ev => suchen(ev.target.value)); greifen(); new ResizeObserver(messen).observe($("#gbG")); S.such = false; O.dlg.classList.remove("gbsu"); Object.assign(S, { vx: 0, vy: 0, flug: null, z: 1, lat: 30, dreh: rm() ? 0 : 1 }); zeiger.clear(); eigene(); messen(); schalter(); uebersicht(); if (o.ziel) zeig(o.ziel);
    },
    neu() { if (D && O?.dlg.open && cv?.isConnected) { eigene(); schalter(); neuZeigen(); } },
    zu() { halt(); if (S.reise) S.reise.an = false; },
    klein, ortVon,
    _: { S, neu: eigene, flieg, ortZeig, landZeig, wegZeig, uebersicht, suchen, reiseAuf, reiseHin, reiseEnde, blattAuf, stellen, saetze, genres, modus, zeig, auf: v => { blick(); return auf(v); }, get D() { return D; }, get K2() { return K2; }, get gezeigt() { return gezeigt; }, get stand() { return stand; } }
  };
})();
