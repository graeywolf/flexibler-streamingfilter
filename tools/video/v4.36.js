// Szenen zu 4.36: Löschen überall gleich abgesichert
module.exports = {
  name: 'neu-in-4.36',
  seed: async () => {
    const t = Date.now(), l = (await tmdb('/movie/top_rated', { page: 1 })).results.slice(0, 9), W = {}; l.forEach((m, i) => { W['movie:' + m.id] = { type: 'movie', id: m.id, title: m.title, poster: m.poster_path, year: (m.release_date || '').slice(0, 4), vote: m.vote_average, votes: m.vote_count, genres: m.genre_ids, added: t - i * 1e6, lists: i < 7 ? ['l1'] : [] }; });
    localStorage.su_watch = JSON.stringify(W); localStorage.su_lists = JSON.stringify([{ id: 'l1', name: 'Mit Freunden' }, { id: 'l2', name: 'Leere Liste' }]); localStorage.su_customcats = JSON.stringify([{ id: 'k1', name: 'Zeitreise', emoji: '⏳', type: 'all', genres: [], keywords: [{ id: 4379, name: 'time travel' }, { id: 10854, name: 'time loop' }] }]);
  },
  scenes: async h => {
    const { step, cap, ev, w, tap, hold, page: p } = h;
    const merk = async () => { await ev(() => { state.view = 'watch'; renderNav(); loadView(true); }); await p.waitForSelector('#listChips [data-lf="l1"]'); await w(1500); };
    await step('titel', async () => { await cap('Neu in Version 4.36: sicheres Löschen'); await w(1700); });
    await step('leer', async cut => { await merk(); await cap('Leere Liste: gleich der Knopf zum Halten'); cut(); await w(900); await hold('#listChips [data-lf="l2"]', 750); await w(1400); await hold('#dangerOk', 1700); await w(900); });
    await step('voll', async cut => { await merk(); await cap('Liste mit Titeln: erst kommt eine Warnung'); cut(); await w(900); await hold('#listChips [data-lf="l1"]', 750); await w(2800); await cap('… dann gedrückt halten'); await tap('#dangerOk'); await w(1500); await hold('#dangerOk', 1700); await cap('Die Titel bleiben auf der Merkliste'); await w(2000); });
    await step('kategorie', async cut => { await ev(() => $('#catDlg').showModal()); await ev(() => { renderExistingCats(); document.querySelector('#catExisting').scrollIntoView({ block: 'center' }); }); await w(900); await cap('Auch bei Kategorien, Haufen und Decks'); cut(); await w(900); await tap('#catExisting [data-del="k1"]'); await w(2100); await cap('„Nicht nochmal anzeigen“: nur noch halten'); await tap('#dangerText .tog'); await w(1300); await tap('#dangerOk'); await w(1300); await tap('#dangerNo'); await w(500); });
    await step('schalter', async cut => { await ev(() => { openSettings(); }); await w(700); await ev(() => { const o = $('#optDelWarn'); for (let d = o.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; o.scrollIntoView({ block: 'center' }); }); await w(700); await cap('⚙ Hier kommt die Warnung zurück'); cut(); await w(1200); await ev(() => $('#optDelWarn').click()); await w(1500); });
  },
};
