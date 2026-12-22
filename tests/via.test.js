// 📡 Dienst im Klartext auf Kacheln, wenn 🆓 in der Leiste aktiv ist
const fs = require('fs');
const { start, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  try {
    await p.waitForFunction(() => (state.groups || []).length > 20, null, { timeout: 60000 });
    await p.evaluate(() => { const nf = state.groups.find(g => /^netflix$/i.test(g.name)); state.selected = [...freeGroups().flatMap(g => g.ids), ...(nf ? nf.ids : [])]; store.set('su_providers', state.selected); state.psel = {}; renderNav(); loadView(true); });
    await p.waitForFunction(() => document.querySelectorAll('#grid .card').length >= 10, null, { timeout: 60000 });
    await p.waitForTimeout(1500);
    check('ohne 🆓-Filter: keine 📡-Zeile', await p.evaluate(() => !document.querySelector('#grid .via')));
    await p.evaluate(() => document.querySelector('#provBar [data-gkey="__free"]').click());
    await p.waitForFunction(() => document.querySelectorAll('#grid .card').length >= 10, null, { timeout: 60000 });
    await p.waitForTimeout(3000);
    const r = await p.evaluate(() => { const c = [...document.querySelectorAll('#grid .card')]; return { n: c.length, via: c.filter(x => x.querySelector('.via')?.offsetHeight > 0).length, t: c.map(x => x.querySelector('.via')?.textContent).filter(Boolean).slice(0, 3).join(' | ') }; });
    check('mit 🆓-Filter: Kacheln nennen den Dienst', r.via >= r.n * .6, `${r.via}/${r.n} – ${r.t}`);
    await p.screenshot({ path: OUT + '/via.png' });
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
