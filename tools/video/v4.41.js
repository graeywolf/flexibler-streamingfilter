// Szenen zu 4.41: Erfolge & Raum als dritte Seite im Reiter 👤/🃏/🏆
module.exports = {
  name: 'neu-in-4.41',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true });
    await step('reiter', async cut => { await ev(() => { store.set('su_use', { cards: [2, Date.now()], cal: [1, Date.now()], rnd: [3, Date.now()], stats: [2, Date.now()] }); localStorage.removeItem('su_ach'); achCheck(); localStorage.setItem('su_cardhint', '1'); }); await cap('Ein Reiter, drei Seiten: Personen …'); cut(); await w(700); await tap('#tabPeople'); await w(1900); await cap('… nochmal: Sammelkarten …'); await tap('#tabPeople'); await w(2200); await cap('… nochmal: Erfolge & Raum'); await tap('#tabPeople'); await w(2200); await tap('#grid [data-rt="r"]'); await w(2600); });
    await step('punkt', async cut => { await ev(() => { state.view = 'discover'; renderNav(); loadView(true); const a = ach(); a.d.wuerfel = Date.now(); a.n = ['wuerfel']; store.set('su_ach', a); achBadge(); }); await w(1500); await cap('Punkt am Pokal: neuer Erfolg'); cut(); await w(1800); for (let i = 0; i < 3; i++) { await tap('#tabPeople'); await w(500); } await w(2200); });
  },
};
