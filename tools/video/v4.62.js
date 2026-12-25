// Szenen zu 4.62: ✕ neben der Suche, mehrere auswählen, Statuszeile, Fragen, Aussehen
module.exports = {
  name: 'neu-in-4.62',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const heim = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'discover'; renderNav(); loadView(true); }); await w(900); };
    await step('suche', async cut => {
      await ev(async () => { for (const id of [603, 604, 238, 129, 27205, 120]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() }; saveWatch(); state.view = 'watch'; renderNav(); loadView(true); });
      await da(() => document.querySelectorAll('#grid > .card').length > 5); await w(1200); await cap('Merkliste: ✕ neben der Suche'); cut(); await w(800);
      await p.click('#lsQ'); await p.locator('#lsQ').pressSequentially('matrix', { delay: 110 }); await w(1300); await tap('#lsX'); await w(1100);
      await cap('Titel lange drücken → ☑ Mehrere auswählen'); await h.hold('#grid > .card .poster', 800); await w(900); await tap('#tileMenu [data-tm="mehr"]'); await w(700);
      for (const i of [1, 2]) { await p.locator('#grid > .card').nth(i).locator('.title').click(); await w(500); } await w(1300); await tap('#selBar [data-ms="x"]'); await w(500); await heim();
    });
    await step('zeile', async cut => { await w(600); await cap('Kürzere Zeile, Antippen nennt die Dienste'); cut(); await w(1200); await tap('#status'); await w(2200); await heim(); });
    await step('fragen', async cut => {
      await ev(() => einAuf()); await w(600); await cap('👋 Fragen: Emojis oder Wörter?'); cut(); await tap('[data-einw="find"]'); await w(300); await tap('[data-ein="weiter"]'); await w(600); await tap('[data-md="normal"]'); await w(1500);
      await tap('[data-einz="emo"]'); await w(700); await tap('[data-eins="play"]'); await w(1200); await cap('Am Ende: Übersicht und ↶ Zurücknehmen'); await w(1800); await tap('[data-ein="un"]'); await w(1200); await heim();
    });
    await step('aussehen', async cut => {
      await ev(() => openSettings()); await w(800); await cap('⚙ → 🎨 Aussehen ist aufgeteilt'); cut(); await tap('#grpLook > summary'); await w(1600); await tap('#secLook > summary'); await w(1800); await heim();
    });
  },
};
