// 🫙 Gefühls-Haufen: Auswahl aus Listen, Stärke, Merkmale, Wikidata-Themen, ＋/−, Nachladen
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  const done = () => p.waitForFunction(() => !FE.busy && FE.res, null, { timeout: 60000 });
  const hold = async (sel, ms = 650) => { await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); const b = await (await p.$(sel)).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + Math.min(30, b.height / 2)); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up(); await p.waitForTimeout(250); };
  const show = () => p.evaluate(() => FE.res.slice(0, 14).map(r => `${r.o.it.title} (${r.o.it.year}) ${r.sc.toFixed(1)} [${feelWhy(r)}]`));
  try {
    await p.evaluate(() => {
      const S = [[28165, 'Lost', 5], [167073, 'Brooklyn', 5], [54517, 'Dschungelkind', 4]]; S.forEach(([id, t, r]) => seen['movie:' + id] = { type: 'movie', id, title: t, rating: r, seenAt: Date.now() - id }); saveSeen();
      for (let i = 0; i < 120; i++) watch['movie:' + (9e6 + i)] = { type: 'movie', id: 9e6 + i, title: 'Titel ' + i, added: i }; lists = [{ id: 'x1', name: 'Mit Freunden' }]; watch['movie:9000005'].lists = ['x1'];
    });
    await p.click('#btnRandom'); await p.waitForTimeout(200); await p.click('[data-dec="feel"]'); await p.waitForTimeout(200); await p.click('[data-fe="new"]');
    await p.waitForSelector('#feelPickDlg[open] #feelHits .vw');
    check('Auswahl: startet bei Gesehen, beste zuerst', await p.evaluate(() => FP.tab === 'seen' && document.querySelectorAll('#feelHits .vw').length === 3 && FP.l[0].rating === 5));
    await p.fill('#feelQ', 'dschung'); await p.waitForTimeout(300); check('Auswahl: in der Liste suchen', await p.evaluate(() => document.querySelectorAll('#feelHits .vw').length === 1)); await p.click('#feelHits .vw');
    await p.fill('#feelQ', 'brook'); await p.waitForTimeout(300); await p.click('#feelHits .vw');
    await p.click('[data-fp="tab"][data-id="x1"]'); check('Auswahl: eigene Liste', await p.evaluate(() => document.querySelectorAll('#feelHits .vw').length === 1));
    await p.click('[data-fp="tab"][data-id="watch"]'); await p.waitForTimeout(300); const w1 = await p.evaluate(() => document.querySelectorAll('#feelHits .vw').length);
    await p.evaluate(() => document.querySelector('#feelHitEnd').scrollIntoView()); await p.waitForTimeout(500); check('Auswahl: Merkliste lädt beim Scrollen nach', await p.evaluate(n => document.querySelectorAll('#feelHits .vw').length > n, w1), String(w1)); await p.screenshot({ path: OUT + '/feel-pick.png' });
    await p.click('[data-fp="tab"][data-id="find"]'); await p.fill('#feelQ', 'Nirgendwo in Afrika'); await p.waitForFunction(() => FP.l[0]?.title.startsWith('Nirgendwo'), null, { timeout: 20000 }); await p.click('#feelHits .vw');
    check('Auswahl: drei Titel ausgewählt, ✓ sichtbar', await p.evaluate(() => feelCur().items.length === 3 && !!document.querySelector('#feelHits .vw.got')));
    const t0 = Date.now(); await p.click('[data-fp="done"]'); await p.waitForTimeout(200); await done(); const ms = Date.now() - t0;
    const prof = await p.evaluate(() => FE.prof.map(x => x.label + ' ' + x.c)); check('Merkmale erkannt, Natur & Kindheit angeboten', await p.evaluate(() => ['nature', 'child'].every(k => document.querySelector(`.ftr [data-k="${k}"]`))), prof.join(' | '));
    const r1 = await show(); check('Vorschläge mit Begründung', r1.length >= 10 && r1.every(x => /\[.+\]$/.test(x)), `${ms} ms\n   ` + r1.join('\n   '));
    await p.waitForTimeout(500); await p.screenshot({ path: OUT + '/feel1.png' });
    // Nachladen
    const n0 = await p.evaluate(() => FE.res.length); for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('#feelEnd').scrollIntoView()); await p.waitForTimeout(1600); }
    const n1 = await p.evaluate(() => [FE.res.length, document.querySelectorAll('#feelGrid .fcard').length, new Set(FE.res.map(r => r.o.it.k)).size]); check('Lädt am Ende von selbst weiter, nichts doppelt', n1[0] > n0 + 20 && n1[0] === n1[1] && n1[1] === n1[2], `${n0} → ${n1[0]}`);
    // Stärke
    const w0 = await p.evaluate(() => FE.prof.find(x => x.key === 'nature').w); await p.click('.fwt[data-i="0"]'); await p.waitForTimeout(900); await done();
    const w2 = await p.evaluate(() => [feelCur().items[0].w, FE.prof.find(x => x.key === 'nature').w]); check('🔥 stark hebt die Merkmale dieses Titels', w2[0] === 2 && w2[1] > w0, `${w0.toFixed(2)} → ${w2[1].toFixed(2)}`);
    // lange drücken
    await hold('#feelBody .vw[data-i="1"] .vwp'); await p.waitForSelector('#feelItBody .ftr', { timeout: 20000 }); await p.waitForTimeout(300);
    check('Lange auf Titel: seine Merkmale, Titel-Fenster bleibt zu', await p.evaluate(() => !document.querySelector('#detail').open && document.querySelectorAll('#feelItBody .ftr button').length > 5), (await p.textContent('#feelItBody')).replace(/\s+/g, ' ').slice(0, 260)); await p.screenshot({ path: OUT + '/feel-item.png' });
    await hold('#feelItBody [data-k^="p:"]'); await p.waitForTimeout(500); check('Lange auf Person: Personen-Fenster, nichts verstellt', await p.evaluate(() => document.querySelector('#credDlg').open && !Object.keys(feelCur().tr).length));
    await p.evaluate(() => { document.querySelector('#credDlg').close(); document.querySelector('#feelItDlg').close(); }); await p.waitForTimeout(400);
    // − lernt
    await done(); const ks = await p.evaluate(() => FE.res.slice(0, 3).map(r => r.o.it.k)); for (const k of ks) { await p.click(`[data-fk="${k}"] [data-fe="minus"]`); await p.waitForTimeout(250); }
    check('− blendet aus und merkt sich das', await p.evaluate(ks => ks.every(k => feelCur().no.includes(k)) && !FE.res.some(r => ks.includes(r.o.it.k)) && FE.ctx.neg.size > 0, ks), (await p.textContent('#feelNegBox')).trim());
    await p.click('#toast'); await p.waitForTimeout(100); await done(); check('↶ nimmt das letzte − zurück', await p.evaluate(k => !feelCur().no.includes(k), ks[2]));
    check('Aussortiertes zählt auch nach neuer Suche', await p.evaluate(() => FE.ctx.noI.length === 2));
    const plus = await p.evaluate(() => FE.res[1].o.it.k); await p.click(`[data-fk="${plus}"] [data-fe="plus"]`); await p.waitForTimeout(100); await done(); check('＋ legt auf den Haufen', await p.evaluate(k => feelCur().items.some(x => keyOf(x.type, x.id) === k) && !FE.res.some(r => r.o.it.k === k), plus));
    // ★/⊘ und Zuklappen
    await p.evaluate(() => { feelTr('nature'); feelTr('war', '🎖 Krieg'); feelTr('war'); }); await p.waitForTimeout(900); await done();
    check('★ Natur nach vorn, ⊘ Krieg weg', await p.evaluate(() => FE.res.slice(0, 6).filter(r => r.o.f.has('nature')).length >= 4 && !FE.res.some(r => r.o.f.has('war'))), '\n   ' + (await show()).join('\n   '));
    await p.click('[data-fe="fold"][data-s="out"]'); check('„Mehr davon“ zuklappbar', await p.evaluate(() => !document.querySelector('#feelGrid'))); await p.click('[data-fe="fold"][data-s="out"]'); check('… und wieder auf', await p.evaluate(() => !!document.querySelector('#feelGrid')));
    // Wikidata: Themen, Suche danach
    await p.evaluate(async () => { FE.id = feelNew([{ type: 'movie', id: 4347, title: 'Abbitte' }, { type: 'tv', id: 1396, title: 'Breaking Bad' }]).id; await feelRun(); });
    const th = await p.evaluate(() => FE.prof.filter(x => x.key.startsWith('w:')).map(x => `${x.label} (${x.src.join()})`)); check('Wikidata-Themen mit Herkunft', th.length >= 3, th.join(' | '));
    await p.evaluate(() => { const x = FE.prof.find(y => /dysfunktional/i.test(y.label)) || FE.prof.find(y => y.key.startsWith('w:')); window.__t = x.key; feelTr(x.key); }); await p.waitForTimeout(900); await done();
    check('★ Thema: Titel zu diesem Thema vorn', await p.evaluate(() => FE.res.slice(0, 5).filter(r => r.o.f.has(__t)).length >= 3), '\n   ' + (await show()).slice(0, 6).join('\n   ')); await p.evaluate(() => document.querySelector('.dlg').scrollTop = 0); await p.screenshot({ path: OUT + '/feel-wd.png' });
    // Person als ★
    const pers = await p.evaluate(async () => { state.opts.showAll = true; FE.id = feelNew([[167073], [331482], [4347], [391713]].map(([id]) => ({ type: 'movie', id, title: '' }))).id; await feelRun(); const base = FE.res.slice(0, 12).filter(r => r.o.f.has('p:36592')).length; const x = FE.prof.find(y => /Saoirse/.test(y.label)); feelTr(x.key); await feelRun(); return [x.key, x.c, base, FE.res.slice(0, 12).filter(r => r.o.f.has(x.key)).length, FE.res.length]; });
    check('Person als ★: Titel mit ihr ganz vorn', pers[1] === 4 && pers[3] >= 6, JSON.stringify(pers)); console.log('   ' + (await show()).join('\n   '));
    await fresh(p); check('Haufen gespeichert, auch in der Sicherung', await p.evaluate(() => feels.length === 3 && feels[2].items.some(x => x.w === 2) && /su_feels|sb_feels/.test(backupText())));
    const race = await p.evaluate(async () => { renderFeel(); document.querySelector('#feelDlg').showModal(); FE.id = feels[1].id; const x = feelRun(); FE.id = feels[0].id; const y = feelRun(); await Promise.all([x, y]); return FE.id === feels[0].id && !FE.busy && FE.prof.some(z => /Ronan/.test(z.label)); }); check('Schnelles Wechseln mischt nichts', race);
    check('Keine OMDb-Abfragen durch Haufen', await p.evaluate(() => omdbUse().n === 0));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
