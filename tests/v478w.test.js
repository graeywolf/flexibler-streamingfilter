// 🌐 Alle: überall derselbe Schalter, einmal umgelegt gilt er in der ganzen App
const { start, check, finish } = require('./lib'); const OUT = process.env.OUT || __dirname + '/out';
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 603], ['movie', 2044], ['movie', 1813]] }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const da = (f, a) => p.waitForFunction(f, a, { timeout: 40000 }).then(() => true).catch(() => false), shot = n => p.screenshot({ path: `${OUT}/v478w-${n}.png` });
  await ev(() => { state.opts.showAll = false; saveOpts(); [['movie', 155], ['movie', 13], ['movie', 550], ['movie', 680]].forEach(([type, id]) => { watch[type + ':' + id] = { type, id, title: 't' + id, added: 1 }; }); renderNav(); });
  // Filterzeile: Platz wie vorher, Schalter mit Kugel
  for (const b of [360, 412]) {
    await p.setViewportSize({ width: b, height: 800 }); await w(300); const m = await ev(() => { const r = $('#optAll').closest('.filters'), k = [...r.children].filter(x => x.offsetWidth), t = $('#optAll').getBoundingClientRect(); return { zeilen: new Set(k.map(x => Math.round(x.getBoundingClientRect().top + x.offsetHeight / 2))).size, rechts: Math.max(...k.map(x => x.getBoundingClientRect().right)), t: t.width, scroll: r.scrollWidth - r.clientWidth }; });
    check(`Filterzeile passt bei ${b}`, m.zeilen === 1 && m.rechts <= b && m.t > 30 && m.scroll <= 1, JSON.stringify(m)); await shot('start' + b);
  }
  await p.click('label:has(#optAll)'); check('Hauptliste umgeschaltet', await ev(() => state.opts.showAll && $('#optAll').checked)); await w(1000); await shot('an');
  const im = await ev(() => getComputedStyle($('#optAll'), '::before').transform); check('Kugel ist hinübergerollt', /matrix/.test(im) && Number(im.split(',')[4]) > 15, im);
  // Jedes Fenster zeigt denselben Schalter im selben Zustand
  const FE = [['Person', () => openPerson(6384), '#credBody'], ['Duell', () => openDuel(), '#duelBody'], ['Filmabend', () => openNight(), '#nightBody'], ['Rad', () => openWheel(), '#wheelBody'], ['Alchemie', () => { state.opts.alchAnim = false; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); AL.slot = ''; renderAlch(); }, '#alchBody'], ['Stoebern', () => openExplore(), '#exDlg'], ['Strom', () => { state.opts.strmFly = false; openStrm(); }, '#strmDlg'], ['Farbsuche', () => openColq(), '#colDlg']];
  for (const [n, f, q] of FE) {
    await zu(); await w(150); await ev(f); const ok = await da(q => { const i = $(q + ' [data-welt]'); return i && i.offsetWidth && i.checked === !!state.opts.showAll; }, q); await w(500); await ev(q => $(q + ' [data-welt]')?.scrollIntoView({ block: 'center' }), q);
    const vor = await ev(() => state.opts.showAll), r = ok && await ev(q => { const l = $(q + ' [data-welt]').closest('label'), b = l.getBoundingClientRect(); return { t: l.textContent.trim(), re: b.right <= innerWidth && b.left >= 0, h: b.height }; }, q); await shot(n);
    if (ok) await p.click(`${q} label:has([data-welt])`); await w(250);
    check(`${n}: gleicher Schalter, gleicher Stand, schaltet überall`, ok && r.t === '🌐 Alle' && r.re && r.h < 60 && await ev(([v, q]) => state.opts.showAll === !v && [...$$('[data-welt]:not(:disabled)')].every(i => i.checked === !v) && !!$(q + ' [data-welt]'), [vor, q]), JSON.stringify(r));
  }
  await zu(); await w(300);
  // Die Liste dahinter zieht beim Schließen nach, ohne Änderung bleibt sie stehen
  await ev(() => { state.opts.showAll = false; state.view = 'discover'; renderNav(); loadView(true); }); await da(() => $('#grid .card')); await w(800);
  await ev(() => { window.LV = 0; const o = loadDiscover; loadDiscover = (...a) => { LV++; return o(...a); }; openPerson(6384); }); await da(() => personState?.infos && $('#credBody [data-welt]')); const n0 = await ev(() => $$('#personGrid .card').length);
  await p.click('#credBody label:has([data-welt])'); await w(300); check('Person: mehr Titel mit 🌐', await ev(() => $$('#personGrid .card').length) > n0 && await ev(() => LV === 0)); check('Kugel rollt trotz Neuzeichnen', await ev(() => $('#credBody [data-welt]').classList.contains('swin')));
  await zu(); await w(500); check('Liste dahinter lädt einmal neu', await ev(() => LV) === 1, String(await ev(() => LV))); await ev(() => openDuel()); await w(500); await zu(); await w(400); check('ohne Umlegen kein Neuladen', await ev(() => LV) === 1);
  // Merkmale am Titel und Studio
  await ev(() => { state.opts.showAll = false; saveOpts(); openDetail('movie', 603); }); await da(() => $('#dFeat')); await ev(() => { $('#dFeat').open = true; }); await da(() => $('#ftBody [data-ftc]')); await ev(() => $('#ftBody [data-ftc]').click());
  await da(() => FT.st && FT.st !== 'Suche …'); check('Merkmale: Treffer nur auf deinen Diensten', await ev(() => { const c = [...$$('#ftRes .card')]; return c.length > 0 && c.every(x => ftMine(providerCache.get(keyOf(x.dataset.type, Number(x.dataset.id))))); })); await ev(() => $('.ftres').scrollIntoView({ block: 'center' })); await shot('merkmale');
  await zu(); await ev(() => openStudioDlg({ kind: 'company', id: 41077, name: 'A24' })).catch(e => console.log(String(e))); await da(() => $('#studioDlg').open && $('#stdGrid .card[data-id]')); await p.click('#studioDlg label:has([data-welt])').catch(() => {}); await w(300); check('Studio schaltet', await ev(() => $('#studioDlg').open && state.opts.showAll && $('#studioDlg [data-welt]').checked)); await shot('studio');
  await zu(); await ev(() => { EX.noAbo = true; openExplore(); }); check('Stöbern „kein Abo“: Schalter fest auf Alle', await ev(() => { const i = $('#exDlg [data-welt]'); return i.disabled && i.checked; })); await ev(() => { EX.noAbo = false; exSave(); });
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
