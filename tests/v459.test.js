// 4.59: Kino und Studios ohne leere Zeile, Leisten verrutschen nicht senkrecht
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  await p.waitForFunction(() => state.groups.length && document.querySelectorAll('#grid > .card').length > 3, null, { timeout: 30000 }); await ev(() => openDialogs().forEach(d => d.close())); await w(700);
  const leisten = () => ev(() => ['#tabs', '#cats', '#nav .row2', '#ctlDiscover .filters.nowrap', '#ctlMore .filters.nowrap'].map(q => document.querySelector(q)).filter(e => e && e.offsetHeight).map(e => { e.scrollTop = 30; const t = e.scrollTop; e.scrollTop = 0; return [e.id || e.className, t]; }).filter(x => x[1]));
  const oben = () => ev(() => [$('#nav .row2').offsetHeight, Math.round($('#nav').getBoundingClientRect().height), Math.round($('#tabs button').getBoundingClientRect().top)]);
  let l = await leisten(); check('Entdecken: keine Leiste verrutscht', !l.length, JSON.stringify(l)); const e0 = await oben();
  const m = {}; for (const n of ['trend', 'kino', 'studio']) { await p.click('#tabMore'); await p.waitForFunction(n => state.view === 'more' && state.more === n && !state.loading, n, { timeout: 20000 }); await w(700); m[n] = await oben(); l = await leisten(); check(n + ': keine Leiste verrutscht', !l.length, JSON.stringify(l)); await p.screenshot({ path: `${OUT}/v459-${n}.png` }); }
  check('Trends behält Alle/Filme/Serien', m.trend[0] > 20 && await ev(() => !!$('#typeSeg'))); check('Kino und Studios ohne leere Zeile', !m.kino[0] && !m.studio[0] && m.kino[1] < m.trend[1] - 20, JSON.stringify(m));
  check('Reiter bleiben an ihrem Platz', m.kino[2] === m.trend[2] && m.studio[2] === e0[2], JSON.stringify([e0, m]));
  await p.click('#tabs [data-view="discover"]'); await w(900); check('Zurück in Entdecken ist die Zeile wieder da', (await oben())[0] > 20 && await ev(() => $('#typeSeg').offsetHeight > 0));
  await ev(() => { state.view = 'more'; state.more = 'studio'; state.studio = { kind: 'company', id: 420, name: 'Marvel Studios' }; renderNav(); }); check('Offenes Studio: Alle/Filme/Serien da', await ev(() => $('#typeSeg').offsetHeight > 0));
  await ev(() => openHelp()); await w(500); const h = await ev(() => ({ n: document.querySelectorAll('#helpBody > .helpsec').length, neu: [...document.querySelectorAll('#helpBody > .helpsec[open]')].map(d => d.firstElementChild.textContent).join(), f: document.querySelectorAll('.gor').length, g: document.querySelectorAll('.gogrp').length, kaputt: [...document.querySelectorAll('#helpBody [data-go]')].map(b => b.dataset.go).filter(g => !GO[g] && !GO_FN[g]) }));
  check('Hilfe: 7 Bereiche, Neues offen, alle Funktionen da', h.n === 7 && /Was ist neu/.test(h.neu) && h.f >= 107 && h.g === 11 && !h.kaputt.length, JSON.stringify(h));
  await ev(() => { document.querySelector('#goQ').closest('details').open = true; }); await p.fill('#goQ', 'staffel'); await w(300); const t = await ev(() => [...document.querySelectorAll('.gor')].filter(z => z.offsetHeight).map(z => z.innerText)); check('Suche findet Neue Staffeln', t.length > 1 && t.length < 25 && t.some(x => /Neue Staffeln/.test(x)), String(t.length));
  await p.fill('#goQ', 'xyzxyz'); check('Kein Treffer: Hinweis', await ev(() => $('#goNix').offsetHeight > 0)); await p.fill('#goQ', ''); check('Leeres Feld: alles zugeklappt da', await ev(() => [...document.querySelectorAll('.gogrp')].every(g => !g.hidden && !g.open)));
  await p.fill('#goQ', 'nebelkarte'); await p.click('.gor:not([hidden]) [data-go="fog"]'); await w(700); check('Hinbringen geht', await ev(() => !$('#helpDlg').open && openDialogs().length > 0));
  finish(errors); await browser.close();
})();
