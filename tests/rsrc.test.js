// Bewertungsquelle: nur noch in der Karriere-Kurve wählbar, im Titel-Fenster keine Umrandung
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ omdb: true });
  try {
    await p.evaluate(() => { state.opts.careerSrc = 'imdb'; saveOpts(); openDetail('movie', 550); });
    await p.waitForFunction(() => /🍅/.test(document.querySelector('#dRatings')?.textContent || ''), null, { timeout: 30000 });
    check('Titel-Fenster: keine umrandete Quelle', await p.evaluate(() => !document.querySelector('#dRatings .rpref, #dRatings [data-rsrc]')));
    check('Reihenfolge TMDB, IMDb, 🍅', await p.evaluate(() => /TMDB.*IMDb.*🍅/s.test(document.querySelector('#dRatings').textContent)));
    await p.evaluate(() => document.querySelector('#dRatings span').click());
    check('Antippen ändert die Karriere-Quelle nicht', await p.evaluate(() => state.opts.careerSrc === 'imdb' && crSrc() === 'imdb'));
    await p.screenshot({ path: OUT + '/rsrc.png' });
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
