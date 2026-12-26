// Gemerkter Titel ohne Netz
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a);
  await ev(async () => { await titleDetails('tv', 1396, true); await titleProviders('tv', 1396, true).catch(() => {}); const x = Object.assign(norm(detailCache.get('tv:1396'), 'tv'), { type: 'tv' }); watch['tv:1396'] = { ...record(x), added: Date.now(), memo: 'Tipp vom Nachbarn' }; wlPut('tv:1396', detailCache.get('tv:1396'));
    watch['movie:603'] = { type: 'movie', id: 603, title: 'Matrix', year: '1999', poster: null, added: Date.now() }; seen['movie:603'] = { ...watch['movie:603'], rating: 4.5, seenAt: Date.now(), genreNames: ['Action'], minutes: 136 }; detailCache.clear(); providerCache.clear(); recent = {}; itemCache.clear(); });
  await page.route('**/api.themoviedb.org/**', r => r.abort()); await page.context().setOffline(true); await w(200);
  await ev(() => openDetail('tv', 1396)); await page.waitForSelector('.onetz'); await page.screenshot({ path: path.join(OUT, 'on-serie.png') });
  check('Serie: Titel, Genre, Zettel, Inhalt vom Handy', await ev(() => { const t = $('#detailBody').textContent; return /Breaking Bad/.test(t) && /Drama/.test(t) && /Tipp vom Nachbarn/.test(t) && /auf der Merkliste/.test(t) && t.length > 350; }), await ev(() => $('#detailBody').textContent.slice(0, 200)));
  await ev(() => openDetail('movie', 603)); await page.waitForFunction(() => /Matrix/.test($('.onetz')?.textContent)); check('Film: nur Grunddaten, trotzdem brauchbar', await ev(() => /136 Min\..*4,5 ★/s.test($('.onetz').textContent)));
  await ev(() => openDetail('movie', 11)); await page.waitForFunction(() => /offline/.test($('#detailBody').textContent)); check('Unbekannter Titel: Hinweis und Knopf zum Wiederholen', await ev(() => !$('.onetz h2') && !!$('[data-onetz]')));
  await ev(() => openDetail('movie', 603)); await page.waitForSelector('.onetz'); await page.unroute('**/api.themoviedb.org/**'); await page.context().setOffline(false); await page.waitForSelector('#detailBody [data-act="seen"]', { timeout: 20000 }); check('Netz wieder da: Fenster lädt von selbst nach', await ev(() => !$('.onetz')));
  await browser.close(); finish(errors.filter(e => !/ERR_INTERNET|Failed to load/.test(e)));
})().catch(e => { console.error(e.message); process.exit(1); });
