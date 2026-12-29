// v4.80: Anleitungen zum Üben, Kompass mit „Was hast du vor?“, Schlüssel-Hilfe, Filter einzeln zurücksetzen (echte Titel)
module.exports = {
  name: 'v4.80',
  scenes: async h => {
    const { step, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { gtEnde(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); if ($('#numMenu')) $('#numMenu').hidden = true; hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: 'auto 0 14px 0', pointerEvents: 'none' }); }); };   // unten: oben liegt das Neue
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); $('#tabs').scrollLeft = 0; }); await p.waitForSelector('#grid .card'); await w(1500); };
    const ab = (id, i) => ev(([id, i]) => { gtLos(id); GT.i = i - 1; gtWeiter(); }, [id, i]);
    await step('kompass', async (cut, ende) => {
      await heim(); await ev(() => { Object.keys(GT_TH).forEach(k => { GTS.d[k] = 1; }); delete GTS.d.ul; GTS.alleK = Object.keys(GTS.d); kompMal(); }); await cap('🧭 Neue Anleitung? Der Kompass leuchtet'); cut(); await w(1500); await tap('#btnKomp'); await w(1900);
      await cap('Darunter: „Was hast du vor?“'); await ev(() => document.querySelector('[data-km="2"]').scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(2300); ende(); await ev(() => { GTS.d = {}; GTS.alleK = undefined; gtSpeich(); });
    });
    await step('kategorien', async (cut, ende) => { await heim(); await ab('rund', 7); await w(900); await cap('Kategorien selbst ausprobieren'); cut(); await w(1300); await tap('#cats button[data-cat]:not([data-cat^="__"])'); await w(1700); await tap('#cats button.inc'); await w(1700); await tap('#cats button.exc'); await w(900); ende(); await zu(); });
    await step('folgen', async (cut, ende) => {
      await heim(); await ev(() => { state.type = 'tv'; renderNav(); }); await ab('serie', 1); await w(1800); await tap('#grid .card .poster'); await da(() => GT.i === 2); await w(900); await tap('#dT-r'); await da(() => GT.i === 3); await cap('Folgen abhaken üben'); await w(900); cut(); await tap('#dProg summary'); await da(() => GT.i === 4); await w(1300);
      await tap('#dProgBody .ep:not(:disabled)'); await da(() => GT.i === 5); await w(2300); await tap('[data-gtw]'); await w(1300); await tap('#dProgBody .ep.w'); await w(1500); ende(); await zu();
    });
    await step('weg', async (cut, ende) => {
      await heim(); await ab('navi', 0); await w(1200); await tap('#grid .card .poster'); await da(() => GT.i === 1); await w(900); await tap('#detailBody [data-act="credits"]'); await da(() => GT.i === 2); await w(1300); await tap('#credBody [data-pid]'); await da(() => GT.i === 3 && !/Lade …/.test($('#credBody').textContent)); await w(900); await cap('🧵 Pfeil gedrückt halten zeigt deinen Weg'); cut(); await w(1300);
      const q = await h.ctx.newCDPSession(p), r = await ev(() => { const b = document.querySelector('#credDlg .dback').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }), T = (type, l) => q.send('Input.dispatchTouchEvent', { type, touchPoints: l }); await T('touchStart', [{ x: r[0], y: r[1] }]); await w(1000); await T('touchEnd', []); await da(() => GT.i === 4); await w(1900); await tap('#spur [data-sj="-1"]'); await w(1700); ende(); await zu();
    });
    await step('filter', async (cut, ende) => { await heim(); await ev(() => { state.opts.land = 'GB'; state.opts.yearVal = 2010; saveOpts(); renderNav(); loadView(true); }); await cap('★ Filter einzeln oder alle zurücksetzen'); await tap('#optNum'); await w(900); cut(); await w(900); await tap('[data-nmx="year"]'); await w(1500); await tap('[data-nmr]'); await w(1700); ende(); await zu(); });
    await step('merkliste', async (cut, ende) => { await heim(); await ev(() => { state.opts.watchFilter = 'all'; state.view = 'watch'; renderNav(); loadView(true); }); await w(1400); await cap('📅 Kalender und Nutzerlisten ganz vorn'); cut(); await w(1700); await tap('[data-lf="ul"]'); await w(2100); ende(); await ev(() => { state.opts.watchFilter = 'all'; saveOpts(); }); await heim(); });
    await step('schluessel', async (cut, ende) => { await h.ctx.grantPermissions(['clipboard-read', 'clipboard-write']); await heim(); await ev(() => { openSettings('#secKey'); keyEdit.hidden = false; }); await w(900); await ev(() => document.querySelector('.keywhy').scrollIntoView({ block: 'start' })); await cap('🔑 Hilfe zum Schlüssel, direkt sichtbar'); cut(); await w(1700); await ev(() => document.querySelector('.keyf').scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(1500); await tap('.keyf [data-kop]'); await w(1700); ende(); });
    await step('sichern', async (cut, ende) => { await zu(); await ev(() => openSettings('#secBackup')); await w(1100); await cap('💾 Sichern und Laden, klar getrennt'); cut(); await w(3000); ende(); await zu(); });
  },
};
