// Konzentrations-Timer: Kreis zum Aufziehen, ruhige Ansicht, Pomodoro. Der Wecker in der Leseecke öffnet ihn. Lädt erst beim ersten Öffnen oder wenn noch ein Timer läuft.
// su_timer = Einstellungen und eigene Timer, su_tmlauf = der laufende Timer. Gerechnet wird mit der Uhrzeit des Endes, darum geht nichts nach und Neuladen schadet nicht
(() => {
  const FARB = ["#ef5350", "#f28c38", "#f3c02c", "#58b368", "#35b5a5", "#4a9ff0", "#8f7bea", "#e2679f"], PAUSE = "#4db6ac", MAX = 240, MIN = 6e4;
  const TON = { glocke: ["Glocke", [[0, 880, 1.3], [.02, 1760, .7], [.55, 1174.7, 1.5]], "sine", 2600], wecker: ["Wecker", [[0, 1500, .09], [.14, 1500, .09], [.28, 1500, .09], [.42, 1500, .09]], "square", 1300], sanft: ["Sanft", [[0, 392, 1.6], [.28, 523.3, 1.6], [.56, 659.3, 2]], "triangle", 3400] };
  const AL = { beides: "Ton und Vibration", ton: "Nur Ton", vib: "Nur Vibration", aus: "Stumm" };
  let O = null, T = null, L = null, uhr = 0, AC = null, sperre = null, klingelt = 0, ende = "", form = null, spick = 0, zieh = null;
  const esc = s => O.esc(s), $ = s => O.dlg.querySelector(s), zahl = (x, a, b, d) => Number.isFinite(+x) && x !== null && x !== "" ? Math.min(b, Math.max(a, Math.round(+x))) : d;
  function einst() {
    const x = O.lesen() || {}; T = { m: zahl(x.m, 1, MAX, 30), p: !!x.p, la: zahl(x.la, 1, 120, 25), pa: zahl(x.pa, 1, 60, 5), ru: zahl(x.ru, 1, 12, 4), f: zahl(x.f, 0, 7, 0), n: typeof x.n === "string" ? x.n.slice(0, 30) : "", zahl: !!x.zahl, kranz: !!x.kranz, ton: TON[x.ton] ? x.ton : "glocke", al: AL[x.al] ? x.al : "beides",
      eig: Array.isArray(x.eig) ? x.eig.filter(e => e && typeof e.n === "string" && +e.m > 0).slice(0, 20).map(e => ({ n: e.n.slice(0, 30), m: zahl(e.m, 1, MAX, 30), f: zahl(e.f, 0, 7, 0) })) : [{ n: "Lesen", m: 30, f: 5 }, { n: "Arbeiten", m: 45, f: 0 }, { n: "Kurze Pause", m: 5, f: 4 }] };
  }
  let fest = true;   // liegt der laufende Timer im Speicher? Dann gilt, was dort steht, auch wenn ein anderes Fenster ihn beendet hat
  const merk = () => O.schreiben(T), laufMerk = () => { fest = O.lauf(L) !== false; }, uhrzeit = t => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  const rest = () => !L ? T.p ? T.la * MIN : T.m * MIN : L.rest ?? Math.max(0, L.e - Date.now()), laeuft = () => !!L && L.rest == null;
  const klar = ms => { const s = Math.ceil(ms / 1000), h = s / 3600 | 0, z = x => String(x).padStart(2, "0"); return h ? `${h}:${z(s / 60 % 60 | 0)}:${z(s % 60)}` : `${z(s / 60 | 0)}:${z(s % 60)}`; }, worte = m => m >= 60 ? `${m / 60 | 0} Std.${m % 60 ? ` ${m % 60} Min.` : ""}` : m === 1 ? "1 Minute" : `${m} Minuten`;

  // ---------- Kreis: 60 Minuten sind eine Runde, jede weitere liegt dunkler darüber ----------
  const stueck = a => a >= .99999 ? "M0-100A100 100 0 1 1 0 100A100 100 0 1 1 0-100Z" : a <= 0 ? "" : `M0 0V-100A100 100 0 ${a > .5 ? 1 : 0} 1 ${(100 * Math.sin(2 * Math.PI * a)).toFixed(2)} ${(-100 * Math.cos(2 * Math.PI * a)).toFixed(2)}Z`;
  const runden = m => { const r = Math.max(0, Math.ceil(m / 60 - 1e-9) - 1); return [r, m / 60 - r]; }, dunkel = (f, r) => r ? `color-mix(in srgb,${f} ${Math.round(100 * .62 ** r)}%,#000)` : f;
  const KRANZ = (() => { let s = ""; for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, g = i % 5 === 0, p = r => `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`; s += `<path d="M${p(106)}L${p(g ? 118 : 112)}" stroke-width="${g ? 3.4 : 1.7}"/>`; if (g) s += `<text x="${(133 * Math.sin(a)).toFixed(1)}" y="${(5 - 133 * Math.cos(a)).toFixed(1)}">${i}</text>`; } return s; })();
  const farbe = () => L?.ph === "p" ? PAUSE : FARB[L ? L.f : T.f];
  function kreis() {
    if (!O.dlg.open || !$("#tmU")) return; const ms = rest(), [r, a] = runden(ms / MIN), f = farbe();
    $("#tmU").setAttribute("d", r ? stueck(1) : ""); $("#tmU").style.fill = dunkel(f, r - 1); $("#tmO").setAttribute("d", stueck(a)); $("#tmO").style.fill = dunkel(f, r);
    const t = klar(ms); if ($("#tmZ").textContent !== t) $("#tmZ").textContent = t; const D = $(".tmr"); D.setAttribute("aria-valuenow", Math.ceil(ms / MIN)); D.setAttribute("aria-valuetext", worte(Math.ceil(ms / MIN)));
  }
  // Wecker im Raum und die kleine Uhr am Rand, solange das Fenster zu ist
  function draussen() {
    const an = !!L && !klingelt, [r, a] = runden(rest() / MIN), f = farbe(), bg = `conic-gradient(${dunkel(f, r)} ${(a * 360).toFixed(1)}deg,${r ? dunkel(f, r - 1) : "#fff"} 0)`; O.raum(an ? bg : "");
    let b = document.getElementById("tmBl"); if (an && !O.dlg.open) { if (!b) { b = document.createElement("button"); b.id = "tmBl"; b.innerHTML = "<i></i>"; b.addEventListener("click", () => O.auf()); document.body.append(b); } b.firstChild.style.background = bg; b.setAttribute("aria-label", `Timer, noch ${worte(Math.ceil(rest() / MIN))}. Öffnen`); b.classList.toggle("pau", !laeuft()); } else b?.remove();
  }

  // ---------- Ablauf ----------
  function weiter(e) {   // nächster Abschnitt oder null, wenn alles geschafft ist
    if (!L.po) return null; if (L.ph === "a") return L.ru >= L.po.ru ? null : { ...L, ph: "p", e: e + L.po.pa * MIN }; return { ...L, ph: "a", ru: L.ru + 1, e: e + L.po.la * MIN };
  }
  function tick() {
    if (laeuft() && L.e <= Date.now()) {
      if (fest) { const s = O.lauf(); if (!s || s.t !== L.t || s.ph !== L.ph || s.ru !== L.ru || s.rest != null) { L = s && s.e > 0 && (s.rest > 0 || s.e > Date.now()) ? s : null; malen(); takt(); return; } }
      let e = L.e, n; while (L && L.e <= Date.now()) { e = L.e; n = weiter(e); if (!n) { fertig(e); return; } L = n; } laufMerk(); malen();   // war die App zu, geht es beim richtigen Abschnitt weiter
      if (Date.now() - e < 9e4) { const s = L.ph === "p" ? `Pause, ${worte(L.po.pa)}` : `Weiter geht es, Runde ${L.ru} von ${L.po.ru}`; signal(true); if (!O.dlg.open) O.sag(s); if (document.hidden) O.melden(s); }
    }
    kreis(); draussen();
  }
  function takt() { clearInterval(uhr); uhr = L ? setInterval(tick, O.dlg.open ? 250 : 1000) : 0; wach(); draussen(); }
  function start() {
    ton(); O.tipp(); form = null; if (L?.rest != null) { L.e = Date.now() + L.rest; delete L.rest; } else L = { t: Date.now(), f: T.f, n: T.p ? "" : T.n, ph: "a", ru: 1, e: Date.now() + (T.p ? T.la : T.m) * MIN, ...(T.p ? { po: { la: T.la, pa: T.pa, ru: T.ru } } : {}) }; laufMerk(); malen(); takt();
  }
  function pause() { O.tipp(); L.rest = Math.max(0, L.e - Date.now()); laufMerk(); malen(); takt(); }
  function stopp() { const alt = L; O.tipp(); L = null; laufMerk(); malen(); takt(); if (alt) O.undo("Timer beendet", () => { if (!L) { L = alt; laufMerk(); malen(); takt(); tick(); } }); }
  function fertig(e) {
    const n = L.n, po = L.po; L = null; laufMerk(); const frisch = Date.now() - e < 9e4; ende = `${po ? `${po.ru === 1 ? "Eine Runde" : `${po.ru} Runden`} geschafft` : n ? `„${n}“ ist fertig` : "Dein Timer ist fertig"}${frisch ? "" : `, seit ${uhrzeit(e)} Uhr`}`;
    clearInterval(uhr); uhr = 0; klingelt = 1; if (document.hidden) O.melden(ende); O.zeig(); malen(); draussen(); if (frisch) { signal(); const [, , , l] = TON[T.ton], bis = Date.now() + 45e3; klingelt = setInterval(() => { if (Date.now() > bis) clearInterval(klingelt); else signal(); }, l); }
    wach();
  }
  function ruhe() { clearInterval(klingelt); klingelt = 0; ende = ""; navigator.vibrate?.(0); try { AC?.suspend(); } catch { } }

  // ---------- Ton, Vibration, Bildschirm ----------
  function ton() { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== "running") AC.resume(); } catch { } return AC; }
  function klang(k) { const A = ton(); if (!A) return; const [, N, art] = TON[k], t0 = A.currentTime + .05; for (const [d, h, l] of N) { const o = A.createOscillator(), g = A.createGain(); o.type = art; o.frequency.value = h; g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(art === "square" ? .16 : .32, t0 + d + .012); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + l); o.connect(g).connect(A.destination); o.start(t0 + d); o.stop(t0 + d + l + .05); } }
  function signal(kurz) { if (T.al === "beides" || T.al === "ton") klang(T.ton); if (T.al === "beides" || T.al === "vib") { try { navigator.vibrate?.(kurz ? [250, 120, 250] : [450, 200, 450]); } catch { } } }
  async function wach() {
    const soll = laeuft() && O.dlg.open && !document.hidden; if (!soll) { sperre?.release?.().catch(() => { }); sperre = null; return; }
    if (sperre && !sperre.released) return; try { const s = await navigator.wakeLock?.request("screen"); if (laeuft() && O.dlg.open) sperre = s; else s?.release(); } catch { }
  }

  // ---------- Ansicht ----------
  const stufe = (k, n, t) => `<div class="tmst"><span>${n}</span><button data-tms="${k}:-1" aria-label="${n}: weniger">−</button><b>${T[k]}${t}</b><button data-tms="${k}:1" aria-label="${n}: mehr">+</button></div>`;
  const wahl = (k, o) => `<div class="tmw">${Object.entries(o).map(([w, n]) => `<button data-tmk="${k}:${w}" class="${T[k] === w ? "on" : ""}" aria-pressed="${T[k] === w}">${Array.isArray(n) ? n[0] : n}</button>`).join("")}</div>`, schalter = (k, n) => `<label class="tmsch"><input type="checkbox" data-tmc="${k}"${T[k] ? " checked" : ""}> ${n}</label>`;
  function malen() {
    if (!O.dlg.open) return; const offen = $("details")?.open, y = O.body.scrollTop, an = !!L, D = O.dlg; D.classList.toggle("an", an); D.classList.toggle("lauf", laeuft()); D.classList.toggle("spick", Date.now() < spick); D.classList.toggle("zahl", T.zahl); D.classList.toggle("kranz", T.kranz); D.classList.toggle("aus", !!klingelt);
    if (klingelt) { O.body.innerHTML = `<div class="tmend"><img src="${O.wecker}" alt=""><h2>Zeit ist um!</h2><p>${esc(ende)}</p><button class="tmgr" data-tmfertig>Fertig</button><button class="tmkl" data-tmplus>Noch 5 Minuten</button></div>`; return; }
    const po = L?.po || (T.p && !an ? T : null);
    O.body.innerHTML = `${O.zu}<h2>${an ? esc(L.po ? L.ph === "p" ? "Pause" : "Konzentration" : L.n || "Timer") : "Timer"}</h2>${an ? "" : `<div class="tmw tmart"><button data-tmp="" class="${T.p ? "" : "on"}" aria-pressed="${!T.p}">Einfach</button><button data-tmp="1" class="${T.p ? "on" : ""}" aria-pressed="${T.p}">Pomodoro</button></div>`}
      <div class="tmr" role="slider" tabindex="0" aria-label="Dauer in Minuten" aria-valuemin="1" aria-valuemax="${MAX}"><svg viewBox="-148 -148 296 296" aria-hidden="true"><circle r="100"/><path id="tmU"/><path id="tmO"/><g>${KRANZ}</g></svg><b id="tmZ"></b></div>
      ${L?.po || T.p && !an ? `<div class="tmpu" aria-label="${an ? `Runde ${L.ru} von ${po.ru}` : `${po.ru} Runden`}">${Array.from({ length: po.ru }, (_, i) => `<i class="${an && (i + 1 < L.ru || i + 1 === L.ru && L.ph === "p") ? "da" : an && i + 1 === L.ru ? "jetzt" : ""}"></i>`).join("")}</div>` : ""}
      <p class="tmi">${an ? laeuft() ? `seit ${uhrzeit(L.t)} Uhr, ${L.po ? "Abschnitt " : ""}fertig um ${uhrzeit(L.e)}` : "Angehalten" : T.p ? `${T.ru} × ${T.la} Minuten, dazwischen ${T.pa} Pause` : `<b>${worte(T.m)}</b>${T.n ? ` · ${esc(T.n)}` : ""}`}</p>
      <div class="tmkn"><button class="tmgr" data-tmlos aria-label="${laeuft() ? "Anhalten" : an ? "Weiter" : "Starten"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${laeuft() ? "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" : "M8 5l11 7-11 7z"}"/></svg></button>${an ? `<button class="tmkl" data-tmaus>Beenden</button>` : ""}</div>
      ${an ? "" : `${T.p ? `<div class="tmbox">${stufe("la", "Lernen", " Min.")}${stufe("pa", "Pause", " Min.")}${stufe("ru", "Runden", "")}</div>` : `<div class="tmeig">${T.eig.map((e, i) => `<button data-tme="${i}" class="${e.n === T.n && e.m === T.m ? "on" : ""}" style="--c:${FARB[e.f]}"><i></i>${esc(e.n)}<small>${e.m}</small></button>`).join("")}<button data-tmneu aria-label="Eigenen Timer merken">+ Eigener</button></div>`}
      ${form ? `<div class="tmbox"><input type="text" id="tmN" maxlength="30" placeholder="Name, z. B. Lesen" aria-label="Name" value="${esc(form.n)}"><p class="tmh">Dauer: ${worte(T.m)}, am Kreis einstellbar</p><div class="tmkn2">${form.i != null ? `<button class="tmkl" data-tmweg>Entfernen</button>` : ""}<button class="tmkl" data-tmzu>Abbrechen</button><button class="tmkl on" data-tmok>Merken</button></div></div>` : ""}
      <div class="tmfa" role="group" aria-label="Farbe">${FARB.map((f, i) => `<button data-tmf="${i}" class="${T.f === i ? "on" : ""}" aria-pressed="${T.f === i}" aria-label="Farbe ${i + 1}" style="--c:${f}"></button>`).join("")}</div>
      <details${offen ? " open" : ""}><summary>Anzeige und Alarm ▾</summary>${schalter("zahl", "Uhrzeit im Kreis")}${schalter("kranz", "Zahlenkranz, während er läuft")}<p class="tmh">Ohne beides siehst du nur den Kreis. Antippen zeigt kurz die Zeit.</p><h3>Am Ende</h3>${wahl("al", AL)}<h3>Klang</h3>${wahl("ton", TON)}<p class="tmh">Der Bildschirm bleibt an, solange der Timer hier offen läuft. Ist er aus, kann das Handy den Alarm verspäten.</p>${O.meldenFrei() === "default" ? `<button class="tmkl" data-tmmel>Mitteilung erlauben, falls die App im Hintergrund ist</button>` : ""}</details>`}`;
    O.body.scrollTop = y; kreis();
  }
  // Aufziehen: Der Finger dreht über die 60 hinaus weiter, gewählt wird immer die nächstgelegene Minute
  function winkel(e) { const r = $(".tmr").getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2; return { m: (Math.atan2(x, -y) / (2 * Math.PI) * 60 + 60) % 60, r: Math.hypot(x, y) / (r.width / 2) }; }
  const naechst = (m, a) => m + 60 * Math.round((a - m) / 60);
  function setz(m) { const n = Math.min(MAX, Math.max(1, Math.round(m))); if (T.p) { T.la = Math.min(120, n); } else { if (n !== T.m && !form) T.n = ""; T.m = n; } const i = $(".tmi"); if (i) i.innerHTML = T.p ? `${T.ru} × ${T.la} Minuten, dazwischen ${T.pa} Pause` : `<b>${worte(T.m)}</b>`; kreis(); }
  function runter(e) {
    if (!e.target.closest(".tmr") || klingelt) return; if (L) { spick = Date.now() + 3500; O.dlg.classList.add("spick"); setTimeout(() => { if (Date.now() >= spick - 50) O.dlg.classList.remove("spick"); }, 3500); return; }
    const w = winkel(e); if (w.r > .98) return; e.preventDefault(); const a = T.p ? T.la : T.m, k = naechst(w.m, a); let v = Math.abs(k - a) <= 5 ? k : w.m + 60 * runden(a)[0]; if (v < .5) v = 60; zieh = { v, id: e.pointerId }; try { $(".tmr").setPointerCapture(e.pointerId); } catch { } O.dlg.classList.add("zieht"); setz(v);
  }
  function zug(e) { if (!zieh || e.pointerId !== zieh.id) return; const w = winkel(e); if (w.r < .08) return; zieh.v = naechst(w.m, zieh.v); setz(zieh.v); }   // läuft auch über die Enden hinaus mit, sonst spränge es dort auf eine andere Runde
  function hoch() { if (!zieh) return; zieh = null; O.dlg.classList.remove("zieht"); merk(); merkForm(); malen(); }
  const merkForm = () => { if (form && $("#tmN")) form.n = $("#tmN").value; };
  function klick(e) {
    const q = s => e.target.closest(`[data-tm${s}]`), v = s => q(s).getAttribute("data-tm" + s);
    if (q("los")) laeuft() ? pause() : start(); else if (q("aus")) stopp(); else if (q("fertig")) { O.tipp(); ruhe(); malen(); takt(); } else if (q("plus")) { ruhe(); ton(); O.tipp(); L = { t: Date.now(), f: T.f, n: "", ph: "a", ru: 1, e: Date.now() + 5 * MIN }; laufMerk(); malen(); takt(); }
    else if (q("mel")) O.meldenBitte().then(malen); else if (L || klingelt) return;
    else if (q("p")) { O.tipp(); T.p = !!v("p"); form = null; merk(); malen(); } else if (q("s")) { O.tipp(); const [k, d] = v("s").split(":"), s = k === "ru" ? 1 : T[k] + +d < 5 || T[k] < 5 ? 1 : 5; T[k] = zahl(k === "ru" || s === 1 ? T[k] + +d : d > 0 ? Math.floor(T[k] / 5) * 5 + 5 : Math.ceil(T[k] / 5) * 5 - 5, 1, { la: 120, pa: 60, ru: 12 }[k], 1); merk(); malen(); }
    else if (q("k")) { const [k, w] = v("k").split(":"); T[k] = w; merk(); malen(); if (w === "aus") O.tipp(); else if (k === "ton") klang(w); else signal(true); }
    else if (q("e")) { O.tipp(); const i = +v("e"), x = T.eig[i]; if (x.n === T.n && x.m === T.m && !form) form = { i, n: x.n }; else { T.m = x.m; T.n = x.n; T.f = x.f; form = null; merk(); } malen(); } else if (q("neu")) { O.tipp(); form = { n: "" }; malen(); $("#tmN").focus({ preventScroll: true }); } else if (q("zu")) { form = null; malen(); }
    else if (q("ok")) { merkForm(); const n = form.n.trim(); if (!n) { O.nein("Gib dem Timer einen Namen"); return; } if (form.i == null && T.eig.length >= 20) { O.nein("Mehr als 20 eigene Timer passen nicht"); return; } O.tipp(); T.eig[form.i ?? T.eig.length] = { n, m: T.m, f: T.f }; T.n = n; form = null; merk(); malen(); }
    else if (q("weg")) { O.tipp(); const alt = [...T.eig], [x] = T.eig.splice(form.i, 1); T.n = ""; form = null; merk(); malen(); O.undo(`„${x.n}“ entfernt`, () => { T.eig = alt; merk(); malen(); }); }
    else if (q("f")) { O.tipp(); merkForm(); T.f = +v("f"); merk(); malen(); }
  }
  function taste(e) { if (L || !e.target.closest?.(".tmr")) return; const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d) return; e.preventDefault(); setz((T.p ? T.la : T.m) + d); merk(); }
  const css = `#tmDlg{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;background:#0f1015;color:#eef0f5}#tmDlg .dlg{display:flex;flex-direction:column;align-items:center;min-height:100%;max-height:100dvh;box-sizing:border-box;gap:12px;padding:16px 18px calc(24px + env(safe-area-inset-bottom))}
#tmB>*{flex:none}#tmB .dtop{align-self:stretch}#tmB h2{margin:0;padding-left:0;font-size:20px;text-align:center}#tmB h3{margin:14px 0 6px;font-size:14px}#tmB button{box-shadow:none}
.tmr{position:relative;width:min(100%,360px,46dvh);aspect-ratio:1;touch-action:none;cursor:pointer;outline-offset:4px;border-radius:50%;user-select:none;-webkit-user-select:none}.tmr svg{width:100%;height:100%;display:block;pointer-events:none}.tmr circle{fill:#ffffff0f}.tmr g{stroke:#c9ccd6;transition:opacity .4s}.tmr text{stroke:none;fill:#c9ccd6;font-size:14px;text-anchor:middle}.tmr b{position:absolute;left:50%;top:50%;translate:-50% -50%;padding:5px 14px;border-radius:12px;background:#f1f1f4e8;color:#17181d;font-size:31px;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .4s;pointer-events:none}
#tmDlg.zahl .tmr b,#tmDlg.spick .tmr b,#tmDlg.zieht .tmr b{opacity:1}#tmDlg.an:not(.kranz) .tmr g{opacity:0}#tmDlg.an .tmr{width:min(100%,400px,62dvh)}#tmDlg.an:not(.kranz) .tmr svg{scale:1.32}#tmDlg.an #tmB{justify-content:center;overflow:hidden}#tmDlg.an #tmB .dtop{position:absolute;left:16px;top:16px}
#tmDlg.lauf:not(.spick) #tmB>:not(.tmr){opacity:.28;transition:opacity .8s}#tmDlg.lauf:not(.spick):not(.zahl):not(.kranz) :is(.tmi,h2){opacity:0!important}
.tmi{margin:0;min-height:22px;color:#aab0bf;font-size:14px;text-align:center}.tmi b{color:#eef0f5;font-size:18px}.tmpu{display:flex;gap:9px}.tmpu i{width:11px;height:11px;border-radius:50%;border:2px solid #aab0bf;box-sizing:border-box}.tmpu .da{background:#aab0bf}.tmpu .jetzt{background:#fff;border-color:#fff;scale:1.25}
.tmkn{display:grid;justify-items:center;gap:10px}#tmB .tmgr{min-width:66px;height:66px;padding:0 20px;border:0;border-radius:33px;background:#eef0f5;color:#14151b;font-size:18px;font-weight:700;display:grid;place-items:center}.tmgr svg{width:32px;height:32px;fill:currentColor;pointer-events:none}#tmB .tmkl{min-height:42px;padding:8px 16px;border:1px solid #ffffff2e;border-radius:21px;background:#ffffff12;color:#eef0f5;font-size:14px}#tmB .tmkl.on{background:#eef0f5;color:#14151b}
.tmw{display:flex;flex-wrap:wrap;gap:7px}#tmB .tmw button{min-height:40px;padding:7px 14px;border:1px solid #ffffff2e;border-radius:20px;background:none;color:#eef0f5;font-size:14px}#tmB .tmw button.on{background:#eef0f5;color:#14151b;border-color:#eef0f5}
.tmeig{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:420px}#tmB .tmeig button{display:inline-flex;align-items:center;gap:7px;min-height:42px;padding:7px 13px;border:1px solid #ffffff2e;border-radius:21px;background:#ffffff0d;color:#eef0f5;font-size:14px}.tmeig i{width:12px;height:12px;border-radius:50%;background:var(--c);pointer-events:none}.tmeig small{color:#aab0bf;pointer-events:none}#tmB .tmeig button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 26%,transparent)}
.tmbox{width:min(100%,380px);box-sizing:border-box;padding:12px 14px;border-radius:16px;background:#ffffff0d}.tmbox input{width:100%;box-sizing:border-box}.tmst{display:grid;grid-template-columns:1fr 44px 82px 44px;align-items:center;min-height:50px;text-align:center}.tmst span{text-align:left}#tmB .tmst button{height:42px;min-height:0;padding:0;border:0;border-radius:50%;background:#ffffff1a;color:#eef0f5;font-size:21px}.tmkn2{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}.tmh{margin:8px 0;color:#aab0bf;font-size:13px}
.tmfa{display:grid;grid-template-columns:repeat(8,32px);gap:10px}#tmB .tmfa button{width:32px;height:32px;min-height:0;min-width:0;padding:0;border:3px solid #0f1015;border-radius:50%;background:var(--c);outline:2px solid transparent;position:relative}.tmfa button::after{content:"";position:absolute;inset:-8px -6px}#tmB .tmfa .on{outline-color:#eef0f5}
#tmB details{width:min(100%,380px)}#tmB summary{min-height:44px;display:flex;align-items:center;justify-content:center;color:#aab0bf;cursor:pointer}.tmsch{display:flex;align-items:center;gap:10px;min-height:44px}.tmsch input{width:20px;height:20px}
.tmend{margin:auto;display:grid;justify-items:center;gap:14px;text-align:center}.tmend img{width:170px;transform-origin:50% 90%;animation:tmkl .5s ease-in-out infinite}.tmend h2{font-size:28px!important}.tmend p{margin:0 0 12px;color:#aab0bf}@keyframes tmkl{0%,100%{rotate:-6deg}50%{rotate:6deg}}@media(prefers-reduced-motion:reduce){.tmend img{animation:none}}
@media(orientation:landscape) and (max-height:500px){#tmDlg:not(.an,.aus) .dlg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);align-content:start;justify-items:center;column-gap:26px}#tmDlg:not(.an,.aus) #tmB>*{grid-column:2}#tmDlg:not(.an,.aus) #tmB .dtop{position:absolute;left:16px;top:16px}#tmDlg:not(.an,.aus) #tmB .tmr{grid-column:1;grid-row:1/span 14;width:min(100%,calc(100dvh - 40px));align-self:start;position:sticky;top:0}}
#tmBl{position:fixed;left:12px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:5;width:54px;height:54px;min-height:0;padding:6px;border:0;border-radius:50%;background:#14151be8;box-shadow:0 3px 12px #0009;animation:tmda .7s ease-out}@keyframes tmda{0%{scale:.2}55%{scale:1.45}100%{scale:1}}@media (prefers-reduced-motion:reduce){#tmBl{animation:none}}#tmBl i{display:block;width:100%;height:100%;border-radius:50%;pointer-events:none}#tmBl.pau{opacity:.6}`;
  let an = false;
  window.TIMER = {
    start(o) {   // nach dem Laden der App: läuft noch einer?
      O = o; einst(); if (!an) { an = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); const D = O.dlg; D.addEventListener("click", klick); D.addEventListener("pointerdown", runter); D.addEventListener("pointermove", zug); D.addEventListener("pointerup", hoch); D.addEventListener("pointercancel", hoch); D.addEventListener("keydown", taste);
        D.addEventListener("change", e => { const k = e.target.dataset?.tmc; if (k) { T[k] = e.target.checked; merk(); malen(); } }); D.addEventListener("close", () => { if (klingelt) ruhe(); form = null; takt(); }); document.addEventListener("visibilitychange", () => { if (!document.hidden && L) tick(); wach(); });
        const l = O.lauf(); if (l && (l.rest > 0 || l.e > Date.now() - 12 * 36e5) && (l.ph === "a" || l.ph === "p")) L = { ...l, f: zahl(l.f, 0, 7, 0), n: String(l.n || "").slice(0, 30) }; else if (l) O.lauf(null); }
      takt(); if (L) tick();
    },
    auf() { spick = 0; malen(); O.body.scrollTop = 0; takt(); }, raum() { if (O) draussen(); },
    _: { runden, stueck, klar, get L() { return L; }, set L(x) { L = x; }, get T() { return T; }, tick, setz, ruhe, laut: () => klingelt } };
})();
