process.on('unhandledRejection', e => { console.log('✗ Abbruch: ' + String(e.stack).replace(/\n/g, ' | ').slice(0, 900)); process.exit(1); });
// v4.39: Genre-Animationen, Personenbilder statt Buchstaben, Erfolge, Raum mit Begleiter, roter Faden
const { start, fresh, check, finish, OUT } = require('./lib');
const path = require('path');
(async () => {
  const { browser, page, errors } = await start({ seen: [['movie', 603], ['movie', 27205]] });
  const shot = n => page.screenshot({ path: path.join(OUT, 'v439-' + n + '.png') });
  const w = ms => page.waitForTimeout(ms);
  // ---- Erfolge
  await page.evaluate(() => { localStorage.removeItem('su_ach'); achCheck(); });
  let a = await page.evaluate(() => ({ a: ach(), toast: $('#toast')?.textContent || '' }));
  check('erster Abgleich ist still und erkennt Vorhandenes', a.a.d.ticket && a.a.d.fernb && a.a.d.popcorn && !a.a.d.medaille && !a.a.n.length && !/Erfolg/.test(a.toast), Object.keys(a.a.d).join(','));
  for (let i = 0; i < 3; i++) { await page.click('#tabPeople'); await w(300); } await page.waitForSelector('#grid .achg'); await w(500);
  const bd = await page.evaluate(() => { const g = $('.achg'), d = document.documentElement; return { n: g.children.length, cols: getComputedStyle(g).gridTemplateColumns.split(' ').length, geh: $$('.achg .geh').length, breit: d.scrollWidth <= d.clientWidth + 1, txt: $('.achh b').textContent }; });
  check('Tafel: 25 Felder in 4 Spalten, Geheimes mit Fragezeichen, kein seitliches Scrollen', bd.n === 25 && bd.cols === 4 && bd.geh >= 1 && bd.breit, JSON.stringify(bd));
  await shot('erfolge');
  await page.click('[data-ach="popcorn"]'); await w(450); check('Antippen macht groß', await page.evaluate(() => !$('#achBig').hidden && /Erste Vorstellung/.test($('#achBig').textContent))); await shot('gross');
  await page.click('[data-achzu]'); await page.click('[data-ach="wuerfel"]'); await page.click('[data-achgo]'); await w(700);
  check('„Hinbringen“ öffnet die Funktion', await page.evaluate(() => $('#rndDlg').open));
  await page.evaluate(() => $('#rndDlg').close()); await w(300);
  await page.evaluate(() => { state.view = 'discover'; renderNav(); loadView(true); hideToast(); achCheck(); }); await page.waitForFunction(() => /Glückswurf/.test($('#toast').textContent), null, { timeout: 8000 }).catch(() => {});
  check('neuer Erfolg meldet sich und ist als neu markiert', await page.evaluate(() => /Glückswurf/.test($('#toast').textContent) && ach().n.includes('wuerfel')), await page.evaluate(() => $('#toast').textContent + ' ' + ach().n));
  // ---- Raum
  await page.evaluate(() => { hideToast(); openRoom('r'); }); await w(900);
  let r = await page.evaluate(() => { const b = $('.room').getBoundingClientRect(), p = $('.room .pet').getBoundingClientRect(); return { dinge: $$('.room .ding').length, da: Object.keys(ach().d).length, drin: p.left >= b.left && p.right <= b.right && p.height > 30, bilder: [...$$('.room img')].every(i => i.complete && i.naturalWidth), schild: !$('.room .schild'), breit: $('#roomDlg').scrollWidth <= $('#roomDlg').clientWidth + 1 }; });
  check('Raum: je Erfolg ein Fundstück, Begleiter da, Umbau-Schild weg, Bilder geladen', r.dinge === r.da && r.drin && r.bilder && r.schild && r.breit, JSON.stringify(r)); await shot('raum');
  for (const k of ['sofa', 'kissen', 'pult']) { await page.click(`[data-petat="${k}"]`); await w(150); check('Lieblingsplatz ' + k + ' liegt im Bild', await page.evaluate(() => { const b = $('.room').getBoundingClientRect(), p = $('.room .pet').getBoundingClientRect(); return p.left >= b.left - 1 && p.right <= b.right + 1 && p.bottom <= b.bottom; })); }
  await page.click('[data-petset="katze"]'); await w(300); await shot('raum-katze');
  await page.evaluate(() => $('#roomBody').scrollTop = 0); for (let i = 0; i < 5; i++) { await page.locator('[data-pet]').click({ force: true }); await w(80); }
  check('Streicheln: Sprechblase, danach geheimer Erfolg', await page.evaluate(() => { const s = !$('#petSay').hidden; achCheck(); return s && !!ach().d.herz && state.opts.pet === 'katze'; }));
  // ---- Genre-Animationen
  await fresh(page);
  await page.evaluate(() => { state.opts.gfxT = 100; state.opts.gfxL = 100; });
  await page.evaluate(() => openDetail('movie', 694)); await page.waitForSelector('canvas.gfxt', { timeout: 15000 }); await w(700);
  let g = await page.evaluate(() => { const c = $('canvas.gfxt'), h = $('#dHero'); if (!c) return null; const a = c.getBoundingClientRect(), b = h.getBoundingClientRect(); return { g: c.dataset.g, passt: Math.abs(a.left - b.left) < 1 && Math.abs(a.top - b.top) < 1 && Math.abs(a.width - b.width) < 1 }; });
  check('Horror-Titel: Animation liegt genau über dem Bild', g && /horror/.test(g.g) && g.passt, JSON.stringify(g)); await shot('titel-horror');
  await w(2600); check('danach ist sie weg', await page.evaluate(() => !$('canvas.gfxt')));
  check('nur einmal je geöffnetem Titel', await page.evaluate(() => { gfxHero(gfxKey, [{ id: 27 }]); return !$('canvas.gfxt'); }));
  check('Familientitel: kein Horror', await page.evaluate(async () => { gfxKey = ''; gfxHero(detailKey, [{ id: 27 }, { id: 10751 }]); await new Promise(r => setTimeout(r, 1200)); return !$('canvas.gfxt'); }));
  // Standbilder aller sechs und einer Überlagerung über dem echten Bild
  await page.evaluate(() => { const im = [...$$('#hStrip img')].find(i => i.naturalWidth && Math.abs(i.getBoundingClientRect().left - $('#dHero').getBoundingClientRect().left) < 3), b = document.createElement('div'); b.id = 'probe'; b.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:start'; $('#detail').append(b);
    for (const l of [...GFX.GENRE.map(o => [o.id]), ['fantasy', 'horror'], ['scifi', 'western']]) { const c = document.createElement('canvas'), k = document.createElement('div'); k.append(c); b.append(k); GFX.titel(c, im, 200, 84, l, l.length > 1 ? .75 : GFX.GENRE.find(o => o.id === l[0]).still); } });
  await w(200); await shot('alle-genres');
  const farb = await page.evaluate(() => $$('#probe canvas').length === GFX.GENRE.length + 2); check('alle Fassungen und Überlagerungen zeichnen', farb); await page.evaluate(() => { $('#probe').remove(); $('#detail').close(); });
  await w(400);
  await page.evaluate(() => { state.gsel = { fantasy: 1, western: 1, drama: 1 }; renderNav(); loadView(true); }); await page.waitForSelector('canvas.gfxl', { timeout: 6000 }); await w(800);
  g = await page.evaluate(() => { const c = $('canvas.gfxl'); return c && { g: c.dataset.g, b: c.getBoundingClientRect().width, s: document.documentElement.scrollWidth <= innerWidth + 1 }; });
  check('Leiste: alle gefilterten Genres laufen zugleich', g && g.g === 'fantasy western drama' && g.s, JSON.stringify(g)); await shot('leiste');
  await w(2000); check('Leiste räumt auf', await page.evaluate(() => !$('canvas.gfxl')));
  check('aus heißt aus', await page.evaluate(async () => { state.opts.fx_gleiste = false; gfxLine(); await new Promise(r => setTimeout(r, 600)); const x = !$('canvas.gfxl'); delete state.opts.fx_gleiste; return x; }));
  const wurf = await page.evaluate(() => { let n = 0; for (let i = 0; i < 20000; i++) n += gfxWurf(['horror'], 5).length; return n / 200; }); check('5 % sind 5 %', wurf > 4 && wurf < 6, wurf.toFixed(2)); await page.evaluate(() => { delete state.opts.gfxT; delete state.opts.gfxL; state.gsel = {}; });
  // ---- Einstellungen
  await page.evaluate(() => { openSettings('#secLook'); }); await w(700);
  check('Standard 5 % und 10 % in ⚙', await page.evaluate(() => $('[data-gfxp="t|5"]').classList.contains('on') && $('[data-gfxp="l|10"]').classList.contains('on')));
  await page.evaluate(() => { $('[data-gfxp="t|25"]').click(); $('[data-gfxp="l|0"]').click(); });
  check('Wahrscheinlichkeit und aus lassen sich einstellen', await page.evaluate(() => state.opts.gfxT === 25 && fx('gtitel') && !fx('gleiste') && $('[data-gfxp="l|0"]').classList.contains('on')));
  await page.evaluate(() => { $('[data-gfxpv="western"]').scrollIntoView({ block: 'center' }); $('[data-gfxpv="western"]').click(); }); await w(600); check('Vorschau läuft', await page.evaluate(() => !!$('#gfxPv canvas.gfxt'))); await shot('einstellung'); check('Vorschau hat eine Fläche', await page.evaluate(() => $('#gfxPv').clientHeight > 60));
  check('Zeilen passen in die Breite', await page.evaluate(() => [...$$('.gfxp')].every(x => x.scrollWidth <= x.clientWidth + 1)));
  // ---- Personen ohne Foto
  await fresh(page);
  const p = await page.evaluate(() => ({ a: persLetter({ id: 5, name: 'Max' }, 'M'), s: persSvg({ id: 5, name: 'Max' }), o: persLetter({ name: 'Max' }, 'M') }));
  check('Bild statt Buchstabe, auch im SVG', /nofo|svg/.test(p.a) && /<image href="bilder|^$/.test(p.s) && p.o === 'M', p.a.slice(0, 80));
  await page.evaluate(() => { const o = tmdb; tmdb = async (p, q) => { const r = await o(p, q); try { JSON.stringify(r).length; const f = x => { if (Array.isArray(x)) x.forEach(f); else if (x && typeof x === 'object') { if ('profile_path' in x && x.id % 2) x.profile_path = null; Object.values(x).forEach(f); } }; f(r); } catch {} return r; }; });
  await page.evaluate(() => (async () => openWho('tv:1396', await titleDetails('tv', 1396)))()).catch(e => console.log('  ' + e.message)); await w(6000); await shot('wer-wann');
  const who = await page.evaluate(() => ({ b: $$('#whoBody .nofo').length, l: $$('#whoBody .wph').length })); check('„Wer ist wann dabei?“ ohne Buchstaben', who.b > 0 && who.l === who.b, JSON.stringify(who));
  check('… und sie sitzen im Kreis', await page.evaluate(() => [...$$('#whoBody .nofo')].every(i => { const a = i.getBoundingClientRect(), b = i.parentElement.getBoundingClientRect(); return b.width > 20 && Math.abs(a.left - b.left) < 3 && Math.abs(a.width - b.width) < 5; })));
  await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(400);
  await page.evaluate(() => openDetail('tv', 1396)); await page.waitForSelector('[data-act="ensemble"]', { timeout: 15000 }).catch(() => {}); await page.evaluate(() => $('[data-act="ensemble"]')?.click()); await w(3500); await shot('radar');
  const rad = await page.evaluate(() => ({ b: $$('#ensDlg image[href^="bilder"], #ensDlg image[href^="beta"], #ensDlg .ensneu img[src^="bilder"], #ensDlg .ensneu img[src^="beta"]').length, l: [...$$('#ensDlg text.ename, #ensDlg .ensneu .wph:not(.nfk)')].filter(t => t.textContent.length === 1).length })); check('Radar ohne Buchstaben', rad.b > 0 && !rad.l, JSON.stringify(rad));
  await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(400);
  await page.evaluate(() => openPath({ kind: 't', type: 'tv', id: 1396, title: 'Test' })); await w(3500); await shot('pfad');
  const pf = await page.evaluate(() => ({ b: $$('.spf .nfk').length, l: $$('.spn.per .spi').length })); check('Pfad ohne Buchstaben', pf.b > 0 && !pf.l, JSON.stringify(pf));
  // ---- Roter Faden
  await fresh(page);
  const f = await page.evaluate(() => { store.set('su_days', { n: 5, d: today() }); store.set('su_use', { people: [3, Date.now()], seen: [1, Date.now()], watch: [1, Date.now()], rnd: [1, Date.now()] }); localStorage.removeItem('su_faden'); fadenLos(); const z = store.get('su_faden'), css = $('#fadenCss').textContent; fadenLos(); const z2 = store.get('su_faden'); useTick(z.k); return { k: z.k, css: css.length, c: z2.c[z.k] }; });
  check('Leuchtpunkt zuerst dort, wo man oft ist; einmal am Tag', f.k === 'room' && f.css > 50 && f.c === 1, JSON.stringify(f)); await w(700);
  check('nach dem Benutzen weg', await page.evaluate(() => $('#fadenCss').textContent === ''));
  check('abschaltbar', await page.evaluate(() => { localStorage.removeItem('su_faden'); state.opts.faden = false; fadenLos(); return $('#fadenCss').textContent === ''; }));
  await browser.close(); finish(errors);
})();
