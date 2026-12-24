// Ohne TMDB-Schlüssel: roter Hinweis überall, ⚙ führt direkt zum Feld, nach dem Eintragen ist alles Rote weg
const { check, finish, OUT } = require('./lib'), { chromium, devices } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }), p = await c.newPage(), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), errors = []; p.on('pageerror', e => errors.push(e.message));
  const shot = n => p.screenshot({ path: path.join(OUT, `ohnekey-${n}.png`) }), zu = async () => { await ev(() => $$('dialog[open]').forEach(d => d.close())); await w(350); };
  const imBild = s => ev(s => { const r = $(s).getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; }, s);
  await p.goto(process.env.BASE || 'http://localhost:8765/'); await p.waitForSelector('#welcomeGo'); await p.click('#welcomeGo'); await w(900);
  check('👋 „Los geht’s“ führt direkt zum Feld', await imBild('#keyInput') && await imBild('#keySave')); await shot('feld');
  check('🔴 Feld umrandet, Anleitung mit zwei Links', await ev(() => getComputedStyle($('#secKey')).borderTopColor === 'rgb(255, 93, 93)' && $$('#secKey .keylink').length === 2 && /Beide gehen/.test($('#secKey').textContent)));
  check('Hochformat ohne Seitenscrollen', await ev(() => { const d = $('#settings'); return d.scrollWidth <= d.clientWidth + 1; })); await ev(() => $('.keytwo').scrollIntoView({ block: 'end' })); await w(300); await shot('anleitung'); await zu(); await w(500);
  await shot('start'); check('🔴 ⚙ markiert', await ev(() => getComputedStyle($('#btnSettings'), '::after').content === '"!"'));
  for (const v of ['watch', 'seen', 'stats', 'worth', 'discover']) { await p.locator(`[data-view="${v}"]`).first().click(); await w(250); check('Hinweis auf ' + v, await ev(() => !!$('#status .nokeyc'))); }
  await p.click('.nokeyc'); await w(700); check('Hinweis antippen öffnet das Feld', await imBild('#keyInput')); await zu();
  await p.click('#btnSettings'); await w(700); check('⚙ öffnet das Feld', await imBild('#keyInput')); await zu();
  await ev(() => openStrm()); await w(600); check('🌫 Strom: Hinweis statt Fehler', await ev(() => $('#strmBox').textContent.includes(NOKEY_TXT)) && !errors.length, errors.join()); await shot('strom');
  await p.click('#strmBox .stload'); await w(700); check('Hinweis im Fenster führt auch hin', await imBild('#keyInput'));
  await p.fill('#keyInput', 'abc'); const kurz = await ev(() => $('#keyMsg').textContent); await p.fill('#keyInput', '0123456789abcdef0123456789abcdef'); const lang = await ev(() => $('#keyMsg').textContent); check('Art des Schlüssels wird erkannt', /vollständig/.test(kurz) && /API-Schlüssel erkannt/.test(lang), kurz + ' / ' + lang);
  await p.fill('#keyInput', 'eyJ.proxy-injected'); await p.click('#keySave'); await p.waitForFunction(() => !!getKey(), null, { timeout: 20000 }); await w(800);
  check('✅ danach ist alles Rote weg', await ev(() => !document.body.classList.contains('nokey') && getComputedStyle($('#btnSettings'), '::after').content === 'none' && $('#keyEdit').hidden)); await zu();
  await p.waitForFunction(() => !$('#status .nokeyc'), null, { timeout: 20000 }).catch(() => {}); check('Hinweis auf der Seite weg', await ev(() => !$('#status .nokeyc')));
  await ev(() => { localStorage.removeItem('su_key'); loadView(true); }); await w(1500); check('Schlüssel wieder weg: Hinweis kommt zurück', await ev(() => !!$('#status .nokeyc') && document.body.classList.contains('nokey')));
  check('keine Seitenfehler', !errors.length, errors.join()); await b.close(); finish(errors);
})();
