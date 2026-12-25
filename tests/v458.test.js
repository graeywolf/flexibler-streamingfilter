// 4.58: Abfragen-Zähler „Läuft bald aus“, neue Staffeln im Hintergrund (echter Service Worker)
const { check, finish, OUT } = require('./lib'), { chromium, devices } = require('playwright'), BASE = process.env.BASE || 'http://localhost:8769/';
(async () => {
  const browser = await chromium.launch({ channel: 'chromium' }), ctx = await browser.newContext({ ...devices['Pixel 7'] }), origin = new URL(BASE).origin; await ctx.grantPermissions(['notifications'], { origin });
  const p = await ctx.newPage(), errors = [], w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false); p.on('pageerror', e => errors.push(e.message));
  const shot = n => p.screenshot({ path: OUT + '/v458-' + n + '.png' }), zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(650); };
  await p.goto(BASE); await ev(() => { localStorage.clear(); localStorage.su_key = 'eyJ.proxy-injected'; localStorage.su_providers = '[8,9,337,30,350]'; localStorage.su_lastver = VERSION; localStorage.su_newscheck = String(Date.now()); });
  let anz = 0; await ctx.route('https://api.movieofthenight.com/**', r => { anz++; r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"streamingOptions":{"de":[]}}' }); });
  await p.reload(); await warte(() => state.groups.length); await w(500); await zu();

  // 📊 Zähler
  await ev(async () => { const t = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10); store.set('su_ausz', { [t(60)]: { m: 9 }, [t(34)]: { m: 40 }, [t(3)]: { m: 12, t: 2 } }); localStorage.su_sakey = 'demo'; await ausHol('movie:603').catch(() => {}); await ausHol('movie:27205', 't').catch(() => {}); await keyTest('aus', 'demo'); });
  let x = await ev(() => { const z = store.get('su_ausz', {}); return { tage: Object.keys(z).length, heute: z[utcDay()], m: ausMonat() }; });
  check('Jede Abfrage zählt, nach Anlass getrennt', anz === 3 && x.heute.m === 1 && x.heute.t === 1 && x.heute.k === 1, JSON.stringify(x)); check('34 Tage alt bleibt, 60 Tage alt fliegt raus', x.tage === 3);
  check('Entwicklermodus war dabei aus', await ev(() => !state.opts.dev));
  check('Anbieter-Stand geht vor, neuer Monat beginnt bei null', await ev(() => { AUS.q = { n: 87, max: 1000, bis: Date.now() + 864e5 }; const a = ausMonat().n; AUS.q = { n: 990, max: 1000, bis: Date.now() - 1 }; const b = ausMonat().n; AUS.q = { n: 87, max: 1000, bis: Date.now() + 864e5 }; return a === 87 && b < 60; }));
  await ev(() => openSettings('#secAus')); await w(800); check('Einstellungen: Monat und 35 Balken', await ev(() => /87 von 1000 Abfragen/.test($('#saStand').textContent) && $('#saStand').querySelectorAll('.avb i').length === 35 && $('#saStand .avl').scrollWidth <= $('#saStand').clientWidth + 1)); await shot('zaehler'); await zu();
  await ev(() => { state.opts.dev = true; saveOpts(); devHud(); openDev(); }); check('Entwickler-Fenster zeigt den Verbrauch', await warte(() => /Diesen Monat verbraucht\s*87 von 1\.000/.test($('#devBody').textContent) && $('#devBody .avb'))); await w(400);
  check('Zähler unten links', await warte(() => /Ablauf 87\/1000/.test($('#devHud').textContent))); await ev(() => $('#devBody .avb').scrollIntoView({ block: 'center' })); await shot('dev'); await ev(() => { state.opts.dev = false; saveOpts(); devHud(); }); await zu();

  // 🌙 Hintergrund
  check('Ohne Zustimmung aus', await ev(async () => { await hgStell(); return !hgAn() && !(await idb.get('su_hg')); }));
  await ev(async () => { store.set('su_sakey', ''); localStorage.removeItem('su_sakey'); for (const [id, title] of [[1396, 'Breaking Bad'], [66732, 'Stranger Things']]) { staf['tv:' + id] = { id, title, poster: null }; await stafEine('tv:' + id); } staf['tv:1396'].s = staf['tv:1396'].st = 4; stafSave(); });
  await ev(() => openSettings('#secNotify')); await warte(() => $('#nHg').offsetParent); await w(500); await p.locator('#nHg').click(); await warte(async () => !!(await idb.get('su_hg')));
  x = await ev(async () => { const o = await idb.get('su_hg'); return { l: o.l.map(y => [y.k, y.s]), P: Object.keys(o.P).length, stand: $('#hgStand').textContent, n: $('#nHg').checked }; });
  check('Schalter legt die Liste ab', x.n && x.l.length === 2 && x.P > 20, JSON.stringify(x)); check('Nicht installiert: ehrlicher Hinweis', await warte(() => /installiert sein/.test($('#hgStand').textContent))); await shot('schalter');

  const cdp = await ctx.newCDPSession(p); let regs = []; cdp.on('ServiceWorker.workerRegistrationUpdated', e => regs.push(...e.registrations)); await cdp.send('ServiceWorker.enable'); await w(500);
  const nots = () => ev(async () => (await (await navigator.serviceWorker.getRegistration()).getNotifications()).map(n => ({ t: n.title, b: n.body, g: n.tag, d: n.data }))), wecken = () => cdp.send('ServiceWorker.dispatchPeriodicSyncEvent', { origin, registrationId: regs[0].registrationId, tag: 'staffeln' });
  await wecken(); await w(2500); check('Offene App: Hintergrund hält still', !(await nots()).length && !(await ev(() => idb.get('su_hgs'))));
  await p.click('#hgProbe'); await warte(async () => !!(await idb.get('su_hgs'))); await w(1200); let n = await nots();
  check('Test-Knopf findet die neue Staffel', n.length === 1 && /^Staffel 5 ist (online bei .+|gestartet)/.test(n[0].b) && n[0].t === 'Breaking Bad' && n[0].d.id === 1396, JSON.stringify(n));
  check('App meldet dasselbe nicht doppelt', await ev(async () => { await hgLies(); return hgGemeldet({ type: 'tv', id: 1396, text: 'Staffel 5 ist online bei X' }) && !hgGemeldet({ type: 'tv', id: 1396, text: 'Staffel 6 ist online bei X' }) && !hgGemeldet({ type: 'tv', id: 66732, text: 'Staffel 5 ist online bei X' }); }));
  await ev(() => { hgOk = true; hgZeig(); });   // im Test ist die App nicht installiert
  check('Stand wird angezeigt', await warte(() => /Zuletzt nachgesehen: .+ 2 Serien/.test($('#hgStand').textContent)), await ev(() => $('#hgStand').textContent)); await shot('geprueft');
  await ev(async () => (await (await navigator.serviceWorker.getRegistration()).getNotifications()).forEach(n => n.close()));
  await p.click('#hgProbe'); await w(4000); n = await nots(); check('Zweiter Test: nichts doppelt, nur die Probe', n.length === 1 && /2 Serien geprüft/.test(n[0].b), JSON.stringify(n));

  // App ist zu: Fenster weg, echtes Weck-Ereignis
  await ev(async () => { (await (await navigator.serviceWorker.getRegistration()).getNotifications()).forEach(n => n.close()); await idb.del('su_hgs'); }); await zu();
  const q = await ctx.newPage(); await q.goto(BASE + 'version.json'); await q.bringToFront(); const c2 = await ctx.newCDPSession(q); regs = []; c2.on('ServiceWorker.workerRegistrationUpdated', e => regs.push(...e.registrations)); await c2.send('ServiceWorker.enable'); await p.close(); await q.waitForTimeout(800);
  await q.goto(origin + '/robots-gibt-es-nicht'); await q.goto('about:blank'); await q.waitForTimeout(300);
  await c2.send('ServiceWorker.dispatchPeriodicSyncEvent', { origin, registrationId: regs[0].registrationId, tag: 'staffeln' }); await q.waitForTimeout(5000);
  const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push(e.message)); await p2.goto(BASE + 'version.json'); n = await p2.evaluate(async () => (await (await navigator.serviceWorker.getRegistration()).getNotifications()).map(n => [n.title, n.body]));
  check('App zu: Mitteilung kommt trotzdem', n.length === 1 && n[0][0] === 'Breaking Bad', JSON.stringify(n));

  // Antippen öffnet die Serie; 🔔 zeigt sie auch
  await p2.goto(BASE + '?go=tv-1396'); check('Mitteilung öffnet die Serie', await p2.waitForFunction(() => $('#detail').open && detailKey === 'tv:1396', null, { timeout: 20000 }).then(() => true, () => false));
  check('Steht danach auch unter 🔔', await p2.waitForFunction(() => news.some(x => x.id === 1396 && /^Staffel 5 ist/.test(x.text)), null, { timeout: 40000 }).then(() => true, () => false)); await p2.waitForTimeout(1000);
  check('… ohne zweite Mitteilung', await p2.evaluate(async () => (await (await navigator.serviceWorker.getRegistration()).getNotifications()).filter(n => n.title === 'Breaking Bad').length === 1));
  await p2.evaluate(async () => { openDialogs().forEach(d => d.close()); state.opts.notify.hg = false; await hgStell(); }); check('Ausschalten löscht die Liste', await p2.evaluate(async () => !(await idb.get('su_hg')) && !hgAn()));
  finish(errors); await browser.close();
})();
