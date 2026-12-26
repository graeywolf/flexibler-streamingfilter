// Genre-Animationen für Drama, Familie und Animation: Zuordnung, sauberes Ende, Vorschau in ⚙, weniger Bewegung
const { start, fresh, check, finish, OUT } = require('./lib');
const path = require('path');
(async () => {
  const { browser, page: p, errors } = await start(); const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms);
  const f = await ev(() => { const F = (...g) => { const s = new Set(); for (let i = 0; i < 60; i++) s.add(GFX.fuer(g.map(id => ({ id }))).join('+')); return [...s].sort().join(); }; return { drama: F(18), dramaKomoedie: F(18, 35), dramaMusik: F(18, 10402), familie: F(10751), kids: F(10762), zeichen: F(16), oben: F(16, 35, 10751, 12), fantasy: F(16, 10751, 14), action: F(28), nichts: F() }; });
  check('Drama kommt nur allein', f.drama === 'drama' && f.dramaKomoedie === 'komoedie' && f.dramaMusik === 'musik', JSON.stringify(f));
  check('Familie und Animation, auch für Kinderserien', f.familie === 'familie' && f.kids === 'familie' && f.zeichen === 'zeichen');
  check('mehrere davon: abwechselnd, immer nur eines', f.oben === 'abenteuer,familie,zeichen', f.oben);
  check('Doku und Mystery', await ev(() => GFX.fuer([99, 36, 10402]).join() === 'doku' && GFX.fuer([9648, 18]).join() === 'mystery' && GFX.fuer([9648, 80]).join() === 'krimi' && GFX.GENRE.filter(o => o.id === 'western').length === 3 && GFX.GENRE.filter(o => o.id === 'horror').length === 2));
  check('Fantasy hat weiter Vorrang, ohne Genre nichts', f.fantasy === 'fantasy' && f.action === '' && f.nichts === '');
  for (const b of [374, 322]) for (const id of ['drama', 'familie', 'zeichen', 'doku', 'mystery', 'western#2', 'western#3', 'western#4', 'horror#1', 'horror#2']) {
    const r = await ev(([id, b]) => { // gemaltes Bild mit feinem Muster: jede Verschiebung am Ende fiele auf
      const h = Math.round(b / 2.4), q = document.createElement('canvas'); q.width = 960; q.height = 540; const g = q.getContext('2d'); for (let y = 0; y < 540; y += 12) for (let x = 0; x < 960; x += 12) { g.fillStyle = `hsl(${(x * 7 + y * 13) % 360} 70% ${30 + (x + y) % 40}%)`; g.fillRect(x, y, 12, 12); }
      const O = GFX.GENRE, alle = O.slice(), o = O.findLast(x => x.id === id || x.id + '#' + (x.nr || 1) === id); O.splice(0, O.length, o); const mal = t => { const c = document.createElement('canvas'); GFX.titel(c, q, b, h, [id], t); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data; }, roh = (() => { const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio), k = Math.max(b / 960, h / 540); c.width = Math.round(b * d); c.height = Math.round(h * d); const z = c.getContext('2d'); z.drawImage(q, (960 - b / k) / 2, (540 - h / k) / 2, b / k, h / k, 0, 0, c.width, c.height); return c; })(), ziel = roh.getContext('2d').getImageData(0, 0, roh.width, roh.height).data, abw = d => { let n = 0; for (let i = 0; i < d.length; i++) n += Math.abs(d[i] - ziel[i]); return n / d.length; };
      return { ende: abw(mal(o.dur - .03)), mitte: abw(mal(o.still)), start: abw(mal(.001)), zurueck: O.splice(0, 1, ...alle).length }; }, [id, b]);
    check(`${id} ${b} px: beginnt am Bild, tut etwas und endet genau auf dem Bild`, r.ende < 1.5 && r.mitte > 12 && r.start < 6, JSON.stringify(r));
  }
  await fresh(p); await ev(() => { state.opts.gfxT = 100; openDetail('movie', 489); }); await p.waitForSelector('canvas.gfxt', { timeout: 15000 }); await w(1900);
  check('Drama-Titel: läuft genau über dem Bild', await ev(() => { const c = $('canvas.gfxt'), a = c.getBoundingClientRect(), b = $('#dHero').getBoundingClientRect(); return c.dataset.g === 'drama' && Math.abs(a.left - b.left) < 1 && Math.abs(a.width - b.width) < 1 && Math.abs(a.top - b.top) < 1; })); await p.screenshot({ path: path.join(OUT, 'v488ge-drama.png') });
  await w(3600); check('danach ist sie weg', await ev(() => !$('canvas.gfxt')));
  check('weniger Bewegung: keine Animation', await ev(async () => { state.opts.reduceMotion = true; gfxKey = ''; gfxHero(detailKey, [{ id: 18 }]); await new Promise(r => setTimeout(r, 1200)); const x = !$('canvas.gfxt'); delete state.opts.reduceMotion; return x; }));
  await ev(() => { delete state.opts.gfxT; document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(300); await ev(() => openSettings('#secLook')); await w(700);
  for (const id of ['drama', 'familie', 'zeichen', 'doku', 'mystery']) { await ev(id => { const b = $(`[data-gfxpv="${id}"]`); for (let d = b.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; b.scrollIntoView({ block: 'center' }); b.click(); }, id); await w(1500); check(`Vorschau in ⚙: ${id}`, await ev(() => !!$('#gfxPv canvas.gfxt') && $('#gfxPv').clientHeight > 60)); await p.screenshot({ path: path.join(OUT, `v488ge-vorschau-${id}.png`) }); }
  await browser.close(); finish(errors);
})();
