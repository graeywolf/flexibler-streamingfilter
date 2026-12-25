// Spielkonsole im Raum mit fünf Minispielen
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a), shot = n => page.locator('.room').screenshot({ path: path.join(OUT, `raum-${n}.png`) });
  const auf = async (z, wet = 'klar') => { await ev(([z, wet]) => { hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = z; state.opts.roomWetter = wet; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, [z, wet]); await w(900); };
  await auf('abend'); await shot('p3-raum'); await page.locator('.kons').click(); await w(500); check('Konsole öffnet das Menü', await ev(() => topDialog()?.id === 'ksDlg')); await page.screenshot({ path: path.join(OUT, 'raum-p3-menue.png') });
  for (const k of await ev(() => Object.keys(KS_SPIEL))) { await ev(k => ksStart(k), k); await w(900); await page.screenshot({ path: path.join(OUT, `raum-p3-${k}.png`) }); check(k + ' startet und passt', await ev(() => $('#ksBody').childElementCount > 0 && $('#ksDlg').scrollWidth <= innerWidth + 1)); await ev(() => ksMenue()); await w(200); }
  await page.click('#ksDlg [data-dclose]'); await w(300); check('Schließen führt in den Raum zurück', await ev(() => !$('#ksDlg').open && !!$('.room'))); check('Spielstände in der Sicherung', await ev(() => BACKUP_KEYS.includes('su_spiel'))); check('auch über ⓘ erreichbar', await ev(() => { GO_FN.spiele(); return $('#ksDlg').open; }));
  await page.setViewportSize({ width: 360, height: 640 }); for (const k of ['bloecke', 'minen']) { await ev(k => ksStart(k), k); await w(600); check('360 × 640: ' + k + ' passt', await ev(() => $('#ksDlg').scrollWidth <= innerWidth + 1)); await page.screenshot({ path: path.join(OUT, `raum-p3-360-${k}.png`) }); await ev(() => ksMenue()); }
  await browser.close(); finish(errors);
})();
