// Kurzes Vorstellungsvideo für Beta-Tester (312), rund eine Minute. Echte Titel, gesehen und Sterne sind Beispiele
module.exports = {
  name: 'beta-tester',
  seed: async () => {
    localStorage.su_newscheck = String(Date.now());
    const M = [27205, 603, 155, 13, 157336, 862, 120, 129, 680, 11, 105, 329, 597, 24, 335984, 194, 640, 98], S = [1399, 1396, 66732];
    await pool([...M.map(i => ['movie', i]), ...S.map(i => ['tv', i])], 6, async ([t, id]) => { const n = M.indexOf(id) + 2, d = await titleDetails(t, id); seen[t + ':' + id] = { ...record(norm(d, t)), ...statsInfo(t, d), rating: n % 4 ? 5 : 4, seenAt: Date.now() - n * 9 * 864e5 }; });
    for (const id of [438631, 346698, 872585, 496243, 329865, 419430, 313369, 76341]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() };
    saveSeen(); saveWatch(); const a = ach(); ACH.forEach(([id]) => { a.d[id] = 1; }); a.n = []; store.set('su_ach', a); store.set('su_mathe', { _: { zh: 1, gr: 1, gz: 1 } });
    Object.assign(state.opts, { fx_roomgeh: false, roomZeit: 'abend', roomWetter: 'klar', weltTipp: true }); saveOpts(); cardCheck();
  },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); $('#toast').style.visibility = 'hidden'; }); await w(600); };
    const sanft = (s, ms, block = 'center') => ev(([s, ms, block]) => new Promise(f => { document.querySelector(s).scrollIntoView({ behavior: 'smooth', block }); setTimeout(f, ms); }), [s, ms, block]), poster = await ev(() => Object.values(seen).filter(x => x.poster).map(x => IMG + 'w342' + x.poster));
    await da(() => !cardBusy && cardList().length > 20); await ev(() => { packQ = []; hideToast(); }); await zu();
    await step('auftakt', async (cut, ende) => { await h.titel('Was läuft wo?', 'Alle deine Streamingdienste in einer Liste', poster); await w(500); cut(); await w(3000); ende(); await h.titelWeg(); });
    // 1 · Startseite: Dienste und Kategorie
    await step('start', async (cut, ende) => { await zu(); await ev(() => { state.view = 'discover'; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await da(() => document.querySelectorAll('#grid .card').length > 6); await w(1500);
      await cap('Alles auf deinen Diensten, in einer Liste'); cut(); await w(1900); await p.locator('#cats button', { hasText: 'Science Fiction' }).first().click(); await w(2700); await ev(() => scrollBy({ top: 420, behavior: 'smooth' })); await w(1300); ende(); await ev(() => { state.gsel = {}; store.set('su_gsel', {}); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(900); });
    // 2 · Titel: wo er läuft, was er taugt
    await step('titel', async (cut, ende) => { await ev(() => openDetail('movie', 693134)); await da(() => detailKey === 'movie:693134' && document.querySelector('#dProvLinks')); await w(1800); await cap('Wo läuft er? Lohnt er sich? Alles auf einen Blick'); cut(); await w(2600); await ev(() => $('#detailBody').scrollBy({ top: 420, behavior: 'smooth' })); await w(2700); ende(); await zu(); });
    // 3 · Personen: woher kenne ich die?
    await step('kennen', async (cut, ende) => { await ev(() => openDetail('movie', 49026)); await da(() => detailKey === 'movie:49026' && document.querySelector('[data-act="ensemble"]')); await w(900); await ev(() => $('#detailBody [data-act="ensemble"]').click()); await da(() => document.querySelectorAll('#ensBody [data-pid]').length > 5); await w(1300);
      await cap('„Woher kenne ich die nur?“ Lange drücken verrät es'); cut(); await w(1300); await h.hold('#ensBody .person1', 750); await w(3000); ende(); await zu(); });
    // 4 · Kann sich keiner entscheiden: Rad
    await step('rad', async (cut, ende) => { await ev(() => { state.opts.showAll = true; state.opts.wheel = { n: 8 }; openWheel(); }); await da(() => document.querySelectorAll('#whSvg .wfeld').length === 8); await w(1500); await cap('Keiner kann sich entscheiden? Rad drehen'); cut(); await w(600); await tap('#whSpin'); await da(() => wheel.res); await w(700); await ev(() => $('#wheelBody').closest('.dlg').scrollBy({ top: 400, behavior: 'smooth' })); await w(2000); ende(); await ev(() => { state.opts.showAll = false; }); await zu(); });
    // Serie: Folgen
    await step('folgen', async (cut, ende) => { await ev(() => openDetail('tv', 1396)); await p.waitForSelector('#detail [data-act="fguide"]'); await w(1500); await ev(() => $('#detail [data-act="fguide"]').click()); await da(() => document.querySelectorAll('#fgB .fge').length > 5); await w(2200); await cap('Serien: jede Folge mit Bild, Text und Haken'); cut(); await w(1700); await sanft('#fgB .fge:nth-of-type(4)', 1500); await w(1500); ende(); await zu(); });
    // 5 · Sonnensystem
    await step('sonne', async (cut, ende) => { await ev(() => openSolar({ kind: 'person', id: 525, name: 'Christopher Nolan', img: '/xuAIuYSmsUzKlUMBFGVZaWsY3DZ.jpg' })); await da(() => SP?.nodes?.length > 8); await w(2500); await cap('Filme entdecken, hier als Sonnensystem'); cut(); await w(4600); ende(); await zu(); });
    // 6 · Sammelkarten
    await step('karten', async (cut, ende) => { await ev(() => ['tv:1399', 'movie:597', 'movie:120'].forEach(k => pkBereit(Object.assign(cardList().filter(c => c.k === k), { k })))); await w(2500); await ev(() => { const l = cardList(); packQ = ['tv:1399', 'movie:597', 'movie:120'].flatMap(k => l.filter(c => c.k === k).slice(0, 5).map(c => c.id)); openPack(); }); await p.waitForSelector('.pkp, .pkm'); if (await p.locator('.pkm').count()) { await w(600); await tap('.pkm'); } await p.waitForSelector('.pkp'); await w(1500);
      await cap('Gesehen und bewertet? Dafür gibt es Sammelkarten'); cut(); await w(900); const b = await p.locator('.pkp').boundingBox(), y = b.y + 26; await p.mouse.move(b.x + 6, y); await p.mouse.down(); for (let i = 1; i <= 30; i++) { await p.mouse.move(b.x + 6 + i * b.width / 30, y); await w(18); } await p.mouse.up(); await w(2100); await tap('[data-pa="all"]'); await w(2900); ende(); await zu(); });
    // 7 · Raum
    await step('raum', async (cut, ende) => { await ev(() => openRoom('r')); await p.waitForSelector('.room .hais'); await w(2600); await ev(() => $('.room').scrollIntoView({ block: 'center', behavior: 'instant' })); await cap('Dein eigener Raum wächst mit jedem Erfolg'); cut(); await w(1800); await ev(() => $('.room .hais').click()); await w(2700); ende(); await zu(); });
    // 8 · Mathebuch
    await step('mathe', async (cut, ende) => { await ev(() => mbAuf()); await p.waitForSelector('.mbform'); await ev(() => MATHE.oeffne('mandel')); await da(() => document.querySelector('.mbbuehne canvas')?.dataset.scharf === '1'); await ev(() => { const o = store.get('su_mathe') || {}; o._ = { ...o._, tempo: 'schnell' }; store.set('su_mathe', o); $('.mbzoom').click(); const f = MATHE.stand().flug; f.v = 1; f.q = 1.5; }); await cap('Und ein Buch voller Überraschungen'); await w(600); cut(); await w(5200); ende(); await zu(); });
    await step('schluss', async (cut, ende) => { await h.titel('Probier es aus', 'Kostenlos, ohne Anmeldung bei der App<br><br><b style="color:#4fb0ff;font-size:17px">graeywolf.github.io/<br>flexibler-streamingfilter</b><br><br><small>Daten von TMDB, Verfügbarkeit von JustWatch</small>', poster); await ev(() => { document.querySelector('#vcap')?.remove(); }); await w(500); cut(); await w(4200); ende(); });
  },
};
