// v4.86: Drehort-Globus, Milchglas im Folgenführer, neue Mathe-Formeln. Echte Titel, Orte und Plakate, nur die Seh-Tage sind ausgedacht.
// WIKI (Ordner mit hob.jpg, hobk.jpg, urheber.json, ort.json, film.json): einmal geholte echte Antworten, weil Wikimedia Rechenzentren bremst
const fs = require('fs'), W = process.env.WIKI;
module.exports = {
  name: 'v4.86',
  scenes: async h => {
    const { step, ev, w, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    if (W) { const datei = n => r => r.fulfill({ status: 200, contentType: n.endsWith('jpg') ? 'image/jpeg' : 'application/json', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(W + '/' + n) }); await p.route(/commons\.wikimedia\.org\/wiki\/Special/, r => datei(/width=330/.test(r.request().url()) ? 'hobk.jpg' : 'hob.jpg')(r)); await p.route(/w\/api\.php/, r => datei(/imageinfo/.test(r.request().url()) ? 'urheber.json' : /exintro/.test(r.request().url()) ? 'ort.json' : 'film.json')(r)); }
    const setz = (t, s) => h.cap(t).then(() => ev(s => { Object.assign(document.querySelector('#vcap').style, { inset: s, pointerEvents: 'none' }); }, s)), unten = t => setz(t, 'auto 0 26px 0'), mitte = t => setz(t, '150px 0 auto 0');
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); }); await p.waitForSelector('#grid .card'); await w(700); };
    const daten = () => ev(async () => {
      let n = 0; for (const id of [597, 120, 155, 329, 27205, 346698, 98, 105, 129, 194, 603, 680, 16869, 581]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 0, seenAt: Date.now() - (n++) * 9 * 864e5 }; }
      for (const id of [671, 672, 857, 438631]) { const d = await titleDetails('movie', id); watch['movie:' + id] = { ...record(norm(d, 'movie')), added: Date.now() - (n++) * 864e5, lastMine: [] }; } saveSeen(); saveWatch(); });
    const globus = async () => { await ev(() => { gbAuf(); }); await da(() => $$('.gbl button').length > 1); await w(900); }, ruhe = () => da(() => !GLOBUS._.S.flug);
    await step('globus', async (cut, ende) => {
      await daten(); await globus(); await mitte('🌍 Neu: der Drehort-Globus'); cut(); await w(2600); await mitte('Golden: gesehen · Blau: gemerkt'); await ev(() => GLOBUS._.flieg(47, 8, 3.2)); await w(2800); ende(); await heim();
    });
    await step('ort', async (cut, ende) => {
      await globus(); await mitte('📍 Ort antippen: Was ist das?'); await ev(() => GLOBUS._.flieg(-38, 175, 5)); await ruhe(); await w(300); cut(); await ev(() => { const g = GLOBUS._, D = g.D, i = D.o.findIndex(o => o[0] === 'Hobbiton Drehort'); g.ortZeig({ o: [i], n: 1, s: 1, w: 0, v: D.v[i], art: 0 }); g.flieg(D.o[i][1], D.o[i][2], 10); }); await w(3200);
      if (W) { await p.click('.gbmeh'); await w(1800); await unten('Mit Foto, Wikipedia und Sätzen zum Dreh'); await w(1500); await ev(() => { $('.gbD summary').click(); }); await w(900); await ev(() => $('.gbD').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(3000); } ende(); await heim();
    });
    await step('ebene', async (cut, ende) => {
      await globus(); await ev(() => GLOBUS._.zeig({ k: 'movie:27205' })); await mitte('🗺️ Hier wurde „Inception“ gedreht'); cut(); await w(3800); await mitte('… und hier spielt er'); await p.click('[data-gbm="spiel"]'); await w(3600); ende(); await heim();
    });
    await step('genre', async (cut, ende) => {
      await globus(); await mitte('🎨 Orte nach Genre färben'); await w(300); cut(); await p.click('#gbFa'); await w(2200); await mitte('Genre antippen: hinfliegen und blättern'); await ev(() => $('[data-gbg="10752"]').click()); await w(2600); await ev(() => $('.gbr').scrollTo({ left: 420, behavior: 'smooth' })); await w(1900); await mitte('Und wieder die ganze Kugel'); await p.click('#gbAll'); await w(1800); ende(); await heim();
    });
    await step('reise', async (cut, ende) => {
      await globus(); await ev(() => { GLOBUS._.S.dreh = 0; }); await p.click('#gbR'); await p.click('.gbrk [data-gbr="x"]'); await mitte('✈️ Filmreise: deine Titel der Reihe nach'); cut(); await w(6500); await ev(() => { const g = GLOBUS._; g.reiseHin(g.S.reise.l.length - 1, true); g.reiseEnde(); }); await mitte('So weit bist du gekommen'); await w(3200); ende(); await heim();
    });
    await step('raum', async (cut, ende) => {
      await ev(() => openRoom('r')); await da(() => $('.rglob canvas')?.width > 60); await w(1800); await ev(() => rmNah(true, 'nah', true)); await ev(() => { const r = $('.rglob'); r.closest('.room').parentElement.scrollLeft = 0; }); await w(900); await unten('🌐 Er steht auch in deinem Raum'); cut(); await w(3000); ende(); await heim();
    });
    await step('mehr', async (cut, ende) => {
      await ev(() => openDetail('movie', 597)); await da(() => detailCache.get('movie:597') && $('#dMx')); await w(1000); await ev(() => { dTabAuf('m'); $('#dMx').open = true; }); await da(() => $('.ortk canvas')?.width > 100); await ev(() => $('.ortk').scrollIntoView({ block: 'center' })); await w(900); await unten('📍 Und in jedem Titel unter „Mehr zum Titel“'); cut(); await w(3200); ende(); await heim();
    });
    await step('folgen', async (cut, ende) => {
      await ev(async () => { const d = await titleDetails('tv', 224372); progress['tv:224372'] = { ...record(norm(d, 'tv')), ...statsInfo('tv', d), eps: { 1: [1, 2, 3] }, started: 1, updated: Date.now() }; saveProgress(); openDetail('tv', 224372); }); await da(() => detailCache.get('tv:224372') && $('#detail [data-act="fguide"]')); await w(900); await ev(() => $('#detail [data-act="fguide"]').click()); await da(() => $$('#fgB .fge.zu').length > 1 && $('#fgB .fge.zu img')?.complete); await w(1200);
      await unten('🙈 Folgenführer: Ungesehenes hinter Milchglas'); cut(); await w(2600); await p.locator('#fgB .fge.zu .fgau').first().click(); await unten('Ein Tipp, und es wird klar'); await w(2800); ende(); await heim();
    });
    await step('mathe', async (cut, ende) => {
      await ev(() => mbAuf()); await da(() => $('.mbform canvas')); const fertig = () => da(() => MATHE.stand().e === 1 && !MATHE.stand().gleit); await ev(() => MATHE.oeffne('penrose')); await fertig(); await mitte('📐 Mathebuch: vier neue Formeln'); cut(); await w(2200); for (const id of ['newton', 'lissa', 'sierp']) { await ev(i => MATHE.oeffne(i), id); await w(2400); } ende(); await heim();
    });
  },
};
