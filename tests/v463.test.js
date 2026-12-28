// v4.63: Punkte aus der Prüfung „Täglicher Nutzer“ (Nummern wie dort)
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(700); };
  const auf = async (t, id) => { await ev(([t, id]) => openDetail(t, id), [t, id]); await warte(k => detailKey === k && $('#dEntd'), t + ':' + id); await w(700); };
  const meldung = () => ev(() => toastDa() ? $('#toast').textContent : ''), shot = n => p.screenshot({ path: `${OUT}/v463-${n}.png` });
  const zurueck = async () => { await p.goBack(); await w(900); };
  const liste = async (v = 'watch') => { await ev(v => { hideToast(); state.type = 'all'; state.lsq = ''; $('#lsQ').value = ''; state.opts.watchFilter = state.opts.seenFilter = 'all'; state.view = v; renderNav(); loadView(true); }, v); await warte(() => $$('#grid > .card').length); await w(900); };
  const lang = async (k, m) => { const [t, id] = k.split(':'), c = p.locator(`#grid > .card[data-type="${t}"][data-id="${id}"] .poster`); await c.scrollIntoViewIfNeeded(); await w(200); const b = await c.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await w(800); await p.mouse.up(); await w(250); if (m === 'move' && await ev(() => state.view === 'watch')) m = 'seennow'; await p.click(`#tileMenu [data-tm="${m}"]`); await w(600); };
  const tipp = async k => { const [t, id] = k.split(':'); await p.locator(`#grid > .card[data-type="${t}"][data-id="${id}"] .title`).click(); await w(200); };
  const tb = k => ev(k => diary.filter(x => x.k === k && x.s == null).length, k);

  await ev(async () => {
    for (const id of [27205, 603, 238, 13]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() - id };
    for (const id of [1396, 1399]) { const d = await titleDetails('tv', id); watch['tv:' + id] = { ...record(norm(d, 'tv')), added: Date.now() - id }; }
    progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', poster: null, eps: { 1: [1, 2] }, updated: Date.now() - 1e6 }; saveProgress(); saveWatch();
  });

  // 1–3 voller Speicher
  const voll = () => ev(() => { Storage.prototype._s ??= Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new DOMException('voll', 'QuotaExceededError'); }; }), frei = () => ev(() => { Storage.prototype.setItem = Storage.prototype._s; });
  await liste(); await voll();
  await ev(() => { staf['tv:1399'] = { title: 'Test', s: 1 }; store.set('su_staf', staf); ulist.push({ id: 7, name: 'Probe' }); ulSave(); store.set('su_mst', [{ key: 'x', n: 'y' }]); }); await w(200);
  check('1 Nebendaten: roter Hinweis', await ev(() => !!$('#stVoll')));
  const bk = await ev(() => { const d = JSON.parse(backupText()).data; return [d.su_staf, d.su_ulist, d.su_mst].join(' '); }); check('1 … und in der Sicherung', /tv:1399/.test(bk) && /Probe/.test(bk) && /"y"/.test(bk), bk.slice(0, 120));
  check('1 … spätere Lese-Zugriffe sehen den neuen Stand', await ev(() => store.get('su_mst', [])[0]?.n === 'y'));
  await p.click('#typeSeg [data-type="movie"]'); await w(900); check('3 „Filme“ schaltet trotzdem um', await ev(() => state.type === 'movie' && $('#typeSeg .on').dataset.type === 'movie'));
  await ev(() => { state.opts.tidy = false; }); await p.click('#tabMore'); await w(700); check('3 🔥 öffnet', await ev(() => state.view === 'more')); await p.click('#tabPeople'); await w(700); check('3 👤 öffnet', await ev(() => state.view === 'people'));
  await frei(); await ev(() => { ulist.length = 0; ulSave(); store.set('su_mst', []); staf = {}; store.set('su_staf', staf); saveOpts(); store.set('su_sort', state.sort); store.set('su_gsel', state.gsel); store.set('su_ach', ach()); });
  await ev(() => { stBad.forEach(k => { if (stNeu.has(k)) store.set(k, JSON.parse(stNeu.get(k))); else store.set(k, ST_LIVE[k]()); }); }); await w(200);
  check('1 wieder Platz: Hinweis weg, gespeichert', await ev(() => !$('#stVoll') && !stNeu.size && localStorage.su_mst === '[]'));
  await ev(() => $('#bkDownload').click()); check('3 Zeitpunkt der Sicherung gemerkt', await ev(() => Date.now() - Number(localStorage.su_lastbackup) < 5000));
  await ev(() => { ['su_since', 'su_setupdone'].forEach(k => localStorage.removeItem(k)); });
  const zwei = await p.context().newPage(); await zwei.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException('voll', 'QuotaExceededError'); }; }); const zf = []; zwei.on('pageerror', e => zf.push(e.message));
  await zwei.goto(p.url()); check('2 Start mit vollem Speicher: Kacheln da', await zwei.waitForSelector('#grid .card', { timeout: 40000 }).then(() => true, () => false) && !zf.length, zf.join(' | ')); await zwei.close();

  // 4 „Schon gesehen“ im Kachelmenü
  await liste(); await lang('movie:603', 'move'); check('4 Film: gesehen, im Tagebuch, mit ↶', await tb('movie:603') === 1 && await ev(() => !!seen['movie:603'] && !watch['movie:603'] && undoOpen()), await meldung());
  await p.click('#toast'); await w(700); check('4 ↶ nimmt alles zurück', await tb('movie:603') === 0 && await ev(() => !seen['movie:603'] && !!watch['movie:603']));
  await lang('movie:603', 'move'); await liste('seen'); await lang('movie:603', 'move'); check('4 zurück auf die Merkliste: Eintrag von heute weg', await tb('movie:603') === 0 && await ev(() => !!watch['movie:603']));
  await liste(); await lang('movie:603', 'move'); check('4 nochmal: nur ein Eintrag', await tb('movie:603') === 1);
  await ev(() => { seen['movie:603'].rating = 5; saveSeen(); watch['movie:603'] = { ...record(seen['movie:603']), added: Date.now() }; saveWatch(); }); await liste(); await lang('movie:603', 'move');
  check('4 schon gesehen und wieder gemerkt: Sterne bleiben, kein zweiter Eintrag', await tb('movie:603') === 1 && await ev(() => seen['movie:603'].rating === 5 && !watch['movie:603']));

  // 5 Auswahl nur mit Sichtbarem
  await liste(); await lang('movie:27205', 'mehr'); await tipp('movie:238'); await tipp('tv:1399'); check('5 drei gewählt', /3 gewählt/.test(await ev(() => $('#selBar').textContent)));
  await p.click('#typeSeg [data-type="tv"]'); await w(1500); check('5 Serien: nur die Serie bleibt gewählt', /1 gewählt/.test(await ev(() => $('#selBar')?.textContent || '')) && await ev(() => [...msel].join() === 'tv:1399'));
  await p.fill('#lsQ', 'zzz'); await w(500); check('5 nichts mehr zu sehen: Auswahl zu Ende', await ev(() => !$('#selBar') && !state.tools));

  // 8 Suche ohne Treffer
  await shot('suche-leer'); check('8 Hinweis statt alter Zahlen', await ev(() => /Kein Treffer für „zzz“/.test($('#grid .lsleer')?.textContent || '') && getComputedStyle($('#status')).display === 'none'));
  await p.fill('#lsQ', ''); await w(400); check('8 Suche leer: Hinweis weg', await ev(() => !$('.lsleer') && getComputedStyle($('#status')).display !== 'none'));
  await liste(); await p.fill('#lsQ', 'interstellar'); await w(400); await p.click('[data-leer="such"]'); await w(2500); check('8 „Überall suchen“', await ev(() => state.view === 'discover' && state.query === 'interstellar' && $('#search').value === 'interstellar'));
  await ev(() => { state.query = ''; state.searchOpen = false; $('#search').value = ''; });

  // 6 Zurück beendet die Auswahl
  await fresh(p); await liste(); await lang('movie:27205', 'mehr'); await zurueck(); check('6 Zurück: Auswahl weg, Merkliste bleibt', await ev(() => state.view === 'watch' && !state.tools && !$('#selBar')));
  await zurueck(); check('6 nächstes Zurück: Entdecken', await ev(() => state.view === 'discover'));
  await liste(); await lang('movie:27205', 'mehr'); await p.click('[data-ms="x"]'); await w(900); await zurueck(); check('6 nach ✕ kein leerer Schritt', await ev(() => state.view === 'discover'));
  await liste(); await lang('movie:13', 'mehr'); await ev(() => $('[data-ms="weg"]').click()); await w(600); check('6 🗑 fragt nach', await ev(() => $('#dangerDlg').open)); await zurueck(); check('6 Zurück schließt nur die Frage', await ev(() => !$('#dangerDlg').open && msel.size === 1));
  await ev(() => $('[data-ms="weg"]').click()); await w(600); await p.click('#dangerOk'); await w(500); const hb = await p.locator('#dangerOk').boundingBox(); await p.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await p.mouse.down(); await w(2200); await p.mouse.up(); await w(1500);
  check('6 gelöscht', await ev(() => !watch['movie:13'] && !state.tools)); await zurueck(); check('6 auch nach dem Löschen kein leerer Schritt', await ev(() => state.view === 'discover'));
  await liste(); await lang('movie:27205', 'mehr'); await p.click('#tabs [data-view="seen"]'); await w(900); await zurueck(); const v1 = await ev(() => state.view); await zurueck(); check('6 Reiter gewechselt: Zurück führt über Merkliste nach Entdecken, ohne Zwischenschritt', v1 === 'watch' && await ev(() => state.view === 'discover'), v1);

  // 7 Serien
  const nx = () => ev(() => $$('#grid .nextbar .nx').map(x => x.dataset.id).join()), haken = () => ev(() => (progress['tv:1396']?.eps?.[1] || []).join());
  await liste(); check('7 vorher in „Als Nächstes“', (await nx()).includes('1396'));
  await auf('tv', 1396); await p.click('#detailBody [data-act="watch"]'); await w(500); check('7 Entfernen: Meldung nennt den Grund', /angefangenen Serien/.test(await meldung()), await meldung()); await zu(); check('7 … sie bleibt dort', (await nx()).includes('1396'));
  await lang('tv:1396', 'move'); await w(600); await ev(() => { if ($('#epAskDlg').open) $('#epAskDlg').close(); }); await w(300); check('7 „gesehen“: nicht mehr in „Als Nächstes“, Haken bleiben', !(await nx()).includes('1396') && await haken() === '1,2' && await ev(() => !!seen['tv:1396'] && !$('#grid > .card[data-id="1396"]')));
  await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await w(2500); check('7 auch nicht in „Weiterschauen“', await ev(() => !$('#homeNext .nx[data-id="1396"]')));
  check('7 neue Folge danach: wieder dabei', await ev(() => { const s = seen['tv:1396'], a = [s.seenAt, s.addedAt, progress['tv:1396'].updated]; s.seenAt = s.addedAt = Date.parse('2010-01-01'); progress['tv:1396'].updated = 5; const f = serFertig('tv:1396', wlD('tv:1396')); [s.seenAt, s.addedAt, progress['tv:1396'].updated] = a; return !f && serFertig('tv:1396', wlD('tv:1396')); }));

  // 9 leerer Filter
  await ev(() => { delete watch['tv:1399']; saveWatch(); }); await liste(); await ev(() => { state.opts.watchFilter = 'anime'; renderNav(); loadView(true); }); await w(1500); await shot('leer-filter');
  check('9 leerer Filter: Satz und Knopf', await ev(() => /Noch kein Anime/.test($('#status').textContent) && !!$('#status [data-leer="alle"]'))); await ev(() => { state.opts.watchFilter = 'new'; renderNav(); loadView(true); }); await w(1500); check('9 „Neu & bald“ erklärt sich', await ev(() => !!$('#grid > .card') || /Gerade nichts Neues/.test($('#status').textContent)), await ev(() => $('#status').textContent));
  await ev(() => { state.opts.watchFilter = 'anime'; renderNav(); loadView(true); }); await w(1200); await p.click('[data-leer="alle"]'); await w(1200); check('9 Knopf zeigt alles', await ev(() => state.opts.watchFilter === 'all' && $$('#grid > .card').length > 0));

  // 10, 11 Kalender
  await ev(() => { calEntries = []; GO_FN.cal(); }); await w(1500); await ev(() => { calMonth = new Date(2031, 0, 1); renderCalendar([]); }); check('11 Hinweis nennt die Filmklappe', await ev(() => /Filmklappe/.test($('#calList').textContent)));
  await ev(() => { calEntries = [{ id: 'a', date: '2031-01-05', title: 'Eins' }, { id: 'b', date: '2031-01-06', title: 'Zwei' }]; renderCalendar([]); }); await p.click('[data-caldel="a"]'); await w(400); check('10 Termin weg, mit ↶', await ev(() => calEntries.length === 1 && undoOpen()), await meldung());
  await p.click('#toast'); await w(400); check('10 ↶ holt ihn zurück', await ev(() => calEntries.map(c => c.id).join() === 'a,b' && /Eins/.test($('#calList').textContent) && JSON.parse(localStorage.su_cal).length === 2)); await zu();

  // 12 Jahrzehnte
  const leben = async js => { await ev(js => { const alt = seen, neu = {}; js.forEach((y, i) => neu['movie:9999999' + i] = { type: 'movie', id: 99999990 + i, title: 'T' + i, year: String(y), date: y + '-01-01', seenAt: 1, addedAt: 1 }); window._alt = alt; seen = neu; state.view = 'stats'; renderNav(); loadView(true); }, js); await w(2500); const t = await ev(() => [...document.querySelectorAll('#stats .panel')].find(x => /Leben in Filmen/.test(x.textContent))?.textContent || ''); await ev(() => { seen = window._alt; }); return t; };
  const jz = Math.floor(new Date().getFullYear() / 10) * 10, alle = [1951, 1961, 1971, 1981, 1991, 2001, 2011]; let t = await leben(alle); check('12 laufendes Jahrzehnt ohne Titel wird genannt', t.includes(`noch nichts aus den ${jz}ern`) && !/keine großen Lücken/.test(t), t.slice(-160));
  t = await leben([...alle, jz]); check('12 mit einem Titel nicht mehr', /keine großen Lücken/.test(t), t.slice(-120));
  await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await w(1200);

  // 13 Knöpfe ohne seitliches Scrollen
  const drin = () => ev(() => $$('#spChips button').length > 1 && $$('#spChips button').every(b => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }));
  await auf('tv', 1396); await ev(() => { const d = detailCache.get('tv:1396'); openSeriesNet(1396, d); }); await warte(() => $('#spChips [data-spa="role"]'), null, 60000); await w(1500); check('13 Serien-Netz: „Rollen“ sichtbar', await drin()); await shot('netz'); await zu();
  await ev(() => { openSolar({ kind: 'person', id: 6384, name: 'Keanu Reeves', img: null }); }); if (await warte(() => $('#spChips [data-spa="sg"]'), null, 15000)) { await w(1200); check('13 Sonnensystem: alle Knöpfe sichtbar', await drin()); await shot('solar'); } else check('13 Sonnensystem geöffnet', false);

  // 14 Erfolge warten (Sonnensystem oder Personen-Fenster ist noch offen)
  await ev(() => { hideToast(); if (!openDialogs().length) $('#calDlg').showModal(); const a = ach(); a.d = Object.fromEntries(ACH.map(x => [x[0], 1])); a.n = ['ticket', 'wuerfel']; store.set('su_ach', a); if (achQ.length) achQ.splice(0, 99, 'ticket', 'wuerfel'); else { achMeld(['ticket']); achMeld(['wuerfel']); } }); await w(1800); check('14 Fenster offen: keine Erfolgs-Meldung', !/Erfolg/.test(await meldung()), await meldung());
  await zu(); check('14 danach eine gemeinsame', await warte(() => toastDa() && /2 Fundstücke neu oder gewachsen/.test($('#toast').textContent), null, 6000), await meldung()); await ev(() => hideToast());

  // 15 Galerie
  await auf('movie', 27205); await ev(() => { openGallery(); }); await warte(() => gal.urls.length > 3 && !$('#gGridBtn').hidden); await p.click('#gGridBtn'); await w(500); await zurueck(); check('15 Zurück aus dem Raster: Einzelbild', await ev(() => $('#gallery').open && $('#gGrid').hidden)); await zurueck(); check('15 dann der Titel', await ev(() => !$('#gallery').open && $('#detail').open)); await zu();

  // 16 Einstellungs-Suche
  await ev(() => openSettings()); await w(700);
  for (const [q, z] of [['Jahresrückblick', /Dein Jahr/], ['dark', /Farbe|Akzent/]]) { await p.fill('#setQ', q); await w(500); check('16 Suche „' + q + '“', z.test(await ev(() => $('#setHits').innerText)), (await ev(() => $('#setHits').innerText)).slice(0, 80).replace(/\n/g, ' ')); }
  await p.fill('#setQ', ''); await zu();

  await browser.close(); finish(errors);
})().catch(e => { console.log('✗ Abbruch: ' + e.message); process.exit(1); });
