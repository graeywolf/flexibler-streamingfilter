// Lauf 3: 📚 nächster Teil, 🕘 zuletzt angesehen, 📅 Rückblick, ⚠️ ältere Sicherung, 📱 Kurzbefehle
const fs = require('fs');
const { start, fresh, closeDialogs, check, finish, OUT, BASE, PAGE } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  try {
    // 📚 Harry Potter 1 gesehen → Teil 2 anbieten
    await p.evaluate(() => openDetail('movie', 671));
    await p.waitForSelector('#detail [data-act="seen"]', { timeout: 30000 });
    await p.click('#detail [data-act="seen"]');
    await p.waitForFunction(() => /Kammer/.test(document.querySelector('#toast').textContent), null, { timeout: 20000 }).catch(() => {});
    check('📚 Nächster Teil wird angeboten, noch nicht gemerkt', await p.evaluate(() => !watch['movie:672'] && /Kammer/.test(document.querySelector('#toast').textContent)));
    await p.screenshot({ path: OUT + '/l3-nextpart.png' });
    await p.click('#toast .tbtn'); await p.waitForTimeout(300);
    check('📚 Knopf merkt den nächsten Teil', await p.evaluate(() => !!watch['movie:672']));
    // 🕘 Zuletzt angesehen
    await p.evaluate(() => openPerson(10980)); await p.waitForFunction(() => viewed?.[0]?.k === 'p:10980', null, { timeout: 30000 });
    await fresh(p);
    check('🕘 ohne Suche nicht im Weg', await p.evaluate(() => document.querySelector('#viewedRow').hidden));
    await p.click('#btnSearch'); await p.waitForTimeout(300);
    check('🕘 Person + Titel unter dem Suchfeld', await p.evaluate(() => [...document.querySelectorAll('#viewedRow [data-vw]')].map(x => x.dataset.vw).join()) === 'p:10980,movie:671');
    await p.screenshot({ path: OUT + '/l3-viewed.png' });
    await p.fill('#search', 'Matrix'); await p.waitForTimeout(100);
    check('🕘 verschwindet beim Tippen', await p.evaluate(() => document.querySelector('#viewedRow').hidden));
    await p.fill('#search', ''); await p.waitForTimeout(700);
    await p.click('#viewedRow [data-vw="movie:671"]'); await p.waitForTimeout(800);
    check('🕘 antippen öffnet den Titel', await p.evaluate(() => document.querySelector('#detail').open && detailKey === 'movie:671'));
    // 📅 Rückblick
    await fresh(p);
    const rb = await p.evaluate(() => {
      const d = new Date(); d.setFullYear(d.getFullYear() - 1); d.setHours(20);
      const mk = (id, o) => ({ type: 'movie', id, title: 'T' + id, rating: 0, minutes: 100, genreNames: [], ...o });
      seen['movie:603'] = mk(603, { title: 'Matrix', seenAt: d.getTime() });
      seen['movie:604'] = mk(604, { seenAt: d.getTime(), imp: 1 }); seen['movie:605'] = mk(605, { seenAt: 0, late: 1 });
      saveSeen(); return lookbackRows().map(r => [r.label, r.exact, r.items.map(x => x.k).join()]);
    });
    check('📅 vor einem Jahr: nur echter Eintrag', rb.length === 1 && rb[0][0] === 'einem Jahr' && rb[0][1] && rb[0][2] === 'movie:603', JSON.stringify(rb));
    check('📅 31. März − 1 Monat rutscht nicht in den März', await p.evaluate(() => { diary.push({ k: 'movie:1', t: new Date(2025, 1, 28, 20).getTime() }); const r = lookbackRows(new Date(2025, 2, 31)); diary.pop(); return r.some(x => x.label === 'einem Monat' && x.exact); }));
    await p.evaluate(() => { state.view = 'stats'; renderNav(); loadView(true); }); await p.waitForSelector('.lookb', { timeout: 30000 });
    await p.evaluate(() => document.querySelector('.lookb').scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
    await p.screenshot({ path: OUT + '/l3-lookback.png' });
    // ⚠️ ältere Sicherung
    const old = await p.evaluate(() => { const o = JSON.parse(backupText()); o.exported = new Date(Date.now() - 40 * 864e5).toISOString(); restoreBackup(JSON.stringify(o)); return document.querySelector('#bkOldDlg').open && document.querySelector('#bkOldText').innerText; });
    check('⚠️ ältere Sicherung: Warnung mit Zahlen', /vor 40 Tagen/.test(old) && /verloren/.test(old), String(old).replace(/\s+/g, ' ').slice(0, 150));
    await p.waitForTimeout(300); await p.screenshot({ path: OUT + '/l3-backup.png' });
    await p.click('#bkOldDlg [data-dclose]'); check('⚠️ Abbrechen ändert nichts', await p.evaluate(() => !!seen['movie:603'] && !document.querySelector('#bkOldDlg').open));
    await p.evaluate(() => restoreBackup(backupText())); await p.waitForTimeout(200); check('Aktuelle Sicherung: Nachfrage mit Zahlen, halten', await p.evaluate(() => document.querySelector('#dangerDlg').open && /ersetzt/.test(document.querySelector('#dangerText').textContent) && document.querySelector('#dangerOk').matches('.halt')));
    await p.click('#dangerNo'); await p.waitForTimeout(200); check('Sicherung: Abbrechen ändert nichts', await p.evaluate(() => !!seen['movie:603']));
    // 📱 Kurzbefehle
    for (const [go, test] of [['search', () => !document.querySelector('#searchBox').hidden], ['decide', () => document.querySelector('#decideDlg').open], ['add', () => document.querySelector('#qaDlg').open], ['watch', () => state.view === 'watch']]) {
      await p.goto(BASE + PAGE + '?go=' + go); await p.waitForTimeout(1500);
      check('📱 Kurzbefehl ' + go, await p.evaluate(test) && !p.url().includes('go='));
    }
    for (const m of ['manifest.webmanifest', 'beta/manifest.webmanifest']) {
      const j = await (await p.request.get(BASE + m)).json(), base = BASE + m;
      const ok = await Promise.all(j.shortcuts.map(async s => (await p.request.get(new URL(s.icons[0].src, base).href)).ok()));
      check('📱 Symbole vorhanden: ' + m, ok.length === 4 && ok.every(Boolean));
    }
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
