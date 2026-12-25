// Szenen zu 4.71: Staffel-Erinnerung fragt von selbst, Reihen mit Sternchen, Einstieg mit Schlüssel-Erklärung
module.exports = {
  name: 'neu-in-4.71', rot: true,
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 });
    const heim = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'discover'; renderNav(); loadView(true); }); await w(600); };
    await step('erinnern', async (cut, ende) => {
      await ev(() => { hgGeht = async () => true; let r = 'default'; window.Notification = { get permission() { return r; }, requestPermission: async () => (r = 'granted') }; state.opts.notify.push = false; delete state.opts.notify.hg; localStorage.removeItem('su_hgfr'); delete watch['tv:125988']; openDetail('tv', 125988); });
      await da(() => detailKey === 'tv:125988' && document.querySelector('#detailBody [data-act="watch"]')); await w(2500); await cap('🔔 Serie gemerkt? Die App fragt einmal nach'); await w(300); cut(); await w(1200); await tap('#detailBody [data-act="watch"]'); await da(() => document.querySelector('#hgFr')); await w(2400); await tap('[data-hgf="1"]'); await w(2400); ende(); await heim(); });
    await step('reihen', async (cut, ende) => { await ev(() => { hideToast(); openZeit(); }); await da(() => document.querySelectorAll('#ztF button').length > 3); await w(900); await ev(() => [...document.querySelectorAll('#ztF button')].find(b => /Reihen/.test(b.textContent)).click()); await da(() => document.querySelectorAll('.zrz').length > 5); await w(900); await cap('▤ Reihen: Quellen hinter einem Sternchen'); await w(300); cut(); await w(1000); await tap('#zrL [data-zr]'); await w(1900); await tap('.zrq summary'); await w(2300); ende(); await heim(); });
    await step('schluessel', async (cut, ende) => { await p.goto(new URL('anleitung.html', p.url()).href); await w(1500); await p.evaluate(() => { const d = document.createElement('div'); d.textContent = '🔑 Anleitung: neuer Einstieg für Anfänger'; d.style.cssText = 'position:fixed;top:10px;left:50%;translate:-50% 0;background:#ffd34d;color:#14161c;font:700 15px system-ui;padding:8px 16px;border-radius:999px;z-index:9;white-space:nowrap'; document.body.append(d); document.body.style.paddingTop = '44px'; }); await w(300); cut(); await w(1100); await tap('#neu summary'); await w(2400); await tap('#nW'); await w(2200); for (let i = 0; i < 3; i++) { await tap('#nW'); await w(500); } for (const n of [1, 2, 3]) { await tap(`[data-ue="${n}"]`); await w(900); } await w(1400); ende(); });
  },
};
