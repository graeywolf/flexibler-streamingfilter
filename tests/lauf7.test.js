// Lauf 7: Duell mit Vorauswahl, Szenen-Strom (gesehen, ganzes Bild), Universum mit allen Titeln
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, ctx, page: p, errors } = await start({ seen: [['tv', 1396], ['movie', 603]] });
  const shot = n => p.screenshot({ path: OUT + '/' + n + '.png' });
  try {
    await p.evaluate(async () => {
      lists = [{ id: 'l1', name: 'Wochenende' }]; store.set('su_lists', lists);
      for (const [t, i, l] of [['movie', 129], ['movie', 128], ['movie', 372058], ['movie', 4935], ['movie', 694, 1], ['movie', 348, 1], ['movie', 539, 1], ['movie', 27205], ['movie', 155], ['movie', 680], ['movie', 13], ['tv', 1429]]) { const r = await tmdb(`/${t}/${i}`, { language: LANG }); watch[t + ':' + i] = { ...record(norm(r, t)), added: 1, ...(l ? { lists: ['l1'] } : {}) }; }
      saveWatch(); state.opts.duelMine = false; saveOpts(); openDuel();
    });
    await p.waitForSelector('[data-dg="🎌 Anime"]', { timeout: 40000 }); await p.waitForTimeout(400); await shot('l7-duell');
    const info = () => p.evaluate(() => document.querySelector('#duelInfo').textContent);
    check('⚔️ ganze Merkliste', /^12 Titel/.test(await info()), await info());
    await p.click('[data-dg="🎌 Anime"]'); check('⚔️ nur Anime', /^5 Titel/.test(await info()), await info());
    await p.click('[data-dg=""]'); await p.click('[data-dl="l1"]'); check('⚔️ nur eigene Merkliste', /^3 Titel/.test(await info()), await info());
    await p.click('[data-dl=""]'); await p.click('[data-dn="4"]'); check('⚔️ Teilnehmerzahl', /4 davon werden ausgelost/.test(await info()), await info());
    check('⚔️ ohne seitliches Scrollen', await p.evaluate(() => { const d = document.querySelector('#duelDlg'); return d.scrollWidth <= d.clientWidth; }));
    await p.click('[data-dg="🎌 Anime"]'); await p.click('#duelStart'); await p.waitForSelector('.dc'); check('⚔️ startet im Halbfinale, nur Anime', await p.evaluate(() => /Halbfinale/.test(document.querySelector('.duelhead').textContent) && duel.round.length === 4 && duel.round.every(x => [129, 128, 372058, 4935, 1429].includes(x.w.id))));
    await fresh(p); await p.evaluate(() => openDuel()); await p.waitForSelector('[data-dg="🎌 Anime"].on', { timeout: 40000 }); check('⚔️ Auswahl bleibt gemerkt', /^5 Titel/.test(await info()), await info());

    // Szenen-Strom
    await fresh(p); await p.evaluate(() => { state.opts.strmFly = false; openStrm(); }); await p.waitForSelector('#strmBox img.in', { timeout: 40000 }); await p.waitForTimeout(800); await shot('l7-strom');
    const im = () => p.evaluate(() => { const r = document.querySelector('#strmBox section img').getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round); });
    const W = await p.evaluate(() => [innerWidth, innerHeight]);
    check('🌫 Reihenfolge: gesehen über lüften', (await p.evaluate(() => [...document.querySelectorAll('.stbtn button')].map(b => b.dataset.st).join())) === 'seen,tell,mark,open');
    await p.click('#strmFull'); await p.waitForTimeout(400); let r = await im(); await shot('l7-strom-ganz'); check('🌫 ganzes Bild sichtbar, mittig', Math.abs(r[2] - W[0]) <= 1 && r[0] === 0 && r[1] > 100 && Math.abs(r[1] * 2 + r[3] - W[1]) <= 3, r.join());
    await p.click('#strmFull'); await p.waitForTimeout(400); r = await im(); await shot('l7-strom-quer'); check('🌫 quer über den ganzen Schirm', r[3] >= W[1] - 2 && r[0] >= -1 && r[2] <= W[0] + 1, r.join());
    await p.click('#strmFull'); await p.waitForTimeout(400); r = await im(); check('🌫 wieder groß', r[3] >= W[1] - 1 && r[2] > W[0], r.join());
    const cdp = await ctx.newCDPSession(p), tt = (type, a) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: a.map(([x, y], id) => ({ x, y, id })) });
    await tt('touchStart', [[100, 300], [300, 500]]); for (let i = 1; i <= 8; i++) await tt('touchMove', [[100 + i * 6, 300 + i * 6], [300 - i * 6, 500 - i * 6]]); await tt('touchEnd', []); await p.waitForTimeout(300);
    const z = await p.evaluate(() => [ST.z, ST.i || 0]); check('🌫 zwei Finger verkleinern stufenlos', z[0] > .05 && z[0] < .8 && z[1] === 0, z.join());
    await p.evaluate(() => strmZoom(1)); await p.touchscreen.tap(150, 300); await p.waitForTimeout(90); await p.touchscreen.tap(150, 300); await p.waitForTimeout(300); check('🌫 Doppeltipp = ganzes Bild', await p.evaluate(() => ST.z === 0 && !ST.rot && state.opts.strmZ === 0));
    const k = await p.evaluate(() => strmCur().k); await p.evaluate(k => { watch[k] = { ...record(strmCur().it), added: 5 }; }, k);
    await p.click('[data-st="seen"]'); await p.waitForTimeout(150); check('🌫 👁 trägt nach und blinzelt', await p.evaluate(k => !!seen[k] && !seen[k].seenAt && !watch[k] && !!document.querySelector('.stbtn .ic.blink') && document.querySelector('[data-st="seen"]').classList.contains('on'), k)); await p.waitForTimeout(700); await shot('l7-strom-gesehen'); check('🌫 langer Titel bricht um', await p.evaluate(() => { const e = document.querySelector('#strmBox .stt.on b'); e.textContent = 'Ein ziemlich langer Titel, der niemals in eine Zeile passt'; return e.scrollWidth <= e.clientWidth && e.offsetHeight > 40; }));
    await p.evaluate(() => document.querySelector('#toast').click()); check('🌫 ↶ stellt alles wieder her', await p.evaluate(k => !seen[k] && watch[k]?.added === 5 && !document.querySelector('[data-st="seen"]').classList.contains('on'), k));
    await p.setViewportSize({ width: 360, height: 600 }); await p.waitForTimeout(500); await p.evaluate(() => { document.querySelector('#strmDlg .sthint').hidden = false; }); await shot('l7-strom-klein'); check('🌫 kleiner Schirm: Knöpfe frei', await p.evaluate(() => { const a = document.querySelector('.stbtn').getBoundingClientRect(), b = document.querySelector('.sttop').getBoundingClientRect(), h = document.querySelector('.sthint').getBoundingClientRect(), f = document.querySelector('#strmFull').getBoundingClientRect(); return a.top > b.bottom && h.left >= f.right; })); await p.setViewportSize({ width: W[0], height: W[1] });

    // Farbsuche: nichts springt, nichts klappt zu
    await fresh(p); await p.evaluate(() => { CQ.hue = 125; window._mv = 0; openColq(); new MutationObserver(() => window._mv++).observe(document.querySelector('#cqGrid'), { childList: true }); });
    await p.waitForFunction(() => CQ.pool.size > 60 && !CQ.busy, null, { timeout: 60000 }); await p.waitForTimeout(300); const mv = await p.evaluate(() => window._mv); check('🎨 Erstes Mischen baut höchstens dreimal auf', mv <= 3, String(mv));
    await p.tap('#cqFine summary'); await p.waitForTimeout(400); const pos = () => p.evaluate(() => [document.querySelector('#cqPix').getBoundingClientRect().top, document.querySelector('#colDlg').getBoundingClientRect().height, document.querySelector('#cqFine').open].join()), P = new Set([await pos()]);
    for (const i of [4, 13, 22, 31, 0, 35]) { await p.tap(`[data-px="${i}"]`); P.add(await pos()); await p.waitForTimeout(220); P.add(await pos()); } check('🎨 Fenster steht still, Feld bleibt offen', P.size === 1 && /true/.test([...P][0]), [...P].join(' | '));
    await p.evaluate(() => { CQ.auto = 9; }); await p.waitForFunction(() => !CQ.busy, null, { timeout: 60000 }); await p.tap('[data-px="22"]'); await p.waitForTimeout(700); await shot('l7-farbe'); const ks = () => p.evaluate(() => [...document.querySelectorAll('.cqp')].map(b => b.dataset.ck));
    const all = await p.evaluate(() => { const f = CQ.fine; CQ.fine = null; const n = cqHits().map(x => keyOf(x[1].type, x[1].id)); CQ.fine = f; return n; }), fk = await ks(); check('🎨 genauer Ton ist Teil der ganzen Farbe', fk.length > 0 && fk.every(k => all.includes(k)), fk.length + ' von ' + all.length);
    await p.evaluate(() => { CQ.fine = null; cqPaint(); }); const k1 = await ks(); await p.evaluate(() => cqMore()); await p.waitForFunction(() => !CQ.busy, null, { timeout: 60000 }); await p.waitForTimeout(200); const k2 = await ks(); check('🎨 Nachmischen hängt nur hinten an', k1.every((k, i) => k2[i] === k), k1.length + ' → ' + k2.length);
    const ps = await p.evaluate(() => CQ.pool.size); await p.waitForTimeout(1500); await fresh(p); await p.evaluate(() => openColq()); await p.waitForTimeout(400); check('🎨 Vorrat bleibt nach Neustart', await p.evaluate(n => CQ.pool.size >= n * .95, ps), String(ps));

    // Universum mit allen (Besetzungen simuliert)
    await fresh(p); await p.evaluate(() => { for (let i = 0; i < 200; i++) { const k = 'movie:' + (900000 + i); seen[k] = { type: 'movie', id: 900000 + i, title: 'Titel ' + i, year: '2000', seenAt: i, rating: i % 6 }; castIdx[k] = [[i % 40, 'Person ' + i % 40, null, 0], [100 + i % 23, 'Andere ' + i % 23, null, 0]]; } state.opts.uniTips = false; state.type = 'all'; openUniverse(); }); await p.waitForTimeout(1500);
    check('🌌 Knopf zeigt alle', await p.evaluate(() => /alle 202/.test(document.querySelector('#spChips').textContent))); await p.evaluate(() => document.querySelector('[data-spa="ucap"][data-c="600"]').click()); await p.waitForFunction(() => SP.nodes.length >= 200, null, { timeout: 30000 }); await p.waitForFunction(() => !SP.raf, null, { timeout: 8000 }).catch(() => {}); await shot('l7-uni');
    const un = await p.evaluate(() => [SP.nodes.length + uni.lose.length, SP.raf, SP.cam.s.toFixed(2), document.querySelector('#spWorld').className]); check('🌌 alle Titel, ruhig, Namen erst beim Hineinzoomen', un[0] === 202 && !un[1] && /far/.test(un[3]), un.join());
    await p.evaluate(() => { SP.cam.s = 1; spCam(); }); check('🌌 … und dann sind sie da', await p.evaluate(() => !document.querySelector('#spWorld').classList.contains('far')));
  } catch (e) { check('Ablauf', false, e.message.split('\n').slice(0, 3).join(' ')); await shot('l7-fehler').catch(() => {}); }
  finish(errors); await browser.close();
})();
