// 🪢 Filmfäden: alle Leute zur Auswahl, Suche nach Name und Titel, passende Leute um eine Person, Marvel-Bild
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `fadenwahl-${n}.png`) });
  await p.setViewportSize({ width: 360, height: 780 });
  await ev(async () => {
    const F = [1726, 10138, 68721, 1771, 100402, 271110, 10195, 76338, 284053, 24428, 99861, 299536, 299534, 102899, 363088, 640146, 1003596, 617126, 671, 672, 673, 674, 8966, 18239, 24021], S = [1396, 60059, 82856, 100088];
    for (const [t, l] of [['movie', F], ['tv', S]]) for (const id of l) { const d = await titleDetails(t, id); seen[t + ':' + id] = { ...record(norm(d, t)), ...statsInfo(t, d), rating: 4, seenAt: Date.now() - id % 90 * 864e5 }; }
    saveSeen(); await openFaeden();
  });
  await p.waitForFunction(() => FD.rows?.length > 3, null, { timeout: 60000 }); await w(1600);

  await ev(async () => { const l = [3223, 16828, 74568, 22226, 53650, 1253360].map(i => FD.ppl.get(i)); FD.list = fdOrder(l.filter(Boolean)); FD.nur = null; fdRender(); });
  check('Marvel: alle sechs treffen sich in Doomsday', await ev(() => FD.list.length === 6 && FD.rows.find(o => o.k === 'movie:1003596')?.m.length === 6), await ev(() => FD.list.map(x => x.name).join(', '))); await ev(() => fdHin('movie:1003596')); await w(900); await shot('marvel');

  await ev(() => $('#fdF [data-fdp="1"]').click()); await w(500); await shot('person'); await p.click('[data-fd="wahl"]'); await w(900); await shot('wahl');
  const z = await ev(() => { const W = fdWahl(); return [W[0].length, W[1].length, $$('#fdWL h4').length, $$('#fdWL .fdwl button').length]; });
  check('deutlich mehr als zwölf zur Auswahl, zwei Gruppen', z[0] + z[1] > 40 && z[2] === 2 && z[3] > 24, z.join(' '));
  check('auch Leute ohne Treffpunkt stehen da', await ev(() => fdWahl()[1].some(q => /Radcliffe|Cranston/.test(q.name))));
  const n0 = await ev(() => $$('#fdWL .fdwl button').length); await ev(() => $('[data-fdmehr]')?.click()); check('„Mehr zeigen“ zeigt mehr', await ev(n => $$('#fdWL .fdwl button').length > n, n0));
  check('360 px ohne Seitenscrollen', await ev(() => $('#fdB').scrollWidth <= $('#fdB').clientWidth && $('#fdWL').scrollWidth <= $('#fdWL').clientWidth));
  await p.fill('#fdQ', 'radcl'); await w(300); check('Suche nach Name', await ev(() => /Radcliffe/.test($('#fdWL').innerText)));
  await p.fill('#fdQ', 'Walter White'); await w(300); check('Rollenname: ehrlicher Hinweis', await ev(() => /nicht nach Rollen/.test($('#fdWL').innerText)));
  await p.fill('#fdQ', 'breaking bad'); await w(500); await shot('suche'); check('Suche nach Titel findet die Besetzung', await ev(() => /Cranston/.test($('#fdWL').innerText) && document.activeElement.id === 'fdQ'), await ev(() => $('#fdWL').innerText.replace(/\s+/g, ' ')));
  await p.click('[data-fdn="17419"]'); await w(900); await shot('cranston'); check('Bryan Cranston hängt im Marvel-Bild, Hinweis ohne Treffpunkt', await ev(() => FD.list.some(x => x.id === 17419) && /nicht/.test($('#fdB').innerText)), await ev(() => $('#fdB').innerText.replace(/\s+/g, ' ')));
  await p.click('[data-fd="um"]'); await w(1500); await shot('um'); check('passende Leute um ihn herum', await ev(() => FD.list.length === 6 && FD.list.some(x => x.id === 17419) && FD.list.every(q => q.id === 17419 || [...q.ks].some(k => FD.ppl.get(17419).ks.has(k)))), await ev(() => FD.list.map(x => x.name).join(', ')));
  await ev(() => $('#fdDlg').close()); await w(500); await ev(() => openFaeden()); await w(1500); check('Auswahl bleibt gespeichert', await ev(() => FD.list.some(x => x.id === 17419)));
  check('keine JavaScript-Fehler auf der Seite', !errors.length, errors.join(' | ')); await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
