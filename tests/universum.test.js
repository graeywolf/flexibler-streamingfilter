// 🌌 Titel-Universum: Gruppen-Schilder, „ohne Verbindung“ als Fenster, Hochkant-Poster, Namen ab Zoom
// Läuft mit Demo-Daten. DATEN=datei.json nimmt stattdessen echte Titel samt Besetzung (nur zum Ansehen).
const fs = require('fs');
const { start, check, finish, fresh, OUT } = require(process.env.LIB || './lib');
const D = process.env.DATEN ? JSON.parse(fs.readFileSync(process.env.DATEN)) : null;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start(); const ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  try {
    for (const [W, H] of [[412, 838], [360, 740]]) for (const n of (process.env.N || '8,50,120,600').split(',').map(Number)) {
      await p.setViewportSize({ width: W, height: H }); await fresh(p);
      const ms = await ev(async ([n, D]) => {
        for (const k in seen) delete seen[k]; for (const k in castIdx) delete castIdx[k];
        if (D) D.t.slice(0, n).forEach(([k, t], i) => { seen[k] = { ...t, rating: 1 + i % 5, seenAt: 1e12 - i }; castIdx[k] = D.c[k]; });
        else for (let i = 0; i < n; i++) { const k = 'movie:' + (900000 + i), g = Math.floor(i / 6); seen[k] = { type: 'movie', id: 900000 + i, title: 'Titel ' + i, year: '2000', rating: 1 + i % 5, seenAt: i }; castIdx[k] = i % 6 === 5 ? [[5e5 + i, 'Allein ' + i]] : [[g + 1, 'Kopf ' + g], [1000 + g * 3 + i % 3, 'Neben ' + (g * 3 + i % 3)], ...(i % 18 === 0 ? [[7777, 'Brücke']] : [])]; }
        state.opts.uniTips = false; state.opts.uniCap = 600; state.type = 'all'; const t0 = performance.now(); await openUniverse(); return Math.round(performance.now() - t0);
      }, [n, D]);
      await p.waitForFunction(() => !SP.fitWhenCalm, null, { timeout: 20000 }).catch(() => {}); await w(900); await p.waitForFunction(() => !$('#spWorld').getAnimations().length, null, { timeout: 8000 }).catch(() => {});   // Heranfahren fertig
      const r = await ev(() => {
        const S = $('#spStage').getBoundingClientRect(), bx = l => l.map(e => e.getBoundingClientRect()), P = bx([...document.querySelectorAll('.spn.uni .spf')]), L = bx([...document.querySelectorAll('.unil')]);
        const raus = b => b.left < S.left - 1 || b.right > S.right + 1 || b.top < S.top - 1 || b.bottom > S.bottom + 1, hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
        const fl = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)) / (a.width * a.height); let ue = 0, lb = 0; P.forEach((a, i) => P.forEach((b, j) => { if (j > i && fl(a, b) > .15) ue++; })); L.forEach((a, i) => L.forEach((b, j) => { if (j > i && hit(a, b)) lb++; }));
        return { netz: SP.nodes.length, lose: uni.lose.length, ohneLinie: SP.nodes.filter(x => !x.deg).length, poster: P[0] && Math.round(P[0].width) + '×' + Math.round(P[0].height), raus: P.filter(raus).length, lraus: L.filter(raus).length, schilder: L.length, ue, lb, zoom: +SP.cam.s.toFixed(2), namen: [...document.querySelectorAll('.spn.uni .spl')].filter(e => e.offsetWidth).length, knopf: document.querySelector('[data-spa=ulone]')?.textContent || '' };
      });
      const T = `${n} Titel, ${W} px: `;
      check(T + 'alles im Bild', !r.raus && !r.lraus, JSON.stringify({ ...r, ms }));
      check(T + 'kein Titel verloren, jeder im Netz hat eine Linie', (r.netz === n ? true : r.netz + r.lose === n) && (!r.ohneLinie || r.netz === n));
      check(T + 'Schilder überdecken sich nicht', !r.lb); check(T + 'Poster überdecken sich kaum', r.ue <= r.netz * .05, r.ue + ' Paare');
      check(T + 'Namen nur bei nahem Zoom', r.zoom > .95 ? r.namen > 0 : !r.namen, 'Zoom ' + r.zoom);
      await p.screenshot({ path: `${OUT}/uni-${W}-${n}.png` });
      if (r.knopf) {
        await p.locator('[data-spa=ulone]').scrollIntoViewIfNeeded(); await p.locator('[data-spa=ulone]').tap(); await w(500);
        check(T + 'Fenster zeigt alle ohne Verbindung', await ev(() => !$('#spPop').hidden && document.querySelectorAll('#spPop .unilo button').length === uni.lose.length && $('#spPop').scrollWidth <= $('#spPop').clientWidth + 1), r.knopf);
        if (n === 50) await p.screenshot({ path: `${OUT}/uni-${W}-lose.png` });
        await p.locator('[data-spa=ulone]').tap(); check(T + 'noch einmal tippen schließt es', await ev(() => $('#spPop').hidden));
      }
      await ev(() => { SP.fitWhenCalm = 0; const g = uni.labels[0]?.ns; if (g) spFit(60, 1.6, g); }); await w(500);
      if (n === 50) { check(T + 'herangezoomt: Namen da', await ev(() => [...document.querySelectorAll('.spn.uni .spl')].some(e => e.offsetWidth)), 'Zoom ' + await ev(() => SP.cam.s.toFixed(2))); await p.screenshot({ path: `${OUT}/uni-${W}-nah.png` });
        await ev(() => document.querySelector('#spChips [data-spa=hub]')?.click()); await w(1500); check(T + 'Sternbild geht noch', await ev(() => document.querySelectorAll('.stern').length > 0)); }
    }
    // spielt mit und führt Regie: darf den Titel nicht mit sich selbst verbinden
    await fresh(p);
    const q = await ev(async () => {
      for (const k in seen) delete seen[k]; for (const k in castIdx) delete castIdx[k]; const f = n => Array.from({ length: 15 }, (_, i) => [n * 100 + i, 'D' + i, null]);
      const c = { 1: [...f(1), [100, 'D0', null, 1]], 2: [[7, 'Gemeinsam', null]], 3: [[7, 'Gemeinsam', null]] }; for (const i in c) { seen['movie:' + i] = { type: 'movie', id: +i, title: 'T' + i, rating: 5, seenAt: +i }; castIdx['movie:' + i] = c[i]; }
      state.opts.uniTips = false; await openUniverse(); return { lose: uni.lose.map(t => t.title).join(), selbst: SP.links.filter(l => l.a === l.b).length, n: SP.links.length };
    });
    check('Rolle und Regie in einem: keine Linie zu sich selbst', q.lose === 'T1' && !q.selbst && q.n === 1, JSON.stringify(q));
    // gar keine Verbindung: alle Titel bleiben sichtbar
    const s0 = await ev(async () => { castIdx['movie:3'] = [[8, 'Anders']]; await uniBuild(uni); return [SP.nodes.length, !!document.querySelector('[data-spa=ulone]'), $('#spStatus').textContent]; });
    check('Ohne jede Verbindung: alle Titel sichtbar, kein Knopf', s0[0] === 3 && !s0[1] && /noch keine gemeinsamen/.test(s0[2]), s0[2]);
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors); await browser.close();
})();
