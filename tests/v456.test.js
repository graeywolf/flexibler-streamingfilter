// v4.56: Buch-Fenster, Suchmaschine, Weiter entdecken, Titel woanders, Merkmale mit Stern, Alchemie mit Merkmalen
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, ctx, page: p, errors } = await start({ seen: [['movie', 438631], ['tv', 1429], ['movie', 120]] });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const warte = (f, a, t = 40000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const lang = async s => { const l = p.locator(s).first(); await l.scrollIntoViewIfNeeded(); await w(400); const r = await l.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await w(750); await p.mouse.up(); await w(300); };
  const zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(700); };
  for (const h of ['https://openlibrary.org/**', 'https://covers.openlibrary.org/**', 'https://graphql.anilist.co/**']) await ctx.route(h, r => r.abort());

  // Titel-Fenster
  await ev(() => openDetail('movie', 120)); await warte(() => detailKey === 'movie:120' && $('#dEntd'));
  check('🧭 Entdecken ist offen', await ev(() => !$('#dP-e').hidden));
  await ev(() => $('#dTabs [data-dtab="m"]').click()); await w(400);
  check('Reiter bleibt gemerkt', await ev(() => state.opts.dtab.movie === 'm'));
  await ev(() => { delete state.opts.dtab; saveOpts(); });
  await ev(() => { $('#dMx').open = true; }); await warte(() => Array.isArray(MX.get(detailKey)?.ti)); await w(300);
  const ti = await ev(() => ({ n: document.querySelectorAll('#dMx .ttl span').length, t: $('#dMx .ttl').textContent, b: $('[data-mxti]')?.textContent }));
  check('Titel woanders: nur Deutsch und Englisch', ti.n === 2 && /Herr der Ringe/.test(ti.t) && /Lord of the Rings/.test(ti.t) && /weitere/.test(ti.b || ''), JSON.stringify(ti));
  await ev(() => $('[data-mxti]').click()); await w(300);
  check('Rest kommt beim Antippen', await ev(() => document.querySelectorAll('#dMx .ttl span').length > 5));

  // Dienste eng
  await ev(() => { $('#dProvLinks').innerHTML = provLinksHTML(detailCache.get(detailKey), { ids: state.groups.map(g => g.ids[0]).slice(0, 10), link: 'https://example.org' }, null); $('#dProvLinks').scrollIntoView({ block: 'center' }); }); await w(900);
  const pl = await ev(() => { const l = [...document.querySelectorAll('#dProvLinks .ptile')].map(x => x.getBoundingClientRect()); return { n: l.length, reihen: new Set(l.map(r => Math.round(r.top))).size, lk: document.querySelectorAll('#dProvLinks .lk').length, h: Math.round($('#dProvLinks').offsetHeight) }; });
  check('10 Dienste passen in 2 Reihen, ohne Link-Wörter', pl.n === 10 && pl.reihen === 2 && !pl.lk && pl.h < 160, JSON.stringify(pl));
  check('kurze Namen', await ev(() => ['Sony Pictures Core Amazon Channel', 'ProSieben Fun Amazon Channel', 'Joyn Plus', 'Amazon Prime Video', 'HBO Max'].map(provKurz).join() === 'Sony,ProSieben,Joyn Plus,Prime,HBO Max'));
  await p.screenshot({ path: OUT + '/v456-dienste.png' });
  // Merkmal merken
  await ev(() => { dTabAuf($('#dFeat')); $('#dFeat').open = true; }); await warte(() => document.querySelectorAll('#ftBody [data-ftc^="t"]').length > 4 && !/lädt …/.test($('#ftBody').textContent)); await w(500);
  const key = await ev(() => document.querySelector('#ftBody [data-ftc^="t"]').dataset.mk);
  await lang(`#ftBody [data-mk="${key}"]`);
  check('lange drücken merkt mit ★, ohne zu suchen', await ev(k => mst.length === 1 && mst[0].key === k && document.querySelector(`#ftBody [data-mk="${k}"]`).hasAttribute('data-st') && !FT.sel.length, key), await ev(() => mst[0]?.n));
  check('steht in der Sicherung', await ev(() => backupText().includes('su_mst')));
  await zu();
  await ev(() => GO_FN.mst()); await warte(() => document.querySelector('#mfRow .mstk'));
  check('★ Deine Merkmale stehen in der Suche', await ev(k => !!document.querySelector(`#mfRow [data-mf="${k}"][data-st]`), key));
  await p.screenshot({ path: OUT + '/v456-merkmale.png' });
  await p.click(`#mfRow [data-mf="${key}"]`);
  check('Antippen sucht damit', await warte(() => state.mf.length === 1 && !state.loading && document.querySelectorAll('#grid .card').length > 0));
  await lang(`#mfRow [data-mf="${key}"]`);
  check('nochmal lange drücken: vergessen, mit ↶', await ev(() => !mst.length && state.mf.length === 1));
  await p.click('#toast'); await w(300);
  check('↶ holt es zurück', await ev(() => mst.length === 1));

  // Alchemie
  await ev(() => { state.mf = []; state.searchOpen = false; state.opts.alchAnim = false; state.opts.alchAll = true; saveOpts(); renderNav(); });
  await ev(() => { AL.a = { type: 'movie', id: 120, title: 'Der Herr der Ringe' }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); });
  await warte(() => document.querySelector('#alOut .alres'));
  await p.click('[data-al="wahl"]');
  check('Auswahl zeigt Merkmale beider Titel', await warte(() => document.querySelectorAll('.alcol').length === 2 && document.querySelectorAll('.alcol [data-mk]').length > 8));
  check('Zahlen vergleichen beide Seiten', await warte(() => /passt/.test($('#alSt').textContent), null, 90000), await ev(() => [...document.querySelectorAll('.alcol [data-mk]')].filter(b => b.querySelector('small').textContent).map(b => b.dataset.mn + ' ' + b.querySelector('small').textContent).join(', ')));
  check('Stern erscheint auch hier', await ev(k => document.querySelector(`.alcol [data-mk="${k}"]`)?.hasAttribute('data-st'), key));
  await p.screenshot({ path: OUT + '/v456-alchemie.png' });
  const best = await ev(() => [...document.querySelectorAll('.alcol:first-child [data-mk]')].filter(b => +b.querySelector('small').textContent > 0).sort((a, b) => +b.querySelector('small').textContent - +a.querySelector('small').textContent)[0]?.dataset.mk);
  await p.click(`.alcol:first-child [data-mk="${best}"]`);
  check('nach der Wahl: Zahl = Titel', await warte(() => /so viele Titel/.test($('#alSt').textContent), null, 90000));
  const zwei = await ev(() => { const b = [...document.querySelectorAll('.alcol:last-child [data-al=chip]')].filter(b => +b.querySelector('small').textContent > 0).sort((a, b) => +a.querySelector('small').textContent - +b.querySelector('small').textContent)[0]; return { k: b.dataset.mk || b.dataset.k, n: +b.querySelector('small').textContent, t: b.dataset.mn }; });
  await p.click(`.alcol:last-child [data-mk="${zwei.k}"], .alcol:last-child [data-k="${zwei.k}"]`);
  await warte(() => /Titel/.test($('#alFuss [data-al=zeig]')?.textContent || '') && AL.ges != null);
  check('die Zahl stimmt mit dem Ergebnis überein', await ev(n => AL.ges === n, zwei.n), JSON.stringify(zwei));
  await p.screenshot({ path: OUT + '/v456-auswahl.png' });
  await p.click('#alFuss [data-al=zeig]'); await warte(() => $('#alErg'));
  check('Titel werden gezeigt', await ev(n => { const c = document.querySelectorAll('#alOut .card').length; return n > 20 ? c >= 18 : c === n; }, zwei.n));
  const grau = await ev(() => { const b = document.querySelector('.alcol button.null'); if (!b) return null; b.click(); return AL.sel.length; });
  check('graue Merkmale lassen sich nicht wählen', grau === null || grau === 2, String(grau));
  await ev(() => { $('#alKw').click(); });
  check('🏷 Merkmale mischen: Begründung nennt beide', await warte(() => /Merkmale beider/.test($('#alOut').textContent) && document.querySelectorAll('#alOut .alwhy').length > 2, null, 90000), await ev(() => document.querySelector('#alOut .alwhy')?.textContent));
  check('nichts ragt heraus', await ev(() => { const d = $('#alchDlg'); return d.scrollWidth <= d.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }));
  await zu();

  // In welcher Folge: auch bei Regie
  await ev(() => openPerson(58189)); await warte(() => document.querySelector('#personGrid button[data-epn="tv:18347"]'));
  await w(1500); await p.locator('#personGrid button[data-epn="tv:18347"]').scrollIntoViewIfNeeded(); await p.screenshot({ path: OUT + '/v456-regie.png' });
  await p.click('#personGrid button[data-epn="tv:18347"]');
  check('Regie bei Community: Folgen erscheinen', await warte(() => $('#pepDlg').open && document.querySelectorAll('#pepB .pepl > div').length === 3), await ev(() => $('#pepB').textContent.slice(0, 120)));
  await p.screenshot({ path: OUT + '/v456-regie2.png' }); await zu();

  // Buch-Fenster und Suchmaschine
  await ev(() => { state.opts.suche = 'ddg'; state.opts.wallIn_seen = true; state.opts.wallBuch = true; state.view = 'seen'; renderNav(); loadView(true); });
  await warte(() => document.querySelector('.bk[data-k="movie:438631"]'), null, 70000);
  await p.click('.bk[data-k="movie:438631"]');
  check('Buch antippen öffnet sein Fenster', await warte(() => $('#buchDlg').open && /Wüstenplanet/.test($('#buchBox').textContent)));
  const lk = await ev(() => [...document.querySelectorAll('#buchBox a.blk')].map(a => a.href));
  check('Links: gewählte Suchmaschine, Kaufen, Wikipedia', lk.length === 2 && lk[0].startsWith('https://duckduckgo.com/?q=') && /Herbert/.test(lk[0]) && /kaufen/.test(lk[1]) && await ev(() => /GoToLinkedPage/.test($('#buchBox .vkopf').innerHTML)));
  await warte(() => !/Lade die Reihe/.test($('#buchBox').textContent)); await p.screenshot({ path: OUT + '/v456-buch.png' });
  await p.click('#buchBox .on[data-vgo]');
  check('von dort zum Film', await warte(() => $('#detail').open && detailKey === 'movie:438631'));
  await zu(); await ev(() => openSettings('#secTitle')); await w(900);
  check('Einstellungen zeigen die Suchmaschine', await ev(() => $('#optSuche').value === 'ddg'));
  await browser.close(); finish(errors);
})();
