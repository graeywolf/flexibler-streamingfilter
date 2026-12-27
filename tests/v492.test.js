const { start, check, finish } = require('./lib.js');   // Funde des Besitzers in 4.75: Zoom nach ←, verrauschte Packungen, Pfeile am Lebenswerk
(async () => {
  const { browser, ctx, page: p, errors } = await start({ omdb: false }), q = await ctx.newCDPSession(p), ev = (f, a) => p.evaluate(f, a), sc = () => ev(() => visualViewport.scale), w = t => p.waitForTimeout(t);
  const zoom = async f => { await q.send('Input.synthesizePinchGesture', { x: 80, y: 150, scaleFactor: f / await sc(), relativeSpeed: 1600 }); await w(700); };
  await w(600); await zoom(2.5); const auf = await sc(); await ev(() => openDetail('movie', 120)); await p.waitForFunction(() => detailCache.get('movie:120')); await w(1500); await zoom(1);
  await ev(() => openWho('movie:120', detailCache.get('movie:120'))); await p.waitForSelector('#whoBody table, #whoBody [data-wp]', { timeout: 30000 }).catch(() => {}); await w(600);
  await ev(() => $('#whoDlg .dback').click()); await w(1300); const nach = await sc();
  check('Zurück holt keinen alten Finger-Zoom hervor', auf > 2 && nach < 1.02 && await ev(() => topDialog()?.id === 'detail' && !document.querySelector('meta[name="viewport"]').dataset.alt && !/maximum/.test(document.querySelector('meta[name="viewport"]').content)), auf + ' → ' + nach);
  await zoom(2); await ev(() => openWho('movie:120', detailCache.get('movie:120'))); await w(700); const gross = await sc(); await ev(() => $('#whoDlg .dback').click()); await w(1000); check('Wer gerade gezoomt hat, bleibt gezoomt', gross > 1.5 && await sc() > 1.5, String(await sc())); await zoom(1);
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(600);
  check('Packungen entstehen ohne Grafikchip', await ev(() => pkFolie(1, 5).getContext('2d').getContextAttributes().willReadFrequently === true));
  await ev(() => { seen['movie:120'] ||= record(norm(detailCache.get('movie:120'), 'movie')); openPerson(1327); }); await p.waitForSelector('#zdPers [data-cact="zdgeh"]', { timeout: 30000 }); await w(1500);
  await ev(() => $('#zdPers .zds').scrollIntoView({ block: 'center', behavior: 'instant' })); await w(400);
  const r = await ev(() => { const k = n => $(`#zdPers [data-cact="zdgeh"][data-a="${n}"]`), y = () => Math.round(k(1).getBoundingClientRect().top), o = { h: new Set(), k: [] }; zdSel = null; zdPersonNeu(); o.h.add(y()); const l = zdPkt.map(x => x.k);
    for (let i = 0; i < l.length + 1; i++) { k(1).click(); o.k.push(zdSel); o.h.add(y()); } o.voll = l.every((x, i) => x === o.k[i]) && o.k[l.length] === l[0]; k(-1).click(); o.rueck = zdSel === l[l.length - 1]; o.sel = document.querySelectorAll('#zdPers .zdv .sel').length;
    zdSel = 'movie:120'; zdPersonNeu(); o.beides = !!$('#zdPers .zdv .an.sel'); o.h = [...o.h]; const b = k(1).getBoundingClientRect(); o.tipp = !!document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('[data-cact="zdgeh"]'); o.breit = b.right <= innerWidth; o.gr = Math.round(b.height); return o; });
  check('Pfeile gehen alle Titel durch und wieder von vorn', r.voll && r.rueck && r.sel === 1);
  check('Pfeile bleiben unter dem Finger stehen', Math.max(...r.h) - Math.min(...r.h) <= 2, r.h.join());
  check('Gesehener Titel ist beim Antippen umrandet, Pfeile erreichbar', r.beides && r.tipp && r.breit, String(r.gr));
  await ev(() => $('#zdPers').scrollIntoView({ block: 'center', behavior: 'instant' })); await w(400); await p.locator('#zdPers').screenshot({ path: __dirname + '/out/v492.png' });
  const h = await ev(() => { const x = v => ({ season_number: v, vote_average: v }), g = l => { const d = document.createElement('div'); d.innerHTML = stafSaeulen(l.map(x)); return [...d.querySelectorAll('.stv i')].map(i => parseInt(i.style.height)); }; return [g([7.5, 7.2, 6.9]), g([4.4, 8]), g([8, 8])]; });
  check('Staffel-Balken übertreiben nicht', h[0].join() === '56,49,43' && h[1][0] >= 4 && h[1][0] < 20 && h[2].join() === '56,56', JSON.stringify(h));
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openDetail('tv', 1399); }); await p.waitForSelector('#dSeasonBody table', { state: 'attached', timeout: 30000 }); await ev(() => { const D = $('#dSeasons'); dTabAuf(D); D.open = true; }); await p.waitForSelector('.stv .ibt'); await w(600); await ev(() => $('.stv').scrollIntoView({ block: 'center', behavior: 'instant' })); await p.locator('.stv .ibt').click(); await w(500);
  check('ⓘ erklärt die Balken', await ev(() => { const t = $('.stv').nextElementSibling; return /beginnen unten bei 5/.test(t.textContent) && t.getBoundingClientRect().height > 10; })); await p.locator('#dSeasonBody').screenshot({ path: __dirname + '/out/v492st.png' });
  // Universum → Titel daraus → wieder Universum: das Fenster muss sichtbar vorn liegen, zurück geht jeder Schritt einzeln
  const vorn = () => ev(() => document.elementFromPoint(200, 400)?.closest('dialog')?.id), offen = async (t, id) => { await ev(([t, id]) => openDetail(t, id), [t, id]); await p.waitForFunction(k => detailCache.get(k) && detailKey === k && $('#detail [data-act="fran"]'), t + ':' + id); await w(700); };
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(500); await offen('tv', 62264); await ev(() => openFranchise('tv:62264', detailCache.get('tv:62264'))); await w(400); const f1 = await vorn(); await offen('movie', 520905); const f2 = await vorn(); await ev(() => $('#detail [data-act="fran"]').click()); await w(500); const f3 = await vorn();
  const weg = []; for (let i = 0; i < 4; i++) { await ev(() => topDialog()?.querySelector('.dback').click()); await w(800); weg.push(await ev(() => (topDialog()?.id || '') + (topDialog()?.id === 'detail' ? ':' + detailKey : ''))); }
  check('Universum geht auch beim zweiten Mal sichtbar auf', f1 === 'franDlg' && f2 === 'detail' && f3 === 'franDlg', [f1, f2, f3].join()); check('Zurück führt Schritt für Schritt heraus', weg.join() === 'detail:movie:520905,franDlg,detail:tv:62264,', weg.join());
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
