// Ideenrunde 2: 🙈 nur Ungesehene (Person), ☆ fehlende Teile merken (Filmreihe)
const { start, fresh, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start();
  try {
    // #12 Person: Daniel Radcliffe, ein Titel als gesehen
    await p.evaluate(() => { seen['movie:671'] = { type: 'movie', id: 671, title: 'HP1', seenAt: Date.now(), rating: 0 }; state.opts.pUnseen = false; openPerson(10980); });
    await p.waitForFunction(() => personState?.infos, null, { timeout: 60000 });
    await p.evaluate(() => { const c = document.querySelector('[data-cact="alltoggle"]'); if (!c.checked) c.click(); }); await p.waitForTimeout(300);
    const a = await p.evaluate(() => !!document.querySelector('#personGrid .card[data-id="671"]'));
    await p.evaluate(() => document.querySelector('[data-cact="unseentoggle"]').click()); await p.waitForTimeout(300);
    const b = await p.evaluate(() => ({ gone: !document.querySelector('#personGrid .card[data-id="671"]'), help: document.querySelector('#credBody .help')?.textContent, opt: state.opts.pUnseen }));
    check('Person: 🙈 blendet Gesehenes aus', a && b.gone && b.opt === true && /ausgeblendet/.test(b.help), JSON.stringify(b));
    await p.evaluate(() => document.querySelector('[data-cact="unseentoggle"]').click()); await p.waitForTimeout(300);
    check('Person: Haken aus = wieder da', await p.evaluate(() => !!document.querySelector('#personGrid .card[data-id="671"]')));
    // #13 Filmreihe
    await fresh(p);
    await p.evaluate(() => { seen['movie:671'] = { type: 'movie', id: 671, title: 'HP1', seenAt: Date.now(), rating: 0 }; watch['movie:672'] = { type: 'movie', id: 672, title: 'HP2', added: 1 }; openDetail('movie', 671); });
    await p.waitForFunction(() => document.querySelector('[data-act="coll"]'), null, { timeout: 30000 });
    await p.evaluate(() => document.querySelector('[data-act="coll"]').click());
    await p.waitForSelector('[data-collmiss]', { timeout: 60000 });
    const t = await p.evaluate(() => document.querySelector('[data-collmiss]').textContent);
    check('Filmreihe: Knopf nennt 6 fehlende (8 − gesehen − gemerkt)', /6 fehlende/.test(t), t);
    await p.evaluate(() => document.querySelector('[data-collmiss]').click()); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({ n: Object.keys(watch).filter(k => watch[k].added > 1).length, btn: !!document.querySelector('[data-collmiss]'), seen1: !!watch['movie:671'] }));
    check('Filmreihe: 6 gemerkt, Knopf weg, Gesehenes nicht gemerkt', r.n === 6 && !r.btn && !r.seen1, JSON.stringify(r));
    await p.evaluate(() => $('#toast').click()); await p.waitForTimeout(1500);
    check('↶ nimmt nur die 6 wieder weg', await p.evaluate(() => Object.keys(watch).length === 1 && !!watch['movie:672']));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
