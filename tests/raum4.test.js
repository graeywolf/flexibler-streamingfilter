// Raum wächst mit den Stufen (braucht Erfolge mit Stufen)
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a), shot = n => page.locator('.room').screenshot({ path: path.join(OUT, `raum-${n}.png`) });
  const auf = async (z, wet = 'klar') => { await ev(([z, wet]) => { hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = z; state.opts.roomWetter = wet; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, [z, wet]); await w(900); };
  await ev(() => { localStorage.setItem('su_ach', JSON.stringify({ d: {}, l: {}, p: 0, n: [], s: 5 })); });   // nachts kommt „mond“ von selbst dazu, deshalb hier ohne Vorrat
  await auf('tag'); check('am Anfang noch leer', await ev(() => !$('.deko, .rahm, .lava'))); await page.locator('.fxst', { hasText: 'Dazugekommen' }).screenshot({ path: path.join(OUT, 'raum-p4-wahl.png') });
  await ev(() => { const a = ach(); ACH.forEach(([id]) => { a.d[id] = 1; }); store.set('su_ach', a); renderRoom(); }); check('24 Stufen: Lichterkette, Lavalampe und Teppich sind da, Sterne nicht', await ev(() => !!$('.kette') && !!$('.lava') && raumFrei('teppich') && !raumFrei('sterne')));
  await ev(() => { seen['movie:603'] = { id: 603, type: 'movie', title: 'Matrix', poster: '/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg', rating: 10 }; renderRoom(); }); await page.click('[data-rdeko="alles"]'); check('„Alles zeigen“ gibt alles frei', await ev(() => !!$('.dst') && !!$('.rahm'))); await page.click('[data-rtep="rot"]'); check('Teppich färbbar', await ev(() => !!$('.tep')));
  for (const [z, q] of [['tag', 'regen'], ['morgen', 'klar'], ['abend', 'nebel'], ['nacht', 'klar']]) { await auf(z, q); await shot('p4-' + z); }
  await page.click('.lsteh'); await w(400); await shot('p4-lampe-aus'); check('Lampen und Fernseher bleiben antippbar', await ev(() => { const h = s => { const r = $(s).getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest(s); }; return !!h('[data-scr="tv"]') && !!h('.lkopf') && !!h('.rahm'); }));
  await page.click('[data-rdeko="kette"]'); check('Einzelnes abschaltbar', await ev(() => !$('.kette') && !!$('.lava'))); check('nichts breiter', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));
  check('Umbau-Schild ist weg', await ev(() => !$('.schild'))); check('steht in ⓘ', await ev(() => /Raum wächst mit/.test(allAtGlanceHTML())));
  await ev(() => { state.opts.raumAus = {}; renderRoom(); }); await page.setViewportSize({ width: 360, height: 740 }); await auf('nacht'); await shot('p4-360'); check('360 px: nichts breiter, alle Knöpfe im Bild', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1 && $$('[data-rdeko], [data-rtep], .rahm').length === 12 && $$('[data-rdeko], [data-rtep], .rahm').every(b => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && b.scrollWidth <= b.clientWidth + 1; })));
  await page.locator('.fxst', { hasText: 'Dazugekommen' }).screenshot({ path: path.join(OUT, 'raum-p4-360-wahl.png') });
  await browser.close(); finish(errors);
})();
