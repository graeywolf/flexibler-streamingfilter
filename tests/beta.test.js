// Beta-Kanal: darf die Daten der echten App nie verändern. Läuft nur, wenn beta/index.html existiert.
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const { check, finish, BASE } = require('./lib');
if (!fs.existsSync(path.join(__dirname, '..', 'beta', 'index.html'))) { console.log('· keine Beta vorhanden – übersprungen'); process.exit(0); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  // „echte“ Daten anlegen
  await p.goto(BASE + 'index.html');
  await p.evaluate(() => { localStorage.clear(); localStorage.su_key = 'eyJ.proxy-injected'; localStorage.su_providers = '[8,9]'; localStorage.su_lastver = '9.9';
    localStorage.su_seen = JSON.stringify({ 'movie:671': { type: 'movie', id: 671, title: 'Live-Titel', seenAt: 1 } }); });
  await p.reload(); await p.waitForTimeout(4000);   // echte App einmal fertig starten lassen
  const before = await p.evaluate(() => (abfPut(), JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('su_')).map(k => [k, localStorage[k]])))));
  // Beta öffnen und dort etwas ändern
  await p.goto(BASE + 'beta/index.html'); await p.waitForTimeout(2500);
  check('Beta-Banner sichtbar', await p.evaluate(() => !!document.getElementById('betaBar')));
  check('Beta hat Live-Daten kopiert', await p.evaluate(() => (localStorage.sb_seen || '').includes('Live-Titel')));
  await p.evaluate(() => { const s = JSON.parse(localStorage.sb_seen); s['movie:672'] = { type: 'movie', id: 672, title: 'Nur Beta', seenAt: 2 }; localStorage.sb_seen = JSON.stringify(s); localStorage.sb_opts = '{}'; });
  const daten = await p.evaluate(async () => { await openZeit(); await openMaerchen(); const r = [ZT.st.length, MR.d?.length || 0]; openDialogs().forEach(d => d.close()); return r; }); check('Zeitstrahl und Märchen finden ihre Daten', daten[0] > 100 && daten[1] > 50, daten.join(' / ')); await p.waitForTimeout(800);
  await p.reload(); await p.waitForTimeout(2000);
  const after = await p.evaluate(() => JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('su_')).map(k => [k, localStorage[k]]))));
  const diff = Object.keys({ ...JSON.parse(before), ...JSON.parse(after) }).filter(k => k !== 'su_wo' && JSON.parse(before)[k] !== JSON.parse(after)[k]);   // su_wo schreibt Live selbst beim Verlassen
  check('Live-Daten nach Beta-Nutzung unverändert', !diff.length, diff.join(', '));
  check('Beta nutzt eigene IndexedDB', await p.evaluate(async () => (await indexedDB.databases()).some(d => d.name === 'streamingfilter-beta')));
  check('Beta-Bilder laden (base href)', await p.evaluate(async () => (await fetch(document.querySelector('link[rel~="icon"], link[rel="apple-touch-icon"]')?.href || 'icons/icon-192.png')).ok));
  finish(errors);
  await browser.close();
})();
