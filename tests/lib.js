// Gemeinsame Test-Hilfen (Playwright, Handy-Ansicht Pixel 7).
// TMDB: Die Tests setzen nur einen Platzhalter-Schlüssel. Echte Antworten gibt es nur in einer Umgebung,
// deren Netz-Proxy den TMDB-Zugang selbst einsetzt. Ohne das schlagen die TMDB-Teile fehl.
// Wikidata blockt Browser-Anfragen aus Rechenzentren → Anfragen laufen über curl.
// OMDb wird nie echt gefragt (kein Schlüssel im Repository) → feste Testwerte.
const { chromium, devices } = require('playwright');
const execFile = require('util').promisify(require('child_process').execFile);   // nicht wartend: sonst steht der ganze Test, wenn Wikidata langsam ist
const path = require('path');

const BASE = process.env.BASE || 'http://localhost:8769/';
const PAGE = process.env.PAGE || 'index.html';
const OUT = process.env.OUT || path.join(__dirname, 'out');
const UA = 'streamingfilter-test/1.0';

async function start({ omdb = true, seen = null } = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' });
  await ctx.route('https://query.wikidata.org/**', async route => {
    try {
      const t0 = Date.now(); const { stdout: out } = await execFile('curl', ['-s', '-m', '60', '-A', UA, '-H', 'Accept: application/sparql-results+json', route.request().url()], { maxBuffer: 64e6 });
      if (Date.now() - t0 > 15000 || out[0] !== '{') console.log('  (Wikidata: ' + Math.round((Date.now() - t0) / 1000) + ' s, ' + out.slice(0, 60).replace(/\s+/g, ' ') + ')');
      await route.fulfill({ status: 200, body: out, headers: { 'content-type': 'application/sparql-results+json', 'access-control-allow-origin': '*' } });
    } catch { await route.abort().catch(() => {}); }
  });
  await ctx.route('https://www.omdbapi.com/**', route => {
    const id = new URL(route.request().url()).searchParams.get('i') || ''; let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 1000;
    route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ Response: 'True', imdbRating: (5 + (h % 40) / 10).toFixed(1), imdbVotes: '1,000', Ratings: [{ Source: 'Rotten Tomatoes', Value: (20 + h % 81) + '%' }] }) });
  });
  await ctx.addInitScript(() => { try { if (!localStorage.testwo) ['su_wo', 'sb_wo'].forEach(k => localStorage.removeItem(k)); } catch {} });   // 4.54: „an derselben Stelle weiter“ nur, wenn ein Test es will
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE + PAGE);
  const pre = PAGE.includes('beta') ? 'sb_' : 'su_';
  await page.evaluate(([pre, omdb, seen]) => {
    localStorage.clear();
    localStorage[pre + 'key'] = 'eyJ.proxy-injected';
    if (omdb) localStorage[pre + 'omdb'] = 'test';
    localStorage[pre + 'providers'] = '[8,9,337,30,350]';
    localStorage[pre + 'lastver'] = '9.9';
    localStorage[pre + 'gt'] = '{"aus":1}';   // keine Sprechblasen und Wisch-Hinweise für Neue
    localStorage[pre + 'gladeat'] = String(Date.now());   // Startbild gilt heute als gezeigt
    if (seen) { const now = Date.now(), S = {}; seen.forEach(([t, id], i) => S[t + ':' + id] = { type: t, id, title: t + id, rating: 4, seenAt: now - i * 1e6 }); localStorage[pre + 'seen'] = JSON.stringify(S); }
  }, [pre, omdb, seen]);
  await page.reload();
  await page.waitForSelector('#grid .card', { timeout: 60000 });
  await page.waitForTimeout(800);
  await closeDialogs(page);
  return { browser, ctx, page, errors };
}
const closeDialogs = page => page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
async function fresh(page) { await page.goto(BASE + PAGE); await page.waitForSelector('#grid .card', { timeout: 60000 }); await page.waitForTimeout(800); await closeDialogs(page); }

// kleine Prüf-Hilfe: sammelt Ergebnisse, Exit-Code ≠ 0 bei Fehlern
const results = [];
function check(name, cond, detail = '') { results.push([!!cond, name, detail]); console.log(`${cond ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); }
function finish(errors) {
  check('keine JavaScript-Fehler auf der Seite', !errors.length, errors.slice(0, 3).join(' | '));
  const bad = results.filter(r => !r[0]).length;
  console.log(bad ? `\n${bad} von ${results.length} Prüfungen fehlgeschlagen` : `\nAlle ${results.length} Prüfungen bestanden`);
  process.exitCode = bad ? 1 : 0;
}
// echtes Wischen per Touch (für Scroll-Bereiche)
async function swipe(ctx, page, x, y, dx) {
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let k = 1; k <= 12; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + k * dx / 12, y }] }); await page.waitForTimeout(16); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(600);
}
module.exports = { start, fresh, closeDialogs, check, finish, swipe, OUT, BASE, PAGE };
