// Lauf 7: schmale Handys und Querformat
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  await p.setViewportSize({ width: 344, height: 780 }); await w(400);
  check('344 px: Zeitraum lesbar, Filterzeile passt', await ev(() => { const l = [...document.querySelectorAll('.filters.frow select, .filters.frow button')].filter(x => x.offsetWidth); return l.length > 3 && $('#optDays').offsetWidth >= 76 && l.every(x => x.getBoundingClientRect().right <= innerWidth); }));
  await ev(() => openDecide()); await w(900);
  const u = await ev(() => { const l = $$('#decideDlg .wmg:not(.dec3) button'); return [l.length, l.filter(b => { const r = document.createRange(); r.selectNodeContents(b.querySelector('small')); return r.getBoundingClientRect().right > b.querySelector('.pic').getBoundingClientRect().left; }).length]; });
  check('344 px: Würfel-Menü, kein Text im Bildchen', u[0] >= 14 && !u[1], u.join()); await ev(() => $('#decideDlg').close()); await w(300);
  await p.setViewportSize({ width: 844, height: 390 }); await w(400); await ev(() => { $('nav > .tabs').scrollLeft = 9999; }); await w(300);
  const q = await ev(() => { const r = $$('nav > .tabs > *').filter(x => x.offsetWidth).at(-1).getBoundingClientRect(), R = $('#btnRandom').getBoundingClientRect(), k = [...document.querySelectorAll('button')].map(b => [b, b.getBoundingClientRect()]).filter(([b, x]) => x.width && Math.abs(x.top - R.top) < 6 && !b.closest('.tabs, .subtabs, .filters')).map(x => x[1].left); return [Math.round(r.right), Math.round(Math.min(...k)), k.length]; });
  check('Quer: letzter Reiter liegt nicht unter den Kopfknöpfen', q[2] >= 3 && q[0] <= q[1], q.join());
  await ev(() => tmAuf()); await w(500);
  check('Quer: Start-Knopf und Kreis ganz sichtbar', await ev(() => ['.tmr', '.tmgr'].every(x => { const r = $('#tmDlg ' + x).getBoundingClientRect(); return r.width > 50 && r.top >= 0 && r.bottom <= innerHeight; })));
  await browser.close(); finish(errors);
})();
