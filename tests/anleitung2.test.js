// 🎓 Alle Anlässe der Anleitung ganz durchgehen. Mit OHNE=1 ohne TMDB-Schlüssel (erfundene Beispieltitel)
const { start, check, finish, OUT, BASE } = require('./lib'), path = require('path');
const lauf = async ohne => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), n = ohne ? 'ohne' : 'mit', api = new Set(); let fremd = 0;
  p.on('request', r => { const u = new URL(r.url()); if (u.host === 'api.themoviedb.org') { fremd++; api.add(u.pathname); } });
  if (ohne) await p.evaluate(() => { localStorage.removeItem('su_key'); }); await w(1500); await p.goto(BASE + 'anleitung.html'); fremd = 0; const vor = await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  const N = process.env.FALL ? process.env.FALL.split(',').map(Number) : [0, 1, 2, 3, 4], T = () => p.textContent('#titel');
  for (const i of N) {
    await p.click(`[data-f="${i}"]`); await p.waitForFunction(() => document.querySelector('#titel').textContent !== 'Einen Moment', null, { timeout: 30000 }).catch(() => {}); let t = await T(), ok = !/lädt nicht/.test(t), wo = t; const nk = await p.locator('#punkte i').count();
    for (let s = 0; ok && s < nk; s++) {
      t = wo = await T(); const ring = await p.waitForFunction(() => { const W = document.querySelector('#app').contentWindow, r = [...W.document.querySelectorAll('div')].find(d => d.style.zIndex === '99999' && d.isConnected); if (!r) return false; const b = r.getBoundingClientRect(); return b.width > 24 && b.bottom > 0 && b.top < W.innerHeight; }, null, { timeout: 14000 }).then(() => true, () => false);
      await w(700); await p.screenshot({ path: path.join(OUT, `anl-${n}-${i}-${s}.png`) }); if (!ring) { ok = false; wo = 'kein Ring: ' + t; break; }
      const weiter = await p.locator('#weiter').isVisible(); await p.click(weiter ? '#weiter' : '#zeig'); ok = await p.waitForFunction(t => document.querySelector('#titel').textContent !== t, t, { timeout: 14000 }).then(() => true, () => false);
    }
    check(`${n} Schlüssel: Anlass ${i + 1} klappt bis zum Ende`, ok && await T() === 'Geschafft', ok ? '' : wo); await p.click('#zu'); await w(400);
  }
  check(`${n} Schlüssel: eigene Daten unverändert`, vor === await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()))); if (ohne) check('ohne Schlüssel: keine Anfrage an TMDB', !fremd, [...api].slice(0, 5).join(' '));
  if (process.env.API) console.log([...new Set([...api].map(x => x.replace(/\d+/g, 'N')))].join('\n')); await browser.close(); return errors;
};
// 🧭 Aus dem Kompass: Thema startet sofort und führt zurück in den Kompass
const ausKompass = async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); const mit = await ev(() => { openDialogs().forEach(d => d.close()); kompAuf(); return MITM.map(x => x[1]); }); await p.click('[data-km="3"]'); await p.waitForURL(/anleitung\.html#fall3/); await p.waitForFunction(() => document.querySelector('#titel').textContent !== 'Einen Moment', null, { timeout: 30000 });
  check('Kompass: gleiche Themen wie in der Anleitung, startet sofort', await ev(m => JSON.stringify(m) === JSON.stringify(FAELLE.map(f => f.t)) && fall === FAELLE[3] && !document.querySelector('#tour').hidden, mit)); await p.waitForTimeout(1200); await p.screenshot({ path: path.join(OUT, 'komp-fall.png') });
  await p.click('#zu'); await p.waitForFunction(() => document.querySelector('#kompDlg')?.open, null, { timeout: 15000 }); check('zurück im Kompass', await ev(() => location.hash === '')); await browser.close(); return errors;
};
// 🔑 Aus der App: nur der Schlüssel, Formular zum Kopieren
const nurKey = async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); await p.context().grantPermissions(['clipboard-read', 'clipboard-write']); const breit = () => ev(() => document.documentElement.scrollWidth <= innerWidth);
  const kop = async (q, n) => { const b = await p.$$(q + ' [data-kop]'), l = []; for (const x of b) { await x.scrollIntoViewIfNeeded(); await x.click(); await p.waitForTimeout(150); l.push(await ev(() => navigator.clipboard.readText())); } check(n, l.length === 3 && l[0] === 'Flexibler Streamingfilter' && l[1] === 'http://localhost' && /^Private Übersicht/.test(l[2]), l.join(' | ')); };
  await ev(() => { openDialogs().forEach(d => d.close()); openSettings('#secKey'); keyEdit.hidden = false; }); await p.waitForTimeout(700); check('Knopf zur Anleitung direkt sichtbar', await ev(() => { const a = document.querySelector('.keyanl'); return !!a.offsetParent && !a.closest('.keywozu'); })); await kop('.keyf', 'App: drei Texte zum Kopieren'); await ev(() => document.querySelector('.keywhy').scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, 'key-app.png') }); await ev(() => document.querySelector('.keyf').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, 'key-app2.png') });
  await p.goto(BASE + 'anleitung.html#schluessel'); check('nur der Schlüssel, drei Schritte', await ev(() => !document.querySelector('.fall').offsetParent && !document.querySelector('#suche').offsetParent && document.querySelectorAll('#nP i').length === 3 && /Konto/.test(document.querySelector('#nB h3').textContent)) && await breit()); await p.click('#nW'); await kop('.fo', 'Anleitung: drei Texte zum Kopieren'); check('passt in die Breite', await breit()); await p.screenshot({ path: path.join(OUT, 'key-anl.png'), fullPage: true });
  await p.click('#nW'); check('endet mit dem Weg zurück', await ev(() => document.querySelector('#nW').hidden && /zurück zur App/.test(document.querySelector('#nB').textContent))); 
  // als installierte App: Link wird kopiert statt über die App gelegt
  await p.addInitScript(() => { Object.defineProperty(navigator, 'standalone', { value: true }); }); let auf = 0; p.context().on('page', () => auf++);
  for (const [url, q] of [['', '#secKey .keylink'], ['anleitung.html#schluessel', '#nB a.gross']]) { await p.goto('about:blank'); await p.goto(BASE + url); if (!url) { await p.waitForTimeout(1500); await ev(() => { openDialogs().forEach(d => d.close()); openSettings('#secKey'); keyEdit.hidden = false; }); await p.waitForTimeout(600); } await p.locator(q).first().click(); await p.waitForTimeout(700); check(`installiert: Link kopiert, nichts darübergelegt (${url || 'App'})`, !auf && await ev(() => navigator.clipboard.readText()) === 'https://www.themoviedb.org/signup' && await ev(() => /Adresszeile/.test(document.querySelector('.extb').textContent)) && await breit()); await p.screenshot({ path: path.join(OUT, url ? 'key-ext2.png' : 'key-ext.png') }); if (!url) check('installiert: Anleitung bleibt im selben Fenster', await ev(() => !document.querySelector('#keyAnl').target)); }
  await browser.close(); return errors;
};
(async () => { const e = await Promise.all([nurKey(), ausKompass(), process.env.NUR !== 'ohne' && lauf(false), process.env.NUR !== 'mit' && lauf(true)]); finish(e.flatMap(x => x || [])); })();
