// 📥 Import ohne Datum = „nachgetragen“, nicht „heute“
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start();
  try {
    const r = await p.evaluate(() => {
      const hit = id => ({ type: 'movie', id, title: 'T' + id, year: '2000', poster: null });
      impResult = { watch: new Map([['movie:901', { hit: hit(901), t: 0 }]]), seen: new Map([['movie:902', { hit: hit(902), t: 0, rating: 0 }], ['movie:903', { hit: hit(903), t: Date.parse('2020-05-01'), rating: 4 }]]), diary: [], miss: [] };
      $('#impApply').disabled = false; $('#impApply').click();
      return { s2: seen['movie:902'], s3: seen['movie:903'], w1: watch['movie:901'], pd: [parseDate(''), parseDate('kaputt'), parseDate('2021-03-04') > 0] };
    });
    check('Datei-Import ohne Datum → nachgetragen', r.s2.seenAt === 0 && r.s2.late === 1 && r.s2.addedAt > 0, JSON.stringify(r.s2));
    check('Datei-Import mit Datum bleibt', r.s3.seenAt === Date.parse('2020-05-01') && !r.s3.late);
    check('Merkliste ohne Datum = heute gemerkt', r.w1.added > Date.now() - 6e4);
    check('parseDate: leer/kaputt = 0, gültig > 0', r.pd[0] === 0 && r.pd[1] === 0 && r.pd[2]);
    const q = await p.evaluate(() => { markSeenQuick({ type: 'movie', id: 904, title: 'A', year: '2000' }, {}, true); markSeenQuick({ type: 'movie', id: 905, title: 'B', year: '2000' }, {}); return [seen['movie:904'], seen['movie:905']]; });
    check('Listen-Übernahme (mehrere) → nachgetragen', q[0].seenAt === 0 && q[0].late === 1);
    check('Einzeln schnell gesehen → heute', q[1].seenAt > Date.now() - 6e4 && !q[1].late);
    await p.evaluate(() => { state.view = 'seen'; loadSeen(); }); await p.waitForTimeout(500);
    check('Gesehen-Liste zeigt „nachgetragen“', await p.evaluate(() => /nachgetragen/.test(document.querySelector('#grid .card[data-id="902"]')?.textContent || '')));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
