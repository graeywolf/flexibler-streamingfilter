// Szenen zu 4.38: Erklärungen hinter ⓘ
module.exports = {
  name: 'neu-in-4.38',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h;
    const auf = async (s, t = 1700) => { await tap(s + ' .ibt'); await w(t); };
    await step('nebel', async cut => { await ev(() => openFog()); await p.waitForSelector('#fogCv', { timeout: 40000 }); await w(1500); await cap('Erklärungen stecken jetzt hinter dem ⓘ'); cut(); await w(1600); await auf('#fogDlg h2', 2000); await cap('Nochmal antippen klappt sie wieder zu'); await auf('#fogDlg h2', 1200); });
    await step('alchemie', async cut => { await ev(() => openAlch({ type: 'movie', id: 603, title: 'Matrix', poster: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' })); await w(1500); await cap('Auch bei Alchemie, Farbsuche, Universum …'); cut(); await w(900); await auf('#alchDlg h2', 1700); });
    await step('folgen', async cut => { await ev(() => openDetail('tv', 1396)); await p.waitForSelector('#dProg', { timeout: 30000 }); await ev(() => { $('#dProg').open = true; $('#dProg').scrollIntoView({ block: 'start' }); }); await w(1200); await cap('… und beim Abhaken der Folgen'); cut(); await w(1200); await auf('#dProg', 1700); });
    await step('einstellungen', async cut => { await ev(() => openSettings('#secSeen')); await w(1100); await cap('Einstellungen: kürzer und ruhiger'); cut(); await w(1300); await auf('#secSeen', 1800); await auf('#secSeen', 700); });
    await step('kinostart', async cut => { await ev(() => openDetail('movie', 129)); await p.waitForSelector('#detailBody .provleg', { timeout: 30000 }); await w(1400); await cap('Deutscher Kinostart ist weg, nur auf Wunsch in ⚙'); cut(); await w(2600); });
  },
};
