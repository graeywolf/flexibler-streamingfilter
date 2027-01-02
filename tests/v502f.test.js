// 4.77: Folgenführer (auch aus Kurve und Heatmap), richtiger Schriftzug, Schriftzug selbst aussuchen
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({ seen: [['movie', 603]] });
  const ev = (f, a) => p.evaluate(f, a), w = ms => p.waitForTimeout(ms), shot = n => p.screenshot({ path: `${OUT}/v502f-${n}.png` });
  const auf = async (t, id) => { await ev(([t, id]) => { openDetail(t, id); }, [t, id]); await p.waitForFunction(k => detailKey === k && detailCache.get(k) && document.querySelector('#dTitel') && imagesCache.get(k), t + ':' + id, { timeout: 30000 }); };
  const falsch = '/47LjDKnraqNiOOqYRYaqOH8Rn0Y.png';
  check('Auswahl der Schriftzüge', await ev(() => {
    const de = ['/d', 'de', 0], en = ['/e', 'en', 3], no = ['/n', '', 5], f = (l, d) => logoWahl({ logos: l }, d);
    return [f([de, en], { name: 'True Beauty', original_name: '여신강림', original_language: 'ko' }) === '/e',
      f([de, en], { title: 'Vaiana', original_title: 'Moana', original_language: 'en' }) === '/d',
      f([de, en], { title: 'Chihiros Reise ins Zauberland', original_title: 'x', original_language: 'ja' }) === '/d',
      f([no], { title: 'Dune', original_title: 'Dune' }) === '/n', f([no], { title: 'Vaiana', original_title: 'Moana' }) === ''].every(Boolean);
  }));
  await auf('tv', 112888);
  await p.waitForFunction(() => $('#dTitel.lg img'), null, { timeout: 20000 });
  check('True Beauty: nicht mehr der spanische Schriftzug', await ev(f => !$('#dTitel img').src.includes(f), falsch));
  // lange drücken
  const box = await p.locator('#dTitel img').boundingBox();
  await p.mouse.move(box.x + 20, box.y + 10); await p.mouse.down(); await w(750); await p.mouse.up();
  await p.waitForFunction(() => /Falscher Schriftzug/.test($('#toast').textContent), null, { timeout: 5000 });
  await p.click('#toast button'); await w(300);
  check('lange drücken: normale Schrift für diesen Titel', await ev(() => !$('#dTitel img') && logoEigen['tv:112888'] === '-'));
  await p.click('#toast button');
  await p.waitForFunction(() => $('#dTitel.lg img'), null, { timeout: 8000 });
  check('und zurück', await ev(() => !logoEigen['tv:112888']));
  // selbst aussuchen
  check('Stift erst nach dem Einschalten', await p.locator('[data-lgw]').count() === 0);
  await ev(() => { state.opts.logoWahl = true; saveOpts(); rerenderDetail(); });
  await p.locator('[data-lgw]').click();
  await p.waitForFunction(() => $$('#lgB [data-lg]').length > 6, null, { timeout: 20000 }); await w(1800); await shot('wahl');
  check('Deutsch und Englisch zuerst, normale Schrift dabei', await ev(() => /Deutsch|Englisch/.test($('#lgB small').textContent) && !!$('#lgB [data-lg="-"]')));
  await p.locator('#lgB [data-lg="3"]').click(); const weg = await ev(() => LGW.w);
  await p.locator('[data-lgok]').click(); await w(1500);
  check('Wahl gilt im Fenster', await ev(x => $('#dTitel img')?.src.includes(x) && logoEigen['tv:112888'] === x, weg)); await shot('gewaehlt');
  check('Wahl gilt auch für Packungen und wird gesichert', await ev(x => logoWahl(imagesCache.get('tv:112888'), detailCache.get('tv:112888')) === x && BACKUP_KEYS.includes('su_logo'), weg));
  await p.locator('[data-lgw]').click(); await p.waitForFunction(() => $$('#lgB [data-lg]').length > 6, null, { timeout: 20000 });
  await p.locator('[data-lgz]').click(); await p.locator('[data-lgok]').click(); check('zurück auf automatisch', await ev(() => !logoEigen['tv:112888']));
  // Folgenführer ohne angefangen
  await p.locator('#detail [data-act="fguide"]').scrollIntoViewIfNeeded(); await shot('knopf');
  await p.locator('#detail [data-act="fguide"]').click();
  await p.waitForFunction(() => $$('#fgB .fge').length > 5, null, { timeout: 20000 }); await w(900); await shot('fuehrer');
  check('nicht angefangen: alle Folgen mit Text, hinter Milchglas', await ev(() => $$('#fgB .zu').length > 5 && $('#fgB .fge p').textContent.length > 20 && /Spoilergefahr/.test($('#fgDlg h2').textContent)));
  await ev(() => $('#fgDlg').close()); await fresh(p);
  // aus der Kurve
  await auf('tv', 1396); await ev(() => { progress['tv:1396'] = { eps: { 1: [1, 2] }, updated: Date.now(), title: 'Breaking Bad' }; EPV = 'curve'; openEpHeat(1396, detailCache.get('tv:1396')); });
  await p.waitForFunction(() => $('#epSvg'), null, { timeout: 25000 }); await w(1500);
  const c = await p.locator('#epSvg circle').nth(20).boundingBox(); await p.mouse.click(c.x + c.width / 2, c.y + c.height / 2); await w(300); await shot('kurve');
  const ziel = await ev(() => $('#epInfo [data-epgo]').dataset.epgo); await p.locator('#epInfo [data-epgo]').click();
  await p.waitForFunction(() => $('#fgB .ziel'), null, { timeout: 20000 }); await w(900); await shot('ziel');
  check('Kurve öffnet genau diese Folge, Text verdeckt', await ev(z => { const e = $('#fgB .ziel'), b = e.getBoundingClientRect(); return FOLGF.s + '|' + e.dataset.fge === z && e.classList.contains('zu') && b.top > 0 && b.bottom < innerHeight; }, ziel));
  await p.locator('#fgB .ziel .fgau').click(); check('ein Tipp zeigt den Text', await ev(() => !$('#fgB .ziel').classList.contains('zu') && $('#fgB .ziel p').offsetHeight > 10));
  await p.locator('#fgB [data-fgs="1"]').click(); await p.waitForFunction(() => $$('#fgB .fge').length === 7, null, { timeout: 15000 });
  check('gesehene Folgen sind offen, andere verdeckt', await ev(() => $$('#fgB .fge.zu').length === 5));
  check('Hochformat ohne seitliches Scrollen', await ev(() => $('#fgDlg .dlg').scrollWidth <= $('#fgDlg .dlg').clientWidth + 1));
  await ev(() => { $('#fgDlg').close(); renderEpHeat(1396, epHeatCache.get(1396)); }); await p.locator('#epBody .epb').first().click(); await p.waitForFunction(() => $('#fgDlg').open && $('#fgB .ziel'), null, { timeout: 15000 });
  check('Beste Folge aus der Heatmap', true);
  await browser.close(); finish(errors);
})();
