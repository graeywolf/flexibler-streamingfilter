// Tarif-Steckbrief je Dienst
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a);
  const T = require('../daten/tarife.json');
  check('Daten: jeder Tarif hat Name und Preis, jeder Dienst eine Quelle', Object.values(T.d).every(o => /^https:/.test(o.q) && o.t.length && o.t.every(t => t.n && t.p >= 0)) && Object.keys(T.d).length >= 10);
  check('Schlüssel passen zu den Diensten', await ev(k => ['Netflix', 'Amazon Prime Video', 'Disney Plus', 'HBO Max', 'WOW', 'Paramount Plus', 'RTL+', 'Joyn', 'Apple TV+', 'Crunchyroll', 'MUBI'].filter(n => !k.includes(pkey(n))).join(), Object.keys(T.d)) === '');
  for (const b of [360, 412]) {
    await page.setViewportSize({ width: b, height: 850 }); await ev(() => { state.view = 'worth'; renderNav(); loadView(true); }); await page.waitForFunction(() => groupByKey(state.opts.worthProv)); await ev(() => { state.opts.worthProv = state.groups?.find?.(g => /netflix/i.test(g.name))?.key || state.opts.worthProv; renderNav(); });
    check(`${b}px: Knopf sichtbar, nichts läuft über`, await ev(() => { const r = $('#tfBtn').getBoundingClientRect(), i = $('#worthInfoBtn').getBoundingClientRect(); return r.width > 40 && i.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; }));
    await page.click('#tfBtn'); await page.waitForSelector('.tft'); await w(500); await page.screenshot({ path: path.join(OUT, `tf-${b}.png`) });
    check(`${b}px: Fenster passt in die Breite`, await ev(() => $('#tfDlg').scrollWidth <= $('#tfDlg').clientWidth + 1)); await ev(() => $('#tfDlg').close()); await w(300);
  }
  await ev(() => tfAuf({ name: 'HBO Max' })); await page.waitForSelector('.tft'); check('Download blau, Ankündigung oder neuer Preis', await ev(() => $$('.tft').length === 3 && $$('.tft.dl').length === 2 && /12,99/.test($('#tfB').textContent))); await w(400); await page.screenshot({ path: path.join(OUT, 'tf-hbo.png') });
  await ev(() => { window.heuteAlt = TF.stand; TF.stand = '2020-01-01'; return tfAuf({ name: 'Netflix' }); }); check('alter Stand: Hinweis', await ev(() => /Kann veraltet sein/.test($('#tfB').textContent)));
  await ev(() => tfAuf({ name: 'Unbekannt' })); check('ohne Eintrag: ehrlicher Satz', await ev(() => /noch keine Tarife/.test($('#tfB').textContent))); await ev(() => { TF.stand = heuteAlt; $('#tfDlg').close(); }); await w(300);
  await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await page.waitForSelector('#provBar [data-gkey]:not(.pfree)'); await w(600);
  const vor = await ev(() => JSON.stringify(state.psel)), r = await ev(() => { const r = $('#provBar [data-gkey]:not(.pfree)').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await page.mouse.move(...r); await page.mouse.down(); await w(800); await page.mouse.up(); await w(500); check('Dienst lange drücken: Tarife, Filter bleibt', await ev(v => topDialog()?.id === 'tfDlg' && /1× tippen/.test($('#tfB').textContent) && JSON.stringify(state.psel) === v, vor));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
