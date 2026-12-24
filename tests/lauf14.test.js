// v4.30: Blättern im Titel-Fenster, Staffel komplett, Was bisher geschah, Tage dabei
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start(); const w = ms => p.waitForTimeout(ms), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: `${OUT}/${n}.png` }), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const part = async (n, f) => { try { await f(); } catch (e) { check(n + ' läuft durch', false, e.message.split('\n')[0]); } await zu(); await w(300); };
  await part('📑', async () => {
    const ks = await ev(() => [...document.querySelectorAll('#grid .card')].map(c => c.dataset.type + ':' + c.dataset.id)); await p.locator('#grid .card').nth(0).click(); await p.waitForSelector('#detailBody .dacts [data-act="seen"], #detailBody .info h2 .year', { timeout: 30000 }); await w(1200);
    check('📑 Pfeile, am Anfang ist ‹ aus', await ev(() => { const b = document.querySelectorAll('#detailBody .dnav button'); return b.length === 2 && b[0].disabled && !b[1].disabled; })); await shot('l14-blaettern');
    check('📑 passt in die Breite', await ev(() => { const r = document.querySelector('.dnav').getBoundingClientRect(), z = document.querySelector('#detailBody .dback').getBoundingClientRect(); return r.right <= innerWidth && r.left > z.right && r.height >= 38; }));
    for (let i = 0; i < 5; i++) { await p.click('[data-lst="1"]'); await w(350); } check('📑 fünfmal ›', await ev(() => detailKey) === ks[5], await ev(() => detailKey)); await p.click('[data-lst="-1"]'); await w(900); check('📑 ‹ zurück', await ev(() => detailKey) === ks[4]);
    await p.waitForFunction(() => document.querySelector('#detailBody .dacts'), null, { timeout: 20000 }); check('📑 Spur wächst nicht', await ev(() => trail.length) === 1, String(await ev(() => trail.length)));
    for (let i = 0; i < 14; i++) { await p.click('[data-lst="1"]:not(:disabled)'); await w(260); } const nk = await ev(() => detailKey); await w(2500); check('📑 lädt am Ende nach', await ev(() => document.querySelectorAll('#grid .card').length) > ks.length && await ev(() => !document.querySelector('[data-lst="1"]').disabled), ks.length + ' → ' + await ev(() => document.querySelectorAll('#grid .card').length));
    await p.goBack(); await w(700); check('📑 einmal Zurück = Liste, am richtigen Platz', await ev(k => { const c = [...document.querySelectorAll('#grid .card')].find(c => c.dataset.type + ':' + c.dataset.id === k), r = c.getBoundingClientRect(); return !document.querySelector('dialog[open]') && r.top >= 0 && r.bottom <= innerHeight + 5; }, nk));
    await ev(() => openDetail('movie', 603)); await w(1500); check('📑 ohne Liste keine Pfeile', await ev(() => !document.querySelector('.dnav'))); await zu(); await w(300);
    await ev(() => { state.opts.lstNav = false; scrollTo(0, 0); }); await p.locator('#grid .card').nth(1).click(); await w(1000); check('📑 abschaltbar', await ev(() => !document.querySelector('.dnav'))); await ev(() => { delete state.opts.lstNav; });
  });
  await part('📖', async () => {
    await ev(() => { progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', updated: Date.now() - 40 * 864e5, eps: { 1: [1, 2, 3, 4, 5, 6, 7], 2: [1] } }; openDetail('tv', 1396); }); await p.waitForSelector('#dBis [data-bis]', { timeout: 30000 }); check('📖 nach Pause groß über dem Fortschritt', await ev(() => !document.querySelector('#dProgBody [data-bis]')));
    await p.click('#dBis [data-bis]'); await p.waitForSelector('.bise', { timeout: 20000 }); await w(1500); await shot('l14-bisher'); const t = await ev(() => $('#bisBody').textContent);
    check('📖 die letzten drei Folgen', await ev(() => [...document.querySelectorAll('.bise .note')].map(x => x.textContent).join()) === 'S1 · F6,S1 · F7,S2 · F1', t.slice(0, 80)); check('📖 Pause und nächste Folge nur als Nummer', /vor 6 Wochen/.test(t) && /Staffel 2, Folge 2/.test(t));
    await p.click('[data-bism]'); await w(1200); check('📖 frühere Folgen', await ev(() => document.querySelectorAll('.bise').length) === 6); await p.goBack(); await w(500); check('📖 Zurück führt zur Serie', await ev(() => !$('#bisDlg').open && $('#detail').open));
    await ev(() => { progress['tv:1396'].updated = Date.now(); refreshProg(); }); check('📖 ohne Pause klein im Fortschritt', await ev(() => !document.querySelector('#dBis [data-bis]') && !!document.querySelector('#dProgBody [data-bis]'))); await ev(() => { delete progress['tv:1396']; refreshProg(); }); check('📖 nichts gesehen: kein Knopf', await ev(() => !document.querySelector('#detail [data-bis]')));
  });
  await part('🏁', async () => {
    const r = await ev(() => { const x = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10), d = (t, n) => ({ last_episode_to_air: { season_number: 3, episode_number: 8, episode_type: t, air_date: x(n) } }); return [finTag(d('finale', 5), 3), finTag(d('finale', 5), 2), finTag(d('standard', 5), 3), finTag(d('finale', 90), 3), finTag(d('mid_season', 5), 3)].map(Boolean).join(); }); check('🏁 nur frisches Finale der eigenen Staffel', r === 'true,false,false,false,false', r);
    await ev(async () => { news = []; progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', updated: 1, knownLast: '5:15', eps: { 1: [1] } }; await checkEpisodes(); }); check('🏁 Meldung', await ev(() => news.some(n => /Staffel 5 ist komplett/.test(n.text))), await ev(() => news[0]?.text)); await ev(() => { delete progress['tv:1396']; saveProgress(); });
  });
  await part('🙂', async () => {
    const r = await ev(() => { const o = []; localStorage.removeItem('su_days'); diary = [1, 2, 2.1].map(n => ({ t: new Date().setHours(12, 0, 0, 0) - n * 864e5, k: 'movie:1' })); o.push(dayTick(), dayTick()); const z = store.get('su_days'); z.d = '2026-01-01'; store.set('su_days', z); o.push(dayTick()); return o.join(); }); check('🙂 zählt je Tag einmal, fällt nie zurück', r === '3,3,4', r);
    await p.waitForFunction(() => /An \d+ Tagen dabei/.test($('#toast').textContent), null, { timeout: 15000 }); check('🙂 Meldung', true); await shot('l14-tage');
  });
  await browser.close(); finish(errors);
})();
