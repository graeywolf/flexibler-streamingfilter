// v4.61: Filmwelt mit Postern
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 76341], ['movie', 129], ['movie', 496243], ['movie', 238], ['movie', 278], ['movie', 582], ['movie', 194], ['movie', 120], ['movie', 598], ['movie', 637], ['tv', 1429]] });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), warte = (f, a, t = 40000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  await ev(async () => { await Promise.all(Object.entries(seen).map(async ([k, x]) => { const n = norm(await titleDetails(x.type, x.id), x.type); Object.assign(x, { title: n.title, poster: n.poster, year: n.year }); })); });
  await ev(() => { state.view = 'stats'; renderNav(); loadView(true); });
  check('Länder als Knöpfe', await warte(() => document.querySelectorAll('.wlc [data-cc]').length > 7 && document.querySelector('.wlc [data-cc="AU"]'), null, 60000)); await w(1500);
  await ev(() => document.querySelector('.wmap').scrollIntoView({ block: 'center' })); await w(400); await p.screenshot({ path: OUT + '/v461-welt.png' });
  const sicht = () => ev(() => [...document.querySelectorAll('.wlc [data-cc]')].filter(b => b.offsetWidth).length);
  check('erst sechs, der Rest auf Antippen', await sicht() === 6); await p.click('[data-wmehr]'); check('alle Länder', await sicht() > 7);
  const tipp = async c => { const r = await ev(c => { const q = document.querySelector(`.wmap g[data-cc="${c}"] circle:nth-child(1)`).getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, c); await p.mouse.click(r[0], r[1] + 1); await w(500); };
  await tipp('AU'); const a = await ev(() => ({ c: $('#wlBox').dataset.c, t: $('#wlBox').innerText, n: document.querySelectorAll('.wlr button').length, toast: $('#toast').classList.contains('show') }));
  check('Karte antippen zeigt Poster statt Meldung', a.c === 'AU' && /Mad Max/.test(a.t) && a.n >= 1 && !a.toast, JSON.stringify(a));
  await p.click('.wlc [data-cc="US"]'); await w(1500); check('Knopf wechselt das Land', await ev(() => $('#wlBox').dataset.c === 'US' && document.querySelectorAll('.wlc .on').length === 1 && document.querySelectorAll('.wmap g.an').length === 1));
  await ev(() => document.querySelector('.wmap').scrollIntoView({ block: 'start' })); await ev(() => scrollBy(0, -160)); await w(600); await p.screenshot({ path: OUT + '/v461-land.png' });
  check('nichts ragt heraus', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await p.click('.wlr button'); check('Poster öffnet den Titel', await warte(() => $('#detail').open)); await ev(() => $('#detail').close()); await w(700);
  await p.click('.wlc [data-cc="US"]'); await w(200); check('nochmal antippen schließt', await ev(() => !$('#wlBox').innerHTML && !document.querySelector('.wmap.wahl')));
  await ev(() => scrollTo(0, 0)); await w(500); await p.click('#btnRandom'); await w(900); await p.screenshot({ path: OUT + '/v461-wuerfel.png' }); await p.click('[data-dec="hand"]'); await warte(() => $('#handDlg').open); await w(6000); await p.screenshot({ path: OUT + '/v461-hand.png' });
  check('🎲 öffnet die unsichtbare Handschrift', await ev(() => $('#handDlg').open && $('#handDlg').innerText.length > 60));
  await ev(() => openDialogs().forEach(d => d.close())); await w(700);
  const hund = async (ty, id) => {
    await ev(([ty, id]) => openDetail(ty, id), [ty, id]); await warte(k => detailKey === k && $('#dFeat'), ty + ':' + id); await ev(() => { $('#dFeat').open = true; });
    await warte(k => dddC.get(k)?.id != null, ty + ':' + id, 30000); const h = await ev(() => $('#ftBody [data-ddd]')?.href); if (id === 238) { check('Hinweis bei leerem Leitfaden', await ev(() => /noch niemand etwas eingetragen/.test($('#ftBody .ltip')?.textContent))); await ev(() => { $('#dAmp summary')?.click(); }); await w(900); await ev(() => $('#ampBody .ltip')?.scrollIntoView({ block: 'center' })); await w(500); await p.screenshot({ path: OUT + '/v461-amp.png' }); } await ev(() => openDialogs().forEach(d => d.close())); await w(700); return h || '';
  };
  const h1 = await hund('movie', 238), h2 = await hund('tv', 66732), h3 = await hund('tv', 1429);
  check('Does the Dog Die: direkt zum Titel', h1.endsWith('/media/11800') && h2.endsWith('/media/700663'), h1 + ' ' + h2);
  check('sonst Websuche mit englischem Titel', h3.includes('google') && decodeURIComponent(h3).includes('site:doesthedogdie.com Attack on Titan 2013'), h3);
  // Studio-Schild
  await ev(async () => { studios.splice(0); for (const id of [10342, 3]) { const c = await tmdb('/company/' + id); studios.push({ kind: 'company', id, name: c.name, logo: c.logo_path }); } store.set('su_studios', studios); });
  const auf = async (ty, id) => { await ev(([ty, id]) => openDetail(ty, id), [ty, id]); await warte(k => detailKey === k && $('#dPin'), ty + ':' + id); await w(1500); };
  await auf('movie', 15370); check('📌 angepinntes Studio steht unter dem Poster', await ev(() => { const a = $('#dPin .stp')?.getBoundingClientRect(), b = $('#detailBody .pthumb').getBoundingClientRect(); return !!a && a.top > b.bottom && Math.abs(a.left + a.width / 2 - b.left - b.width / 2) < 6; }));
  await p.screenshot({ path: OUT + '/v461-pin.png' });
  await p.click('.stp'); await w(900); check('Schild öffnet das Studio', await ev(() => $('#studioDlg').open && /Ghibli/.test($('#stdTitle').textContent))); await ev(() => $('#studioDlg').close()); await w(700); await ev(() => $('#detail').close()); await w(700);
  await auf('movie', 862); await p.screenshot({ path: OUT + '/v461-pin2.png' }); check('Toy Story: Pixar', await ev(() => document.querySelectorAll('.stp').length === 1)); await ev(() => $('#detail').close()); await w(700);
  await ev(async () => { for (const [id, l] of [[923, 1], [9996, 0]]) { const c = await tmdb('/company/' + id); studios.push({ kind: 'company', id, name: c.name, logo: l ? c.logo_path : null }); } }); await auf('movie', 27205); await p.screenshot({ path: OUT + '/v461-pin3.png' });
  check('zwei Schilder ohne Überlappung, auch ohne Logo', await ev(() => { const r = [...document.querySelectorAll('.stp')].map(x => x.getBoundingClientRect()); return r.length === 2 && r[1].top >= r[0].bottom - 2 && r[1].bottom <= $('#detailBody .dacts').getBoundingClientRect().top + 2; })); await ev(() => $('#detail').close()); await w(700);
  await auf('movie', 238); check('nicht angepinnt: kein Schild', await ev(() => !$('.stp'))); await ev(() => $('#detail').close()); await w(700);
  await ev(() => { state.opts.stPin = false; }); await auf('movie', 15370); check('abschaltbar', await ev(() => !$('.stp') && !!$('#optStPin') && SU_KEYS.has('stPin'))); await ev(() => { delete state.opts.stPin; });
  // Serien-Galaxie bleibt nie leer
  await ev(() => { [1396, 1399, 66732, 1668].forEach((id, i) => { progress['tv:' + id] = { type: 'tv', id, title: 'x', eps: { 1: [1, 2] }, started: Date.now() - (i * 40 + 1) * 864e5 }; }); state.view = 'watch'; renderNav(); loadView(true); }); await w(2500);
  const gal = async f => { await ev(f => { state.opts.watchFilter = f; openGalaxy(); }, f); await warte(() => /Größe =|ließen sich/.test($('#spStatus').innerText)); await w(500); return ev(() => ({ n: SP.nodes.length, t: $('#spStatus').innerText, h: $('#spTitle').innerText })); };
  const g = []; for (const f of ['all', 'going', 'new', 'anime', 'gone', 'aus']) { g.push(await gal(f)); if (f === 'aus') await p.screenshot({ path: OUT + '/v461-gal.png' }); await ev(() => $('#spaceDlg').close()); await w(700); }
  check('🪐 bei jedem Filter Serien zu sehen', g.every(x => x.n > 1), JSON.stringify(g.map(x => x.n))); check('🪐 erklärt es bei leerem Filter', g[5].t.includes('Läuft bald aus') && g[5].n === g[0].n, g[5].t);
  await ev(() => { window.__p = progress; for (const k in progress) delete progress[k]; progress['tv:1668'] = { type: 'tv', id: 1668, title: 'x', eps: {}, started: Date.now() }; for (const x of airedPerSeason(detailCache.get('tv:1668'))) progress['tv:1668'].eps[x.s] = Array.from({ length: x.aired }, (_, i) => i + 1); });
  const g2 = await gal('all'); check('🪐 alles fertig: zeigt die fertigen', g2.n === 2 && /fertig geschaut/.test(g2.t), JSON.stringify(g2)); await ev(() => $('#spaceDlg').close()); await w(700);
  finish(errors); await browser.close();
})();
