// Staffel-Fäden: bei angefangenen Serien nur bis zur eigenen Staffel, „Rest zeigen“ gegen Verraten
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), auf = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openStafFaden(4614); }); await p.waitForFunction(() => document.querySelector('#fsW .fsr'), null, { timeout: 60000 }); await w(300); };
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await p.setViewportSize({ width: 360, height: 740 });
  await auf(); const voll = await ev(() => document.querySelectorAll('.fsr').length); check('Nicht angefangen: alle Staffeln, kein Knopf', voll > 20 && await ev(() => !$('[data-fsr]')), String(voll));
  await ev(() => { progress['tv:4614'] = { type: 'tv', id: 4614, title: 'Navy CIS', eps: { 1: [1, 2], 2: [1], 5: [1, 2, 3] }, updated: Date.now() }; });
  await auf(); check('In Staffel 5: nur fünf Staffeln', await ev(() => document.querySelectorAll('.fsr').length === 5)); check('Wer in Staffel 5 geht, wird nicht verraten', await ev(() => !/geht/.test([...document.querySelectorAll('.fsr')].pop().textContent)));
  check('Hinweis und Knopf ohne Seitenscrollen', await ev(() => /bis dahin/.test($('#fsB').textContent) && /Rest zeigen \(\d+/.test($('[data-fsr]').textContent) && $('#fsB').scrollWidth <= innerWidth)); await w(1500); await p.screenshot({ path: path.join(OUT, 'v488fs-bis5.png') });
    await p.locator('.fsg').first().click(); await w(200); check('Zahl der Folgen auch nur bis dahin', await ev(() => { const n = +$('#fsB .note').textContent.match(/(\d+) Folge/)[1], v = FS.voll.people.find(x => x.id === FS.sel.p).total; return n > 0 && n < v; })); await p.click('[data-fsx]');
  await p.click('[data-fsr]'); await w(300); check('Rest zeigen: alles da', await ev(v => document.querySelectorAll('.fsr').length === v, voll)); await p.click('[data-fsr]'); await w(300); check('Und wieder zurück', await ev(() => document.querySelectorAll('.fsr').length === 5));
  await ev(() => { progress['tv:4614'].eps = { 1: [1] }; }); await auf(); check('Nur Staffel 1: läuft ohne Fehler', await ev(() => document.querySelectorAll('.fsr').length === 1 && document.querySelectorAll('.fsg').length > 2));
  await ev(() => { delete progress['tv:4614']; }); await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
