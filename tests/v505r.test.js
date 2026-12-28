// Rückmeldung zur Beta 4.77: Vibrationsmuster beim Antippen, Personen-Fenster, eigene Karten auf der Rückseite
const { start, check, finish } = require('./lib'); const OUT = process.env.OUT || __dirname + '/out';
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 603], ['movie', 2044], ['movie', 1813]] }), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), zu = () => ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  // Vibration: echte Berührung löst genau das eine Muster aus
  await ev(() => { window.VV = []; Object.defineProperty(navigator, 'vibrate', { value: x => { VV.push(JSON.stringify(x)); return true; }, configurable: true }); state.opts.haptics = true; state.opts.vbSt = 'normal'; openSettings('#secVib'); }); await w(700);
  check('Vibration ist ein eigener Punkt bei Aussehen, Muster gleich sichtbar', await ev(() => !!$('#secVib').closest('#grpLook') && !$('#secVib').closest('#secAnim') && $('#vibL [data-vib]').offsetHeight > 0 && /Tippe ein Muster an/.test($('#secVib .vibh').textContent)));
  const soll = await ev(() => Object.entries(VIB).map(([k, v]) => [k, JSON.stringify(v[4] || v[2])])), falsch = [];
  for (const [k, m] of soll) { await ev(() => { VV.length = 0; }); await p.locator(`[data-vib="${k}"]`).tap({ position: { x: 24, y: 16 } }); await w(140); const v = await ev(() => VV); if (v.length !== 1 || v[0] !== m) falsch.push(k + ':' + v.join('+')); }
  check('jedes Muster beim Antippen: genau das eigene, nichts danach', soll.length === 15 && !falsch.length, falsch.join(' '));
  check('Motor-Probe nur in der Beta', await ev(() => $('#vibP').hidden));
  await p.setViewportSize({ width: 360, height: 800 }); await ev(() => $('#vbSt').scrollIntoView({ block: 'start' })); await w(200); await p.screenshot({ path: OUT + '/v505r-vib.png' });
  check('Name liegt nicht unter dem Schalter', await ev(() => { const l = $$('#vibL .vbk'); return l.length === 15 && [...l].every(k => { const r = document.createRange(); r.selectNodeContents(k.querySelector('b')); const a = r.getBoundingClientRect(), s = k.querySelector('.vbz i').getBoundingClientRect(); return a.right <= s.left || a.bottom <= s.top; }); })); await zu();
  // Personen-Fenster
  await ev(() => openPerson(6384, true)); await p.waitForSelector('#personGrid .card', { timeout: 40000 }); await p.waitForFunction(() => personState.infos, null, { timeout: 40000 }); await w(400);
  for (const b of [360, 412]) {
    await p.setViewportSize({ width: b, height: 800 }); await w(200);
    const r = await ev(() => { const R = s => $('#credBody ' + s).getBoundingClientRect(), d = R('.dbody'), f = R('.folg'), k = [...document.querySelectorAll('#credBody .prow button')].map(x => x.getBoundingClientRect()); return { breit: f.width / d.width, rechts: d.right - f.right, folge: [f.bottom <= k[0].top, k[0].bottom <= R('#zdPers').top, R('#zdPers').bottom <= R('.ptit').top, R('.ptit').bottom <= R('.filters').top + 1, R('.filters').bottom <= R('#personGrid').top], n: k.length, zeile: k.every(x => Math.abs(x.top - k[0].top) < 2 && x.right <= innerWidth), tog: [...document.querySelectorAll('#credBody .filters label')].map(x => x.getBoundingClientRect().top) }; });
    check(`${b} px: Folgen klein am rechten Rand, darunter Kacheln, Lebenswerk, Titel`, r.breit > .2 && r.breit < .42 && r.rechts < 24 && r.folge.every(Boolean) && r.n >= 3 && r.zeile && r.tog.length === 2 && r.tog[0] === r.tog[1], JSON.stringify(r));
  }
  check('Lebenswerk ist offen', await ev(() => $('#zdPers .zdh').getAttribute('aria-expanded') === 'true'));
  const x0 = await ev(() => $('.folg').getBoundingClientRect().right); await p.click('.folg'); await w(400);
  check('Folgen schaltet und bleibt an der Stelle', await ev(() => !!follows.persons[6384] && $('.folg').getAttribute('aria-pressed') === 'true') && Math.abs(await ev(() => $('.folg').getBoundingClientRect().right) - x0) < 2); await p.click('.folg'); await w(200);
  await p.click('#credBody [data-cact="sort"]'); check('Sortierung schaltet um', await ev(() => personState.sort === 'new' && /neueste/.test($('#credBody [data-cact="sort"]').textContent)));
  await p.click('#credBody label:has([data-cact="alltoggle"])'); await w(300); check('🌐 und 🙈 bleiben und schalten', await ev(() => personState.all && $('[data-cact="alltoggle"]').dataset.e === '🌐' && $('[data-cact="unseentoggle"]').dataset.e === '🙈')); await zu();
  // Kartenrückseite: die andere eigene Karte
  await ev(() => cardCheck()); await p.waitForFunction(() => cardList().filter(c => c.pid === 6384).length > 1, null, { timeout: 40000 }).catch(() => {});
  const n = await ev(() => { cardShown = cardList().filter(c => c.pid === 6384).slice(0, 1); return cardList().filter(c => c.pid === 6384).length; }); check('mehrere eigene Karten der Person', n >= 2, String(n));
  await ev(() => openCard(0)); await w(600); await ev(() => $('#cBack [data-cbk="fehlt"]').click()); await w(300);
  check('eigene andere Karten stehen markiert in der Liste', await ev(n => { const l = [...$$('#cBack .cwy .hab')]; return l.length === n - 1 && l.every(x => x.textContent.includes('✓') && /\d{4}/.test(x.textContent)); }, n), await ev(() => [...$$('#cBack .cwy .hab')].map(x => x.textContent).join(' | ')));
  await ev(() => { $('#cFlip')?.click(); }); await w(900); await ev(() => $('#cBack .csec:has(.cdots)').scrollIntoView({ block: 'end' })); await w(200); await p.screenshot({ path: OUT + '/v505r-karte.png' });
  const alt = await ev(() => cardShown[cardCur].id), ziel = await ev(() => $('#cBack .hab button').dataset.cmeine); await ev(() => $('#cBack .hab button').click()); await w(500); check('Antippen öffnet diese Karte', await ev(() => cardShown[cardCur].id) === ziel && ziel !== alt); await zu();
  await ev(() => { state.view = 'watch'; renderNav(); }); check('Merkliste: Zeichen statt ▶', await ev(() => { const b = $('[data-lf="going"]'); return !!b?.querySelector('svg') && b.textContent.trim() === 'Angefangen'; }));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
