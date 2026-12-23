// 4.37: Einstellungen ohne „Speichern“, Schlüssel prüfen, erster Start, Gesehen-Knöpfe, Sammelkarten-Auswahl, Originaljahr, kleine Fehler
const { start, OUT, BASE, PAGE } = require('./lib');
(async () => {
  let bad = 0; const check = (n, ok, x = '') => { console.log((ok ? '✓ ' : '✗ ') + n + (x ? ' – ' + x : '')); if (!ok) bad++; };
  const { browser, ctx, page: p, errors } = await start(), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: `${OUT}/v437-${n}.png` });
  const part = async (n, f) => { try { await f(); } catch (e) { check(n, false, e.message.split('\n')[0]); } await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(300); };
  await part('⚙', async () => {
    check('⚙ kein Speichern-Knopf, keine Fertig-Leiste', await ev(() => { openSettings('#secNotify'); return !$('#settingsSave') && $('#setupRow').hidden; })); await w(700);
    check('🙂 „Tage dabei“ ist an und schaltbar', await ev(() => { const a = $('#optDayCnt').checked; $('#optDayCnt').click(); const b = state.opts.dayCnt; $('#optDayCnt').click(); return a && b === false && state.opts.dayCnt === true && document.querySelectorAll('#optDays').length === 1; }));
    check('⚙ Schalter gleich breit', await ev(() => new Set([...document.querySelectorAll('#secNotify .togcol > .tog')].map(x => Math.round(x.getBoundingClientRect().width))).size === 1)); await shot('schalter');
    const n = await ev(() => { $('#settings').close(); openSettings('#secProv'); return state.selected.length; }); await p.waitForSelector('#provList input:checked'); await ev(() => { window._ld = 0; const l = loadView; loadView = (...a) => { _ld++; return l(...a); }; });
    await ev(() => $('#provList input:checked').click()); check('📺 Haken gilt sofort, lädt noch nicht neu', await ev(n => state.selected.length < n && store.get('su_providers').length === state.selected.length && _ld === 0, n)); await ev(() => $('#settings').close()); await w(200); check('📺 lädt einmal beim Schließen', await ev(() => _ld === 1));
  });
  await part('🔑', async () => {
    let z = 401; await ctx.route('**/3/configuration**', r => z ? r.fulfill({ status: z, body: '{}', headers: { 'access-control-allow-origin': '*' } }) : r.fulfill({ status: 200, body: '{}', headers: { 'access-control-allow-origin': '*' } }));
    await ev(() => openSettings('#secKey')); await w(500); await p.click('#keyChange'); await p.fill('#keyInput', 'falsch'); await p.click('#keySave'); await w(500);
    check('🔑 falscher Schlüssel: der alte bleibt', await ev(() => getKey() === 'eyJ.proxy-injected' && /alte bleibt/.test($('#keyMsg').textContent))); await shot('schluessel');
    z = 500; await p.click('#keySave'); await w(400); check('🔑 keine Antwort: der alte bleibt', await ev(() => getKey() === 'eyJ.proxy-injected' && /Keine Antwort/.test($('#keyMsg').textContent)));
    z = 0; await p.fill('#keyInput', 'eyJ.proxy-injected2'); await p.click('#keySave'); await p.waitForFunction(() => getKey() === 'eyJ.proxy-injected2'); check('🔑 richtiger wird übernommen', await ev(() => !$('#keySaved').hidden)); await ev(() => localStorage.su_key = 'eyJ.proxy-injected');
    await ev(() => { $('#settings').close(); openSettings('#secOmdb'); }); await w(400); await p.click('#omdbChange'); await p.fill('#omdbInput', 'neu1'); await p.click('#omdbSave'); await p.waitForFunction(() => getOmdb() === 'neu1'); check('🍅 OMDb-Schlüssel geprüft', true);
    await p.click('#omdbChange'); await p.fill('#omdbInput', ''); await p.click('#omdbSave'); check('🍅 Entfernen fragt erst', await ev(() => $('#dangerDlg').open && getOmdb() === 'neu1'));
  });
  await part('👁', async () => {
    await ev(async () => { const r = (await tmdb('/movie/top_rated', { language: LANG })).results.slice(0, 6), S = {}; r.forEach((x, i) => S['movie:' + x.id] = { type: 'movie', id: x.id, title: x.title, poster: x.poster_path, year: x.release_date.slice(0, 4), date: x.release_date, vote: x.vote_average, votes: x.vote_count, genreIds: x.genre_ids, genreNames: ['Drama'], minutes: 100, ctry: ['US'], rating: i % 2 ? 4 : 5, seenAt: Date.now() - i * 1e8 }); S['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', year: '2008', date: '2008-01-20', genreIds: [18], genreNames: ['Drama'], minutes: 100, ctry: ['US'], rating: 3, seenAt: Date.now() }; seen = S; saveSeen(); state.view = 'seen'; renderNav(); loadView(true); }); await w(1200);
    check('👁 Kategorien und offene Folgen eingeklappt', await ev(() => $('#seenCats').hidden && $('#seenGap').hidden && !$('#btnCats').hidden && !$('#btnGap').hidden));
    await p.setViewportSize({ width: 360, height: 780 }); check('👁 Zeile passt bei 360 px', await ev(() => { const l = $('#btnLayout2').getBoundingClientRect(); return l.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; })); await p.setViewportSize({ width: 412, height: 838 });
    await p.click('#btnCats'); check('🏷 klappt auf', await ev(() => document.querySelectorAll('#seenCats [data-sc]').length > 5)); await p.click('#seenCats [data-sc="scifi"]'); await w(300); await p.click('#btnCats'); await w(200);
    check('🏷 zu: gewählte Kategorie bleibt, unter der Sortierung', await ev(() => !$('#seenCats').hidden && document.querySelectorAll('#seenCats [data-sc]').length === 1 && $('#seenCats').getBoundingClientRect().top > $('#listSort').getBoundingClientRect().top)); await shot('gesehen'); await p.click('#seenCats [data-sc]'); await w(300); check('🏷 abgewählt: Reihe weg', await ev(() => $('#seenCats').hidden));
    await p.click('#btnGap'); await w(200); check('☑ öffnet die Liste', await ev(() => $('#seenGap').open && !$('#seenGap').hidden)); await p.click('#btnGap'); await w(200); check('☑ schließt sie', await ev(() => $('#seenGap').hidden));
  });
  await part('📊', async () => {
    await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await w(2200); check('📊 Durchschnitt mit Komma', await ev(() => [...document.querySelectorAll('.tile .v')].some(x => /^4,\d ★$/.test(x.textContent))), await ev(() => [...document.querySelectorAll('.tile .v')].map(x => x.textContent).join(' | ')));
    check('📊 fünf Sterne passen', await ev(() => [...document.querySelectorAll('.grid.mini .stars')].every(x => x.scrollWidth <= x.clientWidth))); await shot('statistik'); check('✨ Dein Jahr ruhig', await ev(() => getComputedStyle(document.querySelector('[data-story]')).backgroundImage === 'none')); await ev(() => $('#optYearBox').click()); await w(1200); check('✨ Dein Jahr ausblendbar', await ev(() => !document.querySelector('[data-story]') && !!document.querySelector('.tiles'))); await ev(() => $('#optYearBox').click()); await w(300);
  });
  await part('📅', async () => {
    check('📅 Originaljahr in Suche und Entdecken', await ev(async () => { const r = await tmdb('/search/multi', { query: 'Chihiros Reise', language: LANG }); return norm(r.results[0]).year === '2001' && discoverSpecs().every(x => !('region' in x.params)); }));
    await ev(() => { seen['movie:129'] = { type: 'movie', id: 129, title: 'Chihiro', year: '2003', date: '2003-06-19', genreIds: [16, 10751], rating: 4, seenAt: 1 }; detailCache.delete('movie:129'); openDetail('movie', 129); }); await p.waitForSelector('#detailBody .provleg', { timeout: 30000 }); await w(600); check('📅 altes Jahr wird berichtigt', await ev(() => seen['movie:129'].year === '2001'));
    check('🇩🇪 deutscher Kinostart steht im Titel dabei', await ev(() => /🇩🇪 im Kino ab 2003/.test($('#detailBody .sub').textContent)));
    check('📅 Hintergrund gleicht Altes an, ohne Öffnen', await ev(async () => { localStorage.removeItem('su_yearfix'); watch['movie:8392'] = { type: 'movie', id: 8392, title: 'Totoro', year: '2007', added: 1 }; await yearSweep(); const j = watch['movie:8392'].year; delete watch['movie:8392']; saveWatch(); return j === '1988' && localStorage.su_yearfix === '1'; }));
    check('⭐ Kinderstern nur beim Familientitel', await ev(() => { seen['movie:1'] = { genreIds: [18] }; const a = starsHTML('movie:1', 4), b = starsHTML('movie:129', 4); delete seen['movie:1']; return !/ ges/.test(a) && / ges/.test(b); }));
    check('▶ Erklärung nur zu dem, was da ist', await ev(() => ['deep', 'srch', 'jw'].every(k => !!document.querySelector('#dProvLinks .lk.' + k) === (getComputedStyle(document.querySelector('.provleg .l-' + k)).display !== 'none')))); await shot('titel');
    check('🗣 (Stimme)', await ev(() => personTile({ id: 1, name: 'x', role: 'Bär (voice)' }).includes('Bär (Stimme)')));
    await ev(() => { syncDisconnect(); }); await w(300); check('🔄 TMDB trennen fragt in der App', await ev(() => $('#dangerDlg').open && /TMDB-Konto trennen/.test($('#dangerTitle').textContent))); await shot('trennen');
  });
  await part('🎬', async () => {
    await ev(() => { state.view = 'more'; state.more = 'kino'; renderNav(); loadView(true); }); await p.waitForSelector('#grid .card .note', { timeout: 40000 }); await w(1500);
    const z = await ev(async () => { const l = [...document.querySelectorAll('#grid .card')].slice(0, 12).map(c => [+c.dataset.id, c.querySelector('.meta')?.textContent || '']); let ok = 0; for (const [id, t] of l) { const d = await titleDetails('movie', id); if (t.includes(d.release_date.slice(0, 4))) ok++; } return [ok, l.length]; }); check('🎬 Kino zeigt dasselbe Jahr wie das Titel-Fenster', z[0] === z[1] && z[1] > 5, z.join(' von '));
  });
  await part('ⓘ', async () => {
    await ev(() => openExplore()); await w(500); const t = () => ev(() => { const h = document.querySelector('#exDlg [data-i]'); return !h.hidden; }); const a = await t(); await p.click('#exDlg .ibt'); const b = await t(); await p.click('#exDlg .ibt'); check('ⓘ Stöbern: zu, auf, zu', !a && b && !(await t()));
    await ev(() => { document.querySelector('#exDlg').close(); openSettings('#secLang'); }); await w(700); const on = await ev(() => $('#langOn').checked); await p.click('#secLang .ibt'); check('ⓘ Sprachen: zeigt Text, schaltet nichts um', await ev(on => $('#langOn').checked === on && !document.querySelector('#secLang [data-i]').hidden, on)); await shot('sprachen');
  });
  await part('🃏', async () => {
    await ev(() => { state.view = 'people'; state.pcards = true; renderNav(); loadView(true); }); await p.waitForSelector('#cSort'); await w(2500); check('🃏 Auswahl statt Knopfreihen, Text hinter ⓘ', await ev(() => $('#cHelp').hidden && $('#cSort').options.length === 6)); await p.click('[data-chelp]'); check('🃏 ⓘ zeigt den Text', await ev(() => !$('#cHelp').hidden)); await p.selectOption('#cSort', 'rare'); await w(300); check('🃏 Sortierung gemerkt', await ev(() => cardOpt.sort === 'rare' && $('#cSort').value === 'rare')); await shot('karten');
  });
  await part('👋', async () => {
    const c = await browser.newContext({ viewport: { width: 412, height: 838 }, serviceWorkers: 'block' }), q = await c.newPage(); await q.goto(BASE + PAGE); await q.evaluate(() => { localStorage.clear(); localStorage.su_lastver = '9.9'; localStorage.su_gladeat = String(Date.now()); }); await q.reload(); await q.waitForTimeout(800);
    await q.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openSettings(); }); await q.waitForTimeout(400); check('👋 ohne Schlüssel: gesperrt', await q.evaluate(() => !$('#setupRow').hidden && $('#setupDone').disabled));
    await q.fill('#keyInput', 'eyJ.proxy-injected'); await q.click('#keySave'); await q.waitForSelector('#provList input', { timeout: 30000 }); await q.waitForTimeout(500); check('👋 springt zu den Diensten', await q.evaluate(() => { const r = $('#provList').getBoundingClientRect(); return $('#secProv').open && r.top > 0 && r.top < innerHeight; })); await q.evaluate(() => { const l = [...document.querySelectorAll('#provList input')]; if (!l.some(x => x.checked)) l[2].click(); }); await q.waitForTimeout(300);
    check('👋 Schlüssel und Dienst da: Fertig', await q.evaluate(() => !$('#setupDone').disabled && /Fertig/.test($('#setupDone').textContent))); await q.screenshot({ path: OUT + '/v437-start.png' }); await q.click('#setupDone'); await q.waitForSelector('#grid .card', { timeout: 40000 }); check('👋 danach laden Titel, Leiste kommt nicht wieder', await q.evaluate(() => localStorage.su_setupdone === '1' && (setupRow(), $('#setupRow').hidden))); await c.close();
  });
  check('Keine Programmfehler', !errors.length, errors.join(' | ')); await browser.close(); process.exit(bad ? 1 : 0);
})();
