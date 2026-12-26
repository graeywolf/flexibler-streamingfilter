const { start, check, finish } = require('./lib.js');   // Funde des Code-Prüfers zu 4.76: Zettel beim Wiedermerken, altes Datum, Auswahl in Fenstern
(async () => {
  const { browser, page: p, errors } = await start({ omdb: false }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  const K = 'movie:27205', zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(400); };
  const lang = async s => { const l = p.locator(s); await l.scrollIntoViewIfNeeded(); await w(500); const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await w(750); await p.mouse.up(); await w(450); };
  const ein = (seenX, watchX) => ev(async ([K, s, x]) => { const it = record(norm(await titleDetails('movie', 27205), 'movie')); seen = s ? { [K]: { ...it, rating: 3, seenAt: 1e12, ...s } } : {}; watch = x ? { [K]: { ...it, added: 5, ...x } } : {}; diary = []; store.set('su_weg', {}); store.set('su_diary', diary); saveSeen(); saveWatch(); }, [K, seenX, watchX]);

  // 1 Zettel und Listen kommen beim Wiedermerken mit
  await ein({ wasWatch: { memo: 'von Mia', lists: ['a'] } }, null); await ev(K => maDo('merk', null, [K]), K); check('Wiedermerken: Zettel und Listen bleiben', await ev(K => watch[K]?.memo === 'von Mia' && watch[K].lists?.[0] === 'a' && !!seen[K] && noteOf(K) === 'von Mia', K));
  await ein({ wasWatch: { memo: 'von Mia', lists: ['a'] } }, null); await ev(() => { state.view = 'seen'; renderNav(); loadView(true); }); await p.waitForSelector('#grid > .card'); await w(700); await lang('#grid > .card >> nth=0 >> .poster');
  check('Gesehen: „Auch merken“ steht ganz oben', await ev(() => /Auch merken/.test($('#tileMenu:not([hidden]) button').textContent))); await p.click('#tileMenu [data-tm="also"]'); await w(500); check('… und behält den Zettel', await ev(K => watch[K]?.memo === 'von Mia', K));
  await lang('#grid > .card >> nth=0 >> .poster'); check('Gemerkt: oben steht das Gegenteil', await ev(() => /Von der Merkliste/.test($('#tileMenu:not([hidden]) button').textContent))); await p.mouse.click(5, 5); await w(300);
  // 2 „Doch nicht gesehen“ überschreibt keinen neueren Eintrag
  await ein({ wasWatch: { memo: 'alt' } }, { memo: 'neu' }); await ev(K => mselDo('move', null, K), K); await w(300); check('Doch nicht gesehen: neuer Zettel bleibt', await ev(K => watch[K]?.memo === 'neu' && !seen[K], K));
  // 3 heute heißt heute, ↶ bringt auch die aufgehobenen Sterne zurück
  await ein(null, null); await ev(K => store.set('su_weg', { [K]: { s: { rating: 4, seenAt: 1.7e12 }, t: Date.now() } }), K); await ev(K => maDo('seennow', null, [K]), K); check('Heute gesehen: Datum von heute, alte Sterne', await ev(K => istHeute(seen[K].seenAt) && seen[K].rating === 4 && !seen[K].late, K));
  await ev(() => $('#toast').click()); await w(300); check('↶: aufgehobene Sterne wieder da', await ev(K => !seen[K] && goneL()[K]?.s.rating === 4 && !diary.length, K));
  // 7 gemerkt und gesehen zugleich, aus der Merkliste heraus
  await ein({}, { memo: 'x' }); await ev(() => { state.view = 'watch'; renderNav(); loadView(true); }); await p.waitForSelector('#grid > .card'); await w(700); await lang('#grid > .card >> nth=0 >> .poster'); await p.click('#tileMenu [data-tm="mehr"]'); await w(300); await lang('#grid > .card >> nth=0 >> .poster'); await p.click('#tileMenu [data-mm="seennow"]'); await w(500);
  check('Merkliste: schon Gesehenes geht von der Liste', await ev(K => !watch[K] && istHeute(seen[K].seenAt) && seen[K].rating === 3 && noteOf(K) === 'x', K));
  await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await p.waitForSelector('#grid > .card'); await w(800);

  // 5 Auswahl im Hauptbild, dann im Fenster lange drücken: das gewöhnliche Menü, sichtbar vorn
  const P = n => `#personGrid .card:not([hidden]) >> nth=${n} >> .poster`, bereit = () => p.waitForFunction(() => personState?.infos && $('#personGrid .card'), null, { timeout: 40000 }), zahl = () => ev(() => $('#selBar')?.textContent.match(/\d+ gewählt/)?.[0] || '');
  await lang('#grid > .card >> nth=0 >> .poster'); await p.click('#tileMenu [data-tm="mehrere"]'); await w(300); await ev(() => openPerson(6193)); await bereit(); await w(600); await lang(P(0));
  check('Im Fenster kommt das Menü des Titels', await ev(() => { const m = $('#tileMenu:not([hidden])'); if (!m) return false; const b = m.getBoundingClientRect(); return m.closest('#credDlg') && !!document.elementFromPoint(b.x + b.width / 2, b.y + 20)?.closest('#tileMenu') && !!m.querySelector('[data-tm="mehrere"]'); }));
  await p.click('#tileMenu [data-tm="mehrere"]'); await w(300); check('Neue Auswahl im Fenster löst die alte ab', await zahl() === '1 gewählt' && await ev(() => !document.querySelector('#grid .msa') && MA.wo.id === 'credDlg'));
  // 6 Neuzeichnen behält die Markierung
  await ev(() => $('#credBody [data-cact="sort"]').click()); await w(500); check('Umsortiert: Markierung bleibt', await ev(() => document.querySelectorAll('#personGrid .msa').length === 1));
  // 4 Zurück-Geste (cancel) beendet erst die Auswahl
  await p.keyboard.press('Escape'); await w(600); check('Zurück im Fenster: nur die Auswahl endet', await zahl() === '' && await ev(() => $('#credDlg').open)); await p.keyboard.press('Escape'); await w(900);
  // 10 kein stehengebliebener Verlaufseintrag
  check('Danach ist das Fenster zu und der Verlauf sauber', await ev(() => !$('#credDlg').open && !history.state?.sfSel && !MA.an)); await zu();
  // 8 Netzfehler wird nicht als „keine andere Fassung“ gemerkt
  await ev(() => { window.wdSparql0 = wdSparql; wdSparql = async () => [['Q1', 332562, 2018], ['Q2', 22692, 1937]].map(([q, tm, y]) => ({ me: { value: 'e/Q1' }, s: { value: 'e/Q2' }, sLabel: { value: 'A Star Is Born' }, ty: { value: 'e/Q11424' }, x: { value: 'e/' + q }, xLabel: { value: 'A Star Is Born' }, tm: { value: String(tm) }, n: { value: '40' }, date: { value: y + '-01-01' } })); window.tmdb0 = tmdb; tmdb = async (u, ...r) => { if (/movie\/22692/.test(u)) throw new Error('NETZ'); return tmdb0(u, ...r); }; });
  const nv = await ev(async () => { nvMem.clear(); await mxReady(); delete mxWd['nv:movie:332562']; const e = await nvHol('movie:332562').catch(x => String(x)); tmdb = tmdb0; wdSparql = wdSparql0; return [Array.isArray(e?.l), nvMem.has('movie:332562'), !!mxWd['nv:movie:332562']].join(); }); check('Netzfehler bleibt nicht 30 Tage gemerkt', nv === 'true,false,false', nv);
  // Akku: verdeckter Raum und geschlossene Packung fordern keine Bilder mehr an
  const raf = () => ev(async () => { let n = 0; const o = requestAnimationFrame; window.requestAnimationFrame = f => { n++; return o(f); }; await new Promise(r => setTimeout(r, 1500)); window.requestAnimationFrame = o; return n; });
  await ev(() => { openRoom("r"); }); await p.waitForFunction(() => $('#roomDlg').open && $('#scrTv'), null, { timeout: 15000 }); await w(1500); const auf = await raf();
  await ev(() => raiseDlg($('#moodDlg') || $('#aboutDlg') || [...document.querySelectorAll('dialog')].find(d => d.id !== 'roomDlg'))); await w(1500); const verdeckt = await raf(); check('Verdeckter Raum steht still', auf > 20 && verdeckt < 8 && await ev(() => !!$('.room.ruht')), auf + ' → ' + verdeckt);
  await ev(() => topDialog().close()); await w(1500); check('… und läuft danach weiter', await raf() > 20 && await ev(() => !$('.room.ruht')));
  // Miniserie: schwarzes Stück rechts im Genre-Streifen, mit nur einer Anfrage je Serie
  await zu(); const mini = await ev(async () => { const u = [], t0 = tmdb; tmdb = (x, ...r) => { u.push(x); return t0(x, ...r); }; for (const i of [87739, 1396]) { providerCache.delete('tv:' + i); detailCache.delete('tv:' + i); await titleProviders('tv', i); } tmdb = t0;
    const h = i => cardHTML({ type: 'tv', id: i, title: 'x', genres: [18] }, providerCache.get('tv:' + i)); return [u.length, /class="mn"/.test(h(87739)), /class="mn"/.test(h(1396)), providerCache.get('tv:87739').ids.length > 0].join(); });
  check('Miniserie: schwarzes Stück im Streifen, eine Anfrage je Serie', mini === '2,true,false,true', mini);
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
