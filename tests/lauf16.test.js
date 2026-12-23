// v4.32: Lade-Animation der Poster (Auswahl, Vorschau, räumt auf)
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start(); const w = ms => p.waitForTimeout(ms), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: `${OUT}/${n}.png` });
  try {
    check('🖼 Standard ist Farbe steigt', await ev(() => plNow()) === 'steig');
    for (const v of ['steig', 'sofort', 'strahl', 'mosaik', 'dunkel']) {
      const r = await ev(async v => { state.opts.pload = v; const c = document.createElement('div'); c.className = 'card'; const u = `${IMG}w342/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg?${v}`; c.innerHTML = `<div class="poster" style="background-image:url('${u}')"><b class="x"></b></div>`; $('#grid').prepend(c); const q = c.firstChild; let a = '', b = 0, n = 0; for (let i = 0; i < 250 && !(b && !q.matches('.dev, .da')); i++) { if (q.matches('.dev')) a = q.dataset.pl; if (q.matches('.da')) { b = 1; n = Math.max(n, q.querySelectorAll('.pmo i').length, q.getAnimations({ subtree: true }).length); } await new Promise(r => setTimeout(r, 20)); } const z = !q.matches('.dev, .da') && !q.dataset.pl && q.children.length === 1; c.remove(); return { a, b, n, z }; }, v);
      check('🖼 ' + v + ': wartet, läuft, räumt auf', r.a === v && r.b === 1 && r.n > 0 && r.z, JSON.stringify(r));
    }
    check('🖼 Mosaik nur bei Postern im Hochformat', await ev(() => { const d = document.createElement('div'); d.className = 'poster'; d.style.cssText = 'width:80px;height:200px;aspect-ratio:auto'; document.body.append(d); devWait(d, 'mosaik'); const v = d.dataset.pl; d.remove(); return v; }) === 'steig');
    check('🖼 Reste aus dem Zwischenspeicher verschwinden', await ev(async () => { const c = document.createElement('div'); c.className = 'card'; c.innerHTML = '<div class="poster da" data-pl="mosaik"><span class="pmo"></span></div>'; $('#grid').prepend(c); await new Promise(r => setTimeout(r, 60)); const q = c.firstChild, z = !q.matches('.da') && !q.dataset.pl && !q.children.length; c.remove(); return z; }));
    await ev(() => { delete state.opts.pload; openSettings('#secLook'); renderFxSub(); $('#plPv').scrollIntoView({ block: 'center' }); }); await w(600);
    check('🖼 Auswahl mit Vorschau, passt in die Breite', await ev(() => document.querySelectorAll('[data-pl-set]').length === 6 && document.querySelector('[data-pl-set].on').dataset.plSet === 'steig' && [...document.querySelectorAll('[data-pl-set]')].every(b => b.getBoundingClientRect().right <= innerWidth && b.scrollWidth <= b.clientWidth + 1) && $('#settings').scrollWidth <= $('#settings').clientWidth && $('#fxSub').getBoundingClientRect().right <= $('#settings').getBoundingClientRect().right));
    for (const v of ['mosaik', 'strahl', 'sofort', 'steig']) { await p.click(`[data-pl-set="${v}"]`); await w(950); if (v === 'steig') await shot('l16-auswahl'); check('🖼 Vorschau ' + v, await ev(v => state.opts.pload === v && $('#plPv').dataset.pl === v && $('#plPv').matches('.da'), v)); }
    await w(1800); await ev(() => { document.querySelector('[data-fxall="0"]').click(); }); check('🖼 aus: kein Knopf leuchtet', await ev(() => !document.querySelector('[data-pl-set].on'))); await p.click('[data-pl-set="mix"]'); check('🖼 Auswahl schaltet wieder ein', await ev(() => fx('dev') && state.opts.pload === 'mix' && document.querySelector('[data-pl-set].on').dataset.plSet === 'mix'));
    await p.fill('#setQ', 'poster laden'); await w(300); check('🔍 Suche findet es', /Poster laden/.test(await ev(() => $('#setHits').textContent)));
  } catch (e) { check('läuft durch', false, e.message.split('\n')[0]); }
  await browser.close(); finish(errors);
})();
