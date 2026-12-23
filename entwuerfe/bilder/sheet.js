import { NA, MIX } from "./data.js";
import { mix2 } from "./data2.js";
import * as T from "./st2.js";
import * as D3 from "./g3.js";
const ORD = ["action", "abent", "anime", "komoe", "krimi", "drama", "drama2", "familie", "fantasy", "scifi", "scifi2", "scifi3", "horror", "zombie", "wolf", "geist", "kuerbis", "liebe", "western", "mystery", "mystery2", "musik", "doku", "krieg"];
export const ST = [
  ["0", "Scherenschnitt", "schwarze Figur, eine Lichtfarbe", T.schnitt], ["1", "Knete", "echtes 3D, weich und rund", D3.knete], 
  ["3", "Farbkleckse", "das Bild besteht nur aus Tupfern", T.klecks], ["4", "Holzschnitt", "japanischer Druck mit Maserung und Wellenmuster", T.holz], ["5", "Buntglas", "Scherben mit Licht von hinten", T.glas],
  ["6", "Neon", "nur leuchtende Ränder", T.neon], ["7", "Tusche", "Pinsel auf Papier mit einer einzigen Farbe", T.tusche], ["8", "Papiertheater", "ausgeschnittene Lagen mit Schatten", T.papier],
  ["9", "Comic", "dicke Linien, Punkte, Lautschrift", T.comic], ["10", "Goldkarte", "Goldlinien und Zierrahmen wie bei einer Sammelkarte", T.gold]];
const css = `*{box-sizing:border-box}body{margin:0;background:#14161c;color:#eef;font:15px Inter,system-ui;width:1000px}.blatt{padding:20px 22px 22px;background:#14161c}h2{font-size:27px;margin:0}p{margin:2px 0 14px;color:#9aa4b5;font-size:16px}.g{display:grid;grid-template-columns:repeat(5,1fr);gap:14px 12px}.k{text-align:center;font-weight:600}.k .t{border-radius:14px;overflow:hidden;aspect-ratio:2/3;margin-bottom:4px}.k .t>*{display:block;width:100%;height:100%}.k.x{color:#ffd166}.o{display:grid;grid-template-columns:118px repeat(10,1fr);gap:8px;align-items:center;margin-bottom:8px}.o b{font-size:17px}.o .t{border-radius:10px;overflow:hidden;aspect-ratio:2/3}.o .t>*{display:block;width:100%;height:100%}`;
const put = async (el, fn, f, s) => { const r = await fn(f, s); if (typeof r === "string") el.innerHTML = r; else el.append(r); };
(async () => {
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`); const want = window.ARG ? window.ARG.split(",") : ST.map(s => s[0]);
  if (want[0] === "neu") {
    const L = ["scifi", "scifi2", "scifi3", "geist"], w = want.slice(1), b = document.createElement("div"); b.className = "blatt"; b.dataset.n = "neu-" + w[0]; b.innerHTML = `<h2>Neu: Raumschiffe und kleiner Geist</h2><p>Drei eigene Schiffe zur Auswahl. Zeile = Stil.</p>`; document.body.append(b);
    for (const [n, t, , fn] of ST) { if (!w.includes(n)) continue; const o = document.createElement("div"); o.className = "g"; o.style.cssText = "grid-template-columns:repeat(4,1fr);margin-bottom:16px"; b.append(o); for (const g of L) { const k = document.createElement("div"); k.className = "k"; k.innerHTML = `<div class="t"></div>${t} · ${NA[g].split(" · ").pop()}`; o.append(k); await put(k.firstChild, fn, g, g); } }
  } else if (want[0] === "alle") {
    const b = document.createElement("div"); b.className = "blatt"; b.dataset.n = "alle"; b.innerHTML = `<h2>Alles Neue in deinen zehn Stilen</h2><p>Jede Zeile eine Figur, jede Spalte ein Stil.</p><div class="o"><b></b>${ST.map(x => `<small style="text-align:center">${x[0]}<br>${x[1]}</small>`).join("")}</div>`; document.body.append(b);
    for (const g of ORD.filter(g => !["abent", "familie", "liebe", "horror"].includes(g))) { const o = document.createElement("div"); o.className = "o"; o.innerHTML = `<b>${NA[g].replace(" · ", "<br>")}</b>`; b.append(o); for (const [, , , fn] of ST) { const d = document.createElement("div"); d.className = "t"; o.append(d); await put(d, fn, g, g); } }
  } else for (const [n, t, x, fn] of ST) {
    if (!want.includes(n)) continue; const b = document.createElement("div"); b.className = "blatt"; b.dataset.n = n; b.innerHTML = `<h2>Stil ${n} · ${t}</h2><p>${x}</p><div class="g"></div>`; document.body.append(b);
    for (const [f, s, m] of [...ORD.map(g => [g, g]), ...[...MIX, ...mix2].map(([a, c]) => [a, c, 1])]) { const k = document.createElement("div"); k.className = "k" + (m ? " x" : ""); k.innerHTML = `<div class="t"></div>${m ? NA[f].split(" · ").pop() + " + " + NA[s].split(" · ")[0] : NA[f]}`; b.lastChild.append(k); await put(k.firstChild, fn, f, s); }
  }
  window.FERTIG = 1;
})();
