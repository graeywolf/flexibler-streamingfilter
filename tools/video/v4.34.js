// Szenen zu 4.34: Mischung der Personenbilder, ernste Themen, schlichte Bildpunkte
module.exports = {
  name: 'neu-in-4.34',
  scenes: async h => {
    const { step, cap, ev, w, tap, shut, drag, page: p } = h;
    const cast = async (id, t, cut) => { await ev(id => openDetail('movie', id), id); await p.waitForSelector('#detailBody .dacts', { timeout: 30000 }); await w(700); await ev(() => openCredits()); await p.waitForSelector('#credBody .nofo', { timeout: 30000 }); await ev(() => document.querySelector('#credBody .nofo').scrollIntoView({ block: 'center' })); await w(1200); await cap(t); cut(); await w(1900); for (const i of [8, 16]) { await ev(i => { const l = [...document.querySelectorAll('#credBody .nofo')]; l[Math.min(l.length - 1, i)].scrollIntoView({ block: 'center', behavior: 'smooth' }); }, i); await w(1900); } };
    const hero = async n => { await w(600); const r = await ev(() => { const q = $('#dHero').getBoundingClientRect(); return [q.left + q.width * .8, q.top + q.height * .5, q.width * .6]; }); for (let i = 0; i < n; i++) { await drag(r[0], r[1], -r[2], 60); await w(1000); } };
    const film = async id => { await ev(id => openDetail('movie', id), id); await p.waitForSelector('#dHero', { timeout: 30000 }); await w(2200); };
    await step('titel', async () => { await cap('Neu in Version 4.34'); await w(1600); });
    await step('horror', async cut => cast(10331, '👤 Ohne Foto: Bilder jetzt bunt gemischt', cut));
    await step('scifi', async cut => cast(775, '… die Genres und Stile wechseln sich ab', cut));
    await step('krieg', async cut => cast(961, '🎭 Krieg dabei: keine Komödien-Bilder mehr', cut));
    await step('punkte', async cut => { await film(603); await cap('⚪ Bilder im Titel-Fenster: schlichte Punkte'); cut(); await hero(3); });
    await step('kinder', async cut => { await ev(() => { state.opts.kid = 'on'; applyMotion(); }); await film(862); await cap('🧸 Im Kindermodus hüpft die Figur mit'); cut(); await hero(3); await ev(() => { state.opts.kid = 'fam'; saveOpts(); }); });
    await step('schalter', async cut => { await ev(() => { openSettings('#secLook'); renderFxSub(); document.querySelectorAll('#fxSub details').forEach(d => { d.open = true; }); }); await w(900); await ev(() => document.querySelector('#fxSub [data-fx="bird"]').scrollIntoView({ block: 'center' })); await w(400); await cap('⚙ Figur auch sonst einschaltbar'); cut(); await w(1000); await ev(() => document.querySelector('#fxSub [data-fx="bird"]').click()); await w(1300); await shut(); await film(603); await hero(2); });
  },
};
