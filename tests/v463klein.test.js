// Kleine Funde aus dem Rundgang: keine Sackgassen bei leeren Fenstern, Duell und Rad auffüllen, Umschauen mit Leben
const { start, check, finish, OUT, BASE } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v463klein-${n}.png`) });
  const warte = (f, a, t = 25000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(500); };
  const breit = s => ev(s => { const d = document.querySelector(s); return d.scrollWidth <= d.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, s);
  await p.setViewportSize({ width: 360, height: 780 });
  // ⚔️ Duell: leer → 1 von 2 → auffüllen
  await ev(() => { watch = {}; seen = {}; lists = []; localStorage.removeItem('su_use'); state.opts.duelMine = true; openDuel(); });
  check('Duell leer: Zahl und zwei Wege', await ev(() => /^0 von 2 Titeln/.test($('#duelBody p').textContent) && $$('#duelBody [data-leer]').length === 2));
  check('Leeres Duell zählt nicht als Erfolg', await ev(() => !achUsed('duel')));
  await p.click('#duelBody [data-leer="merk"]'); check('„Titel merken“ öffnet Schnell merken', await ev(() => $('#qaDlg').open && !$('#qaDlg').classList.contains('ges') && /Schnell merken/.test($('#qaDlg h2').textContent)));
  await p.fill('#qaQ', 'Forrest Gump'); await warte(() => $('#qaRes .qast')); await p.click('#qaRes .qast'); await ev(() => $('#qaDlg').close());
  check('danach steht das Duell auf 1 von 2', await warte(() => /^1 von 2 Titeln/.test($('#duelBody p')?.textContent))); await shot('duel-leer');
  await p.click('#duelBody [data-leer="dfuell"]'); check('Auffüllen: 8 Titel, 7 Vorschläge', await warte(() => /8 Titel passen/.test($('#duelInfo')?.textContent) && /7 Vorschläge/.test($('#duelInfo').textContent)), await ev(() => $('#duelInfo')?.textContent)); await shot('duel-voll');
  check('Duell passt in die Breite', await breit('#duelDlg')); check('nichts davon ist gemerkt', await ev(() => Object.keys(watch).length === 1));
  await p.click('#duelStart'); await warte(() => $('#duelBody .dc')); check('Vorschlag ist beschriftet', await warte(() => $$('#duelBody .vorb').length > 0)); check('gestartetes Duell zählt', await ev(() => achUsed('duel'))); await w(700); await shot('duel');
  await ev(() => duelWinner({ w: { type: 'movie', id: 603, title: 'Matrix', year: '1999', poster: null, vor: 1 } })); await p.click('[data-dw="merk"]'); check('Sieger lässt sich merken', await ev(() => watch['movie:603']?.title === 'Matrix' && !watch['movie:603'].vor && !$('[data-dw="merk"]'))); await zu();
  // 🎡 Rad
  await ev(() => { watch = { 'movie:13': { type: 'movie', id: 13, title: 'Forrest Gump', year: '1994', added: 1 } }; saveWatch(); openWheel(); });
  check('Rad: 1 von 2', await ev(() => /^1 von 2 Titeln/.test($('#wheelBody p').textContent))); await p.click('[data-leer="wfuell"]');
  check('Rad dreht mit Vorschlägen', await warte(() => $('#whSvg') && wheel.items.length > 5 && /Vorschlag/.test($('#wheelBody').textContent))); await w(800); await shot('rad'); check('Rad passt in die Breite', await breit('#wheelDlg'));
  await ev(() => { wheel.res = wheel.items.find(x => x.vor); renderWheel(); }); await p.click('[data-wa="merk"]'); check('Rad: Vorschlag gemerkt', await ev(() => Object.keys(watch).length === 2)); await zu();
  await ev(() => { state.opts.wheel = {}; state.opts.duelType = 'tv'; openDuel(); }); check('Filter zu eng: Auffüllen angeboten', await warte(() => /0 von 2 Titeln passen/.test($('#duelInfo')?.textContent) && $('#duelInfo [data-leer]') || /1 von 2 Titeln passt/.test($('#duelInfo')?.textContent))); await p.click('#duelInfo [data-leer]'); check('nur Serien aufgefüllt', await warte(() => duelVor.length > 4 && duelVor.every(x => x.type === 'tv') && !$('#duelStart').disabled)); await zu(); check('Vorschläge sind beim nächsten Mal weg', await ev(() => !duelVor.length)); await ev(() => { state.opts.duelType = 'all'; });
  // Handschrift, Universum, Galaxie
  await ev(() => { seen = { 'movie:13': { type: 'movie', id: 13, title: 'Forrest Gump', seenAt: 1, rating: 5 } }; progress = {}; openHand(); }); check('Handschrift: 1 von 3 mit Knopf', await ev(() => /1 von 3/.test($('#handBody').textContent) && !!$('#handBody [data-leer="add"]'))); await zu();
  for (const [n, f] of [['uni', 'openUniverse'], ['galaxie', 'openGalaxy']]) {
    await ev(f => window.eval(f)(), f); check(n + ': Bild, Satz und Knopf in der Mitte', await warte(() => { const r = $('.spleer')?.getBoundingClientRect(); return r && r.top > innerHeight * .2 && r.bottom < innerHeight * .8 && $('.spleer button'); })); await w(500); await shot(n); if (n === 'uni') { await p.click('.spleer button'); check('Universum führt zum Nachtragen', await ev(() => $('#qaDlg').open && QA.ges)); } await zu();
  }
  check('leeres Universum zählt nicht als Besuch', await ev(() => { openGalaxy(); const r = ACH.find(x => x[0] === 'planet')[4](); openDialogs().forEach(d => d.close()); return !r; })); await w(500);
  // Gesehenes nachtragen
  await ev(() => { seen = {}; saveSeen(); state.view = 'seen'; renderNav(); loadView(true); }); await p.click('#status [data-leer="add"]'); check('Nachtragen heißt auch so', await ev(() => /Gesehenes nachtragen/.test($('#qaDlg h2').textContent) && !/☆/.test($('#qaHint').textContent) && !$('.qalist').offsetHeight));
  await p.fill('#qaQ', 'Titanic'); await warte(() => $('#qaRes .qasn')); await w(500); await shot('nachtragen'); check('nur das Auge zur Wahl', await ev(() => !$('#qaRes .qast').offsetWidth && $('#qaRes .qasn').offsetWidth > 30)); await p.click('#qaRes .qasn'); check('landet bei Gesehen, ohne Datum', await ev(() => { const x = Object.values(seen); return x.length === 1 && x[0].late === 1 && !x[0].seenAt; })); await ev(() => $('#qaDlg').close()); check('Gesehen zeigt ihn sofort', await warte(() => document.querySelectorAll('#grid > .card').length === 1));
  await ev(() => openQuickAdd()); check('Schnell merken wieder normal', await ev(() => /Schnell merken/.test($('#qaDlg h2').textContent) && /☆/.test($('#qaHint').textContent) && !$('#qaQ').value && $('.qalist').offsetHeight > 0)); await zu();
  // Aufgeräumt, solange nichts da ist
  await ev(() => { localStorage.removeItem('su_use'); seen = {}; state.view = 'people'; state.pcards = true; renderNav(); loadView(true); }); check('leere Karten ohne Bedienung', await warte(() => $('#cList .leerk') && $('.cbar').hidden)); await shot('karten'); await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await w(600); check('leere Statistik und leeres Album zählen nicht', await ev(() => !achUsed('stats') && !achUsed('cards')));
  await ev(() => { news = []; $('#btnNews').click(); }); check('keine Meldung: kein „Liste leeren“', await ev(() => $('#newsClear').hidden)); await zu(); await ev(() => { news = [{ id: 1, at: Date.now(), title: 'x', text: 'y', type: 'movie', kind: 'x' }]; renderNews(); }); check('mit Meldung wieder da', await ev(() => !$('#newsClear').hidden));
  check('Feedback und Unterstützen erst mit Adresse', await ev(() => { const v = $('#footFb').hidden && $('#footSp').hidden && !$('#footTime').hidden; FEEDBACK_LINKS.form = 'https://example.org/'; const n = linkDa(FEEDBACK_LINKS); FEEDBACK_LINKS.form = ''; return v && n; }));
  // Zufall
  await ev(() => { state.view = 'discover'; state.gsel = {}; state.type = 'all'; state.opts.fsk = null; renderNav(); renderRndFrom(); }); check('Zufall ohne Filter: keine Warnung', await ev(() => !/⚠/.test($('#rndFrom').textContent))); await ev(() => { state.type = 'tv'; renderRndFrom(); }); check('Zufall mit Filter: Warnung', await ev(() => /⚠/.test($('#rndFrom').textContent))); await ev(() => { state.type = 'all'; });
  // 👀 Umschauen mit Leben
  await ev(() => localStorage.clear()); await p.goto(BASE + '?demo=1'); await warte(() => window.DEMO && document.querySelectorAll('#grid > .card').length > 5); await w(800); await zu();
  check('Beispiel-Welt: 10 gesehen, 6 gemerkt, 2 laufend', await ev(() => { const l = Object.keys(progress).filter(k => !seen[k]); return Object.keys(seen).length === 10 && Object.keys(watch).length === 6 && l.length === 2; }));
  for (const [v, f] of [['watch', () => document.querySelectorAll('#grid > .card').length === 6], ['seen', () => document.querySelectorAll('#grid > .card').length === 10], ['stats', () => $('#stats').offsetHeight > 600]]) { await ev(v => { state.view = v; renderNav(); loadView(true); scrollTo(0, 0); }, v); check('Beispiel-Welt füllt ' + v, await warte(f)); await w(1200); await shot('leben-' + v); }
  await ev(() => openDuel()); check('Beispiel-Welt: Duell geht', await warte(() => $('#duelStart') && !$('#duelStart').disabled)); await zu();
  await ev(() => openUniverse()); check('Beispiel-Welt: Universum mit Titeln', await warte(() => SP.nodes.length >= 10 && !$('.spleer'))); await w(3000); await shot('leben-uni'); await zu();
  await ev(() => openGalaxy()); check('Beispiel-Welt: Galaxie mit Serien', await warte(() => SP.nodes.length > 1)); await w(1500); await shot('leben-galaxie'); await zu();
  await ev(() => { state.view = 'people'; state.pcards = true; renderNav(); loadView(true); }); check('Beispiel-Welt: Karten', await warte(() => document.querySelectorAll('#cList .ccard').length > 5)); await w(800); await shot('leben-karten');
  await ev(() => openDetail('movie', 9000001)); await warte(() => $('#dPin .stp')); await w(900); await shot('schild');
  await p.goto(BASE); await w(1500); check('davon bleibt nichts im echten Speicher', await ev(() => !Object.keys(seen).length && !Object.keys(watch).length && !Object.keys(progress).length));
  await zu(); await ev(() => openSettings('#secKey')); await w(900); await shot('einrichtung');
  await browser.close(); finish(errors);
})();
