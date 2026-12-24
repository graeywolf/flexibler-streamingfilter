// Ideenrunde 2 (gebaut): 🕙 fertig um, ⏳ Restzeit Serie, 📤 Teilen
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start();
  try {
    await p.evaluate(() => openDetail('movie', 603));
    await p.waitForSelector('#detail [data-act="credits"]', { timeout: 30000 });
    check('📤 Teilen: standardmäßig aus', await p.evaluate(() => !document.querySelector('[data-act="share"]')));
    await p.evaluate(() => { const c = document.querySelector('#optShare'); c.checked = true; c.dispatchEvent(new Event('change')); });
    await p.waitForSelector('[data-act="share"]', { timeout: 30000 });
    check('„fertig um“ standardmäßig aus', !/fertig\u00a0um/.test(await p.evaluate(() => document.querySelector('#detail').innerText)));
    await p.evaluate(() => { state.opts.endAt = true; return openDetail('movie', 603); }); await p.waitForTimeout(1200);
    const t = await p.evaluate(() => document.querySelector('#detail').innerText);
    check('Film: „fertig um HH:MM“ bei der Laufzeit', /136\sMin\. · fertig\u00a0um\u00a0\d\d:\d\d/.test(t), (t.match(/\d+\sMin\.[^\n]*/) || [''])[0]);
    const sh = await p.evaluate(async () => { let got = null; navigator.share = async x => { got = x; }; document.querySelector('[data-act="share"]').click(); await new Promise(r => setTimeout(r, 300)); return got; });
    check('📤 Teilen: Titel, Jahr, TMDB-Link', sh && /Matrix \(1999\)/.test(sh.text) && sh.url === 'https://www.themoviedb.org/movie/603', JSON.stringify(sh));
    const row = await p.evaluate(() => { const r = document.querySelector('.dacts').getBoundingClientRect(); return { w: r.width, sw: document.querySelector('.dacts').scrollWidth, h: r.height }; });
    check('Knopfreihe passt noch (kein Überlauf)', row.sw <= row.w + 2, JSON.stringify(row));
    await p.screenshot({ path: OUT + '/ideas3-detail.png' });
    // Serie: Breaking Bad, 3 Folgen gesehen
    await fresh(p);
    await p.evaluate(() => { progress['tv:1396'] = { eps: { 1: [1, 2, 3] } }; saveProgress(); openDetail('tv', 1396); });
    await p.waitForFunction(() => /gesehen · noch \d+/.test(document.querySelector('#detail').innerText), null, { timeout: 30000 });
    const ps = await p.evaluate(() => (document.querySelector('#detail').innerText.match(/📺 3\/\d+ gesehen[^\n]*/) || [''])[0]);
    check('Serie: Restzeit „≈ N Std.“', /noch \d+ ≈ [\d,]+ Std\./.test(ps), ps);
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
