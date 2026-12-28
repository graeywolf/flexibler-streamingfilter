// Funde der fremden Code-Prüfung zu 4.74
const { start, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [["movie", 603]] }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t); p.setDefaultTimeout(20000); await p.setViewportSize({ width: 360, height: 740 });
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); window.VV = []; Object.defineProperty(navigator, 'vibrate', { value: x => { VV.push(JSON.stringify(x)); return true; }, configurable: true }); state.opts.haptics = true; });
  // Schlüssel mit mitkopiertem Text
  const tok = 'eyJ' + 'a'.repeat(30) + '.' + 'b'.repeat(80) + '.' + 'S'.repeat(43), kurz = 'ab12'.repeat(8);
  const k = await ev(([t, k]) => [t + ' kopiert', t + '\nAPI-Schlüssel\n' + k, 'Bearer ' + t, '  ' + t.slice(0, 50) + '\n' + t.slice(50), 'API-Schlüssel: ' + k].map(eaKey), [tok, kurz]);
  check('Schlüssel: mitkopierter Text stört nicht', k.slice(0, 4).every(x => x === tok) && k[4] === kurz, JSON.stringify(k.map(x => x.length)));
  // Knöpfe haben Namen
  check('Knöpfe mit gezeichnetem Zeichen haben einen Namen', await ev(() => ['btnNews', 'btnSearch', 'btnCats', 'btnGap', 'btnKd', 'btnGalaxy', 'btnWall'].every(i => document.getElementById(i).getAttribute('aria-label'))));
  check('Übersicht nennt „Muster antippen und fühlen“', await ev(() => /Muster antippen und fühlen/.test(allAtGlanceHTML())));
  // Bergtour zieht beim Markieren nach
  await ev(() => { openDetail('movie', 604); dTabAn = { k: 'movie:604', t: 'r' }; }); await p.waitForFunction(() => zdTeile.length > 2 && document.querySelector('#zdReihe .zdh small'), null, { timeout: 30000 });
  const berg = () => ev(() => document.querySelector('#zdReihe .zdh small').textContent); const v0 = await berg(); await ev(() => document.querySelector('#detailBody [data-act="seen"]').click()); await w(300); const v1 = await berg();
  check('Bergtour zieht sofort nach', /^1 von/.test(v0) && /^2 von/.test(v1), v0 + ' | ' + v1);
  const u = await ev(() => { const x = zdTeile.find(t => !seen[t.k]), m = x.min; x.min = 0; zdReiheNeu(); const t = document.querySelector('#zdReihe .zdh small').textContent; x.min = m; return t; }); check('Fehlt eine Länge: „über“ auch beim Rest', /noch über /.test(u), u);
  // Kachelmenü: Muster und Lebenswerk
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(300); await ev(() => openPerson(6384, true)); await p.waitForFunction(() => personState?.p?.id === 6384 && document.querySelector('#zdPers rect'), null, { timeout: 30000 });
  const an = () => ev(() => document.querySelectorAll('#zdPers rect.an').length), a0 = await an();
  const karte = p.locator('#credBody [data-type="movie"][data-id="245891"]').first(); await karte.scrollIntoViewIfNeeded(); await w(400); const b = await karte.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 40); await p.mouse.down(); await w(750); await p.mouse.up(); await p.waitForSelector('#tileMenu [data-tm="seennow"]'); await ev(() => { VV.length = 0; }); await p.click('#tileMenu [data-tm="seennow"]'); await w(300);
  check('Lebenswerk zieht nach', await an() === a0 + 1, a0 + ' → ' + await an()); check('Kachelmenü: Muster „Gesehen“', await ev(() => VV.at(-1) === JSON.stringify(VIB.gesehen[2])), await ev(() => VV.join(' ')));
  check('Serie geschafft: Muster kommt nach dem Konfetti', await ev(() => { const s = [...document.scripts].map(x => x.textContent).join(''); return s.indexOf('vib("fertig"); if (!leise) toast(') > 0; }));
  // Entdeckungspfad kommt zur Ruhe
  await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }); await w(300);
  const wart = f => p.waitForFunction(f, null, { timeout: 20000 }); await ev(() => openPath({ kind: 't', type: 'movie', id: 120, title: 'Die Gefährten', poster: '' })); await wart(() => path?.doors?.length > 5);
  for (let i = 0; i < 6; i++) { if (!await ev(() => { const i = path.doors.findIndex(x => !x.rnd); if (i < 0) return false; pathDoor(i); return true; })) break; await wart(() => !path.busy && path.doors?.length); await w(400); }
  const t0 = Date.now(); await p.waitForFunction(() => !SP.raf, null, { timeout: 16000 }).catch(() => {}); check('Pfad: nach spätestens gut 8 Sekunden Ruhe', await ev(() => !SP.raf && path.trail.length > 3), (Date.now() - t0) / 1000 + ' s, ' + await ev(() => path.trail.length + ' Schritte, eng ' + SP.eng));
  const ue = await ev(() => { const l = SP.nodes.map(n => ({ x: n, l: n.el.querySelector('.spl').getBoundingClientRect(), b: n.el.querySelector('.spf').getBoundingClientRect() })), o = []; l.forEach(a => l.forEach(b => { if (a !== b && a.x.lw && (b.x.lw || b.x === SP.follow)) for (const q of ['b', 'l'])   /* blasse Knoten vom zurückgelegten Weg liegen absichtlich dahinter */ { const r = b[q], w = Math.min(a.l.right, r.right) - Math.max(a.l.left, r.left), h = Math.min(a.l.bottom, r.bottom) - Math.max(a.l.top, r.top); if (w > 2 && h > 2) o.push(`${pathName(a.x)}/${pathName(b.x)}`); } })); return o; }); check('Pfad: in Ruhe überdeckt sich kein Name', !ue.length, ue.join(', '));
  await ev(() => spKick()); check('Pfad: läuft nach einem Eingriff weiter', await ev(() => !!SP.raf));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
