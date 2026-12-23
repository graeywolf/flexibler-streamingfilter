// Szenen zu 4.40: Raum mit Fenster und Tageszeiten, Fernseher, Bildschirm, Begleiter läuft durchs Bild
module.exports = {
  name: 'neu-in-4.40',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true }), oben = () => ev(() => $('#roomBody').scrollTo({ top: 0, behavior: 'instant' }));
    const zeit = async t => { await ev(t => { state.opts.roomZeit = t; renderRoom(); $('#roomBody').scrollTo({ top: 0, behavior: 'instant' }); }, t); };
    await step('fenster', async cut => { await ev(() => { store.set('su_use', { cards: [2, Date.now()], cal: [1, Date.now()], rnd: [3, Date.now()], stats: [2, Date.now()], kino: [1, Date.now()], comp: [1, Date.now()] }); localStorage.removeItem('su_ach'); achCheck(); openRoom('r'); }); for (const t of ['morgen', 'tag', 'abend', 'nacht']) { await zeit(t); await w(350); } await zeit('morgen'); await cap('Großes Fenster, draußen ist es so spät wie bei dir'); await w(400); cut(); await w(1700); for (const t of ['tag', 'abend', 'nacht']) { await zeit(t); await w(1700); } });
    await step('tv', async cut => { await ev(() => { state.opts.roomZeit = 'abend'; openRoom('r'); }); await w(900); await cap('Fernseher: antippen schaltet um'); await w(300); cut(); for (const k of ['Aquarium', 'Kamin', 'Weltraum', 'Nachfrage', 'Western']) { await tap('[data-scr="tv"]'); await ev(k => { SCR.tv = { k, t: performance.now() }; }, k); await w(1500); } });
    await step('pc', async cut => { await ev(() => { state.opts.roomZeit = 'nacht'; openRoom('r'); }); await w(900); await cap('Auch der Bildschirm macht, was er will'); await w(300); cut(); for (const k of ['Blau', 'Zeichenregen', 'Fenster', 'Suche', 'Schoner']) { await tap('[data-scr="pc"]'); await ev(k => { SCR.pc = { k, t: performance.now() }; }, k); await w(1600); } });
    await step('hai', async cut => { await ev(() => { state.opts.roomZeit = 'abend'; openRoom('r'); }); await w(900); await ev(() => { state.opts.petAt = 'sofa'; state.opts.pet = 'katze'; state.opts.roomZeit = 'abend'; renderRoom(); }); await oben(); await cap('Neu auf dem Sofa: der Kuschelhai'); await w(300); cut(); await w(900); await tap('[data-pet]'); await w(2000); });
    await step('lauf', async cut => { await cap('Einmal am Tag läuft dein Begleiter durchs Bild'); cut(); await ev(() => petGeh('lauf')); await w(8300); });
    await step('guck', async cut => { await cap('Oder schaut um die Ecke'); cut(); await ev(() => petGeh('guck')); await w(2200); await ev(() => $('.petgeh')?.click()); await w(3000); });
    await step('kratz', async cut => { await ev(() => openDetail('movie', 603)); await w(2500); await cap('Oder kratzt am Rand'); cut(); await ev(() => petGeh('kratz')); await w(5000); });
    await step('einstellen', async cut => { await ev(() => openSettings('#secLook')); await w(1200); await ev(() => $('#fxSub [data-petw="1"]').scrollIntoView({ block: 'center' })); await w(500); await cap('Wie oft: ⚙ → 🎨 oder unter dem Raum'); cut(); await w(1200); await tap('#fxSub [data-petw="5"]'); await w(1500); });
  },
};
