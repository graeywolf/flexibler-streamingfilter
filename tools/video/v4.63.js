// Szenen zu 4.63: Titel-Fenster mit Reitern, Filmfäden, Universum, Raum, Erfolge, Decks, Duell auffüllen
module.exports = {
  name: 'neu-in-4.63',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900); };
    const view = async v => { await ev(v => { state.view = v; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, v); await w(1200); };
    const heim = () => view('discover');
    await step('titel', async cut => {
      await ev(async () => {
        for (const [t, id] of [['movie', 77], ['movie', 27205], ['movie', 155], ['movie', 1124], ['movie', 603], ['movie', 604], ['movie', 120], ['movie', 121], ['movie', 122], ['movie', 278], ['movie', 807], ['movie', 872585], ['movie', 157336], ['movie', 68718], ['movie', 680], ['movie', 1422], ['movie', 106646], ['movie', 16869]]) { const d = await titleDetails(t, id); seen[t + ':' + id] = { ...record(norm(d, t)), ...statsInfo(t, d), rating: 3 + id % 3, seenAt: Date.now() - (id % 90 + 1) * 864e5 }; }
        saveSeen(); openDetail('movie', 438631);
      });
      await da(() => detailKey === 'movie:438631' && document.querySelector('#dTabs button:not([hidden])')); await w(1800); await cap('🎞 Neues Titel-Fenster: vier Reiter');
      await ev(() => document.querySelector('#dTabs').scrollIntoView({ block: 'center' })); await w(500); cut(); await w(1800);
      for (const [t, n] of [['r', '📚 Reihe'], ['i', '🏷 Inhalt'], ['m', 'ℹ️ Mehr']]) { await tap('#dT-' + t); await cap(n); await ev(() => document.querySelector('#dTabs').scrollIntoView({ block: 'start', behavior: 'smooth' })); await w(2300); }
      await zu();
    });
    await step('faeden', async (cut, ende) => {
      await view('stats'); await ev(() => openFaeden()); await da(() => FD.list?.length > 1 && FD.rows.length); await w(1500); await cap('🧵 Filmfäden: Wo treffen sich deine Leute?'); cut(); await w(2200);
      await tap('[data-fdp="1"]'); await cap('Person antippen: nur ihr Faden'); await w(2000); await ev(() => document.querySelector('[data-fd="wahl"]')?.click()); await cap('… oder gegen jemand anderen austauschen'); await w(2600); ende(); await zu(); await heim();
    });
    await step('universum', async (cut, ende) => {
      await ev(() => openUniverse()); await da(() => SP.nodes.length > 8 && !SP.raf); await w(1200); await cap('🌌 Titel-Universum, neu gestaltet'); cut(); await w(3200); ende(); await zu(); await heim();
    });
    await step('raum', async (cut, ende) => {
      await ev(() => { state.opts.pet = 'wolf'; state.opts.roomZeit = 'abend'; state.opts.roomAlles = true; saveOpts(); GO.raum(); renderNav(); loadView(true); }); await da(() => document.querySelector('.room .pet')); await w(1500);
      await ev(() => scrollTo({ top: document.querySelector('.room').getBoundingClientRect().top + scrollY - 150, behavior: 'instant' })); await cap('🛋 Raum: Begleiter und Würfelkatze laufen herum'); await w(500); cut(); await w(6500); ende(); await heim();
    });
    await step('erfolge', async (cut, ende) => {
      await ev(() => { GO.raum(); renderNav(); loadView(true); }); await w(1200); await ev(() => { ROOM.tab = 'a'; renderRoom(); scrollTo({ top: 0, behavior: 'instant' }); }); await cap('🏆 Erfolge wachsen in fünf Stufen'); await w(900); cut(); await w(1200); await ev(() => scrollTo({ top: 420, behavior: 'smooth' })); await w(2200); ende(); await heim();
    });
    await step('duell', async cut => {
      await view('discover'); await ev(() => { for (const k in watch) delete watch[k]; openDuel(); }); await w(1300); await cap('⚔️ Zu wenig gemerkt? Mit Vorschlägen auffüllen'); cut(); await w(2300);
      await p.locator('dialog[open] button', { hasText: 'auffüllen' }).first().click(); await w(3500);
    });
  },
};
