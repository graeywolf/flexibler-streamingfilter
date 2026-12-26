// Zeichen im Titel-Fenster: Abspannszene, wahre Geschichte
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); p.setDefaultTimeout(25000); await p.setViewportSize({ width: 360, height: 740 });
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const zeig = async (t, id) => { await ev(([t, id]) => openDetail(t, id), [t, id]); await p.waitForFunction(k => detailKey === k && detailCache.get(k) && document.querySelector('#dRatings'), t + ':' + id); await p.waitForTimeout(1500); return ev(() => [...document.querySelectorAll('#dRatings .zei')].map(x => x.className + '|' + x.dataset.help)); };
  const a = await zeig('movie', 24428); check('Avengers: Szene nach dem Abspann', a.length === 1 && /ja\|Sitzen bleiben/.test(a[0]), a.join()); await p.locator('#detail').screenshot({ path: 'tests/out/zei-a.png' });
  const b = await zeig('movie', 13); check('Ohne Eintrag: grau mit Erklärung', b.length === 1 && /offen\|.*keine eingetragen/.test(b[0]), b.join());
  await p.click('#dRatings .zei'); check('Antippen erklärt', await p.waitForFunction(() => [...document.querySelectorAll('*')].some(x => !x.children.length && /keine eingetragen/.test(x.textContent)), null, { timeout: 4000 }).then(() => true, () => false));
  const c = await zeig('movie', 424); check('Schindlers Liste: wahre Geschichte', c.some(x => /wahren Geschichte/.test(x)), c.join()); await p.locator('#detail').screenshot({ path: 'tests/out/zei-c.png' });
  const d = await zeig('tv', 1396); check('Serie: kein Abspann-Zeichen', !d.some(x => /Abspann/.test(x)), d.join()); check('Serie: „abgeschlossen“ steht oben', await ev(() => !!document.querySelector('#detail .stt.end'))); await p.locator('#detail').screenshot({ path: 'tests/out/zei-d.png' });
  check('Kein seitliches Scrollen', await ev(() => document.querySelector('#detailBody').scrollWidth <= document.querySelector('#detailBody').clientWidth + 1));
  await ev(() => { state.opts.zei = false; }); check('Abschaltbar', !(await zeig('movie', 24428)).length); await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
