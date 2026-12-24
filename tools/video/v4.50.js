// Szenen zu 4.50: Merkliste ohne Warten (600 echte Titel, zum ersten Mal geöffnet)
module.exports = {
  name: 'neu-in-4.50',
  seed: async () => {
    const t = Date.now(), W = {}, j = [];
    for (let g = 1; g <= 15; g++) j.push(tmdb('/movie/popular', { page: g, language: LANG }), tmdb('/tv/top_rated', { page: g, language: LANG }));
    (await Promise.all(j)).forEach((r, n) => r.results.forEach((m, i) => { const ty = n % 2 ? 'tv' : 'movie'; W[ty + ':' + m.id] = { type: ty, id: m.id, title: m.title || m.name, poster: m.poster_path, year: (m.release_date || m.first_air_date || '').slice(0, 4), added: t - (n * 20 + i) * 6e4 }; }));
    localStorage.su_watch = JSON.stringify(W); localStorage.su_newscheck = String(t);
  },
  scenes: async h => {
    const { step, cap, ev, w, tap } = h, auf = async () => { await tap('#tabs [data-view="watch"]'); };
    await step('erst', async cut => { await cap('Merkliste mit 600 Titeln, zum ersten Mal geöffnet'); cut(); await w(900); await auf(); await w(900); await cap('Sofort da, der Rest kommt im Hintergrund nach'); await w(2600); });
    await step('rollen', async cut => { await auf(); await w(700); await cap('Beim Scrollen kommt Sichtbares zuerst'); cut(); for (let i = 0; i < 5; i++) { await ev(() => scrollBy({ top: 900, behavior: 'smooth' })); await w(800); } await w(600); await ev(() => scrollTo(0, 0)); await w(500); });
    await step('suche', async cut => { await auf(); await w(600); await cap('Suche in der Liste: auch ganz unten'); cut(); await w(400); await tap('#lsQ'); await h.page.locator('#lsQ').pressSequentially('star', { delay: 110 }); await w(2000); });
  },
};
