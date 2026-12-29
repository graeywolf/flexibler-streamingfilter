// Atelier rechts neben dem Zimmer: node run.js atelier.js hi/ atelier-<zeit>-<größe>[-pos]
// Die Kamera ist nicht geneigt, nur verschoben (wie bei der Leseecke): So bleiben die Bilderrahmen rechteckig und die gemalten Bilder der App passen genau hinein
import { ZEIT, himmel } from "./raum.js"; import * as g from "./g3.js"; import * as THREE from "three"; import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const R = Math.PI / 180, W = 1000, H = 1160, KY = 6.2, KZ = 13.2, SCHUB = 595, want = window.ARG || "";
// Rahmen in Punkten des Bildes: Mitte x, y, dann Breite und Höhe der Bildfläche. Dieselbe Reihenfolge wie AT_R in index.html
export const RAHMEN = [[322, 202, 140, 168], [518, 226, 112, 134], [219, 412, 124, 92], [373, 396, 74, 74], [497, 406, 70, 84], [612, 394, 60, 50]];
const PX = 1160 / 2 / Math.tan(15 * R), WZ = -3.9, PU = PX / (KZ - WZ), wx = x => (x - 500) / PU, wy = y => KY - (y - 580 + SCHUB) / PU;   // Punkte des Bildes → Stelle an der Wand

