// Szenen zu 4.73, dritter Teil: Gefühls-Haufen, Erinnerungswand, Statistik, Info-Fenster, Rad, Nebelkarte, Szenen-Strom, Kompass
module.exports = {
  name: 'neu-in-4.73-teil-3',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 }), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
    // Echte Titel, die Listen, Haufen und eigenen Sterne sind Beispiele
    await ev(async () => {
      const hol = ids => Promise.all(ids.map(id => titleDetails('movie', id).then(d => norm(d, 'movie'))));
      const G = [['Wärme am Kamin', [120, 767, 10191, 508947, 129, 116149]], ['Nostalgie', [105, 862, 329, 601, 771, 85, 9340]], ['Fernweh', [122906, 8587, 5915, 116745, 194]], ['Sommer am See', [398818, 11631, 4951, 13]]];
      feels = []; let i = 0;
      for (const [name, ids] of G) { const l = await hol(ids); feels.push({ id: 'v' + ++i, name, auto: '', items: l.map(x => ({ type: 'movie', id: x.id, title: x.title, poster: x.poster })), no: [], tr: {}, lab: {} }); l.forEach((x, j) => { seen['movie:' + x.id] = { ...record(x), rating: 3 + (j + i) % 3, seenAt: Date.now() - (j * 23 + i * 9) * 864e5 }; }); }
      for (const x of await hol([157336, 27205, 680, 155, 496243, 603, 278, 238, 424, 550, 497, 807, 98, 1891, 11, 597, 640, 19995, 299536, 475557])) seen['movie:' + x.id] = { ...record(x), rating: 3 + x.id % 3, seenAt: Date.now() - (x.id % 340) * 864e5 };
      for (const x of await hol([346698, 872585, 329865, 414906, 19404, 389, 122, 389015, 769])) watch['movie:' + x.id] = { ...record(x), added: Date.now() };
      feelSave(); saveSeen(); saveWatch();
      for (const id of [120, 129, 116149, 27205, 157336, 862, 105]) { const s = seen['movie:' + id]; erinAdd({ type: 'movie', id, title: s.title, poster: s.poster }); }
      erin['movie:129'].n = 'Mein erster Ghibli'; store.set('su_erin', erin);
    });
    await step('haufen', async (cut, ende) => { await ev(() => openFeel()); await da(() => document.querySelectorAll('.ghk').length > 12); await w(1800); await cap('🫙 Gefühls-Haufen: Gläser an der Lichterkette'); cut(); await w(3000); await tap('[data-fe="open"][data-id="v1"]'); await w(3000); ende(); });
    await zu();
    await step('wand', async (cut, ende) => {
      await ev(() => GO_FN.wand()); await da(() => document.querySelectorAll('.ghe').length >= 7); await w(1800); await cap('📌 Neu: deine Erinnerungswand'); cut(); await w(1400);
      const b = await p.locator('[data-ek="movie:862"]').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await w(400); for (let i = 1; i <= 24; i++) { await p.mouse.move(x - 3 * i, y + 3 * i); await w(28); } await p.mouse.up(); await w(900);
      await tap('[data-ek="movie:129"]'); await w(2400); ende(); });
    await zu();
    await step('statistik', async (cut, ende) => { await ev(() => { GO.stats(); renderNav(); loadView(true); }); await da(() => document.querySelector('#stats .sxh')); await w(2500); await cap('📊 Statistik: kürzer, in deiner Akzentfarbe'); cut(); await ev(() => { $('#toast').style.visibility = 'hidden'; }); await w(1200); for (const y of [420, 480, 520, 520]) { await ev(y => scrollBy({ top: y, behavior: 'smooth' }), y); await w(1500); } ende(); await ev(() => GO_FN.disc()); await w(500); });
    await step('info', async (cut, ende) => { await ev(() => $('#btnHelp').click()); await da(() => document.querySelector('.hsl')); await w(700); await cap("ⓘ So funktioniert's: ruhige Liste"); cut(); await w(1700); await tap('.hsz > summary'); await w(2200); ende(); });
    await zu();
    await step('rad', async (cut, ende) => { await ev(() => { state.opts.wheel = { mine: false, n: 8 }; openWheel(); }); await da(() => document.querySelectorAll('#whSvg .wfeld').length === 8); await w(1500); await cap('🎡 Filmabend-Rad: ruhiger, der Gewinner leuchtet'); cut(); await w(700); await tap('#whSpin'); await da(() => wheel.res); await w(1900); ende(); });
    await zu();
    await step('nebel', async (cut, ende) => { await ev(() => openFog()); await da(() => document.querySelector('.fgc')); await w(1500); await cap('🌫 Nebelkarte: eine Bahn je Genre'); cut(); await w(2000); await tap('[data-fg="35|2000"]'); await w(2200); ende(); });
    await zu();
    await step('strom', async (cut, ende) => { await ev(() => { state.opts.strmFly = false; state.opts.strmAll = true; openStrm(); }); await da(() => document.querySelector('#strmBox img.in')); await w(1500); await cap('🎞 Szenen-Strom: halten = Titel, noch mal halten = öffnen'); cut(); await w(1200); const halt = async () => { await p.mouse.move(200, 330); await p.mouse.down(); await w(560); await p.mouse.up(); }; await halt(); await w(1700); await halt(); await w(2200); ende(); });
    await zu();
  },
};
