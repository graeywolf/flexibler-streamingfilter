// Seh-Kalender, „Geschaut?“, Sieger mit Dienst-Logo, „Bald weg“ zuerst, Zettel-Suche (nur Beispieldaten)
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v477-${n}.png`) }), wart = (f, a) => p.waitForFunction(f, a, { timeout: 15000 }).then(() => true, () => false);
  await p.setViewportSize({ width: 360, height: 740 }); await wart(() => state.groups.length > 20);
  await ev(async () => {
    const T = (d, h = 21) => new Date(2026, 4, d, h).getTime();
    for (const [k, d] of [['movie:603', 3], ['movie:27205', 3], ['movie:155', 9], ['tv:66732', 0], ['tv:70523', 0]]) {
      const [t, id] = k.split(':'), x = await titleDetails(t, Number(id));
      if (d) { seen[k] = { ...record(norm(x, t)), seenAt: T(d), rating: 4 }; diary.push({ t: T(d), k }); }
      else progress[k] = { ...record(Object.assign(norm(x, 'tv'), { type: 'tv' })), eps: { 1: [1, 2] }, started: T(1), updated: T(12) };
    }
    seen['movie:680'] = { type: 'movie', id: 680, title: 'Ohne Datum', year: '1994', rating: 0, seenAt: 0, late: 1 };
    diary.push({ t: T(12), k: 'tv:66732', s: 1, e: 1 }, { t: T(12, 22), k: 'tv:66732', s: 1, e: 2 }); store.set('su_diary', diary); saveSeen(); saveProgress();
  });
  await ev(async () => { await openCalendar(); calMonth = new Date(2026, 4, 1); renderCalendar([]); });
  check('Kalender: drei Tage mit Poster, zwei Titel an einem Tag gezählt', await ev(() => $$('#calGrid .day.seh').length === 3 && $('#calGrid [data-ds="2026-05-03"] u').textContent === '2' && !$('#calGrid [data-ds="2026-05-12"] u')));
  check('Serienfolgen eines Tages sind ein Eintrag', await ev(() => [...$$('.calg .ce')].filter(c => c.dataset.k === 'tv:66732').length === 1 && /2 Folgen, S1E1 bis S1E2/.test($('.calg').textContent)));
  check('Nachgetragenes ohne Datum fehlt', await ev(() => !/Ohne Datum/.test($('#calDlg').textContent)));
  await p.click('#calGrid [data-ds="2026-05-03"]'); check('Tag antippen hebt beide Titel hervor', await ev(() => $$('.calg .ce.sel').length === 2));
  await w(600); await ev(() => { $('#calDlg').scrollTop = 0; }); await w(300); await shot('kalender');
  check('kein Seitenscrollen im Kalender', await ev(() => $('#calDlg').scrollWidth <= innerWidth + 1));
  await p.click('#calSeh'); check('Schalter aus: nur noch Termine, bleibt gemerkt', await ev(() => !$('#calGrid .seh') && !$('.calg') && store.get('su_opts').calSeh === false)); await p.click('#calSeh');
  await ev(() => { $('#calDlg').close(); });

  // Geschaut?
  await ev(() => openDetail('movie', 157336)); await wart(() => $('#dProvLinks a')); await ev(() => $('#dProvLinks').addEventListener('click', e => e.preventDefault()));
  await p.locator('#dProvLinks a').first().click();
  check('Anbieter geöffnet: gemerkt mit Laufzeit', await wart(() => { const x = store.get('su_los', null); return x?.k === 'movie:157336' && x.min > 100; }));
  const vor = (min, x = {}) => ev(([m, x]) => { hideToast(); const l = store.get('su_los', null) || {}; store.set('su_los', { ...l, ...x, t: Date.now() - m * 6e4 }); losFrag(); }, [min, x]);
  await vor(20); await w(400); check('nach 20 Minuten: keine Frage, bleibt gemerkt', await ev(() => !/geschaut\?/.test($('#toast').innerText) && !!store.get('su_los', null)));
  await vor(150); check('nach 150 Minuten: fragt einmal', await wart(() => /„Interstellar“ geschaut\?/.test($('#toast').innerText)) && await ev(() => !store.get('su_los', null))); await w(300); await shot('frage');
  await p.click('#toast .tbtn'); check('Ja: gesehen und im Tagebuch, mit Startzeit', await wart(() => seen['movie:157336'] && diary.filter(x => x.k === 'movie:157336').length === 1 && Date.now() - seen['movie:157336'].seenAt > 100 * 6e4));
  await wart(() => /ist gesehen/.test($('#toast').innerText)); await p.click('#toast'); check('↶ nimmt alles zurück', await wart(() => !seen['movie:157336'] && !diary.some(x => x.k === 'movie:157336')));
  await ev(() => losMerk('tv:66732')); check('Serie: merkt die nächste Folge', await wart(() => { const x = store.get('su_los', null); return x?.s === 1 && x.e === 3; }));
  await vor(60); await wart(() => /S1E3 geschaut\?/.test($('#toast').innerText)); await p.click('#toast .tbtn');
  check('Abhaken setzt genau diese Folge', await wart(() => progress['tv:66732'].eps[1].join() === '1,2,3'));
  check('Folge steht am Tag des Starts im Tagebuch', await ev(() => { const y = diary.findLast(y => y.k === 'tv:66732' && y.e === 3); return Date.now() - y.t > 50 * 6e4; }));
  await wart(() => /abgehakt/.test($('#toast').innerText)); await p.click('#toast'); check('↶ nimmt die Folge zurück', await wart(() => progress['tv:66732'].eps[1].join() === '1,2'));
  await vor(800, { k: 'movie:13', n: 'X', min: 100 }); await w(400); check('nach 13 Stunden: vergessen statt gefragt', await ev(() => !store.get('su_los', null) && !/geschaut\?/.test($('#toast').innerText)));
  await ev(() => { state.opts.losAsk = false; return losMerk('movie:13'); }); check('Schalter aus: merkt nichts', await ev(() => !store.get('su_los', null)));
  await ev(() => { state.opts.losAsk = true; document.querySelectorAll('dialog[open]').forEach(d => d.close()); });

  // Bald weg zuerst, Sieger
  await ev(() => { window.__weg = { 'movie:9': 5, 'movie:14': 12, 'movie:15': 25 }; ausInfo = k => __weg[k] ? { l: [{ g: { name: 'Netflix' }, tag: aboTagPlus(today(), __weg[k]), n: __weg[k] }], rest: [] } : null; });
  check('Bald weg ist immer dabei, ohne Doppelte', await ev(() => { const L = Array.from({ length: 40 }, (_, i) => ({ type: 'movie', id: i + 1 })); for (let n = 0; n < 40; n++) { const a = ausVor(shuffle([...L])).slice(0, 8), h = i => a.some(x => x.id === i); if (!h(9) || !h(14) || new Set(a.map(x => x.id)).size !== 8) return false; } return true; }));
  await ev(async () => { const inf = await titleProviders('movie', 603), it = norm(await titleDetails('movie', 603), 'movie'); if (!mineOf(inf).length) state.selected = [...state.selected, inf.ids[0]]; __weg['movie:603'] = 5; duel = { path: [] }; $('#duelDlg').showModal(); duelWinner({ w: it, info: inf }); });
  check('Sieger zeigt Dienst-Logo mit Link und „Noch 5 Tage“', await wart(() => $('.duelwin .sieg a.mine')?.href.startsWith('http') && /Noch 5 Tage/.test($('.duelwin').innerText))); await w(1200); await shot('sieger');
  check('höchstens drei Logos, nur eigene', await ev(() => $$('.sieg a').length <= 3 && !$('.sieg a.other')));
  await ev(() => { delete seen['movie:603']; const a = $('.sieg a'); a.addEventListener('click', e => e.preventDefault()); a.click(); }); check('Vom Sieger aus wird auch „Geschaut?“ gemerkt', await wart(() => store.get('su_los', null)?.k === 'movie:603'));

  // Zettel
  await ev(async () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); for (const id of [13, 129]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() }; watch['movie:13'].memo = 'Tipp von Oma'; saveWatch(); state.view = 'watch'; renderNav(); loadView(true); });
  const nur = () => ev(() => [...document.querySelectorAll('#grid > .card')].filter(c => !c.hidden).map(c => c.dataset.id + (/Tipp von Oma/.test(c.innerText) ? '!' : '')).join());
  await wart(() => $$('#grid > .card').length >= 2); await ev(() => { state.lsq = 'oma'; applyLs(); }); check('Zettel-Suche findet den Titel', (await nur()) === '13!', await nur());
  await ev(() => { state.lsq = ''; const m = watch['movie:13']; seen['movie:13'] = { ...m, wasWatch: m, seenAt: Date.now(), rating: 0 }; delete watch['movie:13']; saveSeen(); saveWatch(); state.view = 'seen'; renderNav(); loadView(true); });
  await wart(() => $$('#grid > .card').length >= 3); await ev(() => { state.lsq = 'oma'; applyLs(); }); check('in Gesehen steht der Zettel als Grund dabei', (await nur()) === '13!', await nur()); await shot('zettel');
  await ev(() => { state.lsq = ''; applyLs(); }); check('ohne Suche verschwindet er wieder', await ev(() => !$('.lsz')));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
