// v4.79: Kompass, Startmenü, Beschriftung, Reiter verschieben (echte Titel)
module.exports = {
  name: 'v4.79',
  scenes: async h => {
    const { step, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { gtEnde(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: 'auto 0 14px 0', pointerEvents: 'none' }); }); };   // unten: oben liegt das Neue
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); $('#tabs').scrollLeft = 0; }); await p.waitForSelector('#grid .card'); await w(1500); };
    await step('start', async (cut, ende) => { await heim(); await ev(() => einAuf(true)); await w(500); await cap('👋 Neues Startmenü: erst das Aussehen'); cut(); await w(1300); await tap('[data-md="lab"]'); await w(1000); await tap('[data-md="easy"]'); await w(900); await tap('[data-ein="weiter"]'); await cap('Dann deine Farbe, sofort zu sehen'); await w(700); for (const f of ['pink', 'green']) { await tap(`[data-einfa="${f}"]`); await w(1000); } await tap('[data-ein="weiter"]'); await w(1500); ende(); });
    await step('mitmachen', async (cut, ende) => {
      await cap('🧭 Mitmachen: Du tippst selbst'); cut(); await w(500); await ev(() => gtLos('rund')); await w(1500); await tap('[data-gtw]'); await w(900); await tap('#grid .card .poster'); await da(() => GT.i === 2); await w(1500); await tap('#detailBody [data-act="watch"]'); await da(() => GT.i === 3); await w(1300); await tap('#detail .dback'); await da(() => GT.i === 4); await w(1300);
      await tap('#tabs [data-view="watch"]'); await da(() => GT.i === 5); await w(1200); ende(); await ev(() => gtEnde());
    });
    await step('kompass', async (cut, ende) => { await heim(); await cap('Der Kompass kennt alle Anleitungen und Wege'); cut(); await w(600); await tap('#btnKomp'); await w(1500); await ev(() => $('#kompDlg .dlg').scrollTo({ top: 9999, behavior: 'smooth' })); await w(1500); await tap('[data-kw="comp"]'); await w(1500); await tap('#btnRandom'); await w(1900); ende(); await zu(); });
    await step('stufen', async (cut, ende) => { await ev(() => { setMode('normal'); }); await heim(); await cap('🏷 Neue Stufe „Beschriftet“'); cut(); await w(1300); await ev(() => { setMode('lab'); hideToast(); }); await w(2600); ende(); });
    await step('reiter', async (cut, ende) => {
      await ev(() => { setMode('normal'); }); await heim(); await cap('↔ Reiter halten und verschieben'); cut(); await w(600);
      const q = await h.ctx.newCDPSession(p), T = (type, x, y) => q.send('Input.dispatchTouchEvent', { type, touchPoints: x == null ? [] : [{ x, y }] }), m = s => ev(s => { const r = $(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
      const [a, y] = await m('#tabs [data-view="seen"]'), [b] = await m('#tabs [data-view="discover"]'); await T('touchStart', a, y); await w(1100); for (let i = 1; i <= 40; i++) { await T('touchMove', a + (b - a) * i / 40, y); await w(28); } await w(400); await T('touchEnd'); await w(1700); ende(); await ev(() => { state.opts.tabO = undefined; saveOpts(); renderNav(); });
    });
    await step('stern', async (cut, ende) => { await heim(); await ev(() => { delete GTS.aus; GTS.b = {}; for (const k in watch) delete watch[k]; for (const k in seen) delete seen[k]; openDetail('movie', 27205); }); await p.waitForSelector('#detailBody [data-act="watch"]'); await cap('💬 Kleine Hinweise, nur am Anfang'); cut(); await da(() => toastDa()); await w(2600); ende(); await ev(() => { GTS.aus = 1; gtSpeich(); }); await zu(); });
    await step('land', async (cut, ende) => { await heim(); await cap('🌍 Nach Land filtern, jetzt ganz oben'); cut(); await tap('#optNum'); await w(1200); await p.selectOption('#numMenu [data-nml]', 'GB'); await w(2600); ende(); });
  },
};
