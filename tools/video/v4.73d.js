// Szenen zu 4.73, vierter Teil: Schatzkarte, Zeichen statt Emojis, Staffel-Fäden, Haufen und Regal, Stapel, Uhr, Gäste im Nebel, „Mehr“
module.exports = {
  name: 'neu-in-4.73-teil-4',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 45000 }), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
    // Echte Titel, die Listen und Haufen sind Beispiele
    await ev(async () => {
      const hol = ids => Promise.all(ids.map(id => titleDetails('movie', id).then(d => norm(d, 'movie'))));
      const G = [['Wärme am Kamin', [120, 767, 10191, 508947, 129, 116149]], ['Nostalgie', [105, 862, 329, 601, 771, 85, 9340]], ['Fernweh', [122906, 8587, 5915, 116745, 194]], ['Sommer am See', [398818, 11631, 4951, 13]], ['Gänsehaut', [694, 1091, 348]], ['Großes Kino', [238, 240, 278, 424]], ['Zum Lachen', [115, 813, 137]]];
      feels = []; let i = 0;
      for (const [name, ids] of G) { const l = await hol(ids); feels.push({ id: 'v' + ++i, name, auto: '', items: l.map(x => ({ type: 'movie', id: x.id, title: x.title, poster: x.poster })), no: [], tr: {}, lab: {} }); l.forEach((x, j) => { seen['movie:' + x.id] = { ...record(x), rating: 3 + (j + i) % 3, seenAt: Date.now() - (j * 23 + i * 9) * 864e5 }; }); }
      for (const x of await hol([157336, 27205, 680, 155, 496243, 603])) seen['movie:' + x.id] = { ...record(x), rating: 3 + x.id % 3, seenAt: Date.now() - (x.id % 340) * 864e5 };
      feelSave(); saveSeen(); for (const id of [120, 129, 116149, 862, 105]) { const s = seen['movie:' + id]; erinAdd({ type: 'movie', id, title: s.title, poster: s.poster }); }
    });
    await step('karte', async (cut, ende) => { await ev(() => titleDetails('movie', 85)); await ev(() => { const O = GFX.GENRE, k = O.find(x => x.name === 'Die Schatzkarte'); window.gfxAlt = O.slice(); O.length = 0; O.push(k); }); await cap('🗺 Schatzkarte: um den Wald, durch die Höhle zum X'); cut(); await ev(() => openDetail('movie', 85)); await w(5200); ende(); await ev(() => { const O = GFX.GENRE; O.length = 0; O.push(...gfxAlt); }); });
    await step('mehr', async (cut, ende) => { await zu(); await ev(() => openDetail('movie', 120)); await da(() => document.querySelector('#dTabs button')); await w(5000); await cap('ⓘ Reiter „Mehr“: Kinokasse und wer dahintersteckt'); cut(); await ev(() => $('#dTabs').scrollIntoView({ behavior: 'smooth' })); await w(900); await ev(() => [...document.querySelectorAll('#dTabs button')].find(b => b.textContent.trim() === 'Mehr').click()); await w(3600); ende(); });
    await zu();
    await step('zeichen', async (cut, ende) => { const b = await p.locator('#grid .card').nth(4).boundingBox(); await cap('✏ Gezeichnete Zeichen statt Emojis in Menüs und Fenstern'); cut(); await w(500); await p.mouse.move(b.x + 40, b.y + 60); await p.mouse.down(); await w(800); await p.mouse.up(); await w(2400); ende(); await ev(() => $('#tileMenu')?.remove()); });
    await step('faeden', async (cut, ende) => { await ev(() => openStafFaden(4614)); await da(() => document.querySelectorAll('#fsW .fsr').length > 4); await w(1500); await cap('🧵 Staffel-Fäden: wer kommt, wer geht'); cut(); await w(1600); for (let i = 0; i < 4; i++) { await ev(() => $('#fsSc').scrollBy({ top: 330, behavior: 'smooth' })); await w(1000); } await ev(() => { const m = innerHeight / 2; [...document.querySelectorAll('.fsr')].find(e => e.getBoundingClientRect().top > m).click(); }); await w(1900); ende(); });
    await zu();
    await step('haufen', async (cut, ende) => { await ev(() => { state.opts.feelArt = 'kette'; openFeel(); }); await da(() => document.querySelectorAll('.ghk').length > 12); await w(1800); await cap('🫙 Gefühls-Haufen im Wald oder im Regal'); cut(); await w(2800); await tap('[data-fe="art"]'); await w(2800); ende(); });
    await zu();
    await step('wand', async (cut, ende) => { await ev(() => GO_FN.wand()); await da(() => document.querySelectorAll('.ghe').length >= 5); await w(1500); await cap('📌 Erinnerungswand: Abgenommenes kommt auf den Stapel'); cut(); await w(900);
      const b = await p.locator('[data-ek="movie:862"]').boundingBox(), v = await p.viewportSize(), x = b.x + b.width / 2, y = b.y + b.height / 2, zx = 46, zy = v.height - 60; await p.mouse.move(x, y); await p.mouse.down(); await w(400); for (let i = 1; i <= 34; i++) { await p.mouse.move(x + (zx - x) * i / 34, y + (zy - y) * i / 34); await w(28); } await p.mouse.up(); await w(1300); if (await p.locator('#ghStap').isVisible()) { await tap('#ghStap'); await w(1800); } ende(); });
    await zu();
    await step('uhr', async (cut, ende) => { await ev(() => $('#rndDlg').open || GO_FN.rnd()); await da(() => document.querySelector('#rndResult img')); await w(900); await cap('🕙 Uhr drehen, darunter die Laufzeit'); cut(); await w(800);
      const b = await p.locator('#rndUhr svg').boundingBox(), M = m => { const a = m / 30 * Math.PI; return [b.x + b.width / 2 + Math.sin(a) * b.width * .35, b.y + b.height / 2 - Math.cos(a) * b.height * .35]; }; await p.mouse.move(...M(20)); await p.mouse.down(); for (let m = 20; m <= 100; m += 1.5) { await p.mouse.move(...M(m)); await w(30); } await p.mouse.up(); await w(2600); ende(); });
    await zu();
    await step('nebel', async (cut, ende) => { await ev(() => openFog()); await da(() => document.querySelector('.fgc')); await w(1500); await cap('🐉 Nebelkarte: manchmal kommt ein Gast vorbei'); cut(); await w(900); await ev(() => fogFlug('28|2010')); await w(3400); ende(); });
    await zu();
  },
};
