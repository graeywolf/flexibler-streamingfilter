// Szenen zu 4.60: Alchemie graut Unpassendes aus, Nutzerlisten merken
module.exports = {
  name: 'neu-in-4.60',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900); };
    await step('alchemie', async cut => {
      await ev(() => { state.opts.alchAnim = false; state.opts.alchAll = true; AL.a = { type: 'movie', id: 120, title: 'Der Herr der Ringe' }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); });
      await da(() => document.querySelector('#alOut .alres')); await ev(() => document.querySelector('[data-al="wahl"]').click()); await da(() => /passt/.test(document.querySelector('#alSt')?.textContent || ''));
      await ev(() => document.querySelector('.alcols').scrollIntoView()); await w(500); await cap('⚗️ Selbst wählen: Zahlen als Übersicht'); cut(); await w(2000);
      await tap('.alcol:last-child [data-mk="t1462"], .alcol:last-child [data-mk]'); await cap('Antippen: Unpassendes wird sofort grau'); await w(2800);
      await tap('.alcol:first-child [data-mk].geht'); await w(1800); await zu();
    });
    await step('listen', async cut => {
      await ev(() => openDetail('movie', 278)); await da(() => detailKey === 'movie:278' && document.querySelector('#dFeat')); await ev(() => { document.querySelector('#dFeat').open = true; });
      await da(() => document.querySelector('[data-ftlists]')); await w(700); await ev(() => document.querySelector('[data-ftlists]').click()); await da(() => document.querySelectorAll('[data-ftli]').length > 1);
      await ev(() => document.querySelectorAll('[data-ftli]')[1].scrollIntoView({ block: 'center' })); await w(700); await cap('Nutzerliste lange drücken = merken ★'); cut(); await w(900);
      const r = await p.locator('[data-ftli]').nth(1).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await w(800); await p.mouse.up(); await w(1700); await zu();
      await ev(() => { state.view = 'watch'; state.opts.watchFilter = 'all'; renderNav(); loadView(true); }); await w(900); await tap('[data-lf="ul"]'); await cap('Merkliste → 📋 Nutzerlisten'); await w(1700);
      await tap('.ulo'); await da(() => document.querySelectorAll('#ulRes .card').length > 5); await w(2200); await zu();
      await ev(() => { state.opts.watchFilter = 'all'; state.view = 'discover'; loadView(true); }); await w(600);
    });
  },
};
