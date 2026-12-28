// Funde der zweiten Code-Prüfung zu 4.73: Geister-Fenster, Polaroids, Rad, Seh-Jahr, Zeitstrahl, Dein Weg
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, ctx, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(300); };
  await p.setViewportSize({ width: 360, height: 740 });
  // 1 Geschlossene Fenster sind weg
  await ev(() => { erin = {}; erinSave(); openWand(); }); await w(300); await zu();
  check('Leere Wand ist nach dem Schließen weg', await ev(() => getComputedStyle($('#ghWand')).display === 'none'));
  check('Kein geschlossenes Fenster sichtbar, auch nicht mit .leer', await ev(() => [...document.querySelectorAll('dialog')].filter(d => !d.open).every(d => { const h = d.classList.contains('leer'); d.classList.add('leer'); const ok = getComputedStyle(d).display === 'none'; if (!h) d.classList.remove('leer'); return ok; })));
  // 2 Auswahl: abwählen mit ↶, Worte bleiben
  await ev(async () => { for (const id of [120, 121, 122, 862]) { const d = await tmdb('/movie/' + id, { language: LANG }), k = 'movie:' + id; seen[k] = { type: 'movie', id, title: d.title, poster: d.poster_path, rating: 5, seenAt: 1e12 + id }; erinAdd({ type: 'movie', id, title: d.title, poster: d.poster_path }); } erin['movie:862'].n = 'Mein Lieblingsfilm'; erinSave(); openWand(); openFeelPick(true); });
  await ev(() => document.querySelector('[data-fp="tab"][data-id="seen"]').click()); await w(300);
  const i = await ev(() => FP.l.findIndex(x => x.id === 862)); await p.click(`#feelHits [data-i="${i}"]`); await w(250); check('Abgewählt, Meldung bietet Rückgängig', await ev(() => !erin['movie:862'] && /auf dem Stapel/.test($('#toast').textContent)));
  await p.click('#toast'); await w(250); check('↶ bringt Polaroid samt Worten zurück, Auswahl markiert', await ev(i => erin['movie:862']?.n === 'Mein Lieblingsfilm' && document.querySelector(`#feelHits [data-i="${i}"]`).classList.contains('got'), i));
  await ev(() => $('#feelPickDlg').close()); await w(300);
  // 5 Beschriftung
  check('Lange Titel: ganze Zeilen, Reihenteile unterscheidbar', await ev(() => { const b = [...document.querySelectorAll('#wandBox .ghp em b')]; return b.length === 4 && b.every(x => x.scrollHeight <= x.clientHeight + 2 && x.offsetHeight <= x.parentNode.clientHeight + 1); }), await ev(() => [...document.querySelectorAll('#wandBox .ghp em b')].map(x => x.scrollHeight + '/' + x.clientHeight + '/' + x.parentNode.clientHeight).join()));
  await p.screenshot({ path: path.join(OUT, 'v485-wand.png') });
  // 8 Langsames Tippen öffnet, Halten ohne Ende nicht
  const cdp = await ctx.newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), b = await p.locator('[data-ek="movie:862"]').boundingBox();
  await T('touchStart', b.x + 40, b.y + 60); await w(330); await T('touchEnd'); await w(400); check('Langsames Tippen öffnet das Polaroid', await ev(() => $('#ghPolDlg').open && PO.k === 'movie:862')); await zu();
  // 3 Abgebrochenes „Auf einen Haufen“
  await ev(() => { feels = [{ id: 'a', name: 'A', auto: '', items: [seen['movie:120'], seen['movie:121'], seen['movie:122']], no: [], tr: {}, lab: {} }, { id: 'b', name: 'B', auto: '', items: [], no: [], tr: {}, lab: {} }]; feelSave(); openFeel(seen['movie:862']); }); await w(300); await zu(); await ev(() => openFeel()); await w(300);
  check('Abgebrochen heißt abgebrochen: kein Titel wartet mehr', await ev(() => FE.give === null && !!document.querySelector('.ghw')));
  // 9 ↶ nach dem Wechsel zur Startseite
  await p.click('[data-fe="open"][data-id="a"]'); await w(500); await p.locator('#feelBody [data-fe="rm"]').first().click(); await w(250); await ev(() => document.querySelector('[data-fe="list"]').click()); await w(250); await p.click('#toast'); await w(300);
  check('↶ auf der Startseite zählt sofort richtig', await ev(() => /3 Titel/.test(document.querySelector('[data-id="a"]').textContent))); await zu();
  // 4 Rad
  await ev(async () => { for (const id of [157336, 27205, 13, 129, 680, 155, 496243, 414906, 346698]) { const r = norm(await tmdb('/movie/' + id, { language: LANG }), 'movie'); watch['movie:' + id] = { ...record(r), added: Date.now() }; } saveWatch(); state.opts.fx_confetti = false; state.opts.showAll = true; state.opts.wheel = { n: 8 }; openWheel(); });
  await p.waitForFunction(() => document.querySelectorAll('#whSvg .wfeld').length === 8); await ev(() => wheelSpin()); await w(400); await p.click('#wheelBody [data-wn="6"]').catch(() => ev(() => { state.opts.wheel.n = 6; wheelShuffle(); })); await w(200);
  check('Felder während der Drehung geändert: Drehen geht wieder', await ev(() => { if (wheel.spinning) return false; wheelSpin(); return wheel.spinning && document.querySelectorAll('.wfeld').length === 6; }));
  await w(300); await zu(); await w(300); check('Rad geschlossen: Bildschleife hört auf', await ev(async () => { let n = 0; const o = getComputedStyle; window.getComputedStyle = (...a) => { if (a[0].id === 'whSvg') n++; return o(...a); }; await new Promise(r => setTimeout(r, 400)); window.getComputedStyle = o; return n === 0 && !wheel.spinning; }));
  // 6 Seh-Jahr an kritischen Tagen
  const R = await ev(() => { const D = Date, a = {}; for (const t of ['2027-01-02', '2027-01-03', '2027-01-06', '2027-01-20', '2027-06-08', '2026-12-31']) {
    window.Date = class extends D { constructor(...x) { x.length ? super(...x) : super(t + 'T12:00:00'); } static now() { return +new D(t + 'T12:00:00'); } };
    const l = []; for (let i = 0; i < 13; i++) { const d = new D(t + 'T12:00:00'); d.setDate(1); d.setMonth(d.getMonth() - i); l.push([d.getFullYear() + '-' + d.getMonth(), 5]); }
    const e = document.createElement('div'); e.innerHTML = heatmapHTML(l); const s = [...e.querySelectorAll('.sxk span')], nm = new D(t + 'T12:00:00').toLocaleDateString('de-DE', { month: 'short' }).slice(0, 3); a[t] = s.at(-1).textContent.trim() === nm + ' 5'; } window.Date = D; return a; });
  check('Laufender Monat steht immer mit Zahl im Seh-Jahr', Object.values(R).every(Boolean), JSON.stringify(R));
  // 7 Lücke = gestricheltes Jahrzehnt
  const G = await ev(() => { const l = []; [[1950, 6], [1960, 1], [1970, 12], [1980, 5], [1990, 30], [2000, 49], [2010, 80], [2020, 17]].forEach(([d, n]) => { for (let i = 0; i < n; i++) l.push({ year: d + i % 5, date: (d + i % 5) + '-01-01' }); }); const e = document.createElement('div'); e.innerHTML = timelineHTML(l); return [e.querySelector('.gapbtn').textContent, [...e.querySelectorAll('.dec.gap')].map(x => x.dataset.gap), e.querySelector('.gapbtn').dataset.gap]; });
  check('Knopf „Lücke füllen“ nennt ein gestricheltes Jahrzehnt', G[1].includes(G[2]), JSON.stringify(G));
  // 10 Dein Weg
  const W = await ev(() => { openFog(); return trailInfo({ d: 'fogDlg' }); }); check('Dein Weg: Nebelkarte mit gezeichnetem Zeichen, ohne ⓘ', W.n === 'Nebelkarte' && /^<svg/.test(W.i), JSON.stringify(W).slice(0, 90)); await zu();
  // Szenen-Strom: Ein Bild, das sich beim Laden zurechtrückt, bricht das Halten nicht ab
  await ev(() => { state.opts.strmFly = false; state.opts.showAll = true; openStrm(); }); await p.waitForFunction(() => $('#strmBox img.in')); await w(900); await p.mouse.move(180, 300); await p.mouse.down(); await w(120); await ev(() => [...document.querySelectorAll('#strmBox section, #strmBox section *')].forEach(x => x.dispatchEvent(new Event('scroll')))); await w(420); await p.mouse.up(); await w(200);
  check('Halten im Szenen-Strom übersteht nachladende Bilder', await ev(() => !!$('.stt.on'))); await zu();
  check('Ältere Sicherung zählt neue Polaroids mit', await ev(() => newerThan(Date.now() - 6e5).p === 4));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
