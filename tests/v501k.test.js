// 4.77: Karten behalten ihre Stufe, Holo mit Glück, Sammlung neu aufreißen, alle Packungen auf einmal, Rückseite antippbar
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const T = [['tv', 1396], ['tv', 60059], ['tv', 1399], ['movie', 603], ['movie', 155], ['movie', 27205], ['movie', 157336], ['movie', 272], ['movie', 49026], ['movie', 11324], ['movie', 44214], ['movie', 1124], ['movie', 106646], ['movie', 68718], ['movie', 16869], ['movie', 24428]];
  const { browser, page: p, errors } = await start({ seen: T });
  const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms), shot = n => p.screenshot({ path: `${OUT}/v501k-${n}.png` });
  const stufen = () => ev(() => JSON.stringify(Object.entries(cardSt).map(([k, v]) => [k, v[0], v[1]]).sort()));
  await ev(() => cardCheck());
  await p.waitForFunction(() => !cardBusy && cardKnown?.length > 20, null, { timeout: 60000 });
  let r = await ev(() => { const l = cardList(); return { n: l.length, fest: l.filter(c => cardStOf(c)).length, zu: l.filter(c => c.zu).length, rk: l.map(c => c.rk).join('') }; });
  check('jede Karte hat eine feste Stufe', r.fest === r.n && !r.zu, JSON.stringify(r));
  check('Stufe ändert sich nicht, wenn man mehr sieht', await ev(() => {
    const bild = () => cardList().map(c => c.id + c.rk + c.holo).join(), v = bild(), pid = cardList()[0].pid;
    cardVar[pid] = { ...(cardVar[pid] || {}), vv: 3, ts: Date.now(), tot: 4, v: [] };
    return bild() === v;
  }));
  check('Holo etwa jede dritte und nur ab Silber mit Hauptrolle', await ev(() => {
    let h = 0, x = 0;
    for (let i = 0; i < 3000; i++) h += cardZieh({ lead: true }, 2)[1];
    for (let i = 0; i < 300; i++) x += cardZieh({ lead: true }, 1)[1] + cardZieh({ lead: false }, 3)[1];
    return h > 850 && h < 1150 && !x;
  }));
  // alter Stand: wird festgeschrieben, wie er war
  r = await ev(async () => {
    const bild = () => cardList().map(c => c.id + c.rk + c.holo).join(), l = cardList(), a = l[0].id;
    cardSt = {}; cardStSave(); cardKnown = l.map(c => c.id).concat(a + '*');
    const vor = bild(); await cardCheck();
    return { gleich: bild() === vor, holo: cardList().filter(c => c.holo).map(c => c.id).join() === a, pack: packQ.length };
  });
  check('vorhandene Karten bleiben beim Umstieg gleich', r.gleich && r.holo && !r.pack, JSON.stringify(r));
  r = await ev(async () => {
    const l = cardList(), c = l[l.length - 1];
    cardSt = Object.fromEntries(Object.entries(cardSt).filter(([k]) => k !== c.id)); cardKnown = cardKnown.filter(x => x !== c.id);
    await cardCheck();
    return { p: packQ.join(), id: c.id, st: !!cardStOf(cardList().find(x => x.id === c.id)) };
  });
  check('neue Karte: Stufe fest und in Packung', r.p === r.id && r.st, JSON.stringify(r));
  // Rückseite
  await ev(async () => { state.view = 'people'; state.pcards = true; await loadCards(); });
  await w(1500);
  await ev(() => {
    const n = {}; cardSources().forEach(k => cardIdx[k].all.forEach(x => { n[x] = (n[x] || 0) + 1; }));
    cardShown = cardList().sort((a, b) => (n[b.pid] || 0) - (n[a.pid] || 0)); openCard(0);
  });
  await w(2500); await ev(() => $('#cFlip').classList.add('back')); await w(900);
  await p.waitForSelector('#cBack .cwy [data-ck]', { timeout: 20000 });
  await ev(() => $('#cBack .cwy').scrollIntoView({ block: 'center' })); await shot('rueck');
  check('„mehr“ bei den Rollen-Karten', await p.locator('#cBack [data-cbk="fehlt"]').count() === 1);
  await p.locator('#cBack [data-cbk="fehlt"]').click(); await w(400);
  check('fehlende Rollen mit Titel', await ev(() => $$('#cBack .csec:has(.cdots) .cwy [data-ck]').length > 0));
  await ev(() => $('#cBack .csec:has(.cdots)').scrollIntoView({ block: 'end' })); await shot('fehlt');
  check('Rückseite bleibt vorn', await ev(() => $('#cFlip').classList.contains('back')));
  check('Reihe da', await p.locator('#cBack [data-cbk^="r"]').count() > 0);
  if (await p.locator('#cBack [data-cbk^="r"]').count()) {
    await p.locator('#cBack [data-cbk^="r"]').first().click(); await w(300);
    check('Filmreihe klappt ihre Teile auf', await ev(() => $$('#cBack .cwy .teil [data-ck]').length > 1)); await shot('reihe');
  }
  await p.locator('#cBack .cwy [data-ck]').first().click();
  await p.waitForFunction(() => $('#detail').open, null, { timeout: 15000 });
  check('Titel aus „Kennst du aus“ öffnet sich', true);
  // neu aufreißen
  await fresh(p);
  await ev(async () => { await bigReady; state.view = 'people'; state.pcards = true; await loadCards(); });
  await w(1200);
  const vor = await ev(() => ({ n: cardList().length, h: cardList().filter(c => c.holo).length }));
  await ev(() => { cardNeu(); }); await w(500); await shot('frage');
  check('fragt vorher', await ev(() => $('#dangerDlg').open && /Packungen/.test($('#dangerText').textContent)));
  await ev(() => $('#dangerDlg').close()); await w(300);
  check('Abbrechen ändert nichts', await ev(() => cardSicht().length) === vor.n);
  await ev(() => { window._ask = askSteps; askSteps = async () => true; });
  await ev(() => { cardNeu(); });
  await p.waitForFunction(() => $('#packDlg').open && $$('#pkBox .pkm').length > 1, null, { timeout: 60000 });
  await w(2200); await shot('packungen');
  r = await ev(() => ({ n: cardList().length, sicht: cardSicht().length, q: packQ.length, h: cardList().filter(c => c.holo).length, t: $('#pkBox').textContent }));
  check('alle Karten verpackt, keine verloren', r.n === vor.n && r.sicht === 0 && r.q === vor.n, JSON.stringify({ ...r, vor }));
  check('klare Knöpfe', /Später weitermachen/.test(r.t) && /Alle auf einmal öffnen/.test(r.t) && !/überspringen/.test(r.t));
  await p.locator('#pkBox .pkm').first().click(); await w(900);
  await ev(() => packOpen()); await w(1500);
  r = await ev(() => ({ s: cardSicht().length, l: PK.list.length }));
  check('aufgerissene Karten sind wieder in der Sammlung', r.s === r.l && r.s > 0, JSON.stringify(r));
  const st = await stufen();
  await ev(() => { askSteps = window._ask; pkAlle(); }); await w(400); await shot('alle');
  check('Rückfrage vor „alle öffnen“', await ev(() => $('#dangerDlg').open && packQ.length > 0));
  await ev(() => $('#dangerDlg').close()); await w(300);
  check('Abbrechen behält die Packungen', await ev(() => packQ.length > 0));
  await ev(async () => { askSteps = async () => true; await pkAlle(); });
  check('alle auf einmal: alles in der Sammlung', await ev(() => cardSicht().length === cardList().length && !packQ.length));
  await ev(() => cardNeu()); await w(1500);
  check('zweites Mal lost nicht neu aus', await stufen() === st);
  check('keine Karte bleibt verschollen', await ev(() => { packQ = []; cardFrei(); return cardSicht().length === cardList().length; }));
  await browser.close(); finish(errors);
})();
