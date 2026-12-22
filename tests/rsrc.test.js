// 🍅 Bewertungsquelle im Titel-Fenster: vorn + umrandet, antippen wählt – gleiche Einstellung wie Karriere-Kurve
const fs = require('fs');
const { start, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start({ omdb: true });
  try {
    await p.evaluate(() => { state.opts.careerSrc = 'tmdb'; saveOpts(); openDetail('movie', 550); });
    await p.waitForSelector('#dRatings [data-rsrc="rt"]', { timeout: 30000 });
    check('TMDB vorgewählt + umrandet', await p.evaluate(() => document.querySelector('#dRatings .rpref')?.dataset.rsrc === 'tmdb'));
    await p.click('#dRatings [data-rsrc="rt"]'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => ({ pref: document.querySelector('#dRatings .rpref')?.dataset.rsrc, order: document.querySelector('#dRatings [data-rsrc="rt"]').style.order, opt: state.opts.careerSrc, cr: crSrc() }));
    check('🍅 antippen = Quelle 🍅, steht vorn', r.pref === 'rt' && r.order === '-1', JSON.stringify(r));
    check('gleiche Einstellung wie Karriere-Kurve', r.opt === 'rt' && r.cr === 'rt');
    await p.screenshot({ path: OUT + '/rsrc.png', clip: { x: 0, y: 0, width: 412, height: 520 } });
    await p.evaluate(() => { const o = state.opts; o.careerSrc = 'imdb'; saveOpts(); ratingsFit(); });
    check('Änderung von außen (Karriere) wirkt im Titel-Fenster', await p.evaluate(() => document.querySelector('#dRatings .rpref')?.dataset.rsrc === 'imdb'));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
