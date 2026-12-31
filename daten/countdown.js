// Wandkalender im Raum: Countdowns bis zu einem Tag oder seit einem Tag. Lädt erst beim ersten Öffnen.
// Gerechnet wird in index.html (wkZiel, wkTage), hier liegen nur Fenster und Eingabe. su_countdown = { l: [{ i, n Name, d Datum, u Uhrzeit, s Symbol, f Farbe, j jährlich, w immer an der Wand, k Titel, q Anlass }] }
(() => {
  const FARB = ["#ffc9d4", "#ffd9b0", "#fff0a8", "#cdeeb6", "#b5ecdd", "#b9e2fb", "#c5cdfb", "#dcc8f8", "#f6c6ec", "#dfe3ec"];
  const SYM = "Kalender,Konfetti,Torte,Geschenk,Ringe,Herz,Weihnachtsbaum,Kürbis,Osterei,Sektgläser,Flugzeug,Auto,Zug,Schiff,Strand,Zelt,Erde,Hotel,Spiele,Filmklappe,Musik,Gitarre,Bücher,Farbpalette,Fußball,Pokal,Laufschuh,Hantel,Lotus,Burger,Pizza,Kaffee,Bier,Kuchen,Haus,Aktentasche,Doktorhut,Geldsack,Wecker,Sanduhr,Rakete,Stern,Feuer,Regenbogen,Hund,Katze,Tablette,Stethoskop,Flagge USA,Flagge Deutschland".split(",");
  const VOR = [["Geburtstag", 2, 0, "", 1], ["Urlaub", 14, 5], ["Konzert", 20, 7], ["Kinoabend", 19, 9], ["Weihnachten", 6, 3, "12-24", 1], ["Silvester", 9, 2, "12-31", 1], ["Halloween", 7, 1, "10-31", 1], ["Prüfung", 36, 6], ["Jahrestag", 5, 0, "", 1], ["Neujahr", 1, 5, "01-01", 1, "00:00"]], HOCH = [["Zusammen", 5, 0], ["Neues Zuhause", 34, 4], ["Neuer Job", 35, 5], ["Haustier", 45, 1], ["Letzter Urlaub", 14, 2], ["Sport", 27, 3]];   // HOCH: Vorlagen zum Hochzählen
  let O = null, E = null, auto = null, lade = 0;
  const esc = s => O.esc(s), tag = (d, j = true) => { const [y, m, t] = d.split("-").map(Number); return new Date(y, m - 1, t).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long", ...(j ? { year: "numeric" } : {}) }); };
  const bild = s => `<i class="wks" style="background-position:${s % 10 * 100 / 9}% ${(s / 10 | 0) * 25}%"></i>`, mz = (n, a, b) => `${n.toLocaleString("de-DE")} ${n === 1 ? a : b}`;
  // Jahre, Monate, Tage nach dem Kalender, nicht mit 30 Tagen je Monat
  function teile(a, b) {
    if (a > b) [a, b] = [b, a]; const A = a.split("-").map(Number), B = b.split("-").map(Number); let m = (B[0] - A[0]) * 12 + B[1] - A[1]; const ab = k => { const y = A[0] + ((A[1] - 1 + k) / 12 | 0), mo = (A[1] - 1 + k) % 12; return Date.UTC(y, mo, Math.min(A[2], new Date(Date.UTC(y, mo + 1, 0)).getUTCDate())); }, z = Date.UTC(B[0], B[1] - 1, B[2]);
    if (ab(m) > z) m--; return { j: m / 12 | 0, m: m % 12, t: Math.round((z - ab(m)) / 864e5) };
  }
  const lang = (a, b, seit) => { const x = teile(a, b); return x.j || x.m ? [x.j && mz(x.j, "Jahr", seit ? "Jahren" : "Jahre"), x.m && mz(x.m, "Monat", seit ? "Monaten" : "Monate"), x.t && mz(x.t, "Tag", seit ? "Tagen" : "Tage")].filter(Boolean).join(", ") : ""; };

  // Mit Uhrzeit und unter 24 Stunden: Minuten bis dahin, sonst 0
  const rest = (e, t) => { if (t < 0 || t > 1 || !e.u) return 0; const [h, m] = e.u.split(":").map(Number), j = new Date(); const r = t * 1440 + h * 60 + m - j.getHours() * 60 - j.getMinutes(); return r > 0 && r < 1440 ? r : 0; };
  const zaehl = (e, t) => { const r = rest(e, t), s = r / 60 | 0; return r ? `noch<u>${s || r}</u>${s ? `Std.${r % 60 ? ` ${r % 60} Min.` : ""}` : "Min."}` : t === 0 ? "Heute" : `${t < 0 ? "seit" : ""}<u>${Math.abs(t).toLocaleString("de-DE")}</u>${Math.abs(t) === 1 ? "Tag" : t < 0 ? "Tagen" : "Tage"}`; };
  function ticken() { if (!O?.dlg.open || E) return; const l = O.lesen(); O.body.querySelectorAll(".wkk").forEach(b => { const e = l.find(x => x.i === b.dataset.wke), n = e && zaehl(e, O.tage(e)); if (n && b.lastElementChild.innerHTML !== n) b.lastElementChild.innerHTML = n; }); }

  function karte(e) {
    const t = O.tage(e), z = O.ziel(e), h = O.heute(), jahre = e.j && [2, 4, 5].includes(e.s) ? +z.slice(0, 4) - +e.d.slice(0, 4) : 0, l = lang(h, z, t < 0);
    return `<button class="wkk${t === 0 ? " heute" : ""}" data-wke="${esc(e.i)}" style="--f:${FARB[e.f]}" aria-label="${esc(e.n)}: ${t === 0 ? `heute${e.u ? ` um ${e.u} Uhr` : ""}` : t > 0 ? `noch ${mz(t, "Tag", "Tage")}` : `seit ${mz(-t, "Tag", "Tagen")}`}, bearbeiten">${bild(e.s)}<span><b>${esc(e.n)}</b><small>${tag(z)}${jahre > 0 ? ` · ${mz(jahre, "Jahr", "Jahre")}` : ""}</small>${e.u ? `<small>${e.u} Uhr</small>` : ""}${l && t ? `<small>${t < 0 ? "seit " : ""}${l}</small>` : ""}${e.w ? `<small class="wkw">Hängt fest am Kalender</small>` : ""}</span><em>${zaehl(e, t)}</em></button>`;
  }
  const wo = x => x.q === "kino" ? "Kinostart" : x.q === "digi" ? "Digital" : x.q === "eigen" ? "Dein Termin" : "Neue Staffel";
  function liste() {
    const l = O.lesen(), T = l.map(e => [O.tage(e), e]), vor = T.filter(x => x[0] >= 0).sort(O.rang), seit = T.filter(x => x[0] < 0).sort((a, b) => b[0] - a[0]), frei = (auto || []).filter(x => !l.some(e => e.k === x.k && e.q === x.q)).slice(0, 12), art = O.art();
    return `${O.zu}<h2>Countdowns</h2>${T.length ? "" : `<div class="wkleer">${bild(0)}<b>Worauf freust du dich?</b><span>Der Kalender an der Wand zeigt dann, wie viele Tage es noch sind.</span></div>`}
      <div class="wkneu"><button class="on" data-wkn>+ Countdown</button><button data-wkn="hoch">+ Count-up</button></div>${vor.map(x => karte(x[1])).join("")}${seit.length ? `<h3>Zählt hoch</h3>${seit.map(x => karte(x[1])).join("")}` : ""}
      <h3>Aus deiner Merkliste</h3>${frei.length ? `<p class="note">Antippen hängt den Termin an den Kalender. Verschiebt er sich, zieht der Countdown mit.</p>${frei.map((x, i) => `<button class="wkm" data-wkm="${i}">${x.poster ? `<img src="${esc(O.plakat(x.poster))}" alt="" loading="lazy">` : bild(19)}<span><b>${esc(x.title)}</b><small>${wo(x)} · ${tag(x.date)}</small></span><em>+</em></button>`).join("")}` : `<p class="note">${auto ? "Gerade steht kein neuer Kinostart und keine neue Staffel an." : lade ? "Termine werden gesucht …" : "Die Termine ließen sich nicht laden."}</p>`}
      <h3>Am Kalender im Raum</h3><div class="segs">${[["zahl", "Gesicht mit Zahl"], ["symbol", "Symbol des Termins"]].map(([k, t]) => `<button class="small${art === k ? " on" : ""}" data-wka="${k}" aria-pressed="${art === k}">${t}</button>`).join("")}</div>`;
  }
  function form() {
    const neu = !E.i, H = E.hoch; return `<div class="wkf" style="--f:${FARB[E.f]}"><h2>${neu ? H ? "Neuer Count-up" : "Neuer Countdown" : "Bearbeiten"}</h2><div class="segs wkr">${[["", "Zählt runter"], ["hoch", "Zählt hoch"]].map(([k, t]) => `<button class="small${!!k === !!H ? " on" : ""}" data-wkr="${k}" aria-pressed="${!!k === !!H}">${t}</button>`).join("")}</div>${neu ? `<div class="wkv">${(H ? HOCH : VOR).map((v, i) => `<button class="small" data-wkv="${i}">${bild(v[1])}${v[0]}</button>`).join("")}</div>` : ""}
      <div class="wkz">${bild(E.s)}<input type="text" id="wkN" maxlength="60" placeholder="Name" aria-label="Name" value="${esc(E.n)}"></div>
      <label class="wkd">${H ? "Seit wann?" : "Datum"} <input type="date" id="wkD" min="1900-01-01" max="${H ? O.heute() : "2199-12-31"}" value="${E.d}"></label><label class="wkd">Uhrzeit, wenn du magst <input type="time" id="wkU" value="${E.u || ""}"></label><label class="tog"${H ? " hidden" : ""}><input type="checkbox" id="wkJ"${E.j && !H ? " checked" : ""}> Jedes Jahr wiederholen</label><label class="tog"><input type="checkbox" id="wkW"${E.w ? " checked" : ""}> Immer am Kalender zeigen</label><p class="note wkh">${H ? "Zeigt, wie viele Tage es schon sind." : "Mit Uhrzeit zählt der letzte Tag in Stunden und Minuten."}</p>
      <div class="wkfa" role="group" aria-label="Farbe">${FARB.map((f, i) => `<button data-wkf="${i}" class="${i === E.f ? "on" : ""}" aria-pressed="${i === E.f}" style="--c:${f}" aria-label="Farbe ${i + 1}"></button>`).join("")}</div>
      <div class="wkg" role="group" aria-label="Symbol">${SYM.map((n, i) => `<button data-wks="${i}" class="${i === E.s ? "on" : ""}" aria-pressed="${i === E.s}" aria-label="${n}">${bild(i)}</button>`).join("")}</div>
      <div class="wku"><button data-wkx>Abbrechen</button><button class="on" data-wko>Speichern</button></div>${neu ? "" : `<div class="btnrow">${E.k ? `<button class="small" data-wkt>Titel öffnen</button>` : ""}<button class="small" data-wkl>Entfernen</button></div>`}</div>`;
  }
  const malen = oben => { if (!O.dlg.open) return; const y = O.body.scrollTop; O.body.innerHTML = E ? form() : liste(); O.body.scrollTop = oben ? 0 : y; };
  const merk = () => { if (!E || !O.body.querySelector("#wkN")) return; E.n = O.body.querySelector("#wkN").value; E.d = O.body.querySelector("#wkD").value; E.u = O.body.querySelector("#wkU").value || undefined; E.j = O.body.querySelector("#wkJ").checked; E.w = O.body.querySelector("#wkW").checked; };
  const sichern = l => { if (!O.schreiben(l)) O.nein("Der Speicher ist voll, das wurde nicht gesichert"); };
  function speichern() {
    merk(); E.n = E.n.trim(); if (!E.n) { O.nein("Gib dem Countdown einen Namen"); O.body.querySelector("#wkN").focus(); return; } if (!O.ok(E)) { O.nein("Wähle ein Datum"); return; } if (E.hoch && E.d > O.heute()) { O.nein("Zum Hochzählen braucht es einen Tag, der schon war"); return; } if (E.hoch) E.j = false; delete E.hoch;
    const l = O.lesen(), i = l.findIndex(e => e.i === E.i); if (E.w) l.forEach(e => delete e.w); else delete E.w; /* höchstens einer hängt fest */ if (i >= 0) { if (l[i].d !== E.d) delete E.q; l[i] = E; } else l.push({ ...E, i: "c" + Date.now().toString(36) }); sichern(l); E = null; malen(true);
  }
  // Kinostart oder Staffel verschoben? Nur übernommene Termine ziehen mit
  function nachziehen() {
    const l = O.lesen(), h = O.heute(); let n = 0; for (const e of l) { if (!e.k || !e.q || e.q === "eigen" || e.d < h) continue; const x = auto.filter(a => a.k === e.k && a.q === e.q); if (x.length && x[0].date !== e.d) { e.d = x[0].date; n++; O.sag(`${e.n} ist verschoben auf ${tag(e.d)}`); } } if (n) sichern(l);
  }
  async function holen() { if (lade) return; lade = 1; try { auto = await O.termine(); nachziehen(); } catch { } lade = 0; if (!E) malen(); }
  function klick(ev) {
    const q = s => ev.target.closest(`[data-wk${s}]`), v = s => q(s)?.getAttribute("data-wk" + s);
    if (q("n")) { O.tipp(); E = { n: "", d: "", s: 0, f: Math.random() * FARB.length | 0, j: false, hoch: !!v("n") }; malen(true); } else if (q("e")) { const e = O.lesen().find(x => x.i === v("e")); if (e) { O.tipp(); E = { ...e, hoch: !e.j && O.tage(e) < 0 }; malen(true); } }
    else if (q("r")) { O.tipp(); merk(); E.hoch = !!v("r"); malen(); } else if (q("x")) { E = null; malen(true); } else if (q("o")) { O.tipp(); speichern(); } else if (q("a")) { O.tipp(); O.art(v("a")); malen(); }
    else if (q("v")) { O.tipp(); merk(); const [n, s, f, d, j, u] = (E.hoch ? HOCH : VOR)[v("v")]; Object.assign(E, { n, s, f, j: !!j }); if (u) E.u = u; if (d) { const h = O.heute(); E.d = `${+h.slice(0, 4) + (h.slice(5) > d ? 1 : 0)}-${d}`; } malen(); }
    else if (q("f")) { O.tipp(); merk(); E.f = +v("f"); malen(); } else if (q("s")) { O.tipp(); merk(); E.s = +v("s"); malen(); }
    else if (q("t")) { const [t, id] = E.k.split(":"); O.titel(t, Number(id)); }
    else if (q("l")) { O.tipp(); const l = O.lesen(), n = E.n; sichern(l.filter(e => e.i !== E.i)); E = null; malen(true); O.undo(`„${n}“ entfernt`, () => { sichern(l); malen(); }); }
    else if (q("m")) { const l = O.lesen(), x = (auto || []).filter(a => !l.some(e => e.k === a.k && e.q === a.q))[v("m")]; if (!x) return; O.tipp(); sichern([...l, O.neu(x)]); malen(); O.sag(`„${x.title}“ hängt am Kalender`); }
  }
  const css = `.wks{display:block;flex:none;aspect-ratio:1;background:var(--symb) 0 0/1000% 500% no-repeat;pointer-events:none}
#wkB h3{margin:20px 0 8px;font-size:15px}#wkB .note{margin:0 0 8px}.wkneu{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 10px}.wkneu button{min-height:46px}#wkB .wkr{margin:0 0 12px}#wkB [hidden]{display:none}
#wkB .wkk{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;margin:0 0 9px;padding:11px 14px;border:0;border-radius:18px;background:linear-gradient(120deg,color-mix(in srgb,var(--f) 82%,#fff),var(--f));color:#33222c;text-align:left}
.wkk span{display:grid;gap:1px;min-width:0}.wkk b{font-size:16px;line-height:1.2;overflow-wrap:anywhere}.wkk small{font-size:12.5px;color:#33222cd0}.wkk em{display:grid;justify-items:center;font:600 12px/1.2 inherit;font-style:normal;text-align:center}.wkk u{font-size:29px;font-weight:800;line-height:1.05;text-decoration:none}
#wkB .wkw{font-weight:700;color:#33222c}.wkk.heute{outline:3px solid #fff;outline-offset:-6px}.wkk.heute em:not(:has(u)){font-size:18px;font-weight:800}
#wkB .wkm{display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:11px;align-items:center;width:100%;margin:0;padding:7px 4px;border:0;border-top:1px solid var(--line);border-radius:0;background:none;box-shadow:none;color:var(--text);text-align:left}.wkm img{width:38px;aspect-ratio:2/3;object-fit:cover;border-radius:6px}.wkm span{display:grid;min-width:0}.wkm b{font-size:14.5px;overflow-wrap:anywhere}.wkm small{color:var(--muted);font-size:12.5px}.wkm em{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--accent);color:#06121c;font:700 21px/1 inherit;font-style:normal}
.wkleer{display:grid;justify-items:center;gap:6px;padding:14px 0;text-align:center;color:var(--muted)}.wkleer b{color:var(--text);font-size:17px}.wkleer .wks{width:92px}
.wkv{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 14px}#wkB .wkv button{display:inline-flex;align-items:center;gap:6px;min-height:40px}.wkv .wks{width:24px}
.wkz{display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;background:var(--f)}.wkz .wks{width:64px}#wkB .wkz input{flex:1;min-width:0;border:0;border-bottom:2px solid #33222c66;border-radius:0;background:none;color:#33222c;font-size:19px;font-weight:700}.wkz input::placeholder{color:#33222c99}
.wkd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:14px 0 8px}#wkB #wkU{min-height:40px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;color-scheme:dark}#wkB .wkh{margin:6px 0 14px}
.wkfa{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin-bottom:14px}#wkB .wkfa button{aspect-ratio:1;min-width:0;min-height:0;padding:0;border-radius:50%;border:2px solid transparent;background:var(--c);background-clip:padding-box;box-shadow:none;position:relative}.wkfa button::after{content:"";position:absolute;inset:-7px -4px}#wkB .wkfa button.on{border-color:var(--text)}
.wkg{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}#wkB .wkg button{min-width:0;min-height:0;padding:5px;border-radius:12px;border:2px solid transparent;background:var(--bg);box-shadow:none}#wkB .wkg button.on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 20%,var(--bg))}
.wku{position:sticky;bottom:-18px;display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 -18px;padding:12px 18px;background:var(--card)}.wku button{min-height:46px}`;
  let an = false;
  window.WANDKAL = {
    auf(o) { O = o; E = null; if (!an) { an = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); setInterval(ticken, 5000); O.dlg.addEventListener("click", klick); O.dlg.addEventListener("close", () => { E = null; }); } malen(true); holen(); },
    _: { ticken, teile, lang, nachziehen, get auto() { return auto; }, set auto(x) { auto = x; } } };
})();
