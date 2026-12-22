// Lauf 4: Spur-Leiste, Teilen-Fänger, Szenen-Strom, OMDb-Zähler, Knöpfe ausblenden, nicht abgehakte Folgen, Karriere-Info
const fs = require('fs');
const { start, fresh, check, finish, OUT, BASE, PAGE } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  const top = () => p.evaluate(() => { const d = topDialog(); return d ? d.id + (d.id === 'detail' ? ' ' + detailKey : d.id === 'credDlg' ? ' ' + trailCred : '') : '-'; });
  const hold = async sel => { const b = await (await p.$(sel)).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.waitForTimeout(600); await p.mouse.up(); await p.waitForTimeout(500); };
  try {
    // 🍅 Zähler
    await p.evaluate(() => { state.opts.dev = true; saveOpts(); return openDetail('movie', 603); }); await p.waitForFunction(() => omdbUse().n === 1, null, { timeout: 20000 }); await p.waitForTimeout(400);
    check('🍅 Zähler: 1 Abfrage pro neuem Titel, über dem Fenster sichtbar', await p.evaluate(() => /🍅 1\/1000/.test(document.querySelector('#devHud').textContent) && document.querySelector('#devHud').closest('dialog')?.id === 'detail'), await p.textContent('#devHud'));
    // 🧵 Spur
    await p.evaluate(() => openPerson(6384)); await p.waitForSelector('#credBody .bio, #personGrid', { timeout: 20000 }); await p.evaluate(() => openDetail('movie', 245891)); await p.waitForTimeout(1500);
    await p.evaluate(() => { document.querySelector('#credDlg').close(); }); await p.waitForTimeout(200); await p.evaluate(() => openPerson(5293)); await p.waitForTimeout(1500);
    check('Vorbereitung', (await top()) === 'credDlg p:5293', await top()); await hold('#credDlg .dback'); await p.screenshot({ path: OUT + '/l4-spur.png' });
    const sp = await p.evaluate(() => [...document.querySelectorAll('#spur [data-sj]')].map(b => b.textContent.trim())); check('🧵 Lange auf ← zeigt den Weg, Fenster bleibt offen', sp.length >= 4 && (await top()) === 'credDlg p:5293', sp.join(' › '));
    await p.click('#spur [data-sj="0"]'); await p.waitForTimeout(900); check('🧵 Sprung zum ersten Titel', (await top()) === 'detail movie:603', await top());
    await p.goBack(); await p.waitForTimeout(600); check('🧵 danach führt Zurück aus dem Fenster', (await top()) === '-' && p.url().startsWith(BASE), await top());
    await p.evaluate(() => openDetail('movie', 603)); await p.waitForTimeout(900); await p.evaluate(() => openPerson(6384)); await p.waitForTimeout(1200); await p.evaluate(() => openPerson(2975)); await p.waitForTimeout(1200); await hold('#credDlg .dback');
    await p.click('#spur [data-sj="1"]'); await p.waitForTimeout(900); const a = await top(); await p.goBack(); await p.waitForTimeout(900); check('🧵 Sprung zur Mitte, Zurück geht einen Schritt', a === 'credDlg p:6384' && (await top()) === 'detail movie:603', a + ' → ' + await top());
    await hold('#detail .dback'); await p.click('#spur [data-sj="-1"]'); await p.waitForTimeout(600); check('🧵 Anfang schließt alles', (await top()) === '-');
    await p.evaluate(() => openDetail('movie', 603)); await p.waitForTimeout(900); await p.click('#detail .dback'); await p.waitForTimeout(500); check('🧵 kurzer Tipp auf ← wie immer', (await top()) === '-');
    // Knöpfe
    await fresh(p); const vis = q => p.evaluate(q => { const e = document.querySelector(q); return !!e && getComputedStyle(e).display !== 'none'; }, q);
    await p.evaluate(() => openDetail('tv', 1396)); await p.waitForSelector('[data-act="ephm"]', { timeout: 20000 }); check('Serien-Kurve aus, Heatmap da', !(await vis('[data-act="epcurve"]')) && await vis('[data-act="ephm"]'));
    await p.evaluate(() => { openSettings('#secTitle'); }); await p.waitForTimeout(500); await p.click('[data-btn="ensemble"]'); await p.waitForTimeout(100); await p.screenshot({ path: OUT + '/l4-btns.png' });
    check('Knopf ausblenden wirkt sofort', !(await vis('#detail [data-act="ensemble"]')) && await vis('#detail [data-act="path"]')); await fresh(p); check('… und bleibt nach Neustart', await p.evaluate(() => /ensemble/.test(document.querySelector('#btnHide').textContent)));
    // Karriere
    await p.evaluate(() => openPerson(6384)); await p.waitForSelector('[data-cact="career"]'); await p.click('[data-cact="career"]'); await p.waitForSelector('.career svg');
    check('📈 Karriere: Info direkt unter der Kurve', await p.evaluate(() => document.querySelector('.career svg').nextElementSibling.id === 'cInfo')); const c = await p.evaluate(() => { document.querySelector('.career').scrollIntoView({ block: 'center' }); const b = document.querySelector('.career circle').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await p.mouse.click(...c); await p.waitForTimeout(200); check('… mit „Öffnen“', /Öffnen/.test(await p.textContent('#cInfo'))); await p.screenshot({ path: OUT + '/l4-career.png' });
    // offene Folgen
    await fresh(p); await p.evaluate(() => { [[1396, 'Breaking Bad'], [66732, 'Stranger Things'], [87108, 'Chernobyl']].forEach(([id, t]) => seen['tv:' + id] = { type: 'tv', id, title: t, seenAt: 1, rating: 0 }); progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', eps: { 1: [1, 2, 3, 4, 5, 6, 7], 2: [1, 2] } }; progress['tv:87108'] = { type: 'tv', id: 87108, title: 'Chernobyl', eps: { 1: [1, 2, 3, 4, 5] } }; saveSeen(); saveProgress(); state.view = 'seen'; renderNav(); loadView(true); });
    check('☑ eingeklappt', await p.evaluate(() => !document.querySelector('#seenGap').hidden && !document.querySelector('#seenGap').open)); await p.click('#seenGap summary'); await p.waitForSelector('.gapr', { timeout: 30000 });
    const g = await p.evaluate(() => [...document.querySelectorAll('.gapr')].map(x => x.innerText.replace(/\s+/g, ' '))); check('☑ nur Serien mit Lücken, angefangene zuerst', g.length === 2 && /Breaking Bad 9 von 62 · offen: S2 \(11\)/.test(g[0]), g.join(' | ')); await p.screenshot({ path: OUT + '/l4-gap.png' });
    await p.click('.gapr [data-gap="all"]'); const all = await p.evaluate(() => progress['tv:1396'].eps[5]?.length); await p.click('#toast'); await p.waitForTimeout(200); check('☑ „alle ✓“ hakt ab, ↶ stellt genau wieder her', all === 16 && await p.evaluate(() => JSON.stringify(progress['tv:1396'].eps) === '{"1":[1,2,3,4,5,6,7],"2":[1,2]}'));
    // 🪝 Teilen
    const cases = [['', 'Schau dir „Dark“ auf Netflix an https://www.netflix.com/title/80100172?s=a', '', 'Dark'], ['', 'Hey, I\'m watching The Boys on Prime Video. Check it out now! https://watch.amazon.com/detail?gti=1', '', 'The Boys'], ['DUNE: PART TWO | Offizieller Trailer', 'https://youtu.be/Way9Dexny3w', '', 'DUNE: PART TWO'], ['Watch "Oppenheimer | Official Trailer" on YouTube', 'https://youtu.be/x', '', 'Oppenheimer'], ['', 'The Matrix (1999) https://boxd.it/2a1m', '', 'The Matrix'], ['', 'https://www.justwatch.com/de/Serie/haus-des-geldes', '', 'haus des geldes'], ['', 'Dark: Staffel 2', '', 'Dark'], ['', 'Dune – Part Two', '', 'Dune – Part Two'], ['Oppenheimer - Official Trailer', '', '', 'Oppenheimer'], ['', 'https://letterboxd.com/film/%E0%A4%A/', '', '%E0%A4%A']];
    const bad = await p.evaluate(cs => cs.map(([a, b, c, want]) => [want, shareParse(a, b, c).q[0]]).filter(([w, g]) => w !== g), cases); check('🪝 Teilen: Titel erkannt (angenommene Texte)', !bad.length, JSON.stringify(bad));
    const share = async q => { await p.goto(BASE + PAGE + '?' + new URLSearchParams(q)); };
    await share({ text: 'Schau dir „Dark“ auf Netflix an https://www.netflix.com/title/80100172' }); await p.waitForSelector('#qaRes .qai', { timeout: 30000 }); check('🪝 öffnet „Schnell merken“ mit Treffern, Adresse sauber', await p.evaluate(() => /Dark/.test(document.querySelector('#qaRes .qai').innerText) && !location.search)); await p.screenshot({ path: OUT + '/l4-share.png' });
    await share({ text: 'https://www.imdb.com/title/tt0133093/' }); await p.waitForFunction(() => document.querySelector('#detail').open && detailKey === 'movie:603', null, { timeout: 30000 }); check('🪝 IMDb-Link öffnet den Titel', true);
    await share({ text: 'https://youtu.be/abc' }); await p.waitForFunction(() => /nur ein Link/.test(document.querySelector('#qaRes').textContent), null, { timeout: 30000 }); check('🪝 nackter Link: freundlicher Hinweis', true);
    // 🧵 Pfad-Liste: ruhig
    await fresh(p); await p.evaluate(() => openPath({ kind: 't', type: 'movie', id: 603, title: 'Matrix', poster: null })); await p.waitForSelector('[data-spa="pall"]', { timeout: 30000 }); await p.waitForTimeout(1200); await p.click('[data-spa="pall"]'); await p.waitForSelector('#pathAll .pi', { timeout: 30000 });
    const hop = await p.evaluate(() => { const h = [...document.querySelectorAll('#pathAll .pi.hop')].map(e => getComputedStyle(e)).map(c => [parseFloat(c.animationDelay) + parseFloat(c.animationDuration), c.animationIterationCount]); return { n: h.length, max: Math.max(...h.map(x => x[0])), once: h.every(x => x[1] === '1'), arrows: /︿/.test(document.querySelector('#pathAll').textContent) }; });
    check('🧵 Pfad-Liste: keine Pfeile, wenige wippen einmal kurz', !hop.arrows && hop.once && hop.n > 0 && hop.n <= 4 && hop.max < 1, JSON.stringify(hop)); await p.waitForTimeout(900); await p.screenshot({ path: OUT + '/l4-path.png' });
    // 🌫 Strom
    await fresh(p); await p.click('#btnRandom'); await p.waitForTimeout(250); await p.click('[data-dec="strm"]'); await p.waitForSelector('#strmBox img.in', { timeout: 40000 }); await p.waitForTimeout(700); await p.screenshot({ path: OUT + '/l4-strom1.png' });
    check('🌫 Szene füllt den Bildschirm, kein Titel sichtbar', await p.evaluate(() => { const b = document.querySelector('#strmBox img').getBoundingClientRect(); return b.height >= innerHeight - 1 && b.width >= innerWidth && !document.querySelector('.stt').textContent; }));
    await p.mouse.move(180, 300); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.up(); await p.waitForTimeout(700); check('🌫 Halten lüftet den Titel', await p.evaluate(() => document.querySelector('.stt b').textContent === ST.l[0].it.title)); await p.screenshot({ path: OUT + '/l4-strom2.png' });
    for (let i = 1; i <= 9; i++) { await p.evaluate(i => { const b = document.querySelector('#strmBox'); b.scrollTo(0, b.clientHeight * i); }, i); await p.waitForTimeout(350); } await p.waitForTimeout(1500);
    const st = await p.evaluate(() => [ST.i, ST.l.length, new Set(ST.l.map(x => x.k)).size, document.querySelectorAll('#strmBox img').length]); check('🌫 endlos, nichts doppelt, Speicher begrenzt', st[0] === 9 && st[1] > 12 && st[1] === st[2] && st[3] <= 16, st.join('/'));
    await p.click('[data-st="open"]'); await p.waitForTimeout(1200); const k = await top(); await p.goBack(); await p.waitForTimeout(600); check('🌫 Titel öffnen und zurück in den Strom', k.startsWith('detail') && (await top()) === 'strmDlg' && await p.evaluate(() => ST.i === 9 && ST.l.length > 9), k + ' → ' + await top());
    await p.click('[data-st="mark"]'); check('🌫 Merken', await p.evaluate(() => !!watch[ST.l[9].k])); await p.evaluate(() => { watch[ST.l[9].k].lists = ['L']; }); await p.waitForTimeout(200); await p.click('[data-st="mark"]'); check('🌫 schon Gemerktes bleibt samt Liste', await p.evaluate(() => watch[ST.l[9].k]?.lists?.[0] === 'L'));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
