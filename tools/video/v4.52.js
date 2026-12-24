// Szenen zu 4.52: Merkmal-Suche und Miniserie
module.exports = {
  name: 'neu-in-4.52',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = f => p.waitForFunction(f, null, { timeout: 30000 }).catch(() => {}), leer = () => ev(() => { if (state.searchOpen) $('#searchClose').click(); state.gsel = {}; renderNav(); }), tippe = t => p.locator('#search').pressSequentially(t, { delay: 90 });
    await step('merkmal', async cut => { await leer(); await tap('#btnSearch'); await cap('🏷 „Elefant“ tippen, Merkmal antippen'); cut(); await tippe('Elefant'); await da(() => $('#mfRow button small')); await w(900); await tap('#mfRow button'); await da(() => !state.loading && $$('#grid .card').length > 5); await w(2200); });
    await step('ohne', async cut => { await cap('Zweites Merkmal dazu: 1× mit, 2× ohne'); cut(); await tippe('Dschungel'); await da(() => $('#mfRow button:not(.inc) small')); await w(600); await tap('#mfRow button:not(.inc)'); await w(1800); await tap('#mfRow button:nth-child(2)'); await da(() => !state.loading && $$('#grid .card').length > 2); await w(2200); });
    await step('ort', async cut => { await leer(); await ev(() => { state.opts.showAll = true; }); await tap('#btnSearch'); await cap('📍 „spielt in Island“ oder „gedreht in …“'); cut(); await tippe('spielt in Island'); await da(() => $('#mfRow button')); await w(800); await tap('#mfRow button'); await da(() => !state.loading && $$('#grid .card').length > 5); await w(2200); });
    await step('oscar', async cut => { await leer(); await tap('#btnSearch'); await cap('🏆 „Oscar 2024“ zeigt die Gewinner'); cut(); await tippe('Oscar 2024'); await da(() => $('#mfRow button')); await w(800); await tap('#mfRow button'); await da(() => !state.loading && $$('#grid .card').length > 5); await w(2200); });
    await step('mini', async cut => { await leer(); await ev(() => { $('#cats [data-cat="mini"]').scrollIntoView({ inline: 'center', block: 'nearest' }); loadView(true); }); await w(700); await cap('🤏 Miniserie als Kategorie'); cut(); await w(600); await tap('#cats [data-cat="mini"]'); await da(() => !state.loading && $$('#grid .card').length > 5); await w(2200); });
  },
};
