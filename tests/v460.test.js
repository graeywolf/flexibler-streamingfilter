// v4.60: Alchemie graut Unpassendes aus, Nutzerlisten merken
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 120]] });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const warte = (f, a, t = 40000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const lang = async s => { const l = p.locator(s).first(); await l.scrollIntoViewIfNeeded(); await w(400); const r = await l.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await w(750); await p.mouse.up(); await w(500); };
  const zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(700); };

  // Alchemie
  await ev(() => { state.opts.alchAnim = false; state.opts.showAll = true; AL.a = { type: 'movie', id: 120, title: 'Der Herr der Ringe' }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai' }); });
  await warte(() => document.querySelector('#alOut .alres')); await p.click('[data-al="wahl"]');
  await warte(() => /passt/.test($('#alSt')?.textContent || ''), null, 90000);
  const z = await ev(() => { const l = [...document.querySelectorAll('.alcol:last-child [data-mk]')].map(b => ({ k: b.dataset.mk, n: +b.querySelector('small').textContent })).filter(x => x.n > 0 && x.n < 6).sort((a, b) => a.n - b.n)[0]; return l; });
  check('Übersicht: Zahl vor der Auswahl', !!z, JSON.stringify(z));
  await ev(() => document.querySelector('.alcols').scrollIntoView()); await w(300); await p.screenshot({ path: OUT + '/v460-vorher.png' });
  const links = () => ev(() => { const l = [...document.querySelectorAll('.alcol:first-child [data-mk]')], N = l.filter(b => AL_TEST.includes(b.dataset.mk)); return { geht: N.filter(b => b.classList.contains('geht')).length, grau: N.filter(b => b.classList.contains('null')).length, alle: N.length }; });
  await ev(k => { const A = alchInfoC.get('movie:120'), B = alchInfoC.get('movie:616'), i = new Set(B.all.map(x => x.key)); window.AL_TEST = alTop(A, new Set(A.all.map(x => x.key).filter(x => i.has(x)))).map(x => x.key); }, z.k);
  await ev(k => document.querySelector(`.alcol:last-child [data-mk="${k}"]`).click(), z.k);
  const so = await links(); check('sofort grau, was nicht passt; so viele hell wie die Zahl sagt', so.geht === z.n && so.grau === so.alle - so.geht && so.grau > 0, JSON.stringify(so));
  check('danach sind alle geprüft', await warte(() => /Umrandet/.test($('#alSt').textContent), null, 90000) && await ev(() => !document.querySelector('.alcols .wart')));
  await ev(() => document.querySelector('.alcols').scrollIntoView()); await w(300); await p.screenshot({ path: OUT + '/v460-gewaehlt.png' });
  await ev(() => document.querySelector('.alcol:first-child .geht').click()); await warte(() => AL.sel.length === 2 && AL.ges != null);
  check('zwei Merkmale ergeben Titel', await ev(() => AL.ges > 0), String(await ev(() => AL.ges)));
  await ev(() => $('[data-al=weg]').click()); await w(200); check('Auswahl leeren: nichts mehr ausgegraut durch Wahl', await ev(() => !document.querySelector('.alcols.wahl, .alcols .geht')));
  await zu();

  // Nutzerlisten
  check('Nutzerlisten-Knopf auch ohne gemerkte Liste', await ev(() => { state.view = 'watch'; renderNav(); return !!document.querySelector('[data-lf="ul"]'); }));
  await ev(() => openDetail('movie', 278)); await warte(() => detailKey === 'movie:278' && $('#dFeat')); await ev(() => { dTabAuf($('#dFeat')); $('#dFeat').open = true; }); await warte(() => $('[data-ftlists]')); await w(500); await ev(() => $('[data-ftlists]').click());
  check('Listen da', await warte(() => document.querySelectorAll('[data-ftli]').length > 1)); await w(500);
  check('Kopf klappt zu und wieder auf', await ev(() => { const k = () => $('[data-ftlists]'), r = [k().getAttribute('aria-expanded')]; k().click(); r.push(k().getAttribute('aria-expanded'), $$('[data-ftli]').length); k().click(); r.push(k().getAttribute('aria-expanded')); return r.join(); }) === 'true,false,0,true');
  await lang('[data-ftli]');
  check('lange drücken merkt, ohne zu öffnen', await ev(() => ulist.length === 1 && !FT.li && $('[data-ftli]').classList.contains('stn')));
  await p.screenshot({ path: OUT + '/v460-merken.png' });
  await warte(() => ulist[0].p.length > 0); await zu(); check('in der Sicherung', await ev(() => backupText().includes('su_ulist')));
  await ev(() => { state.view = 'watch'; state.opts.watchFilter = 'all'; renderNav(); loadView(true); }); await w(500); await p.click('[data-lf="ul"]'); await w(900);
  check('Merkliste zeigt die Nutzerliste', await ev(() => document.querySelectorAll('.ulz').length === 1 && !!document.querySelector('.ulp img') && $('#lsBox').hidden));
  await p.screenshot({ path: OUT + '/v460-uebersicht.png' });
  await p.click('.ulo'); check('Liste öffnet mit Titeln', await warte(() => document.querySelectorAll('#ulRes .card').length >= 5 && /in der Liste/.test($('#ulSt').textContent))); await w(800); await p.screenshot({ path: OUT + '/v460-liste.png' });
  const vor = await ev(() => document.querySelectorAll('#ulRes .card').length); if (await ev(() => !$('[data-uln]').hidden)) { await ev(() => $('[data-uln]').click()); check('Mehr zeigen', await warte(n => document.querySelectorAll('#ulRes .card').length > n, vor)); }
  await ev(() => $('#ulRes .card').click()); check('Titel öffnet sich darüber', await warte(() => $('#detail').open && $('#ulDlg').open)); await ev(() => $('#detail').close()); await w(700);
  await ev(() => $('[data-ulk]').click()); check('☆ nimmt sie weg', await ev(() => ulist.length === 0 && /Merken/.test($('[data-ulk]').textContent))); await ev(() => $('[data-ulk]').click()); check('und merkt sie wieder', await ev(() => ulist.length === 1 && ulist[0].name)); await zu();
  await p.click('.uls'); check('★ in der Übersicht, leere Seite mit Hinweis', await ev(() => ulist.length === 0 && /Noch keine/.test($('#status').textContent))); await ev(() => $('#toast').click()); check('↶ holt sie zurück', await ev(() => ulist.length === 1));
  await p.click('[data-lf="all"]'); await w(500); check('Alle: normale Merkliste, Leisten wieder da', await ev(() => !document.querySelector('.ulz') && !document.body.classList.contains('ulan') && !$('#lsBox').hidden));
  check('nichts ragt heraus', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));
  finish(errors); await browser.close();
})();
