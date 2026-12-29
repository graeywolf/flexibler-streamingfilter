// 👋 Einstieg für Neue: Willkommen, Schlüssel eintragen, erste Titel, Hilfe
const { check, finish, OUT } = require('./lib'), { chromium, devices } = require('playwright'), path = require('path');
const BASE = process.env.BASE || 'http://localhost:8769/';
(async () => {
  const b = await chromium.launch(), errors = [], K = { ...devices['Pixel 7'], viewport: { width: 360, height: 640 }, serviceWorkers: 'block' };
  const neu = async o => { const c = await b.newContext({ ...K, ...o }), p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); return p; };
  let p = await neu(), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t); const shot = n => p.screenshot({ path: path.join(OUT, `v488ea-${n}.png`) });
  const drin = s => ev(s => { const r = $(s)?.getBoundingClientRect(); return !!r && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; }, s);
  await p.goto(BASE); await p.waitForSelector('#welcomeGo'); await w(600); await shot('willkommen');
  check('360 px: beide Knöpfe ohne Scrollen sichtbar, in einer Zeile', await drin('#welcomeGo') && await drin('#helpBody [data-umsch]') && await ev(() => $('#welcomeGo').offsetTop === $('#helpBody [data-umsch]').offsetTop && $('#helpBody [data-umsch]').getBoundingClientRect().left >= $('#helpBody ol').getBoundingClientRect().left - 1));
  check('Weg zur Anleitung, kein iPhone-Kasten', await ev(() => !!$('#helpBody a[href="anleitung.html"]') && !$('#helpBody .eaios')));
  check('kein Vorlagentext sichtbar', await ev(() => { const l = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; n = l.nextNode();) if (!/SCRIPT|STYLE/.test(n.parentNode.tagName) && n.data.includes('${')) return false; return true; }));
  check('Kopiertes wird gesäubert', await ev(() => { const h = '0123456789abcdef0123456789abcdef', t = 'eyJhbGciOi.eyJhdWQi.x-Y_z'; return eaKey(' ' + h + '\n') === h && eaKey('API-Schlüssel: ' + h) === h && eaKey('Bearer ' + t) === t && eaKey('eyJhbGciOi.eyJh\ndWQi.x-Y_z') === t && eaKey('eyJ.proxy-injected') === 'eyJ.proxy-injected' && eaKey('') === ''; }));
  let ab = true; await p.route('https://api.themoviedb.org/3/configuration*', r => ab ? r.fulfill({ status: 401, body: '{}', headers: { 'access-control-allow-origin': '*' } }) : r.fallback());
  await p.click('#welcomeGo'); await w(700); await p.fill('#keyInput', '0123456789abcdef0123456789abcdef'); check('Knopf unten sagt „prüfen“', await ev(() => /prüfen/.test($('#setupDone').textContent))); await p.click('#setupDone'); await w(700); await shot('falsch');
  check('großer Knopf unten prüft den eingefügten Schlüssel, Fehler sagt was zu tun ist', await ev(() => !getKey() && /funktioniert nicht\. Bitte/.test($('#keyMsg').textContent)));
  ab = false; await p.fill('#keyInput', 'eyJ.proxy-injected'); await p.click('#setupDone'); await p.waitForFunction(() => !!getKey(), null, { timeout: 20000 }); check('richtiger Schlüssel wird übernommen', true);
  await p.waitForFunction(() => /Fertig/.test($('#setupDone').textContent), null, { timeout: 20000 }); await p.click('#setupDone'); await w(900); await ev(() => openDialogs().forEach(d => d.close())); await w(700); await ev(() => openDialogs().forEach(d => d.close())); await p.waitForSelector('#grid .card', { timeout: 40000 });
  await ev(() => openDetail('tv', 1396)); await p.waitForSelector('#detailBody .dacts [data-act="watch"]', { timeout: 20000 }); await w(700); await shot('titel');
  check('Titel-Fenster: keine Erklärzeile, nichts läuft über', await ev(() => !$('#detailBody .eahin') && $('#detail').scrollWidth <= $('#detail').clientWidth + 1));
  await ev(() => { $('#detail').close(); for (const i of [603, 13, 27205]) watch['movie:' + i] = { type: 'movie', id: i, title: 'T' + i, added: Date.now() }; openDetail('movie', 550); }); await p.waitForFunction(() => detailKey === 'movie:550' && $('#detailBody .dacts [data-act="watch"]'), null, { timeout: 20000 });
  await ev(() => $('#detail').close()); await w(500);
  await ev(() => openHelp()); await ev(() => { [...document.querySelectorAll('#helpBody .helpsec')][1].open = true; }); await w(600); await shot('hilfe'); check('ⓘ: Reiter erklärt, Weg zur Anleitung', await ev(() => /Trends · +Kino/.test($('#helpBody .symtab').textContent) && !!$('#eaAnl')));
  await p.click('#eaAnl'); await p.waitForFunction(() => document.querySelector('#kompDlg').open, null, { timeout: 8000 }); check('ⓘ führt in den Kompass', await ev(() => document.querySelectorAll('#kompBody [data-km]').length === 5)); await p.context().close();
  p = await neu({ userAgent: devices['iPhone 13'].userAgent }); await p.goto(BASE); await p.waitForSelector('#welcomeGo'); await w(600); await shot('iphone');
  check('iPhone: erst auf den Home-Bildschirm, Knöpfe sichtbar', await ev(() => /Home-Bildschirm/.test($('#helpBody .eaios').textContent)) && await ev(() => { $('#welcomeGo').scrollIntoView({ block: 'nearest' }); return true; }) && await drin('#welcomeGo'));
  await b.close(); finish(errors);
})();
