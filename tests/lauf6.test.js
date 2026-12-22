// Lauf 6: Bewegungs-Effekte, Farbsuche, Kinofoyer, TVmaze-Figurenbilder, Kartenbild selbst wählen
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
const SEEN = [['tv', 1396], ['movie', 603], ['movie', 155], ['movie', 27205]];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start({ seen: SEEN });
  const shot = n => p.screenshot({ path: OUT + '/' + n + '.png' }), wide = () => p.evaluate(() => { const d = topDialog() || document.documentElement; return d.scrollWidth - d.clientWidth; });
  try {
    // Bewegungen
    const g = await p.evaluate(async () => { document.querySelector('#typeSeg [data-type="tv"]').click(); const a = !!document.querySelector('#typeSeg .sgl'), t = state.type; await new Promise(r => setTimeout(r, 700)); return [a, t, !document.querySelector('.sgl, .segrun')]; });
    check('🎚 Markierung gleitet und räumt auf', g[0] && g[1] === 'tv' && g[2], g.join());
    const ink = await p.evaluate(async () => { const id = document.querySelector('#cats [data-cat]').dataset.cat; document.querySelector('#cats [data-cat]').click(); const a = !!document.querySelector('.inkrun'); await new Promise(r => setTimeout(r, 800)); return a && !document.querySelector('.inkrun') && state.gsel[id] === 1; });
    check('🖋 Kategorie-Farbe breitet sich aus', ink);
    const rl = await p.evaluate(async () => { watch['movie:1'] = { type: 'movie', id: 1, title: 'x' }; updateCounts(); await new Promise(r => setTimeout(r, 900)); for (let i = 2; i < 10; i++) watch['movie:' + i] = { type: 'movie', id: i, title: 'x' }; updateCounts(); const e = document.querySelector('#cntWatch'), a = !!e.querySelector('.rlc'), t = e.textContent; await new Promise(r => setTimeout(r, 1100)); return [a, t, e.innerHTML]; });
    check('🔢 Zähler rollt, Text stimmt sofort', rl[0] && rl[1] === '(9)' && rl[2] === '(9)', rl.join(' | '));
    const u = await p.evaluate(async () => { const d = document.querySelector('#decideDlg'); d.showModal(); delete watch['movie:9']; updateCounts(); const a = document.querySelector('#cntWatch').innerHTML; d.close(); await new Promise(r => setTimeout(r, 160)); const b = !!document.querySelector('#cntWatch .rlc'); await new Promise(r => setTimeout(r, 1000)); return [a, b, document.querySelector('#cntWatch').innerHTML]; });
    check('🔢 unter einem Fenster erst nach dem Schließen', u[0] === '(8)' && u[1] && u[2] === '(8)', u.join(' | '));
    const fsk = await p.evaluate(async () => { const b = document.querySelector('#optFsk'); for (let i = 0; i < 4; i++) { b.click(); await new Promise(r => setTimeout(r, 90)); } await new Promise(r => setTimeout(r, 800)); return [state.opts.fsk, b.innerHTML]; });
    check('🔢 FSK schnell getippt', fsk[0] === 16 && fsk[1] === 'FSK 16', fsk.join(' | '));
    const lay = await p.evaluate(async () => { const b = document.querySelector('#btnLayout'), a = b.querySelector('svg').classList.contains('g'); b.click(); await new Promise(r => setTimeout(r, 600)); const w = getComputedStyle(b.querySelector('rect')).width, z = b.querySelector('svg').classList.contains('g'); const n = document.querySelectorAll('#btnLayout svg').length; b.click(); return [a, z, w, n]; });
    check('▦ Listen-Symbol wechselt', lay[0] !== lay[1] && lay[2] === '8px' && lay[3] === 1, lay.join());
    await fresh(p); await p.waitForTimeout(500); await p.evaluate(() => { state.gsel = {}; state.type = 'all'; state.opts.fsk = null; delete watch['movie:348']; renderNav(); loadView(true); openDetail('movie', 348); }); await p.waitForSelector('#detail [data-act="watch"]'); await p.waitForTimeout(1200);
    await p.evaluate(() => document.querySelector('#detail [data-act="watch"]').click()); await p.waitForTimeout(150); check('🎞 Poster fliegt beim Merken', await p.evaluate(() => !!document.querySelector('.flym'))); await shot('l6-flug');
    await p.waitForTimeout(1600); check('🎞 … und räumt auf', await p.evaluate(() => !!watch['movie:348'] && !document.querySelector('.flym, .sprk')));
    await fresh(p); const ring = await p.evaluate(async () => { document.querySelector('#newsDlg').showModal(); const b = document.querySelector('#newsCheck'), w = b.offsetWidth, end = ringBtn(b); await new Promise(r => setTimeout(r, 500)); const s = b.offsetWidth; end(); await new Promise(r => setTimeout(r, 1700)); const out = [w, s, b.offsetHeight, b.offsetWidth, b.innerHTML, b.className]; document.querySelector('#newsDlg').close(); return out; });
    check('⭕ Knopf wird Kreis und wieder Knopf', ring[1] <= ring[2] + 2 && ring[3] === ring[0] && ring[4] === 'Jetzt prüfen' && !ring[5], ring.join(' | '));
    check('Bewegung reduzieren schaltet alles ab', await p.evaluate(() => { state.opts.reduceMotion = true; document.querySelector('#typeSeg [data-type="movie"]').click(); const a = !document.querySelector('.sgl'); state.opts.reduceMotion = undefined; return a && state.type === 'movie'; }));
    // Farbsuche
    await p.waitForTimeout(1300); await fresh(p); await p.click('#btnRandom'); await p.waitForTimeout(700); await shot('l6-menue'); await p.click('[data-dec="col"]');
    await p.waitForFunction(() => CQ.pool.size > 60 && !CQ.busy, null, { timeout: 90000 }); await p.waitForTimeout(1500); await shot('l6-farbe-blau');
    check('🎨 passt in die Breite', (await wide()) <= 0);
    const ids = () => p.evaluate(() => [...document.querySelectorAll('.cqp')].slice(0, 6).map(b => b.dataset.ck).join());
    const blue = await ids(); const set = v => p.evaluate(v => { const h = document.querySelector('#cqHue'); h.value = v; h.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await set(0); await p.waitForTimeout(1500); await shot('l6-farbe-rot'); const red = await ids(); check('🎨 andere Farbe, andere Poster', red && red !== blue);
    await set(45); await p.waitForTimeout(1500); await shot('l6-farbe-gelb');
    check('🎨 Rot-Anteil vorne höher', await p.evaluate(() => { CQ.hue = 0; CQ.mode = ''; const s = [...CQ.pool.values()].map(z => cqScore(z.mix)).sort((a, b) => b - a); return s[0] > s[Math.floor(s.length / 2)] + 5; }));
    await set(0); await p.click('#cqFine summary'); await p.waitForTimeout(300); await p.click('[data-px="26"]'); await p.waitForTimeout(1500); await shot('l6-farbe-fein'); const dk = await ids(); check('🎨 dunkles Rot: anderes Ergebnis, passt in die Breite', dk !== red && (await wide()) <= 0 && (await p.textContent('#cqName')) === 'Dunkles Rot', String(dk));
    await p.click('[data-px="8"]'); await p.waitForTimeout(1000); await shot('l6-farbe-fein2'); check('🎨 kräftiges Rot anders als dunkles', (await ids()) !== dk); await p.click('#cqReset'); await p.waitForTimeout(400); check('🎨 zurücksetzen = wieder alle Töne', (await ids()) === red);
    await p.click('#cqFine summary');
    await p.click('[data-cq="dark"]'); await p.waitForTimeout(800); check('🎨 dunkel', (await p.textContent('#cqName')) === 'Dunkel');
    await p.click('.cqp'); await p.waitForTimeout(700); check('🎨 Poster öffnet den Titel', await p.evaluate(() => topDialog().id === 'detail')); await p.goBack(); await p.waitForTimeout(600); check('🎨 zurück zur Farbsuche', await p.evaluate(() => topDialog()?.id === 'colDlg'));
    const n0 = await p.evaluate(() => CQ.pool.size); await p.evaluate(() => document.querySelector('#cqMore').click()); await p.waitForFunction(() => !CQ.busy, null, { timeout: 60000 }); check('🎨 mehr mischen', await p.evaluate(n => CQ.pool.size > n, n0));
    // Kinofoyer
    await p.evaluate(() => { localStorage[Object.keys(localStorage).find(k => /_lastver$/.test(k))] = VERSION; }); await p.waitForTimeout(1300); await p.goto('about:blank'); await p.goto((process.env.BASE || 'http://localhost:8769/') + (process.env.PAGE || 'index.html'));
    await p.waitForSelector('#foyDlg[open]', { timeout: 20000 }); check('🏛 Foyer beim Öffnen', true); await p.waitForSelector('#grid .card', { timeout: 60000 }); check('🏛 dahinter lädt Entdecken', true);
    await p.mouse.click(200, 700); await p.waitForTimeout(700); check('🏛 ein Tipp und es ist weg', await p.evaluate(() => !topDialog() && state.view === 'discover'));
    for (const [n, d] of [['morgen', '2026-04-20T08:00'], ['mittag', '2026-07-10T14:00'], ['abend', '2026-10-20T19:00'], ['nacht', '2026-12-20T23:00']]) {
      await p.evaluate(d => openFoyer(new Date(d)), d); await p.waitForTimeout(700); await shot('l6-foyer-' + n);
      if (n === 'morgen') check('🏛 passt auf den Schirm', (await wide()) <= 0);
      for (const i of n === 'nacht' ? [0, 1, 2] : [1]) { await p.click(`[data-fd="${i}"]`); if (i === 1 && n === 'nacht') { await p.waitForTimeout(280); await shot('l6-foyer-tuer'); } await p.waitForSelector('.froom .actions', { timeout: 40000 }); const c = await p.evaluate(() => document.querySelectorAll('.froom .card').length); check(`🏛 ${n}, Tür ${i + 1}: Vorschläge`, c >= 3, String(c)); if (i === 1 && n === 'nacht') { await p.waitForTimeout(1500); await shot('l6-foyer-raum'); } if (n === 'mittag') { await p.click('.froom .card'); await p.waitForTimeout(900); const a = await p.evaluate(() => topDialog().id); await p.goBack(); await p.waitForTimeout(700); check('🏛 Titel öffnen und zurück in den Raum', a === 'detail' && await p.evaluate(() => topDialog()?.id === 'foyDlg' && !!document.querySelector('.froom'))); } await p.click('[data-fback]'); await p.waitForTimeout(700); }
      await p.mouse.click(200, 700); await p.waitForTimeout(1200);
    }
    await p.evaluate(() => openFoyer()); await p.waitForTimeout(300); await p.click('[data-foff]'); await p.waitForTimeout(1300); await p.goto('about:blank'); await p.goto((process.env.BASE || 'http://localhost:8769/') + (process.env.PAGE || 'index.html')); await p.waitForSelector('#grid .card', { timeout: 60000 }); check('🏛 abgeschaltet bleibt aus', await p.evaluate(() => !topDialog()));
    // Zurück mit dem Foyer darunter, niedriger Bildschirm
    await p.evaluate(() => { openFoyer(); openDetail('movie', 603); }); await p.waitForTimeout(900); await p.evaluate(() => openDetail('movie', 155)); await p.waitForTimeout(900); await p.goBack(); await p.waitForTimeout(900);
    check('🏛 Zurück geht Titel für Titel', await p.evaluate(() => topDialog()?.id === 'detail' && detailKey === 'movie:603'), await p.evaluate(() => topDialog()?.id + ' ' + detailKey)); await p.goBack(); await p.waitForTimeout(700); check('🏛 … und dann ins Foyer', await p.evaluate(() => topDialog()?.id === 'foyDlg'));
    const vp = p.viewportSize(); for (const h of [640, 560]) { await p.setViewportSize({ width: 360, height: h }); await p.waitForTimeout(300); const g = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); return [r('.fsign').top - r('.fsky').bottom, r('.fdoors').top - r('.fsign').bottom].map(Math.round); }); check('🏛 nichts überlappt bei 360×' + h, g[0] >= 0 && g[1] >= 0, g.join()); if (h === 560) await shot('l6-foyer-klein'); } await p.setViewportSize(vp); await p.evaluate(() => document.querySelector('#foyDlg').close()); await p.waitForTimeout(1200);
    // Kaputte Bildauswahl aus einer Sicherung
    await p.evaluate(() => { const k = Object.keys(localStorage).find(x => /_opts$/.test(x)).slice(0, 3); localStorage[k + 'cardpick'] = JSON.stringify({ a: null, b: { t: 'x' }, c: { p: "x');position:fixed" }, d: { p: 'https://example.com/x.jpg' }, e: { p: '/gut.jpg', m: 'w', t: 'T', n: 'N', ch: 'C' } }); }); await fresh(p);
    check('🖼 ungültige Einträge fallen weg, Einstellungen öffnen', await p.evaluate(() => { openSettings('#secCards'); const ok = topDialog().id === 'settings' && Object.keys(cardPick).join() === 'e'; cardPick = {}; store.set(Object.keys(localStorage).find(x => /_cardpick$/.test(x)), {}); return ok; })); await p.waitForTimeout(500);
    // Wer ist wann dabei: Figur immer sichtbar
    await fresh(p); await p.evaluate(() => openDetail('tv', 1416)); await p.waitForSelector('[data-act="who"]', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(1500); await p.evaluate(() => document.querySelector('[data-act="who"]').click()); await p.waitForSelector('#whoBody .w2 b', { timeout: 60000 }); await p.waitForTimeout(1200);
    await p.evaluate(() => document.querySelector('#whoBody .wgrid').scrollIntoView()); await p.waitForTimeout(600); await shot('l6-wer'); check('📺 Figur steht in jeder Zeile sichtbar', await p.evaluate(() => [...document.querySelectorAll('#whoBody .w2')].every(x => { const b = x.querySelector('b').getBoundingClientRect(), z = x.parentElement.getBoundingClientRect(); return b.height > 10 && b.bottom <= z.bottom + 1 && b.right <= z.right + 1; })));
    // TVmaze + Bildauswahl
    await fresh(p); await p.evaluate(() => { state.view = 'people'; state.pcards = true; renderNav(); loadView(true); }); await p.waitForFunction(() => cardList().some(c => c.k === 'tv:1396' && /Cranston/.test(c.name)), null, { timeout: 90000 });
    await p.evaluate(() => { cardShown = cardList(); return openCard(cardShown.findIndex(c => c.k === 'tv:1396' && /Cranston/.test(c.name))); }); await p.waitForFunction(() => cardTvm(cardShown[cardCur]), null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(1200);
    const tv = await p.evaluate(() => { const c = cardShown[cardCur]; return [cardTvm(c), cardPic(c).p, document.querySelector('.csrc')?.href, cardWd['m' + c.k]?.l.length]; });
    check('📺 TVmaze-Bild gefunden', /static\.tvmaze\.com/.test(tv[0]), tv.join(' | ')); await shot('l6-karte');
    await p.click('#cImg'); await p.waitForTimeout(300); await p.evaluate(() => { const c = cardShown[cardCur], l = cardCands(c); cardPick[c.id] = { p: l[(l.findIndex(x => x.p === cardTvm(c)) - 1 + l.length) % l.length].p, m: 'w', t: 'x', n: 'x', ch: 'x', k: c.k, at: 1 }; }); await p.click('[data-pk="1"]'); await p.waitForTimeout(1200); await shot('l6-karte-wahl');
    check('🖼 gewähltes Bild zu sehen, Quelle genannt', await p.evaluate(() => /tvmaze/.test(cardPic(cardShown[cardCur]).p) && !!document.querySelector('.csrc[href*="tvmaze"]'))); check('🖼 passt in die Breite', (await wide()) <= 0);
    const l0 = await p.evaluate(() => cardPic(cardShown[cardCur]).p); await p.click('[data-pk="1"]'); await p.waitForTimeout(900); check('🖼 › zeigt ein anderes Bild', await p.evaluate(o => cardPic(cardShown[cardCur]).p !== o && Object.keys(cardPick).length === 1, l0));
    const ex = JSON.parse(await p.evaluate(() => cardPickText())); check('🖼 Export: Titel, Person, Figur, Bild', ex.bilder.length === 1 && /Cranston/.test(ex.bilder[0].person) && ex.bilder[0].titel && ex.bilder[0].figur && ex.bilder[0].bild, JSON.stringify(ex.bilder[0]));
    await p.click('[data-pk="ok"]'); await p.click('#cClose'); await p.waitForTimeout(500); await p.evaluate(() => { openSettings('#secCards'); document.querySelector('#cpBox').open = true; }); await p.waitForTimeout(1200); await shot('l6-liste'); check('🖼 Liste in den Einstellungen', await p.evaluate(() => document.querySelectorAll('.cpl').length === 1)); check('🖼 Einstellungen passen', (await wide()) <= 0);
    await p.click('[data-cpx]'); check('🖼 ✕ nimmt zurück', await p.evaluate(() => !Object.keys(cardPick).length));
    await p.click('#optCardImg'); await p.click('#optTvm'); await p.waitForTimeout(200); await p.evaluate(() => { document.querySelector('#settings').close(); openCard(cardCur); }); await p.waitForTimeout(600);
    check('🖼📺 beides abschaltbar', await p.evaluate(() => document.querySelector('#cImg').hidden && !/tvmaze/.test(cardPic(cardShown[cardCur]).p)));
  } catch (e) { check('Ablauf', false, e.message.split('\n').slice(0, 3).join(' ')); await shot('l6-fehler').catch(() => {}); }
  finish(errors); await browser.close();
})();
