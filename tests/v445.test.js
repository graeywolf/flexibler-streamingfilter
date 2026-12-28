// v4.45: Was kommt darin vor? (Merkmale im Titel-Fenster)
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a), shot = n => page.screenshot({ path: path.join(OUT, `v445-${n}.png`) });
  const zaehl = []; page.on('request', r => { if (/keywords|\/lists|sparql|omdbapi/.test(r.url()) && r.method() !== 'OPTIONS') zaehl.push(r.url()); });
  const auf = async (t, id) => { await ev(() => $$('dialog[open]').forEach(d => d.close())); await ev(([t, id]) => openDetail(t, id), [t, id]); await page.waitForFunction(k => detailKey === k && $('#dFeat'), t + ':' + id, { timeout: 20000 }); await ev(() => dTabAuf($('#dFeat'))); await w(500); };
  const klapp = async () => { await page.click('#dFeat > summary'); await page.waitForFunction(() => { const c = ftCache.get(detailKey); return c && c.kw && c.wd; }, null, { timeout: 90000 }); await w(200); };
  const fertig = () => page.waitForFunction(() => FT.st && FT.st !== 'Suche …', null, { timeout: 90000 }), sicht = s => ev(s => $(s).scrollIntoView({ block: 'start' }), s), breit = () => ev(() => { const d = $('#detail .dlg') || $('#detail'); return d.scrollWidth <= d.clientWidth + 1; });
  // Film
  await auf('movie', 1050035); zaehl.length = 0; await w(600); check('zu, bis man antippt: keine Anfrage', !zaehl.length && await ev(() => !$('#dFeat').open && !$('#ftBody').innerHTML));
  await klapp(); check('Stichwörter ohne eigene Anfrage, kein OMDb', !zaehl.some(u => /\/keywords/.test(u)) && !zaehl.some(u => /omdb/.test(u)), String(zaehl.length));
  check('Stichwörter auf Deutsch', await ev(() => /Freundschaft/.test($('#ftBody').textContent) && /Mobbing/.test($('#ftBody').textContent)));
  check('Mobbing steht bei „Gut zu wissen“', await ev(() => [...$$('#ftBody .ftg')].some(g => /Gut zu wissen/.test(g.textContent) && /Mobbing/.test(g.textContent))));
  await sicht('#dFeat'); await w(300); await shot('offen'); check('passt in die Breite', await breit());
  const n0 = await ev(() => $$('#ftBody [data-ftc]').length); if (await page.locator('[data-ftmore="h"]').count()) { await page.click('[data-ftmore="h"]'); check('Rest aufklappen', await ev(() => $$('#ftBody [data-ftc]').length) > n0); }
  const chip = n => page.locator('#ftBody [data-ftc]', { hasText: n }).first();
  await chip('Freundschaft').click(); await fertig(); check('andere Filme und Serien mit dem Merkmal', await ev(() => $$('#ftRes .card').length >= 9 && !$('#ftRes .card[data-id="1050035"]')), await ev(() => FT.st)); check('Film und Serie gemischt', await ev(() => !!$('#ftRes .card[data-type="tv"]') && !!$('#ftRes .card[data-type="movie"]')));
  await w(800); await shot('treffer'); check('Treffer passen in die Breite', await breit());
  const echt = await ev(async () => { const c = $('#ftRes .card'), d = await tmdb(`/${c.dataset.type}/${c.dataset.id}/keywords`); return (d.keywords || d.results).some(x => 't' + x.id === FT.sel[0].key); }); check('Treffer trägt das Stichwort wirklich', echt);
  await page.click('[data-ftnext]'); const m0 = await ev(() => FT.n); await fertig(); check('mehr zeigen', await ev(() => FT.n) > m0);
  await chip('Mobbing').click(); await fertig(); const und = await ev(() => FT.st); await page.click('[data-ftand]'); await fertig(); const oder = await ev(() => FT.st), z = s => (s.match(/· ([\d.]+) Filme?/) || [])[1]?.replace(/\./g, '') | 0; check('beides verbinden: weniger als eins davon', z(und) < z(oder), und + ' | ' + oder);
  await ev(() => { state.selected = [8, 9, 337]; state.opts.showAll = true; ftPaint(); }); await page.click('#ftBody [data-welt]'); await fertig(); check('nur auf meinen Diensten', await ev(() => [...$$('#ftRes .card')].every(c => ftMine(providerCache.get(keyOf(c.dataset.type, Number(c.dataset.id)))) ) && $$('#ftRes .card').length > 0)); await page.click('#ftBody [data-welt]'); await fertig();
  await page.click('[data-ftex]'); await w(700); check('weiter in Stöbern', await ev(() => $('#exDlg').open && EX.kw.length === 2)); await ev(() => $('#exDlg').close()); await w(400);
  await page.click('[data-ftx]'); check('leeren', await ev(() => !FT.sel.length && !$('.ftres') && !$('#ftBody [data-ftc].on')));
  // Karte öffnen, anderer Titel startet leer
  await chip('Freundschaft').click(); await fertig(); const ziel = await ev(() => { const c = $('#ftRes .card'); return keyOf(c.dataset.type, Number(c.dataset.id)); }); await page.locator('#ftRes .card').first().click({ position: { x: 40, y: 40 } }); await page.waitForFunction(z => detailKey === z && $('#dFeat'), ziel, { timeout: 20000 }); check('Treffer öffnet sich, Bereich wieder zu', await ev(() => !$('#dFeat').open));
  // Serie mit Wikidata
  await auf('tv', 1396); await klapp(); await sicht('#dFeat'); await w(300); await shot('serie'); const wd = await ev(() => ftCache.get(detailKey).wd); check('Serie: Wikidata-Merkmale', wd.length > 3, wd.length + ': ' + wd.slice(0, 6).map(x => x.n).join(', '));
  if (wd.length) { const x = wd.find(x => x.p === 'P840') || wd.find(x => x.p === 'P136') || wd[0]; if (!await page.locator(`[data-ftc="${x.p + x.q}"]`).count()) await ev(() => { $$('[data-ftmore]').forEach(b => FT.more[b.dataset.ftmore] = true); ftPaint(); }); await page.click(`[data-ftc="${x.p + x.q}"]`); await fertig(); check('Suche über Wikidata: ' + x.n, await ev(() => $$('#ftRes .card').length > 0), await ev(() => FT.st)); await w(700); await sicht('.ftres'); await shot('serie-treffer'); }
  // Listen
  await auf('movie', 496243); await klapp(); await page.click('[data-ftlists]'); await page.waitForFunction(() => ftCache.get(detailKey).li, null, { timeout: 30000 }); const li = await ev(() => ftCache.get(detailKey).li); check('brauchbare Nutzerlisten', li.length > 0 && li.every(x => x.n >= 5 && !/watch|\bmy\b|fehlend/i.test(x.name)), li.map(x => x.name).join(' | '));
  await page.click('.ftl button'); await fertig(); check('Liste zeigt ihre Titel', await ev(() => $$('#ftRes .card').length > 3), await ev(() => FT.st)); await ev(() => $('.ftl').scrollIntoView({ block: 'start' })); await w(700); await shot('listen'); check('Listen passen in die Breite', await breit());
  check('Links zu IMDb und Hund', await ev(() => !!$('.ftx a[href*="/parentalguide"]') && !!$('.ftx a[href*="doesthedogdie"]')));
  // Findet Nemo: gut zu wissen
  await auf('movie', 12); await klapp(); await sicht('#dFeat'); await shot('nemo'); check('lange Erklärung hinter ⓘ', await ev(() => !!$('#dFeat summary .ibt') && $('#ftBody > .help').hidden));
  // Fehler: nichts erreichbar
  const aus = /\/keywords|sparql/; await page.route(aus, r => r.abort()); await auf('movie', 680); await klapp(); check('ohne Netz: klare Meldung', await ev(() => /nicht erreichbar/.test($('#ftBody').textContent))); await page.unroute(aus); await page.click('#dFeat > summary'); await w(900); await page.click('#dFeat > summary'); await page.waitForFunction(() => ftCache.get(detailKey).kw?.length, null, { timeout: 40000 }); check('nochmal aufklappen lädt neu', true);
  await browser.close(); finish(errors.filter(e => !/ERR_FAILED|Failed to fetch|net::/.test(String(e))));
})();
