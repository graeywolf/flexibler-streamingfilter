// Rauchtest: die wichtigsten Abläufe einmal durch. Aufruf über tests/run.sh
// SLOW=1 nimmt zusätzlich die Wikidata-Teile mit (Universum, Kennst du das? → Universen).
const fs = require('fs');
const { start, fresh, check, finish, swipe, OUT } = require('./lib');
const SEEN = [['movie', 671], ['movie', 672], ['movie', 1726], ['movie', 24428], ['tv', 1668], ['tv', 1396], ['tv', 1100]];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, ctx, page: p, errors } = await start({ seen: SEEN });
  try {
    // 1) Startseite, Filterzeile passt ins Hochformat
    const row = await p.evaluate(() => { const r = document.querySelector('.filters.frow'); return [r.clientWidth, r.scrollWidth]; });
    check('Filterzeile ohne seitliches Scrollen', row[1] <= row[0], row.join('/'));
    check('Kacheln geladen', await p.evaluate(() => document.querySelectorAll('#grid .card').length) >= 10);

    // 2) Zahlen-Filter: Parameter an TMDB
    const disc = []; p.on('request', r => { if (r.url().includes('/discover/movie')) disc.push(r.url()); });
    await p.click('#optNum'); await p.waitForTimeout(300);
    await p.click('[data-nmo="vote:eq"]'); await p.click('[data-nmv="vote:7"]');
    await p.click('[data-nmo="year:lte"]'); await p.fill('[data-nmi="year"]', '1999'); await p.press('[data-nmi="year"]', 'Tab');
    await p.click('[data-nmv="rt:90"]'); await p.waitForTimeout(2500);
    const q = Object.fromEntries(new URL(disc.pop() || 'http://x/').searchParams);
    check('Zahlen-Filter: Bewertung = 7', q['vote_average.gte'] === '7' && q['vote_average.lte'] === '7.99', `${q['vote_average.gte']}–${q['vote_average.lte']}`);
    check('Zahlen-Filter: Jahr ≤ 1999', q['primary_release_date.lte'] === '1999-12-31', q['primary_release_date.lte']);
    check('Zahlen-Filter: Laufzeit ≤ 90', q['with_runtime.lte'] === '90', q['with_runtime.lte']);
    await p.screenshot({ path: OUT + '/num.png' });
    await p.click('[data-nmr]'); await p.mouse.click(10, 760); await p.waitForTimeout(1500);

    // 3) FSK-Knopf schaltet weiter
    await p.click('#optFsk'); await p.waitForTimeout(800);
    check('FSK-Knopf aktiv', /FSK/.test(await p.textContent('#optFsk')) && await p.evaluate(() => state.opts.fsk != null));
    await p.evaluate(() => { state.opts.fsk = null; saveOpts(); renderNav(); });

    // 4) Person: Karriere-Kurve, Quellen-Knopf schaltet TMDB → IMDb → 🍅
    await p.evaluate(() => openPerson(1245)); await p.waitForTimeout(2500);
    await p.click('[data-cact="career"]'); await p.waitForTimeout(1200);
    const seq = [await p.textContent('.crsrc')];
    for (let i = 0; i < 3; i++) { await p.click('.crsrc'); await p.waitForTimeout(i === 0 ? 5000 : 1200); seq.push(await p.textContent('.crsrc')); }
    check('Karriere-Knopf: TMDB → IMDb → 🍅 → TMDB', seq.map(s => s.replace('⟳', '').trim()).join(' > ') === 'TMDB > IMDb > 🍅 > TMDB', seq.join(' > '));
    check('Karriere-Kurve gezeichnet', await p.evaluate(() => !!document.querySelector('#careerBox svg')));

    // 5) Titel-Fenster Serie: Wer ist wann dabei – seitlich wischbar mitten im Raster
    await fresh(p);
    await p.evaluate(() => openDetail('tv', 1416)); await p.waitForTimeout(3000);
    await p.evaluate(() => document.querySelector('[data-act="who"]').click()); await p.waitForTimeout(6000);
    const pt = await p.evaluate(() => { const c = document.querySelectorAll('#whoBody .wgrid .wc')[3]; c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; });
    await swipe(ctx, p, pt[0], pt[1], -180);
    check('Wer ist wann dabei: seitlich wischbar', await p.evaluate(() => document.querySelector('#whoBody .wscroll').scrollLeft) > 50);

    // 6) Sammelkarten: Sortierung Bekannte Gesichter
    await fresh(p);
    await p.evaluate(() => { GO.cards(); renderNav(); loadView(true); });
    await p.waitForFunction(() => document.querySelectorAll('#cList .ccard').length > 3, null, { timeout: 90000 }).catch(() => {});
    await p.selectOption('#cSort', 'faces'); await p.waitForTimeout(1500);
    const faces = await p.evaluate(() => [...document.querySelectorAll('#cList .cgh .note')].slice(0, 3).map(n => n.textContent));
    check('Bekannte Gesichter: Zeitangaben', faces.length && faces.every(t => t.includes('Std.')), faces[0] || '');
    await p.screenshot({ path: OUT + '/faces.png' });

    // 7) Einstellungen: Gratis-Sammeldienst vorhanden
    await fresh(p);
    await p.evaluate(() => openSettings('#secProv')); await p.waitForTimeout(2500);
    check('Gratis-Sammeldienst in den Einstellungen', await p.evaluate(() => !!document.querySelector('input[value="__free"]')));
    check('OMDb-Merkdauer einstellbar', await p.evaluate(() => !!document.getElementById('optOmdbDays')));

    // 8) ⓘ Alles auf einen Blick
    await fresh(p);
    await p.evaluate(() => openHelp()); await p.waitForTimeout(800);
    check('ⓘ-Übersicht enthält Zahlen-Filter', await p.evaluate(() => document.getElementById('helpBody').innerHTML.includes('Zahlen-Filter')));

    if (process.env.SLOW) {
      // 9) Universum (Wikidata)
      await fresh(p);
      await p.evaluate(() => openDetail('movie', 1726)); await p.waitForTimeout(2500);
      await p.evaluate(() => { $('#dEntd').open = true; }); await p.waitForTimeout(700); await p.click('[data-act="fran"]'); await p.waitForFunction(() => /Marvel|erreichbar|überlastet|nichts/i.test(document.getElementById('franBody').innerText), null, { timeout: 90000 }).catch(() => {});
      const fr = await p.evaluate(() => document.getElementById('franBody').innerText); check('Universum: Iron Man → Marvel', /Marvel/.test(fr), fr.slice(0, 120).replace(/\n/g, ' '));
      // 10) Kennst du das? → Universen
      await fresh(p);
      await p.evaluate(() => openKd()); await p.waitForTimeout(800);
      await p.click('[data-kdsrc="fran"]'); await p.click('[data-kd="go"]');
      await p.waitForFunction(() => document.querySelector('#kdCard') && !document.querySelector('#kdBody .kdload'), null, { timeout: 120000 }).catch(() => {});
      check('Kennst du das? → Universen liefert Titel', await p.evaluate(() => KD.q.length) > 5);
    }
  } catch (e) { console.log(await p.evaluate(() => [topDialog()?.id, detailKey].join(' ')).catch(() => ''), e.message.slice(0, 500)); check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
