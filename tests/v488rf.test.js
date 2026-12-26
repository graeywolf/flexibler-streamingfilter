// Raum aus der Nähe: Filmhüllen im Regal, Trailer im Fernseher
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = ms => p.waitForTimeout(ms), ev = (f, a) => p.evaluate(f, a), shot = n => p.locator('.rmrahmen').screenshot({ path: path.join(OUT, `rf-${n}.png`) });
  await p.route('https://www.youtube-nocookie.com/**', r => r.fulfill({ contentType: 'text/html', body: '<body style="background:#234">Trailer' })); await p.setViewportSize({ width: 412, height: 850 });
  const auf = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = 'tag'; state.opts.roomWetter = 'klar'; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(900); };
  const nah = async o => { await p.click('.rmnahk'); await p.click(`[data-rnahw="${o}"]`); await w(1500); };
  await ev(() => { const a = ach(); ACH.forEach(([id]) => { a.d[id] = 1; }); a.n = []; store.set('su_ach', a); }); await auf();
  check('Knöpfe erst aus der Nähe', await ev(() => $$('.rmber').every(b => !b.offsetWidth)));
  await nah('nah-regal'); await p.click('[data-rfilm="1"]'); await w(300); check('ohne Lieblinge: erklärt, Regal bleibt', await ev(() => /4 oder 5 Sterne/.test($('#toast').textContent) && !!$('.rdi') && !$('.rmfh')));
  await ev(async () => {
    const l = (await tmdb('/movie/top_rated', { language: 'de-DE' })).results; l.slice(0, 18).forEach((x, i) => { seen['movie:' + x.id] = { type: 'movie', id: x.id, title: x.title, poster: x.poster_path, rating: i % 3 ? 5 : 4, seenAt: Date.now() - i * 864e5 }; });
    seen['movie:1'] = { type: 'movie', id: 1, title: 'Schwach', poster: '/x.jpg', rating: 2, seenAt: 1 }; for (const [id, title] of [[27205, 'Inception'], [603, 'Matrix'], [157336, 'Interstellar']]) watch['movie:' + id] = { type: 'movie', id, title, year: '2000', added: 1 }; saveSeen(); saveWatch();
  });
  await auf(); await nah('nah-regal'); await p.click('[data-rfilm="1"]'); await w(2500); check('18 Hüllen, beste zuerst, keine Fundstücke', await ev(() => $$('.rmfh').length === 18 && !$('.rdi') && seen[$('.rmfh').dataset.rfh].rating === 5)); await shot('regal');
  check('bleibt nah dran', await ev(() => ROOM.nah && $('.rmrahmen').dataset.wo === 'nah-regal'));
  const nix = await ev(() => $$('.rmfh').filter(b => { const r = b.getBoundingClientRect(); return r.width < 24 || document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('.rmfh') !== b; }).length); check('jede Hülle antippbar', !nix, nix);
  await p.click('.rmfh'); await p.waitForFunction(() => $('#detail').open, null, { timeout: 8000 }); check('Hülle öffnet den Titel', await ev(() => !!seen[detailKey])); await ev(() => $('#detail').close()); await w(400);
  await auf(); await shot('ganz'); check('ganzes Zimmer: Hüllen stehen, Regal bleibt antippbar', await ev(() => { const r = $('.rmfh').getBoundingClientRect(); return !!document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('.regal'); }));
  await ev(() => { state.opts.raumRegal = 'brett'; saveOpts(); }); await auf(); await nah('nah-regal'); await w(900); await shot('brett');
  await ev(() => { state.opts.raumRegal = ''; saveOpts(); }); await auf(); await nah('nah-regal'); await p.click('[data-rfilm="0"]'); await w(500); check('zurück zu den Fundstücken', await ev(() => !$('.rmfh') && $$('.rdi').length > 20));
  await p.setViewportSize({ width: 360, height: 800 }); await auf(); await nah('nah-tv'); await shot('tv'); check('Konsole und Fernseher bleiben frei', await ev(() => ['.kons', '[data-scr="tv"]'].every(q => { const r = $(q).getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest(q); }))); await p.click('[data-rtrail]'); await p.waitForSelector('#rtB iframe', { timeout: 20000 }); await w(500); await p.screenshot({ path: path.join(OUT, 'rf-trailer.png') });
  const a = await ev(() => RT.k); check('Trailer aus der Merkliste', await ev(() => !!watch[RT.k] && $('#rtDlg').scrollWidth <= $('#rtDlg').clientWidth + 1));
  await p.click('[data-rtn="1"]'); await p.waitForFunction(v => RT.k !== v && $('#rtB iframe'), a, { timeout: 20000 }); check('Umschalten zeigt einen anderen', true);
  const k = await ev(() => RT.k); await p.click('[data-rtn="auf"]'); await p.waitForFunction(k => detailKey === k && $('#detail').open, k, { timeout: 15000 }); check('Titel öffnen, Trailer ist aus', await ev(() => !$('#rtDlg').open && !$('#rtB iframe')));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
