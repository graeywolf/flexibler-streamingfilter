// Szenen zu 4.42: Fernseher und Bildschirm mit je rund 50 Programmen
module.exports = {
  name: 'neu-in-4.42',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true });
    const auf = async z => { await ev(z => { state.opts.roomZeit = z; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, z); await w(1200); };
    const reihe = async (was, l) => { for (const [k, ms, ab] of l) { await ev(([was, k, ab]) => { SCR[was] = { k, t: performance.now() - (ab || 0) }; $('.sbig b').textContent = (was === 'tv' ? '📺 ' : '🖥 ') + k; $('.sbig .note').textContent = `${Object.keys(was === 'tv' ? TV : PC).indexOf(k) + 1} von ${Object.keys(was === 'tv' ? TV : PC).length}`; }, [was, k, ab]); await w(ms); } };
    await step('raum', async cut => { await auf('abend'); await cap('Über 100 Programme, antippen schaltet um'); cut(); await w(500); for (let i = 0; i < 4; i++) { await tap('[data-scr="tv"]'); await w(500); await tap('[data-scr="pc"]'); await w(900); } });
    await step('tv', async cut => { await auf('abend'); await tap('[data-scrbig="tv"]'); await cap('Neu: groß ansehen und durchblättern'); await ev(() => { SCR.tv = { k: 'Portal-Streich', t: performance.now() }; $('.sbig b').textContent = '📺 Portal-Streich'; }); cut(); await w(7000); await reihe('tv', [['Popcorn im All', 3200, 2500], ['Windmädchen', 2600], ['Alltag, dramatisch', 5200, 1200], ['Eilmeldung', 2300, 2500], ['Mondlandung', 2300, 5000], ['Kraftschrei', 2600, 3500], ['Disco', 1800], ['Stummfilm', 2300, 2400]]); });
    await step('pc', async cut => { await auf('nacht'); await tap('[data-scrbig="pc"]'); await cap('Bildschirm: Spiele, Abstürze, Schoner von früher'); await reihe('pc', [['Irrgarten', 300]]); cut(); await reihe('pc', [['Irrgarten', 4200], ['Rohre', 3200, 2500], ['Sternwacht', 2600, 2000], ['Kartenregen', 2600, 2500], ['Pinguin-Konsole', 2200, 3500], ['Heiße Pfannen', 2600], ['Finderich', 2600, 3400], ['Kekshinweis', 2400, 3400], ['Bildfehler', 1600], ['Würfelwelt', 2200]]); });
  },
};
