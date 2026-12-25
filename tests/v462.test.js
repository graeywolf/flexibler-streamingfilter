// v4.62: Punkte aus der Design-Prüfung
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(700); };
  const auf = async (t, id) => { await ev(([t, id]) => openDetail(t, id), [t, id]); await warte(k => detailKey === k && $('#dEntd'), t + ':' + id); await w(700); };
  const meldung = () => ev(() => toastDa() ? $('#toast').textContent : '');

  // Statuszeile
  await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await warte(() => /auf /.test($('#status').textContent));
  const st = await ev(() => [$('#status').textContent, namesOf(activeProviders()).split(', ').length]);
  check('Statuszeile nennt die Zahl der Dienste', st[1] > 2 ? /auf \d+ Diensten/.test(st[0]) : /auf /.test(st[0]), st.join(' | '));
  if (st[1] > 2) { await p.click('#status', { position: { x: 20, y: 8 } }); await w(300); check('Antippen nennt sie', /^📺 .+,/.test(await meldung()), await meldung()); }

  // leerer Kasten
  await ev(() => setMode('easy')); await auf('movie', 27205); check('Einfach: kein leerer Kasten „Weiter entdecken“', await ev(() => $('#dEntd').hidden)); await zu();
  await ev(() => setMode('normal')); await auf('movie', 27205); check('Alles: Kasten da', await ev(() => !$('#dEntd').hidden)); await w(3500);

  // Sterne-Meldung
  await p.click('#detailBody [data-act="seen"]'); await w(500); check('Meldung bittet um Sterne', /jetzt Sterne vergeben/.test(await meldung()), await meldung());
  await p.click('#detailBody .stars [data-v="4"]'); await w(500); check('nach dem Bewerten ist sie weg', !/jetzt Sterne/.test(await meldung())); await zu();
  await auf('tv', 1668); await p.click('#detailBody [data-act="seen"]'); await w(700); check('Serie: erst die Frage, noch keine Meldung', await ev(() => $('#epAskDlg').open) && !/jetzt Sterne/.test(await meldung()));
  await ev(() => hideToast()); await p.click('#epAskNo'); await w(500); check('danach die Meldung', /jetzt Sterne/.test(await meldung()), await meldung()); await zu(); check('beim Schließen weg', !/jetzt Sterne/.test(await meldung()));

  // ✕ neben der Listen-Suche statt 🔧
  await ev(async () => { for (const id of [27205, 603, 238]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() }; state.view = 'watch'; renderNav(); loadView(true); }); await w(1500);
  check('ohne Suche kein ✕, kein 🔧', await ev(() => $('#lsX').hidden && !$('#btnTools'))); await p.fill('#lsQ', 'matrix'); await w(400);
  check('gelbes ✕ erscheint', await ev(() => !$('#lsX').hidden && $('#lsX').getBoundingClientRect().right <= innerWidth)); await p.screenshot({ path: OUT + '/v462-suche.png' });
  await p.click('#lsX'); await w(300); check('✕ leert die Suche', await ev(() => !$('#lsQ').value && $('#lsX').hidden && !$$('#grid > .card.lsx').length));

  // Aussehen aufgeteilt
  await ev(() => openSettings()); await w(700); await ev(() => { $('#grpLook').open = true; }); await w(500); await p.screenshot({ path: OUT + '/v462-aussehen.png' });
  check('Aussehen: sechs Bereiche mit Inhalt', await ev(() => $$('#grpLook .sset').length === 6 && ['fxFarb', 'fxSub', 'fxSaison', 'fxKid', 'fxFoto'].every(i => $('#' + i).children.length)));
  await ev(() => { $('#secKid').open = true; $('#fxKid [data-kid="off"]').click(); }); await w(400);
  check('Kindermodus schaltbar', await ev(() => state.opts.kid === 'off' && $('#fxKid .on').dataset.kid === 'off')); await ev(() => { $('#fxKid [data-kid="fam"]').click(); }); await w(300);
  await ev(() => { $('#secKid').open = false; $('#secLook').open = true; }); await w(700); await p.screenshot({ path: OUT + '/v462-farbe.png' });
  await ev(() => { $('#secLook').open = false; $('#secAnim').open = true; }); await w(700); await p.screenshot({ path: OUT + '/v462-anim.png' }); await zu();

  // Einstellungs-Suche
  await ev(() => openSettings()); await w(700);
  for (const [q, z] of [['Lichterkette', /Saison/], ['Emoji-Reiter', /Emoji-Reitern/], ['Übersichtlich', /Emoji-Reitern/]]) { await p.fill('#setQ', q); await w(500); check('Suche „' + q + '“', z.test(await ev(() => $('#setHits').innerText))); }
  await p.fill('#setQ', ''); await zu();

  // Fragen
  await ev(() => einAuf()); await w(400); await p.click('[data-einw="find"]'); await p.click('[data-einw="merk"]'); await p.click('[data-ein="weiter"]'); await p.click('[data-md="easy"]'); await w(300);
  check('neue Frage: Emojis oder Wörter?', await ev(() => /Emojis oder Wörter/.test($('#mdH').textContent) && document.querySelectorAll('[data-einz]').length === 2)); await p.screenshot({ path: OUT + '/v462-frage.png' });
  await p.click('[data-einz="emo"]'); await p.click('[data-eins="clean"]'); await w(900); await p.screenshot({ path: OUT + '/v462-fertig.png' });
  const o = await ev(() => ({ emo: state.opts.catEmoji, tidy: tidy(), glade: state.opts.glade, zu: state.opts.entdZu, t: $('#mdB').innerText }));
  check('Antworten wirken', o.emo === true && !o.tidy && o.glade === 'off' && o.zu === true && /Einfach · Nur Emojis · Ruhig/.test(o.t) && /Kennst du das/.test(o.t), JSON.stringify(o));
  const b = await p.locator('.einlang').boundingBox(); await p.mouse.move(b.x + 40, b.y + 15); await p.mouse.down(); await w(800); await p.mouse.up(); check('lange drücken üben', /Genau so/.test(await meldung()));
  await p.click('[data-ein="un"]'); await w(700); check('↶ nimmt alles zurück', await ev(() => appMode() === 'normal' && !state.opts.catEmoji && state.opts.glade !== 'off' && !document.querySelector('[data-ein="un"]'))); await zu();

  await browser.close(); finish(errors);
})();
