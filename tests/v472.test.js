// 4.71: Hinweis „An neue Staffeln erinnern?“ kommt von selbst, höchstens zweimal, nur wo es geht
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), da = () => p.waitForSelector('#hgFr', { timeout: 9000 }).then(() => true, () => false), shot = n => p.screenshot({ path: path.join(OUT, 'v472-' + n + '.png') });
  await p.setViewportSize({ width: 412, height: 838 }); const S = 'tv:125988', M = 'movie:603';
  await ev(() => { state.opts.notify.push = false; delete state.opts.notify.hg; for (const k in watch) delete watch[k]; for (const k in favs) delete favs[k]; for (const k in staf) delete staf[k]; localStorage.removeItem('su_hgfr'); });
  await ev(k => { watch[k] = { type: 'tv', id: 125988, title: 'Silo' }; hgFrag(k); }, S); await w(2600); check('nicht installiert: keine Frage', !(await p.$('#hgFr')) && await ev(() => !localStorage.su_hgfr));
  await ev(() => { hgGeht = async () => true; window._perm = 'default'; window.Notification = { get permission() { return _perm; }, requestPermission: async () => (_perm = window._antw) }; });
  await ev(k => { watch[k] = { type: 'movie', id: 603, title: 'Matrix' }; hgFrag(k); }, M); await w(2400); check('Film: keine Frage', !(await p.$('#hgFr')));
  await ev(k => { delete watch[k]; openDetail('tv', 125988); }, S); await p.waitForSelector('#detailBody [data-act="watch"]'); await w(1200); await p.click('#detailBody [data-act="watch"]'); check('Serie gemerkt: Frage kommt', await da()); await w(500); await shot('frage');
  check('liegt vorn und nennt die Serie', await ev(() => { const e = $('#hgFr'), r = e.getBoundingClientRect(); return /Silo/.test(e.innerText) && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + 20)); }));
  await p.click('[data-hgf=""]'); check('Später: weg, nichts angeschaltet', await ev(() => !$('#hgFr') && state.opts.notify.hg === undefined && store.get('su_hgfr').n === 1));
  await ev(k => hgFrag(k), S); await w(2400); check('innerhalb einer Woche nicht nochmal', !(await p.$('#hgFr')));
  await ev(k => { store.set('su_hgfr', { n: 1, t: Date.now() - 8 * 864e5 }); window._antw = 'granted'; hgFrag(k); }, S); check('nach einer Woche ein zweites Mal', await da()); await p.click('[data-hgf="1"]'); await w(2500);
  check('Ja: Erinnerung an, Serie dabei', await ev(k => hgAn() && stafAn(k) && !$('#hgFr'), S));
  await ev(k => { state.opts.notify.hg = undefined; _perm = 'default'; store.set('su_hgfr', { n: 2, t: 0 }); hgFrag(k); }, S); await w(2400); check('kein drittes Mal', !(await p.$('#hgFr')));
  await ev(k => { state.opts.notify.hg = false; store.set('su_hgfr', { n: 0, t: 0 }); hgFrag(k); }, S); await w(2400); check('selbst ausgeschaltet: nie fragen', !(await p.$('#hgFr')));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
