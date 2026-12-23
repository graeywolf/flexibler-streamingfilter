// Szenen zu 4.37.1: „Dein Jahr“ ruhig und ausblendbar
module.exports = {
  name: 'neu-in-4.37.1',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w } = h;
    const go = async () => { await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await w(1800); };
    await step('ruhig', async cut => { await go(); await cap('4.37.1: „Dein Jahr“ jetzt so ruhig wie der Rest'); cut(); await w(3200); });
    await step('aus', async cut => { await go(); await ev(() => { openSettings('#secSeen'); }); await w(900); await cap('Ausblenden: ⚙ → Bedienung → Gesehen & Fortschritt'); cut(); await w(1700); await h.tap('label:has(#optYearBox)'); await w(1100); await ev(() => $('#settings').close()); await cap('… und weg ist es'); await w(2400); });
  },
};
