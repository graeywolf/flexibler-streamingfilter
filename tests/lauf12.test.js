// Lauf 12 (4.28): Rest von Bewegungs-Labor 5 – Fenster kennt seinen Knopf, Planeten, Fäden, Nach oben – und Videothek-Startbild
const fs = require('fs');
const { start, check, finish, fresh, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start({ seen: [['tv', 1396], ['tv', 1399], ['movie', 603], ['movie', 155], ['movie', 27205], ['movie', 550]] });
  const shot = n => p.screenshot({ path: OUT + '/' + n + '.png' }), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shut = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const part = async (n, f) => { try { await f(); } catch (e) { check(n + ': Ablauf', false, e.message.split('\n')[0]); } await shut(); await w(400); };
  await part('🪟', async () => {
    const st = () => ev(() => { const d = $('#settings'), r = d.getBoundingClientRect(), c = getComputedStyle(d); return { open: d.open, disp: c.display, w: r.width, op: +c.opacity, pe: c.pointerEvents }; });
    await ev(() => { window.__b = [...document.querySelectorAll('button')].find(b => /settings/i.test(b.id)); }); const id = await ev(() => __b.id);
    await p.click('#' + id); await w(70); const a = await st(); await shot('l12-fenster-auf'); await w(500); const b = await st(); check('🪟 wächst aus dem Knopf', a.w < b.w && b.op === 1, `${a.w | 0} → ${b.w | 0}`);
    await p.click('#settings [data-dclose], #settings .dback'); await p.waitForFunction(() => !$('#settings').open); await w(90); const c = await st(); await shot('l12-fenster-zu');
    check('🪟 schrumpft zum Knopf, sperrt nichts', !c.open && c.disp !== 'none' && c.w < b.w && c.pe === 'none', JSON.stringify(c)); await w(400); check('🪟 danach ganz weg', (await st()).disp === 'none' && await ev(() => !$('#settings').classList.contains('fw')));
    check('🪟 Verlauf ist sauber', await ev(() => !dlgEntry && !trail.length));
    await p.click('#' + id); await w(450); await p.goBack(); await w(450); check('🪟 Zurück-Taste schließt', !(await st()).open && await ev(() => location.href !== 'about:blank' && !!document.querySelector('#grid .card')));
    await p.click('#' + id); await w(400); await ev(() => { $('#settings').close(); $('#settings').showModal(); }); await w(400); const e = await st(); check('🪟 sofort wieder offen bleibt offen', e.open && e.op === 1 && Math.abs(e.w - b.w) < 2); await shut(); await w(400);
    await ev(() => { state.opts.reduceMotion = true; applyMotion(); }); await p.click('#' + id); check('🪟 ruhig: ohne Bewegung', await ev(() => !$('#settings').getAnimations().some(a => !a.animationName))); await shut(); await w(30); check('🪟 ruhig: sofort zu', (await st()).disp === 'none'); await ev(() => { delete state.opts.reduceMotion; applyMotion(); });
  });
  await part('⬆️', async () => {
    const sh = () => ev(() => !TT[0].b.classList.contains('weg')); await ev(() => scrollTo(0, 0)); await w(300); check('⬆️ oben kein Pfeil', !(await sh()));
    for (let i = 0; i < 6; i++) { await ev(() => scrollTo(0, document.body.scrollHeight)); await w(500); } await w(400); check('⬆️ weit unten sichtbar', await sh(), String(await ev(() => scrollY))); await shot('l12-oben');
    await p.click('body > .toTop'); await w(300); const y = await ev(() => scrollY); check('⬆️ fliegt', y > 50 && await ev(() => TT[0].b.classList.contains('los'))); await w(1000); check('⬆️ ist oben, Pfeil weg', await ev(() => scrollY < 5) && !(await sh()));
    await ev(() => openPerson(6384)); await p.waitForSelector('[data-cact="career"]', { timeout: 30000 }); await w(900); await ev(() => { $('#credBody').scrollTop = innerHeight * 3; }); await w(500); await shot('l12-oben-person');
    check('⬆️ auch bei Personen', await ev(() => $('#credBody').scrollTop > innerHeight * 2 && !TT[1].b.classList.contains('weg'))); await p.click('#credDlg > .toTop'); await w(1200); check('⬆️ Person wieder oben, Fenster offen', await ev(() => $('#credBody').scrollTop < 5 && $('#credDlg').open));
    await ev(() => { state.opts.fx_top = false; $('#credBody').scrollTop = innerHeight * 3; }); await w(400); check('⬆️ abschaltbar', await ev(() => TT[1].b.classList.contains('weg'))); await ev(() => { delete state.opts.fx_top; });
  });
  const drag = async (sel, dx, dy) => { const r = await ev(s => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, sel); await p.mouse.move(...r); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(r[0] + dx * i / 8, r[1] + dy * i / 8); await w(16); } };
  await part('🪐', async () => {
    await ev(() => openSolar({ kind: 'company', id: 3, name: 'Pixar', img: '' })); await p.waitForFunction(() => SP.nodes.length > 10, null, { timeout: 40000 }); await w(3500);
    check('🧵 Sonnensystem: gebogene Fäden', await ev(() => SP.links.length > 5 && SP.links.every(l => l.el.tagName === 'path' && /Q/.test(l.el.getAttribute('d')))));
    await ev(() => { const n = SP.nodes.filter(n => n.t).sort((a, b) => b.r - a.r)[0]; n.el.querySelector('.spf').id = 'zz'; }); await drag('#zz', 60, 70); await w(60);
    check('🪐 Gezogener lacht, Sonne schaut', await ev(() => !!SP.drag?.n.fe?.classList.contains('hap') && !!SP.byId.get('sun').fe && !SP.byId.get('sun').fe.classList.contains('hap'))); check('🪐 wabbelt', await ev(() => SP.nodes.some(n => /rotate/.test(n.wb || '')))); check('🪐 Nachbarn rücken', await ev(() => SP.nodes.some(n => Math.abs(n.ox) > 1))); await w(250); await shot('l12-planeten');
    await p.mouse.up(); await w(1500); check('🪐 Gesichter wieder weg', await ev(() => !document.querySelector('#spNodes .spg'))); check('🪐 kommt zur Ruhe', await p.waitForFunction(() => !SP.raf, null, { timeout: 25000 }).then(() => true, () => false));
    await ev(() => { document.querySelector('#spChips [data-g="decade"]').click(); }); await w(300); check('🪐 Gruppenwechsel wabbelt', await ev(() => SP.nodes.some(n => Math.abs(n.s) > .01))); await w(1500); await shot('l12-gruppen');
    await shut(); await w(400); await ev(() => openSolar({ kind: 'person', id: 31, name: 'Tom Hanks', img: '' })); await p.waitForFunction(() => SP.nodes.length > 10, null, { timeout: 40000 }); await w(1000); await ev(() => spPoke(SP.byId.get('sun'))); check('🪐 kein Gesicht auf Personen', await ev(() => !SP.byId.get('sun').fe));
    await shut(); await w(400); await ev(() => { state.opts.fx_planet = state.opts.fx_faden = false; openSolar({ kind: 'company', id: 3, name: 'Pixar', img: '' }); }); await p.waitForFunction(() => SP.links.length > 5, null, { timeout: 40000 }); await w(800); check('🪐🧵 abschaltbar', await ev(() => SP.links.every(l => l.el.tagName === 'line') && SP.nodes.every(n => !n.wb))); await ev(() => { delete state.opts.fx_planet; delete state.opts.fx_faden; });
  });
  await part('🧵', async () => {
    await ev(() => openPath({ kind: 't', type: 'movie', id: 603, title: 'Matrix', poster: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' })); await p.waitForFunction(() => SP.nodes.length > 4, null, { timeout: 40000 }); await w(1500);
    for (let i = 0; i < 2; i++) { await ev(() => { const P = path, h = P.trail.at(-1); pathTap(SP.nodes.find(n => n.parent === h)); }); await w(3000); } await shot('l12-pfad');
    check('🧵 Pfad: Wollfaden mit Knoten', await ev(() => SP.links.filter(l => l.w2 && l.kn).length === path.trail.length - 1 && document.querySelectorAll('.spkw').length === path.trail.length - 1), await ev(() => String(path.trail.length)));
    await ev(() => { document.querySelector('#spFoot [data-spa="crumb"][data-i="0"]').click(); }); await w(900); check('🧵 gekürzt: keine Reste', await ev(() => !document.querySelector('.spkw, .spkn')));
    await shut(); await ev(() => { $('#hopDlg').showModal(); $('#hopOut').innerHTML = `<div class="hopchain" style="--hd:1s"><div class="hp"><div class="ph"></div><b>Eine Person</b></div><div class="ht"><i class="pf">↓</i> <span>Titel (1999)</span> <i class="pf">↓</i></div><div class="hp"><div class="ph"></div><b>Andere</b></div></div>`; }); await w(1400); await ev(() => $('#hopOut').scrollIntoView()); await shot('l12-schritte'); check('🧵 Schritte am Faden', await ev(() => getComputedStyle($('#hopOut .hopchain'), '::before').backgroundImage.includes('svg') && getComputedStyle($('#hopOut .pf')).visibility === 'hidden')); await ev(() => { $('#hopOut').innerHTML = ''; });
  });
  await part('🎞', async () => {
    await ev(() => { state.opts.gladeArt = 'gang'; openGlade(); }); await p.waitForFunction(() => GL.gang?.ok && $('#gangBox').style.backgroundImage, null, { timeout: 15000 }); await w(500); await shot('l12-gang'); check('🎞 Videothek steht da', await ev(() => $('#gladeDlg').open && getComputedStyle($('#gladeCv')).display === 'none'));
    check('🎞 startet hinter der Aufblendung', await ev(() => $('#gangBox video').currentTime > .3));
    const film = await ev(() => $('#gangBox video').canPlayType('video/mp4; codecs="avc1.64001f"')); await p.click('#gladeDlg'); await w(film ? 5600 : 1200); check('🎞 endet in der App', await ev(() => !$('#gladeDlg').open && !GL.gang && !$('#gladeDlg').classList.contains('gang')), film ? 'Film' : 'Browser ohne H.264');
    await ev(() => openGlade('gang')); await w(600); await ev(() => { $('#gladeDlg').click(); $('#gladeDlg').click(); }); await w(700); check('🎞 zweimal tippen überspringt', await ev(() => !$('#gladeDlg').open));
    const L = await ev(async () => { state.opts.gladeArt = 'mix'; const o = []; for (let i = 0; i < 4; i++) { openGlade(); o.push(GL.gang ? 'v' : 'l'); $('#gladeDlg').close(); await new Promise(r => setTimeout(r, 150)); } return o.join(''); }); check('🎞 abwechselnd', L === 'vlvl' || L === 'lvlv', L);
    await ev(() => openGlade('tag')); await w(300); check('🌲 Lichtung geht weiter', await ev(() => !!GL.draw && !GL.gang && getComputedStyle($('#gladeCv')).display !== 'none')); await shut(); await w(200);
    await p.route('**/gang.*', r => r.abort()); await fresh(p); await ev(() => openGlade('gang')); await w(600); check('🎞 ohne Dateien kommt die Lichtung', await ev(() => !!GL.draw && !GL.gang)); await p.unroute('**/gang.*'); await shut(); await w(200);
    await ev(() => { state.opts.gladeArt = 'gang'; saveOpts(); openSettings('#secStart'); }); await w(700); check('🎞 Auswahl steht richtig', await ev(() => $('#optGladeArt').value === 'gang' && $('#settings').scrollWidth <= $('#settings').clientWidth + 1)); await ev(() => $('#optGladeArt').scrollIntoView({ block: 'center' })); await shot('l12-einstellung');
  });
  await browser.close(); finish(errors);
})();
