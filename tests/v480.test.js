// Titel-Fenster unten: gezeichnete Zeichen, neue Reiter-Zeile, Kosten als Balken, „Vom Kino nach Hause“
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v480-${n}.png`) }), wart = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).then(() => true, () => false);
  const auf = async (t, id) => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(200); await ev(([t, id]) => openDetail(t, id), [t, id]); await wart(k => detailKey === k && $('#dTabs') && detailCache.get(k), t + ':' + id); await w(1300); };
  const runter = () => ev(() => { const s = $('#detail').scrollHeight > $('#detail').clientHeight + 2 ? $('#detail') : $('#detail .dlg') || $('#detail'); $('#dTabs').scrollIntoView({ block: 'start' }); s.scrollTop -= 70; });
  await wart(() => state.groups.length > 20);
  for (const b of [360, 412]) {
    await p.setViewportSize({ width: b, height: b === 360 ? 740 : 838 }); await auf('tv', 60059); await ev(() => dTabAuf('e')); await runter(); await w(300);
    check(`${b}: Reiter und Knöpfe ohne Emojis`, await ev(() => !/\p{Emoji_Presentation}/u.test($('#dTabs').textContent + $('#dEntd').textContent)), await ev(() => $('#dTabs').textContent + '|' + $('#dEntd').textContent));
    check(`${b}: vier gleich breite Reiter, eine Zeile`, await ev(() => { const r = [...$$('#dTabs button')].filter(x => !x.hidden).map(x => x.getBoundingClientRect()); return r.length === 4 && Math.max(...r.map(x => x.width)) - Math.min(...r.map(x => x.width)) < 2 && new Set(r.map(x => Math.round(x.top))).size === 1 && [...$$('#dTabs span')].every(x => x.scrollWidth <= x.clientWidth + 1 || !x.clientWidth); }));
    check(`${b}: Knöpfe in Zweierreihen, einzeilig, nichts ragt heraus`, await ev(() => { const l = [...$$('#dEntd button.coll')].filter(x => x.offsetWidth); return l.length >= 6 && l.every(x => x.scrollWidth <= x.clientWidth + 1 && x.offsetHeight < 60 && x.querySelector('.zi, .zb') && x.querySelector('span').getBoundingClientRect().right <= x.getBoundingClientRect().right - 3) && Math.abs(l[0].getBoundingClientRect().top - l[1].getBoundingClientRect().top) < 2; }), await ev(() => [...$$('#dEntd button.coll')].map(x => x.textContent.trim() + ' ' + x.scrollWidth + '/' + x.clientWidth + '/' + x.offsetHeight).join(' | ')));
    await shot('entdecken-' + b);
    for (const t of ['r', 'i', 'm']) { await p.click(`[data-dtab="${t}"]`); await w(700); check(`${b}: Reiter ${t} passt in die Breite`, await ev(() => $('#detail').scrollWidth <= innerWidth + 1 && [...$$('#dPanes button, #dPanes summary, #dPanes .mk')].filter(x => x.offsetWidth).every(x => x.closest('.crow, .recrow, #collBox, .hrow') || x.getBoundingClientRect().right <= innerWidth + 1))); if (b === 360) await shot('serie-' + t); }
  }
  // Kosten: Gewinn, Verlust, nur eine Zahl
  const geld = id => ev(async id => geldBild(await titleDetails('movie', id)), id);
  const g = await geld(157336), v = await geld(615777); check('Gewinn: grün, mit Vielfachem', /--gf:var\(--good\)/.test(g) && /-Fache der Kosten/.test(g)); check('Verlust: rot, mit Fehlbetrag', /--gf:var\(--bad\)/.test(v) && /weniger als gekostet/.test(v), v.replace(/<[^>]+>/g, ' ').slice(0, 200));
  check('Nur eine Zahl: kein Balken, kein Urteil', await ev(() => { const x = geldBild({ budget: 5e6, revenue: 0 }); return !/gdb|gdu/.test(x) && /nicht eingetragen/.test(x); }));
  // Vom Kino nach Hause
  const D = l => ev(l => kinoWeg({ release_date: '2023-01-19', release_dates: { results: [{ iso_3166_1: 'DE', release_dates: l.map(([type, t]) => ({ type, release_date: t + 'T00:00:00.000Z' })) }] } }), l);
  check('Kino nach Hause: Tage stimmen', /19\.0?1\.2023[\s\S]*nach 60 Tagen[\s\S]*nach 77 Tagen/.test(await D([[3, '2023-01-19'], [4, '2023-03-20'], [5, '2023-04-06']])), (await D([[3, '2023-01-19'], [4, '2023-03-20'], [5, '2023-04-06']])).replace(/<[^>]+>/g, ' '));
  check('Ohne Heimkino-Termin nichts', await D([[3, '2023-01-19']]) === ''); check('Wiederaufführung nach Jahren zählt nicht', await D([[3, '2029-01-19'], [4, '2029-03-01']]) === ''); check('Blu-ray vor der Kino-Neuauflage fällt weg', await D([[3, '2023-01-19'], [5, '2020-01-01']]) === '');
  await p.setViewportSize({ width: 360, height: 740 }); await auf('movie', 615777); await ev(() => dTabAuf('m')); await ev(() => { $('#dMx').open = true; }); await wart(() => $('#dMx .gdb')); await runter(); await w(500); await shot('mehr-verlust');
  await auf('movie', 157336); await ev(() => dTabAuf('m')); await ev(() => { $('#dMx').open = true; }); await wart(() => $('#dMx .gdb')); await runter(); await w(500); await shot('mehr-gewinn');
  await auf('movie', 120); await ev(() => dTabAuf('r')); await w(1200); await runter(); await shot('reihe');
  // Funde der Code-Prüfung
  await auf('movie', 157336); await ev(() => { state.opts.rndTime = -1; openRandom(); rndBisJetzt = (d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'))(new Date(Date.now() - 6e5)); return rollDice(); }); await w(900);
  check('Vergangene Uhrzeit: Uhr zeigt „vorbei“', await ev(() => !fx('uhr') || /vorbei/.test($('#rndUhr').textContent)), await ev(() => $('#rndUhr').textContent + '|' + $('#rndBisN').textContent)); await ev(() => { state.opts.rndTime = 0; $('#rndDlg').close(); $('#detail').close(); });
  const E = await ev(async () => { const N = state.groups.find(g => /^Netflix/.test(g.name)), D = state.groups.find(g => /^Disney/.test(g.name)); state.selected = [...new Set([...state.selected, ...N.ids, ...D.ids])]; aboSync(true); const L = aboLade(), alt = L.splice(0); L.push({ i: 'n', k: N.key, n: N.name, l: '', von: '2026-01-01', bis: '', ab: '2026-01-01' }, { i: 'd', k: D.key, n: D.name, l: '', von: '2026-01-01', bis: aboTagPlus(today(), -5), ab: '2026-01-01', hb: 1 });
    watch['movie:120'] = { type: 'movie', id: 120, title: 'Test' }; providerCache.set('movie:120', { ids: [...(N.ids || []), ...(D.ids || [])] }); const g = gkeys(providerCache.get('movie:120').ids), R = await aboEndDaten(L[0]); L.splice(0, 9, ...alt); return { beide: g.includes(N.key) && g.includes(D.key), nur: R.nur.some(x => x.k === 'movie:120') }; });
  check('Endspurt: beendeter Dienst zählt nicht als „anderer“', E.beide && E.nur, JSON.stringify(E));
  check('Endspurt offline: keine falsche Entwarnung', await ev(() => { const t = aboEndHTML({ n: 'Netflix' }, { nur: [], auch: 0, fehlt: 3 }); return !/nichts offen/.test(t) && /nicht vollständig/.test(t); }));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
