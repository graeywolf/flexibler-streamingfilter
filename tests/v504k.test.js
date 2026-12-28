// 4.77: Suche trotz vergessener Filter, Kalender ab heute, Würfel aus der Merkliste, Suchwörter in der Hilfe, bekannte Dienste zuerst, Einrichtung
const { start, closeDialogs, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms), shot = n => p.screenshot({ path: `${OUT}/v504k-${n}.png` });
  const da = n => p.waitForFunction(n => $$('#grid > .card').length >= n && !state.loading, n, { timeout: 40000 });
  await closeDialogs(p); await da(5);
  // Namenssuche gehorcht keinem Filter von vorher
  const kat = await ev(() => { const b = $$('#cats [data-cat]').find(b => /Komödie/.test(b.textContent)); b?.click(); return !!b; });
  await w(600); await da(3);
  check('Genre-Filter ist an', kat && await ev(() => Object.keys(state.gsel).length > 0));
  await p.locator('#btnSearch').click(); await w(500);
  await p.locator('#search').fill('Matrix'); await p.waitForFunction(() => state.query === 'Matrix' && !state.loading && $$('#grid > .card').length > 2, null, { timeout: 30000 });
  check('„Matrix“ kommt trotz Filter „Komödie“ und steht vorn', await ev(() => $('#grid > .card').dataset.id === '603'), await ev(() => $('#status').textContent));
  check('eingrenzen bleibt anbietbar', await ev(() => !!$('#status [data-qall]')));
  await p.waitForSelector('#grid > .pstrip', { timeout: 15000 }).catch(() => {}); await w(500); await shot('suche');
  const lage = await ev(() => { const s = $('#grid > .pstrip'), c = $('#grid > .card'); return s ? [c.getBoundingClientRect().top, s.getBoundingClientRect().top] : null; });
  check('genauer Titel steht über den Personen', !lage || lage[0] < lage[1], JSON.stringify(lage));
  await ev(() => $('#status [data-qall]').click()); await w(1500); await p.waitForFunction(() => !state.loading, null, { timeout: 30000 });
  check('Knopf grenzt ein', await ev(() => state.qAll !== state.query));
  await p.locator('#search').fill('Tom Hanks'); await p.waitForFunction(() => state.query === 'Tom Hanks' && !state.loading, null, { timeout: 30000 }); await w(1500);
  check('bei einem Namen bleiben die Personen oben', await ev(() => { const s = $('#grid > .pstrip'), c = $('#grid > .card'); return !!s && (!c || s.getBoundingClientRect().top < c.getBoundingClientRect().top); }));
  await ev(() => $('#searchClose').click()); await w(800); await da(3);
  // Nichts gefunden: Ausweg
  await ev(() => { state.type = 'movie'; state.opts.yearVal = 1890; state.opts.yearMode = 'lte'; saveOpts(); renderNav(); loadView(true); });
  await p.waitForSelector('#status [data-filterweg]', { timeout: 30000 }).catch(() => {});
  check('„Filter zurücksetzen“ steht bei „Nichts gefunden“', await p.locator('#status [data-filterweg]').count() === 1, await ev(() => $('#status').textContent)); await shot('nichts');
  await ev(() => $('#status [data-filterweg]')?.click()); await da(5).catch(() => {});
  check('und räumt auf', await ev(() => !filterAn() && $$('#grid > .card').length > 4));
  // Kalender
  await ev(async () => {
    const d = n => { const x = new Date(); x.setDate(n); return isoD(x); }, h = new Date().getDate(); state.opts.calAuto = false; const last = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    calEntries = []; if (h > 1) calEntries.push({ id: 'a', date: d(1), title: 'Vorbei' }); calEntries.push({ id: 'b', date: d(Math.min(last, h)), title: 'Heute' }); await openCalendar();
  });
  await w(500);
  check('Kalender: Heute steht oben, Vergangenes in der Klappe', await ev(() => { const h = new Date().getDate(), o = $$('#calList > .ce'); return o.length === 1 && /Heute/.test(o[0].textContent) && (h === 1 || /Vorbei/.test($('#calList details.calalt')?.textContent || '')); })); await shot('kalender');
  if (await ev(() => new Date().getDate() > 1)) { await ev(() => $(`#calGrid .day[data-ds$="-01"]:not(.out)`).click()); await w(300); check('Tag antippen öffnet die Klappe', await ev(() => $('#calList details.calalt').open && /Vorbei/.test($('#calList .ce.sel')?.textContent || ''))); }
  await closeDialogs(p);
  // Würfel nur aus der Merkliste
  await ev(() => { [['movie', 603], ['movie', 155], ['movie', 13]].forEach(([t, id]) => { watch[t + ':' + id] = { type: t, id, title: 't' + id, added: 1 }; }); state.opts.showAll = true; state.opts.rndTime = 0; saveOpts(); openRandom(); });
  await w(500); await p.locator('#rndWo [data-rw="1"]').click();
  await p.waitForFunction(() => $$('#rndResult .card').length === 3 && !$('#rndResult').classList.contains('busy') && $$('#rndResult .card').every(c => watch['movie:' + c.dataset.id]), null, { timeout: 30000 }).catch(() => {});
  check('Würfel nimmt nur Gemerktes', await ev(() => $$('#rndResult .card').length === 3 && $$('#rndResult .card').every(c => watch['movie:' + c.dataset.id]))); await w(900); await shot('wuerfel');
  await ev(() => { state.opts.rndTime = 20; return rollDice(); }); check('zu wenig Zeit: klare Meldung', await ev(() => !$$('#rndResult .card').length && /Merkliste/.test($('#rndStatus').textContent)), await ev(() => $('#rndStatus').textContent));
  await ev(() => $('#rndWo [data-rw="0"]').click()); check('zurück auf alles', await ev(() => !state.opts.rndMerk));
  await w(1500); await closeDialogs(p);
  // Funde der Code-Prüfung: Noch nicht Erschienenes, Rückgängig nach Staffel-Haken, durchgezählte Serien
  await ev(() => { watch = { 'movie:603': { type: 'movie', id: 603, title: 'M', added: 1 } }; state.opts.rndMerk = true; state.opts.rndTime = 0; return rollDice(); });
  check('Würfel: ein Gemerkter, ein Vorschlag', await ev(() => $$('#rndResult .card').length === 1));
  await ev(async () => { const d = await titleDetails('movie', 603), r = d.release_date; d.release_date = '2099-01-01'; RND_SHOWN.clear(); await rollDice(); d.release_date = r; });
  check('Würfel schlägt nichts vor, was es noch nicht gibt', await ev(() => !$$('#rndResult .card').length), await ev(() => $('#rndStatus').textContent));
  await ev(() => { state.opts.rndMerk = false; });
  await ev(async () => { const k = 'tv:87108'; await titleDetails('tv', 87108); progress[k] = { type: 'tv', id: 87108, title: 'C', eps: { 1: [1, 2, 3, 4, 5] }, updated: 1 }; diary = [1, 2, 3, 4, 5].map(e => ({ t: 1000 + e, k, s: 1, e })); await openDetail('tv', 87108); });
  await p.waitForFunction(() => detailKey === 'tv:87108' && detailCache.get('tv:87108'), null, { timeout: 20000 }); await ev(() => toggleSeason(1)); await w(500);
  check('Staffel-Haken weg', await ev(() => !progress['tv:87108'])); await ev(() => $('#toast')._undo()); await w(500);
  check('↶ holt den Fortschritt zurück, Tagebuch bleibt', await ev(() => progress['tv:87108']?.eps[1].length === 5 && diary.filter(x => x.k === 'tv:87108' && x.s === 1).length === 5), await ev(() => JSON.stringify([progress['tv:87108']?.eps, diary.length])));
  await closeDialogs(p);
  await ev(async () => { const d = await titleDetails('tv', 37854); detailCache.set('tv:37854', d); progress['tv:37854'] = { type: 'tv', id: 37854, title: d.name, eps: { 1: range(1, 61), 2: [1, 2, 3] }, updated: 2 }; openFuehrer(37854, { s: 2, e: 0 }); });
  await p.waitForSelector('#fgB .fge', { timeout: 30000 }); await w(800); await shot('durchgezaehlt');
  const op = await ev(() => { const l = $$('#fgB .fge'); return { ok: l.slice(0, 3).every(x => /✓/.test(x.textContent)) && !/✓/.test(l[3].textContent), ziel: l[3].classList.contains('ziel'), t: l[3].querySelector('.note').textContent }; });
  check('Durchgezählte Serie: ✓ und nächste Folge stimmen', op.ok && op.ziel, JSON.stringify(op));
  await closeDialogs(p);
  // Suchwörter in der Hilfe
  await ev(() => openHelp()); await w(300);
  const such = q => ev(q => { const i = $('#goQ'); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); return $$('#goGrps .gor').filter(x => !x.hidden).length; }, q);
  for (const q of ['bewerten', 'abhaken', 'backup', 'umzug', 'export', 'erinnerung', 'jugendschutz', 'sprache', 'design', 'löschen', 'würfel', 'energy', 'vibration']) { const n = await such(q); check(`Hilfe-Suche „${q}“`, n > 0 && n < 45, String(n)); }
  check('Unsinn findet nichts', await such('xyzzyq') === 0);
  await closeDialogs(p);
  // Dienste
  await ev(() => openSettings()); await w(500);
  const di = await ev(() => { provSnap = null; dialogSelection = []; buildProvSnap(); return provSnap[2][1].slice(0, 12).map(g => g.name); });
  check('RTL+ und HBO Max stehen unter den bekannten', di.some(x => /^RTL/i.test(x)) && di.some(x => /^HBO Max/i.test(x)) && /Netflix/.test(di[0]), di.join(', '));
  await closeDialogs(p);
  // Begrüßung: installieren steht vor dem Schlüssel
  await ev(() => showWelcome()); await w(300); await shot('willkommen');
  check('Installieren ist Schritt 1, Schlüssel Schritt 2', await ev(() => { const l = $$('#helpBody .steps li').map(x => x.textContent); return l.length === 4 && /installieren/i.test(l[0]) && /Schlüssel/.test(l[1]); }));
  await closeDialogs(p);
  // Filmreihe und Abo-Optimierer
  await ev(() => openDetail('movie', 603)); await p.waitForSelector('#detailBody [data-act="coll"]', { state: 'attached', timeout: 20000 });
  await ev(() => { dTabAuf('r'); return $('#collBox').innerHTML || showCollection(); }); await p.waitForSelector('#collBox .cnum', { timeout: 20000 }); await ev(() => $('#collBox .collrow').scrollIntoView({ block: 'center' })); await w(1500); await shot('reihe');
  const ub = await ev(() => { const c = $('#collBox .collitem'), n = c.querySelector('.cnum').getBoundingClientRect(), po = c.querySelector('.poster').getBoundingClientRect(); return [...c.querySelectorAll('.poster *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.width < po.width * .8 && r.left < n.right && r.right > n.left && r.top < n.bottom && r.bottom > n.top; }).map(e => e.className || e.tagName).concat(n.top >= po.top && n.bottom <= po.bottom && n.left >= po.left ? [] : ['außerhalb']); });
  check('Nummer verdeckt nichts', !ub.length, ub.join(', '));
  await closeDialogs(p);
  await ev(() => { const e = document.createElement('div'); e.id = 'optT'; e.innerHTML = '<div class="ring" id="rT" style="width:96px;height:96px;position:fixed;z-index:9;left:40px;top:200px"><b></b></div>'; document.body.append(e); liquidRing($('#rT'))(52); }); await w(2500); await shot('ring');
  await browser.close(); finish(errors);
})();
