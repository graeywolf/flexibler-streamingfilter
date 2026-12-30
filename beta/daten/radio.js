// Radio im Raum: Zurücksetzungen, Aktionen und neue Modelle bei Claude, ChatGPT und anderen. Lädt erst, wenn das Radio an ist.
// Neuigkeiten: radio.json vom Branch „radio-daten“, täglich gesammelt von tools/radio_sammeln.js aus den offiziellen Feeds
// Quelle: claude-resets.com (frei abrufbar, CC BY 4.0, Nennung im Fenster). Kein Schlüssel, es wird nichts über den Nutzer geschickt.
// Fremde Texte werden geprüft und immer als Text gezeigt, nie als HTML
(() => {
  const URL_R = "https://claude-resets.com/api/resets", URL_M = "https://claude-resets.com/api/model-events", URL_F = "https://raw.githubusercontent.com/graeywolf/flexibler-streamingfilter/radio-daten/radio.json", STD = 36e5, TAG = 864e5, HOECHST = 260;
  const WER = { claude: ["Claude", "#e58f66"], codex: ["ChatGPT", "#56c2a0"], gemini: ["Gemini", "#7aa2f7"], grok: ["Grok", "#b8bfd0"], muse: ["Meta", "#ab90ee"], mistral: ["Mistral", "#e8c15a"] };
  const WO = { codex: "ChatGPT und Codex", gemini: "in Antigravity, Googles Programmierwerkzeug", grok: "Grok Bot", muse: "Muse Code" };
  const LINKS = [["Claude", "https://claude.com/changelog"], ["ChatGPT", "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"], ["Gemini", "https://blog.google/products/gemini/"], ["Mistral", "https://mistral.ai/news"]];
  let O = null, D = null, laeuft = null, fehler = false, art = "alles", wer = "", mehr = 25;
  const esc = s => O.esc(s), text = (s, n) => typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, n) : "", link = s => typeof s === "string" && /^https:\/\/[\w.-]+\//.test(s) ? s.slice(0, 300) : "", zeit = s => { const t = typeof s === "string" ? Date.parse(s) : NaN; return t > 1.5e12 && t < 4e12 ? t : 0; };

  // ---------- Daten ----------
  const MON = "january february march april may june july august september october november december".split(" ");
  function pazifik(j, m, d, h, min) {   // Uhrzeit an der US-Westküste → Zeitpunkt, mit Sommerzeit
    for (const v of [8, 7]) { const t = Date.UTC(j, m, d, h + v, min), x = +new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", hourCycle: "h23" }).format(t); if (x === h % 24) return t; } return Date.UTC(j, m, d, h + 8, min);
  }
  function bisAus(note, von) {   // „until January 3 at 4pm PT“ steht nur im Text
    const m = /\b(?:until|through) (january|february|march|april|may|june|july|august|september|october|november|december) (\d{1,2})(?:, (\d{4}))?(?: at (\d{1,2})(?::(\d\d))? ?(a|p)\.?m\.? P)?/i.exec(note); if (!m) return 0;
    const mo = MON.indexOf(m[1].toLowerCase()), h = m[4] ? +m[4] % 12 + (m[6].toLowerCase() === "p" ? 12 : 0) : 23, mi = m[4] ? +(m[5] || 0) : 59, j = +(m[3] || new Date(von).getUTCFullYear()); let t = pazifik(j, mo, +m[2], h, mi); if (!m[3] && t < von) t = pazifik(j + 1, mo, +m[2], h, mi); return t;
  }
  function lesen(r, m) {
    const l = [];
    for (const k of Object.keys(WER)) for (const e of Array.isArray(r?.providers?.[k]?.events) ? r.providers[k].events : []) {
      const t = zeit(e?.date); if (!t || !["reset", "policy"].includes(e.kind)) continue; const n = text(e.note, 420), x = { w: k, t, a: e.kind === "policy" ? "grenze" : e.resetType === "banked" ? "gut" : "reset", n, s: text(e.scope, 120), u: link(e.url) };
      const f = (Array.isArray(e.bankedDeadlines) ? e.bankedDeadlines : []).map(b => [text(b?.scope, 120), zeit(b?.usableUntil)]).filter(b => b[1]).slice(0, 5); if (f.length) x.f = f; else { const b = zeit(e.usableUntil) || (e.kind === "policy" ? bisAus(n, t) : 0); if (b) x.b = b; } if (e.resetCoverage === "fable") x.nur = "Fable"; l.push(x);
    }
    for (const e of Array.isArray(m?.events) ? m.events : []) { const t = zeit(e?.date), n = text(e?.model, 60); if (t && n && WER[e.provider] && ["release", "retirement"].includes(e.kind)) l.push({ w: e.provider, t, a: e.kind === "release" ? "neu" : "weg", n, u: link(e.source) }); }
    return l.sort((a, b) => b.t - a.t).slice(0, HOECHST);
  }
  function lesenF(j) {   // Neuigkeiten: höchstens 60 je Dienst
    const l = []; for (const k of Object.keys(WER)) l.push(...(Array.isArray(j?.l) ? j.l : []).filter(e => e?.w === k).map(e => ({ w: k, t: zeit(e.t), a: "funk", n: text(e.n, 140), x: text(e.x, 260), u: link(e.u) })).filter(e => e.t && e.n).sort((a, b) => b.t - a.t).slice(0, 60)); return l;
  }
  const buendel = l => { const m = new Map(); for (const e of l) { const k = e.w + new Date(e.t).toDateString(); if (m.has(k)) m.get(k).l.push(e); else m.set(k, { w: e.w, t: e.t, a: "funk", l: [e] }); } return [...m.values()]; };   // je Dienst und Tag ein Eintrag
  const hol = async u => { const c = new AbortController(), z = setTimeout(() => c.abort(), 12000); try { const r = await fetch(u, { signal: c.signal, credentials: "omit", referrerPolicy: "no-referrer" }); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(z); } };
  function laden(sofort) {
    D ||= O.lesen(); if (!D || !Array.isArray(D.l) || !D.l.every(e => WER[e?.w] && e.t && e.a)) D = null; if (!sofort && D?.f && Date.now() - D.t < 3 * STD) return Promise.resolve(false);
    return laeuft ||= (async () => { try { const [r, m, f] = await Promise.all([hol(URL_R), hol(URL_M).catch(() => null), hol(URL_F).catch(() => null)]), l = lesen(r, m), n = lesenF(f); if (!l.length) throw 0; if (!m && D) l.push(...D.l.filter(e => e.a === "neu" || e.a === "weg")); l.sort((a, b) => b.t - a.t); D = { t: Date.now(), g: D ? D.g : 0, l, f: n.length ? n : fs() }; fehler = false; O.schreiben(D); return true; } catch { fehler = true; return false; } finally { laeuft = null; } })();
  }
  const fs = () => Array.isArray(D?.f) ? D.f.filter(e => WER[e?.w] && e.t && e.n) : [];
  const istNeu = () => { const e = D?.l.find(x => x.a !== "weg"); return !!e && e.t > (D.g || 0); };

  // ---------- Ansicht ----------
  const wen = s => /^(all|everyone)$/i.test(s) ? "alle" : s.replace(/^paid plans$/i, "alle bezahlten Abos").replace(/^Eligible Fable plans$/i, "Abos mit Fable").replace(/^all users$/i, "alle").replace(/ and legacy seat-based Enterprise/i, " und Enterprise").replace(/standard Team seats/i, "Team-Standardplätze").replace(/premium seats on Team/i, "Premium-Plätze bei Team");
  const modell = n => n.replace(/^(claude-.*?)-(\d+)-(\d+)$/, "$1-$2.$3").split(/[- ]/).map(x => x === "gpt" ? "GPT" : x.charAt(0).toUpperCase() + x.slice(1)).join(" ").replace(/^GPT /, "GPT-");
  const tag = (t, j) => new Date(t).toLocaleDateString("de-DE", { day: "numeric", month: "short", ...(j ? { year: "numeric" } : {}) }), uhr = t => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  const mitternacht = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }, her = t => { const n = Math.round((mitternacht(Date.now()) - mitternacht(t)) / TAG); return n <= 0 ? "heute" : n === 1 ? "gestern" : `vor ${n} Tagen`; }, noch = t => { const n = Math.round((mitternacht(t) - mitternacht(Date.now())) / TAG); return n <= 0 ? "endet heute" : n === 1 ? "endet morgen" : `noch ${n} Tage`; };
  const mehrVol = e => /\b(2x|3x|4x|double|doubled|raised|higher|increase|increased|extra)\b/i.test(e.n);
  function titel(e) { const N = WER[e.w][0]; return e.a === "neu" ? `Neues Modell: ${modell(e.n)}` : e.a === "weg" ? `Nicht mehr da: ${modell(e.n)}` : e.a === "gut" ? `${N}: Zurücksetzen zum Einlösen${e.nur ? `, nur ${e.nur}` : ""}` : e.a === "reset" ? `${N}: Volumen zurückgesetzt` : `${N}: ${mehrVol(e) ? "Mehr Volumen" : "Neue Grenzen"}`; }
  function jetzt() {
    const n = Date.now(), l = []; for (const e of D.l) { if (e.a !== "gut" && e.a !== "grenze") continue; for (const [s, b] of e.f || (e.b ? [[e.s, e.b]] : [])) if (b > n) l.push({ e, s, b }); } return l.sort((a, b) => a.b - b.b);
  }
  function bild() {   // eine Zeile je Dienst, ein halbes Jahr. Punkt = zurückgesetzt, Ring = zum Einlösen, Raute = neues Modell
    const n = Date.now(), von = n - 183 * TAG, X = t => (4 + (t - von) / (n - von) * 292).toFixed(1), M = []; { const d = new Date(von); d.setDate(1); d.setMonth(d.getMonth() + 1); for (; d.getTime() < n; d.setMonth(d.getMonth() + 1)) M.push([d.getTime(), d.toLocaleDateString("de-DE", { month: "short" }).replace(".", "")]); }
    const z = Object.entries(WER).map(([k, [name, f]]) => { const a = D.l.filter(e => e.w === k), r = a.filter(e => e.a === "reset" || e.a === "gut"), da = r.filter(e => e.t > von), nm = a.filter(e => e.a === "neu" && e.t > von); if (!r.length) return ""; const strecke = r.length > 1 ? Math.round((r[0].t - r.at(-1).t) / TAG / (r.length - 1)) : 0;
      return `<button class="rdz${["grok", "muse"].includes(k) ? " kl" : ""}${wer === k ? " on" : ""}" data-rdw="${k}" aria-pressed="${wer === k}" style="--f:${f}"><span class="rdn"><b>${name}</b><small>${her(r[0].t)}</small></span><svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path d="M4 13H296" class="l"/>${M.map(([t]) => `<path d="M${X(t)} 5V21" class="m"/>`).join("")}</svg><span class="rdp">${nm.map(e => `<i class="n" style="left:${X(e.t) / 3}%"></i>`).join("")}${da.map(e => `<i class="${e.a === "gut" ? "g" : "r"}" style="left:${X(e.t) / 3}%"></i>`).join("")}</span><span class="rdq">${da.length} × im halben Jahr${strecke ? `, im Schnitt alle ${strecke} Tage` : ""}</span></button>`; }).join("");
    return `<div class="rdbild"><div class="rdmon" aria-hidden="true">${M.map(([t, m]) => `<span style="left:${X(t) / 3}%">${m}</span>`).join("")}</div>${z}<div class="rdleg"><span><i class="r"></i>zurückgesetzt</span><span><i class="g"></i>zum Einlösen</span><span><i class="n"></i>neues Modell</span></div></div>`;
  }
  function eintrag(e) {
    if (e.a === "funk") { const eins = e.l.length === 1; return `<details class="rde" style="--f:${WER[e.w][1]}"><summary><i class="f"></i><span><b>${WER[e.w][0]}: ${eins ? `<bdi lang="en">${esc(e.l[0].n)}</bdi>` : `${e.l.length} Neuigkeiten`}</b><small>${tag(e.t, new Date(e.t).getFullYear() !== new Date().getFullYear())}${eins ? "" : `<bdi lang="en"> · ${esc(e.l[0].n)} …</bdi>`}</small></span></summary>${e.l.map(x => `<div class="rdf" lang="en">${eins ? "" : x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.n)}</a>` : `<b>${esc(x.n)}</b>`}${x.x ? `<span>${esc(x.x)}</span>` : ""}${eins && x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer" lang="de">Quelle ansehen</a>` : ""}</div>`).join("")}</details>`; }
    const x = e.a === "neu" || e.a === "weg", s = e.w !== "claude" && !x ? WO[e.w] || "" : !x && e.s ? `für ${wen(e.s)}` : "";
    return `<details class="rde" style="--f:${WER[e.w][1]}"${x && !e.u ? " data-leer" : ""}><summary><i class="${e.a === "gut" ? "g" : e.a === "reset" ? "r" : e.a === "neu" ? "n" : "p"}"></i><span><b>${esc(titel(e))}</b><small>${tag(e.t, new Date(e.t).getFullYear() !== new Date().getFullYear())}${x ? "" : `, ${uhr(e.t)}`}${s ? ` · ${esc(s)}` : ""}${e.b ? ` · bis ${tag(e.b)}, ${uhr(e.b)}` : ""}</small></span></summary>${x || !e.n ? "" : `<q lang="en">${esc(e.n)}</q>`}${e.u ? `<a href="${esc(e.u)}" target="_blank" rel="noopener noreferrer">Quelle ansehen</a>` : ""}</details>`;
  }
  function malen() {
    if (!O.dlg.open) return; const b = O.body, y = b.scrollTop;
    if (!D) { b.innerHTML = `${O.zu}<h2>Radio</h2><div class="rdleer">${fehler ? `<b>Kein Empfang</b><span>Die Nachrichten ließen sich nicht laden.</span><button data-rdneu>Noch einmal versuchen</button>` : `<b>Sender wird gesucht …</b>`}</div>`; return; }
    const l = [...D.l, ...buendel(fs())].filter(e => (!wer || e.w === wer) && (art === "alles" || art === (e.a === "funk" ? "funk" : e.a === "neu" || e.a === "weg" ? "modell" : "reset"))).sort((a, b) => b.t - a.t), J = jetzt();
    b.innerHTML = `${O.zu}<h2>Radio</h2><p class="note rdsub">Zurücksetzungen, Aktionen, neue Modelle und Funktionen bei Claude, ChatGPT und anderen</p>
      <h3>Läuft gerade</h3>${J.length ? J.map(({ e, s, b }) => `<div class="rdj" style="--f:${WER[e.w][1]}"><b>${esc(titel(e))}</b><span>${s ? `für ${esc(wen(s))}<br>` : ""}bis ${tag(b, new Date(b).getFullYear() !== new Date().getFullYear())}, ${uhr(b)} Uhr</span><em>${noch(b)}</em></div>`).join("") : `<p class="note">Gerade ist keine laufende Aktion bekannt.</p>`}
      <h3>Letztes halbes Jahr</h3>${bild()}
      <h3>Verlauf${wer ? `: ${WER[wer][0]}` : ""}</h3><div class="segs rdart">${[["alles", "Alles"], ["reset", "Volumen"], ["modell", "Modelle"], ["funk", "Neuigkeiten"]].map(([k, t]) => `<button class="small${art === k ? " on" : ""}" data-rda="${k}" aria-pressed="${art === k}">${t}</button>`).join("")}</div>
      <div class="rdwer">${Object.entries(WER).filter(([k]) => D.l.some(e => e.w === k) || fs().some(e => e.w === k)).map(([k, [n, f]]) => `<button class="small${wer === k ? " on" : ""}" data-rdw="${k}" aria-pressed="${wer === k}" style="--f:${f}"><i></i>${n}</button>`).join("")}</div>
      ${l.slice(0, mehr).map(eintrag).join("") || `<p class="note">Dazu gibt es noch nichts.</p>`}${l.length > mehr ? `<button class="small rdmehr" data-rdm>Ältere zeigen</button>` : ""}
      <h3>Mehr nachlesen</h3><p class="note">Diese Seiten sind auf Englisch und öffnen sich im Browser.</p><div class="btnrow rdl">${LINKS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join("")}</div>
      <p class="note rdq2">Stand: ${tag(D.t)}, ${uhr(D.t)} Uhr${fehler ? ". Neuere Nachrichten ließen sich gerade nicht laden" : ""}. <button class="linkb" data-rdneu>Neu abfragen</button><br>Daten: <a href="https://claude-resets.com/" target="_blank" rel="noopener noreferrer">claude-resets.com</a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.de" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>), hier gekürzt und übersetzt. Neuigkeiten einmal täglich aus den offiziellen Feeds. Ohne Gewähr, keine Seite der Anbieter. Zeiten in deiner Ortszeit.</p>`;
    b.scrollTop = y;
  }
  function klick(e) {
    const q = s => e.target.closest(s); if (q("[data-rdneu]")) { O.tipp(); const b = q("[data-rdneu]"); b.disabled = true; b.textContent = "Moment …"; laden(true).then(ok => { if (ok) gehoert(); else if (D) O.sag("Kein Empfang. Du siehst den letzten Stand"); malen(); }); }
    else if (q("[data-rda]")) { O.tipp(); art = q("[data-rda]").dataset.rda; mehr = 25; malen(); } else if (q("[data-rdw]")) { O.tipp(); const k = q("[data-rdw]").dataset.rdw; wer = wer === k ? "" : k; mehr = 25; malen(); } else if (q("[data-rdm]")) { mehr += 40; malen(); }
  }
  function gehoert() { if (!D) return; D.g = Math.max(D.g || 0, D.l[0]?.t || 0, Date.now()); O.schreiben(D); O.licht(false); }
  let an = false;
  window.RADIO = {
    start(o) { O = o; D = null; },   // nur Daten holen, für das Lämpchen im Raum
    async pruefen() { await laden(false); O.licht(istNeu()); },
    async auf() { if (!an) { an = true; O.dlg.addEventListener("click", klick); } art = "alles"; wer = ""; mehr = 25; D ||= O.lesen(); if (!Array.isArray(D?.l)) D = null; malen(); O.body.scrollTop = 0; await laden(false); gehoert(); malen(); },
    _: { lesen, lesenF, buendel, bisAus, modell, titel, jetzt, istNeu, get D() { return D; }, set D(x) { D = x; } } };
})();
