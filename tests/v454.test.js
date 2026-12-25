// 4.54: Funde der Prüfer – zwei Fenster, voller Speicher, Sicherung, Sterne/Datum, Folgen, Suche, offline
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v454-${n}.png`) });
  const warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(650); };
  const auf = async (t, id) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await warte(id => detailKey.endsWith(':' + id) && $('#detailBody .dacts') && $('#dProvLinks'), id); await w(700); };
  // zwei Fenster
  const q = await p.context().newPage(); await q.goto(p.url()); await q.waitForFunction(() => typeof watch !== 'undefined'); await q.waitForTimeout(1500);
  const mk = (x, id) => x.evaluate(id => { watch['movie:' + id] = { type: 'movie', id, title: 'T' + id, added: Date.now() }; saveWatch(); }, id), ks = () => ev(() => Object.keys(JSON.parse(localStorage.su_watch)).sort().join());
  await mk(q, 111); await mk(p, 222); await w(500); check('zwei Fenster: beide Titel bleiben', await ks() === 'movie:111,movie:222', await ks());
  check('anderes Fenster kennt beide', await q.evaluate(() => !!watch['movie:111'] && !!watch['movie:222']));
  await q.evaluate(() => { delete watch['movie:111']; saveWatch(); }); await w(400); await mk(p, 333); check('drüben Gelöschtes kommt nicht zurück', await ks() === 'movie:222,movie:333', await ks());
  await q.evaluate(() => { logDiary('movie:5'); }); await w(300); await ev(() => logDiary('movie:6')); check('Tagebuch aus beiden', await ev(() => { const l = JSON.parse(localStorage.su_diary).map(x => x.k); return l.includes('movie:5') && l.includes('movie:6'); })); await q.close();
  // 👁 aus/an behält Sterne und Datum
  const auge = () => ev(() => { $('#detailBody [data-act="seen"]').click(); }), stern = () => ev(() => { $('#dMyRate .stars span:nth-child(4)').click(); });
  await auf('movie', 27205); await auge(); await w(400); await stern(); await ev(() => { seen['movie:27205'].seenAt = Date.now() - 9 * 864e5; saveSeen(); });
  await auge(); await w(300); check('nicht mehr gesehen', await ev(() => !seen['movie:27205'])); await auge(); await w(400);
  check('wieder an: ★ und Datum zurück', await ev(() => seen['movie:27205'].rating === 4 && Date.now() - seen['movie:27205'].seenAt > 8 * 864e5), await ev(() => $('#toast').textContent)); await shot('wieder');
  await stern(); await w(200); check('Stern-Fehltipp: Meldung', await ev(() => seen['movie:27205'].rating === 0 && /★★★★ entfernt/.test($('#toast').textContent)));
  await ev(() => $('#toast').click()); await w(200); check('… mit ↶ zurück', await ev(() => seen['movie:27205'].rating === 4 && $$('#dMyRate .f').length === 4));
  await ev(() => $('[data-act="sdate"]').click()); await w(500); await shot('datum'); await ev(() => $('[data-sd="1"]').click()); await w(600);
  check('📅 Gestern', await ev(() => { const d = new Date(Date.now() - 864e5).toDateString(); return new Date(seen['movie:27205'].seenAt).toDateString() === d && diary.some(x => x.k === 'movie:27205' && new Date(x.t).toDateString() === d); }));
  await ev(() => sdOpen('movie:27205')); await w(300); await ev(() => $('[data-sd="x"]').click()); await w(500); check('📅 ohne Datum', await ev(() => seen['movie:27205'].seenAt === 0 && /ohne Datum/.test($('#dMyRate').textContent))); await zu();
  // Folgen: nichts rutscht
  const F = '#dProgBody .ep[data-s="2"][data-e="4"]', y = () => ev(F => $(F).getBoundingClientRect().top, F);
  await auf('tv', 66732); await ev(() => { dTabAuf($('#dProg')); $('#dProg').open = true; }); await w(900); await ev(F => $(F).scrollIntoView({ block: 'center' }), F); await w(200);
  const y0 = await y(); await ev(F => $(F).click(), F); await w(700); const y1 = await y(); check('Folge bleibt unter dem Finger', Math.abs(y1 - y0) < 3, `${y0} → ${y1}`); await shot('folge');
  check('Knopf „Alle davor auch“', await ev(() => /Alle davor auch/.test($('#toast').textContent))); await ev(() => $('#toast .tbtn')?.click()); await w(300); check('… hakt ab', await ev(() => progress['tv:66732'].eps[1]?.length === 8 && progress['tv:66732'].eps[2].length === 4)); await zu();
  // Suche mit „Filme“
  await ev(() => { state.type = 'movie'; $('#btnSearch').click(); $('#search').value = 'Stranger Things'; searchKeep(); renderNav(); loadView(true); }); await w(400); await warte(() => !state.loading && $('[data-qtyp]'), null, 15000);
  check('Suche nennt Serien-Treffer', await ev(() => /\+ \d+ Serien? zeigen/.test($('[data-qtyp]')?.textContent || ''))); await shot('suche'); await ev(() => $('[data-qtyp]').click()); await w(400); await warte(() => !state.loading); check('… und zeigt sie', await ev(() => $$('#grid .card').some(c => c.dataset.id === '66732')));
  // offline nachladen
  await ev(() => $('#searchClose').click()); await w(500); await warte(() => !state.loading && $$('#grid .card').length > 10); await p.context().setOffline(true); await ev(() => scrollTo(0, 1e6)); await w(2500);
  check('offline: ehrlicher Hinweis', await ev(() => /offline/.test($('#gridEnd').textContent) && !/alle/.test($('#gridEnd').textContent)), await ev(() => $('#gridEnd').textContent)); await shot('offline');
  const n0 = await ev(() => $$('#grid .card').length); await p.context().setOffline(false); check('wieder da: lädt von selbst weiter', await warte(n => $$('#grid .card:not(.skel)').length > n, n0, 15000)); await ev(() => scrollTo(0, 0));
  // Statistik ohne Minus und ohne Hüpfen
  const st = await ev(async () => {
    for (let i = 1; i < 60; i++) seen['movie:' + i] = { type: 'movie', id: i, title: 'x', seenAt: Date.now() - i * 864e5, rating: 4, runtime: 100, addedAt: 1 };
    const neg = [], hs = new Set(); state.view = 'stats'; renderNav(); loadView(true); for (let i = 0; i < 600 && !$('#stats .tile'); i++) await new Promise(r => requestAnimationFrame(r)); const e = performance.now();
    while (performance.now() - e < 2000) { await new Promise(r => requestAnimationFrame(r)); const t = $('#stats .tile'); if (t) hs.add(t.offsetHeight); $$('#stats .tile').forEach(x => /-\d/.test(x.textContent) && neg.push(x.textContent.trim().slice(0, 30))); }
    return { neg, hs: [...hs] };
  }); check('Statistik: nie negativ, Höhe fest', !st.neg.length && st.hs.length === 1, JSON.stringify(st));
  // voller Speicher
  const voll = () => ev(() => { let n = 1e6, i = Object.keys(localStorage).length; while (n > 4) { try { localStorage.setItem('zz' + i++, 'x'.repeat(n)); } catch { n = Math.floor(n / 2); } } });
  await ev(() => { saveSeen(); localStorage.setItem('su_omdbcache', '"' + 'y'.repeat(9000) + '"'); }); await voll();
  await ev(() => { watch['movie:444'] = { type: 'movie', id: 444, title: 'z'.repeat(500), added: 1 }; saveWatch(); }); check('voll: Zwischenspeicher weicht, Merken klappt', await ev(() => !!JSON.parse(localStorage.su_watch)['movie:444'] && !$('#stVoll')));
  await voll(); await ev(() => { watch['movie:555'] = { type: 'movie', id: 555, title: 'z'.repeat(400000), added: 1 }; saveWatch(); }); await w(200); check('ganz voll: rote Meldung', await ev(() => !!$('#stVoll'))); await shot('voll');
  check('… Sicherung enthält es trotzdem', await ev(() => !!JSON.parse(JSON.parse(backupText()).data.su_watch)['movie:555']));
  const vor = await ev(() => [localStorage.su_watch, localStorage.su_seen]);
  await ev(() => { const g = JSON.parse(backupText()); g.exported = new Date(Date.now() + 1e6).toISOString(); g.data = { su_watch: '{}', su_seen: JSON.stringify(Object.fromEntries(Array.from({ length: 9000 }, (_, i) => ['movie:' + (i + 9000), { type: 'movie', id: i + 9000, title: 'Titel '.repeat(20), seenAt: 1 }]))) }; restoreBackup(JSON.stringify(g)); }); await w(500);
  const b = await p.locator('#dangerOk').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await w(2500); await p.mouse.up(); await w(800);
  check('Sicherung ohne Platz: ehrliche Meldung', await ev(() => /Nicht geladen/.test($('#dangerTitle').textContent)), await ev(() => $('#dangerTitle').textContent)); check('… und nichts verändert', JSON.stringify(vor) === JSON.stringify(await ev(() => [localStorage.su_watch, localStorage.su_seen])));
  await browser.close(); finish(errors);
})();
