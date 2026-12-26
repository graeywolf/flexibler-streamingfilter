// Lebenswerk (Personen-Fenster) und Etappen (Reiter Reihe)
const { start, closeDialogs, check, finish, OUT } = require('./lib.js'); const fs = require('fs');
(async () => {
  const { browser, page, errors } = await start({ omdb: false, seen: [["movie", 671], ["movie", 672], ["movie", 673], ["movie", 163], ["movie", 157336]] }); fs.mkdirSync(OUT, { recursive: true }); page.setDefaultTimeout(20000);
  const person = async id => { await page.evaluate(i => openPerson(i, true), id); await page.waitForFunction(i => personState?.p?.id === i && personState.infos, id, { timeout: 30000 }); };
  for (const w of [360, 412]) {
    await page.setViewportSize({ width: w, height: 900 }); await person(1892);
    const r = await page.evaluate(() => { const b = document.querySelector('#zdPers'), l = zdWerke(personState.p); return { n: b.querySelectorAll('rect[data-i]').length, l: l.length, an: b.querySelectorAll('rect.an').length, ges: l.filter(x => seen[x.k]).length, breit: b.scrollWidth <= b.clientWidth + 1 && document.querySelector('#credBody').scrollWidth <= document.querySelector('#credBody').clientWidth + 1, leg: [...b.querySelectorAll('.zdl b')].reduce((s, x) => s + Number(x.textContent), 0) }; });
    check(`Lebenswerk ${w}: jedes Fenster ein Titel, Licht = gesehen`, r.n === r.l && r.n > 40 && r.an === r.ges && r.an === 2 && r.leg === r.l, JSON.stringify(r)); check(`Lebenswerk ${w}: nichts ragt heraus`, r.breit);
    await page.locator('#zdPers').screenshot({ path: `${OUT}/zd-person-${w}.png` });
  }
  await page.click('[data-cact="zdart"][data-a="r"]'); check('Rollen statt Genres', /Hauptrolle/.test(await page.textContent('#zdPers .zdl')));
  const tipp = async k => { const p = await page.evaluate(k => { const q = zdPkt.find(x => x.k === k), s = document.querySelector('#zdPers svg.zdv'); s.scrollIntoView({ block: 'center' }); const m = s.getScreenCTM(), o = new DOMPoint(q.px, q.py).matrixTransform(m); return { x: o.x, y: o.y }; }, k); await page.mouse.click(p.x, p.y); };
  await tipp('movie:157336'); let t = await page.textContent('#zdPers .zdi'); check('Fenster antippen: Titel, Jahr, Rolle', /Interstellar \(2014\)/.test(t.replace(/\s+/g, ' ')) && /gesehen/.test(t), t);
  await page.click('[data-cact="zdauf"]'); check('einklappen bleibt gemerkt', await page.evaluate(() => !document.querySelector('#zdPers svg.zdv') && state.opts.zdPers === false)); await page.click('[data-cact="zdauf"]');
  // Person → Person → zurück: das Bild gehört wieder zur ersten
  await page.evaluate(() => openPerson(525)); await page.waitForFunction(() => personState?.p?.id === 525 && personState.infos, null, { timeout: 30000 }); const reg = await page.evaluate(() => [zdWerke(personState.p).filter(x => x.r === 'c').length, document.querySelector('#zdPers .zdl')?.textContent]);
  check('Regie zählt als Werk', reg[0] > 8 && /Hinter der Kamera/.test(reg[1]), JSON.stringify(reg)); await page.click('[data-cact="back"]'); await page.waitForFunction(() => personState?.p?.id === 1892);
  await page.evaluate(() => { zdStadt(personState.p, 'r'); }); await tipp('movie:163'); check('nach Zurück passt das Bild zur Person', /Ocean/.test(await page.textContent('#zdPers .zdi')));
  await page.click('#zdPers [data-cact="copen"]'); await page.waitForFunction(() => detailKey === 'movie:163' && document.querySelector('#detail').open); check('Öffnen führt zum Titel', true);
  await closeDialogs(page); await page.waitForTimeout(400);
  const reihe = async id => { await page.evaluate(m => { state.opts.zdStil = 'berg'; openDetail('movie', m); dTabAn = { k: 'movie:' + m, t: 'r' }; }, id); await page.waitForSelector('#zdReihe .zdk', { timeout: 40000 }); await page.waitForTimeout(300); };
  for (const [id, w, n] of [[671, 412, 8], [671, 360, 8], [646, 360, 26], [121, 360, 3]]) {
    await page.setViewportSize({ width: w, height: 900 }); await reihe(id);
    const r = await page.evaluate(() => { const b = document.querySelector('#zdReihe'); return { da: zdTeile.filter(x => x.da).length, l: zdTeile.length, min: zdTeile.filter(x => x.min).length, geld: zdTeile.filter(x => x.rev && x.bud).length, berge: b.querySelectorAll('svg.zdv > path[stroke-width], svg.zdv > path[stroke-dasharray]').length, breit: b.scrollWidth <= b.clientWidth + 1, kopf: b.querySelector('.zdh span').textContent, NaN: /NaN|undefined|Infinity/.test(b.innerHTML) }; });
    check(`Etappen ${id} bei ${w}: ${n} Teile mit Länge und Kasse`, r.da >= n && r.min >= n && r.geld >= n - 1 && r.breit && !r.NaN, JSON.stringify(r)); await page.locator('#zdReihe').screenshot({ path: `${OUT}/zd-reihe-${id}-${w}.png` });
    if (id === 671 && w === 412) {
      check('drei Gipfel geschafft', /3 von 8 geschafft, noch \d+ Std/.test(r.kopf), r.kopf);
      const p = await page.evaluate(() => { const s = document.querySelector('#zdReihe svg.zdv'); s.scrollIntoView({ block: 'center' }); const q = zdTeile[4], o = new DOMPoint(q.x, 90).matrixTransform(s.getScreenCTM()); return { x: o.x, y: o.y }; }); await page.mouse.click(p.x, p.y);
      t = await page.textContent('#zdReihe .zdi'); check('Berg antippen: Bewertung, Minuten, Geld', /Phönix/.test(t) && /138 Min/.test(t) && /gekostet/.test(t) && /eingespielt/.test(t), t);
      await page.click('#zdReihe [data-zdo]'); await page.waitForFunction(() => detailKey === 'movie:675'); check('Öffnen führt zum Teil', true); await page.click('#detail .dback'); await page.waitForFunction(() => detailKey === 'movie:671' && document.querySelector('#detail').open); check('Zurück führt zum vorigen Teil', true);
    }
    await closeDialogs(page); await page.waitForTimeout(300);
  }
  const leer = await page.evaluate(() => { const b = { t: "X", y: 2020, da: true }; const v = zdReiheHTML([{ ...b, k: "movie:1", v: 7, min: 0, bud: 0, rev: 0 }, { ...b, k: "movie:2", v: 0, min: 100, bud: 5e6, rev: 0 }, { ...b, k: "movie:3", v: 6, min: 90, bud: 9e6, rev: 2e6 }, { k: "movie:4", t: "Y", y: 0, da: false, v: 0, min: 0, bud: 0, rev: 0 }], "movie:1"); return [/NaN|undefined|Infinity/.test(v), /über 3 Std/.test(v), v.includes("offen"), zdReiheHTML([{ ...b, k: "movie:1", v: 7, min: 90, bud: 0, rev: 0 }], "")]; });
  check('Lücken und ein einzelner Teil bleiben sauber', !leer[0] && leer[1] && leer[2] && leer[3] === "", JSON.stringify(leer));
  finish(errors); await browser.close();
})();
