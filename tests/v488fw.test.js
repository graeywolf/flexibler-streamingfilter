// Frauen am Werk: drei Punkte neben den Bewertungen
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  let da; const zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), auf = async (t, id) => { await zu(); await w(300); await ev(([t, id]) => openDetail(t, id), [t, id]); await p.waitForFunction(k => detailKey === k && detailCache.get(k) && document.querySelector('#dRatings')?.children.length, t + ':' + id, { timeout: 20000 }); if (t === 'movie') await da(); await w(400); };
  da = () => p.waitForFunction(() => MX.get(detailKey)?.faw !== undefined, null, { timeout: 15000 }).catch(() => {}); const pkt = () => ev(() => [...document.querySelectorAll('.faw i')].map(x => x.className).join());
  for (const W of [360, 412]) { await p.setViewportSize({ width: W, height: 760 }); await auf('movie', 346698); check(`Barbie ${W}: Regie, Drehbuch, Hauptrolle`, await pkt() === 'ja,ja,ja', await pkt()); check(`${W}: sichtbar, nichts läuft über`, await ev(() => { const a = $('.faw').getBoundingClientRect(), b = $('#dRatings').getBoundingClientRect(); return a.right <= innerWidth && a.bottom <= b.bottom + 1 && $('#dRatings').scrollWidth <= $('#dRatings').clientWidth + 1; })); await p.screenshot({ path: path.join(OUT, `v488fw-${W}.png`) }); }
  await p.click('.faw'); await w(300); check('Antippen nennt Namen', await ev(() => /3 von 3.*Greta Gerwig.*Margot Robbie/.test($('#toast').textContent)), await ev(() => $('#toast').textContent)); await p.screenshot({ path: path.join(OUT, 'v488fw-tipp.png') });
  await auf('movie', 27205); check('Inception: dreimal nein', await pkt() === 'nein,nein,nein', await pkt());
  await auf('tv', 1396); check('Serien: kein Zeichen', await pkt() === '');
  check('Fehlende Angabe heißt offen, nicht nein', await ev(() => { const r = fawDaten({ credits: { crew: [{ id: 1, job: 'Director', gender: 0, name: 'X' }], cast: [{ id: 2, order: 0, gender: 2, name: 'Y' }] } }); return r[0].ja === null && r[1].ja === null && r[2].ja === false && fawDaten({ credits: { crew: [], cast: [] } }) === null; }));
  await ev(() => { state.opts.faw = false; MX.clear(); }); await zu(); await ev(() => openDetail('movie', 346698)); await w(2500); check('abschaltbar', await pkt() === ''); await ev(() => { delete state.opts.faw; });
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
