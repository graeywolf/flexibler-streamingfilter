// Szenen zu 4.64: gemerkter Filter grün/rot/aus, Kategorien ordnen, Titel-Fenster klappt zu, Vorlage, Raum-Hinweise
module.exports = {
  name: 'neu-in-4.64',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, hold, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const view = async v => { await ev(v => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = v; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, v); await w(1200); };
    await step('filter', async (cut, ende) => {
      await ev(() => { fmk = [{ id: 'fa', n: 'Filmabend', v: { ...fmkLeer(), type: 'movie', gsel: { comedy: 1, horror: 2 }, o: { ...FMK_O } } }]; store.set('su_fmk', fmk); state.gsel = {}; renderNav(); }); await w(900); await cap('🔖 Gemerkter Filter: 1× tippen = an'); cut(); await w(1100);
      await tap('#cats [data-fmk="fa"]'); await w(2300); await cap('2× = ohne das alles'); await w(400); await tap('#cats [data-fmk="fa"]'); await w(2300); await cap('3× = aus'); await tap('#cats [data-fmk="fa"]'); await w(1500); ende();
    });
    await step('ordnen', async (cut, ende) => {
      await ev(() => { state.gsel = {}; store.set('su_fmkan', null); renderNav(); }); await w(800); const id = await ev(() => visibleCats()[1].id); await cap('↔ Kategorie lange drücken: verschieben'); cut(); await w(800);
      await hold(`#cats [data-cat="${id}"]`, 800); await w(1400); await tap('#katMenu [data-fa="vor"]'); await w(1900); ende(); await p.mouse.click(200, 700); await view('discover');
    });
    await step('titel', async (cut, ende) => {
      await ev(() => { state.opts.dtab = 'e'; openDetail('movie', 671); }); await da(() => detailKey === 'movie:671' && document.querySelector('#dTabs button:not([hidden])')); await w(1800);
      await ev(() => document.querySelector('#dT-r').click()); await da(() => [...document.querySelectorAll('#dTabs ~ * *')].some(x => x.childElementCount === 0 && /Buchreihe ansehen/.test(x.textContent))); await w(900); await ev(() => document.querySelector('#dTabs').scrollIntoView({ block: 'center' })); await w(500);
      await cap('📖 Vom Reiter Reihe zur Buchreihe'); cut(); await w(1300); await p.locator('#detail :text("Buchreihe ansehen")').first().click(); await w(3200); ende(); await view('discover');
    });
    await step('radar', async (cut, ende) => {
      await ev(async () => { for (const id of [27205, 155, 1124, 49026, 64682, 106646, 281957, 640, 1422, 37724, 272]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), rating: 4, seenAt: Date.now() }; } });
      await ev(async () => { const d = await titleDetails('movie', 577922); openEnsemble('movie:577922', d); }); await da(() => document.querySelectorAll('#ensBody svg g[data-pid]').length > 9); await cap('🎯 Radar: je näher an der Mitte, desto vertrauter'); await w(300); cut(); await w(3800); ende(); await view('discover');
    });
    await step('raum', async (cut, ende) => {
      await ev(() => { state.opts.pet = 'fuchs' in PETS ? 'fuchs' : 'wolf'; state.opts.roomZeit = 'nacht'; state.opts.roomAlles = true; saveOpts(); GO.raum(); renderNav(); loadView(true); }); await da(() => document.querySelector('.room .pet')); await w(1200);
      await ev(() => scrollTo({ top: document.querySelector('.room').getBoundingClientRect().top + scrollY - 150, behavior: 'instant' })); await cap('🛋 Es schimmert und wackelt, was man antippen kann'); await w(400); cut(); await w(9000); ende(); await view('discover');
    });
  },
};
