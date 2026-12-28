// Der Sofa-Hai nach den vermessenen Maßen (hai-masse.json). node run.js hai2.js hi/ ansichten → hai2-seite, -oben, -vorn, -schraeg, -hinten
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import M from "./hai-masse.json";
const F = M.farben, k = 1 / 250, X = x => (500 - x) * k;   // Nase zeigt nach rechts (+x)
const an = (l, x, i) => { if (x <= l[0][0]) return l[0][i]; for (let n = 1; n < l.length; n++) if (x <= l[n][0]) { const a = l[n - 1], b = l[n], t = (x - a[0]) / (b[0] - a[0]); return a[i] + (b[i] - a[i]) * t; } return l[l.length - 1][i]; };
const glatt = (l, x, i, w = 26) => { let s = 0, g = 0; for (let d = -2; d <= 2; d++) { const y = 3 - Math.abs(d); s += an(l, Math.max(l[0][0], x + d * w / 2), i) * y; g += y; } return s / g; };
const T = M.teile, S = M.seite_x_oben_unten, O = M.oben_x_halbe_breite;
const stoff = c => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: .92, sheen: .7, sheenRoughness: .55, sheenColor: new THREE.Color("#ffffff"), bumpMap: korn, bumpScale: .5 }); return m; };
const kc = document.createElement("canvas"); kc.width = kc.height = 256; { const g = kc.getContext("2d"), d = g.createImageData(256, 256); let s = 7; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = 110 + s % 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
const korn = new THREE.CanvasTexture(kc); korn.wrapS = korn.wrapT = THREE.RepeatWrapping; korn.repeat.set(5, 5);
// Vorn und hinten läuft der Körper rund zu; zwischen den Messpunkten wird im Wurzelmaß geglättet, damit die Nase keine Kante bekommt
const wz = (l, x, i, null0) => { const q = l.filter(p => p[0] > 0).map(p => [Math.sqrt(p[0]), p[i]]); q.unshift([0, null0]); const u = Math.sqrt(Math.max(0, x)); let s = 0, g = 0; for (let d = -4; d <= 4; d++) { const y = 5 - Math.abs(d), v = u + d * .55, w = v < 0 ? 2 * null0 - an(q, -v, 1) : an(q, v, 1); s += w * y; g += y; } return s / g; };
function maße(x) {   // Mitte, halbe Höhe, halbe Breite
  const o = wz(S, x, 1, 22), u = wz(S, x, 2, 22), e = x > 800 ? 1 - .62 * Math.min(1, (x - 800) / 110) ** 2 : 1; return [(o + u) / 2, Math.max(.01, (o - u) / 2) * e, Math.max(.01, wz(O, x, 1, 0)) * (x > 800 ? .4 + .6 * e : 1)];
}
export const flaeche = (x, w) => { const [m, h, b] = maße(x), c = Math.cos(w), s = Math.sin(w), p = .88; return [X(x), (m + h * Math.sign(s) * Math.abs(s) ** p) * k, b * Math.sign(c) * Math.abs(c) ** p * k]; };
function rumpf() {
  const N = 200, W = 96, P = [], C = [], I = [], U = [], blau = new THREE.Color(F.ruecken), hell = new THREE.Color(F.bauch), maul = new THREE.Color(F.maul), c = new THREE.Color(), E = 915;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= W; j++) {
    const x = E * (i / N) ** 1.6, w = j / W * Math.PI * 2, q = flaeche(x, w), y = q[1] / k, g = an(T.bauchgrenze_seite, x, 1) - (x > 585 ? (x - 585) * -.12 : 0); P.push(...q); U.push(i / N * 3, j / W * 2);
    const t = THREE.MathUtils.smoothstep(y, g - 3, g + 3); c.copy(hell).lerp(blau, t); C.push(c.r, c.g, c.b);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < W; j++) { const a = i * (W + 1) + j, b = a + W + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals();
  const m = stoff("#ffffff"); m.vertexColors = true; m.side = THREE.DoubleSide; return new THREE.Mesh(G, m);
}
// Flosse aus einem Umriss: gerundet und in der Mitte dicker, wie genäht
function flosse(l, dick, farbe) {
  const v = l.map(([a, b]) => new THREE.Vector2(a, b)), kurve = new THREE.CatmullRomCurve3(v.map(p => new THREE.Vector3(p.x, p.y, 0)), true, "centripetal"), sh = new THREE.Shape(kurve.getPoints(90).map(p => new THREE.Vector2(p.x, p.y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: dick * .3, bevelEnabled: true, bevelThickness: dick * .5, bevelSize: dick * .42, bevelOffset: -dick * .42, bevelSegments: 8, curveSegments: 60 }); g.translate(0, 0, -dick * .15);
  g.computeBoundingBox(); const po = g.attributes.position, yy = v.map(p => p.y), lo = Math.min(...yy.map(Math.abs)), hi = Math.max(...yy.map(Math.abs)); for (let i = 0; i < po.count; i++) { const t = Math.min(1, Math.max(0, (Math.abs(po.getY(i)) - lo) / (hi - lo))); po.setZ(i, po.getZ(i) * (1.35 - .85 * t)); } g.computeVertexNormals();
  const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * .4, u.getY(i) * .4); const m = new THREE.Mesh(g, stoff(farbe)); return m;
}
const seite = l => l.map(([x, y]) => [X(x), y * k]);
export function hai() {
  const H = new THREE.Group(), add = m => { m.castShadow = m.receiveShadow = true; H.add(m); return m; };
  add(rumpf());
  const rf = T.rueckenflosse.map(p => [...p]); rf[0][1] -= 25; rf[5][1] -= 25; add(flosse(seite(rf), 26 * k, F.ruecken));
  const z = T.zweite_rueckenflosse.map(p => [...p]); z[0][1] -= 14; z[3][1] -= 12; add(flosse(seite(z), 16 * k, F.ruecken));
  const sf = [[790, 14], ...T.schwanzflosse, [790, -20]]; add(flosse(seite(sf), 26 * k, F.ruecken));
  for (const s of [-1, 1]) {
    const b = T.brustflosse_oben_x_z.map(([x, y]) => [X(x), y * k]); b[0][1] -= 30 * k; b[5][1] -= 40 * k; const m = flosse(b, 22 * k, F.ruecken), g = new THREE.Group(); m.rotation.x = Math.PI / 2; m.position.y = 0; g.add(m); g.position.set(0, -62 * k, 0); g.scale.z = s; m.position.z = 0; const dreh = new THREE.Group(); dreh.add(g); add(dreh); m.castShadow = true;
    m.geometry.translate(0, -110 * k, 0); m.rotation.x = Math.PI / 2 + .42; m.position.z = 110 * k; m.position.y = 0;
    const c = T.bauchflosse_oben_x_z.map(([x, y]) => [X(x), y * k]); c[0][1] -= 22 * k; c[3][1] -= 20 * k; const n = flosse(c, 14 * k, F.ruecken), h = new THREE.Group(); n.rotation.x = Math.PI / 2 + .3; h.add(n); h.position.y = -38 * k; h.scale.z = s; add(h);
    // Auge: dunkler Knopf mit Glanz
    const a = T.auge, w = s > 0 ? .06 : Math.PI - .06, q = flaeche(a.x, w), e = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), new THREE.MeshPhysicalMaterial({ color: F.auge, roughness: .12, clearcoat: 1 })); e.scale.set(a.breite * .52 * k, a.hoehe * .72 * k, 12 * k); e.position.set(q[0], q[1], q[2] - s * 2 * k); e.rotation.y = s * .22; add(e);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(4.5 * k, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff" })); gl.position.set(q[0] + 6 * k, q[1] + 8 * k, q[2] + s * 8.5 * k); add(gl);
    // Kiemen: gestickte Striche
    for (let i = 0; i < T.kiemen.anzahl; i++) { const x = T.kiemen.x[0] + (T.kiemen.x[1] - T.kiemen.x[0]) * i / 4, p = []; for (let t = 0; t <= 10; t++) { const y = T.kiemen.y[0] + (T.kiemen.y[1] - T.kiemen.y[0]) * t / 10, [m, h] = maße(x), sw = Math.asin(Math.max(-1, Math.min(1, Math.sign(y - m) * Math.abs((y - m) / h) ** (1 / .88)))), f = flaeche(x + Math.sin(t / 10 * Math.PI) * 7, s > 0 ? sw : Math.PI - sw); p.push(new THREE.Vector3(f[0], f[1], f[2] + s * 1 * k)); } add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 24, 2.6 * k, 8), stoff("#34596c"))); }
  }
  // Maul: läuft unter der Schnauze herum von einer Seite zur anderen, oben und unten Filzzähne
  const n = 72, lippe = (t, u) => { const a = Math.abs(t), w = -Math.PI / 2 + t * (Math.PI / 2 - .36), x = 62 + 122 * a ** 2 + u * 46 * (1 - a ** 2.2), f = flaeche(x, w + (t > 0 ? -1 : 1) * u * .2 * (1 - a ** 5) * Math.min(1, a * 2)), v = new THREE.Vector3(...f), m = new THREE.Vector3(f[0], maße(x)[0] * k, 0); return v.add(v.clone().sub(m).normalize().multiplyScalar(1.6 * k)); };
  const Q = [], I = []; for (let i = 0; i <= n; i++) for (let d = 0; d <= 6; d++) Q.push(lippe(i / n * 2 - 1, d / 6)); for (let i = 0; i < n; i++) for (let d = 0; d < 6; d++) { const a = i * 7 + d; I.push(a, a + 7, a + 1, a + 1, a + 7, a + 8); }
  const G = new THREE.BufferGeometry().setFromPoints(Q); G.setIndex(I); G.computeVertexNormals(); G.setAttribute("uv", new THREE.Float32BufferAttribute(Q.flatMap(p => [p.x, p.z]), 2)); const mm = stoff(F.maul); mm.side = THREE.DoubleSide; add(new THREE.Mesh(G, mm));
  const zahn = new THREE.MeshStandardMaterial({ color: "#fff", side: THREE.DoubleSide, roughness: .9 }), Z = 22;
  for (let i = 0; i < Z; i++) for (const o of [0, 1]) { const t0 = -.93 + 1.86 * i / Z, t1 = -.93 + 1.86 * (i + 1) / Z, P = []; for (const [a, b] of [[t0, o], [(t0 + t1) / 2, o], [t1, o], [(t0 + t1) / 2, o ? .56 : .44]]) { const v = lippe(a, b); v.y -= 1.2 * k; v.z += Math.sign(v.z) * 1 * k; P.push(v); } const z = new THREE.BufferGeometry().setFromPoints(P); z.setIndex([0, 1, 3, 1, 2, 3]); z.computeVertexNormals(); add(new THREE.Mesh(z, zahn)); }
  return H;
}
if (window.ARG === "ansichten") {   // nur auf Wunsch: sechs Ansichten zum Prüfen. Der Raum holt sich nur hai()
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
const umg = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;
function bild(name, W, H, pos, breite, ziel = [0, -.02, 0], ortho = true, up) {
  const s = new THREE.Scene(); s.environment = umg; s.environmentIntensity = .62; s.background = new THREE.Color("#efe9df"); s.add(hai());
  const l = new THREE.DirectionalLight("#fff3df", 2); l.position.set(2.5, 5, 4); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; Object.assign(l.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); s.add(l); const f = new THREE.DirectionalLight("#cfe4ff", .5); f.position.set(-3, 1, -4); s.add(f);
  if (!ortho) { const b = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .2 })); b.rotation.x = -Math.PI / 2; b.position.y = -.74; b.receiveShadow = true; s.add(b); }
  const v = W / H, c = ortho ? new THREE.OrthographicCamera(-breite / 2, breite / 2, breite / 2 / v, -breite / 2 / v, .1, 50) : new THREE.PerspectiveCamera(breite, v, .1, 50); c.position.set(...pos); if (up) c.up.set(...up); c.lookAt(...ziel);
  R.setPixelRatio(1); R.setSize(W, H); R.render(s, c); const a = document.createElement("canvas"); a.width = W; a.height = H; a.getContext("2d").drawImage(R.domElement, 0, 0); a.className = "blatt"; a.dataset.n = "hai2-" + name; a.style.cssText = `width:${W / 2}px;height:${H / 2}px;display:block`; document.body.append(a);
}
bild("schraeg", 1200, 800, [4.6, 1.9, 6.2], 24, [.1, -.05, 0], false);
bild("seite", 1200, 560, [0, .1, 10], 4.7, [0, .1, 0]); bild("oben", 1200, 640, [0, 10, 0], 4.5, [0, 0, 0], true, [0, 0, -1]); bild("vorn", 620, 520, [10, 0, 0], 2.5, [0, .15, 0]); bild("hinten", 1200, 800, [-5.2, 2.2, 5.4], 26, [-.1, -.05, 0], false); bild("gesicht", 800, 640, [5.6, -.2, 3.2], 20, [1.35, -.05, 0], false);
window.FERTIG = 1;
}
