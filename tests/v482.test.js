// Filmabend-Rad schlicht, Nebelkarte in einer Farbe, Szenen-Strom mit Leiste am Daumen und Halten-Geste
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a), w = t => p.waitForTimeout(t), shot = n => p.screenshot({ path: path.join(OUT, `v482-${n}.png`) }), wart = (f, a, t = 20000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const EMO = /\p{Emoji_Presentation}|\u{1F3F7}|\u{1F5FA}/u.source, zu = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(400); };
  await ev(async () => { for (const id of [157336, 27205, 13, 120, 129, 680, 155, 496243, 414906, 346698, 872585, 329865]) { const r = norm(await tmdb('/movie/' + id, { language: LANG }), 'movie'); watch['movie:' + id] = { ...record(r), added: Date.now() }; } saveWatch(); state.opts.fx_confetti = false; });
  for (const b of [360, 412]) {
    await p.setViewportSize({ width: b, height: b === 360 ? 740 : 838 });
    // Rad
    for (const n of [6, 8, 12]) {
      await ev(n => { state.opts.showAll = true; state.opts.wheel = { n }; openWheel(); }, n); await wart(n => $$('#whSvg .wfeld').length === n, n); await w(300);
      check(`${b}: Rad mit ${n} Feldern, nichts ragt heraus`, await ev(() => $('#wheelDlg .dlg').scrollWidth <= $('#wheelDlg .dlg').clientWidth && [...$$('#whSvg text')].every(t => { const rx = Math.abs(+t.getAttribute('transform').match(/translate\((\S+)/)[1]); return rx < 60 && rx - t.getBBox().width > 16.5; })), await ev(() => [...$$('#whSvg text')].map(t => Math.round(t.getBBox().width)).join()));
    }
    check(`${b}: Rad ohne Emojis`, await ev(e => !new RegExp(e, 'u').test($('#wheelDlg').textContent.replace('🌐', '')), EMO)); await shot('rad-' + b);
    await ev(() => { state.opts.wheel.n = 8; wheelShuffle(); }); await w(300); await ev(() => wheelSpin()); await w(300); check(`${b}: am Anfang leuchtet nichts`, await ev(() => !$('.wfeld.an') && wheel.spinning));
    await wart(() => wheel.res, null, 9000); await w(600);
    check(`${b}: genau das Siegerfeld leuchtet, unter dem Zeiger`, await ev(() => { const a = $$('.wfeld.an'), n = wheel.items.length, g = (((-wheel.rot) % 360) + 360) % 360; return a.length === 1 && wheel.items[+a[0].dataset.i] === wheel.res && Math.floor(g / (360 / n)) === +a[0].dataset.i && $('.wheelbox').matches('.fertig') && getComputedStyle($('.wfeld:not(.an)')).opacity < .5; })); await shot('rad-sieger-' + b);
    // nochmal drehen: das Abblenden der Felder darf die Drehung nicht vorzeitig beenden
    await ev(() => wheelSpin()); await w(1500); check(`${b}: zweite Drehung läuft durch`, await ev(() => wheel.spinning && !wheel.res)); await wart(() => wheel.res, null, 9000);
    const raus = await ev(() => { const r = wheel.res; $('[data-wa="out"]').click(); return wheel.items.length === 7 && !wheel.items.includes(r) && new Set($$('.wfeld').map(f => f.classList[1])).size === 3; }); check(`${b}: Raus damit: sieben Felder, Nachbarn verschieden`, raus); await wart(() => wheel.res, null, 9000); await zu();
    // Nebelkarte
    await ev(() => openFog()); await wart(() => $('.fgc')); await w(500);
    check(`${b}: Karte ohne Emojis und ohne Überlauf`, await ev(e => !new RegExp(e, 'u').test($('#fogDlg').textContent) && $('#fogDlg .dlg').scrollWidth <= $('#fogDlg .dlg').clientWidth && [...$$('.fgl')].every(x => x.scrollWidth <= x.clientWidth + 1), EMO));
    check(`${b}: 18 Reihen, Name und Felder auf einer Höhe`, await ev(() => { const r = $$('.fgr'); return r.length === 18 && r.every(x => { const t = [...x.children].map(c => Math.round(c.getBoundingClientRect().top)); return x.children.length === fogDecs().length + 1 && Math.max(...t) - Math.min(...t) <= 1; }); }));
    await p.click('[data-fg="35|2000"]'); await w(300); check(`${b}: gewähltes Feld hebt seinen Reihennamen hervor`, await ev(() => { const k = $('.fgr:has(.on) .fgl'), a = $('.fgr:not(:has(.on)) .fgl'); return k.textContent === 'Komödie' && getComputedStyle(k).color !== getComputedStyle(a).color; })); await shot('nebel-' + b); await zu();
  }
  // Szenen-Strom, einzeln
  const halt = async (x, y, ms = 520) => { await p.mouse.move(x, y); await p.mouse.down(); await w(ms); await p.mouse.up(); await w(250); };
  for (const b of [360, 412]) {
    await p.setViewportSize({ width: b, height: b === 360 ? 740 : 838 }); await ev(() => { state.opts.strmFly = false; state.opts.showAll = true; openStrm(); }); await wart(() => $('#strmBox img.in')); await w(600);
    const L = () => ev(() => $$('.stbtn button').map(x => x.textContent.trim()).join('|'));
    check(`${b}: Leiste: Merken, Titel zeigen, Gesehen?`, await L() === 'Merken|Titel zeigen|Gesehen?', await L());
    check(`${b}: Leiste unten, eine Zeile, groß genug, überlappt nichts`, await ev(() => { const r = $$('.stbtn button').map(x => x.getBoundingClientRect()), f = $('#strmFull').getBoundingClientRect(), a = $('#strmBare').getBoundingClientRect(); return r.every(x => x.height >= 50 && x.width >= 72 && x.bottom <= innerHeight && x.top > innerHeight - 90) && r[0].left >= f.right && r[2].right <= a.left && $$('.stbtn small').every(s => s.scrollWidth <= s.clientWidth + 1); }));
    check(`${b}: Strom ohne Emojis, Zurück erreichbar`, await ev(e => !new RegExp(e, 'u').test($('.stbtn').textContent + $('#strmWay').textContent + $('#strmSrc').textContent) && (r => !!document.elementFromPoint(r.left + 20, r.top + 20).closest('.dback'))($('#strmDlg .dback').getBoundingClientRect()), EMO));
    await halt(b / 2, 300); check(`${b}: Halten zeigt den Titel, öffnet noch nichts`, await ev(() => $('.stt.on b')?.textContent === ST.l[0].it.title && !$('#detail').open)); check(`${b}: Leiste bietet jetzt Öffnen an`, await L() === 'Merken|Öffnen|Gesehen?', await L());
    await p.mouse.click(b / 2, 300); await w(300); check(`${b}: einfaches Tippen auf das Bild öffnet nichts`, await ev(() => !$('#detail').open)); await w(300);
    await halt(b / 2, 300); await w(600); check(`${b}: noch einmal halten öffnet das Titel-Fenster`, await ev(() => $('#detail').open && detailKey === ST.l[0].k)); await p.goBack(); await w(600); check(`${b}: zurück im Strom`, await ev(() => topDialog().id === 'strmDlg'));
    await p.click('.stt.on b'); await w(500); check(`${b}: Tippen auf den Titel öffnet wie bisher`, await ev(() => $('#detail').open)); await p.goBack(); await w(600);
    await p.click('[data-st="mark"]'); await w(250); check(`${b}: gemerkt: Farbe, Wort, Zeichen`, await ev(() => { const m = $('[data-st="mark"]'); return m.matches('.on') && /Gemerkt/.test(m.textContent) && getComputedStyle(m.querySelector('svg')).fill !== 'none' && m.getAttribute('aria-pressed') === 'true' && !$('[data-st="seen"]').matches('.on'); })); await w(500);
    check(`${b}: Meldung verdeckt weder Leiste noch Titel`, await ev(() => { const t = $('#toast').getBoundingClientRect(), s = $('.stt.on b').getBoundingClientRect(); return t.bottom <= s.top + 2; }), await ev(() => $('#toast').getBoundingClientRect().bottom + '/' + $('.stt.on b').getBoundingClientRect().top));
    await p.click('[data-st="seen"]'); await w(900); check(`${b}: gesehen: Farbe, Wort, Haken; Gemerkt ist aus`, await L() === 'Merken|Öffnen|Gesehen' && await ev(() => $('[data-st="seen"]').matches('.on') && !$('[data-st="mark"]').matches('.on'))); await shot('strom-' + b);
    await ev(() => { const x = $('#strmBox'); x.scrollTo(0, x.clientHeight); }); await wart(() => ST.i === 1); await w(400); check(`${b}: nächste Szene: Leiste wieder auf Anfang`, await L() === 'Merken|Titel zeigen|Gesehen?', await L());
    await p.click('#strmTit'); await w(500); check(`${b}: Knopf „Titel zeigen“ zeigt nur, öffnet nicht`, await ev(() => !!$('#strmBox section[data-i="1"] .stt.on') && !$('#detail').open)); await p.click('#strmTit'); await w(500); check(`${b}: danach öffnet derselbe Knopf`, await ev(() => $('#detail').open)); await p.goBack(); await w(600);
    // Fluss
    await p.click('#strmWay'); await wart(() => $$('#strmFly > img').length >= 5); await w(900); check(`${b}: Fluss: Quellen ohne Überlauf`, await ev(() => $$('#strmSrc > button').every(x => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().right <= $('#strmBare').getBoundingClientRect().left + 2)));
    const ziel = await ev(() => { for (let y = 120; y < innerHeight - 120; y += 12) for (let x = innerWidth - 60; x > 100; x -= 12) { const e = document.elementFromPoint(x, y); if (e?.dataset.f && document.elementFromPoint(x - 60, y) === e) return [x - 30, y, +e.dataset.f]; } });
    await halt(ziel[0], ziel[1]); await w(500); check(`${b}: Fluss: Halten holt genau dieses Bild samt Titel nach vorn`, await ev(i => ST.pick === i && !$('#strmBig').hidden && $('#strmBig .stt.on b')?.textContent === ST.l[i].it.title && !$('#detail').open, ziel[2]));
    const m = await ev(() => { const r = $('#strmBig img').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await shot('fluss-' + b);
    await halt(...m); await w(600); check(`${b}: Fluss: noch einmal halten öffnet das Titel-Fenster`, await ev(i => $('#detail').open && detailKey === ST.l[i].k, ziel[2])); await p.goBack(); await w(600); check(`${b}: Fluss: danach steht das Bild noch da`, await ev(i => topDialog().id === 'strmDlg' && ST.pick === i, ziel[2]));
    await p.click('#strmBig .stt.on b'); await w(500); check(`${b}: Fluss: Tippen auf den Titel öffnet`, await ev(() => $('#detail').open)); await p.goBack(); await w(600);
    await p.mouse.click(30, 150); await w(300); check(`${b}: Fluss: daneben tippen lässt weiterziehen`, await ev(() => $('#strmBig').hidden && flyAnims().some(a => a.playState === 'running')));
    await p.click('#strmWay'); await w(400); await zu();
  }
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
