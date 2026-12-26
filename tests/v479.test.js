// Abo-Endspurt, „Bis wann?“ bei Zufall, Plakate aus anderen Ländern (nur Beispieldaten)
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v479-${n}.png`) }), wart = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).then(() => true, () => false);
  const zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  await p.setViewportSize({ width: 360, height: 740 }); await wart(() => state.groups.length > 20);
  // Abo-Endspurt: feste Verfügbarkeit, damit der Test nicht vom Tagesstand abhängt
  await ev(async () => {
    for (const k of Object.keys(watch)) delete watch[k]; for (const k of Object.keys(progress)) delete progress[k];
    const nf = state.groups.find(g => g.name === 'Netflix').ids[0], dp = state.groups.find(g => g.name === 'Disney Plus').ids[0];
    const T = [['movie:603', [nf]], ['movie:27205', [nf]], ['movie:155', [nf, dp]], ['tv:66732', [nf]], ['tv:1396', [nf]], ['movie:157336', [dp]], ['movie:680', [nf]]];
    for (const [k, ids] of T) { const [t, id] = k.split(':'), x = await titleDetails(t, Number(id)); providerCache.set(k, { ids, rb: [], link: '' }); if (k === 'tv:66732') progress[k] = { ...record(Object.assign(norm(x, 'tv'), { type: 'tv' })), eps: { 1: [1, 2], 2: [1] }, started: 1, updated: 2 }; else watch[k] = { ...record(norm(x, t)), added: 1 }; }
    seen['movie:680'] = { ...watch['movie:680'], seenAt: Date.now() }; delete state.opts.aboTempo;
    const s = new Set(state.selected); state.groups.find(g => g.name === 'Disney Plus').ids.forEach(i => s.add(i)); state.groups.find(g => g.name === 'Netflix').ids.forEach(i => s.add(i)); state.selected = [...s]; aboSync(true);
    const x = aboLade().find(x => x.n === 'Netflix'); x.bis = aboTagPlus(today(), 2); x.hb = 1; aboAuf();
  });
  const NF = '[data-abi]:has(.aboh b)'; await ev(() => { const x = aboLade().find(x => x.n === 'Netflix'); $(`[data-abi="${x.i}"]`).id = ''; });
  const nfs = await ev(() => `[data-abi="${aboLade().find(x => x.n === 'Netflix').i}"]`);
  check('Knopf nennt die Tage', await ev(s => /Reicht die Zeit\? Noch 3 Tage/.test($(s + ' .abes').textContent), nfs), await ev(s => $(s + ' .abes').textContent, nfs));
  await p.click(nfs + ' [data-abe]'); check('Liste kommt', await wart(s => document.querySelectorAll(s + ' .abel').length > 0, nfs));
  const l = await ev(s => [...document.querySelectorAll(s + ' .abel')].map(b => [b.dataset.abk, b.classList.contains('nein'), b.querySelector('small').textContent]), nfs);
  check('Nur, was allein hier läuft und offen ist', l.map(x => x[0]).sort().join() === 'movie:27205,movie:603,tv:1396,tv:66732', JSON.stringify(l));
  check('Angefangenes zuerst', l[0][0] === 'tv:66732' && /noch \d+ Folgen/.test(l[0][2]), JSON.stringify(l[0]));
  check('Zu Langes markiert, Filme passen', l.find(x => x[0] === 'tv:1396')[1] && !l.find(x => x[0] === 'movie:603')[1]);
  check('Hinweis auf andere Dienste', await ev(s => /1 weiterer Titel läuft auch bei deinen anderen/.test($(s + ' .abeb').textContent), nfs)); await ev(s => $(s).scrollIntoView(), nfs); await shot('endspurt');
  const vor = await ev(s => $(s + ' .abeb p').textContent, nfs); await p.click(nfs + ' [data-abh="1"]'); check('Zeit am Tag ändert das Ergebnis', vor !== await ev(s => $(s + ' .abeb p').textContent, nfs) && await ev(() => state.opts.aboTempo === 1), vor);
  check('kein Seitenscrollen', await ev(() => $('#aboDlg').scrollWidth <= innerWidth + 1 && [...$$('#aboB button')].every(b => b.getBoundingClientRect().right <= innerWidth)));
  await ev(() => { const x = aboLade().find(x => x.n === 'Netflix'); x.bis = ''; delete x.hb; aboAuf(); }); await p.click(nfs + ' [data-abe]'); check('Ohne Ende: wie viele Tage es dauert', await wart(s => /Bei 1 Std\. am Tag bist du in etwa \d+ Tagen durch/.test($(s + ' .abeb')?.textContent || ''), nfs)); await shot('ohneende');
  await p.click(nfs + ' .abeb [data-aba="edit"]'); check('Ende eintragen öffnet das Formular', await ev(s => !!$(s + ' [data-abf="bis"]'), nfs)); await zu();
  await ev(() => { for (const k of Object.keys(watch)) delete watch[k]; for (const k of Object.keys(progress)) delete progress[k]; aboAuf(); }); await p.click(nfs + ' [data-abe]'); check('Nichts offen: klare Aussage', await wart(s => /nichts offen/.test($(s + ' .abeb')?.textContent || ''), nfs)); await zu();
  // Bis wann?
  await p.clock.install({ time: new Date('2026-05-04T20:00:00') }).catch(() => {});
  await ev(() => { state.opts.rndTime = 0; delete state.opts.rndBis; openRandom(); }); await w(300);
  check('Zeit-Knöpfe passen in die Breite', await ev(() => [...$$('#rndTime button')].every(b => b.getBoundingClientRect().right <= innerWidth && b.scrollWidth <= b.clientWidth + 1)));
  check('Uhrzeit erst nach dem Antippen', await ev(() => $('#rndBis').hidden)); await p.click('[data-t="-1"]');
  check('Vorschlag gut zwei Stunden später', await ev(() => { const m = rndMin(); return !$('#rndBis').hidden && m >= 120 && m <= 135; }), await ev(() => rndBisJetzt + ' ' + rndMin()));
  await p.clock.runFor(8000).catch(() => {}); const da = await wart(() => $$('#rndResult .card').length === 3 && !$('#rndResult').classList.contains('busy')); check('drei Vorschläge', da);
  check('jeder mit Ende vor der Uhrzeit', await ev(() => { const M = z => { const [h, m] = z.split(':'); return (+h * 60 + +m + 720) % 1440; }, G = M(rndBisJetzt); return $$('#rndResult .rfert').length === 3 && [...$$('#rndResult .rfert')].every(x => M(/(\d\d:\d\d)/.exec(x.textContent)[1]) <= G + 1); }), await ev(() => [...$$('#rndResult .rfert')].map(x => x.textContent).join(' | ') + ' bis ' + rndBisJetzt)); await shot('biswann');
  check('Rechnet über Mitternacht', await ev(() => { const n = new Date(); const z = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); return Math.abs(bisMin(z(new Date(+n + 300 * 6e4))) - 300) <= 1 && bisMin(z(new Date(+n - 5 * 6e4))) === 0 && bisMin('quatsch') === 0; }));
  await ev(() => { rndBisJetzt = (() => { const d = new Date(Date.now() - 6e5); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); })(); return rollDice(); }); check('Vergangene Uhrzeit wird erklärt', await ev(() => /schon vorbei/.test($('#rndStatus').textContent) && !$('#rndResult').classList.contains('busy')));
  await p.click('[data-t="90"]'); check('Andere Dauer blendet die Uhrzeit aus', await ev(() => $('#rndBis').hidden && state.opts.rndTime === 90)); await zu();
  // Plakate
  await ev(() => openDetail('movie', 120467)); await wart(() => $('#detail').open && detailCache.get('movie:120467')); await p.clock.runFor(1500).catch(() => {}); await w(800); await ev(() => openPosterBig());
  check('Knopf „Andere Länder“ erscheint', await wart(() => !$('#gWelt').hidden)); await p.clock.runFor(1500).catch(() => {}); await p.click('#gWelt'); await w(2500);
  check('Deutsch zuerst, dann Original, jede Sprache einmal', await ev(() => { const t = [...$$('#gGrid figcaption')].map(x => x.textContent); return t.length >= 5 && t[0] === 'Deutsch' && /Englisch · Original/.test(t[1]) && new Set(t).size === t.length; }), await ev(() => [...$$('#gGrid figcaption')].map(x => x.textContent).slice(0, 6).join())); await shot('plakate');
  check('Leiste passt', await ev(() => [...$$('#gallery .gbar button, #gCount')].filter(b => b.offsetWidth).every(b => b.getBoundingClientRect().right <= innerWidth && b.getBoundingClientRect().left >= 0)));
  await p.click('#gGrid [data-gi="2"]'); await p.clock.runFor(500).catch(() => {}); await w(500); check('Antippen zeigt es groß mit Sprache', await ev(() => $('#gGrid').hidden && $('#gCount').textContent === gal.txt[2]), await ev(() => $('#gCount').textContent)); await shot('plakat');
  await p.goBack().catch(() => {}); await w(400); check('Zurück führt erst zur Übersicht', await ev(() => $('#gallery').open && !$('#gGrid').hidden)); await p.goBack().catch(() => {}); await w(400); check('dann heraus', await ev(() => !$('#gallery').open && $('#detail').open));
  await ev(() => openGallery(0)); await wart(() => gal.urls.length > 3); check('Normale Galerie unverändert', await ev(() => !gal.txt && !$('#gGrid').classList.contains('welt') && !$('#gGridBtn').hidden)); await wart(() => !$('#gWelt').hidden); check('Leiste passt auch mit drei Knöpfen', await ev(() => [...$$('#gallery .gbar button, #gCount')].filter(b => b.offsetWidth).length === 4 && [...$$('#gallery .gbar button, #gCount')].every(b => b.getBoundingClientRect().right <= innerWidth && b.getBoundingClientRect().left >= 0))); await shot('galerie');
  await ev(() => { PLAK.set('movie:120467', [{}, {}]); $('#gallery').close(); openPosterBig(); }); await w(500); check('Zu wenig Auswahl: kein Knopf', await ev(() => $('#gWelt').hidden));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
