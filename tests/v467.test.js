// 4.67: Zeitstrahl ausgebaut (alles zeigen, Lücken, Herkunft, Suche, Fäden)
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v467-${n}.png`) });
  const warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().reverse().forEach(d => d.close())); await w(600); };
  await p.setViewportSize({ width: 360, height: 780 }); await ev(() => { state.opts.ztV = 'v'; openZeit(); }); await warte(() => $$('.ztz').length > 5);

  // Alles zeigen
  const zahl = await ev(() => { const L = $('#ztL'), i = ZT.st.findIndex(s => s.n === '1980er'); L.scrollTop = ZT.y[i] + 46 + (ZT.st[i].l.length - 1) * ZH; return [i, ZT.st[i].l.length, ZT.st[i].l.at(-1)[3]]; }); await w(400);
  check('letzter Titel der 1980er steht in der Liste', await ev(([i]) => $(`[data-zs="${i}"]`).textContent.includes(ZT.st[i].l.at(-1)[3]) || $$(`[data-zs="${i}"] .ztz`).some(b => b.dataset.zo === ztKey(ZT.st[i].l.at(-1))), zahl), zahl.join(' ')); check('nirgends „weitere“', await ev(() => !/weitere/.test($('#ztB').textContent)));
  check('Überschrift bleibt oben stehen', await ev(() => Math.abs([...$$('#ztL h3')].find(h => h.textContent.startsWith('1980er')).getBoundingClientRect().top - $('#ztL').getBoundingClientRect().top) < 2));
  check('gezeichnet wird nur der Ausschnitt', await ev(async () => { let m = 0; for (let y = 0; y < 2e5; y += 9100) { $('#ztL').scrollTop = y; await new Promise(requestAnimationFrame); m = Math.max(m, $$('.ztz').length); } return m < 45; }), await ev(() => $$('.ztz').length + ' Zeilen'));
  check('Höhen stimmen', await ev(() => [...$('#ztL').children].every((x, i) => Math.abs(x.offsetTop - ZT.y[i]) < 2)));
  // Lücken
  const lk = await ev(() => { const i = ZT.st.findIndex(s => s.leer > 50); $('#ztL').scrollTop = ZT.y[i] + 46 + 40 * ZL; return [i, ZT.st[i].n, ZT.st[i].leer, ZT.st[i + 1].n]; }); await w(400); check('Lücke bis ins 120. Jahrhundert', lk[1] === '31. bis 119. Jahrhundert' && lk[2] === 89 && lk[3] === '120. Jahrhundert', lk.join(' | '));
  check('Jahrhunderte der Lücke einzeln', await ev(() => /71\. Jahrhundert/.test($('#ztL').textContent) && $('#ztMs').dataset.aus === 'r')); check('jedes Jahrhundert kommt vor', await ev(() => { const h = new Set(); ZT.st.forEach(s => { for (let k = 0; k < (s.leer || 1); k++) h.add(s.leer ? s.h + k : ztJh(s)); }); for (let k = Math.min(...h); k <= Math.max(...h); k++) if (!h.has(k)) return false; return true; }));
  check('Maßstab: 1000er-Schritte gleich breit', await ev(() => { ztMass(1, 1000); const a = $('#ztMs i').offsetWidth; ztMass(1001, 2000); return Math.abs(a - $('#ztMs i').offsetWidth) < 2 && a > 60; }));
  check('v. Chr. richtig beschriftet', await ev(() => ztJhN(-1) === '1. Jahrhundert v. Chr.' && ztJhN(0) === '1. Jahrhundert' && ztSpan({ a: -99, b: 0, n: '' }) === '100–1 v. Chr.' && ZT.st.some(s => s.n === '13. Jahrhundert v. Chr.')));
  // ⓘ
  await p.click('#ztI'); check('ⓘ nennt Herkunft und Fehler', await ev(() => /Wikidata/.test($('#ztInf').innerText) && /Freiwillige/.test($('#ztInf').innerText) && /falsch/.test($('#ztInf').innerText) && $('#ztInf').getBoundingClientRect().right <= innerWidth)); await shot('info'); await p.click('#ztI'); check('ⓘ schließt', await ev(() => $('#ztInf').hidden));
  // quer
  await p.click('#ztM'); await w(500); await ev(() => { const i = ZT.st.findIndex(s => s.leer > 50); $('#ztS').scrollLeft = ZT.x[i] + 40 * 24; }); check('quer: Lücke zählt mit', await warte(() => $('#ztN').textContent === '71. Jahrhundert' && /89 Jahrhunderte/.test($('#ztBild').textContent)), await ev(() => $('#ztN').textContent)); await shot('luecke');
  await ev(() => { $('#ztS').scrollLeft = 1e6; }); check('quer: danach kommt wieder ein Titel', await warte(() => $('#ztN').textContent === '120. Jahrhundert' && $('.ztbild button'))); check('kein seitliches Scrollen', await ev(() => $('#ztDlg').scrollWidth <= innerWidth && [...$$('.ztk button')].every(b => b.getBoundingClientRect().right <= innerWidth)));
  await ev(() => $('[data-zf="tv"]').click()); await w(500); check('nur Serien: Lücken ohne Fehler', await ev(() => ZT.st.some(s => s.leer) && !ZT.st[ZT.i].leer && $('#ztS').children.length === ZT.st.length)); await ev(() => $('[data-zf="all"]').click()); await w(300);
  await zu();
  // ENDE
  await browser.close(); finish(errors);
})();
