// Verlauf: schnelles Schließen und Öffnen von Fenstern darf die App nie verlassen, „Zurück“ schließt genau ein Fenster
const { start, check, finish, BASE } = require('./lib');
(async () => {
  const { browser, ctx, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a); await w(800);
  const q = await ctx.newCDPSession(p); await q.send('Emulation.setCPUThrottlingRate', { rate: 3 }); let weg = 0; p.on('framenavigated', f => { if (f === p.mainFrame() && !f.url().startsWith(BASE)) weg++; });
  await ev(() => { window.HIER = 1; }); let n = 0;
  try { for (const pause of [0, 1, 2, 3, 5, 8, 12, 20, 35, 60]) for (let i = 0; i < 6; i++, n++) { await ev(async z => { const D = [$('#settings'), $('#helpDlg')], a = D[0].open ? D[0] : D[1], b = a === D[0] ? D[1] : D[0]; if (a.open) a.close(); await new Promise(r => setTimeout(r, z)); b.showModal(); }, pause); await w(i % 2 ? 0 : 40); } } catch (e) { weg++; }
  await w(1800); const da = await ev(() => window.HIER === 1).catch(() => false); check('60 schnelle Wechsel: App bleibt offen', da && !weg, `${n} Wechsel, ${weg}× weg`); if (!da) { await browser.close(); return finish(errors); }
  check('danach ist genau ein Fenster offen', await ev(() => openDialogs().length === 1)); await p.goBack({ timeout: 3000 }).catch(() => {}); await w(500); check('Zurück schließt es, App bleibt', await ev(() => window.HIER === 1 && !openDialogs().length).catch(() => false));
  await ev(() => $('#settings').showModal()); await w(400); await ev(() => $('#helpDlg').showModal()); await w(400); await ev(() => history.back()); await w(500); check('zwei Fenster: Zurück schließt nur das obere', await ev(() => $('#settings').open && !$('#helpDlg').open)); await ev(() => history.back()); await w(500); check('nochmal: auch das untere', await ev(() => !openDialogs().length && window.HIER === 1).catch(() => false));
  await ev(() => { state.view = 'watch'; renderNav(); loadView(true); }); await w(500); await ev(() => $('#settings').showModal()); await w(400); await ev(() => $('#settings').close()); await w(500); await ev(() => history.back()); await w(600); check('Zurück geht zum vorigen Reiter', await ev(() => state.view === 'discover'));
  await browser.close(); finish(errors);
})();
