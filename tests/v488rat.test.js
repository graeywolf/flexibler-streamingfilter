// Bewertungen im Titel-Fenster: höchstens zwei Zeilen, oben nur Bewertungsdienste
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  for (const W of [360, 412]) {
    await p.setViewportSize({ width: W, height: 800 }); await ev(() => openDetail('movie', 120)); await p.waitForFunction(() => detailKey === 'movie:120' && detailCache.get(detailKey) && document.querySelector('#dRatings .faw') && document.querySelector('#dRatings .bech') && !document.querySelector('#dRatings .rsk'), null, { timeout: 30000 });
    const z = await ev(() => { const b = document.querySelector('#dRatings'); b.querySelectorAll('.omdbp').forEach(x => x.remove()); b.insertAdjacentHTML('beforeend', omdbParts({ imdbRating: '8.9', imdbVotes: '2,000,000', Ratings: [{ Source: 'Rotten Tomatoes', Value: '100%' }, { Source: 'Metacritic', Value: '92/100' }], Awards: 'Won 4 Oscars. 125 wins & 127 nominations total' })); bechPaint(detailKey);
      const r = {}, B = b.getBoundingClientRect(); let raus = 0; [...b.children].filter(x => x.className !== 'rbr' && x.offsetWidth).forEach(x => { const q = x.getBoundingClientRect(); if (q.right > B.right + 1 || q.bottom > B.bottom + 1) raus++; (r[Math.round(q.top)] ??= []).push(x.textContent.trim()); }); return { l: Object.values(r), raus }; });
    check(`${W}: genau zwei Zeilen, nichts abgeschnitten`, z.l.length === 2 && !z.raus, JSON.stringify(z)); check(`${W}: oben 🍅, TMDB, IMDb`, /^🍅.*TMDB.*IMDb/.test(z.l[0].join(' ')) && /🏆/.test(z.l[1].join(' ')));
    await ev(() => document.querySelector('#detail').close()); await p.waitForTimeout(400);
  }
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
