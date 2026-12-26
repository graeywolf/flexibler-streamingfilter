// Szenen zu 4.73, zweiter Teil: Würfel-Menü, Titel-Fenster, Kosten als Balken, Bis wann, Plakate, Abo-Endspurt, Genre-Animationen
module.exports = {
  name: 'neu-in-4.73-teil-2',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 }), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
    // Echte Titel und Laufzeiten, die Merkliste ist ein Beispiel
    await ev(async () => { for (const [t, id] of [['movie', 49046], ['movie', 661374], ['movie', 398978], ['movie', 426426], ['movie', 492188], ['tv', 87739], ['tv', 70523]]) { const k = keyOf(t, id); watch[k] = { ...record(norm(await titleDetails(t, id), t)), added: Date.now() }; providerCache.set(k, await titleProviders(t, id)); } saveWatch?.(); aboSync(true); const x = aboLade().find(x => x.n === 'Netflix') || (console.log('kein Netflix'), 0); if (x) { x.von = aboTagPlus(today(), -200); x.bis = aboTagPlus(today(), 9); x.hb = 1; aboSave(); } });
    await step('wuerfel', async (cut, ende) => { await cap('🎲 Würfel-Menü: ruhige Liste, gezeichnete Zeichen'); await w(300); cut(); await w(500); await tap('#btnRandom'); await w(3600); ende(); });
    await zu();
    await step('titel', async (cut, ende) => { await ev(() => { dTabAuf && openDetail('tv', 60059); }); await da(() => document.querySelector('#dTabs')); await w(3000); await ev(() => dTabAuf('e')); await ev(() => $('#dTabs').scrollIntoView({ block: 'center' })); await w(500); await cap('🎬 Titel-Fenster: neue Reiter und Zeichen'); cut(); await w(1800); for (const t of ['r', 'i', 'e']) { await tap(`[data-dtab="${t}"]`); await w(1300); } ende(); });
    await zu();
    await step('kosten', async (cut, ende) => { await ev(() => openDetail('movie', 157336)); await da(() => document.querySelector('#dTabs')); await w(3000); await ev(() => { dTabAuf('m'); $('#dMx').open = true; }); await da(() => document.querySelector('#dMx .gdb')); await ev(() => $('#dTabs').scrollIntoView({ block: 'start' })); await cap('📊 Gelohnt oder nicht? Kosten und Kinokasse als Balken'); await w(400); cut(); await w(3200); ende(); });
    await zu();
    await step('verlust', async (cut, ende) => { await ev(() => openDetail('movie', 615777)); await da(() => document.querySelector('#dTabs')); await w(3000); await ev(() => { dTabAuf('m'); $('#dMx').open = true; }); await da(() => document.querySelector('#dMx .gdb')); await ev(() => $('#dTabs').scrollIntoView({ block: 'start' })); await cap('🏠 Neu: nach wie vielen Tagen kam er nach Hause?'); await w(400); cut(); await w(3200); ende(); });
    await zu();
    await step('plakate', async (cut, ende) => { await ev(() => openDetail('movie', 120)); await da(() => document.querySelector('#dTabs')); await w(2500); await ev(() => openGallery('movie', 120)); await da(() => !document.querySelector('#gWelt').hidden); await cap('🌍 Plakate aus anderen Ländern'); await w(600); cut(); await w(900); await tap('#gWelt'); await w(2200); await ev(() => $('#gGrid').scrollBy({ top: 420, behavior: 'smooth' })); await w(1900); ende(); });
    await zu();
    await step('endspurt', async (cut, ende) => { await ev(() => { const L = aboLade(); L.splice(0, 99, ...L.filter(x => x.n === 'Netflix')); aboSync = () => {}; aboAuf(); }); await da(() => document.querySelector('#aboB [data-abe]')); await w(1500); await cap('🏁 Abo-Endspurt: Reicht die Zeit bis zum Aboende?'); cut(); await w(900); await ev(() => { const x = aboLade().find(x => x.n === 'Netflix'), k = $(`[data-abi="${x.i}"]`); k.scrollIntoView({ block: 'start' }); $('#aboDlg').scrollTop -= 70; k.querySelector('[data-abe]').id = 'vabe'; }); await w(500); await tap('#vabe'); await da(() => document.querySelector('.abel')); await w(3600); ende(); });
    await zu();
    await step('biswann', async (cut, ende) => { await ev(() => { state.opts.rndTime = -1; openRandom(); }); await da(() => document.querySelector('#rndResult img')); await w(1500); await cap('🕙 Zufall mit „bis …“: rechtzeitig zu Ende'); cut(); await w(3400); ende(); });
    await ev(() => { state.opts.rndTime = 0; }); await zu();
    for (const [n, id, t] of [['komoedie', 77338, 'Komödie: Der Vorhang klemmt'], ['abenteuer', 85, 'Abenteuer: Durchs Dickicht'], ['historie', 857, 'Historie: Die Seite wendet sich'], ['musik', 424694, 'Musik: Die Schallplatte']])
      { await step(n, async (cut, ende) => { await ev(async id => { state.opts.gfxT = 0; await titleDetails('movie', id); openDetail('movie', id); }, id); await da(() => { const i = document.querySelector('#hStrip img'); return i && i.complete && i.naturalWidth; }); await w(1800); await cap('🎭 ' + t); await ev(() => { state.opts.gfxT = 100; gfxKey = ''; }); cut(); await w(300); await ev(() => gfxHero(detailKey, detailCache.get(detailKey).genres)); await w(3300); ende(); }); await zu(); }
  },
};