export function atelierBild(zeit, { S = 1, pos = 0 } = {}) {
  const Z = ZEIT[zeit], r = g.rend(W * S, H * S), s = new THREE.Scene(); s.background = new THREE.Color("#15121f"); const dunkel = zeit === "nacht" || zeit === "abend";
  const M = c => { const e = c[0] === "*", k = e ? c.slice(1) : c; return new THREE.MeshStandardMaterial(e ? { color: "#000", emissive: k, emissiveIntensity: 1 } : { color: k, roughness: .82 }); };
  const add = (l, x = 0, y = 0, z = 0, ry = 0) => { const G = g.prims(l, M); G.position.set(x, y, z); G.rotation.y = ry * R; s.add(G); return G; };
  const netz = (geo, c, x = 0, y = 0, z = 0, zu = s) => { const m = new THREE.Mesh(geo, typeof c === "string" ? M(c) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; zu.add(m); return m; };
  const rohr = (pts, d, c, zu = s) => { const q = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); netz(new THREE.TubeGeometry(q, pts.length * 8, d, 8), c, 0, 0, 0, zu); return q; };
  let sd = 5; const zf = (a = 1, b = 0) => { sd = sd * 16807 % 2147483647; return b + (a - b) * sd / 2147483647; };
  const h1 = "#9c6239", h2 = "#b07245", h3 = "#8a5533", leiste = "#6a5fa0", wand = "#4a4268", SW = 3.62;
  // Wände, Fußleiste, Dielen (laufen nach hinten wie im Zimmer)
  add([["b", wand, 0, 5, -4.1, 5, 5.4, .1], ["b", wand, -SW - .1, 5, 2, .1, 5.4, 6.2], ["b", wand, SW + .1, 5, 2, .1, 5.4, 6.2], ["b", leiste, 0, .15, -3.96, SW, .15, .05], ["b", leiste, -SW + .05, .15, 2, .05, .15, 6], ["b", leiste, SW - .05, .15, 2, .05, .15, 6]]);
  for (let i = -5; i < 6; i++) add([["b", ["#7b5236", "#805639", "#6f4a30"][(i + 9) % 3], i * .72, -.1, 1, .354, .1, 5.1]]);
  // Bilderrahmen: Holzleiste, Passepartout, heller Grund. Die Bilder legt die App darüber
  const lage = []; for (const [x, y, b, h] of RAHMEN) { const X = wx(x), Y = wy(y), u = b / PU / 2, v = h / PU / 2, pp = .045 + u * .1, ra = .034 + u * .035, a = u + pp, c = v + pp;
    add([["b", "#fffdf8", 0, 0, 0, a, c, .03], ["b", "#b9b09c", 0, v + .008, .03, u + .016, .008, .006], ["b", "#b9b09c", 0, -v - .008, .03, u + .016, .008, .006], ["b", "#b9b09c", -u - .008, 0, .03, .008, v, .006], ["b", "#b9b09c", u + .008, 0, .03, .008, v, .006],
      ["b", h1, 0, c + ra, .03, a + ra * 2, ra, .08], ["b", h1, 0, -c - ra, .03, a + ra * 2, ra, .08], ["b", h2, -a - ra, 0, .03, ra, c, .08], ["b", h2, a + ra, 0, .03, ra, c, .08]], X, Y, WZ - .03);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(u * 2, v * 2), M("#ece6d8")); f.position.set(X, Y, WZ + .004); f.receiveShadow = true; s.add(f); lage.push([X - u, Y + v, X + u, Y - v]); }
  // Bilderleuchte über den großen Rahmen, brennt abends und nachts
  { const X = wx(410), Y = wy(58); add([["y", "#c9a25a", 0, 0, .34, .06, 1.35, .06, 0, 0, 90], ["y", "#c9a25a", -.8, .06, .15, .025, .2, .025, 72, 0, 0], ["y", "#c9a25a", .8, .06, .15, .025, .2, .025, 72, 0, 0], ["b", "#c9a25a", -.8, .12, 0, .09, .13, .03], ["b", "#c9a25a", .8, .12, 0, .09, .13, .03], ["b", dunkel ? "*#ffe6b0" : "#efe6cf", 0, -.055, .34, 1.27, .02, .035]], X, Y, WZ); }
  // Rundes Fenster
  { const X = wx(792), Y = wy(222), Q = .8, w = "#ece7dd"; const h = new THREE.Mesh(new THREE.CircleGeometry(Q, 64), new THREE.MeshBasicMaterial({ map: himmel(zeit) })), uv = h.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + (uv.getX(i) - .5) * .78, .5 + (uv.getY(i) - .5)); h.position.set(X, Y, -3.96); s.add(h);
    const pr = [[Q - .02, 0], [Q - .02, .1], [Q + .05, .13], [Q + .08, .2], [Q + .14, .21], [Q + .17, .16], [Q + .17, 0]].map(p => new THREE.Vector2(...p)), k = netz(new THREE.LatheGeometry(pr, 72), new THREE.MeshStandardMaterial({ color: w, roughness: .7, side: THREE.DoubleSide }), X, Y, -4); k.rotation.x = 90 * R; add([["b", w, 0, 0, 0, .045, Q, .05], ["b", w, 0, 0, 0, Q, .045, .05]], X, Y, -3.92); }
  // Tisch: gerundete Platte, Zarge, vier Beine
  { const B = 1.02, T = 1.3, X = -2.06, ZT = -1.95, Y = 1.5, f = new THREE.Shape(), q = .26; f.moveTo(-B + q, -T); f.lineTo(B - q, -T); f.quadraticCurveTo(B, -T, B, -T + q); f.lineTo(B, T - q); f.quadraticCurveTo(B, T, B - q, T); f.lineTo(-B + q, T); f.quadraticCurveTo(-B, T, -B, T - q); f.lineTo(-B, -T + q); f.quadraticCurveTo(-B, -T, -B + q, -T);
    const p = netz(new THREE.ExtrudeGeometry(f, { depth: .1, bevelSize: .035, bevelThickness: .035, bevelSegments: 5, curveSegments: 16 }), h2, X, Y - .05, ZT); p.rotation.x = -90 * R;
    add([["b", h1, 0, Y - .2, T - .2, B - .2, .12, .04], ["b", h1, 0, Y - .2, -T + .2, B - .2, .12, .04], ["b", h1, B - .18, Y - .2, 0, .04, .12, T - .2], ["b", h1, -B + .18, Y - .2, 0, .04, .12, T - .2], ...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => ["b", h1, a * (B - .17), Y / 2 - .06, b * (T - .19), .115, Y / 2 - .03, .115])], X, 0, ZT);
    const O = Y + .085, glas = (x, z, c, zu = 1) => add([["y", c, 0, .13, 0, .125, .13, .125], ["y", "#f3efe6", 0, .13, .004, .127, .055, .127], ["y", c, 0, .275, 0, .1, .03, .1], ...(zu ? [["y", "#f3efe6", 0, .32, 0, .12, .045, .12]] : [["o", c, 0, .31, 0, .1, .018, 0, 90, 0, 0]])], x, O, z);
    // Becher mit Pinseln
    add([["y", "#d9ccb8", 0, .22, 0, .19, .22, .19], ["o", "#e6dbc9", 0, .44, 0, .175, .022, 0, 90, 0, 0], ["y", "#4a3b33", 0, .43, 0, .16, .008, .16]], -2.1, O, -2.75);
    const pinsel = (x, y, z, l, c, rx, rz, k = 1) => { const G = g.prims([["y", c, 0, l / 2, 0, .022 * k, l / 2, .022 * k], ["y", "#c3c7cf", 0, l + .05, 0, .03 * k, .06, .03 * k], ["e", "#6a4027", 0, l + .15, 0, .042 * k, .08, .042 * k], ["c", "#5a3420", 0, l + .23, 0, .03 * k, .09, .03 * k]], M); G.position.set(x, y, z); G.rotation.set(rx * R, 0, rz * R); s.add(G); };
    [[-2.17, .48, "#d4553f", -4, 17], [-2.09, .62, "#c98642", -8, 4], [-2.04, .4, "#4c8dff", 4, -6], [-2.02, .52, "#c98642", -4, -17]].forEach(([x, l, c, a, b]) => pinsel(x, O + .12, -2.75, l, c, a, b, 1.25));
    [[-1.62, -2.86, "#d9483f"], [-1.24, -2.98, "#35a06a", 0], [-2.5, -2.36, "#d8405a"], [-2.74, -1.98, "#3b78d8"], [-2.52, -1.62, "#2f9c68"], [-2.76, -1.2, "#eab72e"], [-2.28, -1.12, "#7a4fc4"]].forEach(a => glas(...a));
    // Skizzenblock mit Spirale, daneben ein Pinsel
    const b = add([["b", "#8a6238", 0, .02, 0, .52, .02, .36], ["b", "#f7f3ea", .01, .065, 0, .5, .035, .34], ...Array.from({ length: 11 }, (_, i) => ["o", "#2b2d3d", -.5, .065, -.3 + i * .06, .05, .011, 0, 0, 0, 0])], -1.62, O, -1.72, -4);
    pinsel(-1.2, O + .03, -2.46, .55, "#c98642", 0, 84, 1.3); }
  // Hocker mit Farbklecksen
  { const X = -.52, ZT = -1.5, Y = 1.12, B = [[1, 1], [-1, 1], [1, -1], [-1, -1]]; const G = add([["y", h2, 0, Y, 0, .5, .075, .5], ["y", h1, 0, Y - .08, 0, .46, .03, .46]], X, 0, ZT, 45);
    for (const [a, b] of B) { const v = new THREE.Vector3(a * .42, 0, b * .42), o = new THREE.Vector3(a * .24, Y - .08, b * .24), l = v.distanceTo(o), m = netz(new RoundedBoxGeometry(.13, l, .13, 3, .035), h1, 0, 0, 0, G); m.position.copy(v).add(o).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), o.clone().sub(v).normalize()); }
    for (const [x, z, b] of [[0, 1, 1], [0, -1, 1], [1, 0, 0], [-1, 0, 0]]) netz(new RoundedBoxGeometry(b ? .68 : .07, .08, b ? .07 : .68, 3, .025), h1, x * .355, .38, z * .355, G);
    const klecks = (x, z, c, k) => { for (let i = 0; i < 7; i++) { const a = i * .9 + x * 9, w = i ? k * zf(1.1, .55) : 0, m = netz(new THREE.CylinderGeometry(1, 1, .012, 20), c, x + Math.cos(a) * w, Y + .077 + i * .0006, z + Math.sin(a) * w, G); m.scale.set(i ? k * zf(.6, .3) : k * .8, 1, i ? k * zf(.6, .3) : k * .8); m.castShadow = false; } };
    [[-.28, .1, "#eab72e", .085], [-.08, -.3, "#3fae5f", .08], [.27, -.16, "#3f9fd0", .085], [.2, .22, "#d8405a", .08], [-.03, .37, "#3fae5f", .055], [.03, .02, "#3f9fd0", .03], [.12, -.36, "#d8405a", .04]].forEach(a => klecks(...a));
  }
  // Offenes Regal mit Papierrollen
  { const X = 2.32, ZT = -3.4, B = .98, T = .42, Y = 2.85, F = [.36, 1.1, 1.86, 2.64]; add([...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => ["b", h1, a * B, Y / 2, b * T, .085, Y / 2, .085]), ...F.flatMap(y => [["b", h2, 0, y, 0, B - .02, .04, T], ["b", h1, 0, y - .06, T, B - .08, .06, .035], ["b", h3, B, y - .05, 0, .035, .06, T - .06], ["b", h3, -B, y - .05, 0, .035, .06, T - .06]])], X, 0, ZT);
    const rolle = (x, y, z, l, q, ry, bi = 0) => { const G = g.prims([["y", "#e2d8c6", 0, 0, 0, q, l, q, 90, 0, 0], ["o", "#f0e8d8", 0, 0, l, q * .86, q * .13, 0], ["y", "#6e6253", 0, 0, l, q * .74, .006, q * .74, 90, 0, 0], ["o", "#e2d8c6", 0, -.004, l + .004, q * .56, q * .11, 0], ["y", "#4d4339", 0, 0, l + .004, q * .42, .006, q * .42, 90, 0, 0], ...(bi ? [["y", "#c7a76a", 0, 0, 0, q * 1.03, .03, q * 1.03, 90, 0, 0]] : [])], M); G.position.set(X + x, y + q, ZT + z); G.rotation.y = ry * R; s.add(G); };
    rolle(-.66, F[2] + .04, .06, .36, .13, 6); rolle(-.38, F[2] + .04, .06, .36, .12, -5); rolle(.3, F[2] + .04, .16, .56, .115, -80, 1); rolle(.36, F[2] + .04, -.14, .56, .115, -82, 1); rolle(.32, F[2] + .25, .02, .55, .115, -84, 1);
    rolle(-.68, F[1] + .04, .06, .36, .135, 4); rolle(-.37, F[1] + .04, .06, .36, .125, -6); rolle(-.52, F[1] + .27, .02, .35, .12, 2);
    // Kiste mit Tuben, Stapel Papier, zwei Farbtöpfe
    add([["b", "#c79a63", 0, .19, 0, .34, .19, .28], ["b", "#b5854f", 0, .37, 0, .36, .03, .3], ["b", "#8a6238", 0, .22, .285, .12, .035, .012]], X + .42, F[1] + .04, ZT + .04); [["#d9483f", -.2, 12], ["#3b78d8", -.02, -8], ["#eab72e", .17, 10]].forEach(([c, x, w]) => add([["b", c, 0, .1, 0, .06, .12, .035, 0, 0, w], ["y", "#f3efe6", -w * .003, .22, 0, .035, .03, .035, 0, 0, w]], X + .42 + x, F[1] + .36, ZT + .06));
    add([["b", "#efe6d6", 0, .03, 0, .5, .03, .3], ["b", "#d9c8e8", .02, .08, 0, .48, .02, .29, 0, 3, 0], ["b", "#f7f3ea", 0, .13, 0, .5, .03, .3, 0, -2, 0], ["b", "#bcd7ea", -.01, .18, 0, .47, .02, .29, 0, 2, 0]], X - .32, F[0] + .04, ZT + .02);
    for (const [x, c, d] of [[.4, "#3b78d8"], [.72, "#d9483f"]]) add([["y", "#c3c7cf", 0, .17, 0, .15, .17, .15], ["y", c, 0, .17, .003, .152, .09, .152], ["o", "#aeb3bd", 0, .34, 0, .14, .015, 0, 90, 0, 0], ["y", c, 0, .335, 0, .13, .008, .13]], X + x, F[0] + .04, ZT + .05); }
  // Hängepflanze
  { const X = wx(112) * .93, ZT = -3.1, Y = 4.62, G = new THREE.Group(), GR = ["#3e9a4b", "#4fae58", "#57b35f", "#378f45"], seil = "#c8a67c"; G.position.set(X, Y, ZT); G.scale.setScalar(.84); s.add(G);
    const pr = [[0, -.62], [.3, -.62], [.37, 0], [.42, 0], [.43, .16], [.38, .17], [.36, .06], [0, .06]].map(p => new THREE.Vector2(...p)); netz(new THREE.LatheGeometry(pr, 48), new THREE.MeshStandardMaterial({ color: "#cdbb9f", roughness: .85, side: THREE.DoubleSide }), 0, 0, 0, G); netz(new THREE.CylinderGeometry(.36, .36, .04, 32), "#3b2a20", 0, .08, 0, G);
    [30, 150, 270].forEach(a => rohr([[Math.sin(a * R) * .43, .06, Math.cos(a * R) * .43], [Math.sin(a * R) * .2, 1.05, Math.cos(a * R) * .2], [0, 1.95, 0]], .02, seil, G)); rohr([[0, 1.9, 0], [0, 3, 0], [0, 4, 0]], .028, seil, G); [1.86, 1.93, 2].forEach(y => { const m = netz(new THREE.TorusGeometry(.05, .02, 10, 20), seil, 0, y, 0, G); m.rotation.x = 90 * R; });
    const f = new THREE.Shape(); f.moveTo(0, 0); f.bezierCurveTo(-.6, .25, -.5, .8, 0, 1.15); f.bezierCurveTo(.5, .8, .6, .25, 0, 0); const geo = new THREE.ExtrudeGeometry(f, { depth: .05, bevelSize: .04, bevelThickness: .04, bevelSegments: 2, curveSegments: 10 }), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - .35 * (p.getY(i) - .3) ** 2 - .3 * p.getX(i) ** 2); geo.computeVertexNormals();
    const blatt = (x, y, z, k, rx, ry, rz) => { const m = netz(geo, GR[Math.floor(zf(GR.length))], x, y, z, G); m.rotation.set(rx, ry, rz, "YXZ"); m.scale.setScalar(k); };
    for (let i = 0; i < 34; i++) { const a = i * 2.4, q = zf(.34, .05); blatt(Math.sin(a) * q, .14 + zf(.14), Math.cos(a) * q, zf(.27, .2), zf(1.35, .5), a, zf(.3, -.3)); }
    [[-1.35, 1.45], [-.95, .85], [-.5, 1.7], [.1, 1], [.45, .7], [.85, 1], [1.3, .6], [-1.9, .9], [1.9, .75]].forEach(([a, l], n) => { const sx = Math.sin(a), sz = Math.cos(a), q = rohr([[sx * .3, .12, sz * .3], [sx * .5, .12, sz * .5], [sx * .58, -.25, sz * .58], [sx * .6 + (n % 2 ? .06 : -.05), -.25 - l * .5, sz * .58], [sx * .62, -.1 - l, sz * .56]], .014, "#5c9a4e", G), k = Math.round(q.getLength() / .115);
      for (let i = 1; i <= k; i++) { const t = q.getPointAt(i / k), se = i % 2 ? 1 : -1; blatt(t.x, t.y, t.z + .02, zf(.2, .155) * (1.1 - i / k * .35), .25, a * .35, i === k ? Math.PI : Math.PI - se * zf(1.15, .7)); } }); }
  // Licht
  s.add(new THREE.HemisphereLight(...Z.hemi)); const d = new THREE.DirectionalLight(...Z.sun); d.position.set(5, 9, 8); d.castShadow = true; d.shadow.mapSize.set(4096, 4096); Object.assign(d.shadow.camera, { left: -7, right: 7, top: 9, bottom: -5, near: .1, far: 26 }); d.shadow.radius = 7; d.shadow.bias = -.0006; d.shadow.normalBias = .03; s.add(d);
  const li = (c, i, w2, x, y, z, sh) => { const p = new THREE.PointLight(c, i, w2, 1.6); p.position.set(x, y, z); if (sh) { p.castShadow = true; p.shadow.mapSize.set(1024, 1024); p.shadow.radius = 6; p.shadow.bias = -.002; p.shadow.normalBias = .04; } s.add(p); };
  li(Z.fen[0], Z.fen[1], 11, 2, 4.6, -1.4); li("#ffd9a8", Z.reg * .8, 8, -1.2, 6.2, 1.2); if (dunkel) { for (const x of [-1.6, -.7, .2]) li("#ffcf8a", 3.4, 7, x, 5.6, -2.3, x === -.7); li("#ffb566", 13, 10, -.6, 4.6, 1.4); s.add(new THREE.HemisphereLight("#ffcf9a", "#8a5c40", .35)); }
  const cam = new THREE.PerspectiveCamera(30, W / H, .1, 80); cam.position.set(0, KY, KZ); cam.setViewOffset(W, H, 0, SCHUB, W, H); cam.updateMatrixWorld(); r.render(s, cam);
  const c = document.createElement("canvas"); c.width = W * S; c.height = H * S; c.getContext("2d").drawImage(r.domElement, 0, 0);
  if (pos) { const P = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) * 50, (1 - v.y) * 50]; }; console.log("RAHMEN " + JSON.stringify(lage.map(([a, b, e, f]) => { const p = P(a, b, WZ + .004), q = P(e, f, WZ + .004); return [p[0], p[1], q[0] - p[0], q[1] - p[1]].map(v => +v.toFixed(2)); }))); }
  return c;
}
if (want.startsWith("atelier-")) { const [, z, k, pos] = want.split("-"), S = +k || 1, c = atelierBild(z, { S, pos: !!pos }), d = document.createElement("div"); d.className = "blatt"; d.dataset.n = `atelier-${z}`; d.style.cssText = `width:${500 * S}px;padding:0`; c.style.cssText = "width:100%;display:block"; d.append(c); document.body.append(d); }
