// 4.57: Läuft bald aus, Suche in Worten, Nicht mein Ding
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(650); };
  const shot = n => p.screenshot({ path: OUT + '/v457-' + n + '.png' });
  await warte(() => state.groups.length && document.querySelectorAll('#grid > .card').length > 3); await zu();

  // 🪄 Suche in Worten
  const S = q => ev(q => { const t = satzLies(q); return t && { g: t.g, o: t.o, typ: t.typ, p: t.p, sp: t.sp?.[0], mf: t.mf.map(x => x[1] + x[2]), rest: t.rest }; }, q);
  let x = await S('Krimi nach 2015 unter 2 Stunden, keine Komödie');
  check('Satz: Krimi nach 2015 unter 2 Stunden, keine Komödie', x.g.crime === 1 && x.g.comedy === 2 && x.o.yearVal === 2016 && x.o.yearMode === 'gte' && x.o.rtVal === 120 && x.o.rtMode === 'lte', JSON.stringify(x));
  x = await S('lustige Filme aus den 90ern'); check('Satz: 90er sind ein Zeitraum', x?.o.yearVal === 1990 && x.o.yearBis === 1999 && x.typ === 'movie' && x.g.comedy === 1, JSON.stringify(x));
  x = await S('koreanische Serien mit Vampiren'); check('Satz: Sprache und Merkmal', x?.sp === 'ko' && x.typ === 'tv' && /Vampir/.test(x.mf[0]), JSON.stringify(x));
  x = await S('gute Filme ab 12 bis 90 Minuten'); check('Satz: FSK und Laufzeit getrennt', x?.o.fsk === 12 && x.o.rtVal === 90 && x.o.minVote === 7, JSON.stringify(x));
  x = await Promise.all(['Der Pate', 'Blade Runner 2049', 'Das Leben der Anderen', 'American Horror Story', 'Ein Fisch namens Wanda', 'Gute Zeiten schlechte Zeiten', '2001 Odyssee im Weltraum'].map(S)); check('Filmtitel bleiben Filmtitel', x.every(y => !y), JSON.stringify(x));
  await p.click('#btnSearch'); check('Beispielsatz beim leeren Suchfeld', await warte(() => $('#mfRow [data-szb]')));
  await p.fill('#search', 'Krimis aus den 90ern ohne Komödie'); check('Vorschlag erscheint', await warte(() => $('#mfRow [data-satz]'))); await w(700); await shot('satz');
  const vorher = await ev(() => JSON.stringify([state.gsel, state.opts.yearVal]));
  await p.click('#mfRow [data-satz]'); check('Filter sitzen', await warte(() => state.gsel.crime === 1 && state.gsel.comedy === 2 && state.opts.yearBis === 1999 && !state.query && !state.loading && document.querySelectorAll('#grid > .card').length > 3));
  const j = await ev(() => [...document.querySelectorAll('#grid > .card')].slice(0, 12).map(c => { const i = itemCache.get(c.dataset.type + ':' + c.dataset.id); return [+i.date.slice(0, 4), i.genres.includes(80), i.genres.includes(35)]; }));
  check('Treffer: Krimis aus den 90ern, keine Komödie', j.length > 3 && j.every(a => a[0] >= 1990 && a[0] <= 1999 && a[1] && !a[2]), JSON.stringify(j)); await shot('satz2');
  await ev(() => $('#toast')._undo?.()); check('↶ stellt die alten Filter her', await warte(v => JSON.stringify([state.gsel, state.opts.yearVal]) === v, vorher)); await w(500);
  const sp = await ev(async () => { await satzGo(satzLies('koreanische Serien ohne Komödie')); return state.mf.map(x => x.key); }); await warte(() => !state.loading && document.querySelectorAll('#grid > .card').length > 3);
  check('Koreanisch: nur koreanische Titel', sp[0] === 'Lko' && await ev(() => [...document.querySelectorAll('#grid > .card')].every(c => itemCache.get(c.dataset.type + ':' + c.dataset.id).lang === 'ko')));
  await ev(() => $('#toast')._undo?.()); await w(800);

  // 🙈 Nicht mein Ding
  await ev(() => openSettings('#secNmd')); await warte(() => $('#nmdBox [data-nmd="horror"]')?.offsetParent); await p.click('#nmdBox [data-nmd="horror"]'); await p.click('#nmdBox [data-nmd="x_sup"]'); await shot('nmd');
  check('Zwei Arten gewählt', (await ev(() => state.opts.nmd.join())) === 'horror,x_sup' && (await ev(() => $('#nmdHead').textContent)) === '· 2'); await zu();
  const n = await ev(async () => { const f = r => r.results, g = async (a, b) => f(await tmdb(a, { language: 'de-DE', ...b })); const d = await g('/discover/movie', { with_genres: '53', sort_by: 'popularity.desc' }), t = await g('/trending/all/week', {}), e = await g('/movie/694/recommendations', {}), h = await g('/discover/movie', { with_genres: '27' }), q = f(await tmdb('/search/movie', { query: 'Halloween' })), c = await g('/discover/movie', { with_cast: '8944' }); const H = l => l.filter(x => x.genre_ids?.includes(27)).length; return { d: [d.length, H(d)], t: [t.length, H(t)], e: [e.length, H(e)], h: H(h), q: H(q), c: H(c) }; });
  check('Horror fehlt in Entdecken, Trends, Empfehlungen', n.d[0] > 10 && !n.d[1] && n.t[0] > 5 && !n.t[1] && !n.e[1], JSON.stringify(n)); check('… aber nicht bei gezielter Wahl, Suche und Personen', n.h > 10 && n.q > 3 && n.c > 0);
  const sup = await ev(async () => { const a = p => tmdb('/discover/movie', { sort_by: 'vote_count.desc', ...p }).then(r => r.results.map(x => x.id)); return [(await a({})).some(i => [24428, 299536, 293660].includes(i)), (await a({ _frei: 1 })).some(i => [24428, 299536, 293660].includes(i))]; }); check('Superhelden weg, ohne die Auswahl da', !sup[0] && sup[1], JSON.stringify(sup));
  await ev(() => { state.type = 'all'; loadView(true); }); check('Hinweis in der Statuszeile', await warte(() => /🙈 ohne Horror, Superhelden/.test($('#status').textContent)), await ev(() => $('#status').textContent)); await ev(() => { state.opts.nmd = []; saveOpts(); });

  // ⏳ Läuft bald aus (Antworten nachgestellt)
  const tag = n => Math.floor(Date.now() / 1000) + n * 86400, o = (id, type, n, addon) => ({ service: { id }, type, ...(addon ? { addon: { name: addon } } : {}), expiresSoon: n != null && n < 31, ...(n != null ? { expiresOn: tag(n) } : {}) }), A = { 'movie/603': [o('netflix', 'subscription', 3), o('prime', 'rent', 2)], 'movie/27205': [o('netflix', 'subscription', 9), o('disney', 'subscription', null)], 'movie/155': [o('netflix', 'subscription', 200)] };
  let anz = 0; await p.route('https://api.movieofthenight.com/**', r => { const u = new URL(r.request().url()), k = u.pathname.replace('/v4/shows/', ''), key = r.request().headers()['x-api-key'], h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*', 'x-quota-granted': '1000', 'x-quota-used': String(++anz), 'x-quota-reset': new Date(Date.now() + 864e6).toISOString() }; if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 200, headers: h }); if (key === 'falsch') return r.fulfill({ status: 401, headers: h, json: {} }); r.fulfill({ headers: h, json: k.endsWith('genres') ? [] : { streamingOptions: { de: A[k] || [] } } }); });
  await ev(async () => { const g = n => state.groups.find(x => n.test(x.name)).ids; state.selected = [...g(/^netflix/i), ...g(/^disney/i)]; titleProviders = async (t, id) => { const x = { ids: id === 238 ? [] : [...state.selected], link: '' }; providerCache.set(t + ':' + id, x); return x; }; for (const [id, t] of [[603, 'Matrix'], [27205, 'Inception'], [155, 'The Dark Knight'], [238, 'Der Pate']]) { watch['movie:' + id] = { type: 'movie', id, title: t, year: '2000', added: Date.now() }; providerCache.set('movie:' + id, { ids: id === 238 ? [] : [...state.selected], link: '' }); } for (const id of [603, 27205, 155, 238]) { const k = 'movie:' + id; wl.m[k] = { t: Date.now(), d: await titleDetails('movie', id), p: await titleProviders('movie', id) }; } saveWatch(); });
  await ev(() => openSettings('#secAus')); await warte(() => $('#saInput').offsetParent); await w(400); await shot('schluessel'); await p.fill('#saInput', 'falsch'); await p.click('#saSave'); check('Falscher Schlüssel wird abgelehnt', await warte(() => /funktioniert nicht/.test($('#saMsg').textContent)) && !(await ev(() => localStorage.getItem('su_sakey'))));
  await p.fill('#saInput', 'probe-1234'); await p.click('#saSave'); check('Schlüssel gespeichert, verdeckt gezeigt', await warte(() => !$('#saSaved').hidden && /1234$/.test($('#saMask').textContent)));
  check('Nur Titel auf eigenen Diensten geprüft', await warte(() => !AUS.busy && Object.keys(AUS.m).length === 3), await ev(() => Object.keys(AUS.m).join())); check('Stand in ⚙', /\d+ von 1000 Abfragen.*3 Titel geprüft/s.test(await ev(() => $('#saStand').textContent)), await ev(() => $('#saStand').textContent)); await zu();
  check('Texte', await ev(() => /^⏳ Noch [23] Tage bei Netflix \(bis .+\)$/.test(ausText('movie:603')) && /danach noch bei Disney Plus$/.test(ausText('movie:27205')) && !ausText('movie:155') && !ausText('movie:238')), await ev(() => [ausText('movie:603'), ausText('movie:27205'), ausText('movie:155')].join(' | ')));
  check('Meldung in 🔔, nur einmal je Termin', await ev(async () => { const z = () => news.filter(x => /^⏳/.test(x.text)).length, a = z(); await ausHol('movie:603'); return a === 2 && z() === 2; }));
  await ev(() => { state.view = 'watch'; state.type = 'all'; state.opts.watchFilter = 'all'; state.opts.wallIn_watch = false; renderNav(); loadView(true); }); check('Filter in der Merkliste', await warte(() => $('[data-lf="aus"]'))); await p.click('[data-lf="aus"]');
  check('Filter: was zuerst geht, steht oben', await warte(() => [...document.querySelectorAll('#grid > .card')].map(c => c.dataset.id).join() === '603,27205'), await ev(() => [...document.querySelectorAll('#grid > .card')].map(c => c.dataset.id).join())); await w(600); await shot('merkliste');
  const vor = anz; await ev(() => ausLauf()); check('Zweiter Durchlauf fragt nichts erneut', anz === vor, anz + ' ' + vor);
  await ev(() => { AUS.q = { n: 975, max: 1000, bis: Date.now() + 864e5 }; window._m = AUS.m; AUS.m = {}; return ausLauf(); }); check('Kurz vor dem Monatslimit ist Schluss', anz === vor); await ev(() => { AUS.q = null; AUS.m = window._m; });
  await ev(() => openDetail('movie', 603)); check('Hinweis im Titel-Fenster', await warte(() => detailKey === 'movie:603' && $('#dAus') && !$('#dAus').hidden && /Netflix/.test($('#dAus').textContent)), await ev(() => $('#dAus')?.textContent)); await ev(() => $('#dAus').scrollIntoView({ block: 'center' })); await w(500); await shot('titel'); await zu();
  check('Kein Schlüssel in der normalen Sicherung', !(await ev(() => backupText())).includes('probe-1234'));
  check('Kein Querscrollen', await ev(() => document.documentElement.scrollWidth <= innerWidth));
  finish(errors); await browser.close();
})();
