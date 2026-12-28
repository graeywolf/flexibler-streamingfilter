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

  // ---------- Fraktale: je Bildpunkt auf der Grafikkarte (WebGL 2), sonst langsam von Hand ----------
  // Mandelbrot tief: Eine Bahn für die Bildmitte wird genau gerechnet (doppelt), jeder Punkt nur als kleine Abweichung davon. So reichen einfache Zahlen bis zur billionenfachen Vergrößerung.
  const SCH = `#version 300 es
precision highp float; precision highp int; uniform vec2 M, C, G; uniform float S, P, F, W; uniform int A, N, L, V, B; uniform highp sampler2D O, T; out vec4 o;
vec2 mu(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec2 ho(vec2 a, float p) { float r = length(a); if (r < 1e-12) return vec2(0.); float w = atan(a.y, a.x) * p; return pow(r, p) * vec2(cos(w), sin(w)); }
vec2 bahn(int n) { return texelFetch(O, ivec2(n & 1023, n >> 10), 0).xy; }
void main() {
  vec2 q = (vec2(gl_FragCoord.x, G.y - gl_FragCoord.y) - G * vec2(.5, 0.) - vec2(0., M.y)) * vec2(S, -S), z = vec2(0.), d = z; float k = 2.; int i = 0; bool raus = false;
  if (A == 0) { vec2 dz = vec2(0.); int n = 0; for (; i < N; i++) { d = 2. * mu(z, d) + vec2(S, 0.); dz = mu(2. * bahn(n) + dz, dz) + q; n++; z = bahn(n) + dz; float r = dot(z, z); if (r > 1e4) { raus = true; break; } if (r < dot(dz, dz) || n >= L - 1) { dz = z; n = 0; } } }
  else if (A == 1) { z = C + q; d = vec2(S, 0.); for (; i < N; i++) { d = 2. * mu(z, d); z = mu(z, z) + vec2(P, W); if (dot(z, z) > 1e4) { raus = true; break; } } }
  else { vec2 c = C + q; k = P; for (; i < N; i++) { d = P * mu(ho(z, P - 1.), d) + vec2(S, 0.); z = ho(z, P) + c; if (dot(z, z) > 1e4) { raus = true; break; } } }
  vec3 innen = texelFetch(T, ivec2(0, 1), 0).rgb; if (!raus) { o = V == 1 ? vec4(.23, .11, .35, 1.) : vec4(innen, 1.); return; }
  float r = length(z), m = max(0., float(i) + 1. - log(log(r) / 4.60517) / log(k)), a = r * log(r) / max(length(d), 1e-30); vec2 u = mu(z, vec2(d.x, -d.y)); u /= max(length(u), 1e-30);
  float t = max(0., sqrt(m) - 1.1) * F + FARB; t = B == 1 ? fract(t * .5) : 1. - abs(1. - fract(t * .5) * 2.); vec3 f = texture(T, vec2(t * .996 + .002, .25)).rgb;
  if (V == 1) { float s = smoothstep(4.5, 16., m); s = mix(1., s, clamp(a, 0., 1.)); o = vec4(mix(f, vec3(.23, .11, .35), 1. - clamp(a, 0., 1.)) * s, s); return; }
  f *= .8 + .32 * dot(u, vec2(-.6, .8)); o = vec4(mix(innen, f, .3 + .7 * smoothstep(0., .6, a)), 1.); }`.replace("uniform float S,", "uniform float FARB, S,");
  let GL = null, GLnein = false; const U = {};
  function gpu() {
    if (GL || GLnein) return GL; const c = document.createElement("canvas"), g = c.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" }); if (!g) { GLnein = true; return null; }
    const p = g.createProgram(); for (const [t, q] of [[g.VERTEX_SHADER, "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }"], [g.FRAGMENT_SHADER, SCH]]) { const s = g.createShader(t); g.shaderSource(s, q); g.compileShader(s); g.attachShader(p, s); }
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { GLnein = true; return null; } g.useProgram(p); for (const n of ["M", "C", "G", "S", "P", "F", "W", "A", "N", "L", "V", "B", "O", "T", "FARB"]) U[n] = g.getUniformLocation(p, n);
    const tex = (e, f) => { g.activeTexture(g.TEXTURE0 + e); g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, f], [g.TEXTURE_MAG_FILTER, f], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); }; tex(0, g.NEAREST); tex(1, g.LINEAR); g.uniform1i(U.O, 0); g.uniform1i(U.T, 1);
    c.width = c.height = 16; c.addEventListener("webglcontextlost", () => { if (GL?.c === c) GL = null; }); return GL = { c, g, b: "", p: "" };
  }
  // Mitte, Schrittweite und Rechentiefe aus der Ansicht
  function lagePix(id, v, W, H, e, s) {
    const f = FORMELN[id], E = f.weite, z = s?.z || 1, R = Math.min(W, H) * .47, [mx, my] = f.mitte(v), c = f.wert(v, e);
    return { re: mx - (s?.x || 0) / z * E, im: my + (s?.y || 0) / z * E, S: E / R / z, N: Math.round(Math.min(8000, (v.t || 260) * (1 + Math.log2(z) * .45)) * (f.wachs ? e ** 2.2 : 1) + 2), c, art: f.art(v), F: v.f * .075, farb: v.o || 0 };
  }
  function gpuMal(K, g, x) {   // K: Lage, x: { W, H, y0, h, p, papier }
    const { c, g: gl } = g, { W, H, y0, h, p, papier } = x; if (c.width < W || c.height < h) { c.width = Math.max(c.width, W); c.height = Math.max(c.height, h); }
    if (K.art === 0) { const b = [K.re, K.im, K.N].join(); if (g.b !== b) { g.b = b; const n = Math.min(K.N + 2, 8192), reihen = Math.ceil(n / 1024), a = new Float32Array(reihen * 2048); let r = 0, i = 0, l = 0; for (; l < n; l++) { a[l * 2] = r; a[l * 2 + 1] = i; if (r * r + i * i > 1e6) { l++; break; } const t = r * r - i * i + K.re; i = 2 * r * i + K.im; r = t; } g.l = l; gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, 1024, reihen, 0, gl.RG, gl.FLOAT, a); } gl.uniform1i(U.L, g.l); }
    if (g.p !== p) { g.p = p; const a = new Uint8Array(256 * 2 * 4), fa = farbe(p), hin = (i, s) => { const q = s.match(/\d+/g).map(Number); a.set([q[0], q[1], q[2], 255], i * 4); }, h6 = PAL[p][1]; for (let i = 0; i < 256; i++) { hin(i, fa(i / 255)); a.set([1, 3, 5].map(k => parseInt(h6.slice(k, k + 2), 16) * .55).concat(255), (256 + i) * 4); } gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, a); }
    gl.viewport(0, 0, W, h); gl.uniform2f(U.G, W, h); gl.uniform2f(U.M, 0, H / 2 - y0); gl.uniform2f(U.C, K.re, K.im); gl.uniform1f(U.S, K.S); gl.uniform1f(U.P, K.c[0]); gl.uniform1f(U.W, K.c[1]); gl.uniform1f(U.F, K.F); gl.uniform1f(U.FARB, K.farb); gl.uniform1i(U.A, K.art); gl.uniform1i(U.N, K.N); gl.uniform1i(U.V, papier ? 1 : 0); gl.uniform1i(U.B, p === "bogen" ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return c;
  }
  function handMal(K, x) {   // Ersatz ohne Grafikkarte
    const { W, H, y0, h, p, papier } = x, c = document.createElement("canvas"); c.width = W; c.height = h; const g = c.getContext("2d"), I = g.createImageData(W, h), D = I.data, L = Array.from({ length: 256 }, (_, i) => farbe(p)(i / 255).match(/\d+/g).map(Number)), innen = papier ? [58, 28, 90] : [1, 3, 5].map(k => parseInt(PAL[p][1].slice(k, k + 2), 16) * .55), pw = K.art === 2 ? K.c[0] : 2;
    for (let y = 0; y < h; y++) for (let q = 0; q < W; q++) { const a = K.re + (q + .5 - W / 2) * K.S, b = K.im - (y + y0 + .5 - H / 2) * K.S; let r = 0, i = 0, n = 0, cr = a, ci = b; if (K.art === 1) { r = a; i = b; [cr, ci] = K.c; } for (; n < K.N && r * r + i * i < 1e4; n++) { if (pw === 2) { const t = r * r - i * i + cr; i = 2 * r * i + ci; r = t; } else { const m = Math.hypot(r, i) ** pw, w = Math.atan2(i, r) * pw; r = m * Math.cos(w) + cr; i = m * Math.sin(w) + ci; } }
      const o = (y * W + q) * 4, drin = r * r + i * i < 1e4, m = drin ? 0 : Math.max(0, n - Math.log(Math.log(Math.hypot(r, i)) / 4.60517) / Math.log(pw)); let t = Math.max(0, Math.sqrt(m) - 1.1) * K.F + K.farb; t = (t * .5) % 1; if (p !== "bogen") t = 1 - Math.abs(1 - t * 2); const f = drin ? innen : L[kl(t * 255 | 0, 0, 255)]; D[o] = f[0]; D[o + 1] = f[1]; D[o + 2] = f[2]; D[o + 3] = papier && !drin ? kl((m - 4.5) / 11.5, 0, 1) ** 2 * 255 : 255; }
    g.putImageData(I, 0, 0); return c;
  }
  // malt den Streifen y0 … y0+h eines W × H großen Bildes nach ziel [x, y, w, h]
  function streifen(g, id, v, p, e, s, W, H, y0, h, ziel, papier) { const K = lagePix(id, v, W, H, e, s), G = gpu(), x = { W, H, y0, h, p, papier }, c = G ? gpuMal(K, G, x) : handMal(K, x); g.drawImage(c, 0, G ? c.height - h : 0, W, h, ...ziel); }
  const kosten = (id, v, W, H, s) => W * H * lagePix(id, v, W, H, 1, s).N, PX = { q: .7, vor: 0, warte: 0, job: 0 };
  const pixHalt = () => { clearTimeout(PX.warte); cancelAnimationFrame(PX.job); PX.job = 0; };
  function pixMal(c) {   // sofort grob, kurz danach in Streifen scharf
    pixHalt(); const n = performance.now(), dt = n - PX.vor, hand = !gpu(), css = Math.min(2, devicePixelRatio || 1); PX.vor = n; if (dt < 250) PX.q = kl(PX.q * (dt > 30 ? .86 : dt < 19 ? 1.04 : 1), hand ? .1 : .28, 1); if (hand) PX.q = Math.min(PX.q, .3);
    const W = Math.max(40, Math.round(c.width / css * PX.q)), H = Math.max(40, Math.round(c.height / css * PX.q)), g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "medium"; c.dataset.scharf = "0";
    streifen(g, M.id, M.v, M.p, M.e, M.s, W, H, 0, H, [0, 0, c.width, c.height]); PX.warte = setTimeout(() => pixScharf(c), 130);
  }
  function pixScharf(c) {
    const m = M, g = c.getContext("2d"), d = gpu() ? 1 : .5, W = Math.round(c.width * d), HH = Math.round(c.height * d), n = Math.ceil(kl(kosten(m.id, m.v, W, HH, m.s) / (gpu() ? 8e7 : 6e6), 3, 60)), h = Math.ceil(HH / n); let y = 0;
    const f = () => { PX.job = 0; if (M !== m || !H.dlg.open || document.hidden) return; const hh = Math.min(h, HH - y); streifen(g, m.id, m.v, m.p, m.e, m.s, W, HH, y, hh, [0, y / d, c.width, hh / d]); y += h; if (y < HH) PX.job = requestAnimationFrame(f); else c.dataset.scharf = "1"; }; f();
  }

  // ---------- Formeln ----------
  const drin = (a, b) => { let r = 0, i = 0; for (let n = 0; n < 1500; n++) { const t = r * r - i * i + a; i = 2 * r * i + b; r = t; if (r * r + i * i > 4) return false; } return true; };
  const STELLEN = [[-1.4011, 0, 14, "Antenne"], [-.1592, 1.0317, 60, "Insel im Gewitter"], [-.5622, .6428, 60, "Eisblume"], [-1.7687, .0017, 70, "Zwilling auf der Nadel"], [.2925, .0149, 90, "Elefantental"], [-.0884, .6545, 110, "Enge Schlucht"], [-.7463, .1102, 180, "Seepferdchental"], [-.7453, .1127, 1500, "Schneckenhaus"], [.3602404434, .641313061, 9000, "Fransenküste"], [-.16070135, 1.0375665, 9000, "Brandung"], [.2549870375, -.000567979, 12000, "Perlenhöhle"], [-.74364388, .1318259, 60000, "Verstecktes Apfelmännchen"], [.001643721971153, -.822467633298876, 2e8, "Windrad"], [-.743643887037151, .13182590420533, 2e10, "Ganz tief unten"]];
  const JULIAS = [[-.123, .745, "Douadys Kaninchen: überall wachsen Ohren"], [-1, 0, "Basilika"], [0, 1, "Der Blitz: nur noch Äste"], [-.75, 0, "San-Marco-Drache"], [.25, 0, "Blumenkohl"], [-.391, -.587, "Siegel-Scheibe: innen drehen sich Ringe"], [-.8, .156, "", "Drachen"], [.285, .01, "", "Rosetten"], [-.4, .6, "", "Schnörkel"], [-.70176, -.3842, "", "Korallen"], [-.7269, .1889, "", "Galaxien"], [-.835, -.2321, "", "Funken"]];
  // Multiplikationskreise: Welche ganzen Zahlen passen so zueinander, dass nur wenige Ziele, Abstände oder Richtungen übrig bleiben? Liefert [Anzahl, Art]
  const passt = (k, n) => k % 1 || n % 1 ? null : [["ziel", 0], ["ring", -1], ["gitter", 1]].map(([t, d]) => [n / ggt(n, k + d), t]).filter(([m, t]) => m >= (t === "ziel" ? 2 : 3) && m <= 12).sort((a, b) => a[0] - b[0])[0] || null;
  const KART = { ziel: m => `Fächer: ${m} Ziele`, ring: m => `Ringe: ${m >> 1} ${m >> 1 === 1 ? "Länge" : "Längen"}`, gitter: m => `Gitter: ${m} Richtungen` };
  const wieTief = z => z < 1e6 ? de(+z.toPrecision(3)) : z < 1e9 ? de(+(z / 1e6).toPrecision(2)) + " Mio." : de(+(z / 1e9).toPrecision(2)) + " Mrd.";
  const sichtVon = (f, v, [a, b, z]) => { const [mx, my] = f.mitte(v); return { x: -(a - mx) / f.weite * z, y: (b - my) / f.weite * z, z }; };
  const ortName = (v, s) => { if (v.p !== 2) return ""; const o = STELLEN.find(o => { const q = sichtVon(FORMELN.mandel, v, o); return s.z > o[2] * .6 && s.z < o[2] * 1.7 && Math.hypot(q.x / q.z - s.x / s.z, q.y / q.z - s.y / s.z) * s.z < .5; }); return o ? o[3] + ", " : ""; };
  const FORMELN = {
    mandel: {
      name: "Mandelbrot", satz: "Malnehmen, dazuzählen, von vorn. Der Rand hört nie auf.", papier: "<i>z</i> → <i>z</i><sup>2</sup> + <i>c</i>", pixel: true, wachs: true, ein: 1900, malt: "Farben", weite: 1.32, tief: v => v.p === 2 ? 1e12 : 2e4,
      art: v => v.p === 2 ? 0 : 2, mitte: v => [-.68 * Math.max(0, 1 - (v.p - 2) * 1.4), 0], wert: v => [v.p, 0],
      regler: [{ k: "p", name: "Hoch", min: 2, max: 8, schritt: .02, fein: 1, fmt: v => de(v, v % 1 ? 2 : 0), fang: v => Math.abs(v - Math.round(v)) < .09 ? Math.round(v) : v, marken: [2, 3, 4, 5, 6, 7, 8] }, { k: "t", name: "Schritte", ganz: true, min: 5, max: 1500, schritt: 1, fein: 5, fmt: v => de(v), zu: v => Math.log(v / 5) / Math.log(300), von: x => 5 * 300 ** x }, { k: "f", name: "Farbwellen", min: 1, max: 20, schritt: .1, fein: 1, fmt: v => de(v, v % 1 ? 1 : 0) }],
      start: { p: 2, t: 260, f: 5, farbe: "glut" }, formel: (v, w) => `<i>z</i> → <i>z</i><sup>${w("p")}</sup> + <i>c</i> <small>nach ${w("t")} Schritten</small>`,
      hier: (v, s) => s.z > 1.5 ? `${ortName(v, s)}${wieTief(s.z)}-fach vergrößert` : v.p === 2 ? "Das Apfelmännchen. Mit zwei Fingern hineinzoomen" : v.p % 1 ? "" : v.p === 3 ? "Zwei Knospen, immer eine weniger als die Hochzahl" : `${v.p - 1} Knospen`,
      tempo: { p: .22, t: 90, f: 1.2 },
      info: v => [["Die Formel", "Jeder Punkt im Bild ist eine Zahl <i>c</i>. Man startet mit <i>z</i> = 0, nimmt <i>z</i> mit sich selbst mal, zählt <i>c</i> dazu und setzt das Ergebnis wieder ein. Bleibt <i>z</i> dabei klein, wird der Punkt schwarz. Läuft es davon, zeigt die Farbe, wie schnell."],
        ["Warum so viele Formen?", "Am Rand entscheidet eine winzige Änderung, ob <i>z</i> bleibt oder flieht. Jede runde Knospe hat einen eigenen Takt: Dort springt <i>z</i> immer zwischen denselben zwei, drei oder mehr Werten hin und her. Die Antennen einer Knospe verraten ihn, bei Takt fünf treffen sich fünf Äste. Und überall am Rand stecken kleine Kopien des Ganzen."],
        ["Die Hochzahl", v.p === 2 ? "Bei 2 entsteht das Apfelmännchen. Mit 3 bekommt es zwei gleiche Hälften, mit 4 drei: immer eine weniger als die Hochzahl." : v.p % 1 ? "Zwischen zwei ganzen Zahlen wächst gerade eine neue Knospe. Links bleibt dabei ein Riss, weil krumme Hochzahlen dort nicht zusammenpassen." : `Bei ${v.p} dreht sich alles ${v.p - 1}-fach gleich: ${v.p - 1} Knospen, immer eine weniger als die Hochzahl.`]],
      besonders: v => [["ort", "Schöne Orte", STELLEN.map(([a, b, z, t]) => ({ v: { p: 2 }, ort: [a, b, z], z: wieTief(z), t }))], ["p", "Hochzahlen", [2, 3, 4, 5, 6, 7, 8].map(p => ({ v: { p }, z: de(p), t: p === 2 ? "Apfelmännchen" : `${p - 1} Knospen` }))]],
      zufall: () => { const [a, b, z] = aus(STELLEN); return { p: Math.random() < .85 ? 2 : aus([3, 4, 5]), t: Math.round(zuf(300, 700)), f: zuf(3, 9), ort: [a, b, z] }; }, lauf(v, dt) { v.o = ((v.o || 0) + dt * .22) % 2; } },
    kreise: {
      name: "Multiplikationskreise", satz: "Jeder Punkt wird mit seinem Vielfachen verbunden. Mehr passiert hier nicht.", papier: "<i>n</i> → <i>k</i> · <i>n</i>",
      regler: [{ k: "k", name: "Malnehmen mit", min: 2, max: 60, schritt: .05, fein: 1, fmt: v => de(v, v % 1 ? 2 : 0), fang: v => Math.abs(v - Math.round(v)) < .13 ? Math.round(v) : v, marken: [2, 10, 20, 30, 40, 50, 60] }, { k: "n", name: "Punkte", min: 12, max: 600, schritt: 1, fein: 1, fmt: v => de(v) }],
      start: { k: 2, n: 240, farbe: "glut" }, formel: (v, w) => `<i>n</i> → ${w("k")} · <i>n</i> <small>auf ${w("n")} Punkten</small>`,
      hier: v => { const q = passt(v.k, v.n); return q ? { ziel: `Fächer: Alle Linien enden in nur ${q[0]} Punkten`, ring: `Ringe: nur ${q[0] >> 1} verschiedene ${q[0] >> 1 === 1 ? "Länge" : "Längen"}`, gitter: `Gitter: nur ${q[0]} Richtungen` }[q[1]] : v.k % 1 || v.k > v.n / 8 ? "" : v.k === 2 ? "Herzkurve: ein Bogen, eine Spitze" : v.k === 3 ? "Nierenkurve: so spiegelt sich Licht in einer Tasse" : `${v.k - 1} Bögen, immer einer weniger als die Zahl`; }, tempo: { k: .35, n: 9 },
      info: v => { const n = Math.round(v.n), k = +v.k.toFixed(2), q = passt(k, n), d = { ziel: 0, ring: -1, gitter: 1 }[q?.[1]] || 0, g = q && ggt(n, k + d), T = q && `${d ? `${k} ${d < 0 ? "− 1" : "+ 1"} = ${k + d}` : k} und ${n} haben den gemeinsamen Teiler ${g}. ${n} : ${g} = ${q[0]}, `; return [["Die Formel", `Auf dem Kreis sitzen ${n} Punkte, durchnummeriert ab links. Von jedem geht eine Linie zu seinem ${de(k, k % 1 ? 2 : 0)}-Fachen. Ist das Ergebnis größer als ${n}, zählt man im Kreis einfach weiter.`],
        ["Warum gerade dieses Muster?", q ? { ziel: T + `also gibt es nur ${q[0]} verschiedene Ziele. Die Linien werden zu Fächern.`, ring: T + `also gibt es nur ${q[0]} verschiedene Abstände. Gleich lange Linien berühren alle denselben inneren Kreis, so entstehen Ringe.`, gitter: T + `also zeigen alle Linien in nur ${q[0]} Richtungen. Parallele Linien ergeben ein Gitter.` }[q[1]] : k % 1 ? "Mit Komma geht die Rechnung nach einer Runde nicht auf. Links bleibt eine Naht, und beim Weiterdrehen wandern die Bögen. Bei der nächsten ganzen Zahl schließt sich alles." : k <= n / 8 ? `Die Linien hüllen eine Kurve ein. Während ein Punkt eine Runde läuft, läuft sein Ziel ${k} Runden und überholt ihn ${k - 1}-mal. Daher ${k === 2 ? "eine Spitze" : k - 1 + " Spitzen"}.` : `Hier überlagern sich viele Kurven. ${n} und ${k} haben wenig gemeinsam, deshalb bleibt es unruhig.`],
        ["Besondere Zahlen finden", "Es kommt auf beide Zahlen an. Hat die Zahl zum Malnehmen, eins darunter oder eins darüber, einen großen gemeinsamen Teiler mit der Punktzahl, bleiben nur wenige Ziele, Abstände oder Richtungen übrig. Darum haben 240 oder 360 Punkte viele Muster und eine Primzahl wie 241 kaum welche."]]; },
      besonders: v => { const n = Math.round(v.n), k = kl(Math.round(v.k), 2, 60), l = [], m = []; for (let i = 2; i <= 60; i++) { const q = passt(i, n); if (q || i <= 10 && i <= n / 8) l.push({ v: { k: i, n }, z: de(i), t: q ? KART[q[1]](q[0]) : `${i - 1} ${i === 2 ? "Bogen" : "Bögen"}`, g: q ? q[0] : 0 }); } for (let i = 12; i <= 600; i++) { const q = passt(k, i); if (q) m.push({ v: { k, n: i }, z: de(i), t: KART[q[1]](q[0]), g: q[0] }); } const kurz = x => x.sort((a, b) => a.g - b.g).slice(0, 30); return [["k", `Malnehmen, bei ${n} Punkten`, kurz(l).sort((a, b) => a.v.k - b.v.k)], ["n", `Punkte, bei mal ${k}`, kurz(m).sort((a, b) => a.v.n - b.v.n)]]; },
      zufall: () => ({ k: aus([zuf(2, 12), Math.round(zuf(2, 14)), Math.round(zuf(14, 60)), Math.round(zuf(2, 30)) + .5]), n: Math.round(aus([zuf(90, 200), zuf(200, 520)])) }),
      lauf(v, dt) { v.k += dt * .16; if (v.k > 60) v.k = 2; },
      mal(g, v, R, f, e, papier, z) {
        const n = v.n, k = 1 + (v.k - 1) * e, T = 28, eimer = Array.from({ length: T }, () => []);
        for (let i = 0; i < n; i++) { const a = i / n * TAU, b = a * k, l = Math.abs(Math.sin((b - a) / 2)); eimer[Math.min(T - 1, l * T | 0)].push(a, b); }
        g.lineWidth = Math.max(.55, 1.5 - n / 520) * R / 190 / z; g.globalAlpha = papier ? .8 : kl(1.05 - n / 900, .42, .95);
        eimer.forEach((l, i) => { if (!l.length) return; g.strokeStyle = f(1 - i / (T - 1) * .92); g.beginPath(); for (let j = 0; j < l.length; j += 2) { g.moveTo(-Math.cos(l[j]) * R, Math.sin(l[j]) * R); g.lineTo(-Math.cos(l[j + 1]) * R, Math.sin(l[j + 1]) * R); } g.stroke(); });
        g.globalAlpha = .5; g.strokeStyle = f(.6); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke();
        if (n <= 160) { g.globalAlpha = 1; g.fillStyle = f(1); const q = kl(150 / n, 1, 3) * R / 190 / z ** .5; g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU, x = -Math.cos(a) * R, y = Math.sin(a) * R; g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } g.fill(); }
      } },
    julia: {
      name: "Julia", satz: "Jeder Punkt im Apfelmännchen hat sein eigenes Bild.", papier: "<i>z</i> → <i>z</i><sup>2</sup> − 0,8 + 0,16 <i>i</i>", pixel: true, ein: 1900, weite: 1.62, tief: () => 2e4, karte: true,
      art: () => 1, mitte: () => [0, 0], wert: (v, e) => [v.a * e, v.b * e],
      regler: [{ k: "a", name: "Links – rechts", min: -2, max: .6, schritt: .001, fein: .001, fmt: v => de(v, 3).replace("-", "−") }, { k: "b", name: "Unten – oben", min: -1.2, max: 1.2, schritt: .001, fein: .001, fmt: v => de(v, 3).replace("-", "−"), marken: [0] }, { k: "f", name: "Farbwellen", min: 1, max: 20, schritt: .1, fein: 1, fmt: v => de(v, v % 1 ? 1 : 0) }],
      start: { a: -.8, b: .156, f: 5, farbe: "ozean" }, formel: (v, w) => `<i>z</i> → <i>z</i><sup>2</sup> ${v.a < 0 ? "−" : "+"} ${w("a", de(Math.abs(v.a), 3))} ${v.b < 0 ? "−" : "+"} ${w("b", de(Math.abs(v.b), 3))} <i>i</i>`,
      hier: v => JULIAS.find(j => j[2] && Math.hypot(j[0] - v.a, j[1] - v.b) < .006)?.[2] || (drin(v.a, v.b) ? "Punkt im Apfelmännchen: Das Bild hängt zusammen" : "Punkt außerhalb: Das Bild zerfällt zu Staub"),
      tempo: { a: .03, b: .03, f: 1.2 },
      info: v => [["Die Formel", "Dieselbe Rechnung wie beim Apfelmännchen, nur umgekehrt: <i>c</i> bleibt für das ganze Bild gleich, und jeder Bildpunkt ist ein anderer Start für <i>z</i>. Schwarz ist, was nie davonläuft."],
        ["Warum gerade dieses Muster?", drin(v.a, v.b) ? "Dein Punkt liegt im Apfelmännchen. Dann hängt das ganze Bild zusammen. In welcher Knospe er liegt, bestimmt, wie viele Teile sich an jeder Engstelle treffen." : "Dein Punkt liegt außerhalb des Apfelmännchens. Dann zerfällt das Bild in unendlich viele einzelne Krümel. Nah am Rand sehen sie noch aus wie Spiralen, weiter weg wird es Staub."],
        ["Wo es schön wird", "Am Rand des Apfelmännchens. Dort ändert sich mit jedem kleinen Schritt die Zahl der Arme und Ohren. „Bewegen“ läuft genau diesen Rand entlang."]],
      besonders: () => [["a", "Berühmte Punkte", JULIAS.map(([a, b, t, u]) => ({ v: { a, b }, z: `${de(a, 2)} ${b < 0 ? "−" : "+"} ${de(Math.abs(b), 2)} i`.replace("-", "−"), t: u || t.split(":")[0] }))]],
      zufall: () => { const [a, b, n] = aus(JULIAS), w = n ? 0 : .004; return { a: a + zuf(-w, w), b: b + zuf(-w, w), f: zuf(3, 9) }; },
      lauf(v, dt) { if (v.bahn === undefined) { let d = 9; for (let i = 0; i < 360; i++) { const [a, b] = rand(i / 360 * TAU), q = Math.hypot(a - v.a, b - v.b); if (q < d) { d = q; v.bahn = i / 360 * TAU; } } } v.bahn += dt * .09; const [a, b] = rand(v.bahn), k = Math.min(1, dt * 1.6); v.a += (a - v.a) * k; v.b += (b - v.b) * k; } },
    spiro: {
      name: "Spirograph", satz: "Ein Rad rollt im Ring, ein Stift steckt im Rad.", papier: "(<i>R</i>−<i>r</i>) cos <i>t</i> + <i>d</i> cos <sup><i>R</i>−<i>r</i></sup>⁄<sub><i>r</i></sub> <i>t</i>", ein: 5200, malt: "Zeichnen",
      regler: [{ k: "r", name: "Zähne am Rad", ganz: true, min: 12, max: 84, schritt: 1, fein: 1, fmt: v => de(v), marken: [24, 36, 48, 60, 72] }, { k: "d", name: "Stift", min: 10, max: 130, schritt: 1, fein: 1, fmt: v => v < 34 ? "innen" : v < 75 ? "mittig" : v < 101 ? "am Rand" : "außerhalb", marken: [100] }, { k: "l", name: "Lagen", ganz: true, min: 1, max: 8, schritt: 1, fein: 1, fmt: v => de(v) }],
      start: { r: 52, d: 88, l: 3, farbe: "neon" }, formel: (v, w) => `<i>x</i> = (96 − ${w("r")}) · cos <i>t</i> + ${w("d", de(v.d * v.r / 100))} · cos(${de((96 - v.r) / v.r, 2)} <i>t</i>)`,
      hier: v => { const u = v.r / ggt(96, v.r), s = 96 / ggt(96, v.r); return v.r === 48 ? "Genau halb so groß: Der Stift malt nur noch ein Oval" : `${s} Zacken, nach ${u === 1 ? "einer Runde" : u + " Runden"} schließt sich die Linie`; },
      tempo: { r: 1.6, d: 14, l: 1.2 },
      info: v => { const g = ggt(96, v.r), z = 96 / g, u = v.r / g; return [["Die Formel", `Im Ring mit 96 Zähnen rollt ein Rad mit ${v.r}. Der erste Teil der Formel ist der Weg der Radmitte, der zweite der Stift, der sich mit dem Rad dreht.`],
        ["Warum gerade dieses Muster?", g === 1 ? `96 und ${v.r} haben keinen gemeinsamen Teiler. Der Stift trifft erst nach ${u} Runden wieder den Anfang und malt vorher alle 96 Zacken. Das ergibt die dichtesten Bilder.` : `96 und ${v.r} haben den gemeinsamen Teiler ${g}. Darum gibt es 96 : ${g} = ${z} Zacken, und nach ${v.r} : ${g} = ${u} ${u === 1 ? "Runde" : "Runden"} ist die Linie wieder am Anfang.`],
        ["Der Stift", "Nah an der Mitte des Rads werden die Zacken zu sanften Wellen, am Rand spitz, und außerhalb entstehen Schlaufen."]]; },
      besonders: v => [["r", "Räder mit wenigen Zacken", Array.from({ length: 73 }, (_, i) => i + 12).filter(r => 96 / ggt(96, r) <= 16).map(r => ({ v: { r }, z: de(r), t: r === 48 ? "Oval" : `${96 / ggt(96, r)} Zacken` }))]],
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
        { k: "n", name: "Kerne", ganz: true, min: 30, max: 2000, schritt: 10, fein: 10, fmt: v => de(v) }, { k: "a", name: "Spiralen", ganz: true, min: 0, max: 8, schritt: 1, fein: 1, fmt: v => v ? de(ARME[Math.round(v)]) : "aus" }],
      start: { w: GOLD, n: 900, a: 0, farbe: "gold" }, formel: (v, w) => `<i>φ</i> = <i>n</i> · ${w("w")} <small>für ${w("n")} Kerne</small>`,
      hier: v => { const n = m => Math.abs(v.w - m) < .006; return n(GOLD) ? "Der Goldene Winkel: So sitzen die Kerne einer Sonnenblume" : n(180) ? "Halbe Drehung: zwei Reihen" : n(90) ? "Vierteldrehung: vier Reihen" : n(120) ? "Dritteldrehung: drei Reihen" : n(144) ? "Fünf Reihen, mehr nicht" : n(135) ? "Acht Reihen" : n(99.5) ? "Der zweite Trick der Pflanzen: 99,5°" : Math.abs(v.w - GOLD) < .4 ? "Nur " + de(Math.abs(v.w - GOLD), 2) + "° daneben, und die Lücken reißen auf" : ""; },
      tempo: { w: .05, n: 90, a: 1.2 },
      info: v => { const q = BRUECHE.find(([a, b]) => Math.abs(360 * a / b - v.w) < .02); return [["Die Formel", `Kern Nummer <i>n</i> liegt um <i>n</i> mal ${de(v.w, 2)}° gedreht. Der Abstand von der Mitte wächst mit der Wurzel aus <i>n</i>, so hat jeder Kern gleich viel Platz.`],
        ["Warum gerade dieses Muster?", Math.abs(v.w - GOLD) < .006 ? "137,51° teilt den Kreis im Goldenen Schnitt. Keine Zahl lässt sich schlechter durch einen Bruch annähern. Deshalb liegt nie ein Kern genau hinter einem anderen, und es bleibt keine Lücke." : q ? `${de(v.w, 2)}° sind ${q[0]} ${q[1]}tel vom Kreis. Nach ${q[1]} Kernen zeigt der nächste wieder in dieselbe Richtung, also entstehen ${q[1]} ${q[1] > 12 ? "Arme" : "Strahlen"}.` : "Liegt die Drehung nah an einem einfachen Bruch des Kreises, reihen sich die Kerne zu Armen auf. Je genauer der Bruch passt, desto gerader werden sie."],
        ["Die Spiralen", "Zähl die Spiralen bei einer Sonnenblume: Es sind 21, 34 oder 55. Diese Fibonacci-Zahlen sind immer die Summe der beiden davor, und ihre Brüche kommen dem Goldenen Winkel am nächsten. Der Regler „Spiralen“ färbt sie ein."]]; },
      besonders: () => [["w", "Besondere Drehungen", [...BRUECHE.map(([a, b]) => ({ v: { w: +(360 * a / b).toFixed(4) }, z: de(360 * a / b, 2) + "°", t: `${b} ${b > 12 ? "Arme" : "Strahlen"}` })), { v: { w: 99.5 }, z: "99,50°", t: "Lucas-Winkel" }, { v: { w: GOLD }, z: "137,51°", t: "Goldener Winkel" }].sort((a, b) => a.v.w - b.v.w)]],
      zufall: () => ({ w: aus([GOLD, GOLD + zuf(-.6, .6), GOLD + zuf(-6, 6), 99.5, zuf(92, 178)]), n: Math.round(zuf(40, 160)) * 10, a: aus([0, 0, 3, 4, 5, 6]) }),
      lauf(v, dt) { v.w += dt * .035; if (v.w > 180) v.w = 90; },
      mal(g, v, R, f, e, papier, z) {
        const n = Math.round(v.n * e), c = R * .965 / Math.sqrt(v.n), w = v.w * Math.PI / 180, A = ARME[Math.round(v.a)], T = A || 40, P = i => { const a = i * w - Math.PI / 2, q = c * Math.sqrt(i); return [Math.cos(a) * q, Math.sin(a) * q]; }, wert = i => A ? (i % A) / Math.max(1, A - 1) : (Math.floor(i / v.n * T) + .5) / T;
        if (A) { g.globalAlpha = .55; g.lineWidth = c * .34; g.lineCap = "round"; for (let s = 0; s < A; s++) { g.strokeStyle = f(wert(s)); g.beginPath(); for (let i = s + (s ? 0 : A); i < n; i += A) g.lineTo(...P(i)); g.stroke(); } }
        g.globalAlpha = 1; for (let t = 0; t < T; t++) { g.fillStyle = f(A ? t / Math.max(1, A - 1) : 1 - (t + .5) / T * .95); g.beginPath(); const von = A ? t : Math.ceil(t / T * v.n), bis = A ? n : Math.min(n, Math.ceil((t + 1) / T * v.n)); for (let i = Math.max(1, von); i < bis; i += A || 1) { const [x, y] = P(i), q = c * (.42 + .34 * Math.sqrt(i / v.n)); g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } g.fill(); }
      } } };
  const rand = w => [Math.cos(w) / 2 - Math.cos(2 * w) / 4, Math.sin(w) / 2 - Math.sin(2 * w) / 4].map(x => x * 1.035);   // knapp außerhalb am Rand des Apfelmännchens entlang
  const BRUECHE = [[1, 4], [2, 7], [3, 10], [1, 3], [5, 14], [4, 11], [3, 8], [8, 21], [21, 55], [13, 34], [5, 13], [7, 18], [2, 5], [5, 12], [3, 7], [4, 9], [1, 2]];   // Teile des Kreises
  const ARME = [0, 2, 3, 5, 8, 13, 21, 34, 55], IDS = ["mandel", "kreise", "julia", "gold", "spiro"];

  // ---------- Bedienung ----------
  let H, M = null, raf = 0, alt = 0, merk = 0; const $ = s => H.body.querySelector(s), W = k => FORMELN[M.id].regler.find(r => r.k === k);
  const zu = (r, v) => r.zu ? r.zu(v) : (v - r.min) / (r.max - r.min), von = (r, x) => r.von ? r.von(x) : r.min + x * (r.max - r.min), rund = (r, v) => { v = kl(v, r.min, r.max); const f = r.fang?.(v); return f !== undefined && f !== v ? f : +(Math.round(v / r.schritt) * r.schritt).toFixed(4); };
  function flaeche(c, id, v, p, e = 1, papier = false, sicht = null) {   // malt eine Formel auf eine Fläche beliebiger Größe
    if (FORMELN[id].pixel) { const g = c.getContext("2d"), n = Math.ceil(kl(kosten(id, v, c.width, c.height, sicht) / 4e7, 1, 60)), h = Math.ceil(c.height / n); g.clearRect(0, 0, c.width, c.height); for (let y = 0; y < c.height; y += h) { const k = Math.min(h, c.height - y); streifen(g, id, v, p, e, sicht, c.width, c.height, y, k, [0, y, c.width, k], papier); } return; }
    const g = c.getContext("2d"), z = sicht?.z || 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    if (papier) g.clearRect(0, 0, c.width, c.height); else { g.fillStyle = PAL[p][1]; g.fillRect(0, 0, c.width, c.height); }
    const R = Math.min(c.width, c.height) * .47; g.translate(c.width / 2 + (sicht?.x || 0) * R, c.height / 2 + (sicht?.y || 0) * R); g.scale(z, z); g.globalCompositeOperation = papier ? "multiply" : id === "gold" ? "source-over" : "lighter"; FORMELN[id].mal(g, v, R, farbe(p), e, papier, z);
  }
  const TEMPO = { langsam: .3, mittel: 1, schnell: 3.2 }, eigen = () => H.lesen()._ || {}, eigenSetz = o => { const a = H.lesen(); a._ = { ...a._, ...o }; H.schreiben(a); }, tempo = () => TEMPO[eigen().tempo] || 1, tick = () => { if (eigen().vib) H.tick(); }, laeuft = () => M.e < 1 || M.an || !!M.halte || !!M.gleit;
  const sichern = () => { clearTimeout(merk); merk = setTimeout(() => { if (M) { const a = H.lesen(); a[M.id] = { ...M.v, farbe: M.p, ...(FORMELN[M.id].pixel ? { s: M.s } : {}) }; H.schreiben(a); } }, 400); };
  function inhalt() {
    halt(); M = null; H.dlg.classList.remove("mbgross", "mbbild", "mbinfo"); H.kopf.innerHTML = `<h2>${H.zi("buch")} Mathebuch</h2>`;
    H.body.innerHTML = `<div class="mbseite"><p class="mbvor">Formel antippen, dann an den Reglern drehen.</p>${IDS.map(id => { const f = FORMELN[id]; return `<button class="mbform" data-mb="${id}"><canvas width="300" height="300"></canvas><span><b>${f.name}</b><span class="mbf">${f.papier}</span><small>${f.satz}</small></span></button>`; }).join("")}</div>`;
    H.body.querySelectorAll("[data-mb]").forEach(b => { const s = FORMELN[b.dataset.mb].start; flaeche(b.querySelector("canvas"), b.dataset.mb, { ...s, ...{ kreise: { n: 90 }, spiro: { r: 36, l: 3 }, gold: { n: 260 }, mandel: { t: 160, f: 7 }, julia: { f: 7 } }[b.dataset.mb] }, "tinte", 1, true); });
  }
  const PLAY = '<path d="M8 5.500v13l11-6.500z"/>', PAUSE = '<path d="M8.500 5.500v13M15.500 5.500v13"/>', ikon = p => `<svg class="zi" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  function auf(id) {
    const f = FORMELN[id], a = H.lesen()[id] || {}, v = { ...f.start }; for (const r of f.regler) if (Number.isFinite(a[r.k])) v[r.k] = kl(a[r.k], r.min, r.max);
    halt(); M = { id, v, wahl: (f.besonders(v)[0] || [])[0], p: PAL[a.farbe] && a.farbe !== "tinte" ? a.farbe : f.start.farbe, e: H.rm() ? 1 : 0, an: false, t: 0, lahm: 0, pause: 0, s: f.pixel && a.s?.z > 1 ? { ...a.s } : { x: 0, y: 0, z: 1 } }; H.dlg.classList.add("mbbild"); H.dlg.classList.remove("mbgross", "mbinfo");
    H.kopf.innerHTML = `<button class="mbk" data-mbx="inhalt" aria-label="Zum Inhalt">${H.zi("buch")}</button><h2>${f.name.replace("onsk", "ons\u00ADk")}</h2><button class="mbk" data-mbx="vor" aria-label="Vorige Formel">‹</button><button class="mbk" data-mbx="nach" aria-label="Nächste Formel">›</button>`;
    H.body.innerHTML = `<div class="mbbuehne"><canvas aria-label="${f.name}, Bild. Antippen zeigt es groß"></canvas>${f.karte ? `<div class="mbkarte" role="img" aria-label="Apfelmännchen: Punkt ziehen wählt das Julia-Bild"><canvas width="216" height="200"></canvas><i></i></div>` : ""}</div><div class="mbunten"><div class="mbformel"></div><div class="mbzeile"><button data-mbx="zur" aria-label="Vorige besondere Stelle">‹</button><button data-mbx="info" aria-expanded="false"><span class="mbhier" aria-live="polite"></span>${ikon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.2"/>')}</button><button data-mbx="weiter" aria-label="Nächste besondere Stelle">›</button></div>
      ${f.regler.map((r, i) => `<div class="mbr" style="--mc:${["#ffb547", "#5cc8ff", "#ff8fcb"][i]}"><div class="mbrk"><span>${r.name}</span><b data-mbw="${r.k}"></b></div><div class="mbrz"><button data-mbf="${r.k}" data-r="-1" aria-label="${r.name} kleiner">−</button><div class="mbsp">${(r.marken || []).map(m => `<i style="left:${zu(r, m) * 100}%"></i>`).join("")}<input type="range" min="0" max="1000" step="any" data-mbr="${r.k}" aria-label="${r.name}"></div><button data-mbf="${r.k}" data-r="1" aria-label="${r.name} größer">+</button></div></div>`).join("")}
      <div class="mbp" role="group" aria-label="Farben">${Object.entries(PAL).filter(([k]) => k !== "tinte").map(([k, [n, , l]]) => `<button data-mbp="${k}" aria-label="${n}" title="${n}" style="background:linear-gradient(135deg,${l.join()})"></button>`).join("")}</div>
      <div class="mba"><button data-mbx="lauf"></button><button data-mbx="zufall"><i>🎲</i><span>Zufall</span></button><button data-mbx="start">${ikon('<path d="M4 5v5h5M4.500 10a8 8 0 1 1-.5 4"/>')}<span>Anfang</span></button><button data-mbx="teilen">${ikon('<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8"/>')}<span>Bild</span></button><button data-mbx="vib">${ikon('<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.500 8.500v7M19.500 8.500v7M2 10.500v3M22 10.500v3"/>')}<span>Vibration</span></button></div>
      <div class="mbtempo" hidden>${Object.keys(TEMPO).map(t => `<button data-mbt="${t}">${t}</button>`).join("")}</div></div><div class="mbmehr"><div class="mbmk"><b>Mehr dazu</b><button data-mbx="info" aria-label="Zurück zu den Reglern">${ikon('<path d="M6 9.500l6 6 6-6"/>')}</button></div><div class="mbmt"></div></div></div>`;
    if (f.karte) karteMal(); zeig(); mass(); beob.disconnect(); beob.observe($(".mbbuehne")); los();
  }
  function zeig() {
    const f = FORMELN[M.id]; for (const r of f.regler) { const t = r.fmt(M.v[r.k]), i = $(`[data-mbr="${r.k}"]`); $(`[data-mbw="${r.k}"]`).textContent = t; i.value = zu(r, M.v[r.k]) * 1000; i.setAttribute("aria-valuetext", t); i.style.setProperty("--w", i.value / 10 + "%"); }
    $(".mbformel").innerHTML = f.formel(M.v, (k, t) => `<b style="color:${["#ffb547", "#5cc8ff", "#ff8fcb"][f.regler.indexOf(W(k))]}">${t ?? W(k).fmt(M.v[k])}</b>`); $(".mbhier").textContent = f.hier(M.v, M.s) || "Mehr dazu"; if (H.dlg.classList.contains("mbinfo")) infoBald(); if (f.karte) Object.assign($(".mbkarte i").style, { left: (M.v.a + 2.1) / 2.7 * 100 + "%", top: (1.25 - M.v.b) / 2.5 * 100 + "%" });
    H.body.querySelectorAll("[data-mbp]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mbp === M.p)); knopf();
  }
  function karteMal() { const c = $(".mbkarte canvas"), g = c.getContext("2d"); streifen(g, "mandel", { p: 2, t: 120, f: 6 }, M.p, 1, { x: -.055 / 1.32, y: 0, z: 2.64 / 2.5 * .94 }, 216, 200, 0, 200, [0, 0, 216, 200]); }
  const knopf = () => { const b = $('[data-mbx="lauf"]'), an = M.an, t = eigen().tempo || "mittel", k = an + t; $('[data-mbx="vib"]').setAttribute("aria-pressed", !!eigen().vib); if (b.dataset.an === k) return; b.dataset.an = k; b.classList.toggle("an", an); b.setAttribute("aria-label", `${an ? "Anhalten" : FORMELN[M.id].malt || "Bewegen"}, Tempo ${t}. Lange drücken ändert es`); b.innerHTML = `${ikon(an ? PAUSE : PLAY)}<span>${an ? "Anhalten" : FORMELN[M.id].malt || "Bewegen"}</span><u>${[..."•••"].map((p, i) => `<s class="${i <= Object.keys(TEMPO).indexOf(t) ? "an" : ""}"></s>`).join("")}</u>`; H.body.querySelectorAll("[data-mbt]").forEach(x => x.setAttribute("aria-pressed", x.dataset.mbt === t)); };
  // „Mehr dazu“: Erklärung mit den eingestellten Zahlen, darunter besondere Stellen als kleine Bilder
  let infoZ = 0; const infoBald = () => { clearTimeout(infoZ); infoZ = setTimeout(() => { if (!M || !H.dlg.classList.contains("mbinfo")) return; if (laeuft()) infoBald(); else info(); }, 260); };
  function info() {
    const f = FORMELN[M.id], t = $(".mbmt"), l = f.besonders(M.v), alt = t.scrollTop, quer = [...t.querySelectorAll(".mbst")].map(x => x.scrollLeft); M.liste = l;
    t.innerHTML = `${f.info(M.v).map(([a, b]) => `<h4>${a}</h4><p>${b}</p>`).join("")}${l.map(([, n, x], i) => x.length ? `<h4>${n}</h4><div class="mbst">${x.map((o, j) => `<button data-mbs="${i}|${j}" class="${gleich(o) ? "an" : ""}"><canvas width="132" height="132"></canvas><b>${o.z}</b><small>${o.t}</small></button>`).join("")}</div>` : "").join("")}`;
    t.scrollTop = alt; t.querySelectorAll(".mbst").forEach((x, i) => { const an = x.querySelector(".an"); x.scrollLeft = quer[i] || 0; if (an && (an.offsetLeft - x.offsetLeft < x.scrollLeft || an.offsetLeft - x.offsetLeft + an.offsetWidth > x.scrollLeft + x.clientWidth)) x.scrollLeft = an.offsetLeft - x.offsetLeft - x.clientWidth / 2 + an.offsetWidth / 2; }); const m = M, b = [...t.querySelectorAll("[data-mbs]")], los = () => { if (M !== m || !b.length || !b[0].isConnected) return; const n = performance.now(); while (b.length && performance.now() - n < 12) { const x = b.shift(), [i, j] = x.dataset.mbs.split("|"), o = l[i][2][j], v = { ...M.v, ...o.v }; flaeche(x.firstElementChild, M.id, v, M.p, 1, false, o.ort ? sichtVon(f, v, o.ort) : null); } requestAnimationFrame(los); }; requestAnimationFrame(los);
  }
  const gleich = o => Object.entries(o.v).every(([k, x]) => Math.abs(M.v[k] - x) < 1e-3) && (!o.ort || !!ortName(M.v, M.s) && ortName(M.v, M.s) === o.t + ", ");
  function springe(o) {   // Zahlen gleiten zum Ziel, Orte entstehen neu
    const f = FORMELN[M.id]; M.an = false; delete M.v.bahn; if (f.pixel && f.wachs) { Object.assign(M.v, o.v); M.s = o.ort ? sichtVon(f, M.v, o.ort) : { x: 0, y: 0, z: 1 }; M.e = H.rm() ? 1 : 0; } else if (H.rm()) { Object.assign(M.v, o.v); M.e = 1; } else { M.e = 1; M.gleit = { von: { ...M.v }, zu: o.v, t: 0 }; } zeig(); sichern(); los();
  }
  function schritt(d) {   // Pfeile: zur nächsten besonderen Stelle, gemessen an der zuletzt verstellten Zahl
    const l = FORMELN[M.id].besonders(M.v), [k, , x] = l.find(q => q[0] === M.wahl && q[2].length) || l.find(q => q[2].length) || []; if (!x) return; const jetzt = x.findIndex(gleich); let i; if (jetzt >= 0) i = jetzt + d; else if (k === "ort") i = d > 0 ? 0 : x.length - 1; else { i = d > 0 ? x.findIndex(o => o.v[k] > M.v[k]) : x.findLastIndex(o => o.v[k] < M.v[k]); if (M.id === "julia") i = 0; } springe(x[(i + x.length) % x.length] || x[0]); tick();
  }
  function mass() { const b = $(".mbbuehne"), c = b?.firstElementChild; if (!c || !b.clientWidth) return; const d = !FORMELN[M.id].pixel && M.lahm > 5 && laeuft() ? 1 : Math.min(2, devicePixelRatio || 1), w = Math.round(b.clientWidth * d), h = Math.round(b.clientHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } mal(); }
  const beob = new ResizeObserver(() => M && mass()), mal = () => { const c = M && $(".mbbuehne canvas"); if (c) FORMELN[M.id].pixel ? pixMal(c) : flaeche(c, M.id, M.v, M.p, weich(M.e), false, M.s); }, weich = e => FORMELN[M.id].ein ? e : 1 - (1 - e) ** 3;
  const halt = () => { cancelAnimationFrame(raf); raf = 0; pixHalt(); };
  function los() { if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } }
  function takt(n) {   // läuft nur, solange sich etwas bewegt und das Fenster zu sehen ist
    raf = 0; if (!M || !H.dlg.open || document.hidden) return; const dt = alt ? Math.min(.05, (n - alt) / 1000) : 0, f = FORMELN[M.id]; alt = n; if (dt > .038 && !f.pixel) { if (++M.lahm === 6) mass(); }   // ruckelt es, wird in Bewegung gröber gemalt und im Stillstand wieder scharf
    if (M.e < 1) M.e = Math.min(1, M.e + dt * 1000 / (f.ein || 1500) * (M.an ? tempo() : 1)); else if (M.an) { if (f.lauf) f.lauf(M.v, dt * tempo()); else if ((M.pause += dt * tempo()) > 1.6) { M.pause = 0; Object.assign(M.v, f.zufall()); M.e = 0; } zeig(); }
    else if (M.halte) { const h = M.halte, r = W(h.k); h.w = kl(h.w + h.d * dt * (f.tempo[h.k] || 1) * tempo(), r.min, r.max); M.v[h.k] = r.ganz ? Math.round(h.w) : h.w; zeig(); }
    else if (M.gleit) { const g = M.gleit; g.t = Math.min(1, g.t + dt / .8); const q = g.t * g.t * (3 - 2 * g.t); for (const k in g.zu) { const x = g.von[k] + (g.zu[k] - g.von[k]) * q; M.v[k] = g.t === 1 ? g.zu[k] : W(k).ganz ? Math.round(x) : x; } if (g.t === 1) M.gleit = null; zeig(); }
    if (M.an && (M.t += dt) > 60) { M.an = false; knopf(); sichern(); }   // nach einer Minute Ruhe, schont den Akku
    if (laeuft() || M.lahm < 6) mal(); else mass(); if (laeuft()) raf = requestAnimationFrame(takt);
  }
  const neu = () => { M.e = 1; M.pause = 0; M.gleit = null; zeig(); sichern(); if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } };
  const merkWahl = k => { if (FORMELN[M.id].besonders(M.v).some(l => l[0] === k)) M.wahl = k; };
  function setz(k, v) { const r = W(k), w = rund(r, v), vor = M.v[k]; if (w === vor) return; M.v[k] = w; merkWahl(k); if (k === "p") zoom(M.s.z, 0, 0); if (k !== "f") delete M.v.bahn; if (r.marken?.some(m => m !== vor && (m - vor) * (m - w) <= 0)) tick(); M.an = false; neu(); }
  const ganz = (r, d) => { let v = M.v[r.k]; if (r.fein === 1 && v % 1) v = d > 0 ? Math.floor(v) : Math.ceil(v); return +(v + d * r.fein).toFixed(4); };
  let hz = 0; const loslassen = () => { clearTimeout(hz); hz = 0; if (M?.halte) { const { k } = M.halte, r = W(k); M.halte = null; M.v[k] = +(Math.round(M.v[k] / r.schritt) * r.schritt).toFixed(4); neu(); } };
  function drueck(k, d) { const r = W(k); merkWahl(k); M.v[k] = kl(ganz(r, d), r.min, r.max); if (k === "p") zoom(M.s.z, 0, 0); M.an = false; delete M.v.bahn; tick(); neu(); hz = setTimeout(() => { if (M) { M.halte = { k, d, w: M.v[k] }; los(); } }, 380); }   // gehalten läuft die Zahl fließend weiter
  async function bild() {
    const c = document.createElement("canvas"), f = FORMELN[M.id]; c.width = c.height = 1600; flaeche(c, M.id, M.v, M.p, 1, false, M.s); const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = .8; g.fillStyle = "#fff"; g.font = "italic 34px Georgia, serif"; g.textAlign = "left"; g.fillText($(".mbformel").textContent.trim(), 36, 1564);
    c.toBlob(b => b && H.teile(b, f.name.toLowerCase().replace(/ /g, "-") + ".png"), "image/png");
  }
  function klick(e) {
    const q = s => e.target.closest(s), id = q("[data-mb]")?.dataset.mb, p = q("[data-mbp]")?.dataset.mbp, x = q("[data-mbx]")?.dataset.mbx; if (id) { H.tipp(); auf(id); return; } if (!M) return;
    const t = q("[data-mbt]")?.dataset.mbt, st = q("[data-mbs]")?.dataset.mbs; if (!q(".mbtempo") && !M.lang) $(".mbtempo").hidden = true; if (M.lang) { M.lang = false; return; }
    if (t) { H.tipp(); eigenSetz({ tempo: t }); $(".mbtempo").hidden = true; if (!M.an) $('[data-mbx="lauf"]').click(); knopf(); } else if (st) { H.tipp(); const [i, j] = st.split("|"); M.wahl = M.liste[i][0]; springe(M.liste[i][2][j]); } else if (p) { H.tipp(); M.p = p; if (FORMELN[M.id].karte) karteMal(); zeig(); sichern(); mal(); } else if (x) { H.tipp(); const f = FORMELN[M.id];
      if (x === "inhalt") inhalt(); else if (x === "vor" || x === "nach") auf(IDS[(IDS.indexOf(M.id) + (x === "vor" ? IDS.length - 1 : 1)) % IDS.length]);
      else if (x === "lauf") { M.an = !M.an; M.t = 0; M.pause = 0; M.gleit = null; if (M.an && !f.lauf) M.e = 0; else if (!M.an) M.e = 1; knopf(); los(); if (!M.an) { sichern(); mass(); } }
      else if (x === "zufall" || x === "start") { const w = x === "start" ? f.start : f.zufall(); for (const r of f.regler) M.v[r.k] = rund(r, w[r.k]); if ("o" in M.v) M.v.o = 0; delete M.v.bahn; M.p = x === "start" ? f.start.farbe : aus(Object.keys(PAL).filter(k => k !== "tinte" && k !== M.p)); M.s = { x: 0, y: 0, z: 1 }; if (w.ort && M.v.p === 2) M.s = sichtVon(f, M.v, w.ort); M.an = false; M.gleit = null; if (x === "start") M.wahl = (f.besonders(M.v)[0] || [])[0]; M.e = H.rm() ? 1 : 0; if (f.karte) karteMal(); zeig(); sichern(); los(); } else if (x === "teilen") bild(); else if (x === "zur" || x === "weiter") schritt(x === "zur" ? -1 : 1); else if (x === "vib") { eigenSetz({ vib: !eigen().vib }); tick(); knopf(); H.sag(eigen().vib ? "Vibriert beim Verstellen" : "Regler sind jetzt still"); }
      else if (x === "info") { const an = H.dlg.classList.toggle("mbinfo"); $('.mbzeile [data-mbx="info"]').setAttribute("aria-expanded", an); if (an) { $(".mbmt").scrollTop = 0; info(); } } }
  }
  // Bild: ziehen, mit zwei Fingern vergrößern, einmal tippen = groß, zweimal = Ansicht zurück
  const F = new Map(); let weg = 0, tz = 0, tt = 0;
  const lage = () => { const l = [...F.values()], b = $(".mbbuehne").getBoundingClientRect(), R = Math.min(b.width, b.height) * .47, m = l.reduce((s, p) => [s[0] + p[0] / l.length, s[1] + p[1] / l.length], [0, 0]); return { x: (m[0] - b.left - b.width / 2) / R, y: (m[1] - b.top - b.height / 2) / R, d: l.length > 1 ? Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1]) : 0 }; };
  const zoom = (z, x, y) => { const s = M.s, n = kl(z, 1, FORMELN[M.id].tief?.(M.v) || 40), q = n / s.z; s.x = x - (x - s.x) * q; s.y = y - (y - s.y) * q; s.z = n; grenze(); }, grenze = () => { const s = M.s, m = s.z - 1 + (s.z > 1 ? .5 : 0); s.x = kl(s.x, -m, m); s.y = kl(s.y, -m, m); };
  const malBald = () => { if (!raf) { alt = 0; raf = requestAnimationFrame(takt); } };
  const karteZu = e => { const b = $(".mbkarte").getBoundingClientRect(); M.v.a = rund(W("a"), (e.clientX - b.left) / b.width * 2.7 - 2.1); M.v.b = rund(W("b"), 1.25 - (e.clientY - b.top) / b.height * 2.5); M.an = false; delete M.v.bahn; neu(); };
  function runter(e) { if (M && e.target.closest?.('[data-mbx="lauf"]')) { clearTimeout(hz); hz = setTimeout(() => { if (!M) return; M.lang = true; H.tipp(); $(".mbtempo").hidden = false; }, 420); return; } if (M && e.target.closest?.(".mbkarte")) { M.zug = e.pointerId; try { e.target.setPointerCapture(e.pointerId); } catch {} karteZu(e); tick(); return; } const f = e.target.closest?.("[data-mbf]"); if (f && M) { e.preventDefault(); loslassen(); drueck(f.dataset.mbf, Number(f.dataset.r)); return; } if (!M || !e.target.matches?.(".mbbuehne > canvas")) return; if (!F.size) weg = 0; F.set(e.pointerId, [e.clientX, e.clientY]); try { e.target.setPointerCapture(e.pointerId); } catch {} }
  function ziehen(e) { if (M && M.zug === e.pointerId) { karteZu(e); return; } if (!M || !F.has(e.pointerId)) return; const a = lage(); F.set(e.pointerId, [e.clientX, e.clientY]); const b = lage(); weg += Math.hypot(b.x - a.x, b.y - a.y) + Math.abs(b.d - a.d) / 100; if (weg < .04) return; if (a.d && b.d) zoom(M.s.z * b.d / a.d, a.x, a.y); M.s.x += b.x - a.x; M.s.y += b.y - a.y; grenze(); if (FORMELN[M.id].pixel) { zeig(); sichern(); } malBald(); }
  function hoch(e) { loslassen(); if (M && M.zug === e.pointerId) { M.zug = null; return; } if (!F.delete(e.pointerId) || F.size || !M || weg >= .04 || e.type === "pointercancel") return; clearTimeout(tz); if (e.timeStamp - tt < 300) { tt = 0; M.s = { x: 0, y: 0, z: 1 }; zeig(); sichern(); malBald(); return; } tt = e.timeStamp; tz = setTimeout(() => M && H.dlg.classList.toggle("mbgross"), 300); }
  window.MATHE = {
    auf(h) {
      const erst = !H; H = h; F.clear(); if (erst) {
        H.dlg.addEventListener("click", klick); H.dlg.addEventListener("pointerdown", runter); H.dlg.addEventListener("pointermove", ziehen); for (const n of ["pointerup", "pointercancel"]) H.dlg.addEventListener(n, hoch);
        H.dlg.addEventListener("keydown", e => { const f = e.target.closest?.("[data-mbf]"); if (f && M && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); drueck(f.dataset.mbf, Number(f.dataset.r)); loslassen(); } });
        H.dlg.addEventListener("contextmenu", e => { if (e.target.closest("button, canvas")) e.preventDefault(); }); H.dlg.addEventListener("wheel", e => { if (!M || !e.target.matches(".mbbuehne > canvas")) return; e.preventDefault(); const b = $(".mbbuehne").getBoundingClientRect(), R = Math.min(b.width, b.height) * .47; zoom(M.s.z * Math.exp(-e.deltaY / 400), (e.clientX - b.left - b.width / 2) / R, (e.clientY - b.top - b.height / 2) / R); zeig(); sichern(); malBald(); }, { passive: false });
        H.dlg.addEventListener("input", e => { const k = e.target.dataset?.mbr; if (k && M) setz(k, von(W(k), e.target.value / 1000)); });
        H.dlg.addEventListener("close", () => { halt(); loslassen(); F.clear(); clearTimeout(tz); }); document.addEventListener("visibilitychange", () => { if (!document.hidden && M && H.dlg.open) los(); });
      } inhalt();
    },
    zurueck() { if (!M) return false; if (H.dlg.classList.contains("mbgross")) H.dlg.classList.remove("mbgross"); else if (H.dlg.classList.contains("mbinfo")) H.dlg.classList.remove("mbinfo"); else inhalt(); return true; },   // Zurück-Geste: erst Bild klein, dann Inhalt, dann raus
    formeln: FORMELN, stand: () => M, oeffne: auf, gpu: an => { if (an !== undefined) { GLnein = !an; GL = null; } return !!gpu(); }, flaeche, neu: () => neu()
  };
})();
