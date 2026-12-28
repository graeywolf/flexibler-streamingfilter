// Szenen zu 4.47: Einrichtung ohne Schlüssel (der Schlüssel wird nur für die Aufnahme weggenommen), Weltkugel
module.exports = {
  name: 'neu-in-4.47',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h;
    await step('ohne', async cut => {
      await ev(() => { localStorage.removeItem('su_key'); localStorage.removeItem('su_setupdone'); }); await p.reload(); await w(1500); await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(500); await cap('Kein Schlüssel: ⚙ rot, Hinweis auf jeder Seite'); await w(300); cut(); await w(2800);
      await p.locator('.nokeyc').click(); await cap('Antippen führt direkt zum Feld'); await w(2600);
      await cap('Anleitung mit Links'); await ev(() => $('.keysteps').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(2800); await ev(() => $('.keytwo').scrollIntoView({ behavior: 'smooth', block: 'center' })); await cap('Beide Schlüssel-Arten gehen'); await w(2600);
      await ev(() => $('#secKey').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(800); await p.fill('#keyInput', 'eyJ.proxy-injected'); await cap('Prüfen & übernehmen'); await w(700); await p.click('#keySave'); await p.waitForFunction(() => !!getKey()); await cap('Alles Rote ist weg'); await w(1600);
      await ev(() => { localStorage.su_setupdone = '1'; $('#settings').close(); }); await w(2600);
    });
    await step('kugel', async cut => { await ev(() => { openDetail('movie', 27205); }); await p.waitForSelector('[data-act="recs"]'); await w(800); await p.click('[data-act="recs"]'); await p.waitForSelector('#recBox [data-welt]'); await w(500); await ev(() => $('#recBox [data-welt]').scrollIntoView({ block: 'center' })); await cap('Blaue Weltkugel rollt'); cut(); await w(700); for (let i = 0; i < 2; i++) { await p.click('#recBox [data-welt]'); await w(1800); } });
  },
};
