// Vibrationsmuster je Bedeutung, Probe in den Einstellungen
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t); await p.setViewportSize({ width: 360, height: 740 });
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); window.VV = []; Object.defineProperty(navigator, 'vibrate', { value: x => { VV.push(JSON.stringify(x)); return true; }, configurable: true }); state.opts.haptics = true; });
  check('Alle Muster sind verschieden', await ev(() => new Set(Object.values(VIB).map(x => JSON.stringify(x[2]))).size === Object.keys(VIB).length));
  await ev(() => openDetail('movie', 27205)); await p.waitForSelector('#detailBody [data-act="watch"]', { timeout: 20000 }); await w(600); const hat = k => ev(k => VV.includes(JSON.stringify(VIB[k][2])), k);
  await ev(() => { VV.length = 0; }); await p.click('#detailBody [data-act="watch"]'); await w(200); check('Merken: eigenes Muster', await hat('merk') && !await hat('gesehen'));
  await ev(() => { VV.length = 0; }); await p.click('#detailBody [data-act="watch"]'); await w(300); check('Entmerken: kein Merk-Muster', !await hat('merk')); await ev(() => $('#toast').click()); await w(200); check('↶ hat ein eigenes Muster', await hat('zurueck') && await ev(() => !!watch['movie:27205']));
  await ev(() => { VV.length = 0; toastAct('Probe', 'Los', () => {}); $('#toast').click(); }); check('Andere Meldungsknöpfe: kein Rückgängig-Muster', !await hat('zurueck'));
  await ev(() => { VV.length = 0; }); await p.click('#detailBody [data-act="seen"]'); await w(300); check('Gesehen: eigenes Muster', await hat('gesehen'));
  await ev(() => { state.opts.haptics = false; VV.length = 0; vib('weg'); }); check('Vibration aus: still', await ev(() => !VV.length));
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openSettings(); let e = $('#vibD'); for (let d = e.parentElement; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true; e.open = true; }); await w(500);
  check('⚙ zeigt alle Muster ohne Seitenscrollen', await ev(() => $$('#vibL [data-vib]').length === Object.keys(VIB).length && $('#vibL').scrollWidth <= $('#vibL').clientWidth));
  await p.click('[data-vib="erfolg"]'); check('Probe vibriert auch bei ausgeschalteter Vibration und lässt den Schalter in Ruhe', await hat('erfolg') && await ev(() => state.opts.haptics === false));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
