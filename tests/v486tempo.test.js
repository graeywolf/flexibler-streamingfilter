// ⏱ 4.86 Tempo: Karten, Weiterschauen und Kalender greifen auf Gemerktes zurück. Hier wird geprüft, dass danach alles stimmt (keine Zeiten).
// Erfundene Titel 99xxxxx, TMDB dafür simuliert. MERK zählt, welche Titel wirklich angefragt wurden
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, ctx, page: p, errors } = await start({ omdb: false }), ev = (f, a) => p.evaluate(f, a), w = n => p.waitForTimeout(n);
  const da = (f, a) => p.waitForFunction(f, a, { timeout: 15000 }).then(() => true, () => false), part = async (n, f) => { try { await f(); } catch (e) { check(n + ': Ablauf', false, e.message.split('\n')[0]); } };
  let MERK = [], AUS = false, LAHM = 0; const TAG = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const SER = {   // Folgen erschienen, nächste Folge
    9900001: { n: 'Serie Läuft', da: 5, ne: null }, 9900002: { n: 'Serie Fertig', da: 3, ne: null }, 9900003: { n: 'Serie Kommt', da: 3, ne: null }, 9900004: { n: 'Serie Fällig', da: 3, ne: null },
  }, FILM = { 9900011: TAG(3), 9900012: TAG(4), 9900013: TAG(5) };
  const E = (s, e, d) => ({ season_number: s, episode_number: e, air_date: d, episode_type: 'standard' });
  await ctx.route(/api\.themoviedb\.org\/3\/(tv|movie)\/99\d{5}\b/, async r => {
    const m = r.request().url().match(/\/(tv|movie)\/(\d+)(\/[^?]*)?/), id = +m[2]; if (!m[3]) MERK.push(m[1] + ':' + id); if (AUS) return r.abort(); if (LAHM) await new Promise(x => setTimeout(x, LAHM));
    const s = SER[id], j = m[3] ? { id, results: [] } : m[1] === 'tv' ? { id, name: s?.n || 'Serie', first_air_date: '2020-01-01', status: 'Returning Series', genres: [], seasons: [{ season_number: 1, episode_count: s.da + (s.ne ? 1 : 0), air_date: '2020-01-01' }], last_episode_to_air: E(1, s.da, '2020-02-01'), next_episode_to_air: s.ne ? E(1, s.da + 1, s.ne) : null, 'watch/providers': { results: {} } }
      : { id, title: 'Film ' + id, release_date: FILM[id], status: 'Released', genres: [], runtime: 100, release_dates: { results: [{ iso_3166_1: 'DE', release_dates: [{ type: 3, release_date: FILM[id] + 'T00:00:00.000Z' }] }] }, 'watch/providers': { results: {} } };
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(j) }).catch(() => {});
  });
  const wie = k => MERK.filter(x => x === k).length, reihe = () => ev(() => $$('#homeNext .nx').map(x => x.dataset.id).sort().join());
  const neu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(500); MERK = []; await fresh(p); };   // erst den Verlauf ausklingen lassen: Ein geschlossenes Fenster geht einen Schritt zurück und bricht sonst das Neuladen ab

  await part('Weiterschauen', async () => {
    await ev(() => { const t = Date.now(), P = (id, title, n) => { progress['tv:' + id] = { type: 'tv', id, title, eps: { 1: Array.from({ length: n }, (_, i) => i + 1) }, started: t - 9e8, updated: t - 9e8 }; }; P(9900001, 'Serie Läuft', 2); P(9900002, 'Serie Fertig', 3); P(9900003, 'Serie Kommt', 3); P(9900004, 'Serie Fällig', 3); saveProgress(); });
    await neu(); check('Weiterschauen zeigt nur die angefangene Serie', await da(() => $$('#homeNext .nx').length) && await reihe() === '9900001', await reihe());
    await da(() => idb.get('su_watchinfo').then(o => ['1', '2', '3', '4'].every(x => o?.['tv:990000' + x]))); check('erster Start fragt alle vier', [1, 2, 3, 4].every(i => wie('tv:990000' + i) === 1), MERK.join());
    await neu(); await da(() => $$('#homeNext .nx').length); await w(600); check('zweiter Start: fertige Serien ohne Anfrage, die angefangene frisch', wie('tv:9900001') === 1 && !wie('tv:9900002') && !wie('tv:9900003'), MERK.join());
    // Abhaken und zurück, sofort sichtbar
    const txt = () => ev(() => $('#homeNext .nx[data-id="9900001"] .nxe')?.textContent || ''); await ev(() => { state.opts.nxHomeOpen = true; $('#homeNext [data-nx^="tv:9900001"]').click(); });
    check('✓ rückt sofort auf Folge 4', await da(() => /F4 .*noch 2/.test($('#homeNext .nx[data-id="9900001"] .nxe')?.textContent)), await txt()); await ev(() => $('#toast').click()); check('↶ bringt Folge 3 zurück', await da(() => /F3 .*noch 3/.test($('#homeNext .nx[data-id="9900001"] .nxe')?.textContent)), await txt());
    await ev(() => { setSeasonEps('tv:9900002', 1, [1, 2]); saveProgress(); renderHomeNext(); }); check('Haken weg bei einer fertigen Serie: taucht sofort auf', await da(() => $('#homeNext .nx[data-id="9900002"]')), await reihe());
    await ev(() => { setSeasonEps('tv:9900002', 1, [1, 2, 3]); saveProgress(); renderHomeNext(); }); check('wieder ganz geschaut: verschwindet sofort', await da(() => !$('#homeNext .nx[data-id="9900002"]')), await reihe());
    // Folge heute fällig: trotz frischem Stand nachfragen. Älter als ein Tag: dahinter nachfragen
    await ev(h => { wl.m['tv:9900004'].d.next_episode_to_air = { air_date: h, season_number: 1, episode_number: 4 }; wl.m['tv:9900003'].t -= 30 * 36e5; return idb.set('su_watchinfo', wl.m); }, TAG(0)); SER[9900004].da = 4; SER[9900003].da = 4;
    await neu(); check('fällige und lange nicht geprüfte Serie bekommen ihre neue Folge', await da(() => $$('#homeNext .nx').length === 3), await reihe()); check('dabei bleibt die fertige Serie ohne Anfrage', !wie('tv:9900002') && wie('tv:9900003') === 1 && wie('tv:9900004') === 1, MERK.join());
  });

  await part('Kalender', async () => {
    const auf = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openCalendar(); }), alle = () => ev(() => ($('#calDlg')._all || []).filter(e => /:99000[1]/.test(e.k)).map(e => e.k.slice(-2) + ' ' + e.date).sort().join());
    await ev(F => { for (const id of [9900011, 9900012]) watch['movie:' + id] = { type: 'movie', id, title: 'Film ' + id, added: Date.now(), year: F[id].slice(0, 4), date: F[id] }; saveWatch(); }, FILM);
    MERK = []; await auf(); check('unbekannte Filme werden geladen und stehen dann drin', await da(() => ($('#calDlg')._all || []).filter(e => /:990001/.test(e.k)).length === 2), await alle()); check('der Hinweis „Lade Termine“ ist weg', await ev(() => !/Lade Termine/.test($('#calList').textContent)));
    await ev(() => idb.set('su_watchinfo', wl.m)); await neu(); await auf(); await da(() => ($('#calDlg')._all || []).length >= 2); await w(500); check('nach Neustart sofort und ohne Anfrage', !wie('movie:9900011') && !wie('movie:9900012') && await alle() === `11 ${TAG(3)},12 ${TAG(4)}`, `${MERK.join()} / ${await alle()}`);
    await ev(() => { $('#calDlg').close(); window.__w = watch['movie:9900011']; delete watch['movie:9900011']; saveWatch(); }); await auf(); await w(400); check('von der Merkliste genommen: Termin weg', await alle() === `12 ${TAG(4)}`, await alle()); await ev(() => { $('#calDlg').close(); watch['movie:9900011'] = window.__w; saveWatch(); }); await auf(); await w(400); check('rückgängig: Termin wieder da', /^11/.test(await alle()), await alle());
    // Termin hat sich verschoben, Stand ist älter als ein Tag
    await ev(() => { $('#calDlg').close(); wl.m['movie:9900012'].t -= 30 * 36e5; return idb.set('su_watchinfo', wl.m); }); FILM[9900012] = TAG(6); await neu(); LAHM = 900; await auf(); await w(350); const v = await alle(); await da(t => ($('#calDlg')._all || []).some(e => e.date === t), TAG(6)); check('verschobener Termin: erst der alte, dann der neue', /12/.test(v) && v.includes(TAG(4)) && (await alle()).includes('12 ' + TAG(6)), `${v} / ${await alle()}`); LAHM = 0;
    await ev(() => { $('#calDlg').close(); return idb.set('su_watchinfo', Object.fromEntries(Object.entries(wl.m).map(([k, x]) => [k, { ...x, t: x.t - 30 * 36e5 }]))); }); await neu(); AUS = true; await auf(); await w(1500); check('Netz weg: bekannte Termine bleiben stehen', (await alle()).split(',').length === 2, await alle()); AUS = false;
    const ak = an => ev(an => { const b = $('#calAuto'); b.checked = an; b.dispatchEvent(new Event('change')); }, an); await ak(false); check('Automatik aus: keine Termine', await da(() => !$('#calDlg')._all.some(e => e.auto))); await ak(true); check('Automatik an: wieder da', await da(() => $('#calDlg')._all.filter(e => /:990001/.test(e.k)).length === 2), await alle()); await ev(() => $('#calDlg').close());
  });

  await part('Karten', async () => {
    // Rechnung wie vor 4.86, Karte für Karte über alle Titel: muss dasselbe ergeben
    await ev(() => {
      const t = Date.now(); cardOpt.sort = 'person'; cardVar = {}; cardColl[1] = { n: 'Reihe Eins', ids: [9910000, 9910001, 9910002] }; cardColl[2] = { n: 'Reihe Zwei', ids: [9910010, 9910011] };
      for (let i = 0; i < 60; i++) { const id = 9910000 + i, k = 'movie:' + id, co = i < 3 ? 1 : i >= 10 && i < 12 ? 2 : 0; seen[k] = { type: 'movie', id, title: 'Kartenfilm ' + i, rating: 3, minutes: 100, genreIds: [], genreNames: [], ctry: [], seenAt: t - i * 864e5, addedAt: t };
        cardIdx[k] = { ts: t, t: 'Kartenfilm ' + i, y: String(1960 + i), st: 'Released', start: `${1960 + i}-01-01`, run: 100, coll: co || undefined, main: [[700 + i % 20, 'Person ' + i % 20, null, co ? 'Heldin ' + co : 'Rolle ' + i, 0], [800 + i, 'Gast ' + i, null, 'Gast ' + i, 0]], all: [700 + i % 20, 800 + i, 701] }; }
      window.ALT = () => cardList().every(c => { const co = c.e.coll && cardColl[c.e.coll]?.ids?.length > 1 ? c.e.coll : 0; if (!co) return true; const ks = cardSources().filter(k => cardIdx[k]?.coll === co && ((cardIdx[k].all || []).includes(c.pid) || cardIdx[k].main.some(m => m[0] === c.pid))); return ks.every(k => c.ks.includes(k)) && c.collName === cardColl[co].n && c.yr.includes('–') === (new Set(c.ks.map(k => cardIdx[k].y)).size > 1); });
      window.VON = co => cardList().filter(c => c.e.coll === co); cardKnown = cardList().map(c => c.id); cardFrei(); bigSave('su_cards', cardIdx); store.set('su_cardcoll', cardColl); saveSeen(); pSet('c'); state.view = 'people'; renderNav(); loadView(true);
    }); await da(() => $('#cList .ccard'));
    const sp = () => ev(() => VON(1).map(c => c.ks.length).join()); check('Filmreihe: jede Karte kennt alle ihre Filme', await ev(() => VON(1).length >= 3 && VON(1).some(c => c.ks.length === 3) && ALT()), await sp());
    const n0 = await ev(() => cardList().length); await ev(() => unsee('movie:9910001', 'weg')); check('ein Teil nicht mehr gesehen: Karten der Reihe weg, andere bleiben', await ev(() => !VON(1).length && VON(2).length > 0 && ALT()), await sp()); await ev(() => $('#toast').click()); check('↶ bringt sie zurück', await ev(n => cardList().length === n && VON(1).some(c => c.ks.length === 3), n0), await sp());
    await ev(() => { state.view = 'discover'; pSet('c'); state.view = 'people'; loadView(true); }); await da(() => $('#cList .ccard')); const Z = await ev(() => [$$('#cList .ccard:not(.miss)').length, cardList().length]); check('alle Karten sind in der Liste', Z[0] === Z[1] && Z[0] > 80, Z.join('/'));
    await ev(() => $$('#cList .ccard:not(.miss)').at(-3).scrollIntoView({ block: 'center' })); await w(900); await p.screenshot({ path: `${OUT}/v486tempo-karten.png` });
    const tr = await ev(() => { const c = $$('#cList .ccard:not(.miss)').at(-3), r = c.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 3; return { id: c.dataset.cid, hoch: r.height, ok: document.elementFromPoint(x, y)?.closest('.ccard') === c, x, y }; }); check('Karte weit unten ist voll da und antippbar', tr.ok && tr.hoch > 100, JSON.stringify(tr)); await p.touchscreen.tap(tr.x, tr.y); check('und öffnet die richtige', await da(id => $('#cardDlg').open && cardShown[cardCur]?.id === id, tr.id)); await ev(() => $('#cardDlg').close());
    await ev(() => { const q = $('#cQ'); q.value = 'Gast 57'; q.dispatchEvent(new Event('input', { bubbles: true })); }); check('Kartensuche findet eine ganz hinten', await da(() => $$('#cList .ccard:not(.miss)').length === 1 && /Gast 57/.test($('#cList').textContent))); await ev(() => { const q = $('#cQ'); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); });
    await ev(() => { packQ = []; packBar(); }); check('ohne neue Karten keine Packung', await ev(() => !$('#packBar').innerHTML)); await ev(() => { packQ = [cardList()[0].id]; packBar(); }); check('neue Karte: Packung wird angeboten', await ev(() => /Eine neue Karte/.test($('#packBar').textContent)));
  });

  await part('Import', async () => {
    const t = await ev(() => { packQ = []; store.set('su_pack', []); const o = JSON.parse(backupText()), S = JSON.parse(o.data.su_seen), P = JSON.parse(o.data.su_progress), W = JSON.parse(o.data.su_watch); delete S['movie:9910002']; P['tv:9900002'].eps = { 1: [1] }; delete P['tv:9900001']; delete W['movie:9900011']; Object.assign(o.data, { su_seen: JSON.stringify(S), su_progress: JSON.stringify(P), su_watch: JSON.stringify(W) }); o.exported = new Date(Date.now() + 6e4).toISOString(); return JSON.stringify(o); });
    await Promise.all([p.waitForNavigation({ timeout: 20000 }), ev(t => { askSteps = async () => true; restoreBackup(t); }, t)]); await p.waitForSelector('#grid .card', { timeout: 40000 }); await da(() => $('#homeNext .nx[data-id="9900002"]')); const r = await reihe(); check('nach dem Import stimmt „Weiterschauen“', r.includes('9900002') && !r.includes('9900001'), r);
    check('und die Karten', await ev(async () => { await bigReady; return !cardList().some(c => c.e.coll === 1) && cardList().some(c => c.e.coll === 2); })); await ev(() => openCalendar()); await w(900); check('und der Kalender', await ev(() => { const l = $('#calDlg')._all.map(e => e.k); return l.includes('movie:9900012') && !l.includes('movie:9900011'); }));
  });
  finish(errors); await browser.close();
})();
