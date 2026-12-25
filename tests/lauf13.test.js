// Lauf 13 (4.29): Animations-Stil, Kindermodus, Filmfiguren, Unsichtbare Handschrift
const fs = require('fs');
const { start, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start({ seen: [['movie', 155], ['movie', 27205], ['movie', 157336], ['movie', 49026], ['movie', 1124], ['movie', 77], ['movie', 862], ['tv', 1396], ['tv', 82728]] });
  const shot = n => p.screenshot({ path: OUT + '/' + n + '.png' }), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shut = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const part = async (n, f) => { try { await f(); } catch (e) { check(n + ': Ablauf', false, e.message.split('\n')[0]); } await shut(); await w(400); };
  const kid = v => ev(v => { state.opts.kid = v; applyMotion(); }, v);
  await part('🎛', async () => {
    await ev(() => openSettings('#secAnim')); await w(700); const st = () => ev(() => [fxStyle(), document.querySelector('[data-fxst].on')?.dataset.fxst].join());
    check('🎛 Neu installiert = Verspielt', await st() === 'play,play'); check('🎛 „Eigene“ noch gesperrt', await ev(() => document.querySelector('[data-fxst="mine"]').disabled));
    await p.locator('#fxSub .fxst').first().scrollIntoViewIfNeeded(); await shot('l13-stil'); await p.click('[data-fxst="clean"]'); check('🎛 Clean', await st() === 'clean,clean' && await ev(() => !fx('confetti') && !fx('eyes') && fx('fenster') && fx('sw') && state.opts.kid === 'off'));
    await ev(() => { const c = document.querySelector('#fxSub [data-fx="confetti"]'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); }); check('🎛 Schalter ändern = Eigene', await st() === 'mine,mine');
    await p.click('[data-fxst="play"]'); check('🎛 Verspielt', await st() === 'play,play' && await ev(() => state.opts.kid === 'fam')); await p.click('[data-fxst="mine"]'); check('🎛 Eigene kommt zurück', await st() === 'mine,mine' && await ev(() => fx('confetti') && !fx('eyes'))); await p.click('[data-fxst="play"]');
    check('🎛 passt in die Breite', await ev(() => $('#settings').scrollWidth <= $('#settings').clientWidth + 1 && [...document.querySelectorAll('.fxst button')].every(b => b.scrollWidth <= b.clientWidth + 1)));
  });
  await part('🧸 Familie', async () => {
    await kid('fam'); await ev(() => openDetail('tv', 82728)); await p.waitForSelector('#dProg summary', { state: 'attached', timeout: 30000 }); await ev(() => dTabAuf($('#dProg'))); await w(700); check('🐛 Raupe bei Kinderserie', await ev(() => !!$('#dProg .progbar.worm canvas') && $('#detail').classList.contains('kid')));
    await ev(() => { $('#dProg').open = true; }); await p.locator('#dProgBody .ep:not([disabled])').nth(12).click(); await w(500); await ev(() => $('#dProg').scrollIntoView({ block: 'start' })); await shot('l13-raupe'); await w(2000); check('🐛 kommt an und ruht', await ev(() => { const b = $('#dProgBar'), W = b.parentElement; return W.querySelectorAll('canvas').length === 1 && Math.abs(W._wp - parseFloat(b.style.width)) < .01; }));
    await ev(() => toastUndo('★ Gemerkt', () => {})); await w(900); await shot('l13-toast'); check('🍞 Toastbrot', await ev(() => $('#toast').classList.contains('brot') && $('#toast').getBoundingClientRect().right <= innerWidth)); await ev(() => hideToast());
    await shut(); await w(400); await ev(() => openDetail('tv', 1396)); await p.waitForSelector('#dProg summary', { state: 'attached', timeout: 30000 }); await ev(() => dTabAuf($('#dProg'))); await w(600); await ev(() => toast('Test')); check('🧸 andere Serie wie immer', await ev(() => !$('#dProg .worm') && !$('#toast').classList.contains('brot') && !$('#detail').classList.contains('kid')));
    await shut(); await w(300); check('🧸 Entdecken ohne Filter: nein', !(await ev(() => kidHere()))); await ev(() => { state.gsel.family = 1; }); check('🚀 mit Familien-Filter: ja', await ev(() => kidHere()));
    await ev(() => { loadView(true); }); await w(2500); for (let i = 0; i < 5; i++) { await ev(() => scrollTo(0, document.body.scrollHeight)); await w(600); } check('🚀 Rakete statt Pfeil', await ev(() => TT[0].b.classList.contains('rak') && !TT[0].b.classList.contains('weg'))); await shot('l13-rakete');
    await p.click('body > .toTop'); await w(250); check('🚀 Rauch', await ev(() => document.querySelectorAll('.puff').length > 0)); await w(1700); check('🚀 oben, Rauch weg', await ev(() => scrollY < 5 && !document.querySelector('.puff'))); await ev(() => { delete state.gsel.family; loadView(true); }); await w(1500);
  });
  await part('🧸 immer/aus', async () => {
    await kid('on'); await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await p.waitForSelector('.cols', { timeout: 40000 }); await ev(() => document.querySelector('.cols').scrollIntoView({ block: 'center' })); await w(1500); check('📊 höchste Säule mit Gesicht', await ev(() => document.querySelectorAll('.cols .bar.gs').length >= 1)); await shot('l13-saeulen');
    await kid('off'); check('🧸 aus: nirgends', await ev(() => { state.gsel.family = 1; const r = kidHere() || kidT([{ id: 10751 }]); delete state.gsel.family; return !r; })); await kid('fam');
  });
  await part('🕵️', async () => {
    check('🕵️ zwölf Figuren, fest je Person', await ev(() => { const s = new Set(); state.opts.pst = ['figur']; for (let i = 1; i < 400; i++) s.add(/data-f="(\d+)"/.exec(noPic(i))[1]); const g = noPic(1234) === noPic(1234); delete state.opts.pst; return s.size === 12 && g; }));
    check('🕵️ gültige Zeichnung', await ev(() => FILMF.every((f, i) => { const d = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + f(() => '#888') + '</svg>', 'image/svg+xml'); return !d.querySelector('parsererror') && !/NaN|undefined/.test(f(() => '#888')); })));
  });
  await part('🖋', async () => {
    await ev(() => document.querySelector('[data-handopen]').click()); await p.waitForFunction(() => HD.rows, null, { timeout: 40000 }); await w(1200); await shot('l13-hand');
    check('🖋 Kamera: Wally Pfister', await ev(() => /Wally Pfister/.test($('#handBody').textContent)), await ev(() => $('#handBody').textContent.slice(0, 90))); await p.click('[data-hf="m"]'); await w(500); check('🖋 Musik: Hans Zimmer', await ev(() => /Hans Zimmer/.test($('#handBody').textContent))); check('🖋 passt in die Breite', await ev(() => $('#handDlg').scrollWidth <= $('#handDlg').clientWidth + 1));
    const n = await ev(() => { window.__f = 0; const o = tmdb; HD.o = o; return Object.keys(store.get('su_crewidx', {})).length; }); check('🖋 gemerkt für das nächste Mal', n === 9, String(n));
    await p.click('.hand .hnm'); await p.waitForFunction(() => $('#credDlg').open, null, { timeout: 15000 }); check('🖋 antippen öffnet die Person', true);
  });
  await part('🗂', async () => {
    await ev(() => { localStorage.removeItem('su_use'); state.opts.gladeArt = 'hub'; saveOpts(); progress['tv:1396'] = { type: 'tv', id: 1396, title: 'Breaking Bad', updated: Date.now(), eps: { 1: [1, 2] } }; });
    await ev(() => { openRandom(); $('#rndDlg').close(); for (let i = 0; i < 3; i++) { const a = store.get('su_use', {}); if (a.fog) a.fog[1] -= 7e5; store.set('su_use', a); useTick('fog'); } useTick('comp'); });
    const u = await ev(() => [store.get('su_use', {}), hubTop()]); check('🗂 zählt Bereiche', u[0].rnd?.[0] === 1 && u[0].fog?.[0] === 3, JSON.stringify(u[0])); check('🗂 zuletzt zuerst, dann oft benutzt', u[1].last === 'comp' && u[1].l[0] === 'comp' && u[1].l[1] === 'fog' && u[1].l.length === 6, u[1].l.join());
    await ev(() => { const a = store.get('su_use', {}); a.fog[1] -= 21 * 864e5; store.set('su_use', a); }); check('🗂 alte Besuche verblassen', await ev(() => Math.abs(useNow(store.get('su_use', {}).fog) - 1.5) < .01));
    await ev(() => openGlade()); await p.waitForSelector('[data-hubt]', { timeout: 20000 }); await w(1200); await shot('l13-uebersicht'); check('🗂 Startbild mit Weiterschauen', await ev(() => $('#hubDlg').open && !$('#gladeDlg').open && /S1 · F3/.test($('#hubNext').textContent)), await ev(() => $('#hubNext').textContent)); check('🗂 passt aufs Handy', await ev(() => $('#hubDlg').scrollWidth <= innerWidth && $('#hubBox').offsetHeight <= innerHeight + 1));
    await p.mouse.click(6, 300); await w(500); check('🗂 leere Stelle schließt', await ev(() => !$('#hubDlg').open));
    await ev(() => openHub()); await w(300); await p.click('[data-hub="fog"]'); await w(600); check('🗂 Bereich öffnet', await ev(() => $('#fogDlg').open && !$('#hubDlg').open)); await shut(); await w(400); await ev(() => { Object.keys(progress).forEach(k => delete progress[k]); openHub(); }); await w(300); check('🗂 ohne Serien keine leere Reihe', await ev(() => !$('#hubNext')));
    await p.goBack(); await w(400); check('🗂 Zurück schließt', await ev(() => !$('#hubDlg').open)); await ev(() => { state.opts.gladeArt = 'glade'; openGlade('tag'); }); await w(300); check('🗂 Lichtung geht weiter', await ev(() => $('#gladeDlg').open && !$('#hubDlg').open));
  });
  await part('🎃', async () => {
    const T = await ev(() => [[2026, 11, 29], [2026, 12, 24], [2026, 12, 28], [2026, 12, 31], [2027, 1, 1], [2027, 2, 8], [2027, 3, 28], [2026, 10, 31], [2026, 7, 10]].map(d => { const x = SAI.saisonAm(SAI.utc(...d)); return x ? x.id + (x.n || '') : '-'; }).join()); check('🎃 Kalender', T === 'advent1,advent4,-,silvester,silvester,fasching,ostern,halloween,-', T);
    await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await p.waitForSelector('#grid .card', { timeout: 30000 }); await w(1200);
    for (const id of ['advent', 'halloween', 'fasching', 'silvester', 'ostern']) { await ev(id => { scrollTo(0, 0); saiSet(id); }, id); await w(1500); check('🎃 vorspielen: ' + id, await ev(id => { const c = document.querySelector('canvas.sai.p'); return !!c && c.dataset.id === id && c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(x => x) && document.documentElement.scrollWidth <= innerWidth; }, id)); }
    await ev(() => { saiSet('advent'); openRandom(); }); await w(700); check('🎃 beim Vorspielen auch in Fenstern', await ev(() => !!document.querySelector('#rndDlg > canvas.sai'))); await shut(); await ev(() => { state.view = 'watch'; renderNav(); loadView(true); }); await w(500); check('🎃 und in anderen Bereichen', await ev(() => !!document.querySelector('canvas.sai.p')));
    await ev(() => { state.opts.saiTest.d = 'gestern'; state.opts.fx_saison = false; saiView(); }); await w(200); check('🎃 aus: nichts bleibt', await ev(() => !document.querySelector('canvas.sai') && !document.querySelector('header').classList.contains('saik')));
  });
  await browser.close(); finish(errors);
})();
