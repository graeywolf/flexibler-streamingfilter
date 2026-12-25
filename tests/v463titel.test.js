// v4.63: Titel-Fenster mit vier Reitern, leere Listen einheitlich
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(700); };
  const auf = async (t, id) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await warte(k => detailKey === k && $('#dTabs'), t + ':' + id); await w(900); };
  const an = () => ev(() => $('#dTabs .an')?.dataset.dtab), da = () => ev(() => $$('#dTabs button').filter(b => !b.hidden).map(b => b.dataset.dtab).join(''));
  const tab = async t => { await p.click(`#dTabs [data-dtab="${t}"]`); await w(500); }, shot = n => p.screenshot({ path: `${OUT}/v463titel-${n}.png` });
  const wo = l => ev(l => l.filter(([q, t]) => $(q)?.closest('.dpane')?.dataset.dp !== t).map(x => x[0]).join(), l);
  await p.setViewportSize({ width: 360, height: 780 });

  // Film: nichts verloren, alles am richtigen Platz
  await ev(() => { delete state.opts.dtab; state.opts.dev = true; }); await auf('movie', 120); check('Film: vier Reiter, Entdecken zuerst', await da() === 'erim' && await an() === 'e', await da());
  const F = [...['ensemble', 'path', 'fran', 'recs'].map(a => [`#detail [data-act="${a}"]`, 'e']), ['#dKnown', 'e'], ['#recBox', 'e'], ['[data-act="coll"]', 'r'], ['#collBox', 'r'], ['[data-act="who"]', 'r'], ['#dFeat', 'i'], ['#dVorl', 'i'], ['#dOst', 'i'], ['#dRev', 'i'], ['#dMx', 'm'], ['#dPanes .links', 'm'], ['[data-act="devraw"]', 'm']];
  check('Film: alle Bereiche da', !await wo(F), await wo(F)); check('Links vollständig', await ev(() => ['TMDB', 'JustWatch', 'IMDb'].every(t => $$('#dPanes .links a').some(a => a.textContent === t))));
  check('Reihe lädt erst beim Öffnen', await ev(() => !$('#collBox').innerHTML)); await tab('r'); check('Reihe steht ohne weiteren Tipp da', await warte(() => $$('#collBox .card').length >= 3)); await shot('reihe');
  await tab('i'); check('Vorlage und Meinungen im Reiter Inhalt', await warte(() => /Buch/.test($('#dVorl').textContent) && $('#dRevD'))); check('„Was kommt darin vor?“ bleibt zu', await ev(() => !$('#dFeat').open && !$('#ftBody').innerHTML));
  await tab('m'); check('Mehr ist gleich offen', await warte(() => $('#dMx').open && /Mio/.test($('#dMxB').textContent)));
  check('360 px: kein seitliches Scrollen', await ev(() => $('#dTabs').scrollWidth <= $('#dTabs').clientWidth && $('#detailBody').scrollWidth <= $('#detailBody').clientWidth));
  await p.keyboard.press('ArrowLeft').catch(() => {}); await ev(() => $('#dTabs .an').focus()); await tab('m'); await p.keyboard.press('ArrowRight'); await w(300); check('Pfeiltasten wechseln', await an() === 'e', await an());

  // Kein Höhensprung
  await tab('r'); await w(1500); const y0 = await ev(() => { const B = $('#detailBody'); B.scrollTop += $('#dTabs').getBoundingClientRect().top - B.getBoundingClientRect().top - 70; return [B.scrollTop, $('#dTabs').getBoundingClientRect().top]; }); let sp = 0;
  for (const t of ['i', 'm', 'e', 'r', 'i']) { await tab(t); sp = Math.max(sp, await ev(y => Math.abs($('#dTabs').getBoundingClientRect().top - y), y0[1])); } check('Reiterwechsel ohne Sprung', y0[0] > 50 && sp < 2, y0[0] + ' · ' + sp);
  await ev(() => rerenderDetail()); await w(300); check('Neuzeichnen: Reiter und Stelle bleiben', await an() === 'i' && await ev(y => Math.abs($('#dTabs').getBoundingClientRect().top - y) < 3, y0[1]));

  // Gemerkt je Art, Reiter ohne Inhalt
  await zu(); await auf('movie', 27205); check('Film ohne Reihe: Reiter fehlt', await da() === 'eim', await da()); check('gewählter Reiter gilt für Filme', await an() === 'i');
  await auf('tv', 66732); check('Serien haben ihren eigenen', await an() === 'e'); const S = [...['ephm', 'epcurve', 'snet', 'who', 'ensemble', 'path', 'fran', 'recs'].map(a => [`#detail [data-act="${a}"]`, 'e']), ...['#dBis', '#dAuf', '#dProg', '#dSeasons', '#dSeasonPick'].map(q => [q, 'r']), ['#dFeat', 'i'], ['#dVorl', 'i'], ['#dOst', 'i'], ['#dRev', 'i'], ['#dMx', 'm'], ['#dPanes .links', 'm']];
  check('Serie: alle Bereiche da', await da() === 'erim' && !await wo(S), await wo(S)); check('heißt bei Serien Staffeln', await ev(() => /Staffeln/.test($('[data-dtab="r"]').textContent)));
  check('360 px: Serie passt', await ev(() => $('#dTabs').scrollWidth <= $('#dTabs').clientWidth)); await tab('m');
  await p.goBack(); await warte(() => detailKey === 'movie:27205' && $('#dTabs')); await w(700); check('Zurück: gleicher Reiter', await an() === 'i', await an()); await zu();

  // Angefangene Serie
  await ev(() => { progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', eps: { 1: [1, 2] }, updated: Date.now() }; }); await auf('tv', 1396); check('angefangene Serie startet bei Staffeln', await an() === 'r' && await ev(() => $('#dProg').checkVisibility())); await shot('staffeln');
  await tab('i'); await zu(); await auf('tv', 1396); check('… auch wenn sonst ein anderer gemerkt ist', await an() === 'r'); await zu();
  await ev(() => { progress['tv:1396'].ruht = 1; }); await auf('tv', 1396); check('ruhende Serie: gemerkter Reiter', await an() === 'i'); await zu(); await ev(() => { delete progress['tv:1396']; state.opts.dtab = { tv: 'e' }; });

  // Sprünge
  await ev(() => { news = [{ id: 1399, type: 'tv', kind: 'ep', title: 'GoT', text: 'x', at: Date.now(), read: true }]; renderNews(); $('#newsDlg').showModal(); }); await p.click('#newsList .news'); await warte(() => detailKey === 'tv:1399' && $('#dTabs')); await w(600); check('Neuigkeit zu einer Folge öffnet Staffeln', await an() === 'r'); await zu();
  await ev(() => { staf['tv:1399'] = { ...stafRec('tv:1399'), id: 1399, title: 'GoT', s: 8 }; stafMal(); $('#stafDlg').showModal(); }); await p.click('[data-stt="1399"]'); await warte(() => detailKey === 'tv:1399' && $('#dTabs')); await w(600); check('Erinnerung öffnet Staffeln', await an() === 'r'); check('Sprung ändert das Gemerkte nicht', await ev(() => state.opts.dtab.tv === 'e'));
  await zu(); await ev(() => { delete staf['tv:1399']; news = []; });

  // Einfach-Modus, alles aus
  await ev(() => { delete state.opts.dtab; setMode('easy'); }); await auf('movie', 120); check('Einfach: Ähnliche Titel und Reihe bleiben', await da() === 'erim' && await ev(() => $('#dEntd').hidden && $('#detail [data-act="recs"]').checkVisibility()));
  await ev(() => { state.opts.btns = Object.fromEntries(BTNS.map(b => [b[0], false])); state.opts.fx_known = false; applyBtns(); $('#dKnown').innerHTML = ''; dTabs(); }); await w(300); check('leere Reiter fallen weg', await da() === 'im' && await an() === 'i', await da()); await zu();
  await ev(() => { delete state.opts.btns; delete state.opts.fx_known; setMode('normal'); state.opts.kid = 'on'; applyMotion(); }); await auf('movie', 12); check('Kindermodus: Reiter da', await da() === 'erim', await da()); await shot('kind'); await zu(); await ev(() => { delete state.opts.kid; applyMotion(); });

  // Leere Listen: Bild, Satz, Knopf
  await fresh(p); const ok = q => warte(q => { const x = $(q); return x && x.checkVisibility() && x.querySelector('.ding')?.offsetWidth > 40 && x.querySelector('p').textContent.length > 10 && x.querySelector('[data-leer]'); }, q, 9000), ge = (v, f) => ev(([v, f]) => { Object.assign(state, { type: 'all', view: v }, f || {}); renderNav(); loadView(true); }, [v, f]);
  await ev(() => { for (const o of [watch, seen, progress]) for (const k in o) delete o[k]; });
  await ge('watch'); check('Merkliste behält den Kinosaal', await warte(() => $('.hall canvas') && $('#status [data-leer="disc"]') && !$('#status .ding')));
  await ge('seen'); check('Gesehen', await ok('#status .leerk')); await ge('stats'); check('Statistik', await ok('#status .leerk')); await ge('people', { pcards: true }); check('Karten', await ok('#cList .leerk'));
  await ge('people', { pcards: false, proom: false, pquery: 'zzqqxx' }); check('Personen ohne Treffer', await ok('#grid .leerk')); await p.click('[data-leer="pq"]'); check('Knopf leert die Suche', await warte(() => $$('#grid .people > *').length > 5));
  await ge('more', { more: 'studio', studio: null }); await warte(() => $('#grid .studio')); await p.fill('#studioSearch', 'zzqqxx'); check('Studios ohne Treffer', await ok('#grid .leerk')); await p.click('[data-leer="sq"]'); check('Knopf zeigt alle Studios', await warte(() => $$('#grid .studio').length > 5));
  await ev(() => { calEntries = []; }).catch(() => {}); await ev(() => openCalendar()); check('Kalender', await ok('#calList .leerk')); await ev(() => { const d = new Date(); d.setMonth(d.getMonth() + 2, 15); calEntries.push({ id: 'z', date: isoD(d), title: 'Test' }); renderCalendar([]); }); await p.click('[data-leer="cal"]'); check('Knopf springt zum nächsten Termin', await ev(() => $$('#calList .ce').length === 1)); await ev(() => { calEntries.pop(); }); await zu();
  await ev(() => { news = []; renderNews(); $('#newsDlg').showModal(); }); check('Neuigkeiten', await ok('#newsList .leerk')); await p.click('[data-leer="leute"]'); check('Knopf führt zu Personen', await ev(() => state.view === 'people' && !topDialog()));
  await ev(() => stafAuf()); check('Staffelliste', await ok('#stafList .leerk')); await p.click('[data-leer="serie"]'); check('Knopf führt zu Serien', await ev(() => state.view === 'discover' && state.type === 'tv' && !topDialog()));
  await ev(() => { watch['movie:13'] = { type: 'movie', id: 13, title: 'Forrest Gump', added: 1 }; lists.push({ id: 'x1', name: 'Test' }); state.opts.watchFilter = 'x1'; }); await ge('watch'); check('Eigene Liste', await ok('#status .leerk') && await ev(() => !$('.hall')));
  await ge('watch', { type: 'tv' }); check('Nur Serien gewählt: sagt nicht „leer“', await warte(() => /Keine Serien auf deiner Merkliste/.test($('#status').textContent))); await p.click('[data-leer="typ"]'); await w(500); check('Knopf zeigt beides', await ev(() => state.type === 'all'));
  await ev(() => { state.opts.watchFilter = 'ul'; }); await ge('watch'); check('Nutzerlisten', await ok('#status .leerk'));
  await browser.close(); finish(errors);
})().catch(e => { console.log('✗ Abbruch: ' + e.message); process.exit(1); });
