// Szenen zu 4.41: Erfolge & Raum als dritte Seite im Reiter 👤/🃏/🏆
module.exports = {
  name: 'neu-in-4.41',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true });
    await step('reiter', async cut => { await ev(() => { store.set('su_use', { cards: [2, Date.now()], cal: [1, Date.now()], rnd: [3, Date.now()], stats: [2, Date.now()] }); localStorage.removeItem('su_ach'); achCheck(); localStorage.setItem('su_cardhint', '1'); }); await cap('Ein Reiter, drei Seiten: Personen …'); cut(); await w(700); await tap('#tabPeople'); await w(1900); await cap('… nochmal: Sammelkarten …'); await tap('#tabPeople'); await w(2200); await cap('… nochmal: Erfolge & Raum'); await tap('#tabPeople'); await w(2200); await tap('#grid [data-rt="r"]'); await w(2600); });
    await step('punkt', async cut => { await ev(() => { state.view = 'discover'; renderNav(); loadView(true); const a = ach(); a.d.wuerfel = Date.now(); a.n = ['wuerfel']; store.set('su_ach', a); achBadge(); }); await w(1500); await cap('Punkt am Pokal: neuer Erfolg'); cut(); await w(1800); for (let i = 0; i < 3; i++) { await tap('#tabPeople'); await w(500); } await w(2200); });
    await step('himmel', async cut => { await ev(() => { state.opts.roomZeit = 'nacht'; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(1200); await ev(() => { const r = $('.room'); r.style.transformOrigin = '88% 12%'; r.style.transition = 'transform 1.2s'; r.style.transform = 'scale(1.9)'; }); await cap('Nachts funkeln Sterne, ab und zu eine Sternschnuppe'); cut(); await w(1800); for (let i = 0; i < 4; i++) { await ev(() => schnuppe()); await w(1500); } });
    await step('neue', async cut => { await ev(() => { state.opts.petAt = 'tisch'; state.opts.pet = 'wolf'; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 60, behavior: 'instant' }); }); await w(1200); await cap('Zwei neue Begleiter: Wolf …'); cut(); await w(700); await tap('[data-pet]'); await w(2000); await cap('… und Kuschelhai'); await tap('[data-petset="hai"]'); await w(700); await tap('[data-pet]'); await w(2300); });
    await step('lauf', async cut => { await cap('Auch sie laufen mal durchs Bild'); cut(); await ev(() => petGeh('lauf')); await w(7800); });
  },
};
