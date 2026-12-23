// v4.36: Löschen überall gleich – erst Warnung mit Inhalt, dann gedrückt halten
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start(); const w = ms => p.waitForTimeout(ms), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: `${OUT}/${n}.png` });
  p.on('dialog', d => d.accept(''));
  const st = () => ev(() => ({ open: $('#dangerDlg').open, t: $('#dangerTitle').textContent, x: $('#dangerText').textContent, halt: $('#dangerOk').matches('.halt'), ok: $('#dangerOk').textContent, fit: $('#dangerDlg').scrollWidth <= $('#dangerDlg').clientWidth + 1 }));
  const halte = async (ms = 1800) => { const b = await p.locator('#dangerOk').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await w(ms); await p.mouse.up(); await w(500); };
  // ganzer Weg: Warnung → weiter → halten
  const weg = async (n, open, has, weg_) => { try {
    await open(); await w(500); let s = await st(); check(`${n}: Warnung mit Inhalt`, s.open && /nicht leer/.test(s.t) && has.test(s.x) && !s.halt && s.fit, s.t + ' ' + s.x.slice(0, 120)); await shot('l20-' + n.replace(/\W/g, '') + '-1');
    await p.click('#dangerOk'); await w(450); s = await st(); check(`${n}: danach Knopf zum Halten`, s.open && s.halt && !/Vorsicht/.test(s.t) && s.fit, s.t); const da = !await ev(weg_); await halte(); check(`${n}: erst nach dem Halten gelöscht`, da && await ev(weg_) && !(await st()).open);
  } catch (e) { check(`${n} lief durch`, false, e.message.split('\n')[0]); } await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(400); };
  await ev(() => { const t = Date.now(); [['movie', 603, 'Matrix'], ['movie', 862, 'Toy Story'], ['tv', 1396, 'Breaking Bad']].forEach(([y, id, title], i) => { watch[y + ':' + id] = { type: y, id, title, year: '1999', added: t - i, lists: ['a', 'b'] }; }); lists = [{ id: 'a', name: 'Mit Freunden' }, { id: 'b', name: 'Winter' }, { id: 'c', name: 'Leer' }]; saveWatch(); saveLists(); state.view = 'watch'; renderNav(); loadView(true); }); await w(900);
  const lang = async id => { const b = p.locator(`#listChips [data-lf="${id}"]`); await b.scrollIntoViewIfNeeded(); const r = await b.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await w(700); await p.mouse.up(); };
  await weg('Liste', () => lang('a'), /2 Filme und 1 Serie.*Matrix/, () => !lists.some(l => l.id === 'a') && Object.keys(watch).length === 3);
  await weg('Umbenennen leer', async () => { await ev(() => { state.opts.watchFilter = 'b'; renderNav(); }); await ev(() => document.querySelector('#listChips [data-lf="__edit"]').click()); }, /2 Filme und 1 Serie/, () => !lists.some(l => l.id === 'b'));
  await lang('c'); await w(400); let s = await st(); check('Leere Liste: gleich der Knopf zum Halten', s.halt && /Leer/.test(s.x)); await p.click('#dangerNo'); await w(300); check('Abbrechen lässt die Liste stehen', await ev(() => lists.length === 1));
  await weg('Neuigkeiten', () => ev(() => { news = [{ id: 1, t: Date.now(), title: 'x', type: 'movie' }, { id: 2, t: Date.now(), title: 'y', type: 'movie' }]; $('#newsClear').click(); }), /2 Meldungen/, () => !news.length);
  await weg('Kategorie', () => ev(() => { customCats = [{ id: 'k1', name: 'Zeitreise', type: 'all', genres: [], keywords: [{ id: 4379, name: 'time travel' }] }]; renderExistingCats(); document.querySelector('#catExisting [data-del]').click(); }), /1 Stichwort.*time travel/, () => !customCats.length);
  await weg('Deck', () => ev(() => { cardOpt.decks = [{ id: 'd1', name: 'Helden', ids: ['x', 'y'] }]; DK.id = 'd1'; DK.cards = []; const b = document.createElement('button'); b.dataset.dkb = 'del'; $('#deckDlg').append(b); b.click(); b.remove(); }), /2 Karten/, () => !deckOwn().length);
  await weg('Haufen', () => ev(() => { feels = [{ id: 'f1', name: 'Gemütlich', items: [{ type: 'movie', id: 603, title: 'Matrix', k: 'movie:603' }], no: [] }]; FE.id = 'f1'; const b = document.createElement('button'); b.dataset.fe = 'del'; $('#feelBody').append(b); b.click(); b.remove(); }), /1 Titel.*Matrix/, () => !feels.length);
  // nicht nochmal anzeigen
  await ev(() => { lists.push({ id: 'e', name: 'Sommer' }); watch['movie:603'].lists = ['e']; saveLists(); saveWatch(); delList(lists.find(l => l.id === 'e')); }); await w(400); await p.click('#dangerText .tog'); await p.click('#dangerOk'); await w(450); await p.click('#dangerNo'); await w(300);
  await ev(() => { delList(lists.find(l => l.id === 'e')); }); await w(400); s = await st(); check('„Nicht nochmal anzeigen“: direkt halten, Anzahl steht weiter da', s.halt && /1 Film/.test(s.x)); await p.click('#dangerNo'); await w(300);
  await ev(() => openSettings()); await w(600); check('⚙ Schalter zeigt „aus“ und bringt die Warnung zurück', await ev(() => { const o = !$('#optDelWarn').checked; $('#optDelWarn').click(); return o && state.opts.delWarn === true; })); await ev(() => $('#settings').close());
  // Doppeltipp ohne Animation
  await p.emulateMedia({ reducedMotion: 'reduce' }); await w(200); await ev(() => { delList(lists.find(l => l.id === 'e')); }); await w(400); const b = await p.locator('#dangerOk').boundingBox(); await p.mouse.dblclick(b.x + b.width / 2, b.y + b.height / 2); await w(300); check('🧘 schneller Doppeltipp löscht nicht', await ev(() => lists.some(l => l.id === 'e') && $('#dangerDlg').open)); await w(300); await p.click('#dangerOk'); await w(300); check('🧘 zweiter Tipp löscht', await ev(() => !lists.some(l => l.id === 'e'))); await p.emulateMedia({ reducedMotion: null });
  check('nirgends mehr confirm() beim Löschen', await ev(async () => { const c = (await (await fetch(location.href)).text()).match(/confirm\([^\n]{0,90}/g) || []; return c.filter(x => /lösch|entfern|ersetz/i.test(x)).length === 0; }));
  finish(errors); await browser.close();
})();
