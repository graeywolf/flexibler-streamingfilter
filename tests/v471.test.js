// 4.70: 🍿 bei den eigenen Fäden von Anfang an, Szenen-Strom zieht vorbei, App-Titel nicht markierbar
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), warte = (f, a) => p.waitForFunction(f, a, { timeout: 30000 }).then(() => true, () => false);
  await p.setViewportSize({ width: 412, height: 838 });
  check('App-Titel lässt sich nicht markieren', await ev(() => { const s = getSelection(); s.removeAllRanges(); return getComputedStyle($('h1')).userSelect === 'none'; }));
  await ev(async () => { seen = {}; watch = {}; for (const id of [299534, 24428, 1726, 1771, 155, 27205, 1124]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 4, seenAt: Date.now() - id }; } saveSeen(); fdKinoT = new Map([['movie:1003596', '2020-01-01']]); await openFaeden(); });
  check('eigene Fäden: 🍿 ist an und Kinofilm hängt dran', await warte(() => FD.kino && FD.was === 'watch' && FD.rows.some(o => o.k === 'movie:1003596' && o.bei === 'im Kino'))); await ev(() => { const o = FD.rows.find(x => x.bei); $('#fdSc').scrollTop = o.y - 300; }); await w(1200); await p.screenshot({ path: path.join(OUT, 'v471-kino.png') });
  check('412 px: Leiste ohne Überlauf', await ev(() => $('#fdSeg').scrollWidth <= $('#fdSeg').clientWidth));
  await p.click('[data-fd="kino"]'); check('aus bleibt aus', await warte(() => !FD.kino && !FD.rows.some(o => o.bei)) && await ev(async () => { await openFaeden(); return !FD.kino && state.opts.fdKino === false; }));
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.opts.strmFly = undefined; state.opts.strmAll = true; openStrm(); }); check('Szenen-Strom zieht von Anfang an vorbei', await warte(() => ST.fly && $('#strmDlg').classList.contains('fly') && $$('#strmFly > img').length > 3));
  await p.click('#strmWay'); check('„einzeln“ wird gemerkt', await ev(() => !ST.fly && state.opts.strmFly === false));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
