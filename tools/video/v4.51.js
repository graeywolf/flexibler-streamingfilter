// Szenen zu 4.51: Mehr zum Titel
module.exports = {
  name: 'neu-in-4.51',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap } = h, auf = async (t, id, was) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await h.page.waitForFunction(was, null, { timeout: 40000 }).catch(() => {}); await w(500); }, hin = s => ev(s => document.querySelector(s)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), s);
    await step('bechdel', async cut => { await auf('movie', 438631, () => $('#dRatings .bech')); await cap('👭 Bechdel-Test neben den Bewertungen'); cut(); await w(1300); await tap('#dRatings .bech'); await w(3000); });
    await step('buch', async cut => { await auf('movie', 2486, () => $('#dVorl .btnrow')); await cap('📖 Vorlage mit allen Bänden'); cut(); await hin('#dVorl'); await w(1100); await tap('[data-act="vorl"]'); await h.page.waitForSelector('.vlb li', { timeout: 30000 }).catch(() => {}); await w(300); await hin('.vlb'); await w(2600); });
    await step('trailer', async cut => { await auf('tv', 66732, () => $('#dVorl')); await ev(() => { progress['tv:66732'] = { title: 'Stranger Things', eps: { 1: [1, 2, 3, 4, 5, 6, 7, 8] }, updated: Date.now() }; }); await cap('▶ Staffel 1 geschaut? Dann kommt der Trailer zu Staffel 2'); cut(); await tap('#detail [data-act="trailer"]'); await w(1200); await hin('#trMore'); await w(2600); });
    await step('meinung', async cut => { await auf('movie', 438631, () => $('#dRevD')); await cap('💬 Meinungen, zugeklappt wegen Spoilern'); cut(); await hin('#dRev'); await w(900); await tap('#dRevD summary'); await w(2200); });
    await step('mehr', async cut => { await auf('movie', 671, () => $('#dMx')); await cap('ℹ️ Kosten, Einnahmen und Titel woanders'); cut(); await hin('#dMx'); await w(800); await tap('#dMx summary'); await w(900); await hin('#dMx'); await w(2600); });
    await step('sozial', async cut => { await ev(() => { openPerson(1136406, true); }); await h.page.waitForSelector('.psoc', { timeout: 20000 }).catch(() => {}); await cap('🔗 Social Media bei Personen'); cut(); await w(700); await tap('.psoc summary'); await w(2000); });
  },
};
