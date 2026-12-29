// 🔍 Suche ist nach einem Reiterwechsel leer, die Zurück-Geste holt sie wieder
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const ev = (f, a) => p.evaluate(f, a), tab = v => ev(v => document.querySelector(`#tabs [data-view="${v}"]`).click(), v);
  const bis = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).then(() => true, () => false);
  await ev(() => openDialogs().forEach(d => d.close())); await bis(() => document.querySelector('#grid .card'));
  const suche = async t => { await ev(() => $('#btnSearch').click()); await p.fill('#search', t); return bis(t => state.query === t && document.querySelector('#grid .card'), t); };

  check('Suche läuft', await suche('matrix'));
  await tab('watch'); await bis(() => state.view === 'watch'); await tab('discover');
  check('nach Reiterwechsel leer und zugeklappt', await ev(() => state.view === 'discover' && !state.query && !$('#search').value && !state.searchOpen && $('#searchBox').hidden && !$('#btnSearch').hidden));
  check('wieder normale Titel', await bis(() => document.querySelectorAll('#grid .card').length > 6 && !/matrix/i.test(document.querySelector('#grid .card').textContent)));

  await suche('matrix'); await tab('watch'); await bis(() => state.view === 'watch'); await ev(() => history.back());
  check('Zurück-Geste holt die Suche wieder', await bis(() => state.view === 'discover' && state.query === 'matrix' && $('#search').value === 'matrix' && !$('#searchBox').hidden));
  await ev(() => $('#searchClose').click());

  await ev(() => { state.mf = [{ key: 't1', ic: '🏷', n: 'Test', m: 1 }]; state.searchOpen = true; renderNav(); }); await tab('watch'); await tab('discover');
  check('Merkmale sind auch weg', await ev(() => state.mf.length === 0));

  await suche('matrix'); await ev(() => { $('#search').value = 'matrix re'; $('#search').dispatchEvent(new Event('input', { bubbles: true })); }); await tab('watch'); await p.waitForTimeout(900);
  check('angefangenes Tippen kommt nicht nach', await ev(() => state.view === 'watch' && !state.query));

  await tab('discover'); await ev(() => { state.type = 'tv'; state.opts.land = 'GB'; renderNav(); }); await tab('watch'); await tab('discover');
  check('Filter bleiben stehen', await ev(() => state.type === 'tv' && state.opts.land === 'GB')); await ev(() => { state.type = 'all'; state.opts.land = undefined; saveOpts(); renderNav(); });

  await tab('people'); await bis(() => state.view === 'people' && !$('#peopleSearch').hidden); await p.fill('#peopleSearch', 'keanu'); check('Personensuche läuft', await bis(() => state.pquery === 'keanu'));
  await tab('watch'); await tab('people');
  check('Personensuche nach Reiterwechsel leer', await ev(() => !state.pquery && !$('#peopleSearch').value));
  await p.fill('#peopleSearch', 'keanu'); await bis(() => state.pquery === 'keanu'); await tab('watch'); await ev(() => history.back());
  check('Zurück-Geste holt die Personensuche wieder', await bis(() => state.view === 'people' && state.pquery === 'keanu' && $('#peopleSearch').value === 'keanu'));

  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
