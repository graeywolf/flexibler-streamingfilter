// Schlechtes Netz und große Sammlung (Lauf 7): Zeitgrenze, Nochmal-Knopf, gemerkte Startdaten, Merkliste sofort, lange Listen
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 155]] });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const shut = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const part = async (n, f) => { try { await f(); } catch (e) { check(n + ': Ablauf', false, e.message.split('\n')[0]); } await shut(); await w(300); };
  await p.waitForSelector('#grid .card', { timeout: 40000 }); await w(2500);
  await part('📶', async () => {
    const a = await ev(async () => {
      const real = window.fetch; let n = 0; TMDB_WAIT = 700;
      window.fetch = (u, o) => { if (String(u?.url || u).includes('/movie/603?') && n++ === 0) return new Promise((_, no) => o.signal.addEventListener('abort', () => no(new Error('x')))); return real(u, o); };
      const d = await titleDetails('movie', 603).catch(e => e); window.fetch = real; TMDB_WAIT = 15000; return [d.title, n];
    });
    check('📶 hängende Anfrage: zweiter Versuch klappt', /Matrix/.test(a[0]) && a[1] === 2, a.join());
    check('📺 Verfügbarkeit kommt mit den Titeldaten', await ev(() => providerCache.has('movie:603')));
    const b = await ev(async () => {
      window.__f = window.fetch; window.fetch = () => Promise.reject(new TypeError('Failed to fetch'));
      providerCache.clear(); loadView(true); await new Promise(r => setTimeout(r, 2500));
      return [$('#status').textContent, !!document.querySelector('[data-again]'), $$('#grid .skel').length];
    });
    check('📶 Ausfall: deutscher Text mit „Nochmal“', /Keine Antwort von TMDB/.test(b[0]) && b[1] && !b[2], b.join(' | '));
    await ev(() => { window.fetch = window.__f; }); await p.click('[data-again]'); await p.waitForSelector('#grid .card', { timeout: 20000 }); await w(1500);
    check('📶 Nochmal lädt', await ev(() => !$('#status').classList.contains('err') && $$('#grid .card').length >= 10));
    await ev(() => { state.groups = []; setStatus('x', true); window.dispatchEvent(new Event('online')); }); await w(4000);
    check('📶 Netz wieder da: Start wird nachgeholt', await ev(() => state.groups.length > 20 && !$('#status').classList.contains('err')));
  });
  await part('⚡', async () => {
    check('⚡ Startdaten gemerkt', await ev(() => { const b = store.get('su_boot', null); return b?.p?.[0]?.results.length > 20 && b.g.movie.length > 10; })); await w(1800);
    const n = [], on = r => { if (r.method() === 'GET' && r.url().includes('api.themoviedb.org')) n.push(new URL(r.url()).pathname); };
    const sel = await ev(() => JSON.stringify(state.selected)); p.on('request', on); await p.reload(); await p.waitForSelector('#grid .card', { timeout: 40000 }); await w(1500); p.off('request', on);
    check('⚡ zweiter Start: kaum Anfragen', n.filter(u => /watch\/providers|genre/.test(u)).length <= 4, String(n.length)); check('⚡ Dienste unverändert', await ev(() => JSON.stringify(state.selected)) === sel);
  });
  await part('★', async () => {
    const fertig = () => p.waitForFunction(() => /gemerkt/.test($('#status').textContent), null, { timeout: 30000 });
    await ev(() => { [27205, 157336, 49026].forEach((id, i) => { watch['movie:' + id] = { type: 'movie', id, title: 'Titel ' + id, added: 1e12 + i }; }); saveWatch(); state.view = 'watch'; renderNav(); loadView(true); }); await fertig(); await w(600);
    const r = await ev(async () => {
      watch = Object.fromEntries(Object.entries(watch).filter(([k]) => k !== 'movie:49026')); watch['movie:1124'] = { type: 'movie', id: 1124, title: 'Prestige', added: Date.now() }; saveWatch();
      const real = window.fetch; window.fetch = (u, o) => new Promise(r => setTimeout(r, 2500)).then(() => real(u, o)); detailCache.clear(); providerCache.clear();
      loadView(true); await new Promise(r => setTimeout(r, 700)); window.fetch = real; return $$('#grid > .card').map(c => c.dataset.id);
    });
    check('★ Merkliste sofort: Neues dabei, Entferntes weg', r.length === 3 && r[0] === '1124' && !r.includes('49026'), r.join()); await fertig(); check('★ danach frisch geprüft', await ev(() => $$('#grid > .card').length === 3));
  });
  await part('🗄', async () => {
    const r = await ev(async () => {
      for (let i = 0; i < 600; i++) seen['movie:' + (1e5 + i)] = { type: 'movie', id: 1e5 + i, title: 'Test ' + i, year: '2000', poster: '/x.jpg?' + i, seenAt: Date.now() - i * 864e5, genreIds: [], minutes: 100, ctry: [] };
      state.view = 'seen'; renderNav(); await loadSeen(); state.lsq = 'Test 5'; applyLs(); await new Promise(r => setTimeout(r, 200)); state.lsq = '';
      const t = performance.now(); applyLs(); await new Promise(r => requestAnimationFrame(() => setTimeout(r))); return [$('#grid').classList.contains('big'), $$('#grid > .card').length, Math.round(performance.now() - t)];
    }); await w(1500);
    const im = await ev(() => performance.getEntriesByType('resource').filter(e => /x\.jpg\?\d/.test(e.name)).length); check('🗄 Suche leeren lädt nicht alle Poster', r[0] && r[1] >= 600 && im < 250, `${r.join()} / ${im} Poster`);
    await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await w(1500); check('🗄 Entdecken wie immer', await ev(() => !$('#grid').classList.contains('big')));
  });
  await browser.close(); finish(errors);
})();
