// 🫙 Gefühls-Haufen: gemeinsame Merkmale, Vorschläge, ＋/−, ★/⊘, Speichern
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  const done = () => p.waitForFunction(() => !FE.busy && FE.res, null, { timeout: 60000 });
  const show = () => p.evaluate(() => FE.res.map(r => `${r.o.it.title} (${r.o.it.year}) ${r.sc.toFixed(1)} [${feelWhy(r)}]`));
  try {
    await p.click('#btnRandom'); await p.waitForTimeout(200); await p.click('[data-dec="feel"]'); await p.waitForTimeout(200);
    await p.click('[data-fe="new"]');
    for (const [i, q] of ['Dschungelkind', 'Nirgendwo in Afrika', 'Brooklyn Eine Liebe'].entries()) {
      if (i) await p.click('[data-fe="add"]');
      await p.fill('#feelQ', q); await p.waitForFunction(q => FE.hits?.[0]?.title.startsWith(q.split(' ')[0]), q, { timeout: 20000 }); await p.click('#feelHits [data-i="0"]');
    }
    const t0 = Date.now(); await done();
    const prof = await p.evaluate(() => FE.prof.map(x => x.label + ' ' + x.c)); check('Merkmale erkannt', prof.length >= 3, prof.slice(0, 14).join(' | '));
    check('Natur & Kindheit wenigstens blass angeboten', await p.evaluate(() => ['nature', 'child'].every(k => document.querySelector(`.ftr [data-k="${k}"]`))));
    const r1 = await show(); check('Vorschläge mit Begründung', r1.length >= 6 && r1.every(x => /\[.+\]$/.test(x)), `${Date.now() - t0} ms\n   ` + r1.join('\n   '));
    await p.waitForTimeout(500); await p.screenshot({ path: OUT + '/feel1.png' });
    await p.evaluate(() => document.querySelector('#feelOut').scrollIntoView()); await p.waitForTimeout(500); await p.screenshot({ path: OUT + '/feel2.png' });
    // − entfernt, ↶ holt zurück
    const k = await p.evaluate(() => FE.res[0].o.it.k); await p.click('[data-fe="minus"][data-i="0"]'); await p.waitForTimeout(800);
    check('− blendet aus und merkt sich das', await p.evaluate(k => feelCur().no.includes(k) && !FE.res.some(r => r.o.it.k === k), k));
    await p.click('#toast'); await done(); check('↶ macht − rückgängig', await p.evaluate(k => !feelCur().no.includes(k), k));
    // ＋ legt auf den Haufen
    await p.click('[data-fe="plus"][data-i="1"]'); await done(); check('＋ legt auf den Haufen und sucht neu', await p.evaluate(() => feelCur().items.length === 4 && !FE.res.some(r => feelCur().items.some(x => keyOf(x.type, x.id) === r.o.it.k))));
    // ★ Natur, ⊘ Krieg
    await p.click('[data-fe="moretr"]'); await p.evaluate(() => { const f = feelCur(); f.tr = {}; f.lab = {}; }); 
    await p.click('[data-fe="tr"][data-k="nature"]'); await p.waitForTimeout(100); check('★ Natur gesetzt', await p.evaluate(() => feelCur().tr.nature === 1));
    await p.evaluate(() => { feelCur().tr.war = -1; feelCur().lab.war = '🎖 Krieg'; feelSave(); return feelRun(); }); await done();
    const r2 = await show(); check('★ Natur nach vorn, ⊘ Krieg weg', await p.evaluate(() => FE.res.slice(0, 6).filter(r => r.o.f.has('nature')).length >= 4 && !FE.res.some(r => r.o.f.has('war'))), '\n   ' + r2.join('\n   '));
    await fresh(p); check('Haufen bleibt gespeichert, auch in der Sicherung', await p.evaluate(() => feels.length === 1 && feels[0].items.length === 4 && /su_feels|sb_feels/.test(backupText())));
    // Ronan-Haufen: Person als Merkmal
    const r3 = await p.evaluate(async () => { FE.id = feelNew([{ type: 'movie', id: 167073, title: '' }, { type: 'movie', id: 331482, title: '' }, { type: 'movie', id: 4347, title: '' }, { type: 'movie', id: 391713, title: '' }]).id; renderFeel(); document.querySelector('#feelDlg').showModal(); await feelRun(); return FE.prof.map(x => x.label + ' ' + x.c); });
    check('Gemeinsame Schauspielerin erkannt', r3.some(x => /Saoirse Ronan 4/.test(x)), r3.slice(0, 14).join(' | ')); console.log('   ' + (await show()).join('\n   '));
    // schnelles Umschalten: nur der letzte Haufen zählt
    const race = await p.evaluate(async () => { const a = FE.id, b = feels.find(x => x.id !== a).id; FE.id = b; const x = feelRun(); FE.id = a; const y = feelRun(); await Promise.all([x, y]); return FE.id === a && !FE.busy && FE.prof.some(z => /Ronan/.test(z.label)); }); check('Schnelles Wechseln mischt nichts', race);
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
