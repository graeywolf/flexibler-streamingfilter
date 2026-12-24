// Szenen zu 4.44: Karten selbst erzeugen
module.exports = {
  name: 'neu-in-4.44',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h, tap = s => p.locator(s).first().click({ force: true });
    const bau = async (id, q, k) => { await ev(id => { state.opts.cardMk = true; openPerson(id); }, id); await p.waitForSelector('#personGrid'); await w(900); return async () => { await tap('[data-cact="mkcard"]'); await w(1300); await p.fill('#mkQ', q); await w(900); await tap(`[data-mkk="${k}"]`); await p.waitForFunction(() => !MK.wait, null, { timeout: 30000 }); await w(900); }; };
    await step('schalter', async cut => { await ev(() => openSettings('#secDev')); await w(700); await cap('Einschalten: ⚙ → 🛠 Entwickler'); cut(); await w(900); await ev(() => $('#optCardMk').click()); await w(1500); });
    await step('erzeugen', async cut => { const los = await bau(6384, 'matrix', 'movie:603'); await cap('Person öffnen → Karte erzeugen'); cut(); await w(900); await los(); await cap('Bild, Grad und Holo wählen'); for (let i = 0; i < 3; i++) { await tap('[data-mkp="1"]'); await w(800); } for (const i of [0, 1, 2, 3]) { await tap(`[data-mkr="${i}"]`); await w(600); } await tap('[data-mkh]'); await w(1200); await cap('Und die Karte entsteht'); await tap('[data-mkok]'); await w(4200); });
    await step('stapel', async cut => { for (const [id, q, k, r, ho] of [[6384, 'matrix', 'movie:603', 3, 1], [17419, 'breaking', 'tv:1396', 2, 0], [1245, 'avengers', 'movie:24428', 1, 0]]) { await (await bau(id, q, k))(); await tap(`[data-mkr="${r}"]`); if (await ev(() => MK.c.holo) !== !!ho) await tap('[data-mkh]'); await tap('[data-mkok]'); await w(300); await ev(() => $$('dialog[open]').forEach(d => d.close())); } await ev(() => { hideToast(); cardOpt.sort = 'deck'; state.view = 'people'; state.pcards = true; state.pach = false; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(1500); await cap('Eigener Stapel „Erzeugte Karten“'); cut(); await w(1500); await tap('[data-dk="mk"]'); await w(1200);
      for (let i = 0; i < 2; i++) { const b = await p.locator('.dkc.p0').boundingBox(), x = b.x + b.width * .7, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - 190, y, { steps: 14 }); await p.mouse.up(); await w(1100); } await cap('Antippen, dann ✎ zum Ändern oder Löschen'); await p.locator('.dkc.p0').click(); await w(1800); await tap('#cMk'); await w(2000); });
  },
};
