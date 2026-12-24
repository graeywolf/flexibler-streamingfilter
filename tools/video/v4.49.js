// Szenen zu 4.49: Einstellungen zurücknehmen, Verlauf, Standard
module.exports = {
  name: 'neu-in-4.49',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, page: p } = h;
    await step('undo', async cut => {
      await ev(() => { SU.l = []; openSettings(); }); await w(900); await cap('⚙ Ein Schalter stellt viel um …'); cut(); await w(1300); await p.click('[data-mode="easy"]'); await w(1900);
      await cap('… ↩ nimmt alles auf einmal zurück'); await p.click('[data-su="undo"]'); await w(2300);
    });
    await step('verlauf', async cut => {
      await ev(() => { SU.l = []; openSettings(); }); await w(900); await ev(() => { $('#accentPick [data-accent="pink"]').click(); }); await w(300); await ev(() => $('#optEndAt').click()); await w(300); await ev(() => $('[data-fxst="clean"]').click()); await w(500);
      await cap('Lange auf ↩ drücken: Verlauf'); cut(); await w(900); const b = await p.locator('[data-su="undo"]').boundingBox(); await p.mouse.move(b.x + 40, b.y + 18); await p.mouse.down(); await w(750); await p.mouse.up(); await w(2200);
      await cap('Einzeln zurücknehmen'); await p.locator('#setHits [data-suz]').last().click(); await w(2200); await p.click('[data-su="zu"]'); await w(700);
    });
    await step('standard', async cut => { await ev(() => openSettings()); await w(900); await cap('Ganz unten: alles auf Standard'); cut(); await w(500); await ev(() => $('#setDef').scrollIntoView({ block: 'end', behavior: 'smooth' })); await w(1100); await p.click('[data-su="def"]'); await w(2600); await p.click('#dangerOk'); await w(2200); await ev(() => $('#settings').close()); await w(700); });
  },
};
