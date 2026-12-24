// Szenen zu 4.48: Suche bleibt bei Kategorie und Sortierung stehen, „Was kommt darin vor?“ abschaltbar
module.exports = {
  name: 'neu-in-4.48',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, fertig = async () => { await w(650); await p.waitForFunction(() => !state.loading && !/^Lade/.test($('#status').textContent), null, { timeout: 30000 }); };
    await step('suche', async cut => {
      await p.click('#btnSearch'); await p.locator('#search').pressSequentially('Parasite', { delay: 60 }); await fertig(); await cap('Suche: „Beliebt“ bleibt an'); cut(); await w(1800);
      await p.locator('#cats [data-cat="thriller"]').scrollIntoViewIfNeeded(); await w(300); await cap('Kategorie antippen: Suche bleibt'); await p.locator('#cats [data-cat="thriller"]').click(); await fertig(); await w(2400);
      await p.click('[data-qall]'); await cap('Oder doch alle zeigen'); await fertig(); await w(1600); await p.locator('#sortSeg [data-sort="date"]').click(); await cap('Auch sortieren geht'); await fertig(); await w(2000);
      await ev(() => { state.gsel = {}; store.set('su_gsel', {}); });
    });
    await step('schalter', async cut => { await ev(() => openSettings('#secTitle')); await w(900); await cap('⚙ → Bedienung → Titel-Fenster'); cut(); await w(1500); await p.click('#optFeat'); await w(1300); await p.click('#optFeat'); await w(900); });
  },
};
