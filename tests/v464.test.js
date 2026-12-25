// 4.64: Kategorie-Leiste mit gemerktem Filter als Knopf, Wünsche aus der Beta
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v464-${n}.png`) });
  const warte = (f, a, t = 30000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false), zu = async () => { await ev(() => openDialogs().forEach(d => d.close())); await w(500); };
  const lang = async q => { const b = await p.locator(q).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await w(750); await p.mouse.up(); await w(150); };
  const leiste = () => ev(() => [...document.querySelectorAll('#cats button')].map(b => (b.classList.contains('inc') ? '+' : b.classList.contains('exc') ? '-' : '') + (b.dataset.cat || 'F:' + b.dataset.fmk)));
  await p.setViewportSize({ width: 360, height: 780 });

  // 🏷 Kategorie-Leiste
  await ev(() => { state.view = 'discover'; state.type = 'all'; state.gsel = {}; fmk = [{ id: 'fa', n: 'Abend', v: { ...fmkLeer(), type: 'movie', gsel: { comedy: 1, horror: 2 }, o: { ...FMK_O, minVote: 7 } } }]; store.set('su_fmk', fmk); store.set('su_fmkan', null); renderNav(); }); await w(400);
  const breite = () => ev(() => document.querySelector('#cats [data-cat="drama"]').offsetWidth), b0 = await breite();
  await p.click('#cats [data-cat="drama"]'); await w(900); await p.click('#cats [data-cat="drama"]'); await w(120); const b1 = await breite();
  check('beim Wechsel auf Rot bleibt der Knopf breit', b1 >= b0 - 1 && await ev(() => document.querySelector('#cats [data-cat="drama"]').matches('.exc')), `${b0} → ${b1}`); await w(700); await p.click('#cats [data-cat="drama"]'); await w(700);
  await p.click('#cats [data-cat="drama"]'); await w(500); await p.click('#cats [data-fmk="fa"]'); await w(300); let l = await leiste();
  check('Filter grün: frei Gewähltes, Filter, seine Kategorien', l[0] === '+drama' && l[1] === '+F:fa' && l.slice(2, 4).sort().join() === '+comedy,-horror', l.slice(0, 5).join(' ')); check('ohne Meldung mit Ablauf', await ev(() => !$('#toast').classList.contains('undo') && state.type === 'movie' && state.opts.minVote === 7)); await shot('leiste-gruen');
  await p.click('#cats [data-fmk="fa"]'); await w(300); l = await leiste(); check('Filter rot: alles darin ausgeschlossen, Rest zurück', l[0] === '+drama' && l[1] === '-F:fa' && l.slice(2, 4).sort().join() === '-comedy,-horror' && await ev(() => !state.opts.minVote), l.slice(0, 5).join(' ')); await shot('leiste-rot');
  await p.click('#cats [data-fmk="fa"]'); await w(300); l = await leiste(); check('Filter aus: frei Gewähltes bleibt', l[0] === '+drama' && l[1] === 'F:fa' && await ev(() => JSON.stringify(state.gsel) === '{"drama":1}' && state.type === 'all'), l.slice(0, 4).join(' '));
  await ev(() => { state.gsel = { horror: 1 }; renderNav(); }); for (let i = 0; i < 3; i++) { await p.click('#cats [data-fmk="fa"]'); await w(250); } check('Überdecktes kommt zurück', await ev(() => JSON.stringify(state.gsel) === '{"horror":1}'));
  await p.click('#cats [data-fmk="fa"]'); await w(300); await p.click('#cats [data-cat="comedy"]'); await w(300); check('Kategorie des Filters geändert: Filter gilt als aus', await ev(() => !document.querySelector('#cats .fmk').matches('.inc, .exc')));
  await ev(() => { state.gsel = {}; store.set('su_fmkan', null); fmkSetz(fmkLeer()); }); await w(500);
  p.on('dialog', d => d.accept('Umbenannt')); const vor = await ev(() => JSON.stringify(state.gsel));
  await lang('#cats [data-fmk="fa"]'); check('lange drücken öffnet das Menü am Knopf', await ev(() => { const m = $('#katMenu'), r = m.getBoundingClientRect(); return !m.hidden && /Umbenennen/.test(m.textContent) && r.top > 0 && r.right <= innerWidth && getComputedStyle(m).position === 'fixed'; }) && await ev(v => JSON.stringify(state.gsel) === v, vor)); await shot('menue-filter');
  await p.click('#katMenu [data-fa="name"]'); await w(200); check('umbenannt', await ev(() => /Umbenannt/.test(document.querySelector('#cats .fmk').textContent) && $('#katMenu').hidden));
  await lang('#cats [data-fmk="fa"]'); await p.click('#katMenu [data-fa="weg"]'); await w(500); check('Löschen fragt nach', await ev(() => fmk.length === 1 && $('#dangerDlg').open)); await zu();
  // eigene Reihenfolge
  const r0 = await ev(() => visibleCats().map(c => c.id)); await lang(`#cats [data-cat="${r0[1]}"]`); check('Kategorie lange drücken: Name und Reihenfolge', await ev(() => /◀ links/.test($('#katMenu').textContent) && /grün/.test($('#katMenu').textContent))); await shot('menue-kategorie');
  await p.click('#katMenu [data-fa="vor"]'); await w(200); check('nach links verschoben, Menü bleibt', await ev(r => visibleCats()[0].id === r[1] && visibleCats()[1].id === r[0] && !$('#katMenu').hidden, r0) && (await leiste())[1] === r0[1]);
  await p.click('#katMenu [data-fa="ord"]'); await w(900); check('alle ordnen: Liste ohne Seitenscrollen', await ev(() => $('#settings').open && $('#secCats').open && [...document.querySelectorAll('.catrow')].every(r => r.scrollWidth <= r.clientWidth + 1) && $('#settings .dlg').scrollWidth <= $('#settings .dlg').clientWidth + 1)); await ev(() => $('#secCats').scrollIntoView()); await w(300); await shot('ordnen');
  await ev(() => document.querySelectorAll('[data-ctop]')[5].click()); check('ganz nach vorn', await ev(r => allCats()[0].id !== r[1] && store.get('su_catorder', []).length > 10, r0)); await zu(); await ev(() => $('#catRestore').click());

  // Zwischenbild, Fotoblende, Stöbern, Szenen-Strom
  await ev(() => openDecide()); await w(900); await ev(() => document.querySelector('#decideDlg [data-dec="fog"]').click()); await w(120); check('🎲 öffnet ohne farbige Zwischenfläche', await ev(() => !document.querySelector('.grow') && $('#fogDlg').open && !FX.some(f => f[0] === 'grow'))); await zu();
  await ev(() => openDetail('movie', 120467)); await warte(() => $('#detailBody .pthumb') && $('#hStrip img')); await w(600); await ev(() => openPosterBig()); await w(80); check('Titelbild öffnen: Blende', await ev(() => !!$('.iris'))); await w(1200); await ev(() => $('#gallery').close()); await w(60); check('Schließen: keine Blende', await ev(() => !$('.iris'))); await w(500);
  await ev(() => openGallery(0)); await w(80); check('andere Bilder: keine Blende', await ev(() => $('#gallery').open && !$('.iris'))); await zu();
  await ev(() => openExplore()); await warte(() => $('[data-exf="amp"]')); await ev(() => $('[data-exf="amp"]').scrollIntoView({ block: 'center' })); await w(300); await lang('[data-exf="amp"]'); check('„ohne rote Ampel“ erklärt sich beim langen Drücken', await ev(() => /ohne rote Ampel/.test($('[data-exf="amp"]').textContent) && /Inhalts-Ampel/.test($('#toast').textContent) && !EX.amp)); await shot('ampel');
  await lang('[data-exf="fewVotes"]'); check('„kaum Stimmen“ auch', await ev(() => /höchstens 10/.test($('#toast').textContent) && !EX.fewVotes)); await zu();
  check('Szenen-Strom: Text nicht markierbar', await ev(() => [...document.querySelectorAll('#strmDlg, #strmDlg *')].every(x => getComputedStyle(x).userSelect === 'none')));

  await browser.close(); finish(errors);
})();
