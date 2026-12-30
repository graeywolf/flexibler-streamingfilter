// 4.82: Atelier rechts neben dem Zimmer. Gemalte Bilder hängen in den Rahmen, Pfeil, Wischen und Menü führen hin
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, ctx, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = n => p.waitForTimeout(n), da = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).then(() => true, () => false), shot = n => p.locator('.rmrahmen').screenshot({ path: `${OUT}/v482at-${n}.png` });
  await p.setViewportSize({ width: 412, height: 850 });
  const auf = async (z = 'tag') => { await ev(z => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = z; state.opts.roomWetter ||= 'klar'; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, z); await w(900); };
  const hier = s => da(s => $('.rmrahmen.ecke') && getComputedStyle($(`.rmecke[data-s="${s}"]`)).transform === 'none' && $(`.rmecke[data-s="${s}"] img`).complete, s), zimmer = () => da(() => !$('.rmrahmen.ecke') && getComputedStyle($('.room')).transform === 'none' && getComputedStyle($('.room')).visibility === 'visible');
  const oben = s => ev(s => { const l = $$(s).filter(b => b.offsetWidth); return l.length > 0 && l.every(b => { const r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest(s) === b; }); }, s);
  await auf(); check('Zimmer: beide Pfeile antippbar', await oben('.rmpf.r') && await oben('.rmpf.l')); await p.click('.rmpf.l'); check('Pfeil links dreht in die Leseecke', await hier('ecke')); await w(900);
  check('Rückweg: Zimmer ist schon gezeichnet, bevor es sich dreht', await ev(() => new Promise(ok => { const R = $('.room'), F = $('.rmrahmen'); let vor = 0, e = 0; const f = () => { if (F.classList.contains('vor')) { const c = getComputedStyle(R); if (c.visibility === 'visible' && c.transform === 'none' && $('.rmecke.da')) vor++; } if (++e < 60) requestAnimationFrame(f); else ok(vor >= 2); }; $('.rmpf.r').click(); f(); }))); check('und zurück ins Zimmer', await zimmer()); check('danach keine Reste', await da(() => !/\b(vor|halt|dreht)\b/.test($('.rmrahmen').className) && !$('.gleich'))); await w(900); await shot('zimmer');
  await p.click('.rmpf.r'); await w(420); await shot('drehung'); check('Pfeil dreht ins Atelier', await hier('atelier')); await w(900);
  check('leer: sechs Rahmen, Einladung im größten', await ev(() => $$('.atr').length === 6 && /erstes Bild/.test($('.atr.leer1').textContent))); await shot('leer');
  for (const s of ['.atr', '.atti', '.atrg', '.atpet', '.rmpf.l', '.rmnahk']) check('antippbar: ' + s, await oben(s));
  await p.click('.atpet'); check('Begleiter sagt etwas im Atelier', await ev(() => !!$('.atpet .petsay')));
  await p.click('.atti'); check('Maltisch öffnet die Malecke', await da(() => $('#mlDlg').open && $$('[data-mlv]').length === 10));
  await p.click('[data-mlt="blatt"]'); await da(() => !!MALEN._.B?.M);
  { const r = await p.locator('.mlb canvas').boundingBox(); await p.mouse.move(r.x + 90, r.y + 90); await p.mouse.down(); await p.mouse.move(r.x + 220, r.y + 240, { steps: 8 }); await p.mouse.up(); }
  await ev(() => $('#mlDlg').close());
  check('Pinselbild hängt nach dem Schließen im größten Rahmen', await da(() => { const b = $('.atr[data-atb]'); return b && b.style.left === '25.19%' && b.querySelector('img')?.naturalWidth === 200; }) && await ev(() => !$('.atr.leer1') && $$('.atr').length === 6));
  // Bilder verschiedener Formate
  const fuell = n => ev(n => { const l = [], P = ['#e5383b', '#2f7be8', '#ffd028', '#1f9d55', '#9048d8', '#ff7a1a', '#19b8c9', '#ff5fa8'];
    for (let i = 0; i < n; i++) { const [b, h] = [[30, 36], [24, 24], [48, 30], [20, 24], [36, 36], [40, 30], [28, 36], [24, 24]][i % 8], f = []; for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) f.push(Math.hypot(x - b / 2, y - h / 2) < Math.min(b, h) * .3 ? 1 : (x + y) % 9 < 3 ? 2 : 0); l.push({ i: 'x' + i, v: '', n: 24, w: b, h, p: [P[i % 8], P[(i + 3) % 8]], d: f.join(','), t: 1e12 - i }); }
    store.set('su_mal', { l, f: [], o: {} }); atNeu(); }, n);
  await fuell(6); check('Sechs Bilder: jedes hängt genau einmal, nichts ragt aus dem Rahmen', await ev(() => { const l = $$('.atr[data-atb]').map(b => b.dataset.atb), c = $$('.atr canvas'); return new Set(l).size === 6 && c.length === 6 && c.every(c => c.width > 100 && c.offsetWidth <= c.parentNode.offsetWidth + 1 && c.offsetHeight <= c.parentNode.offsetHeight + 1); }));
  check('Neuestes im größten Rahmen, Querformat im queren', await ev(() => $('.atr[data-atb="x0"]').style.left === '25.19%' && $('.atr[data-atb="x2"]').style.left), await ev(() => $$('.atr').map(b => b.dataset.atb + ' ' + b.style.left).join(', '))); await shot('voll');
  check('kein Knopf für andere Bilder bei sechs', await ev(() => getComputedStyle($('[data-atmehr]')).visibility === 'hidden'));
  await fuell(8); check('Acht Bilder: Knopf erscheint', await oben('[data-atmehr]')); await p.click('[data-atmehr]'); check('und zeigt die übrigen', await ev(() => !!$('.atr[data-atb="x6"]') && !!$('.atr[data-atb="x7"]') && $$('.atr[data-atb]').length === 6));
  check('auch andere Formate bleiben im Rahmen', await ev(() => { const l = $$('.atr canvas'); return l.length === 6 && l.every(c => { const a = c.getBoundingClientRect(), b = c.parentNode.getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1 && a.left >= b.left - 1 && a.right <= b.right + 1; }); }));
  // Bilder groß: erst heranzoomen, dann öffnen
  { const breit = () => ev(() => $('.atr[data-atb="x7"]').getBoundingClientRect().width), v = await breit(); await p.click('.atr[data-atb="x7"]'); check('Bild antippen vergrößert die Bilderwand', await da(v => $('.atr[data-atb="x7"]').getBoundingClientRect().width > v * 1.7 && $('.atnah.da')?.naturalWidth > 1200, v)); await w(400);
    check('dann sind alle sechs ganz zu sehen und antippbar', await oben('.atr') && await ev(() => { const F = $('.rmrahmen').getBoundingClientRect(), l = $$('.atr'); return l.length === 6 && l.every(b => { const r = b.getBoundingClientRect(); return r.left > F.left && r.right < F.right && r.top > F.top && r.bottom < F.bottom; }); }));
    check('Pfeile weg, andere Bilder weiter da', await ev(() => $('.rmpf.l').hidden && $('.rmpf.r').hidden) && await oben('[data-atmehr]')); await shot('gross');
    await ev(() => roomStay()); check('bleibt groß beim Neuzeichnen', await da(() => $('.rmecke.gross.da .atr[data-atb="x7"]')));
    await p.click('.rmnahk'); check('Knopf unten rechts zeigt wieder das ganze Atelier', await da(v => Math.abs($('.atr[data-atb="x7"]').getBoundingClientRect().width - v) < 1, v) && await ev(() => !!$('.rmrahmen.ecke') && !$('.rmpf.l').hidden));
    await p.mouse.click(...await ev(() => { const r = $('.atwand').getBoundingClientRect(); return [r.x + r.width * .57, r.y + r.height * .5]; })); check('auch die Wand dazwischen vergrößert', await da(v => $('.atr[data-atb="x7"]').getBoundingClientRect().width > v * 1.7, v)); await w(300); }
  await p.click('.atr[data-atb="x7"]'); check('Rahmen antippen öffnet genau dieses Bild', await da(() => $('#mlDlg').open && MALEN._.B?.e.i === 'x7')); await ev(() => $('#mlDlg').close()); await w(300);
  await p.click('.rmnahk'); await ev(() => roomStay()); check('bleibt beim Neuzeichnen im Atelier', await hier('atelier') && await ev(() => $$('.atr[data-atb]').length === 6 && !$('.rmpf.l').hidden && !$('.rmpf.r').hidden));
  // Wischen
  const c = await ctx.newCDPSession(p), wisch = async dx => { const r = await p.locator('.rmrahmen').boundingBox(), x = r.x + r.width / 2 - dx / 2, y = r.y + r.height * .85, T = (type, touchPoints) => c.send('Input.dispatchTouchEvent', { type, touchPoints }); await T('touchStart', [{ x, y, id: 1 }]); for (let i = 1; i <= 6; i++) await T('touchMove', [{ x: x + dx * i / 6, y, id: 1 }]); await T('touchEnd', []); };
  await wisch(150); check('Nach rechts wischen: zurück ins Zimmer', await zimmer()); await wisch(150); check('noch einmal: Leseecke', await hier('ecke') && await ev(() => !$('.rmrahmen.rechts') && !!$('.rmecke[data-s="ecke"] .lefach'))); await w(900);
  check('Leseecke: Pfeil zurück rechts', await oben('.rmpf.r')); await p.click('.rmpf.r'); check('führt ins Zimmer', await zimmer());
  await wisch(-150); check('Nach links wischen: Atelier', await hier('atelier')); await w(900); await p.click('.rmnahk'); check('Knopf unten rechts führt zurück', await zimmer());
  await p.click('.rmnahk'); await w(100); check('Atelier steht im Menü', await ev(() => /Atelier/.test($('.rmnahw').textContent))); await p.click('[data-rnahw="nah-regal"]'); await w(1100); check('in der Nahansicht keine Pfeile', await ev(() => $$('.rmpf').every(b => !b.offsetWidth)));
  await wisch(-150); await w(300); check('und Wischen tut nichts', await ev(() => ROOM.nahW === 'nah-regal' && ROOM.nah)); await p.click('.rmnahk'); await w(1000);
  // Tageszeiten und Wetter
  await ev(() => { state.opts.roomWetter = 'regen'; });
  for (const z of ['abend', 'nacht', 'morgen']) { if (z === 'nacht') await ev(() => { state.opts.roomWetter = 'klar'; }); await auf(z); await p.click('.rmpf.r'); check(`${z}: Bild da`, await hier('atelier') && await ev(z => { const i = $('.rmecke[data-s="atelier"] img'); return i.src.includes(`atelier-${z}`) && i.naturalWidth > 900; }, z)); await w(1300); if (z === 'abend') check('Regen auch im runden Fenster', await ev(() => $('.atfen canvas').getContext('2d').getImageData(180, 60, 1, 1).data[3] > 100)); await shot(z); }
  await p.setViewportSize({ width: 360, height: 740 }); await auf(); await p.click('.rmpf.r'); await hier('atelier'); await w(900); for (const s of ['.atr', '[data-atmehr]', '.rmpf.l', '.rmnahk']) check('360 Punkte breit, antippbar: ' + s, await oben(s)); await shot('schmal');
  await p.click('.rmnahk'); await zimmer(); await ev(() => GO_FN.atelier()); check('Weg aus der Übersicht', await hier('atelier'));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
