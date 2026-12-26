// Szenen zu 4.72: Computer im Raum geht kaputt, Befehlszeile, App in der App, Wurmloch
module.exports = {
  name: 'neu-in-4.72', rot: true,
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 }), sagt = t => da(t => { const s = document.querySelector('#petSay'); return s && !s.hidden && s.textContent.includes(t); }, t);
    const pc = () => p.click('[data-scr="pc"]', { position: { x: 45, y: 20 } }), taste = () => p.click('[data-tast]', { position: { x: 45, y: 12 } }), kn = t => p.click(`#shKn [data-sh="${t}"]`);
    const raum = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); GO.raum(); renderNav(); loadView(true); scrollTo(0, 0); });
    await ev(() => { Object.assign(state.opts, { roomZeit: 'abend', roomWetter: 'klar', pet: 'wolf', raumAlles: true }); saveOpts(); store.set('su_ach', { d: Object.fromEntries(ACH.slice(0, 24).map(a => [a[0], 1])), l: {}, n: [], p: 9 }); store.set('su_pc', { n: 6, soll: 8 }); });
    const heim = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'discover'; renderNav(); loadView(true); }), rein = async () => { await raum(); await da(() => document.querySelector('.room .pet')); await w(1200); };
    await step('stoerung', async (cut, ende) => { await rein(); await cap('🖥 Oft auf den Bildschirm tippen … ups'); await w(300); cut(); await w(900); await pc(); await w(900); await pc(); await sagt('Mensch'); await w(2200); ende(); await heim(); });
    await step('zeile', async (cut, ende) => { await rein(); await cap('⌨ Die Tastatur hilft: Knöpfe oder selbst tippen'); await w(300); cut(); await w(700); await taste(); await w(1700); for (const t of ['ls', 'cat hilfe.txt', 'cd sofa', 'ls -a', 'mv .start.sofa ~']) { await kn(t); await w(1500); } await kn('reboot'); await sagt('geschafft'); await w(2600); ende(); await heim(); });
    await step('film', async (cut, ende) => { await rein(); await cap('🌀 Moment, das ist doch …'); await w(300); cut(); await ev(() => { pcSet({ wn: 3, wd: '' }); pcFilm(); }); await sagt('Zoom'); await w(1300); await pc(); await da(() => performance.now() - SCR.pc.t > 17500); await cap('🔍 Die App in der App in der App'); await da(() => WURM.an); await cap('🌀 Selten: das Wurmloch'); await da(() => WURM.zu); await w(3400); await cap('🛋 Raus und wieder rein: alles wieder da'); await w(700); await tap('#grid .roomseg [data-rt="a"]'); await w(1300); await tap('#grid .roomseg [data-rt="r"]'); await sagt('Nochmal'); await w(2200); ende(); await heim(); });
  },
};
