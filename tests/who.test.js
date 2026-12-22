// 📺 Wer ist wann dabei? – Serie (Staffeln) und Filmreihe (Teile)
const fs = require('fs');
const { start, fresh, check, finish, swipe, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, ctx, page: p, errors } = await start();
  try {
    // Filmreihe: Harry Potter (Teil 1)
    await p.evaluate(() => openDetail('movie', 671)); await p.waitForTimeout(3000);
    check('Filmreihe: Knopf da', await p.evaluate(() => !!document.querySelector('[data-act="who"]')));
    await p.evaluate(() => document.querySelector('[data-act="who"]').click());
    await p.waitForFunction(() => document.querySelector('#whoBody .wgrid, #whoBody .wfaces'), null, { timeout: 60000 }).catch(() => {});
    const r = await p.evaluate(() => ({ cols: WHO.data?.seasons?.length, always: [...document.querySelectorAll('#whoBody .wface')].map(x => x.textContent).join(','), note: document.querySelector('#whoBody .note')?.textContent }));
    check('Filmreihe: alle Teile als Spalten', r.cols >= 8, String(r.cols));
    check('Filmreihe: Hauptfiguren immer dabei', /Radcliffe/.test(r.always), r.always.slice(0, 80));
    await p.screenshot({ path: OUT + '/who-movie.png' });
    const pt = await p.evaluate(() => { const c = document.querySelector('#whoBody .wgrid .wc'); if (!c) return null; c.scrollIntoView({ block: 'center' }); const b = c.getBoundingClientRect(); return [Math.round(b.left + 200), Math.round(b.top + b.height / 2)]; });
    if (pt) { await swipe(ctx, p, pt[0], pt[1], -150); check('Filmreihe: seitlich wischbar (falls breiter als Bildschirm)', await p.evaluate(() => { const s = document.querySelector('#whoBody .wscroll'); return s.scrollWidth - s.clientWidth < 30 || s.scrollLeft > 20; })); }
    // Serie bleibt wie vorher
    await fresh(p);
    await p.evaluate(() => openDetail('tv', 1416)); await p.waitForTimeout(3000);
    await p.evaluate(() => document.querySelector('[data-act="who"]').click()); await p.waitForTimeout(6000);
    check('Serie: Staffel-Spalten', await p.evaluate(() => !WHO.data.movie && WHO.data.seasons.length > 10));
    // Film ohne Reihe: kein Knopf
    await fresh(p);
    await p.evaluate(() => openDetail('movie', 389)); await p.waitForTimeout(3000);
    check('Film ohne Reihe: kein Knopf', await p.evaluate(() => !document.querySelector('[data-act="who"]')));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
