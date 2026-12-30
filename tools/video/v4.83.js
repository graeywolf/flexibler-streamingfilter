// v4.83: Farbtropfen, gesammelte Farben, Bilder groß, Radio. Titel und Radiomeldungen sind echte Daten
module.exports = {
  name: 'v4.83',
  scenes: async h => {
    const { step, ev, w, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: '14px 0 auto 0', pointerEvents: 'none' }); }); };
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); $('#tabs').scrollLeft = 0; }); await p.waitForSelector('#grid .card'); await w(700); };
    const raum = async z => { await ev(z => { ROOM.nah = false; state.opts.roomZeit = z; state.opts.roomWetter = 'klar'; state.opts.fx_roomgeh = false; GO.raum(); renderNav(); loadView(true); }, z); await p.waitForSelector('.room .hais'); await w(1200); await ev(() => $('.room').scrollIntoView({ block: 'center' })); await w(900); };
    const hier = s => da(s => $('.rmrahmen.ecke') && !$('.rmrahmen.dreht') && getComputedStyle($(`.rmecke[data-s="${s}"]`)).transform === 'none', s), klick = s => ev(s => $(s).click(), s);
    const malen = async () => { await zu(); await ev(() => GO_FN.malen()); await p.waitForSelector('.mlstart'); await w(600); };
    const nimm = async (x, y) => { const b = await p.locator('.ftb').boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await w(700); await p.mouse.move(x - 60, y + 50); await p.mouse.down(); await w(500); await p.mouse.move(x, y, { steps: 22 }); await w(900); await p.mouse.up(); await w(1300); };
    await step('bilder', async (cut, ende) => {
      await malen(); const l = await ev(() => $$('[data-mlv]').map(b => b.dataset.mlv).slice(0, 6));   // fertige Vorlagen aus der Malecke
      for (const v of l) { await malen(); await ev(v => $(`[data-mlv="${v}"]`).click(), v); await p.waitForSelector('.mlp [data-mlc]'); await ev(() => { const B = MALEN._.B; B.p = [...B.v.p]; [...B.v.z].forEach((x, i) => { const f = B.v.p.findIndex((_, k) => k === x); if (f >= 0) B.c[i] = f + 1; }); MALEN._.geaendert(); }); await w(900); }
      await zu(); await raum('tag'); await ev(() => GO_FN.atelier()); await hier('atelier'); await w(900); await cap('🖼 Atelier: Tipp auf ein Bild …'); cut(); await w(1500); await klick('.atr[data-atb]'); await cap('… und du siehst alle groß'); await w(3000); await klick('.rmnahk'); await w(1200); ende(); await heim();
    });
    await step('tropfen', async (cut, ende) => {
      await raum('tag'); await ev(() => GO_FN.atelier()); await hier('atelier'); await w(300); await cap('Der Hocker wackelt. Antippen!'); cut(); await w(2700); await klick('.athoc'); await w(600); await cap('💧 Der Farbtropfen schwebt jetzt überall mit'); await w(2400); ende(); await heim();
    });
    await step('plakat', async (cut, ende) => {
      await ev(() => openDetail('movie', 438631)); await da(() => $('#detail').open && /Dune/.test($('#detailBody').textContent)); await w(2500); await cap('Tropfen antippen, Finger auflegen, schieben'); cut(); await w(900); await nimm(205, 210); await nimm(120, 150); await nimm(290, 250); ende(); await zu(); await heim();
    });
    await step('farben', async (cut, ende) => {
      await malen(); await p.click('[data-mlt="blatt"]'); await p.waitForSelector('.mltr'); await w(500); await cap('🎨 In der Malecke warten deine Farben'); cut(); await w(900); await p.click('.mltr'); await w(1200); await p.locator('.mlgfa [data-mlc]').first().click(); await cap('Mit Farbcode und Herkunft'); await w(1500);
      const r = await p.locator('.mlb canvas').boundingBox(); await p.mouse.move(r.x + 70, r.y + 110); await p.mouse.down(); for (let i = 1; i < 40; i++) { await p.mouse.move(r.x + 70 + i * 5, r.y + 110 + Math.sin(i / 5) * 45); await w(18); } await p.mouse.up(); await w(900);
      await p.click('[data-mlf="eigen"]'); await cap('Neu: eigene Farben auf dem Farbfeld mischen'); await w(700); const f = await p.locator('.mlfeld').boundingBox(); await p.mouse.move(f.x + 30, f.y + f.height - 12); await p.mouse.down(); await p.mouse.move(f.x + f.width - 40, f.y + 14, { steps: 45 }); await w(300); await p.mouse.move(f.x + f.width * .5, f.y + f.height * .5, { steps: 25 }); await p.mouse.up(); await w(1100); ende(); await heim();
    });
    await step('radio', async (cut, ende) => {
      await ev(() => { state.opts.radio = true; saveOpts(); $('#ftp')?.hidePopover?.(); }); await raum('abend'); await cap('📻 Radio auf der Fensterbank (im Inventar einschalten)'); cut(); await w(1300); await ev(() => rmNah(true, 'nah')); await w(2300); await klick('[data-rradio]'); await p.waitForSelector('[data-rda="funk"]'); await cap('Wann wurde das Volumen zurückgesetzt?'); await w(3200); await p.click('[data-rda="funk"]'); await cap('🗞 Und was gibt es Neues?'); await w(3000); ende(); await ev(() => { state.opts.radio = false; state.opts.roomZeit = 'auto'; saveOpts(); }); await heim();
    });
  },
};
