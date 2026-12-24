// Szenen zu 4.56: Merkmale merken und mischen, Buch-Fenster, Titel woanders
module.exports = {
  name: 'neu-in-4.56',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, hold, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 90000 }).catch(() => {});
    const ende = () => ev(() => { state.opts.wallIn_seen = false; state.opts.wallBuch = false; state.mf = []; state.searchOpen = false; saveOpts(); state.view = 'discover'; renderNav(); loadView(true); });
    await step('dienste', async cut => { await ev(() => openDetail('movie', 603)); await da(() => detailKey === 'movie:603' && document.querySelectorAll('#dProvLinks .ptile').length); await w(900); await cap('📺 Dienste kleiner und enger'); cut(); await ev(() => $('#dProvLinks').scrollIntoView({ behavior: 'smooth', block: 'center' })); await w(2600); });
    await step('regie', async cut => { await ev(() => openPerson(58189)); await da(() => document.querySelector('#personGrid button[data-epn="tv:18347"]')); await w(1500); await ev(() => document.querySelector('#personGrid button[data-epn="tv:18347"]').scrollIntoView({ block: 'center' })); await cap('In welcher Folge? Jetzt auch bei Regie'); await w(400); cut(); await w(1300); await tap('#personGrid button[data-epn="tv:18347"]'); await da(() => document.querySelector('#pepB .pepl')); await w(2400); });
    await step('stern', async cut => {
      await ev(() => openDetail('movie', 9323)); await da(() => detailKey === 'movie:9323' && $('#dFeat')); await ev(() => { $('#dFeat').open = true; });
      await da(() => document.querySelectorAll('#ftBody [data-ftc^="t"]').length > 4 && !/lädt …/.test($('#ftBody').textContent)); await ev(() => $('#dFeat').scrollIntoView({ block: 'start' }));
      await cap('★ Merkmal lange drücken = merken'); await w(700); cut(); await w(1200);
      await hold('#ftBody [data-ftc^="t"]', 800); await w(2000);
      await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(500); await ev(() => GO_FN.mst()); await cap('Alle gemerkten stehen unter 🔍'); await w(1600);
      await tap('#mfRow [data-mf]'); await da(() => !state.loading && document.querySelectorAll('#grid .card').length > 3); await w(2000); await ende();
    });
    await step('mischen', async cut => {
      await ev(() => { state.opts.alchAnim = false; state.opts.alchAll = true; state.opts.alchKw = true; saveOpts(); AL.a = { type: 'movie', id: 120, title: 'Der Herr der Ringe' }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); });
      await da(() => document.querySelectorAll('#alOut .alwhy').length > 2); await cap('⚗️ Merkmale beider Titel mischen'); cut(); await w(1200);
      await ev(() => $('#alOut').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(2600); await ende();
    });
    await step('waehlen', async cut => {
      await ev(() => { state.opts.alchKw = false; AL.wahl = true; AL.a = { type: 'movie', id: 120, title: 'Der Herr der Ringe' }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); });
      await da(() => /passt/.test($('#alSt')?.textContent || '') && document.querySelector('#alOut .alres')); await cap('🎛 Selbst wählen: Zahlen zeigen, was passt'); await ev(() => $('#alSel').scrollIntoView({ block: 'start' })); cut(); await w(2400);
      await tap('.alcol:first-child [data-mk="t2343"]'); await da(() => /so viele Titel/.test($('#alSt').textContent)); await w(2200);
      await ev(() => [...document.querySelectorAll('.alcol:last-child [data-mk]')].filter(b => +b.querySelector('small').textContent > 1).sort((a, b) => +b.querySelector('small').textContent - +a.querySelector('small').textContent)[0].click()); await da(() => AL.ges != null && /Titel/.test($('#alFuss').textContent)); await w(1500);
      await tap('#alFuss [data-al=zeig]'); await da(() => $('#alErg')); await w(2600); await ende();
    });
    await step('buch', async cut => {
      await ev(async () => {
        const L = [['movie', 438631], ['movie', 120], ['movie', 671], ['movie', 238], ['movie', 329], ['tv', 1399]], T = await Promise.all(L.map(([t, id]) => titleDetails(t, id)));
        T.forEach((d, i) => { const [t, id] = L[i]; seen[t + ':' + id] = { type: t, id, title: d.title || d.name, poster: d.poster_path, date: d.release_date || d.first_air_date || '', seenAt: Date.now() - i * 864e5, rating: 4 }; });
        state.opts.wallIn_seen = true; state.opts.wallBuch = true; state.view = 'seen'; renderNav(); loadView(true);
      });
      await da(() => document.querySelectorAll('.bk').length > 4); await w(1500); await cap('📚 Buch antippen: suchen, kaufen, Reihe'); cut(); await w(1000);
      await tap('.bk[data-k="movie:438631"]'); await da(() => $('#buchDlg').open && document.querySelector('#buchBox li')); await w(3000); await ende();
    });
  },
};
