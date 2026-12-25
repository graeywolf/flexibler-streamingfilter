// Szenen zu 4.59: Kopfzeile bei Kino und Studios, ⓘ aufgeräumt
module.exports = {
  name: 'neu-in-4.59',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 30000 }).catch(() => {});
    await step('kopf', async cut => {
      await da(() => document.querySelectorAll('#grid > .card').length > 3);
      await tap('#tabMore'); await da(() => state.more === 'trend' && !state.loading && document.querySelectorAll('#grid > .card').length > 3); await cap('Trends, Kino, Studios'); await w(500); cut(); await w(1300);
      await tap('#tabMore'); await da(() => state.more === 'kino' && !state.loading && document.querySelectorAll('#grid > .card').length > 3); await cap('🎬 Kino: keine leere Zeile mehr'); await w(1900);
      await tap('#tabMore'); await da(() => state.more === 'studio' && !state.loading); await cap('🏢 Studios: ebenso'); await w(1900);
      await ev(() => { state.view = 'discover'; loadView(true); }); await w(600);
    });
    await step('hilfe', async cut => {
      await ev(() => openHelp()); await w(700); await cap('ⓘ aufgeräumt: 7 statt 11 Bereiche'); cut(); await w(1900);
      await tap('#helpBody > .helpsec:first-of-type > summary'); await w(700); await cap('Alles auf einen Blick, nach Themen'); await w(1600);
      await tap('#goQ'); await p.locator('#goQ').pressSequentially('staffel', { delay: 90 }); await cap('Funktion suchen und hinbringen lassen'); await w(2600);
      await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900);
    });
  },
};
