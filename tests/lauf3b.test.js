// Lauf 3, Experimente: 🔀 Türen im Pfad, ⚗️ Alchemie, 🪄 kleine Bewegungen, Meldung wegwischen, Reiterleiste
const fs = require('fs');
const { start, fresh, check, finish, swipe, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, ctx, page: p, errors } = await start();
  const head = () => p.evaluate(() => { const h = path.trail[path.trail.length - 1]; return h.kind + ':' + pathName(h); });
  try {
    // Reiterleiste
    await p.evaluate(() => document.querySelector('#tabs [data-view="stats"]').click()); await p.waitForTimeout(900);
    check('Reiter: aktiver Reiter im Bild', await p.evaluate(() => { const t = document.querySelector('#tabs').getBoundingClientRect(), b = document.querySelector('#tabs button.on').getBoundingClientRect(); return b.left >= t.left - 1 && b.right <= t.right + 1; }));
    await fresh(p);
    // Meldung wegwischen
    const box = async () => p.evaluate(() => { const r = document.querySelector('#toast').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await p.evaluate(() => { window.__u = 0; toastUndo('Test', () => window.__u++); }); await p.waitForTimeout(450); let b = await box();
    await swipe(ctx, p, b.x, b.y, 110);
    check('Meldung: Wegwischen schließt, löst ↶ nicht aus', await p.evaluate(() => !toastOpen() && window.__u === 0));
    await p.evaluate(() => toastUndo('Test', () => window.__u++)); await p.waitForTimeout(450); b = await box(); await swipe(ctx, p, b.x, b.y, 30);
    check('Meldung: kurzer Wisch federt zurück', await p.evaluate(() => toastOpen() && window.__u === 0 && !document.querySelector('#toast').style.translate));
    await p.click('#toast'); check('Meldung: Antippen = ↶', await p.evaluate(() => window.__u === 1));
    // Bewegungen
    await p.evaluate(() => { seen['movie:603'] = { type: 'movie', id: 603, title: 'Matrix', seenAt: Date.now(), rating: 0 }; openDetail('movie', 603); });
    await p.waitForSelector('#detail .stars span', { timeout: 30000 });
    const wave = () => p.evaluate(() => { const s = document.querySelectorAll('#detail .stars span'); s[3].click(); return [...s].filter(x => x.getAnimations().some(a => !(a instanceof CSSTransition))).length; });
    check('⭐ Sternenwelle: 4 Sterne hüpfen', await wave() === 4); await p.waitForTimeout(500);
    check('⭐ Abwählen ohne Welle', await wave() === 0);
    await p.evaluate(() => { state.opts.reduceMotion = true; }); check('⭐ „Bewegung reduzieren“ = keine Welle', await wave() === 0);
    await p.evaluate(() => { state.opts.reduceMotion = undefined; });
    await fresh(p);
    await p.evaluate(() => openDetail('tv', 1396)); await p.waitForSelector('#dProgBody .ep', { state: 'attached', timeout: 30000 });
    const ep = await p.evaluate(() => { const g = document.querySelector('#dProg'); dTabAuf(g); g.open = true; g.querySelectorAll('details').forEach(d => d.open = true); g.scrollIntoView(); state.opts.v_bis = 'clean'; markUpTo(1, 5);
      return [...document.querySelectorAll('#dProgBody .ep')].filter(x => x.getAnimations().some(a => !(a instanceof CSSTransition))).length; });
    check('✅ Folgen-Welle: nur die 5 neuen', ep === 5, String(ep));
    // 🔀 Türen
    await fresh(p);
    await p.evaluate(() => openPath({ kind: 't', type: 'movie', id: 335984, title: 'Blade Runner 2049', poster: null }));
    await p.waitForSelector('#pathDoors button', { timeout: 30000 });
    const doors = await p.evaluate(() => path.doors.map(x => x.sub + ':' + x.label)); check('🔀 Türen: Kamera, Musik, Thema, Studio, Zufall', ['Kamera:Roger Deakins', 'Musik:', 'Thema:', 'Studio:', 'Zufall:'].every(w => doors.some(d => d.startsWith(w))), doors.join(' | '));
    await p.waitForTimeout(1500); await p.screenshot({ path: OUT + '/l3-doors.png' });
    await p.click('#pathDoors button'); await p.waitForFunction(() => path.trail.length === 2 && path.trail[1].kids && !path.busy, null, { timeout: 30000 });
    check('🔀 Kamera-Tür: neue Titel des Kameramanns', await p.evaluate(() => path.trail[1].kids.length === 7 && path.trail[1].kids.every(k => k.kind === 't')), await head());
    await p.waitForTimeout(1500); await p.screenshot({ path: OUT + '/l3-doors2.png' });
    await p.evaluate(() => { const c = path.trail[1].kids[0]; return pathStep(SP.byId.get('t:' + keyOf(c.type, c.id))); });
    await p.waitForFunction(() => document.querySelectorAll('#pathDoors button').length > 1, null, { timeout: 30000 });
    check('🔀 benutzte Tür wird nicht nochmal angeboten', await p.evaluate(() => !path.doors.some(x => x.label === 'Roger Deakins')));
    await p.evaluate(() => { const i = path.doors.findIndex(x => x.sub === 'Thema'); return pathDoor(i < 0 ? 0 : i); }); await p.waitForTimeout(800);
    await p.evaluate(() => document.querySelector('[data-spa="pall"]').click()); await p.waitForSelector('#pathAll .pi', { timeout: 30000 });
    check('🔀 „Alle Titel“ hinter der Tür', await p.evaluate(() => path.allItems.length > 5 && path.allItems.every(x => x.kind === 't')));
    await p.evaluate(() => document.querySelector('[data-spa="crumb"][data-i="0"]').click()); await p.waitForTimeout(1200);
    check('🔀 zurück zum Anfang', await p.evaluate(() => path.trail.length === 1));
    await p.evaluate(() => pathDoor(path.doors.findIndex(x => x.rnd))); await p.waitForFunction(() => path.trail.length === 2, null, { timeout: 30000 });
    check('🔀 Zufallstür führt zu einem Titel', (await head()).startsWith('t:'), await head());
    await p.evaluate(() => { state.opts.expDoors = false; pathLinks(); }); check('🔀 Schalter aus = keine Türen', await p.evaluate(() => !document.querySelector('#pathDoors'))); await p.evaluate(() => { state.opts.expDoors = true; });
    // ⚗️ Alchemie
    await fresh(p); await p.evaluate(() => { state.opts.alchAnim = true; AL.force = 1; });
    await p.click('#btnRandom'); await p.waitForTimeout(300); await p.click('[data-dec="alch"]');
    for (const q of ['Matrix', 'Paddington']) { await p.fill('#alQ', q); await p.waitForFunction(q => AL.hits?.[0]?.title.includes(q), q, { timeout: 20000 }); await p.click('#alHits [data-i="0"]'); }
    check('⚗️ Kolben raucht und wartet aufs Antippen', await p.evaluate(() => $('#alPot').classList.contains('s2') && !!AL.go)); await p.waitForTimeout(2500); await p.click('#alPot'); await p.waitForTimeout(200); await p.screenshot({ path: OUT + '/k1.png' }); const tb = Date.now();
    await p.waitForSelector('#alBoom .kf-hit', { state: 'attached', timeout: 60000 }); check('💥 kurz nach dem Tippen knallt es', Date.now() - tb < 1200, (Date.now() - tb) + ' ms'); await p.screenshot({ path: OUT + '/k2.png' }); await p.waitForTimeout(150); await p.screenshot({ path: OUT + '/k3.png' });
    await p.waitForSelector('#alOut .card', { timeout: 60000 }); await p.waitForTimeout(130); await p.screenshot({ path: OUT + '/k4.png' }); await p.waitForTimeout(1300); check('💥 danach alles aufgeräumt', await p.evaluate(() => !$('#alBoom') && !!$('#alPot.s2')));
    await p.click('#alOut .card'); await p.waitForTimeout(500); check('⚗️ Ergebnis antippen öffnet den Titel', await p.evaluate(() => document.querySelector('#detail').open)); await p.evaluate(() => document.querySelector('#detail').close()); await p.waitForTimeout(400);
    await p.evaluate(() => { state.opts.alchAnim = false; });
    const res = () => p.evaluate(() => [...document.querySelectorAll('#alOut .card')].map(c => c.querySelector('.title').firstChild.textContent.trim() + ' [' + c.querySelector('.alwhy').textContent + ']'));
    const r1 = await res(); check('⚗️ 6–9 Ergebnisse, alle mit Begründung', r1.length >= 6 && r1.every(x => / \[.+\]$/.test(x)), '\n   ' + r1.join('\n   '));
    check('⚗️ Ausgangstitel nicht dabei', !r1.some(x => /^(Matrix|Paddington) \[/.test(x)));
    await p.screenshot({ path: OUT + '/l3-alch.png' });
    await p.click('[data-al="again"]'); await p.waitForFunction(o => { const c = document.querySelector('#alOut .card .title'); return c && c.firstChild.textContent.trim() !== o; }, r1[0].split(' [')[0], { timeout: 60000 });
    const r2 = await res(); check('⚗️ Neu mischen zeigt andere', r2.every(x => !r1.includes(x)), String(r2.length));
    const rep = await p.evaluate(async () => { const all = [...AL.shown]; let n = 0; for (let i = 0; i < 3; i++) { const b = new Set(AL.shown), was = AL.shown; await alchMix(1); if (AL.shown === was) n += [...document.querySelectorAll('#alOut .card')].filter(c => b.has(keyOf(c.dataset.type, Number(c.dataset.id)))).length; } return n; });
    check('⚗️ auch nach fünfmal Mischen keine Wiederholung', rep === 0, String(rep));
    const same = await p.evaluate(async () => { await alchMix(0); return [...document.querySelectorAll('#alOut .card .title')].map(c => c.firstChild.textContent.trim()).join(); });
    check('⚗️ gleiche Mischung = gleiches Ergebnis', same === r1.map(x => x.split(' [')[0]).join());
    for (const [a, b2] of [[['tv', 1396], ['movie', 120467]], [['movie', 348], ['movie', 509]], [['movie', 603], ['movie', 153]], [['tv', 1399], ['tv', 2316]]]) {
      const r = await p.evaluate(async ([a, b]) => { Object.assign(AL, { a: { type: a[0], id: a[1], title: '' }, b: { type: b[0], id: b[1], title: '' }, slot: null, res: null }); await alchMix(0); return 1; }, [a, b2]).then(res);
      check(`⚗️ ${a.join(' ')} × ${b2.join(' ')}`, r.length >= 6, '\n   ' + r.join('\n   '));
    }
    // 2 Merkmale je Titel
    const two = await p.evaluate(async () => { AL.force = 3; const o = []; for (const [a, b] of [[['movie', 603], ['movie', 116149]], [['tv', 1396], ['movie', 120467]], [['movie', 348], ['movie', 509]], [['movie', 603], ['movie', 153]], [['movie', 27205], ['movie', 862]], [['movie', 4347], ['tv', 66732]], [['movie', 597], ['movie', 550]]]) { Object.assign(AL, { a: { type: a[0], id: a[1], title: '' }, b: { type: b[0], id: b[1], title: '' }, slot: null, res: null }); const t = performance.now(); await alchMix(0); const w = [...document.querySelectorAll('#alOut .alwhy')], n = w.map(x => x.querySelectorAll('b').length); o.push({ n, ms: Math.round(performance.now() - t), ex: document.querySelector('#alOut .card .title')?.firstChild.textContent + ': ' + w[0]?.textContent }); if (o.length === 1) window.__h = document.querySelector('#alchBody').innerHTML; } document.querySelector('#alchBody').innerHTML = __h; state.opts.alchTwo = false; return o; });
    check('⚗️ 2 Merkmale: überall Treffer, je zwei zuerst', two.every(x => x.n.length >= 3 && x.n.every((v, i) => v >= 3 && (!i || x.n[i - 1] >= v))), '\n   ' + two.map(x => JSON.stringify(x)).join('\n   ')); if (!(await p.evaluate(() => document.querySelector('#alchDlg').open))) await p.evaluate(() => document.querySelector('#alchDlg').showModal()); await p.waitForTimeout(1500); await p.screenshot({ path: OUT + '/k5.png' });
    // 🎲 fallende Karten
    await fresh(p); await p.evaluate(() => openRandom()); await p.waitForSelector('#rndResult .card', { timeout: 60000 });
    check('🎲 Würfel zeigt Karten', await p.evaluate(() => document.querySelectorAll('#rndResult .card').length > 0));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
