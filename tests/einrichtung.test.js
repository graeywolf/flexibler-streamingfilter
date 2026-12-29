// 👋 Einrichtung mit Fragen, 🔖 Filter-Lesezeichen, ⏸ Serie ruht, ⏱ Aufholplan
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(700); };
  const shot = n => p.screenshot({ path: OUT + '/ein-' + n + '.png' });
  await w(1200);

  // 👋 Fragen
  await ev(() => openSettings()); await w(700);
  await ev(() => document.querySelector('[data-einneu]').click()); await w(500);
  check('Fragen aus ⚙ erreichbar, jetzige Stufe gewählt', await ev(() => $('#mdDlg').open && $('#mdB [data-md="normal"]').getAttribute('aria-pressed') === 'true' && document.querySelectorAll('#mdB [data-md]').length === 3));
  await ev(() => { state.opts.notify.ep = false; }); await p.click('[data-md="easy"]'); await w(200); await shot('1');
  check('nichts ragt heraus', await ev(() => $('#mdDlg .dlg').scrollWidth <= $('#mdDlg .dlg').clientWidth + 1));
  await p.click('[data-ein="weiter"]'); await p.click('[data-einfa="pink"]'); await w(200); await shot('2');
  const akz = () => ev(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
  check('Farbe ist sofort zu sehen, aber noch nichts verstellt', await akz() === '#ff7eb6' && await ev(() => appMode() === 'normal' && (state.opts.accent || 'blue') === 'blue'));
  await p.click('[data-ein="weiter"]'); await w(700); check('Einfach und Pink eingestellt', await ev(() => appMode() === 'easy' && state.opts.accent === 'pink' && document.body.classList.contains('lab')));
  await p.click('[data-ein="mehr"]'); await p.click('[data-einw="serie"]'); await p.click('[data-einw="leute"]'); await p.click('[data-ein="weiter"]'); await p.click('[data-eins="clean"]'); await w(900); await shot('4');
  const x = await ev(() => ({ who: state.opts.btns.who, solar: state.opts.btns.solar, fran: state.opts.btns.fran, feel: state.opts.expFeel, st: fxStyle(), ep: state.opts.notify.ep, los: [...document.querySelectorAll('[data-einl]')].length }));
  check('Genauer: Serien- und Personen-Knöpfe da, Rest schlicht', x.who === true && x.solar === true && x.fran === false && x.feel === false && x.st === 'clean' && x.ep === true && x.los === 2, JSON.stringify(x));
  await p.click('[data-ein="zu"]'); await w(500);
  await ev(() => suUndo()); await w(500);
  check('↩ nimmt alles auf einmal zurück', await ev(() => appMode() === 'normal' && fxStyle() === 'play' && state.opts.notify.ep === false && (state.opts.accent || 'blue') === 'blue'));
  await zu(); await ev(() => { state.opts.ein = []; state.opts.accent = 'blue'; saveOpts(); applyAccent(); });
  await ev(() => einAuf()); await w(300); await p.click('[data-ein="weiter"]'); await p.click('[data-einfa="green"]'); await ev(() => $('#mdDlg').close()); await w(300);
  check('abgebrochen: Farbe ist wieder die alte', await akz() === '#4fb3ff' && await ev(() => appMode() === 'normal'));
  await ev(() => { setMode('lab'); }); check('Stufe Beschriftet: alle Funktionen, aber beschriftet', await ev(() => appMode() === 'lab' && tidy() && state.opts.expAlch !== false && document.body.classList.contains('lab'))); await ev(() => { setMode('normal'); hideToast(); });
  await ev(() => einAuf(true)); await w(300); check('beim ersten Mal ist Einfach vorgewählt', await ev(() => $('#mdB [data-md="easy"]').getAttribute('aria-pressed') === 'true')); await ev(() => $('#mdDlg').close()); await w(900); check('weggewischt gilt die Vorauswahl', await ev(() => appMode() === 'easy')); await zu(); await ev(() => setMode('normal'));
  await ev(() => einAuf()); await w(300); await p.click('[data-ein="weiter"]'); await p.click('[data-ein="weiter"]'); await p.click('[data-ein="import"]'); await w(1200);
  check('Import wird angeboten', await ev(() => $('#settings').open && $('#secImport').open));
  await zu();

  // 🔖 Lesezeichen
  await ev(() => { state.view = 'discover'; state.gsel = {}; renderNav(); }); await w(300);
  check('ohne Filter kein 🔖', await ev(() => !document.querySelector('#cats [data-fmk]')));
  p.on('dialog', d => d.accept(d.message().startsWith('Neuer') ? 'Umbenannt' : 'Abend'));
  await ev(() => { state.type = 'movie'; state.gsel = { comedy: 1 }; state.opts.minVote = 7; renderNav(); }); await w(200);
  await ev(() => document.querySelector('[data-fmk="neu"]').click()); await w(500);
  check('gemerkt und als aktiv gezeigt', await ev(() => fmk.length === 1 && document.querySelector('#cats .fmk').classList.contains('inc') && !document.querySelector('[data-fmk="neu"]')));
  await shot('lesezeichen');
  await ev(() => document.querySelector('#cats .fmk').click()); await w(300);
  check('zweiter Tipp: rot', await ev(() => document.querySelector('#cats .fmk').classList.contains('exc') && state.gsel.comedy === 2)); await ev(() => document.querySelector('#cats .fmk').click()); await w(500);
  check('Filter aus räumt alles', await ev(() => state.type === 'all' && !Object.keys(state.gsel).length && !state.opts.minVote && fmk.length === 1));
  await ev(() => { state.gsel = { horror: 1 }; renderNav(); document.querySelector('#cats .fmk').click(); }); await w(500);
  check('ein Tipp stellt alles wieder ein, frei Gewähltes bleibt', await ev(() => state.type === 'movie' && state.gsel.comedy === 1 && state.gsel.horror === 1 && state.opts.minVote === 7));
  await ev(() => { document.querySelector('#cats .fmk').click(); document.querySelector('#cats .fmk').click(); }); await w(500);
  check('danach ist alles wie vorher', await ev(() => state.gsel.horror === 1 && state.type === 'all'));
  await ev(() => katMenu(document.querySelector('#cats .fmk'))); await w(300); await p.click('[data-fa="name"]'); await w(300);
  check('umbenennen', await ev(() => fmk[0].n === 'Umbenannt'));
  await ev(() => { while (fmk.length < 3) fmk.push({ id: 'x' + fmk.length, n: 'Test', v: { ...fmkJetzt(), gsel: { drama: fmk.length } } }); state.gsel = { horror: 1 }; renderNav(); });
  check('höchstens drei', await ev(() => document.querySelectorAll('#cats .fmk').length === 3 && !document.querySelector('[data-fmk="neu"]')));
  await ev(() => { fmk = [fmk[0]]; fmkSetz(fmk[0].v); katMenu(document.querySelector('#cats .fmk')); }); await w(300);
  await p.click('[data-fa="weg"]'); await w(500);
  check('Löschen fragt nach', await ev(() => fmk.length === 1 && openDialogs().length === 1)); await zu();
  check('Sicherung enthält Lesezeichen', await ev(() => { store.set('su_fmk', fmk); return backupText().includes('_fmk'); }));
  await ev(() => fmkSetz({ type: 'all', sort: { key: 'pop', dir: 'desc' }, gsel: {}, psel: {}, o: { ...FMK_O } })); await w(1500);

  // ⏸ Serie ruht
  await ev(async () => {
    for (const [id, title] of [[1396, 'Breaking Bad'], [1399, 'Game of Thrones']]) progress['tv:' + id] = { type: 'tv', id, title, eps: { 1: [1, 2] }, updated: Date.now(), knownLast: '1:1' };
    saveProgress(); state.opts.nxHomeOpen = true; await renderHomeNext();
  });
  await w(500);
  const nx = p.locator('#homeNext .nx[data-id="1399"] .nxp'); await nx.scrollIntoViewIfNeeded();
  const b = await nx.boundingBox(); await p.mouse.move(b.x + 20, b.y + 20); await p.mouse.down(); await w(750); await p.mouse.up(); await w(900);
  check('lange drücken: Serie ruht, Fenster bleibt zu', await ev(() => !!progress['tv:1399'].ruht && !document.querySelector('#homeNext .nx[data-id="1399"]') && !$('#detail').open && !!document.querySelector('[data-ruhauf]')));
  await ev(() => document.querySelector('[data-ruhauf]').click()); await w(600); await shot('ruht');
  await ev(() => document.querySelector('#homeNext .nx.ruh [data-ruh]').click()); await w(700);
  check('wecken holt sie zurück', await ev(() => !progress['tv:1399'].ruht && !!document.querySelector('#homeNext .nx[data-id="1399"]:not(.ruh)')));
  await ev(() => { ruhSetz('tv:1399', true, true); setSeasonEps('tv:1399', 1, [1, 2, 3]); });
  check('die nächste abgehakte Folge weckt sie', await ev(() => !progress['tv:1399'].ruht));
  await ev(() => openDetail('tv', 1399)); await p.waitForSelector('#dProgDone [data-ruh]', { state: 'attached' }); await w(500);
  await ev(() => { $('#dProg').open = true; document.querySelector('#dProgDone [data-ruh]').click(); }); await w(400);
  check('auch im Serien-Fenster schaltbar', await ev(() => !!progress['tv:1399'].ruht && document.querySelector('#dProgDone [data-ruh]').textContent.includes('wecken')));

  // ⏱ Aufholplan (nächste Staffel nachgestellt)
  const plan = await ev(() => {
    const d = detailCache.get('tv:1399'), T = n => isoD(new Date(Date.now() + n * 864e5)), f = n => aufPlan('tv:1399', { ...d, seasons: [...d.seasons, { season_number: 9, air_date: T(n), episode_count: 6 }] });
    const l = [f(10), f(100), f(900), aufPlan('tv:1399', d)];
    d.seasons.push({ season_number: 9, air_date: T(38), episode_count: 6, name: 'Staffel 9' }); refreshProg(); return l;
  });
  check('Aufholplan rechnet richtig', plan[0].includes('in 10 Tagen · noch 70 Folgen, etwa 7 am Tag') && plan[1].includes('pro Woche') && plan[2].includes('entspannt') && plan[3] === '', plan.join(' | '));
  await ev(() => $('#dAuf').scrollIntoView({ block: 'center' })); await w(400); await shot('aufholplan');
  check('steht über dem Fortschritt', await ev(() => $('#dAuf').textContent.includes('Staffel 9 in 38 Tagen')));
  await browser.close(); finish(errors);
})();
