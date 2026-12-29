// 🧭 Kompass: jede Anleitung einmal ganz mitmachen, Wegweiser, Sprechblasen, Wisch-Hinweise, Beschriftung
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({});
  const ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), bis = (f, a, t = 20000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  await ev(() => openDialogs().forEach(d => d.close())); await bis(() => document.querySelector('#grid .card'));
  check('Kompass ist da, noch leer', await ev(() => gtSicht($('#btnKomp')) && gtFertig() === 0));
  await p.click('#btnKomp'); await bis(() => $('#kompDlg').open); const themen = await ev(() => [...document.querySelectorAll('[data-kt]')].map(b => b.dataset.kt)); check('elf Themen und die Wege', themen.length === 11 && await ev(() => document.querySelectorAll('[data-kw]').length > 12)); await p.screenshot({ path: OUT + '/komp-liste.png' }); await ev(() => $('#kompDlg').close());

  // jede Stelle echt antippen: Liegt etwas davor, scheitert der Klick
  const TUN = { '#grid .card': '#grid .card .poster', '#typeSeg': '#typeSeg [data-type="tv"]', '#dMyRate': '#dMyRate .stars span:nth-child(4)', '#grid .people': '#grid .people [data-pid]', '#spur': '#spur [data-sj="-1"]' };
  const schritt = async () => {
    const s = await ev(() => { const s = GT.th?.[2][GT.i]; return s && { i: GT.i, id: GT.id, el: s.el, bis: !!s.bis, z: [...document.querySelectorAll(s.el)].some(gtSicht), weg: GT.el.classList.contains('weg') }; }); if (!s) return false;
    if (s.weg) { await ev(() => { const d = topDialog(); (d.querySelector('[data-dclose], button.on, button'))?.click(); }); await w(500); return true; }
    if (!s.z) { await w(500); return true; } await w(450);
    if (!s.bis) await p.click('[data-gtw]', { timeout: 4000 });
    else if (s.el === '#searchBox') await p.fill('#search', 'matrix'); else if (s.el === '#peopleSearch') await p.fill('#peopleSearch', 'keanu'); else if (s.el.includes('data-nml')) await p.selectOption('#numMenu [data-nml]', 'GB');
    else if (s.el === '#credDlg .dback') { await bis(() => !/Lade …/.test($('#credBody').textContent), null, 9000); await w(300); const b = await p.locator(s.el).boundingBox(); await p.mouse.move(b.x + 15, b.y + 15); await p.mouse.down(); await w(700); await p.mouse.up(); }
    else await p.click((TUN[s.el] || s.el) + ' >> visible=true >> nth=0', { timeout: 5000 });
    await bis(i => !GT.th || GT.i !== i, s.i, 6000); return true;
  };
  const stand = () => ev(() => JSON.stringify([state.type, state.gsel, state.opts.land || '', Object.keys(watch).sort(), Object.keys(seen).sort(), Object.keys(progress).sort(), diary.length]));
  await ev(() => { state.type = 'tv'; state.gsel = { anime: 2 }; store.set('su_gsel', state.gsel); state.opts.land = 'JP'; saveOpts(); renderNav(); loadView(true); }); await w(800);
  for (const t of themen) {
    await ev(() => { state.pcards = false; state.proom = true; }); const vor = await stand();   // zuletzt bei den Erfolgen gewesen
    await ev(t => gtLos(t), t); let n = 0, f = ''; try { while (n++ < 40 && await schritt()); } catch (e) { f = e.message.split('\n')[0] + ' bei ' + await ev(() => GT.th?.[2][GT.i]?.el); }
    check(`Anleitung „${t}“ bis zum Ende`, !f && await ev(t => !GT.th && !!GTS.d[t], t), f || String(n)); if (f) await p.screenshot({ path: OUT + `/komp-fehler-${t}.png` }); await ev(() => { gtEnde(); openDialogs().forEach(d => d.close()); hideToast(); }); await w(700);
    const nach = await stand(); check(`„${t}“: danach alles wie vorher, auch die Filter`, nach === vor, vor + ' → ' + nach);
  }
  check('alles geschafft: Kompass bleibt, aber ruhig', await ev(() => { const b = $('#btnKomp'), s = getComputedStyle(b); return gtFertig() === 11 && gtSicht(b) && state.opts.komp !== false && b.classList.contains('ruhig') && s.boxShadow === 'none' && s.color === getComputedStyle($('#btnHelp')).color; })); await p.screenshot({ path: OUT + '/komp-ruhig.png', clip: { x: 0, y: 0, width: 412, height: 130 } });
  check('Versionsnummer in Akzentfarbe', await ev(() => { openHelp(); const v = document.querySelector('.vak'); const r = v && v.textContent === 'v' + VERSION && (() => { const x = document.createElement('i'); x.style.color = 'var(--accent)'; v.parentNode.append(x); const c = getComputedStyle(x).color; x.remove(); return c === getComputedStyle(v).color; })(); return !!r; })); await ev(() => document.querySelector('.vak').scrollIntoView({ block: 'center' })); await w(400); await p.screenshot({ path: OUT + '/komp-ver.png' });
  // Antippen: Akzentfarbe und Drehung, danach wieder ruhig. Kommt eine Anleitung dazu, leuchtet er wieder
  await ev(() => openDialogs().forEach(d => d.close())); await w(300); await p.click('#btnKomp'); check('gedrückt: dreht sich in Akzentfarbe', await ev(() => { const b = $('#btnKomp'); return b.classList.contains('an') && getComputedStyle(b.querySelector('.zi')).animationName === 'kompan' && getComputedStyle(b).boxShadow !== 'none'; })); await bis(() => $('#kompDlg').open); await ev(() => $('#kompDlg').close()); check('ausblenden geht nur in ⚙', await ev(() => !/ausblenden/.test($('#kompBody').textContent))); check('danach wieder ruhig', await bis(() => !$('#btnKomp').classList.contains('an') && getComputedStyle($('#btnKomp')).boxShadow === 'none'));
  const uw = await ev(() => { const t = GTS.d.ul; delete GTS.d.ul; GTS.alleK = GTS.alleK.filter(k => k !== 'ul'); kompMal(); kompAuf(); const b = $('#btnKomp'), r = [!b.classList.contains('ruhig'), parseFloat(b.style.getPropertyValue('--p')), [...document.querySelectorAll('.ktneu')].map(x => x.closest('[data-kt]').dataset.kt).join(), !GTS.alle]; return r; }); await w(500); await p.screenshot({ path: OUT + '/komp-neu.png' }); check('neue Anleitung: leuchtet, 91 %, „neu“ in der Liste', uw[0] && Math.round(uw[1]) === 91 && uw[2] === 'ul' && uw[3], uw.join()); await ev(() => { document.querySelector('[data-km]').scrollIntoView({ block: 'center' }); }); await w(300); await p.screenshot({ path: OUT + '/komp-mit.png' }); await ev(() => { GTS.d.ul = 1; GTS.alle = 1; gtSpeich(); $('#kompDlg').close(); kompMal(); }); await w(300);
  await ev(() => { $('#optKomp').click(); }); await w(400); check('in ⚙ ausblendbar', await ev(() => $('#btnKomp').hidden)); await ev(() => { $('#optKomp').click(); }); await w(400); check('in ⚙ wieder einschaltbar', await ev(() => gtSicht($('#btnKomp'))));

  // mittendrin abgebrochen: Übungstitel ist wieder weg, mit ↶ bleibt er
  await ev(() => { hideToast(); gtLos('rund'); }); for (let i = 0; i < 5; i++) await schritt(); const mitte = await ev(() => Object.keys(watch).length); await ev(() => { gtEnde(); openDialogs().forEach(d => d.close()); }); await bis(() => toastDa() && /Nur geübt/.test($('#toast').textContent)); const weg = await ev(() => Object.keys(watch).length); await ev(() => $('#toast').click()); await w(300); check('Übung abgebrochen: Titel wieder weg, ↶ behält ihn', mitte > weg && await ev(() => Object.keys(watch).length) === mitte, mitte + '/' + weg); await ev(() => { for (const k in watch) if (Date.now() - watch[k].added < 6e4) delete watch[k]; saveWatch(); hideToast(); filterWeg(); hideToast(); }); await w(500);

  // Filterfenster: ✕ einzeln, 🗑 alles
  await ev(() => { state.opts.land = 'GB'; state.opts.yearN = 0; saveOpts(); renderNav(); numMenu(); }); await p.click('[data-nmv="year:2010"]'); await p.click('[data-nmv="rt:45"]'); await w(200); check('✕ an Land, Jahr und Laufzeit', await ev(() => [...document.querySelectorAll('[data-nmx]')].map(b => b.dataset.nmx).join() === 'land,year,rt')); await p.screenshot({ path: OUT + '/komp-filter.png' });
  await p.click('[data-nmx="year"]'); check('✕ nimmt nur das Jahr weg', await ev(() => landV() === 'GB' && numActive() && !document.querySelector('[data-nmx="year"]') && !!document.querySelector('[data-nmx="rt"]'))); await p.click('[data-nmr]'); await w(300); check('Alle Filter zurücksetzen', await ev(() => !numActive() && !landV() && !document.querySelector('[data-nmx]'))); await ev(() => { $('#numMenu').hidden = true; hideToast(); });

  // Merkliste: Kalender gleich nach „Alle“, Nutzerlisten auch ohne Liste
  await ev(() => { state.view = 'watch'; state.opts.watchFilter = 'all'; renderNav(); loadView(true); }); check('Reihenfolge in der Merkliste', await ev(() => [...document.querySelectorAll('#listChips [data-lf]')].slice(0, 4).map(b => b.dataset.lf).join() === '__qa,all,__cal,ul')); await p.click('[data-lf="ul"]'); await w(400); check('leer: Knopf zeigt, wo es Listen gibt', await ev(() => !!document.querySelector('[data-leer="ulweg"]'))); await p.screenshot({ path: OUT + '/komp-ul.png' }); await p.click('[data-leer="ulweg"]'); await w(300); check('und startet die Anleitung', await ev(() => GT.id === 'ul')); await ev(() => { gtEnde(); state.opts.watchFilter = 'all'; saveOpts(); });

  // Sichern: Hinweis zum Schlüssel, Erinnerung an zwei Stellen gleich
  await ev(() => openSettings('#secBackup')); await w(600); await ev(() => { $('#bkKeys').click(); $('#bkErin').click(); }); check('Schlüssel-Hinweis, Erinnerung gleich in 🔔', await ev(() => !$('#bkKeyT').hidden && $('#bkErin').checked === $('#nBackup').checked && state.opts.notify.backup === $('#bkErin').checked)); await p.screenshot({ path: OUT + '/komp-sich.png' }); await ev(() => { $('#bkKeys').click(); $('#bkErin').click(); $('#settings').close(); }); await w(300);

  // Würfel-Menü: jeder Kasten ganz im Rahmen
  await ev(() => gtLos('rnd')); await w(500); await p.click('#btnRandom'); const ganz = []; for (let i = 0; i < 3; i++) { await w(1000); ganz.push(await ev(() => { const a = GT.el.querySelector('.gtr').getBoundingClientRect(), b = [...document.querySelectorAll(GT.th[2][GT.i].el)][0].getBoundingClientRect(), t = GT.el.querySelector('.gtb').getBoundingClientRect(); return a.top <= b.top + 1 && a.bottom >= Math.min(b.bottom, innerHeight - 5) - 1 && (t.bottom <= a.top + 1 || t.top >= a.bottom - 1); })); await p.click('[data-gtw]'); } check('Würfel-Menü: jeder Bereich ganz im Rahmen', ganz.length === 3 && ganz.every(Boolean), ganz.join()); await ev(() => { openDialogs().forEach(d => d.close()); hideToast(); }); await w(500);

  // Beenden nur durch Halten, daneben tippen tut nichts
  await ev(() => gtLos('land')); await w(700); await p.mouse.click(200, 700); await w(300); check('daneben tippen öffnet nichts', await ev(() => !!GT.th && !topDialog()));
  const b = await p.locator('.gth').boundingBox(); await p.mouse.click(b.x + 20, b.y + 12); await w(300); check('kurz tippen beendet nicht', await ev(() => !!GT.th)); await p.mouse.move(b.x + 20, b.y + 12); await p.mouse.down(); await w(1150); await p.mouse.up(); check('gedrückt halten beendet', await ev(() => !GT.th && !document.querySelector('.gtr')));

  // Wege: alle Stellen gibt es wirklich
  const wege = await ev(() => WEGE().filter(gtSichtbar).map(f => f[0])), aus = [];
  check('Würfel-Wege beginnen beim Würfel', await ev(() => { const l = WEGE().filter(f => f[3] && gtSichtbar(f)); return l.length > 5 && l.every(f => { wegZeig(f[0]); const ok = GT.th[2][0].el === '#btnRandom' && GT.th[2].length < 3; gtEnde(); return ok; }); }));
  for (const k of wege) { await ev(k => wegZeig(k), k); let n = 0; try { while (n++ < 25 && await schritt()); } catch (e) { aus.push(k + ': ' + e.message.split('\n')[0]); } if (await ev(() => !!GT.th)) { aus.push(k + ' ' + await ev(() => [GT.i, GT.el.className, topDialog()?.id, state.view, document.querySelectorAll('#decideDlg [data-dec="duel"]').length, $('#toast').textContent].join())); await p.screenshot({ path: OUT + '/komp-duel.png' }); } await ev(() => { gtEnde(); openDialogs().forEach(d => d.close()); }); await w(200); }
  check(`alle ${wege.length} Wege führen ans Ziel`, wege.length > 12 && !aus.length, aus.join(' | '));

  // Reiter: neue Reihenfolge, halten und ziehen mit echtem Finger
  await p.reload(); await bis(() => document.querySelector('#grid .card')); await ev(() => { openDialogs().forEach(d => d.close()); hideToast(); }); await w(600);
  check('Merkliste und Gesehen neben Entdecken', await ev(() => tabIst().slice(0, 5).join() === 'discover,watch,seen,more,people'), await ev(() => tabIst().join()));
  const cdp = await p.context().newCDPSession(p), fin = (t, x, y) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: t === 'touchEnd' ? [] : [{ x, y }] }), mit = q => ev(q => { const r = $(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q);
  const zieh = async (von, nach) => { const [a, y] = await mit(von), [b] = await mit(nach); await fin('touchStart', a, y); await w(750); for (let i = 1; i <= 12; i++) { await fin('touchMove', a + (b - a) * i / 12, y); await w(25); } await p.screenshot({ path: OUT + '/komp-zieh.png' }); await fin('touchEnd'); await w(500); };
  const v0 = await ev(() => state.view); await zieh('#tabs [data-view="seen"]', '#tabs [data-view="discover"]');
  check('Gesehen nach ganz vorn gezogen', await ev(() => tabIst()[0] === 'seen' && state.opts.tabO?.[0] === 'seen'), await ev(() => tabIst().join())); check('Ziehen öffnet keinen Reiter', await ev(() => state.view) === v0);
  await p.reload(); await bis(() => document.querySelector('#grid .card')); check('Reihenfolge bleibt nach dem Neuladen', await ev(() => tabIst()[0] === 'seen')); await ev(() => { openDialogs().forEach(d => d.close()); hideToast(); }); await p.click('#tabs [data-view="watch"]'); await w(300); check('Reiter lassen sich danach normal antippen', await ev(() => state.view === 'watch'));
  const [hx, hy] = await mit('#tabs [data-view="watch"]'); await fin('touchStart', hx, hy); await w(750); await fin('touchEnd'); check('nur halten erklärt den Reiter', await ev(() => toastDa() && /verschiebt/.test($('#toast').textContent)));
  await ev(() => { hideToast(); $('#tabStd').click(); hideToast(); }); check('⚙ stellt die Reihenfolge zurück', await ev(() => tabIst()[0] === 'discover' && !state.opts.tabO)); await ev(() => { state.view = 'discover'; renderNav(); loadView(true); }); await bis(() => document.querySelector('#grid .card'));

  // Beschriftung: nichts ragt heraus oder liegt übereinander
  await ev(() => { state.type = 'all'; setMode('lab'); hideToast(); });
  for (const b of [360, 384, 412, 430]) { await p.setViewportSize({ width: b, height: 800 }); await w(350); const x = await ev(() => { const l = [...document.querySelectorAll('.hbtns .lbt, .frow [data-lb]')].filter(gtSicht).map(e => e.getBoundingClientRect()); const f = [...document.querySelectorAll('.frow > *')].map(e => (e.matches('.lbw') ? e.firstElementChild : e).getBoundingClientRect()); return { n: l.length, breit: document.documentElement.scrollWidth, re: Math.max(...f.map(r => r.right)), h: $('header h1').scrollWidth <= $('header h1').clientWidth + 1 }; }); check(`beschriftet, ${b} breit: alles im Bild`, x.n >= 9 && x.breit <= b && x.re <= b && x.h, JSON.stringify(x)); }
  await p.setViewportSize({ width: 412, height: 839 }); await p.screenshot({ path: OUT + '/komp-beschriftet.png' }); await ev(() => { setMode('normal'); hideToast(); });

  // Neulinge: Wisch-Hinweis, Sprechblase am Stern, Wegfrage. Wer schon Titel hat, bekommt nichts
  check('mit Test-Kennzeichen keine Hinweise', await ev(() => !neuling() && !document.querySelector('.wih')));
  await ev(() => { delete GTS.aus; Object.keys(watch).forEach(k => delete watch[k]); Object.keys(seen).forEach(k => delete seen[k]); GTS.b = {}; GTS.w = {}; gtSpeich(); state.view = 'discover'; renderNav(); $('#tabs').scrollLeft = 0; scrollTo(0, 0); }).catch(e => check('Vorbereitung', false, e.message));
  check('Wisch-Hinweis erscheint', await bis(() => document.querySelector('.wih'))); await p.screenshot({ path: OUT + '/komp-wisch.png' }); await ev(() => { $('#tabs').scrollLeft = 60; }); check('und geht beim Wischen weg', await bis(() => !document.querySelector('.wih')) && await ev(() => GTS.w.tabs === 2));
  await ev(() => { openDetail('movie', 603); }); check('Stern fragt „Möchtest du mich merken?“', await bis(() => toastDa() && /merken/.test($('#toast').textContent) && $('#toast').classList.contains('at'))); await p.screenshot({ path: OUT + '/komp-stern.png' }); await ev(() => $('#detail').close()); await w(500);
  await ev(() => { hideToast(); GO_FN.cal(); wegFrage('cal'); }); check('Wegfrage beim ersten Kalender', await bis(() => document.querySelector('[data-wj]'))); await p.screenshot({ path: OUT + '/komp-weg.png' }); await p.click('[data-wj]'); await w(600); check('zeigt den Weg über die Merkliste', await ev(() => GT.id === 'weg' && !$('#calDlg').open)); await ev(() => gtEnde());
  await ev(() => wegFrage('cal')); await w(1700); check('fragt nur einmal', await ev(() => !document.querySelector('[data-wj]')));
  await ev(() => { for (let i = 0; i < 12; i++) watch['movie:' + i] = { type: 'movie', id: i, title: 'x' }; }); check('mit zwölf Titeln kein Neuling mehr', await ev(() => !neuling()));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e); process.exit(1); });
