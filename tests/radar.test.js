// 🎯 Ensemble-Radar: alle auf vier Ringen ums Poster, ohne Überdeckung, Abstand = wie gut man sie kennt
const fs = require('fs');
const { start, check, finish, fresh, OUT } = require(process.env.LIB || './lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start(); const ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  // [Name, gesehene Titel je Person]
  const F = { alle_neu: [], eine: [3], demo: [2, 2, 1, 1, 1], drei_ringe: [12, 7, 5, 4, 3, 2, 1, 1, 1], alle_viel: Array(18).fill(9), alle_wenig: Array(18).fill(1), gemischt: [9, 8, 7, 6, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 1] };
  try {
    for (const [W, H] of [[412, 838], [360, 740]]) { await p.setViewportSize({ width: W, height: H }); await fresh(p); const c = await ev(() => titleCast('movie:27205'));
      for (const f in F) {
        await ev(async ([n, c]) => {
          document.querySelectorAll('dialog[open]').forEach(d => d.close()); for (const k in seen) delete seen[k];
          const L = ['Emmanuelle Mastrantonio', 'Adewale Akinnuoye-Agbaje', 'Robert De Niro', 'Robert Downey Jr.', 'Cher'];   // lange Namen und ohne Foto
          const l = Array.from({ length: 18 }, (_, i) => c[i] && n.length !== 18 ? c[i] : { id: 9e6 + i, name: L[i % 5], img: c[i % c.length].img, pop: 0 }).map((x, i) => i % 7 === 3 ? { ...x, img: null } : x);
          for (let j = 0; j < 20; j++) seen['movie:' + (8e6 + j)] = { type: 'movie', id: 8e6 + j, title: 'Titel ' + j }; castCache.set('movie:1', l); window.pwAlt ||= personWorks; personWorks = async id => { const i = l.findIndex(x => x.id === id), m = new Map(); for (let j = 0; j < (n[i] || 0); j++) { const k = 'movie:' + (8e6 + j); m.set(k, { k, type: 'movie', id: 8e6 + j, title: 'Titel ' + j, year: '2001' }); } return m; };
          await openEnsemble('movie:1', { poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' });
        }, [F[f], c]); await w(1700);
        const r = await ev(() => {
          const ens = $('#ensBody .ens'), svg = ens.querySelector('svg'), S = svg?.getBoundingClientRect(), g = [...ens.querySelectorAll('svg g[data-pid]')].map(e => { const f = e.querySelector(':scope > circle').getBoundingClientRect(), t = [...e.querySelectorAll(':scope > text')].pop().getBoundingClientRect(); return [f, t]; }), po = svg?.querySelector(':scope > image')?.getBoundingClientRect();
          const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2; let ue = 0; g.forEach((a, i) => { g.forEach((b, j) => { if (j > i && a.some(x => b.some(y => hit(x, y)))) ue++; }); if (po && a.some(x => hit(x, po))) ue++; });
          const V = svg.viewBox.baseVal, mal = V.width / S.width, ab = [...svg.querySelectorAll('g[data-pid]')].map(e => { const b = e.querySelector(':scope > circle').getBoundingClientRect(), z = e.querySelector('.ecnt'); return [Math.hypot((b.left + b.right) / 2 - S.left - (222 - V.x) / mal, ((b.top + b.bottom) / 2 - S.top - (222 - V.y) / mal) / 1.24) * mal, z ? +z.textContent : 0]; }), ring = ab.every(a => ab.every(b => a[1] <= b[1] || a[0] <= b[0] + 2));
          return { ring, am: g.length, reihe: ens.querySelectorAll('.ensneu [data-pid]').length, ue, raus: g.flat().filter(b => b.left < S.left - 1 || b.right > S.right + 1 || b.top < S.top - 1 || b.bottom > S.bottom + 1).length, hoehe: S ? Math.round(S.height) : 0, quer: $('#ensDlg').scrollWidth > $('#ensDlg').clientWidth + 1 };
        });
        check(`${W} px, ${f}: niemand fehlt, nichts überdeckt oder abgeschnitten`, r.am === 18 && !r.reihe && r.ring && !r.ue && !r.raus && !r.quer, JSON.stringify(r)); await p.screenshot({ path: `${OUT}/radar-${W}-${f}.png` });
      }
      await ev(() => { window.pid = 0; window.opAlt ||= openPerson; openPerson = id => { window.pid = id; }; });
      const lang = async s => { const b = await p.locator(s).first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 15); await p.mouse.down(); await w(650); await p.mouse.up(); await w(300); };
      await lang('#ensBody svg g[data-pid]'); check(`${W} px: lange drücken zeigt „Kennst du aus“`, await ev(() => /Kennst du aus/.test($('.enspop')?.textContent || '') && $('#ensDlg').open)); await ev(() => $('.enspop [data-ex]').click());
      await p.locator('#ensBody svg g[data-pid]').last().tap(); await w(300); check(`${W} px: Antippen öffnet die Person`, await ev(() => window.pid > 0 && !$('#ensDlg').open));
    }
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors); await browser.close();
})();
