// ⏱ Tempo-Messung mit vielen Titeln. Aufruf: NODE_PATH=$(npm root -g) node tools/tempo.js [200 500 1000 2000]
// Erfundene Titel, TMDB-Antworten im Browser simuliert (100 ms, echte Größe), Prozessor 4-fach gedrosselt. Allein laufen lassen, sonst sind die Zahlen falsch.
const { start } = require('../tests/lib');
const NS = process.argv.slice(2).map(Number).filter(Boolean), OUT = [];
const mock = () => {   // läuft vor der App: beantwortet Titel-Anfragen selbst und zählt
  window.__n = {}; const echt = window.fetch.bind(window); let vorl = null; const J = x => new Response(x, { status: 200, headers: { 'content-type': 'application/json' } });
  window.__long = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__long.push([e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true }); } catch {}
  window.fetch = async (u, o) => {
    const s = String(u?.url || u), m = s.match(/api\.themoviedb\.org\/3\/(movie|tv)\/(9\d{6})(\/[^?]*)?/);
    if (!m) return echt(u, o); const art = m[3] ? m[3] : 'titel'; window.__n[art] = (window.__n[art] || 0) + 1;
    vorl ||= JSON.parse(localStorage.__vorl); await new Promise(r => setTimeout(r, 100)); const id = +m[2];
    if (m[3] === '/watch/providers') return J(JSON.stringify({ id, results: { DE: { flatrate: [{ provider_id: [8, 9, 337, 30, 350, 531][id % 6] }] } } }));
    if (m[3]?.includes('credits')) return J(JSON.stringify({ id, cast: Array.from({ length: 20 }, (_, i) => ({ id: 5000 + (id * 7 + i * 13) % 3000, name: 'Person ' + (id * 7 + i * 13) % 3000, character: 'Rolle', order: i, popularity: 5 })), crew: [] }));
    if (m[3]) return J(JSON.stringify({ id, results: [], episodes: [] }));
    return J(vorl[m[1]].replace(/"id":\d+/, '"id":' + id).replace(/"(title|name)":"[^"]*"(?=,"(video|networks|next_episode_to_air|vote_average|number_of_episodes))/, (x, a) => `"${a}":"Testtitel ${id}"`));
  };
};
const seed = n => {
  const t = Date.now(), G = [18, 35, 28, 53, 878, 27, 10749, 16], N = { 18: 'Drama', 35: 'Komödie', 28: 'Action', 53: 'Thriller', 878: 'Science Fiction', 27: 'Horror', 10749: 'Liebesfilm', 16: 'Animation' }, W = {}, S = {};
  const mk = (id, i) => { const ty = i % 4 === 3 ? 'tv' : 'movie', y = 1960 + i * 7 % 66, g = [G[i % 8], G[(i >> 3) % 8]]; return { type: ty, id, title: 'Testtitel ' + id, poster: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', year: String(y), date: y + '-05-01', vote: 5 + i % 40 / 10, votes: 900, genreIds: g, genreNames: g.map(x => N[x]), minutes: 110, epMin: 45, ctry: ['US'], lang: 'en' }; };
  for (let i = 0; i < n; i++) { const a = mk(9000000 + i, i), b = mk(9500000 + i, i); W[a.type + ':' + a.id] = { ...a, added: t - i * 36e5, lastMine: [8] }; S[b.type + ':' + b.id] = { ...b, rating: 1 + i % 5, seenAt: t - i * 9e6, addedAt: t - i * 9e6 }; }
  localStorage.su_watch = JSON.stringify(W); localStorage.su_seen = JSON.stringify(S); localStorage.su_yearfix = '1';
  return Object.keys(localStorage).filter(k => k !== '__vorl').reduce((a, k) => a + k.length + localStorage[k].length, 0);
};
(async () => {
  for (const n of NS.length ? NS : [200, 500, 1000, 2000]) {
    const { browser, ctx, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), R = { Titel: n };
    await ctx.route('https://image.tmdb.org/**', r => r.fulfill({ status: 200, contentType: 'image/svg+xml', headers: { 'access-control-allow-origin': '*' }, body: '<svg xmlns="http://www.w3.org/2000/svg" width="185" height="278"><rect width="185" height="278" fill="#345"/></svg>' }));
    await p.evaluate(async () => { const f = async (t, id, a) => JSON.stringify(await (await fetch(`https://api.themoviedb.org/3/${t}/${id}?language=de-DE&append_to_response=${a}`, { headers: { Authorization: 'Bearer eyJ.proxy-injected' } })).json());
      window.__v = JSON.stringify({ movie: await f('movie', 550, 'external_ids,release_dates,videos,watch/providers,keywords'), tv: await f('tv', 1399, 'external_ids,content_ratings,videos,episode_groups,watch/providers,keywords') }); localStorage.__vorl = window.__v; });
    R['Speicher KB'] = Math.round(await p.evaluate(seed, n) / 1024);
    await ctx.addInitScript(mock); const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const neu = async () => { const t = Date.now(); await p.reload({ waitUntil: 'commit' }); await p.waitForSelector('#grid .card', { timeout: 60000 }); const r = Date.now() - t; await w(1500); await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(700); return r; };
    // Ansicht öffnen: bis zur ersten Kachel und bis fertig
    const auf = v => p.evaluate(async v => { const g = document.querySelector('#grid'), n0 = Object.values(__n).reduce((a, b) => a + b, 0), t0 = performance.now(), l0 = __long.length; let erst = 0, voll = 0; const nr = () => new Promise(r => requestAnimationFrame(r));
      document.querySelector(`#tabs [data-view="${v}"]`).click(); const re = v === 'watch' ? /gemerkt|prüfbar/ : /gesehen|Titel/i, st = () => document.querySelector('#status').textContent;
      for (;;) { await nr(); if (!erst && g.querySelector(':scope > .card') && state.view === v && (GRID_VIEW === v || /letzten Mal/.test(st()))) erst = performance.now() - t0; if (erst && !voll && GRID_VIEW === v) voll = 1; if (erst && GRID_VIEW === v && re.test(st()) && !/^(⚡|Prüfe|Lese|Lade)|↻/.test(st()) && !(typeof wl === 'object' && wl.n)) break; if (performance.now() - t0 > 120000) break; }
      const f = performance.now() - t0; await new Promise(r => setTimeout(r, 400)); scrollTo(0, 0); return { erst: Math.round(erst), fertig: Math.round(f), anfragen: Object.values(__n).reduce((a, b) => a + b, 0) - n0, blockiert: Math.round(Math.max(0, ...__long.slice(l0).map(x => x[1]))) }; }, v);
    // eine Bedienung: Zeit bis zum nächsten Bild nach Ende der Arbeit
    const tat = f => p.evaluate(async f => { const l0 = __long.length, t0 = performance.now(); await eval('(async()=>{' + f + '})()'); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); const t = performance.now() - t0; await new Promise(r => setTimeout(r, 300)); return { ms: Math.round(t), block: Math.round(Math.max(0, ...__long.slice(l0).map(x => x[1]))) }; }, f);
    const roll = () => p.evaluate(async () => { const l0 = __long.length; let max = 0, lang = 0, fr = 0, l = performance.now(); for (let i = 0; i < 180; i++) { scrollBy(0, 120); await new Promise(r => requestAnimationFrame(r)); const t = performance.now(), d = t - l; l = t; fr++; if (d > 50) lang++; max = Math.max(max, d); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 300)); return { ruckler: lang, laengster: Math.round(max) }; });
    const Z = (k, v) => { R[k] = v; };
    Z('Start', await neu());
    for (const [v, name, sort, filt] of [['watch', 'Merkliste', 'az', 'anime'], ['seen', 'Gesehen', 'az', 'top']]) {
      Z(name + ' erstes Mal', await auf(v)); await p.evaluate(() => { document.querySelector('#tabs [data-view="discover"]').click(); }); await w(1500); Z(name + ' nochmal', await auf(v));
      Z(name + ' scrollen', await roll());
      Z(name + ' sortieren', await tat(`const s=$('#listSort'); s.value='${sort}'; ${v === 'watch' ? 'state.opts.watchSort' : 'state.opts.listSort'}='${sort}'; await loadView(true)`));
      Z(name + ' filtern', await tat(`${v === 'watch' ? 'state.opts.watchFilter' : 'state.opts.seenFilter'}='${filt}'; await loadView(true)`)); await p.evaluate(v => { state.opts[v === 'watch' ? 'watchFilter' : 'seenFilter'] = 'all'; return loadView(true); }, v);
      Z(name + ' suchen (1. Buchstabe)', await tat(`state.lsq='T'; applyLs()`)); Z(name + ' suchen (weiter)', await tat(`state.lsq='Testtitel 9${v === 'watch' ? '0' : '5'}0001'; applyLs()`)); await p.evaluate(() => { state.lsq = ''; applyLs(); saveOpts(); return loadView(true); }); await w(1500);
      Z(name + ' speichern', await tat(v === 'watch' ? 'saveWatch()' : 'saveSeen()'));
    }
    await neu(); Z('Merkliste nach Neustart', await auf('watch')); Z('Gesehen nach Neustart', await auf('seen'));
    Z('Statistik', await tat(`state.view='stats'; renderNav(); await loadStats()`)); await w(1500);
    Z('Posterwand', await tat(`state.view='seen'; state.opts.wallIn_seen=true; renderNav(); await loadView(true)`)); await w(1200); Z('Posterwand sortieren', await tat(`$('#grid [data-ws="az"]').click()`)); await p.evaluate(() => { state.opts.wallIn_seen = false; saveOpts(); state.view = 'discover'; renderNav(); loadView(true); }); await w(1200);
    for (const [name, f] of [['Universum', 'openUniverse()'], ['Galaxie', 'openGalaxy()'], ['Personen-Netz', 'openNet()'], ['Nebelkarte', 'openFog()'], ['Filmfäden', 'openFaeden()'], ['Filmfäden nochmal', 'openFaeden()'], ['Farbsuche', 'openColq()'], ['Geschmacks-Waage', 'openScale()'], ['Jahres-Story', 'openStory(new Date().getFullYear())'], ['Kennst du das', 'openKd()'], ['Kalender', 'openCalendar()'], ['Einstellungen', 'openSettings()']]) {
      Z(name, await tat(`try { await Promise.race([${f}, new Promise(r=>setTimeout(()=>r(),20000))]) } catch (e) { console.warn(e) }`).catch(e => String(e).slice(0, 80))); await w(400); await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())).catch(() => {}); await w(800); if (!/^http/.test(p.url())) { await p.goto('about:blank'); await p.goBack().catch(() => {}); await neu(); }
    }
    Z('Arbeitsspeicher MB', Math.round(await p.evaluate(() => performance.memory.usedJSHeapSize) / 1048576)); if (errors.length) Z('Fehler', errors.slice(0, 3)); OUT.push(R); await browser.close(); console.log(JSON.stringify(R));
  }
  const kz = v => v == null ? '–' : typeof v !== 'object' ? String(v) : Object.entries(v).map(([k, x]) => `${k} ${x}`).join(' · ');
  console.log('\n' + ['', ...OUT.map(r => r.Titel)].join(' | ')); for (const k of Object.keys(OUT[0]).slice(1)) console.log([k, ...OUT.map(r => kz(r[k]))].join(' | '));
})();
