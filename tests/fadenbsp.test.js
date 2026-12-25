// 🪢 Filmfäden: Beispiele, Filmreihe suchen, Bilder merken, Titel von eigenen Diensten und bekannte dazu
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `fadenbsp-${n}.png`) });
  const warte = (f, a, t = 40000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), namen = () => ev(() => FD.list.map(x => x.name).join(', ')), fertig = n => warte(n => FD.bsp?.n === n && FD.rows.length > 1 && !$('#fdDlg').matches('.leer'), n);
  const breit = () => ev(() => ['#fdDlg', '#fdSc', '.fdtop', '#fdSeg', '#fdF', '#fdB'].filter(s => $(s).scrollWidth > $(s).clientWidth + 1).join());
  await p.setViewportSize({ width: 360, height: 740 });

  // ohne eigene Titel
  await ev(async () => { seen = {}; watch = {}; state.opts.fdIds = undefined; await openFaeden(); });
  check('ohne eigene Titel: Beispiele stehen da', await warte(() => $$('.fde [data-fdb]').length === FD_BSP.length)); await w(500); await shot('leer');
  await p.click('.fde [data-fdb="0"]'); check('Star Wars', await fertig('Star Wars') && await ev(() => FD.list.length === 6 && FD.k > 3 && FD.rows.every(o => FD.bsp.ks.has(o.k)) && /Star Wars/.test($('#fdDlg h2').textContent)), await namen()); await w(1200); await shot('starwars'); check('360 px ohne Seitenscrollen', await breit() === '', await breit());
  check('Beispiel überschreibt die eigenen Fäden nicht', await ev(() => !state.opts.fdIds));
  const vor = await namen(); await ev(() => $('[data-fd="misch"]').click()); await w(900); check('Andere Leute mischt in der Reihe', await namen() !== vor && await ev(() => FD.bsp && FD.list.every(q => [...q.ks].some(k => FD.bsp.ks.has(k)))), await namen());

  // alle Beispiele liefern ein Bild
  const L = await ev(async () => { const o = []; for (const b of FD_BSP) { const g = await fdBspLade(b), l = b.wer ? b.wer.map(i => g.ppl.get(i)).filter(Boolean) : fdBspPick(g); const tr = [...g.ks.keys()].filter(k => l.filter(q => q.ks.has(k)).length > 1).length; o.push([b.n, g.ks.size, l.length, tr, l.map(x => x.name.split(' ').at(-1)).join('/')]); } return o; });
  check('jedes Beispiel: sechs Leute und Treffpunkte', L.every(x => x[1] > 2 && x[2] === 6 && x[3] > 1)); for (const x of L) console.log(`    ${x[0]}: ${x[1]} Titel, ${x[3]} Treffpunkte, ${x[4]}`);

  // Suche und Merken
  await p.click('[data-fd="bsp"]'); await w(400); await shot('liste'); check('Liste passt', await breit() === '' && await ev(() => $$('#fdRL [data-fdb]').length === FD_BSP.length));
  await p.fill('#fdR', 'toy story'); check('Filmreihe suchen', await warte(() => /Toy Story/.test($('#fdRL [data-fdb="s0"]')?.textContent || '')) && await ev(() => document.activeElement.id === 'fdR'), await ev(() => $('#fdRL').innerText.replace(/\n/g, ' | '))); await p.click('[data-fdb="s0"]'); check('gefundene Reihe zeigt Fäden', await fertig('Toy Story'), await namen());
  await p.click('[data-fd="merk"]'); await w(200); const gem = await namen(); check('Bild gemerkt', await ev(() => store.get('su_fdm', []).length === 1 && BACKUP_KEYS.includes('su_fdm'))); await p.click('[data-fd="merk"]'); check('nicht doppelt', await ev(() => fdm.length === 1 && /schon/.test($('#toast').textContent)));
  await ev(() => hideToast()); await p.click('[data-fd="bsp"]'); await w(300); await p.click('[data-fdb="1"]'); await fertig('Harry Potter'); await w(700); await shot('potter');
  await p.click('[data-fd="bsp"]'); await w(300); await shot('gemerkt'); await p.click('[data-fdm="0"]'); check('gemerktes Bild kommt mit denselben Leuten zurück', await fertig('Toy Story') && await namen() === gem, await namen());
  await p.click('[data-fd="bsp"]'); await w(300); await p.click('[data-fdmx="0"]'); await w(200); check('entfernt', await ev(() => !fdm.length)); await ev(() => $('#toast').click()); await w(200); check('↶ holt es zurück', await ev(() => fdm.length === 1 && $$('[data-fdm]').length === 1));

  // eigene Titel, Dienste, alle
  await ev(async () => { for (const id of [603, 604, 245891, 155, 27205, 1124]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 4, seenAt: Date.now() - id }; } saveSeen(); }); await p.click('#fdB [data-fd="aus"]'); await w(200); await p.click('[data-fd="heim"]'); check('← Meine Fäden', await warte(() => !FD.bsp && FD.rows.length > 1 && !$('#fdDlg').matches('.leer')) && await ev(() => /Filmfäden/.test($('#fdDlg h2').textContent)), await namen());
  await p.click('[data-fd="titel"]'); await w(300); await shot('titel'); check('vier Auswahlen', await ev(() => $$('[data-fdwas]').length === 4) && await breit() === ''); const n0 = await ev(() => FD.n);
  await p.click('[data-fdwas="alle"]'); check('alle: bekannte Titel dazu', await warte(n => FD.was === 'alle' && FD.ext?.size && FD.n > n, n0) && await ev(() => FD.rows.some(o => o.neu && !o.zu)), await ev(() => FD.n)); await w(1000); await shot('alle');
  await p.click('[data-fd="titel"]'); await w(300); await p.click('[data-fdwas="dienst"]'); check('Dienste: nur, was dort läuft, mit Name', await warte(() => FD.was === 'dienst' && !FD.sel && [...(FD.ext?.values() || [])].every(x => x.bei)) && await ev(() => [...FD.ext.values()].every(x => x.bei) && FD.rows.every(o => !o.neu || o.bei)), await ev(() => [...FD.ext.values()].map(x => x.t.title + ': ' + x.bei).join(' | '))); await w(700); await shot('dienst'); check('360 px ohne Seitenscrollen (Dienste)', await breit() === '', await breit());
  await p.click('[data-fd="titel"]'); await w(300); await p.click('[data-fdwas="seen"]'); await w(500); check('nur Gesehene', await ev(() => FD.rows.every(o => seen[o.k])));
  // 🍿 Kino: fester Kinofilm, damit die Prüfung nicht vom Spielplan abhängt
  await ev(async () => { await fdKino(); window._echt = fdKinoT.size; fdKinoT = new Map([['movie:1003596', '2020-01-01'], ['movie:24428', '2099-03-05']]); await fdZeigBsp({ ...FD_BSP[3], k: FD_BSP[3].k.filter(k => k !== 'movie:1003596' && k !== 'movie:24428') }); }); check('Kinoliste kommt an', await ev(() => _echt > 20), await ev(() => _echt));
  check('Beispiel startet ohne 🍿', await ev(() => !FD.kino && !FD.ext && !$('[data-fd="kino"]').classList.contains('on'))); await p.click('[data-fd="kino"]'); check('Kino: laufende und kommende Filme dieser Leute', await warte(() => FD.kino && FD.was === 'reihe' && FD.ext?.size === 2 && FD.rows.some(o => o.k === 'movie:1003596' && o.m.length > 2)) && await ev(() => /im Kino/.test($('[data-k="movie:1003596"]').innerText) && /ab 5\.3\.2099/.test($('[data-k="movie:24428"]').innerText)), await ev(() => $('[data-k="movie:1003596"]')?.innerText.replace(/\n/g, ' '))); await ev(() => $('[data-k="movie:1003596"] .fdp').scrollIntoView({ block: 'center' })); await w(900); await shot('kino');
  await ev(() => { $('[data-fd="titel"]').click(); }); await w(300); await p.click('[data-fdwas="alle"]'); check('🍿 und „Alle“ gleichzeitig', await warte(() => FD.was === 'alle' && FD.kino && [...FD.ext?.values() || []].some(x => x.kino) && [...FD.ext.values()].some(x => !x.kino))); await w(500); await shot('beides');
  check('Leiste passt auf 360 px', await ev(() => $('#fdSeg').scrollWidth <= $('#fdSeg').clientWidth && $('#fdSeg').lastElementChild.getBoundingClientRect().right <= innerWidth && $('[data-fd="kino"]').nextElementSibling.dataset.fd === 'titel'));
  await p.click('[data-fd="kino"]'); check('🍿 aus: Kinofilme weg, Rest bleibt', await warte(() => !FD.kino && FD.ext?.size && ![...FD.ext.values()].some(x => x.kino)));
  await ev(() => { fdKinoT = new Map(); }); await p.click('[data-fd="kino"]'); check('nichts im Kino: sagt es', await warte(() => /läuft gerade nichts Neues/.test($('#toast').textContent)));
  check('keine JavaScript-Fehler auf der Seite', !errors.length, errors.join(' | ')); await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
