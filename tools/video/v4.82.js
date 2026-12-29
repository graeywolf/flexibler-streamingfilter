// v4.82: Atelier und Dachterrasse. Kinostarts sind echte Daten von TMDB
module.exports = {
  name: 'v4.82',
  scenes: async h => {
    const { step, ev, w, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: '14px 0 auto 0', pointerEvents: 'none' }); }); };
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); $('#tabs').scrollLeft = 0; }); await p.waitForSelector('#grid .card'); await w(700); };
    const raum = async (z, wet = 'klar', jahr = '') => { await ev(([z, wet, jahr]) => { ROOM.nah = false; ROOM.jahr = jahr; state.opts.roomZeit = z; state.opts.roomWetter = wet; state.opts.fx_roomgeh = false; GO.raum(); renderNav(); loadView(true); }, [z, wet, jahr]); await p.waitForSelector('.room .hais'); await w(1200); await ev(() => $('.room').scrollIntoView({ block: 'center' })); await w(900); };
    const hier = s => da(s => $('.rmrahmen.ecke') && getComputedStyle($(`.rmecke[data-s="${s}"]`)).transform === 'none', s), klick = s => ev(s => $(s).click(), s);
    const terrasse = async (z, wet, jahr) => { await raum(z, wet, jahr); await ev(() => GO_FN.terrasse()); await hier('terrasse'); await da(() => TE.b[teFilm()?.p]?.complete); await w(1200); };
    const malen = async () => { await zu(); await ev(() => GO_FN.malen()); await p.waitForSelector('.mlstart'); await w(600); };
    await step('atelier', async (cut, ende) => {
      await malen(); const l = await ev(() => $$('[data-mlv]').map(b => b.dataset.mlv).slice(0, 6));   // fertige Vorlagen aus der Malecke
      for (const v of l) { await malen(); await ev(v => $(`[data-mlv="${v}"]`).click(), v); await p.waitForSelector('.mlp [data-mlc]'); await ev(() => { const B = MALEN._.B; B.p = [...B.v.p]; [...B.v.z].forEach((x, i) => { const f = B.v.p.findIndex((_, k) => k === x); if (f >= 0) B.c[i] = f + 1; }); MALEN._.geaendert(); }); await w(900); }
      await zu(); await raum('tag'); await cap('👉 Neu im Raum: Pfeil oder wischen'); cut(); await w(1300); await klick('.rmpf.r'); await hier('atelier'); await cap('🖼 Atelier: Hier hängen deine Bilder'); await w(2600); await cap('Antippen öffnet das Bild'); await klick('.atr[data-atb]'); await w(2100); ende(); await heim();
    });
    await step('hin', async (cut, ende) => {
      await terrasse('tag'); await raum('tag'); await ev(() => GO_FN.atelier()); await hier('atelier'); await w(900); await cap('🌇 Noch einmal weiter: die Dachterrasse'); cut(); await w(700); await klick('.rmpf.r'); await hier('terrasse'); await w(2200);
      await cap('Auf der Leinwand: die nächsten Kinostarts'); await w(1200); await klick('[data-te="projektor"]'); await w(2000); await klick('[data-te="projektor"]'); await w(1900); await cap('🍿 Vieles lässt sich antippen'); await klick('[data-te="popcorn"]'); await w(2500); await klick('[data-te="fern"]'); await w(2600); ende(); await heim();
    });
    for (const [n, z, wet, j, t, ms] of [['abend', 'abend', 'klar', 'sommer', '✨ Sommerabend mit Glühwürmchen', 3600], ['nacht', 'nacht', 'klar', 'winter', '🌙 Nachts mit der echten Mondphase', 3400], ['regen', 'tag', 'regen', 'herbst', '🍂 Herbst mit Regen', 3000]]) await step(n, async (cut, ende) => { await terrasse(z, wet, j); await cap(t); cut(); await w(ms); ende(); await heim(); });
    await step('film', async (cut, ende) => { await terrasse('abend', 'klar', ''); await cap('Leinwand antippen öffnet den Film'); cut(); await w(1200); await klick('.telwb'); await w(3200); ende(); await ev(() => { state.opts.roomZeit = 'auto'; ROOM.jahr = ''; saveOpts(); }); await heim(); });
  },
};
