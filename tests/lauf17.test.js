// v4.33: Bilder für Personen ohne Foto (Stile, Mehrfachauswahl, Kindermodus, Genres, Ersatz ohne Netz)
const fs = require('fs'), { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start(); const w = ms => p.waitForTimeout(ms), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: `${OUT}/${n}.png` });
  try {
    const all = await ev(() => { const m = [...new Set([...Object.values(PMOT).flat(), ...PMIX, ...PALLG])]; return Object.keys(PST).filter(k => k !== 'figur').flatMap(s => m.map(x => `${s}/${x}.webp`)); });
    check('👤 alle Bilder vorhanden', all.length > 300 && all.every(f => fs.existsSync(`${__dirname}/../bilder/${f}`)), all.filter(f => !fs.existsSync(`${__dirname}/../bilder/${f}`)).slice(0, 5).join());
    check('👤 Standard: Scherenschnitt und Tusche im Wechsel', await ev(() => { const c = {}; for (let i = 1; i < 600; i++) { const s = /bilder\/(\w+)\//.exec(noPic(i))[1]; c[s] = (c[s] || 0) + 1; } return Object.keys(c).sort().join() === 'schnitt,tusche' && Math.min(...Object.values(c)) > 200; }));
    check('👤 Motiv nach Genre, auch gemischt', await ev(() => { pgenPut(901, [27], true); pgenPut(902, [878], true); pgenPut(903, [80, 14], true); const m = i => /(\w+)\.webp/.exec(noPic(i))[1]; return PMOT[27].includes(m(901)) && m(902) === 'scifi2' && m(903) === 'krimi_fantasy'; }));
    check('🧸 Kindermodus: eigene Stile, nichts Gruseliges', await ev(() => { const o = state.opts.kid; state.opts.kid = 'on'; let ok = true; for (let i = 1; i < 300; i++) { pgenPut(5000 + i, [[27, 80, 53, 10752, 18, 9648][i % 6]], true); const r = noPic(5000 + i); ok = ok && /(knete|papier)\//.test(r) && !/horror|zombie|wolf|krimi|krieg/.test(r); } state.opts.kid = o; pgenPut(904, [10751], true); return ok && /(knete|papier)\/familie/.test(noPic(904)); }));
    check('👤 Zeichentrick nur aus Japan ist Anime', await ev(() => pgenOf([16], 'ja')[0] === 16 && pgenOf([16], 'en')[0] === 10751));
    // echte Besetzung
    await ev(() => openDetail('tv', 1396)); await p.waitForFunction(() => $('#detail').open && detailCache.get('tv:1396'), null, { timeout: 30000 }); await w(800);
    await ev(() => openCredits()); await p.waitForSelector('#credBody .person', { timeout: 30000 }); await ev(() => document.querySelector('#credBody .nofo')?.scrollIntoView({ block: 'center' })); await w(1500);
    const n = await ev(() => { const l = [...document.querySelectorAll('#credBody img.nofo')]; return [l.length, l.filter(i => i.complete && i.naturalWidth).length, l.filter(i => /drama|krimi/.test(i.src)).length]; });
    check('👤 Besetzung: Bilder laden und passen zum Titel', n[0] > 0 && n[1] > 0 && n[2] >= n[0] * .8, n.join()); await shot('l17-besetzung');
    check('👤 Bild fehlt: einfache Figur', await ev(async () => { const i = document.querySelector('#credBody img.nofo'), h = i.parentElement; i.loading = 'eager'; i.src = 'bilder/gibtsnicht.webp'; await new Promise(r => setTimeout(r, 900)); return !!h.querySelector('svg.nofo'); }));
    await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(500);
    await ev(() => { openSettings('#secLook'); renderFxSub(); }); await w(700); await ev(() => document.querySelector('.pstg').scrollIntoView({ block: 'center' })); await w(1300); await shot('l17-auswahl');
    const on = () => ev(() => [...document.querySelectorAll('.pstb.on')].map(b => b.dataset.pst).join());
    check('🎨 elf Stile mit Vorschau, passt in die Breite', await ev(() => document.querySelectorAll('.pstb').length === 11 && [...document.querySelectorAll('.pstb img')].every(i => i.naturalWidth) && [...document.querySelectorAll('.pstb')].every(b => b.scrollWidth <= b.clientWidth + 1) && $('#settings').scrollWidth <= $('#settings').clientWidth));
    check('🎨 zwei vorausgewählt', await on() === 'schnitt,tusche', await on());
    await p.click('[data-pst="neon"]'); check('🎨 mehrere gleichzeitig', await on() === 'schnitt,tusche,neon'); await p.click('[data-pst="schnitt"]'); await p.click('[data-pst="tusche"]'); await p.click('[data-pst="neon"]');
    check('🎨 der letzte bleibt an', await on() === 'neon' && await ev(() => /neon\//.test(noPic(77))));
    await p.click('[data-pst-tab="1"]'); await ev(() => document.querySelector('.pstg').scrollIntoView({ block: 'center' })); await w(3500); check('🧸 eigene Auswahl', await on() === 'knete,papier' && await ev(() => document.querySelectorAll('.pstb small').length >= 3 && state.opts.pst.join() === 'neon')); await shot('l17-kinder');
    await p.fill('#setQ', 'personen ohne foto'); await w(300); check('🔍 Suche findet es', /ohne Foto/.test(await ev(() => $('#setHits').textContent)));
  } catch (e) { check('läuft durch', false, e.message.split('\n')[0]); }
  await browser.close(); finish(errors);
})();
