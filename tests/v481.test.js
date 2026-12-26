// Gefühls-Haufen neu: Gläser an der Lichterkette, Kopf im Haufen, Erinnerungswand (aufhängen, verschieben, ändern, abnehmen)
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, ctx, page: p, errors } = await start();
  const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms);
  const cdp = await ctx.newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const zieh = async (x, y, dx, dy, halt = 0) => { await T('touchStart', x, y); await w(halt || 20); for (let i = 1; i <= 10; i++) { await T('touchMove', x + dx * i / 10, y + dy * i / 10); await w(18); } await T('touchEnd'); await w(450); };
  const mitte = async k => { const b = await p.locator(`[data-ek="${k}"]`).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const EMO = '[...document.querySelectorAll("#feelDlg, #ghWand, #ghPolDlg")].map(d => d.innerText).join(" ").match(/\\p{Extended_Pictographic}/gu)';
  try {
    // Startseite mit 0, 1, 5, 12 Haufen in beiden Breiten
    await ev(async () => {
      const ids = [120, 129, 105, 862, 27205, 157336, 116149, 153, 11, 12, 601, 98], l = await Promise.all(ids.map(id => tmdb('/movie/' + id, { language: LANG }).then(d => ({ type: 'movie', id, title: d.title, poster: d.poster_path })))); window.__l = l;
      window.__h = Array.from({ length: 12 }, (_, i) => ({ id: 'f' + (i + 1), name: i === 2 ? 'Ein ziemlich langer Name für ein Gefühl' : i === 3 ? '' : 'Gefühl ' + (i + 1), auto: i === 3 ? '🌿 Natur' : '', items: l.slice(0, 1 + i), no: [], tr: { nature: 1 }, lab: { nature: '🌿 Natur' } }));
    });
    const maß = [];
    for (const [br, ho] of [[360, 740], [412, 860]]) for (const n of [0, 1, 5, 12]) {
      await p.setViewportSize({ width: br, height: ho }); await ev(n => { feels = structuredClone(__h.slice(0, n)); feelSave(); if (!document.querySelector('#feelDlg').open) openFeel(); else { FE.id = null; renderFeel(); } }, n); await w(120);
      maß.push(await ev(n => { const d = document.querySelector('#feelDlg .dlg'), g = [...d.querySelectorAll('.ghj:not(.deko)')], v = g.filter(x => !x.classList.contains('hin')), r = v.map(x => x.querySelector('.ghs').getBoundingClientRect()), t = v.map(x => x.querySelector('.ght').getBoundingClientRect()), neu = d.querySelector('[data-fe="new"]').getBoundingClientRect();
        const frei = r.every((a, i) => r.every((b, j) => i >= j || a.right < b.left + 4 || b.right < a.left + 4 || a.bottom < b.top || b.bottom < a.top)) && t.every((a, i) => a.left > -9 && a.right < innerWidth + 9 && r.every((b, j) => i === j || a.right < b.left || b.right < a.left || a.bottom < b.top + 6 || b.bottom < a.top));
        return [n, d.scrollWidth <= innerWidth, g.length === n + 1, frei, neu.top > 0 && neu.bottom < innerHeight]; }, n));
    }
    check('Startseite 0/1/5/12 Haufen, 360 und 412: kein Querscrollen, jedes Glas da, nichts überdeckt, „Neuer Haufen“ im ersten Bild', maß.every(m => m.slice(1).every(Boolean)), JSON.stringify(maß.filter(m => !m.slice(1).every(Boolean))));
    check('Murmeln zeigen echte Titelbilder, höchstens zwölf je Glas', await ev(() => [...document.querySelectorAll('.ghome [data-id]')].every(g => { const k = [...g.querySelectorAll('.ghk')]; return k.length >= 1 && k.length <= 12 && k.every(x => x.style.backgroundImage.includes('image.tmdb.org')); })));
    check('Murmeln liegen im Glas und nicht aufeinander', await ev(() => feels.every(f => { const B = ghPack(f.items); return B.every(b => b.x > b.r - 1 && b.x < 79 - b.r && b.y < 81 - b.r && b.y > b.r - 6) && B.every((a, i) => B.every((b, j) => i >= j || Math.hypot(a.x - b.x, a.y - b.y) > (a.r + b.r) * .86)); })));
    check('Anzeigen ändert die Haufen nicht', await ev(() => JSON.stringify(feels) === JSON.stringify(__h) && localStorage[Object.keys(localStorage).find(k => /^s[ub]_feels$/.test(k))] === JSON.stringify(__h)));
    check('Keine Emojis auf der Startseite, automatischer Name ohne Bildchen', !(await p.evaluate(EMO)) && await ev(() => document.querySelector('[data-id="f4"] .ght b').textContent === 'Natur'));
    await p.screenshot({ path: OUT + '/v481-start.png' });
    // Im Haufen: kleine Gläser, Wechsel, Rütteln
    await p.click('[data-fe="open"][data-id="f2"]'); await p.waitForFunction(() => !FE.busy && FE.res, null, { timeout: 60000 }); await w(300);
    check('Im Haufen: großes Glas weg, drei kleine, keine Emojis', !(await p.evaluate(EMO)) && await ev(() => !document.querySelector('#feelJar, #feelBody canvas:not(.ghbg)') && document.querySelectorAll('.ghkopf .ghj').length === 3 && document.querySelector('.ghj.mitte').offsetHeight < 140 && document.querySelector('#feelDlg .dlg').scrollWidth <= innerWidth), String(await p.evaluate(EMO)));
    await p.screenshot({ path: OUT + '/v481-innen.png' });
    await p.click('.ghj.mitte'); check('Eigenes Glas antippen rüttelt', await ev(() => document.querySelector('.ghj.mitte .ghk').getAnimations().length > 0));
    const vor = await ev(() => FE.id); await p.locator('.ghj.nb').last().click(); await w(200); check('Nachbarglas wechselt den Haufen', await ev(v => FE.id !== v && document.querySelector('#feelName').value === feelCur().name, vor));
    await ev(() => { state.opts.reduceMotion = true; applyMotion(); FE.id = null; renderFeel(); }); await w(800); check('Bewegung reduzieren: nichts bewegt sich', await ev(() => !document.querySelector('#feelDlg').getAnimations({ subtree: true }).length), await ev(() => document.querySelector('#feelDlg').getAnimations({ subtree: true }).slice(0, 4).map(a => a.animationName + ' ' + a.effect.target.className).join())); await ev(() => { state.opts.reduceMotion = false; applyMotion(); });
    // Aufhängen über das vorhandene Menü beim langen Drücken
    await fresh(p); const c = await p.locator('#grid .card .poster').first().boundingBox(), ck = await ev(() => { const x = document.querySelector('#grid .card'); return x.dataset.type + ':' + x.dataset.id; });
    const lang = async () => { await T('touchStart', c.x + 40, c.y + 60); await w(800); await T('touchEnd'); await w(500); };
    await lang(); check('Lange auf ein Titelbild: Menü mit „Zu meinen Erinnerungen“, Titel bleibt zu', await ev(() => /Zu meinen Erinnerungen/.test(document.querySelector('#tileMenu:not([hidden])')?.textContent) && !document.querySelector('#detail').open)); await p.screenshot({ path: OUT + '/v481-menue.png' });
    await p.click('#tileMenu [data-tm="erin"]'); await w(300); check('Aufgehängt, Meldung mit „Ansehen“', await ev(k => !!erin[k] && /Ansehen/.test(document.querySelector('#toast').textContent), ck));
    await p.click('#toast .tbtn'); await w(900); check('„Ansehen“ öffnet die Wand mit dem Polaroid', await ev(k => document.querySelector('#ghWand').open && !!document.querySelector(`[data-ek="${k}"]`), ck));
    // Verschieben auf kurzer Wand: sofort
    const a0 = await ev(k => ({ ...erin[k] }), ck); let [x, y] = await mitte(ck); await zieh(x, y, 150, 220);
    const a1 = await ev(k => ({ ...erin[k] }), ck); check('Ziehen verschiebt sofort, ohne ein Fenster zu öffnen', Math.abs((a1.x - a0.x) * 412 - 150) < 14 && Math.abs((a1.y - a0.y) * 412 - 220) < 14 && await ev(() => !document.querySelector('#ghPolDlg').open), JSON.stringify([a0.x, a0.y, a1.x, a1.y]));
    [x, y] = await mitte(ck); await zieh(x, y, 500, 0); check('Am Rand bleibt es greifbar', await ev(k => { const r = document.querySelector(`[data-ek="${k}"]`).getBoundingClientRect(); return r.left < innerWidth - r.width * .6; }, ck));
    // Auswahl für die Wand
    await ev(() => { [120, 129, 105].forEach((id, i) => seen['movie:' + id] = { type: 'movie', id, title: 'T' + id, poster: '/x.jpg', rating: 5, seenAt: 1e12 + i }); saveSeen(); });
    await p.click('[data-wa="dazu"]'); await p.waitForSelector('#feelPickDlg[open]'); await ev(() => document.querySelector('[data-fp="tab"][data-id="seen"]').click()); await w(200); const n0 = await ev(() => feels.length); await p.locator('#feelHits .vw').nth(0).click(); await p.locator('#feelHits .vw').nth(1).click(); await p.click('[data-fp="done"]'); await w(500);
    check('„Titel aufhängen“ wählt aus den Listen, Haufen bleiben unberührt', await ev(n => Object.keys(erin).length === 3 && document.querySelectorAll('.ghe').length === 3 && feels.length === n, n0));
    // Lange Wand: Wischen scrollt, Halten verschiebt
    await ev(async () => { const l = await Promise.all([862, 27205, 157336, 116149, 153, 11, 12, 601, 98, 38, 62].map(id => tmdb('/movie/' + id, { language: LANG }))); l.forEach(d => erinAdd({ type: 'movie', id: d.id, title: d.title, poster: d.poster_path })); wandMal(); }); await w(300);
    check('Neue finden eine Lücke, nichts liegt übereinander', await ev(k => { const L = Object.entries(erin).filter(([q]) => q !== k).map(([, e]) => e); return L.every((a, i) => L.every((b, j) => i >= j || a.x + erinB(a) <= b.x + .04 || b.x + erinB(b) <= a.x + .04 || a.y + erinH(a) <= b.y + .06 || b.y + erinH(b) <= a.y + .06)); }, ck));
    const lk = 'movie:862', p0 = await ev(k => [erin[k].x, erin[k].y], lk); await ev(k => document.querySelector(`[data-ek="${k}"]`).scrollIntoView({ block: 'center' }), lk); [x, y] = await mitte(lk); const s0 = await ev(() => document.querySelector('#ghWand .dlg').scrollTop); await zieh(x, y, 0, -160);
    const s1 = await ev(k => [document.querySelector('#ghWand .dlg').scrollTop, erin[k].x, erin[k].y], lk); check('Lange Wand: schnelles Wischen scrollt und verschiebt nichts', s1[0] > s0 + 60 && s1[1] === p0[0] && s1[2] === p0[1], [s0, ...s1].join());
    await ev(k => document.querySelector(`[data-ek="${k}"]`).scrollIntoView({ block: 'center' }), lk); await w(200); [x, y] = await mitte(lk); await zieh(x, y, 40, 90, 330); const p1 = await ev(k => [erin[k].x, erin[k].y], lk); check('Lange Wand: kurz halten, dann verschieben', Math.abs((p1[1] - p0[1]) * 412 - 90) < 40, [p0, p1].join());
    // Aufräumen mit ↶
    const vorher = await ev(() => JSON.stringify(Object.entries(erin).map(([k, e]) => [k, e.x, e.y]).sort())); await p.click('[data-wa="ord"]'); await w(200); const mit = await ev(() => JSON.stringify(Object.entries(erin).map(([k, e]) => [k, e.x, e.y]).sort())); await p.click('#toast'); await w(300);
    check('Aufräumen ordnet, ↶ holt die alte Anordnung zurück', mit !== vorher && vorher === await ev(() => JSON.stringify(Object.entries(erin).map(([k, e]) => [k, e.x, e.y]).sort()))); await p.screenshot({ path: OUT + '/v481-wand.png' });
    // Polaroid ändern
    await ev(k => document.querySelector(`[data-ek="${k}"]`).scrollIntoView({ block: 'center' }), lk); await w(200); await ev(k => { erin[k].z = 999; wandMal(); }, lk); await p.locator(`[data-ek="${lk}"]`).click(); await p.waitForSelector('#ghPolDlg[open] .polt.quer', { timeout: 20000 });
    await p.fill('#polN', 'Mit <b>Popcorn</b>'); await p.locator('.polt.quer').first().click(); await w(200); check('Eigene Worte und Szenenbild übernommen, Text bleibt Text', await ev(k => erin[k].n === 'Mit <b>Popcorn</b>' && erin[k].q === 1 && document.querySelector('.polg .ghp.quer em').textContent === erin[k].n && !document.querySelector('.polg em b *'), lk));
    await p.screenshot({ path: OUT + '/v481-polaroid.png' });
    await p.click('[data-po="weg"]'); await w(400); const weg = await ev(k => !erin[k] && !document.querySelector(`[data-ek="${k}"]`), lk); await p.click('#toast'); await w(400); check('Abnehmen mit ↶', weg && await ev(k => erin[k]?.n === 'Mit <b>Popcorn</b>' && !!document.querySelector(`[data-ek="${k}"]`), lk));
    check('Fremde Bildadressen werden nicht geladen', await ev(() => ghBild('https://boese.example/x.jpg') === '' && ghBild("/a.jpg');x") === '' && ghBild('/abc.jpg').endsWith('/abc.jpg') && !!ghBild('https://covers.openlibrary.org/b/id/12-M.jpg')));
    const anz = await ev(() => Object.keys(erin).length); await fresh(p); check('Gespeichert, in der Sicherung und im Fenster-Abgleich', await ev(n => Object.keys(erin).length === n && /"s[ub]_erin"/.test(backupText()) && ST_LIVE[Object.keys(ST_LIVE).find(k => /_erin$/.test(k))]() === erin, anz));
    // zurück im Menü: wieder abnehmen
    await lang(); check('Menü bietet das Abnehmen an', await ev(k => document.querySelector('#grid .card').dataset.type + ':' + document.querySelector('#grid .card').dataset.id !== k || /Von der Erinnerungswand nehmen/.test(document.querySelector('#tileMenu').textContent), ck));
    await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openFeel(); }); await w(300); await p.click('[data-fe="wall"]'); await w(500); check('Weg über die Startseite, Wand liegt obenauf', await ev(() => topDialog().id === 'ghWand')); await p.goBack(); await w(500); check('Zurück führt zu den Gläsern', await ev(() => topDialog()?.id === 'feelDlg'));
    check('Im ⓘ zu finden', await ev(() => /Erinnerungswand/.test(allAtGlanceHTML())));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
