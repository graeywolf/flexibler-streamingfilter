// 🎲-Menü als ruhige Liste (nur Beispieldaten)
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v478-${n}.png`) });
  await w(1500);
  for (const [b, h] of [[412, 838], [360, 740], [360, 640]]) {
    await p.setViewportSize({ width: b, height: h }); await p.click('#btnRandom'); await w(1100); await shot('menue-' + b + '-' + h);
    const m = await ev(() => { const d = $('#decideDlg .dlg'), l = $$('#decideDlg [data-dec]'), r = l.map(x => x.getBoundingClientRect()); return { n: l.length, zu: d.scrollHeight - d.clientHeight, quer: d.scrollWidth - d.clientWidth, klein: Math.min(...r.map(x => x.height)), raus: r.some(x => x.left < 0 || x.right > innerWidth), text: $$('#decideDlg .wmg b, #decideDlg .wmg small').filter(x => x.scrollWidth > x.clientWidth + 1).map(x => x.textContent), ueber: $$('#decideDlg .wmg:not(.dec3) button').filter(x => x.querySelector('small').getBoundingClientRect().left + [...x.querySelectorAll('b,small')].reduce((a, y) => { const q = document.createRange(); q.selectNodeContents(y); return Math.max(a, q.getBoundingClientRect().width); }, 0) > x.querySelector('.pic').getBoundingClientRect().left).map(x => x.dataset.dec) }; });
    check(`${b}×${h}: 16 Einträge, nichts abgeschnitten, nichts seitlich`, m.n === 16 && !m.quer && !m.raus && !m.text.length && !m.ueber.length, JSON.stringify(m));
    check(`${b}×${h}: Zeilen gut zu treffen`, m.klein >= 41.5, String(m.klein));
    if (h > 700) check(`${b}×${h}: ohne Scrollen`, m.zu <= 1, String(m.zu));
    if (h === 740) { await p.mouse.click(5, 5); await w(600); check('Daneben tippen schließt', await ev(() => !$('#decideDlg').open)); await p.click('#btnRandom'); await w(900); }
    await ev(() => $('#decideDlg').close()); await w(300);
  }
  await p.setViewportSize({ width: 412, height: 838 });
  await ev(() => { state.opts.expFeel = false; state.opts.expStrm = false; openDecide(); }); await w(900);
  check('Ausgeschaltete Einträge fehlen ohne Lücke', await ev(() => { const g = $$('#decideDlg .wmg')[1]; return g.style.getPropertyValue('--k') === '7' && [...g.querySelectorAll('[data-dec]')].filter(x => x.offsetHeight).length === 7 && g.scrollHeight <= g.clientHeight + 1; })); await shot('weniger');
  await ev(() => { state.opts.expFeel = state.opts.expStrm = true; $('#decideDlg').close(); state.opts.accent = 'x'; document.documentElement.style.setProperty('--accent', '#f2a65a'); openDecide(); }); await w(900); await shot('orange');
  check('Keine Emojis im Menü', await ev(() => !/\p{Extended_Pictographic}/u.test($('#decideDlg .decide').textContent)));
  check('Mini-Bilder für Vorlesehilfen ausgeblendet', await ev(() => $$('#decideDlg .wmg svg').every(x => x.getAttribute('aria-hidden') === 'true')));
  await browser.close(); finish(errors);
})();
