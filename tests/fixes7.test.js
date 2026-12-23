// Fehler aus dem Prüflauf (Lauf 7), jeder einmal nachgestellt
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 155]] });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shut = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const part = async (n, f) => { try { await f(); } catch (e) { check(n + ': Ablauf', false, e.message.split('\n')[0]); } await shut(); await w(400); };
  await part('↶', async () => {
    await ev(() => { window.__n = 0; toastUndo('Test', () => { __n++; }); toastLater(() => toast('später')); }); await w(1500); check('↶ Hintergrund-Meldung wartet', await ev(() => /Test/.test($('#toast').textContent) && undoOpen())); await p.click('#toast'); await w(700); check('↶ wirkt, danach kommt die andere', await ev(() => __n === 1 && /später/.test($('#toast').textContent)));
  });
  await part('👁', async () => {
    await ev(() => openDetail('movie', 155)); await p.waitForSelector('#detailBody [data-act="seen"]', { timeout: 30000 }); await w(500); const r0 = await ev(() => { seen['movie:155'].rating = 4; saveSeen(); return JSON.stringify(seen['movie:155']); });
    await p.click('#detailBody [data-act="seen"]'); await w(200); check('👁 weg, ↶ da', await ev(() => !seen['movie:155'] && undoOpen())); await p.click('#toast'); await w(200); check('👁 ↶ bringt Sterne und Datum zurück', await ev(() => JSON.stringify(seen['movie:155'])) === r0);
    const n0 = await ev(() => { delete seen['movie:155']; saveSeen(); refreshActs('movie:155'); return diary.length; }); await p.click('#detailBody [data-act="seen"]'); await w(300); const n1 = await ev(() => diary.length); await ev(() => $('#detailBody [data-act="seen"]').click()); check('👁 an und aus: Tagebuch wie vorher', n1 === n0 + 1 && await ev(() => diary.length) === n0, `${n0}/${n1}`);
    await shut(); await w(400); await ev(() => { watch['movie:27205'] = { type: 'movie', id: 27205, title: 'Inception', added: 1e12, lists: ['x'] }; saveWatch(); openDetail('movie', 27205); }); await p.waitForSelector('#detailBody [data-act="watch"].on', { timeout: 30000 }); await w(500); const w0 = await ev(() => JSON.stringify(watch['movie:27205'])); await p.click('#detailBody [data-act="watch"]'); await w(200); await p.click('#toast'); await w(200); check('★ ↶ bringt den Eintrag zurück', await ev(() => JSON.stringify(watch['movie:27205'])) === w0);
  });
  await part('👤', async () => {
    const name = () => ev(() => $('#credBody h2')?.textContent || ''), ready = id => p.waitForFunction(id => personState?.p?.id === id && personState.infos, id, { timeout: 40000 });
    await ev(() => openPerson(6384, true)); await ready(6384); await ev(() => openPerson(2975)); await ready(2975); await p.goBack(); await w(500); check('👤 nach Zurück gilt die gezeigte Person', await ev(() => personState.p.id === 6384), await name());
    const o = await ev(async () => { const real = window.fetch; let one = true; window.fetch = async (u, x) => { if (String(u?.url || u).includes('/person/2975?') && one) { one = false; const r = await real(u, x); await new Promise(r => setTimeout(r, 1500)); return r; } return real(u, x); }; openPerson(2975, true); await new Promise(r => setTimeout(r, 100)); $('#credDlg').close(); openPerson(6384, true); await new Promise(r => setTimeout(r, 4000)); window.fetch = real; return personState.p.id; }); check('👤 späte Antwort überschreibt nichts', o === 6384, String(o));
  });
  await part('⎋', async () => {
    await ev(() => openDetail('movie', 603)); await p.waitForSelector('#detailBody [data-act="seen"]', { timeout: 30000 }); await w(400); await p.mouse.click(200, 400); await ev(() => openDetail('movie', 604)); await w(1500); await p.keyboard.press('Escape'); await w(1200); check('⎋ einen Schritt zurück', await ev(() => $('#detail').open && detailKey === 'movie:603'), await ev(() => detailKey + $('#detail').open));
  });
  await part('👀', async () => {
    await ev(() => scrollTo(0, 0)); const c = await p.context().newCDPSession(p), T = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
    await T('touchStart', [[200, 520]]); for (let y = 530; y < 700; y += 15) { await T('touchMove', [[200, y]]); await w(16); } check('👀 gezogen', await ev(() => document.body.style.transform !== '')); await T('touchStart', [[200, 700], [280, 700]]); await T('touchEnd', []); await w(900); check('👀 zweiter Finger: Seite wieder gerade', await ev(() => document.body.style.transform === '' && !document.querySelector('.eyes')));
  });
  await part('🌲', async () => { await ev(() => { state.opts.gladeArt = 'glade'; openGlade('tag'); }); await w(400); await p.keyboard.press('Enter'); await w(2500); check('🌲 Enter öffnet die App', await ev(() => !$('#gladeDlg').open)); });
  await browser.close(); finish(errors);
})();
