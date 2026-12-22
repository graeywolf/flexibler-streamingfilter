// 📈 Serien-Kurve und 🟩 Folgen-Heatmap (gleiches Fenster, umschaltbar)
const fs = require('fs');
const { start, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  try {
    check('Serien-Kurve: standardmäßig aus', await p.evaluate(() => getComputedStyle(document.head).display !== 'x' && !!document.querySelector('#btnHide').textContent.includes('epcurve')));
    await p.evaluate(() => { state.opts.btns = { epcurve: true }; applyBtns(); });
    await p.evaluate(() => openDetail('tv', 1396)); await p.waitForTimeout(3000);
    check('Serien-Kurve: Knopf da', await p.evaluate(() => !!document.querySelector('[data-act="epcurve"]')));
    await p.evaluate(() => document.querySelector('[data-act="epcurve"]').click());
    await p.waitForSelector('#epSvg', { timeout: 60000 }).catch(() => {});
    const n = await p.evaluate(() => document.querySelectorAll('#epSvg circle').length);
    check('Serien-Kurve: ein Punkt pro bewerteter Folge', n >= 55, String(n));
    check('Serien-Kurve: Staffeln beschriftet', await p.evaluate(() => [...document.querySelectorAll('#epSvg text')].filter(t => /^S\d/.test(t.textContent)).length) >= 5);
    const c = await p.evaluate(() => { const b = document.querySelector('#epSvg circle[data-i="10"]').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
    await p.mouse.click(c[0], c[1]); await p.waitForTimeout(300);
    const info = await p.textContent('#epInfo');
    check('Serien-Kurve: Punkt antippen zeigt Folge', /S\dE\d+/.test(info), info.slice(0, 60));
    await p.screenshot({ path: OUT + '/series-curve.png' });
    await p.click('[data-epv="heat"]'); await p.waitForTimeout(300);
    check('Umschalten auf Heatmap', await p.evaluate(() => !!document.querySelector('#epBody .epgrid')));
    await p.click('[data-epv="curve"]'); await p.waitForTimeout(300);
    check('Zurück auf Kurve', await p.evaluate(() => !!document.querySelector('#epSvg')));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
