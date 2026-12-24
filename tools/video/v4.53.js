// Szenen zu 4.53: Miniserie im Titel-Fenster
module.exports = {
  name: 'neu-in-4.53',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, auf = async (t, id) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await p.waitForFunction(id => detailKey.endsWith(':' + id) && document.querySelector('#detailBody .detail'), id, { timeout: 20000 }).catch(() => {}); };
    await step('mini', async cut => { await auf('tv', 75208); await cap('Miniserie steht jetzt oben im Titel'); await w(500); cut(); await w(3000); });
    await step('serie', async cut => { await auf('tv', 66732); await cap('Andere Serien: Staffeln wie bisher'); await w(500); cut(); await w(2600); });
  },
};
