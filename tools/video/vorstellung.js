// Vorstellungs-Video der App (rund 100 s): echte Titel, aber erfundene Merkliste und Sterne
module.exports = {
  name: 'vorstellung',
  seed: async () => {
    localStorage.su_newscheck = String(Date.now());
    const L = 'm27205 5 m603 5 m680 5 m155 5 m278 5 m238 5 m13 4 m550 4 m120 5 m121 5 m122 5 m129 5 m128 5 m8392 4 m4935 4 m10515 4 m16859 4 m157336 5 m1124 5 m49026 4 m272 4 m374720 4 m872585 5 m577922 3 m68718 4 m16869 4 m24 4 m106646 4 m64690 4 m335984 5 m78 5 m329 4 m85 4 m857 5 m424 5 m578 4 m601 4 m348 5 m679 4 m62 4 m496243 5 m670 4 m244786 5 m313369 4 m76341 4 m120467 5 m1396t 5 m1399t 4 m66732t 5 m1668t 4'.split(' '), t0 = Date.now();
    await pool(L.map((x, i) => [x, i]).filter(([, i]) => !(i % 2)), 6, async ([x, i]) => {
      const t = x.endsWith('t') ? 'tv' : 'movie', id = parseInt(x.slice(1)), d = await titleDetails(t, id).catch(() => null); if (!d) return;
      seen[t + ':' + id] = { ...record(norm(d, t)), ...statsInfo(t, d), seenAt: t0 - i * 9 * 864e5, rating: +L[i + 1] };
    });
    for (const id of [438631, 693134, 11, 105, 14160, 694, 807]) { const d = await titleDetails('movie', id); watch['movie:' + id] = { ...record(norm(d, 'movie')), added: t0 - id }; }
    saveSeen(); saveWatch(); Object.keys(window.achv || {}).length;
  },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 });
    const heim = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); state.view = 'discover'; renderNav(); loadView(true); }); await w(700); };
    const ruhig = () => p.addStyleTag({ content: '#toast{display:none!important}' });   // keine Erfolgs-Meldungen im Bild
    // 1 · Szenen-Strom
    await step('strom', async (cut, ende) => { await ruhig();
      await ev(() => { state.opts.strmFly = true; state.opts.strmAll = true; saveOpts(); openStrm(); }); await da(() => document.querySelectorAll('#strmFly > img').length > 5); await w(7000);
      await cap('🌫 Was schaue ich heute? Szenen statt Listen'); cut(); await w(3200); await ev(() => { const l = [...document.querySelectorAll('#strmFly > img')].filter(x => { const q = x.getBoundingClientRect(); return q.left > 0 && q.right < innerWidth + 60; }).sort((a, b) => b.width - a.width); if (l[0]) flyPick(l[0]); }); await w(1500); await ev(() => strmReveal(ST.pick)); await w(2200); ende(); await heim();
    });
    // 2 · Film
    await step('film', async (cut, ende) => { await ruhig();
      await ev(async () => { studios.splice(0); const c = await tmdb('/company/9996'); studios.push({ kind: 'company', id: 9996, name: c.name, logo: c.logo_path }); }); await ev(() => openDetail('movie', 27205)); await da(() => detailKey === 'movie:27205' && document.querySelector('#dProvLinks') && document.querySelector('#dPin .stp')); await w(2500); await cap('Ein Film: Wo läuft er, was steckt dahinter?'); cut(); await w(2000);
      await ev(() => { const d = [...document.querySelectorAll('#detailBody details')].find(x => /Mehr zum Titel/.test(x.querySelector('summary').textContent)); d.open = true; setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150); }); await cap('Studio, Kosten und Einnahmen'); await w(4900); ende(); await heim();
    });
    // 3 · Ensemble → Sonnensystem
    await step('ensemble', async (cut, ende) => { await ruhig();
      await ev(() => openDetail('movie', 49026)); await da(() => detailKey === 'movie:49026' && document.querySelector('[data-act="ensemble"]')); await w(900);
      await ev(() => $('#detailBody [data-act="ensemble"]').click()); await da(() => document.querySelectorAll('#ensBody [data-pid]').length > 5); await cap('🎯 Woher kenne ich die alle?'); cut(); await w(2600); await cap('Lange drücken: daher kennst du sie'); await h.hold('#ensBody .person1', 750); await w(3900); ende(); await heim();
    });
    await step('sonne', async (cut, ende) => { await ruhig();
      await ev(() => openSolar({ kind: 'person', id: 525, name: 'Christopher Nolan', img: '/xuAIuYSmsUzKlUMBFGVZaWsY3DZ.jpg' })); await da(() => SP?.nodes?.length > 8); await w(2500); await cap('☀ Christopher Nolan als Sonnensystem'); cut(); await w(5600); ende(); await heim();
    });
    // 4 · Pfad mit Türen
    await step('pfad', async (cut, ende) => { await ruhig();
      await ev(() => openPath({ kind: 't', type: 'movie', id: 335984, title: 'Blade Runner 2049', poster: itemCache.get('movie:335984')?.poster || seen['movie:335984']?.poster || null })); await da(() => document.querySelectorAll('#pathDoors button').length > 2); await w(1800);
      await cap('🧵 Von Film zu Film, durch die Kamera-Tür'); cut(); await w(1700); await tap('#pathDoors button'); await da(() => path.trail.length === 2 && path.trail[1].kids && !path.busy); await w(2600);
      await ev(() => { const c = path.trail[1].kids[0]; return pathStep(SP.byId.get('t:' + keyOf(c.type, c.id))); }); await w(2600); ende(); await heim();
    });
    // 5 · Spur-Leiste
    await step('spur', async (cut, ende) => { await ruhig();
      await ev(() => { [27205, 603, 157336].forEach(i => detailCache.get('movie:' + i)); return openDetail('movie', 27205); }); await da(() => detailKey === 'movie:27205' && document.querySelector('#dProvLinks')); await w(700);
      await ev(() => openPerson(6193)); await da(() => $('#credDlg').open && document.querySelectorAll('#credDlg .card').length > 3); await w(700);
      await ev(() => openDetail('movie', 281957)); await da(() => detailKey === 'movie:281957' && document.querySelector('#dProvLinks')); await w(700);
      await ev(() => openPerson(2524)); await da(() => document.querySelectorAll('#credDlg .card').length > 3); await w(900);
      await cap('Verlaufen? Lange auf ← drücken'); cut(); await w(1200); await h.hold('#credDlg .dback', 900); await w(2300); await cap('Zurück zu jeder Station, dort weitermachen'); await tap('#spur [data-sj="0"]'); await da(() => detailKey === 'movie:27205'); await w(2300); ende(); await heim();
    });
    // 6 · Schritte
    await step('schritte', async (cut, ende) => { await ruhig();
      await ev(() => openHop()); await w(500); await ev(async () => { const g = async (X, id) => { const d = await tmdb('/person/' + id, { language: LANG }); hopSet(X, hopNode({ ...d, type: 'person' })); }; await g('A', 608); await g('B', 6193); });
      await cap('👣 Wie viele Schritte? Studio Ghibli → DiCaprio'); await w(500); await ev(() => $('#hopGo').click()); await da(() => document.querySelector('#hopOut .hopres')); cut(); await w(1500); await ev(() => $('#hopOut').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(4900); ende(); await heim();
    });
    // 7 · Zeitstrahl
    await step('zeit', async (cut, ende) => { await ruhig();
      await ev(async () => { state.opts.ztV = 'h'; await openZeit(); $('#ztS').scrollLeft = 30 * 24; }); await w(1800); await cap('🕰 Wann spielt der Film?'); cut(); await w(900);
      await ev(async () => { const S = $('#ztS'), z = ZT.st.findIndex(s => s.l.some(r => r[1] === 78)) * 24, a = S.scrollLeft, t0 = performance.now(); await new Promise(f => { const g = t => { const x = Math.min(1, (t - t0) / 5200), e = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2; S.scrollLeft = a + (z - a) * e; x < 1 ? requestAnimationFrame(g) : f(); }; requestAnimationFrame(g); }); });
      await w(500); await ev(() => { const i = ZT.st[ZT.i].l.findIndex(r => r[1] === 78); if (i >= 0) ztGross(i); }); await cap('So stellte man sich 1982 das Jahr 2019 vor'); await w(3000);
      await ev(async () => { const S = $('#ztS'); S.scrollTo({ left: S.scrollWidth, behavior: 'smooth' }); }); await cap('… bis weit in die Zukunft'); await w(2600); ende(); await heim();
    });
    // 8 · Alchemie, Handschrift
    await step('alchemie', async (cut, ende) => { await ruhig();
      await ev(() => { state.opts.alchAnim = false; state.opts.alchAll = true; state.opts.alchKw = true; saveOpts(); AL.a = { type: 'movie', id: 603, title: 'Matrix', poster: seen['movie:603']?.poster }; AL.b = null; openAlch({ type: 'movie', id: 616, title: 'Last Samurai', poster: null }); });
      await da(() => document.querySelectorAll('#alOut .alwhy').length > 2); await w(900); await cap('⚗️ Zwei Filme mischen, Neues finden'); cut(); await w(1600); await ev(() => $('#alOut').scrollIntoView({ behavior: 'smooth', block: 'start' })); await w(4100); ende(); await heim();
    });
    await step('hand', async (cut, ende) => { await ruhig(); await ev(() => openHand()); await da(() => HD.rows && document.querySelector('#handBody .hand')); await w(900); await cap('🖋 Wer steckt hinter deinen Lieblingsfilmen?'); cut(); await w(4900); ende(); await heim(); });
    // 9 · schnelle Schnitte
    await step('welt', async (cut, ende) => { await ruhig(); await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await da(() => [...document.querySelectorAll('h3')].some(x => /Filmwelt/.test(x.textContent))); await w(2500); await ev(() => [...document.querySelectorAll('h3')].find(x => /Filmwelt/.test(x.textContent)).scrollIntoView({ block: 'start' })); await ev(() => scrollBy(0, -90)); await w(900); await cap('🌍 Deine Filmwelt'); cut(); await w(3800); ende(); await heim(); });
    await step('karten', async (cut, ende) => { await ruhig(); await ev(() => { state.view = 'people'; state.pcards = true; cardOpt.own = true; renderNav(); loadView(true); }); await w(7000); await cap('🃏 Sammelkarten zu jeder Rolle'); cut(); await w(900); await ev(() => scrollTo({ top: 620, behavior: 'smooth' })); await w(3300); ende(); await heim(); });
    await step('uni', async (cut, ende) => { await ruhig(); await ev(() => openUniverse()); await w(5000); await cap('🌌 Dein Film-Universum'); cut(); await w(4300); ende(); await heim(); });
    // 10 · Abspann: Hilfe und Verlauf
    await step('hilfe', async (cut, ende) => { await ruhig();
      await w(400); await cap('ⓘ Alles erklärt und durchsuchbar'); cut(); await w(600); await tap('#btnHelp'); await w(900); await ev(() => { const d = [...document.querySelectorAll('.helpsec')].find(x => /Alles auf einen Blick/.test(x.textContent)); d.open = true; d.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); await w(1200);
      await p.locator('#goQ').pressSequentially('zeit', { delay: 140 }); await w(1700); ende(); await heim();
    });
    await step('verlauf', async (cut, ende) => { await ruhig();
      await ev(() => openHelp()); await w(700); await ev(() => { const S = [...document.querySelectorAll('.helpsec')], d = S.find(x => /Was ist neu/.test(x.querySelector('summary').textContent)); S.forEach(x => { x.open = x === d; }); d.querySelectorAll('details').forEach(x => { x.open = true; }); }); await w(900);
      await ev(() => { const S = [...document.querySelectorAll('.helpsec')].find(x => /Was ist neu/.test(x.querySelector('summary').textContent)); let b = S.parentElement; while (b && b.scrollHeight <= b.clientHeight + 4) b = b.parentElement; window._b = b; window._o = S.offsetTop; b.scrollTop = Math.max(0, S.getBoundingClientRect().bottom - b.getBoundingClientRect().top + b.scrollTop - b.clientHeight); }); await w(500);
      await cap('Von Version 1 bis heute'); cut(); await w(700);
      await ev(async () => { const b = window._b, S = [...document.querySelectorAll('.helpsec')].find(x => /Was ist neu/.test(x.querySelector('summary').textContent)), a = b.scrollTop, z = Math.max(0, S.getBoundingClientRect().top - b.getBoundingClientRect().top + b.scrollTop - 60), t0 = performance.now(); await new Promise(f => { const g = t => { const x = Math.min(1, (t - t0) / 8500), e = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2; b.scrollTop = a + (z - a) * e; x < 1 ? requestAnimationFrame(g) : f(); }; requestAnimationFrame(g); }); }); await w(1600);
    });
  },
};
