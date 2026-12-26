// Nachtlauf 26.12.: Filmfäden „Ganz neu“, Entdeckungspfad öffnet auch Merkmale, Reihen und Studios, Namen bleiben lesbar
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v474-${n}.png`) }), wart = (f, a) => p.waitForFunction(f, a, { timeout: 12000 }).then(() => true, () => false);
  const voll = async () => { for (let i = 0; i < 9; i++) { if (!await ev(() => { const i = path.doors.findIndex(x => !x.rnd); if (i < 0) return false; pathDoor(i); return true; })) break; await wart(() => !path.busy && path.trail.length === 2); await ev(() => pathStep(path.trail[0])); await wart(() => path.trail.length === 1 && path.doors); await w(250); } };   // alle Türen einmal öffnen
  for (const W of [412, 360]) {
    await p.setViewportSize({ width: W, height: W === 412 ? 838 : 740 }); await ev(() => openPath({ kind: 't', type: 'movie', id: 381288, title: 'Split', poster: '' })); await wart(() => path?.doors?.length > 5); await w(600);
    await voll();
    await wart(() => SP.calm > 20); await w(300); await shot('pfad-' + W);
    const u = await ev(() => { const K = SP.nodes.map(n => ({ n: pathName(n), l: n.el.querySelector('.spl').getBoundingClientRect(), b: n.el.querySelector('.spf').getBoundingClientRect() })), o = []; K.forEach(a => { if (a.l.left < 0 || a.l.right > innerWidth) o.push('Rand ' + a.n); K.forEach(b => { if (a !== b) for (const q of ['b', 'l']) { const r = b[q]; if (Math.min(a.l.right, r.right) - Math.max(a.l.left, r.left) > 4 && Math.min(a.l.bottom, r.bottom) - Math.max(a.l.top, r.top) > 4) o.push(a.n + ' × ' + b.n); } }); }); return [K.length, o]; });
    check(`Pfad ${W}: alle Namen lesbar, auch bei vollem Kreis`, u[0] > 12 && !u[1].length, u[0] + ' ' + u[1].join(', '));
  }
  await ev(() => openPath({ kind: 't', type: 'movie', id: 272, title: 'Batman Begins', poster: '' })); await wart(() => path?.doors?.some(d => d.id.startsWith('col'))); await w(600); await voll();   // eigener Titel: die Reihe von „Split“ schwankt bei TMDB
  const auf = async (art, ziel, f) => { await ev(a => { const n = SP.nodes.find(n => n.door?.id.startsWith(a)); SP.o.onLong(n); }, art); const ok = await wart(ziel) && (!f || await ev(f)); await ev(() => history.back()); await w(700); return ok && await ev(() => topDialog()?.id === 'spaceDlg' && path.trail.length === 1); };
  check('Merkmal öffnet seine Titel, zurück in den Pfad', await auf('kw', () => $('#studioDlg').open && $$('#stdGrid .card').length > 5, () => !$('#stdChips [data-std="follow"]') && !!$('#stdChips [data-std="suche"]')));
  check('Studio', await auf('co1', () => $('#studioDlg').open && $$('#stdGrid .card').length > 2, () => !!$('#stdChips [data-std="follow"]')));
  check('Reihe: Titel, Reiter Reihe, aufgeklappt im Bild', await auf('col', () => { const b = $('#collBox .collitem')?.getBoundingClientRect(); return $('#detail').open && b && b.top > 0 && b.top < innerHeight - 100; }));
  check('Kamera: Person', await auf('cam', () => topDialog()?.id === 'credDlg'));
  await ev(() => pathStep(SP.nodes.find(n => n.door?.ziel?.kind === 'kw'))); await wart(() => !path.busy && path.trail.length === 2); check('Knopf unten nennt das Ziel', await ev(() => /Merkmal öffnen/.test($('#spFoot').innerText))); await p.click('[data-spa="popen"]'); await wart(() => $('#studioDlg').open); await w(500);
  await p.click('[data-std="suche"]'); check('in die Suche übernommen', await wart(() => state.view === 'discover' && state.mf.length === 1 && !topDialog() && $$('#grid .card').length > 5)); await shot('suche'); await ev(() => { state.mf = []; state.searchOpen = false; renderNav(); });

  // Filmfäden: kleine erfundene Sammlung, ein großes Universum und viel anderes
  await ev(() => { let n = 0; const T = (id, title, leute) => { const k = 'movie:' + id; seen[k] = { type: 'movie', id, title, year: String(1980 + n), rating: 4, seenAt: Date.now() - ++n * 864e5 }; castIdx[k] = leute.map(i => [9e6 + i, 'Vorname Nachname' + i, '', 0]); };
    const M = FD_BSP.find(b => b.n === 'Marvel').k.slice(0, 12).map(k => +k.split(':')[1]); M.forEach((id, i) => T(id, 'Held ' + 'abcdefghijkl'[i], [0, 1, 2, 3, 4, 5, 6, 7].filter(x => (x + i) % 3)));
    for (let g = 0; g < 8; g++) for (let i = 0; i < 4; i++) T(1e6 + g * 10 + i, 'Werk ' + 'abcdefgh'[g] + 'wxyz'[i], [10 + g * 3, 11 + g * 3, 12 + g * 3, 10 + (g * 3 + 3) % 24].filter((_, j) => j !== i)); state.opts.fdKino = false; state.opts.fdIds = []; openFaeden(); }); await wart(() => FD.list?.length === 6); await w(1500);
  const held = () => ev(() => FD.list.filter(x => x.id - 9e6 < 8).length), ids = () => ev(() => FD.list.map(x => x.id)); let h = [await held()], kn = []; check('Start: höchstens zwei aus einem Universum', h[0] <= 2, h[0]);
  for (let i = 0; i < 8; i++) { await p.click('[data-fd="misch"]'); await w(250); h.push(await held()); kn.push(await ev(() => FD.rows.filter(o => o.m.length > 1).length)); } check('Mischen: Universum nicht jedes Mal dabei, nie mehr als zwei', Math.max(...h) <= 2 && h.slice(1).filter(x => !x).length >= 3, h.join(' ')); check('immer Treffpunkte im Bild', Math.min(...kn) >= 2, kn.join(' '));
  let ganz = true; for (let i = 0; i < 4; i++) { const a = await ids(); await p.click('[data-fd="neu"]'); await w(300); const b = await ids(); if (b.some(x => a.includes(x))) ganz = false; } check('„Ganz neu“ tauscht alle sechs', ganz); check('Knöpfe in zwei Zeilen, kein Seitenscrollen', await ev(() => new Set($$('#fdB .btnrow button').map(b => Math.round(b.getBoundingClientRect().top))).size === 2 && $('#fdB').scrollWidth <= innerWidth)); await shot('faeden');
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
