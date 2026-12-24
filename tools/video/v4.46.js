// Szenen zu 4.46: Inhalts-Ampel
module.exports = {
  name: 'neu-in-4.46',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true });
    const auf = async (t, id) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await p.waitForFunction(k => detailKey === k && $('#dAmp .ampf'), t + ':' + id); await w(900); }, hin = (s, b = 'start') => ev(([s, b]) => $(s).scrollIntoView({ behavior: 'smooth', block: b }), [s, b]);
    await step('gruen', async cut => { await auf('tv', 82728); await cap('Grün: nichts Auffälliges eingetragen'); cut(); await w(2400); });
    await step('gelb', async cut => { await auf('movie', 8587); await cap('Gelb: ein Blick lohnt sich'); cut(); await w(1900); await tap('#dAmp summary'); await w(700); await hin('#dAmp', 'center'); await cap('Antippen zeigt, warum'); await w(2600); await hin('[data-ampok]', 'center'); await cap('Dein Urteil geht vor'); await w(1200); await tap('[data-ampok="1"]'); await w(900); await hin('#dAmp'); await w(1700); });
    await step('rot', async cut => { await ev(() => ampSetO({ wo: 'all' })); await auf('movie', 155); await cap('Rot: bitte vorher anschauen'); cut(); await w(1500); await tap('#dAmp summary'); await w(700); await hin('#dAmp'); await w(2600); });
    await step('einstellen', async cut => { await ev(() => openSettings('#secAmp')); await w(1000); await cap('⚙ → Bedienung → Inhalts-Ampel'); cut(); await w(1500); for (const l of ['easy', 'strict']) { await tap(`[data-amplv="${l}"]`); await w(1300); } await cap('Oder jedes Thema einzeln'); await tap('#ampThemen > summary'); await w(700); await hin('#ampThemen'); await w(1300); await tap('[data-ampth="mord|0"]'); await w(900); await tap('[data-ampth="kampf|2"]'); await w(1500); });
  },
};
