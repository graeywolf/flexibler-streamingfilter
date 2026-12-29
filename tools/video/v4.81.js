// v4.81: Malecke im Raum (Vorlagen, Pinsel, eigenes Bild, Teilen), Abo-Tagebuch im Abo-Check, Hai unter der Stehlampe
const path = require('path');
module.exports = {
  name: 'v4.81',
  scenes: async h => {
    const { step, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: '14px 0 auto 0', pointerEvents: 'none' }); }); };
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); $('#tabs').scrollLeft = 0; }); await p.waitForSelector('#grid .card'); await w(700); };
    const raum = async z => { await ev(z => { state.opts.roomZeit = z; state.opts.roomWetter = 'klar'; state.opts.fx_roomgeh = false; lampOpt().s = false; lampOpt().g = false; store.set('su_pflanze', { s: 0, e: 0, m: 40 }); GO.raum(); renderNav(); loadView(true); }, z); await p.waitForSelector('.room .hais'); await w(1200); await ev(() => $('.room').scrollIntoView({ block: 'center' })); await w(900); };
    const malen = async () => { await ev(() => GO_FN.malen()); await p.waitForSelector('.mlstart'); await w(900); };
    const ort = () => ev(() => { const [a, b, s] = MALEN._.lage(), r = $('.mlb canvas').getBoundingClientRect(); return [r.left + a, r.top + b, s]; });
    await step('vorlage', async (cut, ende) => {
      await raum('abend'); await cap('🎨 Neu im Raum: die Malecke'); cut(); await w(1500); await ev(() => $('.rmstaf').click()); await p.waitForSelector('.mlstart'); await w(1700);
      await ev(() => $('[data-mlv="hai"]').click()); await p.waitForSelector('.mlp [data-mlc]'); await cap('Vorlage ausmalen, in deinen Farben'); await w(1200); await tap('[data-mlt="zahlen"]'); await w(1200);
      for (const f of [0, 1, 2, 3, 4]) { const ok = await ev(f => { const B = MALEN._.B; if (!B.v.p[f]) return 0; B.p = [...B.v.p]; B.f = B.v.p[f]; return 1; }, f); if (!ok) break; for (let t = 1; t <= 6; t++) { await ev(([f, t]) => { const B = MALEN._.B, l = [...B.v.z].map((x, i) => [x, i]).filter(x => x[0] === f); l.slice(0, Math.ceil(l.length * t / 6)).forEach(x => { B.c[x[1]] = f + 1; }); MALEN._.geaendert(); }, [f, t]); await w(90); } }
      await w(1200); ende(); await heim();
    });
    await step('pinsel', async (cut, ende) => {
      await zu(); await malen(); await tap('[data-mlt="blatt"]'); await w(3700); const o = await ort(), P = (x, y) => [o[0] + x * o[2], o[1] + y * o[2]];
      const f = async (t, c) => { await p.click(`[data-mlf="${t}"]`); await p.click(`.mlp [data-mlc="${c}"]`); }, d = i => p.click(`[data-mld="${i}"]`), zug = async (fn, n) => { await p.mouse.move(...P(...fn(0))); await p.mouse.down(); for (let i = 1; i <= n; i++) { await p.mouse.move(...P(...fn(i / n))); await w(8); } await p.mouse.up(); }, fuell = async (x, y) => { await p.click('[data-mlt="fuell"]'); await p.mouse.click(...P(x, y)); }, welle = (y, h, k, o = 0) => t => [3 + t * 714, y + h * Math.sin(t * k + o)];
      await cap('🖌 Oder frei malen mit dem Pinsel'); cut(); await f('zart', '#ffcba4'); await fuell(300, 100); await f('kraft', '#ffd028'); await d(1); await zug(t => [360 + 105 * Math.cos(t * 6.4), 330 + 105 * Math.sin(t * 6.4)], 30); await fuell(360, 330);
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (i + .5) / 7; await d(1); await zug(t => [360 + (150 + 50 * t) * Math.cos(a), 330 + (150 + 50 * t) * Math.sin(a)], 4); }
      await f('kraft', '#2f7be8'); await d(1); await zug(welle(560, 14, 19), 40); await fuell(360, 760); await f('kraft', '#19b8c9'); await d(1); for (const [y, q] of [[650, 1], [740, 3]]) await zug(welle(y, 12, 17, q), 30); await w(1300); ende(); await heim();
    });
    await step('foto', async (cut, ende) => {
      await zu(); await malen(); await ev(() => $('[data-mlt="foto"]').scrollIntoView({ block: 'center' })); await cap('📷 Eigenes Bild in Kästchen'); cut(); await w(1300);
      const [c] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-mlt="foto"]')]); await c.setFiles(path.join(__dirname, '../../bilder/raum/zimmer-abend.webp')); await da(() => MALEN._.E?.p?.length > 1); await w(900); await cap('Sechs Grade, von Leicht bis Ultra');
      for (const n of [16, 36, 80, 120]) { await tap(`[data-mlen="${n}"]`); await w(1100); } await tap('[data-mlek="21"]'); await w(1200); await tap('[data-mlt="gleich"]'); await p.waitForSelector('.mlvor canvas'); await cap('🖼 Teilen vor deinem Zimmer'); await w(2600); ende(); await heim();
    });
    await step('staffelei', async (cut, ende) => { await raum('tag'); await cap('Danach steht es auf deiner Staffelei'); cut(); await w(2800); ende(); await heim(); });
    await step('hai', async (cut, ende) => { await raum('nacht'); await ev(() => { Object.assign($('.room').style, { transformOrigin: '92% 62%', transform: 'scale(2.1)' }); }); await w(500); await cap('🦈 Hai im Lampenlicht: nicht mehr durchsichtig'); cut(); await w(1200); await ev(() => lampUm('s')); await w(2600); ende(); await ev(() => { state.opts.roomZeit = 'auto'; saveOpts(); }); await heim(); });
    await step('tagebuch', async (cut, ende) => { await zu(); await ev(() => $('[data-view="worth"]').click()); await p.waitForSelector('.wrow2 [data-abo-auf]'); await ev(() => $('.wrow2').scrollIntoView({ block: 'center' })); await w(2500); await cap('📖 Abo-Tagebuch jetzt auch im Abo-Check'); cut(); await w(1800); await tap('.wrow2 [data-abo-auf]'); await w(2200); ende(); await heim(); });
  },
};
