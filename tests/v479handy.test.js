// 📱 Offene Tastatur im Hochformat, 🃏 Kartenrückseite, 🏙 Plakat im Lebenswerk, 🌍 Titel woanders einklappen
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), bis = (f, a) => p.waitForFunction(f, a, { timeout: 25000 }).then(() => true, () => false);
  await ev(() => openDialogs().forEach(d => d.close())); await bis(() => document.querySelector('#grid .card'));

  // Tastatur offen: Manche Browser verkleinern dann das Fenster, es ist breiter als hoch
  await ev(() => { $('#btnSearch').click(); });
  for (const [b, h] of [[360, 330], [384, 340], [412, 380], [430, 400], [480, 420]]) {
    await p.setViewportSize({ width: b, height: h }); await w(350);
    const x = await ev(() => { const a = [...document.querySelectorAll('.top button, header button, #tabs, #typeSeg, #searchBox, #sortSeg, #cats, #ctlDiscover .filters')].filter(e => e.offsetWidth && getComputedStyle(e).visibility !== 'hidden').map(e => [e.id || e.className, e.getBoundingClientRect(), e]), o = [];
      a.forEach(([n, r, e], i) => a.slice(i + 1).forEach(([m, q, f]) => { if (!e.contains(f) && !f.contains(e) && Math.min(r.right, q.right) - Math.max(r.left, q.left) > 3 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 12) o.push(n + '/' + m); })); return { n: a.length, o, s: $('#search').getBoundingClientRect().width }; });
    check(`Tastatur offen, ${b} breit: nichts liegt übereinander, Suchfeld nutzbar`, x.n > 8 && !x.o.length && x.s > 110, JSON.stringify(x));
    if (b === 412) await p.screenshot({ path: OUT + '/handy-tastatur.png' });
  }
  const hoch = await ev(() => $('#nav').getBoundingClientRect().height); await p.setViewportSize({ width: 844, height: 390 }); await w(400); check('Handy quer bleibt kompakt', await ev(h => $('#nav').getBoundingClientRect().height < h - 40, hoch), hoch + ' / ' + await ev(() => $('#nav').getBoundingClientRect().height));
  await p.setViewportSize({ width: 412, height: 839 }); await ev(() => $('#searchClose').click()); await w(300);

  // Karte
  await ev(() => { $('#cFront').innerHTML = '<h2>Vorn</h2>'; $('#cBack').innerHTML = '<h2>Hinten</h2>'; $('#cFlip').classList.remove('back'); $('#cardDlg').showModal(); }); await w(300);
  const sicht = () => ev(() => getComputedStyle($('#cFront')).visibility);
  check('Karte vorn sichtbar', await sicht() === 'visible'); await ev(() => $('#cFlip').classList.add('back')); await w(900);
  check('umgedreht ist die Vorderseite weg', await sicht() === 'hidden'); await ev(() => $('#cFlip').classList.remove('back')); await w(900);
  check('zurückgedreht wieder da', await sicht() === 'visible'); await ev(() => $('#cardDlg').close()); await w(500);

  // Lebenswerk
  await ev(() => openPerson(3894)); check('Lebenswerk da', await bis(() => document.querySelector('#zdPers [data-a="1"]'))); await w(600);
  await ev(() => document.querySelector('#zdPers [data-cact="zdgeh"][data-a="1"]').click()); await w(300);
  const h0 = await ev(() => $('#zdPers .zdi').offsetHeight), l = [];
  for (let i = 0; i < 6; i++) { l.push(await ev(() => [$('#zdPers .zdbi img')?.getAttribute('src'), $('#zdPers .zdi').offsetHeight])); await ev(() => document.querySelector('#zdPers [data-cact="zdgeh"][data-a="1"]').click()); await w(150); }
  check('Plakat wechselt mit, Höhe bleibt gleich', new Set(l.map(x => x[0]).filter(Boolean)).size >= 4 && l.every(x => x[1] === h0), JSON.stringify(l));
  await w(1200); await ev(() => $('#zdPers .zdi').scrollIntoView({ block: 'center' })); await w(300); await p.screenshot({ path: OUT + '/handy-lebenswerk.png' });
  await ev(() => $('#zdPers .zdbi').click()); check('Plakat öffnet den Titel', await bis(() => $('#detail').open));

  // Titel woanders
  await ev(() => { openDialogs().forEach(d => d.close()); }); await w(700); await ev(() => openDetail('movie', 597)); await bis(() => $('#dMx')); await ev(() => { $('#dMx').open = true; });
  check('„woanders“ da', await bis(() => document.querySelector('#dMx [data-mxti="auf"]'))); const z = () => ev(() => document.querySelectorAll('#dMx [data-mxti] .ttl > span').length), n0 = await z();
  await ev(() => document.querySelector('#dMx [data-mxti] button').click()); await w(300); const n1 = await z(); check('Knopf klappt auf', n1 > n0, n0 + '/' + n1);
  await ev(() => [...document.querySelectorAll('#dTabs [data-dtab]')].filter(b => b.offsetWidth).pop()?.click()); await w(500); await ev(() => document.querySelector('#dMx [data-mxti] .ttl').scrollIntoView({ block: 'center' })); await w(200); await p.screenshot({ path: OUT + '/handy-woanders.png' });
  await ev(() => document.querySelector('#dMx [data-mxti] .ttl span:last-child').click()); await w(300); check('Tipp auf die Liste klappt zu', await z() === n0);
  await ev(() => document.querySelector('#dMx [data-mxti] > b').click()); await w(300); check('Tipp auf die Überschrift klappt wieder auf', await z() === n1);
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
