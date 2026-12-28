const { start, check, finish } = require('./lib.js');   // Kartenrückseite antippbar, Karten nach „doch nicht gesehen“
(async () => {
  const { browser, page: p, errors } = await start({ omdb: false }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t);
  // Kartenrückseite: „Bekannt für“ antippen. Nicht gesehen → Karten sind wieder weg, auch aus der Packung
  await ev(async () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); for (const k of Object.keys(seen)) delete seen[k]; cardKnown = []; packQ = []; seen['movie:27205'] = { ...record(norm(await titleDetails('movie', 27205), 'movie')), rating: 5, seenAt: Date.now() }; saveSeen(); });
  await p.waitForFunction(() => cardList().some(c => c.k === 'movie:27205') && packQ.length, null, { timeout: 20000 }).catch(async () => console.log(await ev(() => JSON.stringify([Object.keys(seen), cardList().length, packQ.length, cardKnown?.length, cardBusy, cardSources().length])))); const da = await ev(() => [cardList().length, packCards().length]);
  await ev(() => { const c = cardList(); c.forEach(x => { if (cardVar[x.pid]) cardVar[x.pid].kf = [['Alt', 1999]]; }); cardShown = c; openCard(0); $('#cFlip').classList.add('back'); }); await p.waitForSelector('#cardDlg .ckf[data-ck]', { timeout: 30000 }); await w(900);
  const vor = await ev(() => [...document.querySelectorAll('#cardDlg .ckf[data-ck]')].map(x => x.textContent)), ziel = await ev(() => { const b = [...document.querySelectorAll('#cardDlg .ckf[data-ck]')].find(x => !/^[✓★]/.test(x.textContent)); b.scrollIntoView({ block: 'center', behavior: 'instant' }); return b.dataset.ck; }); await w(500);
  await p.locator('#cardDlg').screenshot({ path: __dirname + '/out/v492karte.png' }); await p.locator(`#cardDlg .ckf[data-ck="${ziel}"]`).click(); await p.waitForFunction(k => detailKey === k && $('#detail').open, ziel);
  await ev(async k => { const [t, id] = k.split(':'); watch[k] = { ...record(norm(await titleDetails(t, +id), t)), added: Date.now() }; saveWatch(); }, ziel); await ev(() => $('#detail .dback').click()); await w(900);
  check('„Bekannt für“ führt zum Titel, zurück liegt die Karte mit ★ da', vor.length === 3 && await ev(k => topDialog()?.id === 'cardDlg' && $('#cFlip').classList.contains('back') && /^★/.test($(`#cardDlg .ckf[data-ck="${k}"]`).textContent), ziel), vor.join(' | '));
  check('Aktiv seit zählt nur echte Rollen', await ev(() => { const y = cardVar[6193]?.y0; return y >= 1975 && y < 1995; }), String(await ev(() => cardVar[6193]?.y0)));
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); delete seen['movie:27205']; saveSeen(); }); await p.waitForFunction(() => !cardKnown.length, null, { timeout: 20000 }).catch(() => {});
  check('Doch nicht gesehen: Karten verschwinden wieder', da[0] > 1 && da[1] > 1 && await ev(() => cardList().length === 0 && packCards().length === 0 && cardKnown.length === 0), da.join());
  const karten = () => ev(() => document.querySelectorAll('#personGrid .card').length), bereit = () => p.waitForFunction(() => $('#credDlg').open && personState?.infos && $('#personGrid .card'), null, { timeout: 40000 });
  await ev(() => openPerson(6193)); await bereit(); const wenig = await karten();
  await ev(() => { state.opts.showAll = true; personState.sort = 'new'; renderPerson(); }); const alle = await karten(); await ev(() => $('#personGrid .card').click()); await p.waitForFunction(() => $('#detail').open && !$('#credDlg').open); await w(600); await ev(() => $('#detail .dback').click());
  await bereit(); check('Personen: „Alle“ und Sortierung bleiben beim Zurückkommen', await ev(() => state.opts.showAll === true && personState.sort === 'new') && await karten() === alle && alle > wenig, wenig + ' → ' + alle);
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(500); await ev(() => { personState = null; openPerson(6193); }); await bereit(); check('🌐 Alle gilt auch beim neuen Öffnen weiter', await ev(() => state.opts.showAll && $('#credBody [data-welt]').checked)); await ev(() => { state.opts.showAll = false; });
  // Verstorbene: schwarz-weiß mit †, im Fenster und auf der Kartenrückseite; Lebende nicht
  const grau = s => ev(s => { const e = document.querySelector(s); return e && /grayscale/.test(getComputedStyle(e).filter) && /†/.test(getComputedStyle(e, '::after').content); }, s);
  check('Lebende: Bild bleibt farbig', await grau('#credBody .phead .ph') === false);
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(400); await ev(() => { personState = null; openPerson(11477); }); await bereit(); check('Verstorbene: grau mit †', await grau('#credBody .phead .ph') === true); await w(800); await p.screenshot({ path: __dirname + '/out/v496-tod.png' });
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
