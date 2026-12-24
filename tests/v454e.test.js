// 4.54: 🎧 Märchen zum Anhören
const { start, check, finish, OUT } = require('./lib'), path = require('path');
(async () => {
  const { browser, page: p, errors } = await start({}), w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a), shot = n => p.screenshot({ path: path.join(OUT, `v454e-${n}.png`) });
  const warte = (f, a, t = 20000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  await ev(() => { HTMLMediaElement.prototype.play = function () { this._an = true; Object.defineProperty(this, 'paused', { configurable: true, get: () => !this._an }); Object.defineProperty(this, 'currentTime', { configurable: true, get: () => this._t || 0, set: v => { this._t = v; } }); this.dispatchEvent(new Event('play')); return Promise.resolve(); }; HTMLMediaElement.prototype.pause = function () { this._an = false; this.dispatchEvent(new Event('pause')); }; });
  check('normal: keine Märchen-Leiste', await ev(() => $('#mrRow').hidden));
  await ev(() => { state.gsel = { family: 1 }; renderNav(); loadView(true); }); await w(1500); check('Filter Familie: Leiste da', await ev(() => !$('#mrRow').hidden && /Märchen/.test($('#mrRow').textContent))); await shot('leiste');
  await p.click('#mrRow button'); check('über 50 Märchen', await warte(() => $$('.mrk').length > 50), await ev(() => $$('.mrk').length)); await w(500);
  check('nichts Unpassendes dabei', await ev(() => !MR.d.some(m => /jude|hand|machandel|galgen|tod|fitcher|räuber|mädchen ohne/i.test(m[0])))); check('alle Adressen gültig', await ev(() => MR.d.every(m => /^[\w./-]+\.mp3$/.test(m[4]) && m[3] > 60 && m.length === 6)));
  await ev(() => $('[data-mrf="kurz"]').click()); check('unter 10 Minuten', await ev(() => [...$$('.mrk')].every(b => MR.d[+b.dataset.mri][3] < 600) && $$('.mrk').length > 10)); await ev(() => $('[data-mrf=""]').click());
  await ev(() => $('[data-mri="3"]').click()); await w(300); check('spielt: Leiste mit Pause', await ev(() => !$('#mrP').hidden && $('#mrPl').textContent === '⏸' && /archive\.org\/download\/.+\.mp3$/.test(MR.a.src))); await ev(() => { MR.a.currentTime = 95; MR.a.dispatchEvent(new Event('timeupdate')); }); check('Zeit läuft mit', await ev(() => $('#mrT').textContent === '1:35')); await shot('spieler');
  await ev(() => $('[data-mrb="-15"]').click()); check('↺ 15 Sekunden', await ev(() => MR.a.currentTime === 80)); await ev(() => MR.a.dispatchEvent(new Event('ended'))); check('😴 danach ist Schluss', await ev(() => MR.i === 3)); await ev(() => $('#mrN').click()); await ev(() => MR.a.dispatchEvent(new Event('ended'))); check('➡ danach das nächste', await ev(() => MR.i === 4));
  await ev(() => { MR.a.currentTime = 200; }); await p.goBack(); await w(700); check('Zurück: still und Stelle gemerkt', await ev(() => !$('#mrDlg').open && MR.a.paused && mrPos()[4] === 200)); await p.click('#mrRow button'); await w(500); check('„weiter bei 3:20“', await ev(() => /weiter bei 3:20/.test($('[data-mri="4"]').textContent))); check('kein seitliches Scrollen', await ev(() => $('#mrDlg').scrollWidth <= $('#mrDlg').clientWidth + 1));
  await browser.close(); finish(errors);
})();
