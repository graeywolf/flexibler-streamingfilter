// 4.77: Funde aus der Prüfrunde (P1 bis P27), FSK bei „Nur gesehene“, Sterne beim langen Drücken, Vibration je Bedeutung
const { start, fresh, closeDialogs, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 603], ['movie', 155], ['movie', 106646], ['movie', 16869], ['movie', 24428]] });
  const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms), shot = n => p.screenshot({ path: `${OUT}/v503n-${n}.png` });
  const da = n => p.waitForFunction(n => $$('#grid > .card').length >= n && !state.loading, n, { timeout: 40000 });
  // FSK bei „Nur gesehene“
  await ev(() => { state.opts.showAll = true; state.opts.seenMode = 'only'; state.opts.fsk = 16; state.opts.fskMode = 'gte'; Object.values(seen).forEach(x => { x.fsk = undefined; }); saveOpts(); renderNav(); loadView(true); });
  await p.waitForFunction(() => /von 5/.test($('#status').textContent), null, { timeout: 30000 });
  let r = await ev(() => $$('#grid > .card').map(c => seen['movie:' + c.dataset.id].fsk));
  check('FSK ab 16 wirkt bei „Nur gesehene“', r.length > 0 && r.length < 5 && r.every(x => x >= 16), JSON.stringify(r));
  // alles zurücksetzen
  await ev(() => { state.opts.seenMode = 'hide'; state.opts.yearVal = 2010; state.type = 'movie'; saveOpts(); renderNav(); });
  check('✕ steht auch ohne Kategorie da', await p.locator('#cats [data-cat="__reset"]').count() === 1);
  await ev(() => $('#cats [data-cat="__reset"]').click()); await da(5);
  check('✕ räumt alle Filter ab', await ev(() => state.type === 'all' && !state.opts.yearVal && state.opts.fsk == null && !filterAn() && state.opts.showAll));
  await ev(() => $('#toast').click()); await w(300); check('mit ↶ zurück', await ev(() => state.opts.yearVal === 2010 && state.opts.fsk === 16 && state.type === 'movie'));
  await ev(() => $('#cats [data-cat="__reset"]').click()); await da(5);
  // Reiterwechsel und Zurück
  for (let i = 0; i < 3; i++) { await ev(() => scrollTo(0, document.documentElement.scrollHeight)); await w(1500); }
  await w(1500); await ev(() => scrollTo(0, 3000)); await w(600);
  const y0 = await ev(() => scrollY);
  await ev(() => $('#tabs [data-view="more"]').click()); await da(5);
  check('neuer Reiter beginnt oben', await ev(() => scrollY < 60));
  await ev(() => scrollTo(0, 900)); await w(300);
  await ev(() => history.back()); await p.waitForFunction(y => state.view === 'discover' && Math.abs(scrollY - y) < 40, y0, { timeout: 15000 }).catch(() => {});
  check('Zurück landet an der alten Stelle', await ev(y => Math.abs(scrollY - y) < 40, y0), y0 + ' / ' + await ev(() => scrollY));
  // Suchtext
  await ev(() => { state.searchOpen = true; state.query = $('#search').value = 'matrix'; renderNav(); loadView(true); }); await da(3);
  await ev(() => $('#tabs [data-view="watch"]').click()); await w(700);
  await ev(() => { state.query = $('#search').value = ''; }); await ev(() => history.back()); await w(1500);
  check('Zurück holt die Suche wieder', await ev(() => state.view === 'discover' && state.query === 'matrix' && $('#search').value === 'matrix'));
  await ev(() => $('#searchClose').click()); await da(5);
  // Letzte Folge über Weiterschauen
  await ev(async () => {
    const d = await titleDetails('tv', 87108), per = airedPerSeason(d), eps = {}; per.forEach(x => { eps[x.s] = range(1, x.aired); }); const l = per[per.length - 1]; eps[l.s] = range(1, l.aired - 1);   // Chernobyl
    progress['tv:87108'] = { type: 'tv', id: 87108, title: d.name, eps, updated: Date.now() }; watch['tv:87108'] = { type: 'tv', id: 87108, title: d.name, added: 1 };
    const e = await titleDetails('tv', 1396); progress['tv:1396'] = { type: 'tv', id: 1396, title: e.name, eps: { 1: [1] }, updated: Date.now() - 1e6 };
    state.opts.nxHomeOpen = true; await renderHomeNext();
  });
  await p.waitForSelector('#homeNext [data-nx^="tv:87108"]', { timeout: 15000 });
  check('„noch …“ steht dabei', await ev(() => /noch 1/.test($('#homeNext .nx').textContent)));
  await ev(() => $('#homeNext [data-nx^="tv:87108"]').click()); await w(900);
  check('letzte Folge: Serie liegt unter Gesehen', await ev(() => !!seen['tv:87108'] && !watch['tv:87108'])); await shot('abspann');
  check('↶ steht noch in der Meldung', await ev(() => typeof $('#toast')._undo === 'function'));
  await ev(() => $('#toast').click()); await w(500); check('↶ holt sie zurück', await ev(() => !seen['tv:87108'] && !!watch['tv:87108'] && progressStats('tv:87108', detailCache.get('tv:87108')).next));
  await closeDialogs(p); await fresh(p);
  // Sterne beim langen Drücken
  await da(5);
  const lang = async (sel) => { await ev(() => scrollTo(0, 0)); await w(300); const b = await p.locator(sel).first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * .4); await p.mouse.down(); await w(750); await p.mouse.up(); await w(350); };
  await ev(() => { $$('#grid > .card').find(c => !seen[keyOf(c.dataset.type, c.dataset.id)] && c.dataset.type === 'movie').id = 'zz'; $('#zz').scrollIntoView({ block: 'center' }); }); await w(700);
  const lz = async () => { const b = await p.locator('#zz .poster').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * .4); await p.mouse.down(); await w(750); await p.mouse.up(); await w(450); };
  await lz(); await shot('menue'); const id = await ev(() => 'movie:' + $('#zz').dataset.id);
  check('fünf leere Sterne im Menü', await ev(() => $$('#tileMenu [data-tms]').length === 5 && !/★/.test($('#tileMenu .mast').textContent)));
  await p.locator('#tileMenu [data-tms="4"]').click(); await w(500);
  check('Sterne zählen auch als gesehen', await ev(k => seen[k]?.rating === 4 && seen[k].late === 1, id));
  await ev(() => $('#toast').click()); await w(400); check('↶ nimmt beides zurück', await ev(k => !seen[k], id));
  await lz(); await p.locator('#tileMenu [data-tm="seennow"]').click(); await w(500); await shot('meldung');
  check('Meldung mit Sternen', await ev(() => $$('#toast .mast button').length === 5));
  await p.locator('#toast .mast button').nth(2).click(); await w(300); check('Bewerten in der Meldung', await ev(k => seen[k]?.rating === 3 && !seen[k].late, id));
  await lz(); check('vergebene Sterne sind gefüllt', await ev(() => $$('#tileMenu .mast .an').length === 3)); await p.locator('#tileMenu [data-tms="3"]').click(); await w(300); check('derselbe Stern nimmt sie weg', await ev(k => seen[k]?.rating === 0, id));
  // Merkliste: früher / heute
  await ev(() => { watch['movie:27205'] = { type: 'movie', id: 27205, title: 'Inception', added: Date.now() }; watch['movie:157336'] = { type: 'movie', id: 157336, title: 'Interstellar', added: Date.now() }; $('#tabs [data-view="watch"]').click(); }); await w(1800); await ev(() => { document.querySelector('#grid > .card[data-id="27205"]').id = 'zz'; $('#zz').scrollIntoView({ block: 'center' }); }); await w(700); await w(300); await lz(); await shot('merk');
  check('Merkliste unterscheidet früher und heute', await ev(() => !!$('#tileMenu [data-tm="seenold"]') && !!$('#tileMenu [data-tm="seennow"]')));
  await p.locator('#tileMenu [data-tm="seenold"]').click(); await w(500); check('früher: ohne Datum', await ev(() => seen['movie:27205']?.seenAt === 0 && !watch['movie:27205']));
  // Merkliste: eben geschaute Serie steht vorn
  check('Als Nächstes: zuletzt Geschautes vorn', await ev(async () => { watch['tv:1399'] = { type: 'tv', id: 1399, title: 'GoT', added: Date.now() }; const d = await titleDetails('tv', 1399); progress['tv:1399'] = { type: 'tv', id: 1399, title: d.name, eps: { 1: [1] }, updated: Date.now() }; for (const i of [66732, 1402, 60574, 94997]) { const x = await titleDetails('tv', i); progress['tv:' + i] = { type: 'tv', id: i, title: x.name, eps: { 1: [1] }, updated: 1000 }; } await loadWatch(); return $('#grid .nx').dataset.id === '1399'; }));
  await ev(() => { $('#grid .nxrow').scrollLeft = 60; }); const sl = await ev(() => $('#grid .nxrow').scrollLeft); await ev(() => $('#grid [data-nx]').click()); await w(900); check('Leiste bleibt nach dem Abhaken stehen', await ev(x => x > 40 && $('#grid .nxrow').scrollLeft === x, sl), String(sl));
  // Kino, Erinnerung, kleine Leiste, Abo-Check
  check('„Wieder im Kino“, auch wenn er hier schon lief', await ev(() => { const t = n => new Date(Date.now() + n * 864e5).toISOString(), f = (rel, l) => upcomingText('movie', { release_date: t(rel).slice(0, 10), release_dates: { results: [{ iso_3166_1: 'DE', release_dates: l.map(([ty, n]) => ({ type: ty, release_date: t(n) })) }] } }); return /Wieder im Kino/.test(f(-200, [[3, -200], [3, 10]])) && /Kinostart/.test(f(-400, [[3, 10]])) && /Kinostart/.test(f(-5, [[2, -5], [3, 9]])); }));
  await ev(() => openDetail('tv', 1396)); await p.waitForFunction(() => $('#dTitel') && detailKey === 'tv:1396', null, { timeout: 20000 }); await w(1500); check('keine Erinnerung bei abgeschlossenen Serien', await ev(() => !$('#dStaf'))); await closeDialogs(p); await w(300);
  await ev(() => { state.view = 'worth'; renderNav(); loadView(true); }); await da(3); await w(600);
  r = await ev(() => { const g = groupByKey(state.opts.worthProv), c = $('#grid > .card'); return { n: g.name, dim: $$('#grid > .card.dim').length, bild: !!c.querySelector('.logos img') }; }); check('Abo-Check zeigt den gewählten Dienst in Farbe', !r.dim && r.bild, JSON.stringify(r)); await shot('abo');
  await ev(() => $('#tabs [data-view="people"]').click()); await w(600); check('kleine Leiste nennt den Reiter', await ev(() => { $('#nav').classList.add('scrolled'); navMini(); const t = $('#navMini b').textContent; $('#nav').classList.remove('scrolled'); return /Personen|Sammelkarten|Erfolge/.test(t); }));
  // Vibration
  r = await ev(() => { const l = []; Object.defineProperty(navigator, 'vibrate', { value: m => { l.push(m); return true; }, configurable: true }); window._v = l; state.opts.haptics = true; vibN = null; return 1; }).catch(() => 0);
  await ev(() => { openSettings?.(); }).catch(() => {}); await ev(() => { if (!$('#vibL').closest('dialog').open) $('#vibL').closest('dialog').showModal(); $('#vibL').closest('details.sset') && ($('#vibL').closest('details.sset').open = true); $('#vibL').closest('details.sgrp') && ($('#vibL').closest('details.sgrp').open = true); $('#vibL').open = true; }); await w(400);
  await ev(() => $('#vibL').scrollIntoView({ block: 'center' })); await w(300); await ev(() => $('[data-vbz="gesehen"]').click()); await w(100); await shot('vib');
  check('einzelne Bedeutung aus', await ev(async () => { const zz = n => new Promise(r => setTimeout(r, n)); await zz(500); const n0 = _v.length; vib('merk'); await zz(400); const n = _v.length; vib('gesehen'); await zz(100); return n > n0 && state.opts.vibAus.gesehen === 1 && (window._v?.length ?? 0) === n && $('[data-vbz="gesehen"]').getAttribute('aria-checked') === 'false' && SU_KEYS.has('vibAus'); }));
  await ev(() => $('[data-vballe]').click()); check('Alle wieder an', await ev(() => !Object.keys(state.opts.vibAus).length));
  // schmales Gerät
  await closeDialogs(p); await p.setViewportSize({ width: 360, height: 740 }); await ev(() => openDetail('tv', 1396)); await w(2500); await ev(() => $('#dTabs [data-dtab]').click()); await w(700); check('Knöpfe sichtbar', await ev(() => $$('#detail .dgrid button').filter(b => b.offsetWidth).length > 5));
  r = await ev(() => $$('#detail .dgrid button').filter(b => b.offsetWidth && (b.scrollWidth > b.clientWidth + 1 || [...b.children].length > 1 && b.children[0].getBoundingClientRect().right > b.children[1].getBoundingClientRect().left + 1)).map(b => b.textContent)); await ev(() => $('#detail .dgrid')?.scrollIntoView({ block: 'center' })); await w(400); await shot('360');
  check('360 Pixel: nichts läuft ineinander', !r.length, r.join(', '));
  await browser.close(); finish(errors);
})();
