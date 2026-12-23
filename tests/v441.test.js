// v4.41: Erfolge & Raum als dritte Seite im Reiter 👤/🃏/🏆
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({ seen: [['movie', 603]] }), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a), shot = n => page.screenshot({ path: path.join(OUT, 'v441-' + n + '.png') });
  await ev(() => { hideToast(); }); const tab = async () => { await page.click('#tabPeople'); await w(700); return ev(() => [pMode(), $('#tabPeople .on').textContent, !!$('#grid .achg'), $('#peopleSearch').hidden].join()); };
  const f = [await tab(), await tab(), await tab()]; check('dreimal antippen: 👤, 🃏, 🏆', f[0] === 'p,👤,false,false' && f[1] === 'c,🃏,false,true' && f[2] === 'r,🏆,true,true', f.join(' | ')); await w(3000); await shot('erfolge');
  check('alte Knöpfe sind weg', await ev(() => !$('.achb')));
  await page.click('[data-ach="ticket"]'); await w(500); await shot('gross');
  check('großes Fundstück liegt über der ganzen Seite', await ev(() => [[20, 20], [innerWidth / 2, 60], [20, innerHeight - 20]].every(([x, y]) => !!document.elementFromPoint(x, y)?.closest('.achbig')))); await page.click('[data-achzu]');
  await page.click('#grid [data-rt="r"]'); await w(900); await shot('raum'); await ev(() => scrollTo({ top: 200, behavior: 'instant' })); await w(600); const y0 = await ev(() => scrollY); await page.click('#grid [data-petset="katze"]'); await w(300);
  check('Raum auf der Seite: Figur wählen, Position bleibt', y0 > 50 && await ev(y => state.opts.pet === 'katze' && Math.abs(scrollY - y) < 3 && !!$('#grid .room canvas'), y0)); check('nichts breiter als der Bildschirm', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const laeuft = () => ev(async () => { let n = 0; const k = SCR.tv.k, o = TV[k]; TV[k] = (...x) => { n++; o(...x); }; await new Promise(r => setTimeout(r, 500)); TV[k] = o; return n; });
  const an = await laeuft(); await ev(() => openSettings()); await w(200); const zu = await laeuft(); check('Fernseher läuft, pausiert unter Fenstern', an > 1 && zu === 0, an + ' / ' + zu); await ev(() => topDialog().close()); await w(500);
  await ev(() => openRoom('a')); await w(400); check('Fenster darüber: nur eine Fassung im Dokument', await ev(() => $('#roomDlg').open && $$('.achg').length === 1 && !!$('#roomBody .achg'))); await ev(() => $('#roomDlg').close()); await w(400); check('danach ist die Seite wieder da', await ev(() => !!$('#grid .achg') && !$('#roomBody .achg')));
  await ev(() => { state.view = 'watch'; renderNav(); loadView(true); }); await w(500); await page.goBack(); await w(700); check('Zurück führt wieder zu den Erfolgen', await ev(() => pMode() === 'r' && state.view === 'people' && !!$('#grid .achg')));
  check('viertes Mal: wieder Personen', (await tab()).startsWith('p,👤,false'));
  check('Karten einer Person öffnen Karten, nicht Erfolge', await ev(() => { pSet('r'); cardsOf('Test'); return pMode() === 'c'; }));
  await ev(() => { GO.raum(); renderNav(); loadView(true); }); await w(500); check('Sprung aus der Übersicht: Raum', await ev(() => !!$('#grid .room') && !topDialog())); 
  await ev(() => { pSet('p'); renderNav(); loadView(true); const a = ach(); a.n = ['ticket']; store.set('su_ach', a); achBadge(); }); const pu = await ev(() => $('#tabPeople').lastElementChild.classList.contains('neu')); await ev(() => { GO.room(); renderNav(); loadView(true); }); await w(500); check('Punkt bei neuen Erfolgen, danach weg', pu && await ev(() => !$('#tabPeople .neu')));
  await ev(() => { state.opts.tidy = true; renderNav(); }); await w(300); await shot('leiste'); await page.click('[data-sub="c"]'); await w(400); const c = await ev(() => pMode()); await page.click('[data-sub="r"]'); await w(400);
  check('Übersichtlich-Modus: drei Knöpfe passen', c === 'c' && await ev(() => pMode() === 'r' && $$('#subTabs button').length === 3 && [...$$('#subTabs button')].every(b => b.scrollWidth <= b.clientWidth + 1)));
  await browser.close(); finish(errors);
})();
