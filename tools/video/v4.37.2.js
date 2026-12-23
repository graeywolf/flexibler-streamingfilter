// Szenen zu 4.37.2: ein Jahr für alles, i-Knopf
module.exports = {
  name: 'neu-in-4.37.2',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h;
    await step('jahr', async cut => { await ev(() => openDetail('movie', 129)); await p.waitForSelector('#detailBody .provleg', { timeout: 30000 }); await w(1500); await cap('Überall dasselbe Jahr: 2001 = zuerst erschienen'); cut(); await w(2300); await cap('Deutscher Kinostart steht daneben: 🇩🇪 2003'); await ev(() => { const e = document.querySelector('#detailBody .sub'); e.style.outline = '3px solid #ffd34d'; e.style.outlineOffset = '4px'; e.style.borderRadius = '6px'; }); await w(2600); });
    await step('kino', async cut => { await ev(() => { state.view = 'more'; state.more = 'kino'; renderNav(); loadView(true); }); await p.waitForSelector('#grid .card .note', { timeout: 40000 }); await w(1800); await cap('Kino: Originaljahr am Titel, deutscher Start darunter'); cut(); await w(2800); });
    await step('info', async cut => { await ev(() => openExplore()); await w(1300); await cap('Stöbern: Erklärung hinter dem ⓘ'); cut(); await w(1300); await tap('#exDlg .ibt'); await w(2300); await tap('#exDlg .ibt'); await w(900); });
  },
};
