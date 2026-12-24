// 4.49: Einstellungen zurücknehmen, Verlauf, Standard. Kern: jeden Schalter umlegen, zurücknehmen, alles muss wieder gleich sein
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v449-${n}.png`) });
  await ev(() => { localStorage.su_setupdone = '1'; openSettings(); }); await w(900);
  check('↩ und 🕘 oben, nicht über der Überschrift', await ev(() => { const r = document.createRange(); r.selectNodeContents($('#settings h2')); return $('[data-su="undo"]').disabled && r.getBoundingClientRect().right < $('#setBack').getBoundingClientRect().left; }));
  await p.fill('#setQ', 'reset'); await w(300); check('Suche „reset“ findet Standard', await ev(() => /Alles auf Standard/.test($('#setHits').innerText))); await p.fill('#setQ', ''); await w(300);
  const r = await ev(async () => {
    const W = t => new Promise(r => setTimeout(r, t)), T = { schlecht: [], n: 0, ohne: [] }, bild = () => JSON.stringify([[...document.querySelectorAll('#settings input[type=checkbox], #settings select')].filter(x => !x.closest('#provList, #setHits')).map(x => x.type === 'checkbox' ? x.checked : x.value), [...document.documentElement.classList].sort(), Object.entries(suFlat()).sort()]);
    const sel = [...document.querySelectorAll('#settings .sset input[type=checkbox], #settings .sset select')].filter(x => !x.disabled && !x.closest('#provList, #secBackup, #secImport, #secDev') && x.id !== 'nPush').map(x => x.id ? '#' + x.id : [...x.attributes].filter(a => a.name.startsWith('data-')).map(a => `[${a.name}="${a.value}"]`).join('')).filter(Boolean);
    for (const q of [...new Set(sel)]) {
      const x = document.querySelector('#settings ' + q) || document.querySelector(q); if (!x || x.disabled) continue; const vor = bild(), l = SU.l.length;
      if (x.type === 'checkbox') x.click(); else { const o = [...x.options].find(o => o.value !== x.value); x.value = o.value; x.dispatchEvent(new Event('change', { bubbles: true })); }
      suCheck(); T.n++; if (SU.l.length !== l + 1) { T.ohne.push(q + ':' + (SU.l.length - l)); continue; } suUndo(); if (bild() !== vor || SU.l.length !== l) T.schlecht.push(q); await W(5);
    }
    return T;
  });
  check('jeder Schalter wird gemerkt', r.n > 60 && !r.ohne.length, r.n + ' geprüft, nicht gemerkt: ' + r.ohne.join(' ')); check('und kommt genau so zurück', !r.schlecht.length, r.schlecht.join(' '));
  const flach = () => ev(() => JSON.stringify(Object.entries(suFlat()).sort())), n = () => ev(() => SU.l.length), v0 = await flach();
  await p.click('[data-mode="easy"]'); await w(400); check('Umfang „Einfach“ ist ein Schritt mit mehreren Änderungen', await n() === 1 && await ev(() => SU.l[0].c.length > 5 && /Umfang/.test(SU.l[0].t)), await ev(() => SU.l[0]?.t + ' ' + SU.l[0]?.c.length)); await p.click('[data-su="undo"]'); await w(300); check('↩ stellt alles zusammen zurück', await flach() === v0 && await n() === 0 && await ev(() => appMode() === 'normal'));
  await ev(() => $('#toast').click()); await w(300); check('↶ in der Meldung holt es wieder', await n() === 1 && await ev(() => appMode() === 'easy')); await p.click('[data-su="undo"]'); await w(300);
  await ev(() => { $('#accentPick [data-accent="pink"]').click(); }); await w(300); await ev(() => $('#optFeat').click()); await w(300); await ev(() => $('#optEndAt').click()); await w(300);
  await p.fill('#setQ', ':last'); await w(300); const h = await ev(() => $$('#setHits .shit').map(x => x.innerText.replace(/\s+/g, ' '))); check('„:last“ zeigt den Verlauf', h.length === 3 && /fertig um/.test(h[0]) && /Farbe: Pink/.test(h[2]), JSON.stringify(h)); await shot('verlauf');
  await ev(() => $$('#setHits [data-suz]')[2].click()); await w(300); check('mittendrin einzeln zurück', await ev(() => state.opts.accent === 'blue' && state.opts.feat === false && state.opts.endAt === true) && await n() === 2);
  await p.click('[data-su="zu"]'); await w(200); check('Fertig: Einstellungen wieder da', await ev(() => !$('#setGrps').hidden && $('#setQ').value === '')); await shot('leiste');
  { const b = await p.locator('[data-su="undo"]').boundingBox(); await p.mouse.move(b.x + 20, b.y + 10); await p.mouse.down(); await w(700); await p.mouse.up(); await w(200); check('lange drücken öffnet den Verlauf, nimmt nichts zurück', await ev(() => $$('#setHits .shit').length === 2) && await n() === 2); await p.click('[data-su="zu"]'); }
  await p.reload(); await p.waitForSelector('#grid .card', { timeout: 40000 }); await w(800); await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(400); await ev(() => openSettings()); await w(700); await p.click('[data-su="undo"]'); await w(300); check('nach Neustart noch zurücknehmbar', await ev(() => !state.opts.endAt) && await n() === 1);
  { const d = await ev(async () => { const W = t => new Promise(r => setTimeout(r, t)); for (let i = 0; i < 40 && !$('#provList .prov input'); i++) await W(250); const l = SU.l.length, a = JSON.stringify(state.selected), x = [...document.querySelectorAll('#provList .prov:not(.provfree) input')].find(x => !x.checked); if (!x) return 'keine Liste'; const v = x.value; x.click(); await W(400); const m = JSON.stringify(state.selected) !== a && SU.l.length === l + 1, t = SU.l.at(-1).t; suUndo(); return [m, JSON.stringify(state.selected) === a, !$(`#provList input[value="${CSS.escape(v)}"]`)?.checked, t]; }); check('Dienst angehakt: ein Schritt, kommt zurück', Array.isArray(d) && d[0] && d[1] && d[2], JSON.stringify(d)); }
  const liste = await ev(() => { state.opts.kino = 'Testkino'; saveOpts(); return JSON.stringify([state.selected, state.opts.kino, localStorage.su_key]); }); const vor = await flach(); await p.click('[data-su="def"]'); await w(500); await shot('standard'); await ev(() => $('#dangerOk').click()); await w(500);
  check('↺ Standard: alles wie am Anfang, Dienste und Schlüssel bleiben', await ev(() => state.opts.feat === undefined && state.opts.accent === 'blue') && await ev(() => JSON.stringify([state.selected, state.opts.kino, localStorage.su_key])) === liste); await p.click('[data-su="undo"]'); await w(300); check('↺ lässt sich zurücknehmen', await flach() === vor, '');
  await browser.close(); finish(errors);
})();
