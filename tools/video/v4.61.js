// Szenen zu 4.61: Studio-Schild, Filmwelt, Serien-Galaxie, Frosch, Handschrift unter 🎲
module.exports = {
  name: 'neu-in-4.61',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900); };
    await step('schild', async cut => {
      await ev(async () => { studios.splice(0); const c = await tmdb('/company/10342'); studios.push({ kind: 'company', id: 10342, name: c.name, logo: c.logo_path }); });
      await ev(() => openDetail('movie', 15370)); await da(() => detailKey === 'movie:15370' && document.querySelector('#dPin .stp')); await w(1200);
      await cap('📌 Angepinntes Studio hängt unter dem Poster'); cut(); await w(2600);
      await tap('#dPin .stp'); await cap('Antippen öffnet das Studio'); await da(() => document.querySelectorAll('#stdGrid .card').length > 5); await w(2200); await zu();
    });
    await step('filmwelt', async cut => {
      await ev(async () => {
        for (const [t, id] of [['movie', 76341], ['movie', 129], ['movie', 496243], ['movie', 238], ['movie', 582], ['movie', 194], ['movie', 120], ['movie', 598], ['movie', 128], ['movie', 8587], ['movie', 278], ['movie', 68718]]) { const d = await titleDetails(t, id); seen[t + ':' + id] = { ...record(norm(d, t)), rating: 5, seenAt: Date.now() }; }
        state.view = 'stats'; renderNav(); loadView(true);
      });
      await da(() => document.querySelectorAll('.wlc [data-cc]').length > 5); await w(1500); await ev(() => { document.querySelector('.wmap').scrollIntoView({ block: 'start' }); scrollBy(0, -150); }); await w(800);
      await cap('🌍 Filmwelt: Land antippen'); cut(); await w(1500); await tap('.wlc [data-cc="US"]'); await cap('Deine Titel von dort als Poster'); await w(2600); await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'discover'; renderNav(); loadView(true); }); await w(900);
    });
    await step('galaxie', async cut => {
      await ev(() => { [1396, 1399, 66732, 1668, 60574].forEach((id, i) => { progress['tv:' + id] = { type: 'tv', id, title: 'x', eps: { 1: [1, 2, 3, 4, 5, 6, 7] }, started: Date.now() - (i * i * 12 + 1) * 864e5 }; }); state.view = 'watch'; state.opts.watchFilter = 'aus'; openGalaxy(); });
      await da(() => /Größe =/.test(document.querySelector('#spStatus').innerText)); await w(900); await cap('🪐 Serien-Galaxie bleibt nicht mehr leer'); cut(); await w(3000);
      await ev(() => { state.opts.watchFilter = 'all'; }); await zu(); await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'discover'; renderNav(); loadView(true); }); await w(900);
    });
    await step('hand', async cut => {
      await ev(() => { state.view = 'discover'; renderNav(); loadView(true); scrollTo(0, 0); }); await w(1500); await cap('🎲 → 🖋 Unsichtbare Handschrift'); cut(); await tap('#btnRandom'); await w(1300);
      await tap('[data-dec="hand"]'); await w(3000); await zu(); await ev(() => { state.view = 'discover'; loadView(true); }); await w(600);
    });
  },
};
