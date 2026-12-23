// 📦 Prime-Channels als Sammeldienst (wie 🆓 Gratis)
const fs = require('fs');
const { start, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  try {
    await p.waitForFunction(() => (state.groups || []).length > 20, null, { timeout: 60000 });
    const n = await p.evaluate(() => bundleGroups(bundleByKey('__chan')).length);
    check('Prime-Channels erkannt', n >= 5, String(n));
    check('Gratis-Dienste nicht doppelt drin', await p.evaluate(() => !bundleGroups(bundleByKey('__chan')).some(isFreeGroup)));
    await p.evaluate(() => openSettings()); await p.waitForTimeout(800);
    check('Einstellungen: 📦-Gruppe da', await p.evaluate(() => !!document.querySelector('#provList input[value="__chan"]')));
    check('Einstellungen: 🆓-Gruppe weiter da', await p.evaluate(() => !!document.querySelector('#provList input[value="__free"]')));
    check('Channels nicht nochmal einzeln in der Liste', await p.evaluate(() => ![...document.querySelectorAll('#provList > label.prov input')].some(i => { const g = groupByKey(i.value); return g && isChanGroup(g); })));
    check('📦 bekannte Channels direkt sichtbar, Rest eingeklappt', await p.evaluate(() => { const l = [...document.querySelectorAll('.provfreeList label')].length; return l >= 15 && l <= 25 && /weitere/.test(document.querySelector('[data-bopen="__chan"]').textContent); }));
    await p.evaluate(() => document.querySelector('[data-bopen="__chan"]').click()); await p.waitForTimeout(300);
    check('📦 Rest aufklappbar: alle da', await p.evaluate(() => document.querySelectorAll('.provfreeList label').length) === n);
    await p.evaluate(() => document.querySelector('#provList input[value="__chan"]').click()); await p.waitForTimeout(300);
    check('📦-Haken wählt alle Channels', await p.evaluate(() => { const s = new Set(dialogSelection); return bundleGroups(bundleByKey('__chan')).every(g => g.ids.some(id => s.has(id))); }));
    await p.evaluate(() => { const d = document.querySelector('#provList').closest('details'); if (d) d.open = true; document.querySelector('#provList input[value="__chan"]').scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(400);
    await p.screenshot({ path: OUT + '/bundle-settings.png' });
    check('Haken gilt sofort', await p.evaluate(() => JSON.parse(localStorage[Object.keys(localStorage).find(k => /_providers$/.test(k))]).length === dialogSelection.length)); await p.evaluate(() => $('#settings').close()); await p.waitForTimeout(1500);
    await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
    check('Leiste: ein 📦-Knopf', await p.evaluate(() => document.querySelectorAll('#provBar [data-gkey="__chan"]').length === 1));
    await p.evaluate(() => document.querySelector('#provBar [data-gkey="__chan"]').click()); await p.waitForTimeout(300);
    check('📦-Knopf filtert alle Channels', await p.evaluate(() => bundleGroups(bundleByKey('__chan')).filter(g => selectedGroups().includes(g)).every(g => state.psel[g.key] === 1)));
    await p.evaluate(() => { const gs = selectedGroups().filter(isChanGroup); gs.forEach(g => delete state.psel[g.key]); state.psel[gs[1].key] = 1; renderProvBar(); });
    check('gemischter Zustand zeigt ◐', await p.evaluate(() => document.querySelector('#provBar [data-gkey="__chan"] i').textContent === '◐'));
    await p.evaluate(() => document.querySelector('#provBar [data-gkey="__chan"]').click()); await p.waitForTimeout(300);
    check('Antippen bei ◐ setzt zurück', await p.evaluate(() => selectedGroups().filter(isChanGroup).every(g => !state.psel[g.key])));
    check('Channel-Namen bleiben einzeln (man muss wissen welcher)', await p.evaluate(() => !/📦/.test(namesOf(bundleGroups(bundleByKey('__chan')).flatMap(g => g.ids)))));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
