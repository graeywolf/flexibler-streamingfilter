// Szenen zu 4.57: Suche in Worten, Nicht mein Ding, Läuft bald aus (Ablaufdaten nachgestellt)
module.exports = {
  name: 'neu-in-4.57',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const ende = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900); await ev(() => { Object.assign(state.opts, FMK_O, { nmd: [], watchFilter: 'all' }); state.gsel = {}; state.mf = []; state.query = ''; state.searchOpen = false; $('#search').value = ''; saveOpts(); state.view = 'discover'; renderNav(); loadView(true); }); await w(600); };
    await step('satz', async cut => {
      await da(() => document.querySelectorAll('#grid > .card').length > 3); await tap('#btnSearch'); await cap('🪄 Suche in Worten'); await w(500); cut();
      await p.locator('#search').pressSequentially('Krimi nach 2015 unter 2 Stunden', { delay: 65 }); await da(() => $('#mfRow [data-satz]')); await w(1300);
      await tap('#mfRow [data-satz]'); await da(() => state.gsel.crime === 1 && !state.loading && document.querySelectorAll('#grid > .card').length > 3); await cap('Stellt die Filter ein'); await w(2800); await ende();
    });
    await step('nmd', async cut => {
      await ev(() => openSettings('#secNmd')); await da(() => $('#nmdBox [data-nmd="horror"]')?.offsetParent); await cap('🙈 Nicht mein Ding: nie mehr vorschlagen'); await w(700); cut(); await w(900);
      await tap('#nmdBox [data-nmd="horror"]'); await w(700); await tap('#nmdBox [data-nmd="x_sup"]'); await w(1400);
      await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await da(() => /🙈 ohne/.test($('#status').textContent) && !state.loading); await w(2000); await ende();
    });
    await step('aus', async cut => {
      await ev(async () => {
        localStorage.setItem('su_sakey', 'demo'); AUS.bad = true; AUS.q = null; const tag = n => new Date(Date.now() + n * 864e5).toLocaleDateString('sv'), g = state.groups.find(x => /^netflix/i.test(x.name)), pr = state.groups.find(x => /^amazon prime/i.test(x.name));
        titleProviders = async (t, id) => { const x = { ids: [...g.ids, ...(id === 27205 ? pr.ids : [])], link: '' }; providerCache.set(t + ':' + id, x); return x; };
        let i = 0; for (const [id, t] of [[603, 'Matrix'], [27205, 'Inception'], [329, 'Jurassic Park']]) { const k = 'movie:' + id; watch[k] = { type: 'movie', id, title: t, added: Date.now() }; wl.m[k] = { t: Date.now(), d: await titleDetails('movie', id), p: await titleProviders('movie', id) }; AUS.m[k] = { t: Date.now(), l: [['netflix', 'subscription', '', tag([3, 9, 16][i++]), 1], ...(id === 27205 ? [['prime', 'subscription', '', '', 0]] : [])] }; }
        saveWatch(); state.view = 'watch'; state.type = 'all'; state.opts.watchFilter = 'all'; renderNav(); loadView(true);
      });
      await da(() => $('[data-lf="aus"]')); await ev(() => $('[data-lf="aus"]').scrollIntoView({ inline: 'center', block: 'nearest' })); await cap('⏳ Läuft bald aus: warnt vorher'); await w(600); cut(); await w(1000);
      await tap('[data-lf="aus"]'); await da(() => document.querySelectorAll('#grid > .card .note.warn').length >= 3); await w(2300);
      await ev(() => openDetail('movie', 27205)); await da(() => $('#dAus') && !$('#dAus').hidden); await ev(() => $('#dAus').scrollIntoView({ block: 'center' })); await w(2400);
      await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); localStorage.removeItem('su_sakey'); openSettings('#secAus'); }); await cap('Schlüssel in ⚙, etwa 2 Minuten'); await w(2600); await ende();
    });
  },
};
