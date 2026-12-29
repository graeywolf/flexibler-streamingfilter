// 🔔 Einzelne Meldungen entfernen: ✕, Wischen, ↶
const { start, check, finish } = require('./lib'); const OUT = process.env.OUT || __dirname + '/out';
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), da = (f, a) => p.waitForFunction(f, a, { timeout: 8000 }).then(() => true).catch(() => false);
  await p.setViewportSize({ width: 360, height: 780 });
  const auf = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); news = [1, 2, 3, 4].map(i => ({ nid: 'n' + i, id: 1390 + i, type: 'tv', kind: 'x', title: 'Titel ' + i, text: 'Neue Folge S1E' + i + ' – bei Netflix und noch einem Dienst', at: Date.now() - i * 1e7, read: false })); saveNews(); $('#btnNews').click(); });
  const ids = () => ev(() => news.map(n => n.nid).join() + '|' + store.get('su_news', []).map(n => n.nid).join() + '|' + $$('#newsList .news').length);
  const wisch = async (i, dx, dy = 0) => { const b = await p.locator('#newsList .news').nth(i).boundingBox(), x = b.x + b.width / 2, y = b.y + 20; await p.mouse.move(x, y); await p.mouse.down(); for (let k = 1; k <= 8; k++) await p.mouse.move(x + dx * k / 8, y + dy * k / 8); await p.mouse.up(); };
  await auf(); await w(400);
  const m = await ev(() => $$('#newsList .nwx').length === 4 && [...$$('#newsList .nwx')].every(x => { const r = x.getBoundingClientRect(); return r.width >= 44 && r.height >= 44 && r.right <= innerWidth && x.contains(document.elementFromPoint(r.x + 22, r.y + 22)); })); check('✕ an jeder Meldung, gut zu treffen', m); await p.screenshot({ path: OUT + '/v479news.png' });
  await p.locator('.nwx').nth(1).click(); await da(() => $$('#newsList .news').length === 3); check('✕ entfernt genau diese, Fenster bleibt offen', await ids() === 'n1,n3,n4|n1,n3,n4|3' && await ev(() => $('#newsDlg').open), await ids());
  await wisch(0, -150); await da(() => $$('#newsList .news').length === 2); check('Wischen nach links entfernt', await ids() === 'n3,n4|n3,n4|2' && await ev(() => $('#newsDlg').open), await ids()); await p.screenshot({ path: OUT + '/v479news2.png' });
  check('Meldung zählt mit', await ev(() => /^2 Meldungen entfernt/.test($('#toast').textContent)));
  await p.click('#toast'); await da(() => $$('#newsList .news').length === 4); check('↶ holt beide an ihren Platz zurück', await ids() === 'n1,n2,n3,n4|n1,n2,n3,n4|4', await ids());
  await wisch(0, 40); await w(400); check('Kurzes Ziehen entfernt nichts und öffnet nichts', await ids() === 'n1,n2,n3,n4|n1,n2,n3,n4|4' && await ev(() => $('#newsDlg').open));
  await wisch(0, 30, 150); await w(300); check('Rollen entfernt nichts', await ids() === 'n1,n2,n3,n4|n1,n2,n3,n4|4');
  for (let i = 4; i; i--) { await wisch(0, 150); await da(n => $$('#newsList .news').length === n, i - 1); }
  check('Alle weg: Leerbild, „Liste leeren“ verschwindet', await ev(() => !news.length && !!$('#newsList .leerk') && $('#newsClear').hidden));
  await auf(); await w(500); await p.locator('#newsList .news b').first().click(); check('Antippen öffnet weiter den Titel', await da(() => !$('#newsDlg').open && $('#detail').open));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
