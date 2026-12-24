// 4.50: Merkliste ohne Warten – Bekanntes sofort, Fehlendes und Veraltetes im Hintergrund; Listen-Suche baut nur Treffer
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, ctx, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  let titel = 0, langsam = 0;
  await ctx.route(/api\.themoviedb\.org\/3\/(movie|tv)\/\d+\?/, async r => { titel++; if (langsam) await new Promise(z => setTimeout(z, langsam)); await r.continue().catch(() => {}); });
  const ruhe = () => p.waitForFunction(() => !wl.n && !/↻/.test($('#status').textContent), null, { timeout: 60000 });
  // 90 echte Titel ohne jede Zusatzangabe merken
  const N = await ev(async () => {
    localStorage.su_newscheck = String(Date.now()); localStorage.su_yearfix = '1'; const l = [];
    for (const g of [1, 2, 3]) l.push(...(await tmdb('/movie/top_rated', { page: g, language: LANG })).results.map(x => norm(x, 'movie')), ...(await tmdb('/tv/top_rated', { page: g, language: LANG })).results.slice(0, 10).map(x => norm(x, 'tv')));
    const t = Date.now(); l.forEach((x, i) => { watch[keyOf(x.type, x.id)] = { ...record(x), added: t - i * 1000 }; }); saveWatch(); detailCache.clear(); return Object.keys(watch).length;
  });
  langsam = 400; await ev(() => { state.view = 'watch'; state.opts.watchSort = 'added'; saveOpts(); renderNav(); }); titel = 0;
  const t0 = await ev(async () => { const t = performance.now(); await loadView(true); return [Math.round(performance.now() - t), $$('#grid > .card').length, $('#status').textContent]; });
  check('erstes Mal: Kacheln sofort, obwohl noch nichts geladen ist', t0[0] < 400 && t0[1] === 60 && /↻/.test(t0[2]), JSON.stringify(t0)); await p.screenshot({ path: path.join(OUT, 'v450-sofort.png') });
  await p.waitForFunction(() => wl.q.length < 75, null, { timeout: 20000 }); check('Kacheln füllen sich an Ort und Stelle', await ev(() => $$('#grid > .card').slice(0, 3).every(c => c.querySelector('.rating'))));
  // beim Scrollen kommt zuerst dran, was zu sehen ist, und nichts springt
  await ev(() => scrollTo(0, 3000)); await w(400);
  await ev(() => { window.c0 = () => { window.ck ||= (c => keyOf(c.dataset.type, c.dataset.id))($$('#grid > .card').find(c => c.getBoundingClientRect().top > 200)); const [t, i] = window.ck.split(':'); return Math.round($(`#grid > .card[data-type="${t}"][data-id="${i}"]`).getBoundingClientRect().top); }; });
  const sicht = await ev(() => { const v = $$('#grid > .card').filter(c => { const b = c.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; }).map(c => keyOf(c.dataset.type, c.dataset.id)); return [v.filter(k => wl.q.includes(k)).every(k => wl.q.indexOf(k) < v.length), c0()]; });
  check('Sichtbares zuerst', sicht[0]); langsam = 0; await ruhe(); await w(200); const y1 = await ev(() => c0());
  check('was man gerade ansieht, bleibt stehen', Math.abs(y1 - sicht[1]) < 60, sicht[1] + ' → ' + y1); check('jeder Titel nur einmal gefragt', titel === N, titel + ' von ' + N); check('danach alles da', await ev(() => Object.keys(watch).every(k => wlD(k)?.genres && wlInfo(k))));
  // Neustart
  await w(800); await p.reload(); await p.waitForSelector('#grid .card', { timeout: 40000 }); await w(900); await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(500); titel = 0;
  await ev(() => { state.view = 'watch'; renderNav(); return loadView(true); }); await w(900);
  check('nach Neustart: sofort vollständig, keine Titel-Anfrage', titel === 0 && await ev(() => !!$('#grid > .card .rating') && !/↻/.test($('#status').textContent)), titel + ' · ' + await ev(() => $('#status').textContent));
  check('Sortieren „★ TMDB“ stimmt', await ev(async () => { state.opts.watchSort = 'vote'; await loadView(true); const v = $$('#grid > .card').map(c => wlD(keyOf(c.dataset.type, c.dataset.id)).vote_average); return v.every((x, i) => !i || v[i - 1] >= x); }));
  check('Filter Anime geht ohne Laden', await ev(async () => { state.opts.watchFilter = 'anime'; await loadView(true); const n = $$('#grid > .card').length, s = Object.keys(watch).filter(k => isAnimeIt(wlD(k).genres.map(g => g.id), wlD(k).original_language)).length; state.opts.watchFilter = 'all'; state.opts.watchSort = 'added'; await loadView(true); return n === s && n > 0; }));
  // Suche: Titel, der noch nicht gebaut ist
  const su = await ev(() => {
    scrollTo(0, 0); const k = Object.keys(watch).sort((a, b) => watch[a].added - watch[b].added)[0]; state.lsq = watch[k].title; applyLs();
    const s = $$('#grid > .card').filter(c => !c.hidden).map(c => keyOf(c.dataset.type, c.dataset.id)), n = $('#lsN').textContent; state.lsq = 'e'; applyLs();
    const e = $('#lsN').textContent, soll = Object.values(watch).filter(x => qaNormT(x.title + ' ' + x.year).includes('e')).length; state.lsq = ''; applyLs(); return [s.includes(k), n, e, soll, $$('#grid > .lsx').length, $$('#grid > .card').length];
  });
  check('Suche findet auch noch nicht gebaute Titel', su[0] && su[1].endsWith('/ ' + N), JSON.stringify(su)); check('Zahl der Treffer stimmt', su[2] === `${su[3]} / ${N}`); check('danach wieder normale Liste', su[4] === 0 && su[5] >= 60);
  const alle = await ev(async () => { for (let i = 0; i < 12; i++) { scrollTo(0, document.body.scrollHeight); await new Promise(r => setTimeout(r, 120)); } const k = $$('#grid > .card').map(c => c.dataset.type + c.dataset.id); return [k.length, new Set(k).size]; });
  check('beim Scrollen kommen alle, keiner doppelt', alle[0] === N && alle[1] === N, alle.join(' '));
  // älter als 6 Stunden: nachfragen, „Nicht mehr bei“ erkennen
  titel = 0; const alt = await ev(async () => { scrollTo(0, 0); const k = Object.keys(watch)[0]; wl.m[k].t -= 25 * 36e5; watch[k].lastMine = [8, 9, 337, 30, 350]; await loadView(true); return k; }); await w(200); await ruhe(); await w(300);
  check('Veraltetes wird nachgefragt, nur das', titel === 1 && await ev(k => !!wlFresh(k), alt), String(titel)); check('„Nicht mehr bei“ wird dabei erkannt', await ev(k => /Nicht mehr bei/.test(watch[k].note || ''), alt));
  // Ruhe: Auffrischen sortiert nicht um und zeigt keinen Zähler
  const ruh = await ev(async () => { scrollTo(0, 0); state.opts.watchSort = 'vote'; const ks = Object.keys(watch); ks.forEach(k => { wl.m[k].t -= 25 * 36e5; wl.m[k].d.vote_average = Math.random() * 10; detailCache.delete(k); }); await loadView(true); const o = () => $$('#grid > .card').map(c => c.dataset.id).join(), a = o(), st = new Set(); for (let i = 0; i < 400 && (wl.n || i < 3); i++) { st.add($('#status').textContent); await new Promise(r => setTimeout(r, 50)); } const b = o(); await loadView(true); const c = o(); state.opts.watchSort = 'added'; await loadView(true); return [a === b, b !== c, [...st].some(x => /↻/.test(x)), wl.n]; });
  check('Auffrischen: Reihenfolge bleibt stehen, kein ↻', ruh[0] && !ruh[2], JSON.stringify(ruh)); check('neue Reihenfolge beim nächsten Öffnen', ruh[1]);
  // offline
  await ev(() => { for (const k in wl.m) wl.m[k].t -= 25 * 36e5; }); await ctx.setOffline(true); await ev(() => loadView(true)); await w(700);
  check('offline: Liste bleibt vollständig stehen', await ev(() => !!$('#grid > .card .rating') && $$('#grid > .card').length >= 60 && !wl.n), await ev(() => $('#status').textContent)); await ctx.setOffline(false);
  check('Angefangene Serie steht sofort unter „Als Nächstes“', await ev(async () => { const k = Object.keys(watch).find(x => x.startsWith('tv:') && progressStats(x, wlD(x)).aired > 3); progress[k] = { type: 'tv', id: +k.slice(3), title: watch[k].title, poster: watch[k].poster, eps: { 1: [1] }, updated: Date.now() }; saveProgress(); await loadView(true); return /Als Nächstes/.test($('#grid .nextbar')?.textContent || '') && !!$(`#grid .nx[data-id="${k.slice(3)}"]`); }));
  check('„Als Nächstes“ steht auch beim allerersten Öffnen gleich mit da', await ev(async () => { wl.m = {}; detailCache.clear(); await loadView(true); return !!$('#grid .nextbar .nx') && wl.miss; }));
  await ruhe(); await p.screenshot({ path: path.join(OUT, 'v450-fertig.png') });
  // von der Merkliste nehmen über den Knopf im Titel-Fenster
  const weg = await ev(() => Object.keys(watch).find(x => !progress[x])); await ev(k => { const [t, i] = k.split(':'); openDetail(t, +i); }, weg); await p.waitForSelector('#detailBody [data-act="watch"]'); await p.click('#detailBody [data-act="watch"]'); await w(500); await ev(() => $('#detail').close()); await w(900);
  check('von der Merkliste genommen: Kachel verschwindet', await ev(k => !watch[k] && !$(`#grid > .card[data-type="${k.split(':')[0]}"][data-id="${k.split(':')[1]}"]`), weg));
  await browser.close(); finish(errors);
})();
