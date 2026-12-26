// Szenen zu 4.74: Titel-Fenster, Listen von Nutzern, Tarife, Raum aus der Nähe, Lebenswerk, Filmreihe, Staffeln, Stöbern, Genre-Animationen
module.exports = {
  name: 'neu-in-4.74',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 });
    const zu = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); });
    // Echte Titel mit echten Postern, die Sterne sind Beispiele
    await ev(async () => {
      const T = [120, 121, 122, 157336, 27205, 438631, 155, 603, 129, 313369, 24428, 680, 278, 13, 335984, 76341, 872585, 1124, 11324, 324857, 238, 389, 372058, 98];
      await pool(T, 6, async id => { const n = T.indexOf(id); seen['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), rating: n % 4 ? 5 : 4, seenAt: Date.now() - n * 5 * 864e5 }; });
      for (const id of [693134, 1003596]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() }; saveSeen(); saveWatch(); updateCounts();
      const a = ach(); ACH.forEach(([id]) => { a.d[id] = 1; }); a.n = []; store.set('su_ach', a); state.opts.fx_roomgeh = false; state.opts.roomZeit = 'tag'; state.opts.roomWetter = 'klar';
    });
    const auf = async (t, id) => { await zu(); await w(300); await ev(([t, id]) => openDetail(t, id), [t, id]); await da(k => detailKey === k && detailCache.get(k), t + ':' + id); await w(3500); };
    await step('titel', async (cut, ende) => { await auf('movie', 120); await cap('✒ Echter Schriftzug, Bewertungen aufgeräumt'); cut(); await w(3200); await tap('#dRatings .faw'); await w(2600); ende(); });
    await step('listen', async (cut, ende) => { await auf('movie', 278); await ev(() => { hideToast(); dTabAuf($('#dFeat')); $('#dFeat').open = true; }); await p.waitForSelector('[data-ftlists]'); await w(3500); await ev(() => $('.ulsec').scrollIntoView({ block: 'center', behavior: 'instant' })); await cap('📋 Listen von Nutzern: jetzt gut zu finden'); cut(); await w(1200); await tap('[data-ftlists]'); await p.waitForSelector('[data-ftli]', { timeout: 30000 }); await ev(() => $('.ulsec').scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(2600); ende(); });
    await step('reihe', async (cut, ende) => { await auf('movie', 120); await ev(() => dTabAuf($('#collBox'))); await da(() => document.querySelector('.zdk')); await w(2500); await ev(() => document.querySelector('.zdk').scrollIntoView({ block: 'center', behavior: 'instant' })); await cap('📚 Filmreihe als Tafel: Bewertung, Länge, Kasse'); await w(400); cut(); await w(3400); ende(); });
    await step('tarife', async (cut, ende) => { await zu(); await ev(() => tfAuf({ name: 'Netflix', logo: state.groups?.find?.(g => /netflix/i.test(g.name))?.logo })); await p.waitForSelector('.tft'); await cap('💶 Tarife je Streamingdienst'); await w(500); cut(); await w(3400); ende(); });
    await step('raum', async (cut, ende) => { await zu(); await ev(() => { GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await p.waitForSelector('.rmnahk'); await w(1500); await ev(() => $('.room').scrollIntoView({ block: 'center', behavior: 'instant' })); await cap('🛋 Raum: heranfahren und Filmhüllen ins Regal stellen'); await w(300); cut(); await w(1200); await tap('.rmnahk'); await w(600); await tap('[data-rnahw="nah-regal"]'); await w(1900); await tap('[data-rfilm="1"]'); await w(3200); await tap('.rmnahk'); await w(1500); await cap('🧸 Spielzeugkiste: jedes Ding führt in seinen Bereich'); await tap('.rmkist'); await w(3000); ende(); await zu(); await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await p.waitForSelector('#grid .card'); });
    await step('lebenswerk', async (cut, ende) => { await zu(); await ev(() => openPerson(525)); await da(() => document.querySelector("#zdPers")).catch(() => {}); await w(3500); await cap('🏙 Lebenswerk: Gesehenes leuchtet'); await ev(() => document.querySelector("#zdPers")?.scrollIntoView({ block: 'center', behavior: 'instant' })); await w(500); cut(); await w(3200); ende(); });
    await step('staffeln', async (cut, ende) => { await auf('tv', 1396); await ev(() => dTabAuf($('#dSeasons'))); await da(() => document.querySelector('.stv')); await ev(() => { $('#dSeasons').open = true; document.querySelector('.stv').scrollIntoView({ block: 'center', behavior: 'instant' }); }); await cap('📺 Staffeln im Vergleich, die beste ist gelb'); await w(700); cut(); await w(3200); ende(); });
    await step('genre', async (cut, ende) => { await zu(); await ev(() => { state.view = 'discover'; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(1500); await cap('🎬 Neue Genre-Animationen, hier „Das fehlende Teil“'); await ev(() => openDetail('movie', 77)); cut(); await w(5200); ende(); });
    await zu();
  },
};
