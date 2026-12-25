// Szenen zu 4.65: Gastauftritte bei Wie viele Schritte, Kacheln unter 🎲, Filmfäden mischen, Handschrift
module.exports = {
  name: 'neu-in-4.65',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const view = async v => { await ev(v => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = v; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, v); await w(1200); };
    await step('wuerfel', async (cut, ende) => {
      await view('discover'); await cap('🎲 Neu unter dem Würfel: drei Kacheln unten'); cut(); await w(700); await tap('#btnRandom'); await w(2600); ende(); await view('discover');
    });
    await step('gast', async (cut, ende) => {
      await ev(() => { openHop(); hopSet('A', hopNode({ media_type: 'movie', id: 120467, title: 'Grand Budapest Hotel', year: '2014', poster_path: '/cnYv3px6xOUryhCvasKO40v3fPD.jpg' })); hopSet('B', hopNode({ media_type: 'tv', id: 60059, name: 'Better Call Saul', year: '2015', poster_path: '/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg' })); });
      await w(2500); await ev(() => document.querySelector('#hopGast').scrollIntoView({ block: 'center' })); await cap('🎭 Neu: Gastauftritte mitzählen'); await w(300); cut(); await w(1200);
      await tap('label:has(#hopGast)'); await w(900); await tap('#hopGo'); await da(() => /Gabriel Rush/.test(document.querySelector('#hopOut').innerText)); await w(900); await ev(() => document.querySelector('#hopOut').scrollIntoView({ block: 'start', behavior: 'smooth' })); await w(2600);
      await cap('Antippen zeigt, in welcher Folge'); await tap('.hopf'); await da(() => document.querySelectorAll('#pepB .pepl > div').length === 1); await w(2400); ende(); await view('discover');
    });
    await step('faeden', async (cut, ende) => {
      await ev(async () => { for (const id of [77, 27205, 155, 1124, 603, 604, 120, 121, 122, 278, 807, 872585, 157336, 68718, 680, 1422, 106646, 16869, 671, 672, 673]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 3 + id % 3, seenAt: Date.now() - (id % 90 + 1) * 864e5 }; } saveSeen(); openFaeden(); });
      await da(() => FD.list?.length > 1 && FD.rows.length); await w(2600); await ev(() => { toast = () => {}; hideToast(); }); await w(500); await cap('🧵 Filmfäden: Andere Leute mischen'); await w(300); cut(); await w(1300);
      await p.locator('#fdDlg button', { hasText: 'Andere Leute' }).first().click(); await w(2600); await cap('… oder gezielt eine Person austauschen'); await p.locator('#fdDlg button', { hasText: 'austauschen' }).first().click(); await w(1500); await tap('[data-fdp="1"]'); await w(2400); ende(); await view('discover');
    });
    await step('hand', async (cut, ende) => {
      await view('discover'); await tap('#btnRandom'); await w(1200); await cap('🖋 Handschrift: schreibt, sobald die Karte da ist'); await w(300); cut(); await tap('[data-dec="hand"]'); await w(5200); ende(); await view('discover');
    });
  },
};
