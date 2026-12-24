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
(async () => { const e = await Promise.all([process.env.NUR !== 'ohne' && lauf(false), process.env.NUR !== 'mit' && lauf(true)]); finish(e.flatMap(x => x || [])); })();
