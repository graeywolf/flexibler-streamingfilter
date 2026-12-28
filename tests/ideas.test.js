// Ideenrunde: 📋 Rad aus eigener Liste, 📅 Kalender „Heute“ + Tag antippen
const { start, fresh, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start();
  try {
    await p.evaluate(() => {
      const mk = (id, l) => { watch[keyOf('movie', id)] = { type: 'movie', id, title: 'W' + id, year: '2000', added: Date.now(), lists: l }; };
      lists.push({ id: 'lx', name: 'Gruselig' }); [11, 12, 13].forEach(id => mk(id, ['lx'])); [14, 15, 16, 17].forEach(id => mk(id, []));
      state.opts.showAll = true; state.opts.wheel = { type: "all", n: 8 }; saveOpts();
    });
    await p.evaluate(() => openWheel()); await p.waitForTimeout(2500);
    check('Rad: Listen-Auswahl da', await p.evaluate(() => !!$('#whList')));
    await p.evaluate(() => { const s = $('#whList'); s.value = 'lx'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(300);
    const ids = await p.evaluate(() => wheel.items.map(w => w.id).sort());
    check('Rad: nur Titel der Liste', JSON.stringify(ids) === '[11,12,13]', JSON.stringify(ids));
    await p.evaluate(() => { const s = $('#whList'); s.value = ''; s.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(300);
    check('Rad: ganze Merkliste wieder', await p.evaluate(() => wheel.items.length === 7));
    await fresh(p);
    await p.evaluate(() => { const d = new Date(); d.setMonth(d.getMonth() + 1, 15); calEntries.push({ id: 'c1', date: isoD(d), title: 'Testtermin', note: '' }); });
    await p.evaluate(() => openCalendar()); await p.waitForTimeout(1500);
    check('Kalender: Heute-Knopf im aktuellen Monat versteckt', await p.evaluate(() => $('#calToday').hidden));
    await p.click('#calNext'); await p.waitForTimeout(300);
    check('Kalender: nach Blättern Heute-Knopf sichtbar', await p.evaluate(() => !$('#calToday').hidden));
    await p.evaluate(() => document.querySelector('#calGrid .day.has:not(.out)').click()); await p.waitForTimeout(300);
    check('Kalender: Tag antippen hebt Termin hervor', await p.evaluate(() => /Testtermin/.test($('#calList .ce.sel')?.textContent || '')));
    await p.click('#calToday'); await p.waitForTimeout(300);
    check('Kalender: Heute führt zurück', await p.evaluate(() => calMonth.getMonth() === new Date().getMonth() && $('#calToday').hidden));
    await fresh(p);
    await p.evaluate(() => { const k = 'tv:1396'; watch[k] = { type: 'tv', id: 1396, title: 'Breaking Bad', year: '2008', added: Date.now() }; progress[k] = { type: 'tv', id: 1396, title: 'Breaking Bad', eps: { 1: [1, 2] }, started: Date.now() }; saveProgress(); saveWatch(); state.view = 'watch'; renderNav(); loadView(true); });
    await p.waitForSelector('[data-nx^="tv:1396|1|3"]', { timeout: 60000 });
    const d0 = await p.evaluate(() => diary.length);
    await p.evaluate(() => document.querySelector('[data-nx^="tv:1396|1|3"]').click()); await p.waitForTimeout(500);
    check('Als Nächstes: abgehakt + Rückgängig-Meldung + Tagebuch-Eintrag', await p.evaluate(d0 => progress['tv:1396'].eps[1].includes(3) && $('#toast').classList.contains('undo') && diary.length === d0 + 1, d0));
    await p.click('#toast', { timeout: 5000 }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => ({ eps: progress['tv:1396'].eps[1], d: diary.length }));
    check('↶ stellt Fortschritt und Tagebuch wieder her', JSON.stringify(r.eps) === '[1,2]' && r.d === d0, JSON.stringify(r) + ' vorher ' + d0);
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
