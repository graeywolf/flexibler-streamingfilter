// ⏳ Tempo: Gesehen-Liste mit 600 Titeln (Zeit bis zur ersten Anzeige, Anzahl Kacheln im DOM, Nachladen beim Scrollen)
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start();
  try {
    const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const r = await p.evaluate(async () => {
      const ids = [550, 680, 13, 155, 278, 238, 424, 129, 497, 389];
      for (let i = 0; i < 600; i++) { const id = 100000 + i; seen[keyOf('movie', id)] = { type: 'movie', id, title: 'Testfilm ' + i, year: '2000', poster: ['/rr7E0NoGKxvbkb89eR1GwfoYjpA.jpg', '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg'][i % 2] + '?' + i, seenAt: Date.now() - i * 864e5, genreIds: [], minutes: 100 }; }
      state.view = 'seen'; const t0 = performance.now(); await loadSeen(); const t1 = performance.now();
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); const t2 = performance.now();
      return { js: Math.round(t1 - t0), paint: Math.round(t2 - t0), cards: document.querySelectorAll('#grid .card').length, imgs: performance.getEntriesByType('resource').filter(e => /image\.tmdb\.org.*\?\d/.test(e.name)).length };
    });
    await p.waitForTimeout(1500); r.imgs = await p.evaluate(() => performance.getEntriesByType('resource').filter(e => /image\.tmdb\.org.*\?\d/.test(e.name)).length);
    console.log('MESSUNG', JSON.stringify(r));
    check('Gesehen: erste Anzeige', r.cards > 0, `${r.cards} Kacheln, ${r.paint} ms`);
    if (r.cards < 600) {
      for (let i = 0; i < 30; i++) { await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(150); }
      const n = await p.evaluate(() => document.querySelectorAll('#grid .card').length);
      check('Nachladen beim Scrollen bis alle da', n === 600, String(n));
    }
    const y0 = await p.evaluate(async () => { scrollTo(0, 4000); await new Promise(r => setTimeout(r, 300)); const y = scrollY; await loadSeen(); await new Promise(r => setTimeout(r, 100)); return [y, scrollY, document.querySelectorAll('#grid > .card').length]; });
    check('Neuzeichnen behält Scrollposition', y0[0] > 1000 && Math.abs(y0[1] - y0[0]) < 50, JSON.stringify(y0));
    await p.evaluate(() => { scrollTo(0, 0); state.lsq = ''; loadSeen(); }); await p.waitForTimeout(500);
    await p.evaluate(() => { state.lsq = 'Testfilm 599'; applyLs(); });
    check('Listen-Suche findet auch noch nicht geladene Titel', await p.evaluate(() => [...document.querySelectorAll('#grid > .card')].filter(c => !c.hidden).length === 1));
    await p.evaluate(() => { state.lsq = ''; applyLs(); });
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
