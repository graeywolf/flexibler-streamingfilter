// 📳 Vibrationssprache: je Handlung genau ein Muster, Stärke, Bremse, Bilder in ⚙
const { start, check, finish, fresh } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 603], ['movie', 604]] }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t); p.setDefaultTimeout(25000); await p.setViewportSize({ width: 360, height: 740 });
  const mit = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); window.VV = []; Object.defineProperty(navigator, 'vibrate', { value: x => { VV.push(JSON.stringify(x)); return true; }, configurable: true }); });
  // genau diese Muster, nicht mehr und nicht weniger (Muster in der Stärke „normal“)
  const genau = async (name, tun, soll, pause = 350) => { await w(650); await ev(() => { VV.length = 0; }); await tun(); await w(pause); const r = await ev(() => VV), s = await ev(l => l.map(k => typeof k === 'string' ? JSON.stringify(VIB[k][2]) : JSON.stringify(k)), soll); check(name, r.join(' ') === s.join(' '), r.join(' ') + (r.join(' ') === s.join(' ') ? '' : ' statt ' + s.join(' '))); };
  await mit(); await ev(() => { state.opts.askEps = false; state.opts.nextPart = false; });
  check('Alle Muster verschieden, kein Stoß unter 10 ms, auch nicht bei „leicht“', await ev(() => new Set(Object.values(VIB).map(x => JSON.stringify(x[2]))).size === Object.keys(VIB).length && Object.keys(VB_ST).every(s => Object.values(VIB).every(x => [].concat(vbMass(x[2], s)).every((d, i) => i % 2 || d >= 10)))));
  check('Keine nackten Aufrufe mehr außerhalb der Zentrale', await ev(() => ([...document.scripts].map(x => x.textContent).join('').match(/navigator\.vibrate\(/g) || []).length === 1));
  // Alltag
  await genau('Tippen auf einen Knopf', () => p.click('#tabs [data-view="watch"]'), ['tipp'], 700); await p.click('#tabs [data-view="discover"]'); await p.waitForSelector('#grid .card');
  await genau('Scrollen: nichts', async () => { for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 260); await w(30); } }, []); await ev(() => scrollTo(0, 0));
  // Titel-Fenster
  await ev(() => openDetail('movie', 27205)); await p.waitForSelector('#detailBody [data-act="watch"]'); await w(900);
  await genau('Merken', () => p.click('#detailBody [data-act="watch"]'), ['merk']);
  await genau('Entmerken: nur Tippen', () => p.click('#detailBody [data-act="watch"]'), ['tipp']);
  await genau('Rückgängig', () => p.click('#toast'), ['zurueck']);
  await genau('Gesehen', () => p.click('#detailBody [data-act="seen"]'), ['gesehen']);
  await p.waitForSelector('#dMyRate .stars span'); await genau('Vier Sterne: vier Schläge', () => p.click('#dMyRate .stars [data-v="4"]'), [[28, 110, 28, 110, 28, 110, 28]], 600);
  await genau('Zwei Sterne: zwei Schläge', () => p.click('#dMyRate .stars [data-v="2"]'), [[28, 110, 28]]);
  await genau('Stern weg: Umschalten', () => p.click('#dMyRate .stars [data-v="2"]'), ['um']);
  await genau('Fehlermeldung', () => ev(() => toastNein('Probe')), ['fehler']);
  await genau('Gewöhnliche Meldung: still', () => ev(() => toast('Probe')), []);
  // Folge abhaken
  await mit(); await ev(() => openDetail('tv', 1399)); await p.waitForSelector('#detailBody [data-act="watch"]'); await p.waitForFunction(() => document.querySelector('.ep:not(:disabled)'), null, { timeout: 30000 }).catch(() => {});
  await ev(() => { epFrag = { k: 'tv:1399', t: Date.now() }; }); await genau('Folge abhaken', () => ev(() => toggleEp(1, 1)), ['gesehen']); await genau('Haken weg', () => ev(() => toggleEp(1, 1)), ['um']);
  // lange drücken: ein Muster, das Loslassen zählt nicht
  await mit(); await w(500); const c = await p.locator('#grid .card').first().boundingBox(); await p.mouse.move(c.x + c.width / 2, c.y + 60);
  await p.waitForFunction(() => !cardBusy && cardKnown?.length, null, { timeout: 40000 }).catch(() => {}); await w(600);   // „neue Karten“ meldet sich mit einem eigenen Stoß
  await genau('Lange drücken auf einen Titel', async () => { await p.mouse.down(); await w(800); await p.mouse.up(); }, ['lang'], 500); check('… und das Menü ist da', await ev(() => !!document.querySelector('#tileMenu'))); await p.keyboard.press('Escape'); await fresh(p); await mit();
  // Wichtigeres wird nicht abgeschnitten, Bremse beim Ziehen
  await genau('Tippen schneidet „Erfolg“ nicht ab', async () => { await ev(() => vib('erfolg')); await w(40); await p.click('#tabs [data-view="discover"]'); }, ['erfolg']);
  await genau('Mehrere Bedeutungen in einem Rutsch: die wichtigste', () => ev(() => { vib('fertig'); vib('gesehen'); vib('tipp'); }), ['fertig']);
  const rast = await ev(async () => { VV.length = 0; const t0 = performance.now(); while (performance.now() - t0 < 500) { vib('rast'); await new Promise(f => setTimeout(f, 4)); } return VV.length; }); check('Bremse: höchstens ein Tick je 45 ms', rast >= 4 && rast <= 12, rast + ' in 0,5 s');
  await ev(() => openSettings()); await w(400); await ev(() => { const r = document.createElement('input'); r.type = 'range'; r.id = 'tR'; r.max = 10; $('#settings').append(r); }); await genau('Regler: ein Tick je Stufe', () => ev(() => { const r = $('#tR'); r.value = 7; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('input', { bubbles: true })); }), ['rast']); await ev(() => $('#tR').remove());
  // ⚙
  const auf = () => ev(() => { let e = $('#vibL'); for (let d = e; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true; }); await auf(); await p.waitForSelector('#vibL [data-vib]'); await w(300);
  await ev(() => { const l = $('#optFx').closest('label'); l.scrollIntoView({ block: 'center', behavior: 'instant' }); }); await genau('Schalter in ⚙: einmal Umschalten, nicht doppelt', () => ev(() => $('#optFx').closest('details').querySelector('label.tog:has(#optReduceMotion)').click()), ['um']);
  for (const b of [360, 412]) { await p.setViewportSize({ width: b, height: 780 }); await w(200); await ev(() => $('#vbSt').scrollIntoView({ block: 'center', behavior: 'instant' })); await ev(() => $('#vibL').scrollIntoView({ block: 'center', behavior: 'instant' })); await w(200);
    check(`⚙ bei ${b} px: alles passt, jedes Muster hat sein Bild`, await ev(() => { const L = $('#vibL'), n = [...document.querySelectorAll('#vibL [data-vib]')]; return n.length === Object.keys(VIB).length && n.every(x => x.querySelectorAll('rect').length === Math.ceil([].concat(VIB[x.dataset.vib][4] || VIB[x.dataset.vib][2]).length / 2) && x.scrollWidth <= x.clientWidth + 1 && [...x.querySelectorAll('rect')].every(r => r.getBoundingClientRect().right <= x.getBoundingClientRect().right)) && L.scrollWidth <= L.clientWidth && [...document.querySelectorAll('#vbSt button')].every(x => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().height >= 34); }));
    await p.screenshot({ path: `${process.env.BILD || __dirname + '/out'}/v495-${b}.png` }); }
  await p.setViewportSize({ width: 360, height: 740 }); const breite = () => ev(() => +document.querySelector('[data-vib="um"] rect').getAttribute('width')), b0 = await breite();
  await genau('Stärke „kräftig“: gleich zu spüren, länger', () => p.click('[data-vbst="kraeftig"]'), [[26, 60, 72]]); check('… Balken werden länger', await breite() > b0, b0 + ' → ' + await breite());
  await genau('Eigene Muster der Animationen folgen der Stärke', () => ev(() => buzz([20, 40, 40])), [[32, 40, 64]]);
  await genau('Stärke „leicht“', () => p.click('[data-vbst="leicht"]'), [[11, 60, 31]]);
  await genau('Stärke „aus“: still', () => p.click('[data-vbst="aus"]'), []); check('… gespeichert wie bisher (haptics: false)', await ev(() => store.get('su_opts', {}).haptics === false && document.querySelector('[data-vbst="aus"]').getAttribute('aria-pressed') === 'true'));
  await genau('Aus: nichts vibriert mehr', () => ev(() => { vib('weg'); vib('rast'); vibStern(3); buzz(40); }), []); check('… auch der Zeitstrahl folgt', await ev(() => ztVibAn() === false));
  await genau('Ausprobieren geht trotzdem', () => p.click('[data-vib="sterne"]'), ['sterne'], 500);
  check('Stärke wird mit gesichert, ↩ in den Einstellungen kennt sie', await ev(() => SU_KEYS.has('vbSt') && SU_KEYS.has('haptics')));
  await ev(() => { $('#setQ').value = 'vibration'; setSearch(); }); check('Suche in den Einstellungen findet sie, die Probeknöpfe bleiben draußen', await ev(() => { const t = [...document.querySelectorAll('#setHits .shit > span')].map(x => x.textContent); return /^📳 Vibration$/.test(t[0]) && !t.includes('kräftig') && !t.some(x => /^Gemerkt/.test(x)); }), await ev(() => $('#setHits .shit').textContent)); await ev(() => { $('#setQ').value = ''; setSearch(); });
  // Löschen: Stöße werden beim Halten länger, Loslassen bricht ab
  await ev(() => { state.opts.haptics = true; state.opts.vbSt = 'normal'; document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.opts.reduceMotion = false; applyMotion(); window.JA = null; askDel({ title: 'Probe löschen?', what: 'Die Probe', n: 0 }).then(x => { JA = x; }); }); await w(400);
  const h = await ev(() => $('#dangerOk').classList.contains('halt')); await w(300); await ev(() => { VV.length = 0; }); await p.hover('#dangerOk'); await p.mouse.down(); await w(500); await p.mouse.up(); await w(700); const halb = await ev(() => VV.map(Number));
  check('Kurz gehalten: Warnung beginnt, nichts gelöscht', h && halb.length >= 1 && halb.length <= 3 && !halb.includes(110) && !halb.includes(14) && await ev(() => JA === null), halb.join());
  await ev(() => { VV.length = 0; }); await p.mouse.down(); await p.waitForFunction(() => JA !== null); await p.mouse.up(); await w(200); const ganz = await ev(() => VV.map(Number)); check('Halten: fünf Stöße, jeder länger, am Ende „Gelöscht“', ganz.slice(0, 6).join() === '12,20,30,44,62,110' && ganz.length === 6 && await ev(() => JA === true), ganz.join());
  // Seltenes
  await mit(); await ev(() => { PK.demo = true; $('#pkBox').innerHTML = '<div class="pkh"></div><div class="btnrow"></div>'; }); const karte = holo => ev(h => { PK.list = [{ id: 1, holo: h }]; const e = document.createElement('div'); e.className = 'pkc r0'; e.dataset.pc = 0; $('#pkBox').append(e); packTurn(e); }, holo);
  await genau('Holo-Karte: eigenes Muster', () => karte(true), ['selten'], 1400); await genau('Gewöhnliche Karte: leise', () => karte(false), [14]);
  // alte Einstellung und Geräte ohne Vibration
  await ev(() => { state.opts.haptics = false; delete state.opts.vbSt; saveOpts(); }); await fresh(p); await mit(); check('Alte Einstellung „aus“ bleibt aus', await ev(() => vbStufe() === 'aus')); await genau('… und still', () => p.click('#tabs [data-view="watch"]'), []);
  await ev(() => { Object.defineProperty(navigator, 'vibrate', { value: undefined, configurable: true }); state.opts.haptics = true; vib('merk'); vib('rast'); openSettings(); }); await auf(); await p.waitForSelector('#vibL [data-vib]'); check('iPhone: ehrlicher Hinweis, Bilder bleiben', await ev(() => /iPhone/.test($('#vibL .help').textContent) && document.querySelectorAll('#vibL rect').length > 30)); await p.click('[data-vib="erfolg"]');
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
