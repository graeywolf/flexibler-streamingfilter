// 4.65: Schritte mit Gastauftritten, drei neue Kacheln unter 🎲, Filmfäden abwechslungsreicher, Handschrift wartet auf die Karte
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v465-${n}.png`) });
  const warte = (f, a, t = 60000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().reverse().forEach(d => d.close())); await w(500); };
  let zahl = 0; p.on('request', r => { if (/themoviedb\.org\/3\/(movie|tv|person)\/\d+/.test(r.url())) zahl++; });

  // 🎲
  for (const [W, H] of [[360, 740], [360, 780], [412, 839]]) {
    await p.setViewportSize({ width: W, height: H }); await ev(() => openDecide()); await w(1300); if (W === 360) await shot('wuerfel-' + H);
    const m = await ev(() => { const d = $('#decideDlg .dlg'), l = $$('#decideDlg [data-dec]').map(x => x.getBoundingClientRect()); return [l.length, d.scrollHeight - d.clientHeight, Math.round(l.at(-1).bottom), $$('#decideDlg b, #decideDlg small').filter(x => x.scrollWidth > x.clientWidth + 1 && x.offsetHeight).length, l.every(r => r.left >= 0 && r.right <= innerWidth + 1)]; });
    check(`🎲 passt bei ${W} × ${H} ohne Scrollen`, m[0] === 16 && m[1] <= 0 && m[2] <= H && !m[3] && m[4], m.join(' ')); await zu();
  }
  await p.setViewportSize({ width: 360, height: 780 });
  for (const [a, d] of [['hop', 'hopDlg'], ['kd', 'kdDlg'], ['faden', 'fdDlg']]) { await ev(() => openDecide()); await w(900); await p.click(`[data-dec="${a}"]`); await w(500); check('🎲 öffnet ' + d, await ev(d => document.getElementById(d).open && !$('#decideDlg').open, d)); await zu(); }

  // 👣 Schritte
  await ev(() => { openHop(); hopSet('A', hopNode({ media_type: 'movie', id: 120467, title: 'Grand Budapest Hotel', year: '2014', poster_path: '/cnYv3px6xOUryhCvasKO40v3fPD.jpg' })); hopSet('B', hopNode({ media_type: 'tv', id: 60059, name: 'Better Call Saul', year: '2015', poster_path: '/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg' })); }); await w(2500);
  check('Schalter ist von Haus aus aus', await ev(() => !$('#hopGast').checked && !state.opts.hopGast));
  zahl = 0; await p.click('#hopGo'); await warte(() => $('#hopOut .hopres')); const ohne = zahl, t0 = await ev(() => $('#hopOut').innerText.replace(/\s+/g, ' ')); await w(1800); await ev(() => $('#hopGast').scrollIntoView()); await w(300); await shot('schritte-ohne');
  check('ohne Gäste: nicht direkt', !/Gabriel Rush/.test(t0), `${ohne} Abfragen: ${t0.slice(0, 160)}`);
  zahl = 0; await p.click('label:has(#hopGast)'); await warte(() => /Gabriel Rush/.test($('#hopOut').innerText)); await w(1800); await ev(() => $('#hopGast').scrollIntoView()); await w(300); await shot('schritte-mit');
  check('mit Gästen: 1 Schritt über Gabriel Rush, keine neue Abfrage', await ev(() => /1 Schritt!/.test($('#hopOut').innerText) && state.opts.hopGast === true) && zahl === 0, zahl + ' Abfragen');
  check('„in 1 Folge“ nur an der Serie', await ev(() => $$('.hopf').map(x => x.textContent).join('|')) === 'in 1 Folge ›');
  await p.click('.hopf'); check('antippen zeigt welche', await warte(() => $('#pepDlg').open && $$('#pepB .pepl > div').length === 1, null, 15000), await ev(() => $('#pepDlg').innerText.replace(/\s+/g, ' '))); await w(900); await shot('folge'); await ev(() => $('#pepDlg').close());
  const f = (a, b, g) => ev(async ([a, b, g]) => { credCache.clear(); castCache.clear(); const m = k => { const [t, id] = k.split(':'); return { k, type: t === 'p' ? 'person' : t, id: +id, pop: 1 }; }; return (await hopFind(m(a), m(b), () => {}, g) || []).map(x => x.k); }, [a, b, g]);
  zahl = 0; const p0 = await f('p:17419', 'movie:120467', false), n0 = zahl; zahl = 0; const p1 = await f('p:17419', 'movie:120467', true), n1 = zahl;
  check('mit Gästen nie länger und nie mehr Abfragen', p1.length > 0 && p1.length <= p0.length && n1 <= n0, `${p0.length}/${n0} → ${p1.length}/${n1}`);
  const q = await f('movie:603', 'movie:604', true); check('bekannte Leute gehen vor Gästen', q[1] && await ev(async k => (await titleCast('movie:603', Infinity)).some(x => 'p:' + x.id === k && !x.gast), q[1]), q.join(' ')); await zu(); await ev(() => { state.opts.hopGast = false; saveOpts(); });

  // 🪢 Filmfäden: höchstens zwei aus einer Reihe
  await ev(() => { let n = 0; const T = (id, title, coll, leute, year) => { const k = 'movie:' + id; seen[k] = { type: 'movie', id, title, year: String(year), rating: 4, seenAt: Date.now() - ++n * 864e5 }; if (coll) cardIdx[k] = { coll }; castIdx[k] = leute.map(i => [9e6 + i, 'Vorname Nachname' + i, null, i === 99 ? 1 : 0]); };
    for (let i = 0; i < 6; i++) T(100 + i, 'Ringe ' + i, 77, [1, 2, 3, 4, 5, 6].filter(x => x % 6 !== i), 2000 + i);
    for (let i = 0; i < 4; i++) T(200 + i, `Panzermann ${i + 1}`, 0, [7, 8, 9, 10].filter(x => x % 4 !== i), 2010 + i);
    for (let i = 0; i < 8; i++) T(300 + i, 'Einzelfilm' + 'abcdefgh'[i], 0, [11 + i, 11 + (i + 1) % 8, i < 3 ? 1 : 12], 1990 + i); });
  const paar = l => ev(l => [l.filter(i => i >= 1 && i <= 6).length, l.filter(i => i >= 7 && i <= 10).length], l.map(x => x - 9e6));
  let l = await ev(() => fdPick(fdPeople()).map(x => x.id)), z = await paar(l); check('höchstens zwei aus derselben Filmreihe', l.length === 6 && z[0] <= 2 && z[1] <= 2, l.map(x => x - 9e6).join() + ' | ' + z);
  await ev(() => openFaeden()); await warte(() => FD.list.length > 1 && $('[data-fd="misch"]')); await w(1600); await shot('faeden'); const vor = await ev(() => FD.list.map(x => x.id).join());
  await p.click('[data-fd="misch"]'); await warte(v => FD.list.map(x => x.id).join() !== v, vor); await w(600); l = await ev(() => FD.list.map(x => x.id)); z = await paar(l); check('„Andere Leute“ mischt neu, wieder höchstens zwei, und merkt es sich', l.join() !== vor && z[0] <= 2 && z[1] <= 2 && await ev(() => state.opts.fdIds.join() === FD.list.map(x => x.id).join() && FD.rows.some(o => o.m.length > 1)), l.map(x => x - 9e6).join());
  await p.click('[data-fd="tausch"]'); await w(400); await shot('faeden-tausch'); check('Austauschen: Gesichter tragen ⇄', await ev(() => $('#fdF').matches('.tausch') && /antippen/.test($('#fdB').innerText)));
  await p.click('#fdF [data-fdp="1"]'); await w(500); check('Gesicht antippen zeigt gleich die Auswahl', await ev(() => $$('.fdwl button').length > 3 && !$('#fdF').matches('.tausch'))); const alt = await ev(() => FD.list[FD.sel.p].id); await p.click('.fdwl button'); await w(500); check('getauscht', await ev(a => !FD.list.some(x => x.id === a), alt)); check('360 px ohne Seitenscrollen', await ev(() => ['#fdDlg', '#fdB', '#fdF'].every(s => $(s).scrollWidth <= 360))); await zu();

  // 🖋 Handschrift
  await ev(() => { for (const k in seen) delete seen[k]; for (let i = 1; i < 5; i++) seen['movie:' + i] = { type: 'movie', id: i, title: 'Titel ' + i, rating: 4 }; for (let i = 1; i < 5; i++) crewIdx['movie:' + i] = { t: Date.now(), l: Array.from({ length: 14 }, (_, j) => [500 + j, 'Hand Schrift ' + j, 'c', '/x' + j + '.jpg']) }; });
  let frei; const halt = new Promise(r => (frei = r)); await p.route('**/x*.jpg', async r => { await halt; await r.abort().catch(() => {}); });
  await ev(() => openHand()); await warte(() => $$('.hand.neu').length === 14); await w(700); check('ohne Foto noch kein Name', await ev(() => !$('.hand.da') && /inset/.test(getComputedStyle($('.hand .hnm b')).clipPath)));
  check('Reiter heißt „Drehbuch“', await ev(() => /Drehbuch/.test($('#handSeg').innerText) && $$('#handSeg button').every(b => b.scrollWidth <= b.clientWidth + 1))); await shot('hand-vorher');
  frei(); await warte(() => $('.hand.da'), null, 5000); await w(1600); const h = await ev(() => $$('.hand').map(x => +x.matches('.da'))); check('Karte da: Name wird geschrieben, unten erst beim Hinscrollen', h[0] && !h.at(-1), h.join('')); await shot('hand');
  await ev(() => $$('.hand').at(-1).scrollIntoView()); check('beim Hinscrollen geschrieben', await warte(() => $$('.hand').at(-1).matches('.da'), null, 5000));
  await browser.close(); finish(errors);
})();
