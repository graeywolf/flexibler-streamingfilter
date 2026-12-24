// v4.42: viele Programme für Fernseher und Bildschirm, große Ansicht
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({}), w = ms => page.waitForTimeout(ms), ev = (f, a) => page.evaluate(f, a);
  const z = await ev(() => [Object.keys(TV).length, Object.keys(PC).length]); check('je mindestens 50 Programme', z.every(n => n >= 50), z.join(' / '));
  await ev(() => { hideToast(); GO.raum(); renderNav(); loadView(true); for (const P of [TV, PC]) for (const k in P) P[k](document.createElement('canvas').getContext('2d'), 1, 320, 180); }); await w(1500);   // Bilder der Begleiter laden
  const r = await ev(() => {   // jedes Programm: fehlerfrei über 30 s, bewegt sich, Zeichenzustand bleibt sauber, schnell genug
    const f = [], still = [], schmutz = []; let max = 0, wer = '';
    for (const P of [TV, PC]) for (const k in P) {
      const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d', { willReadFrequently: true }), bild = new Set();
      try {
        for (let t = 0; t < 30; t += 1.37) { const a = performance.now(); g.save(); P[k](g, t, 320, 180); g.restore(); const d = performance.now() - a; if (d > max) { max = d; wer = k; } const m = g.getTransform(); if (m.a !== 1 || m.e || g.globalAlpha !== 1 || g.globalCompositeOperation !== 'source-over') { schmutz.push(k); break; } let h = 0; const px = g.getImageData(0, 0, 320, 180).data; for (let i = 0; i < px.length; i += 52) h = (h * 31 + px[i]) | 0; bild.add(h); }
        for (const t of [0, .001, 599, 5000]) P[k](g, t, 320, 180);
      } catch (e) { f.push(k + ': ' + e.message); }
      if (bild.size < 4) still.push(k);
    } return { f, still, schmutz, max: Math.round(max), wer };
  });
  check('alle laufen ohne Fehler', !r.f.length, r.f.join(' | ')); check('alle bewegen sich', r.still.filter(k => !['Testbild', 'Nachfrage', 'Merkliste'].includes(k)).length === 0, r.still.join()); check('kein Programm verstellt das nächste', !r.schmutz.length, r.schmutz.join()); check('schnell genug', r.max < 80, `${r.max} ms (${r.wer})`);
  check('erst alles einmal, dann wieder von vorn', await ev(() => { SCR.bag = {}; const n = scrL('tv').length, s = new Set(); for (let i = 0; i < n; i++) { scrNeu('tv'); s.add(SCR.tv.k); } return s.size === n; }));
  // Bögen zum Ansehen
  for (const [n, was] of [['tv', 'TV'], ['pc', 'PC']]) {
    await ev(was => { $('#pr')?.remove(); const P = was === 'TV' ? TV : PC, b = document.createElement('div'); b.id = 'pr'; b.style.cssText = 'position:absolute;left:0;top:0;z-index:999;width:1500px;background:#111;display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:8px;color:#fff;font:13px system-ui'; for (const k in P) { const d = document.createElement('div'), c = document.createElement('canvas'); c.width = 480; c.height = 270; c.style.width = '100%'; const g = c.getContext('2d'); g.scale(1.5, 1.5); g.save(); P[k](g, { 'Portal-Streich': 3.6, 'Seite weg': 2, 'Popcorn im All': 5, 'Urzeit': 9, 'Eisberg voraus': 9, 'Drachenburg': 3, 'Mondlandung': 7, 'Finderich': 3.2, 'Kartenregen': 6, 'Irrgarten': 7 }[k] || 4.6, 320, 180); g.restore(); d.append(c, k); b.append(d); } document.body.append(b); }, was);
    await page.locator('#pr').screenshot({ path: path.join(OUT, `v442-${n}.png`) });
  } await ev(() => $('#pr').remove());
  await page.click('[data-scrbig="tv"]'); await w(500); const a = await ev(() => $('.sbig b').textContent); await page.click('[data-scrnav="1"]'); await w(400);
  check('große Ansicht: Name, weiterblättern', a !== await ev(() => $('.sbig b').textContent) && await ev(() => / von \d+/.test($('.sbig .note').textContent) && $('.sbig').getBoundingClientRect().width <= innerWidth));
  await ev(() => { SCR.tv = { k: 'Portal-Streich', t: performance.now() - 3300 }; }); await w(200); await page.screenshot({ path: path.join(OUT, 'v442-gross.png') });
  await page.click('[data-scrnav="0"]'); check('schließt', await ev(() => $('#scrBig').hidden)); check('nichts breiter als der Bildschirm', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await browser.close(); finish(errors);
})();
