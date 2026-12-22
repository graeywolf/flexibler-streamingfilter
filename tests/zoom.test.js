// 🔍 Zoom: Personenfotos, beliebiges Bild (Sammelkarten nutzen openImgBig), Zurück schließt erst den Zoom
const fs = require('fs');
const { start, fresh, check, finish, OUT } = require('./lib');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page: p, errors } = await start();
  try {
    await p.evaluate(() => openPerson(287)); await p.waitForTimeout(3000);
    await p.evaluate(() => document.querySelector('[data-cact="pgallery"]')?.click()); await p.waitForTimeout(2500);
    const b = await p.evaluate(() => { const x = innerWidth / 2, y = innerHeight / 2; return document.elementFromPoint(x, y)?.closest('#gStrip img') ? [x, y] : null; });
    check('Personenfotos: Galerie offen', !!b);
    if (b) { await p.mouse.click(b[0], b[1]); await p.waitForTimeout(80); await p.mouse.click(b[0], b[1]); await p.waitForTimeout(600); }
    check('Personenfoto: Doppeltipp zoomt', await p.evaluate(() => Z.on));
    await fresh(p);
    await p.evaluate(() => openImgBig(['https://image.tmdb.org/t/p/w780/rr7E0NoGKxvbkb89eR1GwfoYjpA.jpg'], 0, true)); await p.waitForTimeout(800);
    check('Bild groß + sofort gezoomt (Sammelkarte)', await p.evaluate(() => $('#gallery').open && Z.on));
    await p.screenshot({ path: OUT + '/zoom.png' });
    await p.evaluate(() => $('#gallery').dispatchEvent(new Event('cancel', { cancelable: true }))); await p.waitForTimeout(400);
    check('Zurück schließt erst den Zoom', await p.evaluate(() => !Z.on && $('#gallery').open));
    check('Karten-Doppeltipp-Code vorhanden', await p.evaluate(() => typeof cardImgURL === 'function'));
  } catch (e) { check('Test lief durch', false, e.message.split('\n')[0]); }
  finish(errors);
  await browser.close();
})();
