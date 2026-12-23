// v4.40: Raum mit Tageszeiten, Fernseher/Bildschirm, Begleiter läuft durchs Bild
const { start, check, finish, OUT } = require('./lib'); const path = require('path');
(async () => {
  const { browser, page, errors } = await start({ seen: [['movie', 603]] }), w = ms => page.waitForTimeout(ms), shot = n => page.screenshot({ path: path.join(OUT, 'v440-' + n + '.png') });
  const z = await page.evaluate(() => { const f = (m, d, h) => roomZeit(new Date(2026, m - 1, d, h)); return { w: [f(12, 21, 3), f(12, 21, 9), f(12, 21, 13), f(12, 21, 16), f(12, 21, 19)].join(), s: [f(6, 21, 3), f(6, 21, 5), f(6, 21, 13), f(6, 21, 21), f(6, 21, 23)].join() }; });
  check('Tageszeit folgt der Uhr', z.w === 'nacht,morgen,tag,abend,nacht' && z.s === 'nacht,morgen,tag,abend,nacht', JSON.stringify(z));
  await page.evaluate(() => openRoom('r')); await w(900);
  const e = await page.evaluate(() => { const b = $('.room').getBoundingClientRect(); return ['scrTv', 'scrPc'].map((id, i) => { const c = $('#' + id).getBoundingClientRect(), k = SCR_ECK[i ? 'pc' : 'tv'], x = k.map(q => b.left + q[0] / 100 * b.width), y = k.map(q => b.top + q[1] / 100 * b.height); return Math.max(Math.abs(c.left - Math.min(...x)), Math.abs(c.right - Math.max(...x)), Math.abs(c.top - Math.min(...y)), Math.abs(c.bottom - Math.max(...y))); }); });
  check('Bilder liegen genau auf Fernseher und Bildschirm', e.every(x => x < 1.5), e.map(x => x.toFixed(2)).join());
  for (const t of ['morgen', 'tag', 'abend', 'nacht']) {
    await page.click(`[data-rzeit="${t}"]`); await w(350);
    check('Fenster: ' + t, await page.evaluate(t => { const i = $('.room > img'); return i.src.includes(t + '.webp') && i.complete && i.naturalWidth > 500; }, t));
    await page.evaluate(() => $('#roomBody').scrollTo({ top: 0, behavior: 'instant' })); await w(120); await shot(t);
  }
  await page.evaluate(() => { state.opts.petAt = 'sofa'; state.opts.pet = 'katze'; const a = ach(); ACH.forEach(x => { a.d[x[0]] = 1; }); store.set('su_ach', a); SCR.tv.k = 'Aquarium'; SCR.pc.k = 'Zeichenregen'; renderRoom(); $('#roomBody').scrollTo({ top: 0, behavior: 'instant' }); }); await w(500); await shot('voll');
  const a = await page.evaluate(() => SCR.tv.k + SCR.pc.k); await page.click('[data-scr="tv"]'); await page.click('[data-scr="pc"]'); check('Antippen schaltet um', a !== await page.evaluate(() => SCR.tv.k + SCR.pc.k));
  await page.evaluate(() => {
    const b = document.createElement('div'); b.id = 'pr'; b.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:start';
    for (const P of [TV, PC]) for (const k in P) { const c = document.createElement('canvas'); c.width = 320; c.height = 180; c.style.width = '100%'; P[k](c.getContext('2d'), 3.2, 320, 180); b.append(c); } $('#roomDlg').append(b);
  }); await shot('programme');
  check('über hundert Programme zeichnen', await page.evaluate(() => { const n = $$('#pr canvas').length; $('#pr').remove(); return n >= 100; }));
  check('läuft nur bei offenem Raum', await page.evaluate(async () => { $('#roomDlg').close(); await new Promise(r => setTimeout(r, 200)); let n = 0; const k = SCR.tv.k, o = TV[k]; TV[k] = (...x) => { n++; o(...x); }; await new Promise(r => setTimeout(r, 400)); TV[k] = o; return n === 0; }));
  check('öffnet immer oben', await page.evaluate(() => { openRoom('r'); $('#roomBody').scrollTo({ top: 400, behavior: 'instant' }); const u = $('#roomBody').scrollTop; $('#roomDlg').close(); openRoom('r'); const o = $('#roomBody').scrollTop; $('#roomDlg').close(); return u > 100 && o === 0; }));
  // ---- Begleiter
  check('Standard: einmal am Tag, an', await page.evaluate(() => petwN() === 1));
  const n = await page.evaluate(() => {
    localStorage.removeItem('su_petw'); let k = 0; const o = petGeh, los = m => { for (let i = 0; i < m; i++) { petwAb = 0; petwTick(); } }; petGeh = () => k++; hideToast(); los(300); const eins = k; state.opts.petW = 5; los(300); const fuenf = k;
    state.opts.fx_petgeht = false; localStorage.removeItem('su_petw'); los(100); const aus = k; petGeh = o; delete state.opts.fx_petgeht; delete state.opts.petW; return [eins, fuenf, aus].join();
  }); check('hält die Anzahl am Tag ein, aus heißt aus', n === '1,5,5', n);
  for (const art of ['lauf', 'guck', 'kratz']) {
    await page.evaluate(a => petGeh(a), art); await w(art === 'lauf' ? 2500 : 1900); await shot(art);
    check('🐾 ' + art + ' ist zu sehen, Seite wird nicht breiter', await page.evaluate(() => { const r = $('.petgeh').getBoundingClientRect(); return r.right > 5 && r.left < innerWidth - 5 && r.bottom <= innerHeight + 2 && document.documentElement.scrollWidth <= innerWidth + 1; }));
  }
  await page.evaluate(() => $('.petgeh').click()); check('Antippen: Sprechblase', await page.evaluate(() => !$('.petgeh .petsay').hidden)); await w(4500); check('danach weg', await page.evaluate(() => !$('.petgeh')));
  const luft = await page.evaluate(() => { const r = [], R = Math.random; for (const s of [.1, .9]) for (let i = 0; i < 3; i++) { Math.random = () => s; petGeh('kratz'); Math.random = R; const b = $('.petgeh'); b.getAnimations().forEach(x => { x.pause(); x.currentTime = 2600; }); b.click(); const c = b.querySelector('.petsay').getBoundingClientRect(); r.push(c.left, innerWidth - c.right); } $('.petgeh').remove(); return Math.round(Math.min(...r)); });
  check('Sprechblasen links und rechts ganz im Bild', luft >= 4, luft + ' px Luft');
  await page.evaluate(() => openDetail('movie', 603)); await w(1500); await page.evaluate(() => petGeh('kratz')); await w(1500);
  check('auch über Fenstern sichtbar', await page.evaluate(() => { const r = $('.petgeh').getBoundingClientRect(); return !!document.elementFromPoint(Math.max(8, Math.min(innerWidth - 8, r.left + r.width / 2)), r.bottom - 20)?.closest('.petgeh'); }));
  await page.evaluate(() => { $('.petgeh')?.remove(); $('#detail').close(); openSettings('#secLook'); }); await w(700);
  await page.evaluate(() => { const b = $('#fxSub [data-petw="5"]'); b.scrollIntoView({ block: 'center' }); b.click(); });
  check('⚙: Häufigkeit einstellbar', await page.evaluate(() => petwN() === 5 && $('#fxSub [data-petw="5"]').classList.contains('on'))); await shot('einstellung');
  const stil = await page.evaluate(() => { setFxStyle('clean'); ['gtitel', 'gleiste', 'petgeht'].forEach(n => delete state.opts['fx_' + n]); delete state.opts.lab7; saveOpts(); return fxStyle(); }); await page.reload(); await w(1500);
  check('„Clean“ bleibt ruhig, auch mit neuen Bewegungen', stil === 'mine' && await page.evaluate(() => fxStyle() === 'clean' && !fx('petgeht') && !fx('gtitel')));
  await browser.close(); finish(errors);
})();
