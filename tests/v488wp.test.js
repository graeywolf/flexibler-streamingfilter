// Dienstauswahl im Abo-Check, Optimierer mit +, Glocke, Lieblingsbild
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); p.setDefaultTimeout(25000); await p.setViewportSize({ width: 360, height: 740 });
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'worth'; renderNav(); loadView(true); });
  const l = await ev(() => wpListe().map(([n, g]) => [n, g.map(x => x.name)])), alle = l.flatMap(x => x[1]);
  check('HBO Max steht unter Beliebt', l[0][0] === 'Beliebt' && l[0][1].includes('HBO Max'), l[0][1].join(', '));
  check('Kein Dienst wird abgeschnitten', await ev(n => n === state.groups.filter(g => !SHOP.test(g.name) || selectedGroups().includes(g)).length, alle.length), String(alle.length)); check('Keiner doppelt', new Set(alle).size === alle.length);
  await p.click('#wpBtn'); await p.fill('#wpQ', 'hbo'); const t = await ev(() => [...document.querySelectorAll('#wpL [data-wp] span')].map(x => x.textContent)); check('Suche findet HBO Max und den Channel', t.length >= 2 && t.every(x => /hbo/i.test(x)), t.join(', '));
  await p.fill('#wpQ', 'qqqq'); check('Nichts gefunden: Hinweis', await ev(() => !!document.querySelector('#wpL .help'))); await p.fill('#wpQ', 'mubi'); await p.click('#wpL [data-wp]');
  check('Auswahl übernommen, Fenster zu', await ev(() => !document.querySelector('#wpDlg').open && /MUBI/i.test(groupByKey(state.opts.worthProv).name) && document.querySelector('#worthProv').value === state.opts.worthProv && /MUBI/i.test(document.querySelector('#wpBtn').textContent)));
  check('Kein seitliches Scrollen', await ev(() => document.documentElement.scrollWidth <= innerWidth));
  await ev(() => { [603, 155, 27205, 157336, 550].forEach(id => watch['movie:' + id] = { type: 'movie', id, title: 'T' + id, added: 1 }); saveWatch(); openOpti(); }); await p.waitForSelector('[data-opplus]'); const n0 = await p.locator('#optPick [data-op]').count(); const neu = await ev(() => { const da = [...document.querySelectorAll('#optPick [data-op]')].map(b => b.title); return wpListe().flatMap(x => x[1]).find(g => /arte|3sat|Joyn$/i.test(g.name) && !da.includes(g.name)).name; });
  await p.click('[data-opplus]'); await p.fill('#wpQ', neu); await p.click('#wpL [data-wp]'); check('Optimierer: + nimmt jeden Dienst dazu', await ev(n => document.querySelector(`#optPick [data-op][title="${n}"]`)?.getAttribute('aria-pressed') === 'true' && document.querySelector('#optSay').textContent.includes(n), neu) && await p.locator('#optPick [data-op]').count() === n0 + 1, neu);
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.opts.reduceMotion = false; bellRun(0); }); check('Glocke wird beim Klingeln gelb', await ev(() => document.querySelector('#btnNews .bell').getAnimations().some(a => a.effect.getKeyframes().some(k => k.color))));
  await ev(() => { state.opts.raumAlles = true; seen['movie:603'] = { type: 'movie', id: 603, title: 'Matrix', poster: '/p96dm7sCMn4VYAStA6siNz30G1r.jpg', rating: 5, seenAt: 1 }; store.set('su_pflanze', { s: 0, e: 0, m: 800 }); state.opts.fx_roomgeh = false; GO.raum(); renderNav(); loadView(true); }); await p.waitForSelector('.rahm');
  check('Lieblingsbild auch im Urwald sichtbar', await p.waitForFunction(() => { const r = document.querySelector('.rahm').getBoundingClientRect(); return document.elementFromPoint(r.x + r.width * .4, r.y + r.height * .7)?.closest('.rahm'); }, null, { timeout: 8000 }).then(() => true, () => false));
  await p.locator('.room').first().screenshot({ path: 'tests/out/wp-urwald.png' }); await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
