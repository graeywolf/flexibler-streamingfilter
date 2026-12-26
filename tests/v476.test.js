// „Wie viele Schritte?“ mit Filmwelten
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v476-${n}.png`) }), wart = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  await p.setViewportSize({ width: 360, height: 740 }); await ev(() => openHop()); await p.click('.hopw summary'); await shot('wahl');
  check('Filmwelten stehen zur Auswahl, Regie-Beispiele nicht', await ev(() => { const t = $('.hopw').innerText; return /Marvel/.test(t) && /Star Wars/.test(t) && !/Nolan/.test(t); }));
  const such = async () => { await ev(() => { $('#hopOut').innerHTML = ''; $('#hopGo').click(); }); return wart(() => $('#hopOut .hopres')); }, kette = () => ev(() => $('#hopOut')._w.map(x => x.type + ':' + (x.title || x.name)).join(' > '));
  await p.click('[data-hw]:has-text("Marvel")'); await p.click('[data-hw]:has-text("Star Wars")'); await such(); await w(1800); let k = await kette();
  check('Marvel zu Star Wars: ein Schritt über eine Person', /^welt:Marvel > movie:.* > person:.* > (movie|tv):.* > welt:Star Wars$/.test(k) && await ev(() => /1 Schritt/.test($('.hopres').innerText)), k); await ev(() => $('#hopOut').scrollIntoView()); await w(300); await shot('welten');
  { const wer = () => ev(() => $('#hopOut')._w.filter(x => x.type === 'person').map(x => x.k).join()), alt = await wer(); await p.click('.hopx'); await wart(() => $('.hopohne')); const neu = await wer(); check('✕ streicht die Person und verbindet neu', neu && !neu.includes(alt), alt + ' → ' + neu); await shot('ohne');
    await p.click('.hopx'); await wart(() => $$('.hopohne button').length === 2); const drei = await wer(); check('zweite Person streichen', !drei.includes(alt) && !drei.includes(neu), drei); await p.click('.hopohne button'); await wart(() => $$('.hopohne button').length === 1 && $('.hopres')); check('↶ lässt die Person wieder zu', await wer() === alt); await ev(() => hopSet('A', hopSel.A)); check('neue Wahl räumt auf', await ev(() => !hopRaus.size)); }
  check('kein Seitenscrollen', await ev(() => $('#hopDlg').scrollWidth <= innerWidth));
  await ev(() => { hopSet('A', hopNode({ id: 1726, media_type: 'movie', title: 'Iron Man' })); hopSet('B', hopWelten().find(x => x.title === 'Marvel')); }); await such(); k = await kette(); check('Titel aus der Welt: direkt dabei', k === 'movie:Iron Man > welt:Marvel' && await ev(() => /Direkt dabei/.test($('.hopres').innerText)), k);
  await ev(() => { hopSet('A', hopNode({ id: 1245, media_type: 'person', name: 'Scarlett Johansson' })); }); await such(); k = await kette(); check('Person zur Welt', /^person:Scarlett Johansson > movie:.* > welt:Marvel$/.test(k), k);
  await ev(() => { hopSet('A', hopWelten().find(x => x.title === 'Marvel')); }); await such().catch(() => 0); check('zweimal dieselbe Welt', await wart(() => /dieselbe Filmwelt/.test($('#hopOut').innerText)));
  await ev(() => hopSet('B', null)); await p.fill('#hopB', 'Zurück in die Zukunft'); check('Suche bietet die Filmreihe an', await wart(() => /Zurück in die Zukunft\s*Filmwelt/.test($('#hopSugB').innerText)), await ev(() => $('#hopSugB').innerText.slice(0, 60)));
  await p.locator('#hopSugB [data-hs]', { hasText: 'Filmwelt' }).first().click(); await such(); k = await kette(); check('Reihe von TMDB als Ziel', /^welt:Marvel > .* > welt:Zurück in die Zukunft$/.test(k), k);
  await ev(() => { hopSet('A', null); hopSet('B', null); $('#hopA').value = 'marvel'; $('#hopB').value = 'Keanu Reeves'; }); await such(); k = await kette(); check('getippt ohne Auswahl: Name der Welt zählt', /^welt:Marvel > .* > person:Keanu Reeves$/.test(k), k);
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
