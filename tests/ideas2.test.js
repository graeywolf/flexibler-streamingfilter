// Ideenrunde 2: 🙈 nur Ungesehene (Person), ☆ fehlende Teile merken (Filmreihe)
const { start, fresh, check, finish, OUT } = require('./lib');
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
    await p.evaluate(() => $('#dTabs [data-dtab="r"]').click());
    await p.waitForSelector('[data-collmiss]', { timeout: 60000 });
    const t = await p.evaluate(() => document.querySelector('[data-collmiss]').textContent);
    check('Filmreihe: Knopf nennt 6 fehlende (8 − gesehen − gemerkt)', /6 fehlende/.test(t), t);
    await p.evaluate(() => document.querySelector('[data-collmiss]').click()); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({ n: Object.keys(watch).filter(k => watch[k].added > 1).length, btn: !!document.querySelector('[data-collmiss]'), seen1: !!watch['movie:671'] }));
    check('Filmreihe: 6 gemerkt, Knopf weg, Gesehenes nicht gemerkt', r.n === 6 && !r.btn && !r.seen1, JSON.stringify(r));
    await p.click('#toast', { timeout: 5000 }); await p.waitForTimeout(1500);
    check('↶ nimmt nur die 6 wieder weg', await p.evaluate(() => Object.keys(watch).length === 1 && !!watch['movie:672']));
    // Universum-Einträge (Wikidata) haben keinen Titel → werden vor dem Merken geladen
    const wd = await p.evaluate(async () => { await merkMissing([{ type: 'movie', id: 603, date: '1999-03-31' }]); return watch['movie:603']; });
    check('Ohne Titel (Wikidata): Grunddaten werden geladen', wd && /Matrix/.test(wd.title) && wd.poster, JSON.stringify(wd));
    // #14 Studio: Beliebt / Neueste (A24)
    await fresh(p);
    await p.evaluate(() => { state.opts.moreMine = false; state.opts.studioSort = 'pop'; saveOpts(); state.studio = { kind: 'company', id: 41077, name: 'A24' }; state.view = 'more'; state.more = 'studio'; renderNav(); loadView(true); });
    await p.waitForFunction(() => document.querySelectorAll('#grid .card').length >= 10, null, { timeout: 60000 });
    check('Studio: Sortier-Knopf da (Beliebt)', await p.evaluate(() => !$('#studioSort').hidden && /Beliebt/.test($('#studioSort').textContent)));
    await p.click('#studioSort');
    await p.waitForFunction(() => /Neueste/.test($('#studioSort').textContent) && document.querySelectorAll('#grid .card').length >= 10, null, { timeout: 60000 }); await p.waitForTimeout(1500);
    const ds = await p.evaluate(() => [...document.querySelectorAll('#grid .card')].slice(0, 15).map(c => itemCache.get(keyOf(c.dataset.type, c.dataset.id))?.date || ''));
    const sorted = ds.every((d, i) => !i || d <= ds[i - 1]), td = new Date().toISOString().slice(0, 10);
    check('Studio: Neueste = absteigend nach Datum, nichts aus der Zukunft', sorted && ds.every(d => d && d <= td), ds.slice(0, 5).join(','));
    // #15 Würfel ohne Wiederholung
    await fresh(p);
    await p.evaluate(() => { state.opts.showAll = true; state.opts.rndTime = 0; saveOpts(); openRandom(); });
    const ids = [];
    for (let i = 0; i < 4; i++) {
      if (i) await p.click('#rndGo');
      await p.waitForFunction(() => !$('#rndResult').classList.contains('busy') && $('#rndResult .card'), null, { timeout: 90000 });
      ids.push(...await p.evaluate(() => [...document.querySelectorAll('#rndResult .card')].map(c => c.dataset.type + c.dataset.id)));
    }
    check('Würfel: 4× würfeln ohne Doppelte', ids.length >= 8 && new Set(ids).size === ids.length, ids.length + ' Titel, ' + new Set(ids).size + ' verschieden');
    await p.evaluate(() => $('#rndDlg').close());
    // #16 Ähnliche Titel: 🌐 Alle
    await p.evaluate(() => { state.opts.recAll = false; state.opts.showAll = false; saveOpts(); openDetail('movie', 603); });
    await p.waitForSelector('[data-act="recs"]', { state: 'attached', timeout: 30000 }); await p.evaluate(() => dTabAuf($('#recBox'))); await p.click('[data-act="recs"]');
    await p.waitForSelector('[data-recall]', { timeout: 60000 });
    const r1 = await p.evaluate(() => ({ n: document.querySelectorAll('#recBox .card').length, dim: document.querySelectorAll('#recBox .card.dim').length }));
    await p.click('#recBox label.tog'); await p.waitForFunction(() => document.querySelector('[data-recall]')?.checked, null, { timeout: 60000 }); await p.waitForTimeout(500);
    const r2 = await p.evaluate(() => ({ n: document.querySelectorAll('#recBox .card').length, dim: document.querySelectorAll('#recBox .card.dim').length, opt: state.opts.recAll }));
    check('Ähnliche: Standard nur eigene, 🌐 Alle zeigt mehr (fremde abgedunkelt)', r1.dim === 0 && r2.n > r1.n && r2.dim > 0 && r2.opt === true, JSON.stringify([r1, r2]));
    await p.screenshot({ path: OUT + '/recs-all.png' });
    const tv = await p.evaluate(async () => { toast('Test-Meldung'); $('#detail').close(); await new Promise(r => setTimeout(r, 200)); const t = $('#toast'); return { open: t.matches(':popover-open'), h: t.offsetHeight, inDlg: !!t.closest('dialog:not([open])') }; });
    check('Meldung bleibt sichtbar, wenn ihr Fenster schließt', tv.open && tv.h > 0 && !tv.inDlg, JSON.stringify(tv));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
