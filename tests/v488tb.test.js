// Tempo und kein Netz (Lauf 3): Besetzungen, Netzausfall, Posterwand
const { start, fresh, check, finish } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}); const ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  // eigene Antworten für Besetzungen: 40 Leute über alle Titel verteilt. aus = kein Netz
  await ev(() => {
    window.zahl = 0; window.aus = false; const echt = window.fetch;
    window.fetch = async (u, o) => { const m = String(u?.url || u).match(/\/(movie|tv)\/(9\d{5})\/(credits|aggregate_credits)/); if (!m) return echt(u, o); zahl++; if (aus) throw new TypeError('Failed to fetch'); await new Promise(r => setTimeout(r, 5)); const id = +m[2]; return new Response(JSON.stringify({ id, cast: [0, 1, 2].map(i => ({ id: 7e6 + (id * (i + 1) + i) % 40, name: 'Person ' + (id * (i + 1) + i) % 40, profile_path: '/x.jpg' })), crew: [] })); };
    window.titel = n => { for (const k in seen) delete seen[k]; for (const k in watch) delete watch[k]; for (const k in castIdx) delete castIdx[k]; castCache.clear(); crHolt.clear(); fdOhne.clear(); for (let i = 0; i < n; i++) seen['movie:' + (900000 + i)] = { type: 'movie', id: 900000 + i, title: 'Titel ' + i, year: String(1970 + i % 50), date: 1970 + i % 50 + '-03-01', poster: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', rating: 1 + i % 5, seenAt: Date.now() - i * 864e5, genreIds: [18], minutes: 100, ctry: [] }; };
    state.opts.fdKino = false; state.opts.uniTips = false;
  });
  const leer = await ev(async () => { titel(30); aus = true; await openUniverse(); return [Object.keys(castIdx).length, $('#spStatus').textContent, !!$('[data-spa="uneu"]'), zahl]; });
  check('ohne Netz: nichts Leeres gemerkt, ehrlicher Satz, „Nochmal“', leer[0] === 0 && /ließ sich gerade nicht laden/.test(leer[1]) && leer[2], leer.join(' | '));
  check('ohne Netz: hört früh auf', leer[3] < 30, leer[3] + ' Anfragen bei 30 Titeln');
  await ev(() => { aus = false; $('[data-spa="uneu"]').click(); }); await p.waitForFunction(() => /^30\sTitel/.test($('#spStatus').textContent), null, { timeout: 12000 }).catch(async () => console.log(await ev(() => [$('#spStatus').textContent, !!uni, zahl, Object.keys(castIdx).length].join(' | '))));
  check('Netz wieder da: Verbindungen stehen', await ev(() => Object.values(castIdx).filter(c => c.length).length === 30 && SP.nodes.length > 5)); await zu();
  check('früher leer Gemerktes heilt', await ev(async () => { castIdx['movie:900001'] = []; castCache.delete('movie:900001');  crHolt.clear(); await openUniverse(); return castIdx['movie:900001'].length === 3; })); await zu();
  const fo = await ev(async () => { titel(30); aus = true; await openFaeden(); const a = [$('#fdDlg').innerText, !!$('#fdDlg [data-fd="heim"]')]; aus = false; $('#fdDlg [data-fd="heim"]').click(); return a; }); check('Filmfäden ohne Netz: sagt, woran es liegt', /ließen sich gerade nicht laden/.test(fo[0]) && fo[1]);
  await p.waitForFunction(() => FD.rows.length > 5, null, { timeout: 15000 }).catch(() => {}); check('Filmfäden: Nochmal zeichnet das Bild', await ev(() => FD.rows.length > 5)); await zu();
  // Filmfäden mit sehr vielen Titeln
  const v = await ev(async () => { titel(1500); const L = Object.keys(seen); L.slice(0, 1000).forEach((k, i) => { castIdx[k] = [[7e6 + i % 40, 'Person ' + i % 40, '/x.jpg', 0], [7e6 + (i * 7 + 3) % 40, 'Person ' + (i * 7 + 3) % 40, '/x.jpg', 0]]; }); saveCastIdx(); zahl = 0; await fdLoad(); return [Object.keys(store.get('su_castidx', {})).length, zahl]; });
  await w(600); check('Filmfäden, 1500 Titel: wartet auf höchstens zwölf neue', v[1] <= 12 && v[0] <= 1000, v.join(' | '));
  const voll = await ev(async () => { const nach = async () => { const vor = tbVor(), l = [...vor].filter(k => !castIdx[k]); await tbCast(l, 8); zahl = 0; return l.length; }; await nach(); const gesp = () => store.get('su_castidx', {}), n = Object.keys(gesp()).length; castIdx['movie:1'] = [[1, 'Fremd', null, 0]]; saveCastIdx(); await fdLoad(); return [n, Object.keys(gesp()).length, zahl, !gesp()['movie:1'], !!gesp()[Object.keys(seen)[0]]]; });
  check('voller Speicher: Fremdes fliegt raus, Eigenes bleibt, keine Dauerschleife', voll[0] === 1000 && voll[1] === 1000 && voll[2] === 0 && voll[3] && voll[4], voll.join(' | '));
  // Anfragen: nach drei Ausfällen kein zweiter Versuch mehr, nach einer Antwort wieder
  const netz = await ev(async () => { const echt = window.fetch; let n = 0, tot = true; window.fetch = async (u, o) => { if (!/3\/x\b/.test(String(u?.url || u))) return echt(u, o); n++; if (tot) throw new TypeError('Failed to fetch'); return new Response('{"ok":1}'); }; tbWeg = 3; await tmdb('/x').catch(() => {}); const a = n; tot = false; await tmdb('/x'); tot = true; n = 0; await tmdb('/x').catch(() => {}); window.fetch = echt; tbWeg = 0; return [a, n]; });
  check('Netz länger weg: ein Versuch, danach wieder zwei', netz.join() === '1,2', netz.join());
  check('langsames Netz: Hinweis unter „Lade …“', await ev(async () => { const T = window.setTimeout; let f; window.setTimeout = (g, t) => t === 8000 ? (f = g, 0) : T(g, t); state.view = 'discover'; setStatus('Lade …'); window.setTimeout = T; f(); const a = $('#status').innerText; setStatus('fertig'); return /Netz ist gerade langsam/.test(a) && $('#status').textContent === 'fertig'; }));
  // Posterwand
  await ev(() => { titel(600); state.opts.wallSort = 'year'; state.opts.wallCols = 4; state.opts.wallIn_seen = true; state.view = 'seen'; renderNav(); loadView(true); }); await w(1200);
  const wand = await ev(async () => { const g = $('#wallGrid'), E = () => [...g.querySelectorAll('.wp')], a = E().length, an = g.getAnimations({ subtree: true }).length, h0 = g.offsetHeight, r = E()[500].getBoundingClientRect(); $('[data-ws="az"]').click(); await new Promise(r => setTimeout(r, 100)); const bew = g.getAnimations({ subtree: true }).length; await new Promise(r => setTimeout(r, 900)); return [a, an, r.height / r.width, E().length, bew, E()[0].dataset.k, h0]; });
  check('Posterwand: alle da, unten steht nichts in Bewegung, Seitenverhältnis stimmt', wand[0] === 600 && wand[3] === 600 && wand[1] <= 122 && Math.abs(wand[2] - 1.5) < .05 && wand[4] > 0 && wand[4] < 120 && wand[5] === 'movie:900000', wand.join(' | '));
  await ev(() => { state.opts.wallIn_seen = false; for (const k in seen) delete seen[k]; });
  await browser.close(); finish(errors);
})();
