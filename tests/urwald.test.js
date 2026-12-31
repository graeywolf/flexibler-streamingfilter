// 🌴 Pflanze bis zum Urwald: Stufen, Auswahl beim langen Drücken, Antippbares bleibt erreichbar, scharfe Bilder
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const auf = async (m, z = 'tag') => { await ev(([m, z]) => { hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = z; state.opts.roomWetter = 'klar'; store.set('su_pflanze', { s: 0, e: 0, m }); GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, [m, z]); await w(1000); };
  // drückt dort, wo die Pflanze frei liegt (Kalender und Maskottchen stehen je nach Größe davor); mindestens ein Viertel muss frei sein
  const lang = async s => { await p.locator(s).scrollIntoViewIfNeeded(); const [frei, x, y] = await ev(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(), l = []; for (let j = 1; j < 20; j++) for (let i = 1; i < 20; i++) { const x = r.x + r.width * i / 20, y = r.y + r.height * j / 20; if (document.elementFromPoint(x, y)?.closest('[data-pfl]') === e) l.push([Math.abs(i - 10) + Math.abs(j - 10) / 9, x, y]); } l.sort((a, b) => a[0] - b[0]); return [l.length / 361, ...(l[0] || [0, 0, 0]).slice(1)]; }, s); if (frei < .25) check('Pflanze liegt frei genug', false, String(frei)); await p.mouse.move(x, y); await p.mouse.down(); await w(700); await p.mouse.up(); await w(200); };

  await auf(50); check('50 Punkte: ausgewachsen, noch keine Ranken', await ev(() => pflanze().st === 5 && !$('.wuchs')));
  for (const [m, n] of [[90, 1], [150, 2], [260, 3], [460, 4], [800, 5]]) {
    await auf(m, n === 5 ? 'nacht' : 'tag'); await p.waitForFunction(() => $('.wuchs')?.naturalWidth > 0);
    check(`${m} Punkte: Stufe ${n + 5}`, await ev(n => $('.wuchs').src.includes(`wuchs-${n}-`) && pflanze().fehlt >= 0, n));
    await p.locator('.room').screenshot({ path: path.join(OUT, `urwald-${n}.png`) });
  }
  for (const [m, n] of [[0, 0], [14, 3], [800, 5]]) { await auf(m, 'nacht'); check(`${m} Punkte: Stehlampe scheint auf die richtige Pflanze`, await p.waitForFunction(n => { const i = $('.lichts'); return i.src.endsWith(`licht-steh-${n}.webp`) && i.naturalWidth === 500; }, n, { timeout: 8000 }).then(() => true, () => false)); }
  await auf(40, 'nacht'); check('Hai wirkt nicht durchsichtig: Lampenlicht spart ihn aus, er wird selbst heller', await ev(() => { lampOpt().s = true; lampHell(); const l = getComputedStyle($('.lichts')), h = getComputedStyle($('.hais i')); return /liege-nacht/.test(l.maskImage) && /exclude/.test(l.maskComposite) && /brightness\(1\.[3-9]/.test(h.filter); }), await ev(() => getComputedStyle($('.hais i')).filter)); await auf(800, 'nacht');
  check('alle Bilder da', await ev(async () => (await Promise.all(['tag', 'abend', 'morgen', 'nacht'].flatMap(z => [1, 2, 3, 4, 5].map(n => fetch(`${BILD}raum/wuchs-${n}-${z}.webp`).then(r => r.ok))))).every(Boolean)));
  check('Zimmer und Pflanze doppelt so fein', await ev(async () => { const g = n => new Promise(r => { const i = new Image(); i.onload = () => r(i.width); i.src = `${BILD}raum/${n}.webp`; }); return await g('zimmer-tag') === 2000 && await g('pflanze-tag') === 3240; }));

  await ev(() => scrollTo({ top: scrollY + $('.room').getBoundingClientRect().top - 90, behavior: 'instant' })); await w(200);
  const weg = await ev(() => { const Q = $('.room').getBoundingClientRect(); return [[0.12, 0.63, '[data-scr="tv"]'], [0.75, 0.43, '[data-scr="pc"]'], [0.75, 0.2, '[data-scr="sky"]'], [0.52, 0.55, '[data-pfl]'], [0.2, 0.34, '[data-tukan]'], [0.17, 0.49, '[data-rmal]'], [0.94, 0.42, '[data-lampe]']].filter(([x, y, s]) => !document.elementFromPoint(Q.left + Q.width * x, Q.top + Q.height * y)?.closest(s)).map(x => x[2]).join(' '); });
  check('im Urwald bleibt alles antippbar', weg === '', weg);
  await p.click('[data-tukan]'); check('Tukan antwortet', await ev(() => /Krah/.test($('#petSay').textContent)));
  await p.click('[data-pfl]'); check('Pflanze sagt es auch', await ev(() => /Urwald/.test($('#petSay').textContent)));

  await auf(300); await lang('[data-pfl]');
  check('lange drücken: Menü mit elf Stufen, zwei gesperrt', await ev(() => !$('#katMenu').hidden && $$('.pflst button').length === 11 && $$('.pflst button:disabled').length === 2 && /460/.test($('#katMenu').textContent) && $('#petSay').hidden), await ev(() => $$('.pflst button:disabled').length + ' ' + $('#katMenu')?.textContent));
  await p.screenshot({ path: path.join(OUT, 'urwald-menue.png') });
  check('Menü passt ins Bild', await ev(() => { const r = $('#katMenu').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.top >= 0; }));
  await p.click('[data-pw="2"]'); await w(600); check('kleinere Stufe gewählt, Punkte bleiben', await ev(() => !$('.wuchs') && pflanze().zeig === 2 && pflanze().st === 8 && pflanze().n === 300));
  await lang('[data-pfl]'); await p.click('[data-pw="auto"]'); await w(600); check('wächst wieder normal', await ev(() => !!$('.wuchs') && pflanze().zeig === 8));
  await lang('[data-pfl]'); await p.click('[data-pw="neu"]'); await w(600); check('neu einpflanzen fragt nach', await ev(() => $('#dangerDlg').open && pflanze().n === 300)); await ev(() => openDialogs().forEach(d => d.close())); await w(600);
  await ev(() => openRoom('r')); await w(1200); await lang('#roomDlg [data-pfl]');
  check('auch im Raum-Fenster liegt das Menü oben', await ev(() => { const r = $('#katMenu').getBoundingClientRect(); return !!document.elementFromPoint(r.left + 20, r.top + 12)?.closest('#katMenu'); }));

  await ev(() => { openDialogs().reverse().forEach(d => d.close()); openFeedback(); }); await w(400); check('Feedback-Link trägt die Version', await ev(() => $('#helpBody a[href*=tally]').href === 'https://tally.so/r/LD0qEJ?version=' + VERSION && $('#helpBody').innerText.includes(VERSION)));
  await browser.close(); finish(errors);
})();
