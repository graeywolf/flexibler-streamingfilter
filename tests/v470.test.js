// 4.70 Zeitstrahl: Lücken kurz, Jahrhunderte rasen durch, Vibration je Zeitraum
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), warte = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).then(() => true, () => false);
  await p.setViewportSize({ width: 360, height: 740 }); await ev(() => { window.VV = []; Object.defineProperty(navigator, 'vibrate', { value: x => { VV.push(x); return true; }, configurable: true }); state.opts.ztV = 'h'; state.opts.ztF = false; openZeit(); });
  await warte(() => document.querySelectorAll('#ztS > i').length > 100); await w(900);
  check('keine Lücke breiter als eine halbe Handybreite', await ev(() => $$('#ztS .zlu').length > 2 && $$('#ztS .zlu').every(x => x.offsetWidth <= 180)), await ev(() => $$('#ztS .zlu').map(x => x.offsetWidth).join()));
  check('Stationen sitzen, wo sie berechnet sind', await ev(() => { const l = [...$('#ztS').children].slice(0, ZT.st.length), a = l[0].offsetLeft; return l.every((x, i) => Math.abs(x.offsetLeft - a - ZT.x[i]) < 1); }));
  const g = await ev(() => ZT.st.map((s, i) => [s.leer || 0, i]).sort((a, b) => b[0] - a[0])[0]), z = await ev(async i => { ZT.auto = true; const l = []; for (let q = 0; q < 168; q += 12) { $('#ztS').scrollLeft = ZT.x[i] + q; await new Promise(f => setTimeout(f, 50)); l.push(parseInt($('#ztN').textContent)); } ZT.auto = false; return l; }, g[1]);
  check('Jahrhunderte laufen vorwärts, in der Mitte schneller', z.every((x, i) => !i || x >= z[i - 1]) && z[7] - z[6] > z[1] - z[0] && z.at(-2) - z[1] > g[0] * .7, z.join());
  await ev(i => { $('#ztS').scrollLeft = ZT.x[i] + 60; }, g[1]); check('in der Lücke bleibt nichts stehen', await warte(() => !ZT.st[ZT.i].leer && Math.abs($('#ztS').scrollLeft - ZT.x[ZT.i]) < 3));
  const tak = () => ev(async () => { const S = $('#ztS'); S.scrollLeft = ZT.x[ZT.st.findIndex(s => s.n === '1980er')]; await new Promise(f => setTimeout(f, 400)); VV.length = 0; for (let i = 0; i < 5; i++) { S.scrollLeft += 24; await new Promise(f => setTimeout(f, 110)); } return VV.length; });
  check('📳 ein Tak je Zeitraum', await tak() === 5); await p.click('#ztVb'); check('📳 aus: Ruhe', await tak() === 0 && await ev(() => state.opts.ztVib === false && $('#ztVb').getAttribute('aria-pressed') === 'false')); await p.click('#ztVb'); check('📳 wieder an, mit Probe', await ev(() => VV.some(Array.isArray) && ztVibAn()));
  check('Kopfzeile passt auf 360 px, alles in einer Reihe', await ev(() => { const t = ['#ztFd', '#ztVb', '#ztM'].map(s => $(s).getBoundingClientRect()); return $('.ztk').scrollWidth <= $('.ztk').clientWidth && new Set(t.map(r => Math.round(r.top))).size === 1 && t[2].right <= innerWidth; }));
  await p.click('#ztM'); await w(900); check('Liste: Lücke ist eine Zeile hoch', await ev(() => $$('#ztL .zlu').every(x => x.offsetHeight <= 92))); await ev(i => { $('#ztL').scrollTop = ZT.y[i] - 200; }, g[1]); await w(500); check('Liste: Zeitsprung', await ev(n => $$('.ztj').some(x => x.textContent === `Zeitsprung: ${n} Jahrhunderte`), g[0]));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
