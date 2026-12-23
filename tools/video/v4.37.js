// Szenen zu 4.37: aufgeräumt
module.exports = {
  name: 'neu-in-4.37',
  seed: async () => {
    const t = Date.now(), l = (await tmdb('/movie/top_rated', { page: 1, language: LANG })).results.slice(0, 12), s = (await tmdb('/tv/top_rated', { page: 1, language: LANG })).results.slice(0, 4), S = {};
    [...l.map(x => ['movie', x]), ...s.map(x => ['tv', x])].forEach(([ty, m], i) => { S[ty + ':' + m.id] = { type: ty, id: m.id, title: m.title || m.name, poster: m.poster_path, year: (m.release_date || m.first_air_date).slice(0, 4), date: m.release_date || m.first_air_date, vote: m.vote_average, votes: m.vote_count, genreIds: m.genre_ids, genreNames: genreNamesOf({ type: ty, genres: m.genre_ids }) || [], minutes: 120, ctry: ['US'], lang: m.original_language, rating: 3 + i % 3, seenAt: t - i * 86400000 * 2 }; });
    localStorage.su_seen = JSON.stringify(S);
  },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h;
    const go = async v => { await ev(v => { state.view = v; renderNav(); loadView(true); }, v); await w(1600); };
    await step('titel', async () => { await cap('Neu in Version 4.37: aufgeräumt'); await w(1700); });
    await step('dienste', async cut => { await ev(() => { openSettings('#secProv'); }); await p.waitForSelector('#provList input'); await w(900); await cap('Einstellungen: jeder Haken gilt sofort, kein „Speichern“ mehr'); cut(); await w(1200); await tap('#provList .provfree input'); await w(1800); await ev(() => $('#settings').close()); await w(900); });
    await step('schluessel', async cut => { await p.route('**/3/configuration**', r => r.fulfill({ status: 401, body: '{}', headers: { 'access-control-allow-origin': '*' } })); await ev(() => { openSettings('#secKey'); }); await w(900); await cap('Schlüssel: erst prüfen, der alte bleibt so lange'); cut(); await w(800); await tap('#keyChange'); await w(700); await p.fill('#keyInput', 'falscher-schluessel'); await w(500); await tap('#keySave'); await w(2600); await ev(() => $('#settings').close()); });
    await step('gesehen', async cut => { await go('seen'); await cap('Gesehen: 🏷 klappt die Kategorien auf'); cut(); await w(1200); await tap('#btnCats'); await w(1500); await tap('#seenCats [data-sc]:nth-child(2)'); await w(1300); await cap('Zugeklappt bleibt die gewählte sichtbar'); await tap('#btnCats'); await w(1800); await ev(() => document.querySelector('#seenCats .on, #seenCats [data-sc]').click()); await w(700); await cap('☑ zeigt Serien mit offenen Folgen'); await tap('#btnGap'); await w(2300); await tap('#btnGap'); await w(500); });
    await step('statistik', async cut => { await go('stats'); await cap('Statistik: ruhiger, mit farbiger Kante'); cut(); await w(1500); await ev(() => document.querySelector('.storybtn.uni')?.scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(2000); await ev(() => document.querySelector('#stats .handbtn, #stats .swbtn, #stats .fogbtn')?.scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(2300); });
    await step('karten', async cut => { await ev(() => { state.pcards = true; }); await go('people'); await p.waitForSelector('#cSort'); await w(2500); await cap('Sammelkarten: eine Auswahl, Erklärung hinter ⓘ'); cut(); await w(1200); await tap('[data-chelp]'); await w(2000); await tap('[data-chelp]'); await p.selectOption('#cSort', 'title'); await w(1800); });
    await step('jahr', async cut => { await ev(() => { detailCache.clear(); openDetail('movie', 8392); }); await p.waitForSelector('#detailBody [data-act="seen"]'); await w(1600); await cap('Originaljahr: Totoro 1988 statt 2007'); cut(); await w(1800); await cap('Gesehen: nur noch das Auge, keine Kinokarte'); await tap('#detailBody [data-act="seen"]'); await w(2600); });
  },
};
