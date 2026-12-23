// Szenen zu 4.39: Erfolge, Raum, Begleiter, Genre-Animationen, Personenbilder, roter Faden
module.exports = {
  name: 'neu-in-4.39',
  seed: require('./v4.37.js').seed,
  scenes: async h => {
    const { step, cap, ev, w, shut, page: p } = h, tap = s => p.locator(s).first().click({ force: true });   // force: die Figur atmet und steht nie still
    const titel = async (n, id, text) => step(n, async cut => {
      await ev(async id => { state.opts.gfxT = 0; await titleDetails('movie', id); openDetail('movie', id); }, id); await p.waitForFunction(() => { return [...document.querySelectorAll('#hStrip img')].some(i => i.complete && i.naturalWidth); }, null, { timeout: 30000 }); await w(1800); await cap(text);
      await ev(() => { state.opts.gfxT = 100; gfxKey = ''; }); cut(); await w(300); await ev(() => gfxHero(detailKey, detailCache.get(detailKey).genres)); await w(3300); await shut(); await w(200);
    });
    await step('erfolge', async cut => {
      await ev(() => { store.set('su_use', { cards: [2, Date.now()], cal: [1, Date.now()], rnd: [3, Date.now()], stats: [2, Date.now()], kino: [1, Date.now()], comp: [1, Date.now()] }); localStorage.removeItem('su_ach'); achCheck(); });
      await tap('#tabPeople'); await p.waitForSelector('.achb'); await w(1300); await cap('Neu bei 👤 und 🃏: Erfolge'); cut(); await w(1200); await tap('.achb'); await w(2000); await cap('Antippen macht groß'); await tap('[data-ach="popcorn"]'); await w(1600); await tap('[data-achzu]'); await w(300);
      await cap('Offenes: „Hinbringen“ führt direkt hin'); await tap('[data-ach="kolben"]'); await w(1700); await tap('[data-achzu]'); await w(300);
    });
    await step('raum', async cut => { await ev(() => openRoom('a')); await w(500); cut(); await cap('Jeder Erfolg stellt sein Fundstück ins Regal'); await w(500); await tap('.roomseg [data-rt="r"]'); await w(2400); await cap('Der Begleiter mag es, angetippt zu werden'); await tap('[data-pet]'); await w(1700); await tap('[data-pet]'); await w(1700); });
    await step('begleiter', async cut => { await ev(() => { openRoom('r'); $('#roomBody').scrollTop = 170; }); await w(500); await cap('Sechs Begleiter, vier Lieblingsplätze'); cut(); await w(900); for (const s of ['[data-petset="katze"]', '[data-petat="pult"]', '[data-pet]', '[data-petset="axolotl"]', '[data-petat="sofa"]', '[data-petset="drache"]', '[data-petat="kissen"]']) { await tap(s); await w(1150); } await shut(); });
    await titel('horror', 694, 'Ab und zu: Genre-Animation im Titel-Fenster');
    await titel('fantasy', 120, 'Fantasy');
    await titel('scifi', 157336, 'Sci-Fi');
    await titel('krimi', 238, 'Krimi');
    await titel('romantik', 597, 'Romantik');
    await titel('western', 429, 'Western');
    await titel('zwei', 399055, 'Mehrere Genres laufen auch zusammen');
    await step('leiste', async cut => { await ev(() => { state.opts.gfxL = 100; state.view = 'discover'; state.gsel = { western: 1 }; renderNav(); loadView(true); }); await p.waitForSelector('#grid .card', { timeout: 40000 }); await w(1500); await cap('Auch auf der Linie unter der Filterleiste'); cut(); await w(300);
      for (const g of ['western', 'horror', 'fantasy', 'scifi', 'crime', 'romance']) { await ev(g => { state.gsel = { [g]: 1 }; gfxLine(); }, g); await w(2250); } await ev(() => { state.gsel = {}; renderNav(); }); });
    await step('einstellen', async cut => { await ev(() => { state.opts.gfxT = 5; state.opts.gfxL = 10; openSettings('#secLook'); }); await w(1200); await ev(() => $('[data-gfxp="t|5"]').scrollIntoView({ block: 'center' })); await w(500); await cap('Wie oft, stellst du in ⚙ → 🎨 ein'); cut(); await w(1000); await tap('[data-gfxp="t|25"]'); await w(900); await tap('[data-gfxpv="fantasy"]'); await w(2600); await shut(); });
    await step('personen', async cut => { await ev(() => { const o = tmdb; tmdb = async (a, b) => { const r = await o(a, b); const f = x => { if (Array.isArray(x)) x.forEach(f); else if (x && typeof x === 'object') { if ('profile_path' in x && x.id % 2) x.profile_path = null; Object.values(x).forEach(f); } }; f(r); return r; }; }); await ev(async () => openWho('tv:1396', await titleDetails('tv', 1396))); await p.waitForFunction(() => document.querySelectorAll('#whoBody .nofo').length > 3, null, { timeout: 40000 }); await w(1500); await cap('Kein Foto? Bild statt Buchstabe'); cut(); await w(3000); await shut(); });
    await step('faden', async cut => { await ev(() => { store.set('su_days', { n: 5, d: today() }); store.set('su_use', { watch: [1, Date.now()], seen: [1, Date.now()], room: [1, Date.now()] }); localStorage.removeItem('su_faden'); scrollTo(0, 0); }); await w(500); await cap('Roter Faden: ein Punkt zeigt auf Unbenutztes'); cut(); await ev(() => fadenLos()); await w(3600); });
  },
};
