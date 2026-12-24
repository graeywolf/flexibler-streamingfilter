// Szene zu 4.55: Bücherwand in Gesehen
module.exports = {
  name: 'neu-in-4.55',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    await step('buecher', async cut => {
      await ev(async () => {
        const L = [['movie', 438631], ['movie', 120], ['movie', 671], ['movie', 278], ['movie', 550], ['movie', 694], ['movie', 27205], ['movie', 238], ['movie', 329], ['tv', 1399], ['tv', 1429], ['tv', 1396]];
        const T = await Promise.all(L.map(([t, id]) => titleDetails(t, id)));
        T.forEach((d, i) => { const [t, id] = L[i]; seen[t + ':' + id] = { type: t, id, title: d.title || d.name, poster: d.poster_path, date: d.release_date || d.first_air_date || '', seenAt: Date.now() - i * 864e5, rating: 4 }; });
        await bwReady(); await bwLade(Object.values(seen).map(x => ({ k: x.type + ':' + x.id, type: x.type, id: x.id })), () => {});
        state.opts.wallIn_seen = true; state.view = 'seen'; renderNav(); loadView(true);
      });
      await da(() => document.querySelectorAll('.wp').length > 5); await cap('📚 Bücher hinter deinen Titeln'); await w(1500); cut(); await w(1800);
      await tap('[data-wb]'); await da(() => document.querySelectorAll('.bk').length > 4); await w(4500);
      await tap('[data-bs="autor"]'); await w(2500);
      await tap('[data-wb]'); await w(1800);
      await ev(() => { state.opts.wallIn_seen = false; saveOpts(); state.view = 'discover'; renderNav(); loadView(true); });   // die App merkt sich den Bereich, das Werkzeug wartet nach dem Neuladen auf Karten
    });
  },
};
