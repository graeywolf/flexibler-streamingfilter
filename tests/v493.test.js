const { start, check, finish, OUT } = require('./lib.js');   // 4.76: Plakate ohne Schrift (310), Original und Neuverfilmung (99)
(async () => {
  const { browser, page: p, errors } = await start({ omdb: false }), ev = (f, a) => p.evaluate(f, a), w = n => p.waitForTimeout(n), da = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  let anfr = 0, sperre = false; p.on('request', r => { if (/\/images\?/.test(r.url())) anfr++; });
  await p.route(/api\.themoviedb\.org.*\/images/, async r => sperre ? r.abort() : r.fallback()); await p.setViewportSize({ width: 412, height: 850 });
  // ---- Raum ----
  await ev(async () => {
    const L = 'movie:120 movie:603 tv:1396 movie:155 movie:680 movie:8587 movie:769 movie:13'.split(' '); let n = 0;
    for (const k of L) { const [t, id] = k.split(':'); seen[k] = { ...record(norm(await tmdb('/' + t + '/' + id, { language: LANG }), t)), rating: 5, seenAt: Date.now() - n++ * 1e6 }; if (n < 4) { erinAdd(seen[k]); watch[k] = seen[k]; } }
    saveSeen(); Object.assign(state.opts, { raumFilme: true, raumAlles: true, fx_roomgeh: false, roomZeit: 'tag' }); saveOpts();
    window.__q = {}; new MutationObserver(l => l.forEach(m => { const i = m.target; if (i.matches?.('.rmfh img') && i.src) (__q[i.parentNode.dataset.rfh] ||= new Set()).add(i.src); })).observe(document, { subtree: true, attributes: true, attributeFilter: ['src'] });
  });
  const raum = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); ROOM.nah = false; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); });
  await raum(); check('Hüllen warten ohne Bild, statt erst das alte zu zeigen', await ev(() => { const l = $$('.rmfh img'); return l.length === 8 && [...l].every(i => !i.src.endsWith(seen[i.parentNode.dataset.rfh].poster)); }));
  check('alle Bilder kommen', await da(() => !$('.room [data-pf]') && [...$$('.rmfh img')].every(i => i.complete && i.naturalWidth)));
  const st = await ev(() => ({
    frei: [...$$('.rmfh')].filter(b => { const [, ...l] = pfMem[b.dataset.rfh], s = b.querySelector('img').src; return l.length && s.endsWith(l[0]) && !s.endsWith(seen[b.dataset.rfh].poster); }).length,
    einmal: Object.values(__q).every(s => s.size === 1), rahm: $('.rahm i').style.backgroundImage, pola: [...$$('.rmpola .ghp i')].filter(i => Object.keys(erin).some(k => pfMem[k]?.slice(1).some(x => i.style.backgroundImage.includes(x)))).length }));
  check('Regal, Rahmen und Polaroids ohne Schrift', st.frei === 8 && st.rahm.includes('/w185/') && st.pola === 3, JSON.stringify(st)); check('jede Hülle bekommt genau ein Bild', st.einmal);
  check('höchstens eine Anfrage je Titel', anfr === 8, String(anfr)); const a0 = anfr;
  await ev(() => roomStay()); check('Neuzeichnen zeigt sofort alles', await ev(() => !$('.room [data-pf]') && [...$$('.rmfh img')].every(i => i.src))); await w(500);
  check('Fernseher nimmt es auch', await ev(() => merkBild(watch['movie:603']) === pfMem['movie:603'][1]) && anfr === a0);
  await p.click('.rmnahk'); await p.click('[data-rnahw="nah-regal"]');
  check('nah am Regal steht der Titel auf der Hülle', await da(() => getComputedStyle($('.rmfh small')).opacity === '1') && await ev(() => [...$$('.rmfh small')].every(s => { const a = s.getBoundingClientRect(), b = s.parentNode.getBoundingClientRect(); return a.width <= b.width + 1 && a.top > b.top + b.height * .3; })));
  await w(900); await p.locator('.rmrahmen').screenshot({ path: OUT + '/v493-regal.png' });
  await p.locator('.rmfh').first().click(); check('Hülle öffnet den Titel', await da(() => $('#detail').open && detailKey === 'movie:120'));
  // ---- ohne Netz, ohne Plakat ----
  const o = await ev(async () => { const r = {}; pfMem['movie:603'] = [pfMem['movie:603'][0] - 90, '/alt.jpg']; r.alt = pfDa('movie:603') === null; imagesCache.set('movie:999001', { pleer: [], logos: [], scenes: [] }); r.leer = (await pfHol('movie:999001')).length === 0 && pfAttr('movie:999001', '/x.jpg', 'w185').includes('/w185/x.jpg'); return r; });
  check('nach 60 Tagen wird neu gefragt', o.alt); check('kein Plakat ohne Schrift: das bisherige', o.leer);
  sperre = true; await ev(() => { pfMem = {}; imagesCache.clear(); }); await raum();
  check('ohne Verbindung kommen die normalen Plakate', await da(() => $$('.rmfh img').length === 8 && [...$$('.rmfh img')].every(i => i.src.endsWith(seen[i.parentNode.dataset.rfh].poster))) && await ev(() => !Object.keys(pfMem).length)); sperre = false;
  // ---- Sammelkarten ----
  await ev(async () => {
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    for (const k of ['movie:12477', 'movie:389']) { const [t, id] = k.split(':'); seen[k] = { ...record(norm(await tmdb('/' + t + '/' + id, { language: LANG }), t)), rating: 5, seenAt: Date.now() }; }
    for (let i = 0; i < 100 && !(cardIdx['movie:389'] && cardIdx['movie:12477'] && !cardBusy); i++) { await cardCheck(false); await new Promise(r => setTimeout(r, 200)); } cardKnown = cardList().map(c => c.id); cardIdx['movie:389'].main.forEach((m, i) => { if (i < 2) m[2] = null; });
    cardOpt = { sort: 'title', miss: false, own: true }; state.view = 'people'; state.pcards = true; renderNav(); loadView(true);
  });
  check('Karten ohne Foto zeigen das Plakat, jede ein anderes', await da(() => { const l = [...$$('[data-cid^="movie:389|"] .pfk')]; if (l[0]) l[0].scrollIntoView({ block: 'center' }); return l.length === 2 && l.every(i => !i.dataset.pf && i.style.backgroundImage) && l[0].style.backgroundImage !== l[1].style.backgroundImage && /Geschworenen/.test(l[0].textContent); }));
  await w(500); await p.screenshot({ path: OUT + '/v493-karten.png' });
  await ev(() => { cardOpt.wall = true; renderCards(); }); check('auch an der Kartenwand', await ev(() => $$('.cwall .pfk').length >= 2 && !$('.cwall [data-cid^="movie:389|"] .pfk[data-pf]')));
  await ev(() => openCard(cardShown.findIndex(c => c.k === 'movie:389' && !c.lead)));
  check('große Karte einer Nebenfigur: Bild ohne eigenen Titel', await da(() => { const c = cardShown[cardCur], b = cardWd['b' + c.k], q = cardPic(c); return b && q.p && !b.tx.includes(q.p) && $('#cFront .cscene i, #cFront .cscene')?.outerHTML.includes(q.p); }));
  // ---- Schalter ----
  await ev(() => { $('#cardDlg').close(); openSettings('#secCards'); }); check('Schalter ist da und an', await da(() => $('#optPfrei').checked && $('#optPfrei').getBoundingClientRect().height > 0)); await p.click('#optPfrei');
  check('Ausschalten bringt die alten Bilder zurück', await ev(() => state.opts.plakatFrei === false && !$('.pfk') && ghPol(erin['movie:120']).includes(seen['movie:120'].poster) && merkBild(watch['movie:603']) === watch['movie:603'].poster));
  // ---- Original und Neuverfilmung: Wikidata nachgestellt (Zeilen wie in echt), TMDB echt ----
  await ev(() => {
    document.querySelectorAll('dialog[open]').forEach(d => d.close()); const u = q => ({ value: 'http://www.wikidata.org/entity/' + q }), v = x => ({ value: String(x) });
    const z = (me, s, sn, ty, x, n, k, d, ser = '', xty = 'Q11424') => ({ me: u(me), s: u(s), sLabel: v(sn), ty: v(u(ty).value), x: u(x), xLabel: v(n), en: v(n), [k[0] === 'm' ? 'tm' : 'tt']: v(k.split(':')[1]), n: v(20), date: v(d + '-01-01T00:00:00Z'), ser: v(ser && u(ser).value), xty: v(u(xty).value) });
    const dune = [['Qa', 'Der Wüstenplanet', 'movie:841', 1984], ['Qb', 'Dune', 'tv:19566', 2000], ['Qc', 'Dune', 'movie:438631', 2021, 'Qr'], ['Qd', 'Dune: Part Two', 'movie:693134', 2024, 'Qr']];
    const W = { 'movie:438631': dune.map(x => z('Qc', 'Qbuch', 'Der Wüstenplanet', 'Q7725634', ...x)),
      'movie:161': [z('Q161', 'Q299', 'Frankie', 'Q11424', 'Q299', 'Frankie', 'movie:299', 1960), z('Q161', 'Q299', 'Frankie', 'Q11424', 'Q161', "Ocean's Eleven", 'movie:161', 2001, 'Qo'), z('Q161', 'Q161', "Ocean's Eleven", 'Q11424', 'Q161', "Ocean's Eleven", 'movie:161', 2001, 'Qo')],
      // Ableger und dieselbe Comicfigur: nichts davon darf erscheinen
      'tv:60059': [z('Qs', 'Qbb', 'Breaking Bad', 'Q5398426', 'Qbb', 'Breaking Bad', 'tv:1396', 2008), z('Qs', 'Qbb', 'Breaking Bad', 'Q5398426', 'Qs', 'Better Call Saul', 'tv:60059', 2015)],
      'movie:268': [z('Qb1', 'Qfig', 'Batman', 'Q1114461', 'Qb1', 'Batman', 'movie:268', 1989), z('Qb1', 'Qfig', 'Batman', 'Q1114461', 'Qb2', 'The Batman', 'movie:414906', 2022)] };
    window.wdFragen = 0; wdSparql = q => { const m = /\?me wdt:(P4947|P4983) "([0-9]+)"/.exec(q); if (m) { wdFragen++; return Promise.resolve(W[(m[1] === 'P4983' ? 'tv:' : 'movie:') + m[2]] || []); } return Promise.resolve(q.includes('pq:P9259') ? [{ k: { value: 'n' } }] : []); };
    seen['movie:841'] = { type: 'movie', id: 841, title: 'Der Wüstenplanet' }; franchiseOf = async () => [];
  });
  const nv = k => ev(async k => (await nvHol(k)).l.map(x => `${x.t}:${x.id}${x.a}`).join(' '), k);
  check('Dune: beide älteren Fassungen, der zweite Teil nicht', await nv('movie:438631') === 'movie:841v tv:19566v');
  check("Ocean's Eleven: Original trotz anderem Titel", await nv('movie:161') === 'movie:299o');
  check('Ableger zählt nicht', await nv('tv:60059') === ''); check('Dieselbe Comicfigur zählt nicht', await nv('movie:268') === ''); check('Ohne Beleg bleibt es leer', await nv('movie:550') === '');
  await ev(() => openDetail('movie', 161)); check('Hinweis steht auf dem Knopf', await da(() => $('#dEntd [data-act="fran"] .nvh')?.textContent === 'Original von 1960'));
  await ev(() => $('#detail').close()); await w(400); await p.setViewportSize({ width: 360, height: 780 }); await ev(() => openDetail('movie', 550)); await w(2500); check('Fight Club: kein Hinweis', await ev(() => !$('.nvh')));
  await ev(() => $('#detail').close()); await w(400); await ev(() => openDetail('movie', 438631)); await da(() => $('.nvh')); await ev(() => $('#dEntd [data-act="fran"]').click()); await da(() => $('.nvs button'));
  check('Bild: drei Fassungen nach Jahr, die bessere höher', await ev(() => { const l = [...$$('.nvs button')], t = l.map(b => parseFloat(b.style.top)); return l.map(b => b.dataset.nv).join() === 'movie:841,tv:19566,movie:438631' && t[0] > t[1] && t[1] > t[2] && l[2].classList.contains('ich'); }));
  check('gesehen steht im Bild und in der Liste', await ev(() => $$('.nvs u').length === 1 && !!$('.nvl [data-nv="movie:841"] .gs')));
  check('Bild passt bei 360 px, Liste liegt nicht darunter', await ev(() => { const f = $('#franDlg'), u = Math.max(...[...$$('.nvs button')].map(b => b.getBoundingClientRect().bottom)); return f.scrollWidth <= f.clientWidth && u <= $('.nvl').getBoundingClientRect().top + 1; })); await w(600); await p.screenshot({ path: OUT + '/v493-fassungen.png' });
  await p.click('.nvs [data-nv="tv:19566"]'); check('Antippen öffnet die Fassung', await da(() => detailKey === 'tv:19566' && $('#detail').open));
  await ev(() => { seen['tv:19566'] = { type: 'tv', id: 19566, title: 'Dune' }; $('#detail').close(); }); check('Nach dem Zurückkommen stimmt der Haken', await da(() => $$('.nvs u').length === 2));
  check('Gemerkte Antworten fragen nicht noch einmal', await ev(async () => { const n = wdFragen; nvMem.clear(); await nvHol('movie:161'); await nvHol('movie:438631'); return wdFragen === n; }));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
