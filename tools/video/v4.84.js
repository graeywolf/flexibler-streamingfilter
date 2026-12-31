// v4.84: Wandkalender und Timer. Kinostarts und Staffeln sind echte Daten
module.exports = {
  name: 'v4.84',
  scenes: async h => {
    const { step, ev, w, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const cap = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: '14px 0 auto 0', pointerEvents: 'none' }); }); };
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); }); await p.waitForSelector('#grid .card'); await w(700); };
    const raum = async z => { await zu(); await ev(z => { ROOM.nah = false; state.opts.roomZeit = z; state.opts.roomWetter = 'klar'; state.opts.fx_roomgeh = false; GO.raum(); renderNav(); loadView(true); }, z); await p.waitForSelector('.room .rkal'); await w(1200); await ev(() => $('.room').scrollIntoView({ block: 'center' })); await w(900); };
    // echte kommende Titel auf die Merkliste
    const merk = () => ev(async () => {
      const setz = r => { watch[keyOf(r.type, r.id)] = { type: r.type, id: r.id, title: r.title, poster: r.poster, added: Date.now(), lists: [] }; };
      const f = await tmdb('/movie/upcoming', { region: 'DE', page: 2 }); (f.results || []).filter(r => r.poster_path).slice(0, 8).forEach(r => setz(norm(r, 'movie'))); saveWatch();
    });
    const P = async m => { const b = await p.locator('.tmr').boundingBox(), a = m * 6 * Math.PI / 180, r = b.width * .3; return [b.x + b.width / 2 + r * Math.sin(a), b.y + b.height / 2 - r * Math.cos(a)]; };
    const lese = async () => { await raum('tag'); await ev(() => rmNah(true, 'ecke')); await da(() => $('.rmrahmen.ecke') && !$('.rmrahmen.dreht') && $('.letm')); await w(900); };
    await step('kalender', async (cut, ende) => {
      await merk(); await raum('tag'); await cap('📅 Neu an der Wand: ein Kalender'); cut(); await w(1800); await p.click('.rkal'); await da(() => $$('.wkm').length > 0); await cap('Worauf freust du dich?'); await w(1500); await p.click('[data-wkn]'); await w(700); await p.click('[data-wkv="1"]'); await w(700); await p.fill('#wkD', await ev(() => isoDaysAgo(-24))); await w(500); await p.click('[data-wkf="4"]'); await w(500); await cap('50 Symbole, 10 Farben, Vorlagen'); await ev(() => $('#wkB').scrollTo({ top: 330, behavior: 'smooth' })); await w(1700); await p.click('[data-wko]'); await w(1500);
      await cap('🎬 Kinostarts aus der Merkliste: ein Tipp'); await ev(() => $('.wkm').scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(1200); await p.locator('.wkm').first().click(); await w(1300); await ev(() => { hideToast(); $('#wkB').scrollTo({ top: 0, behavior: 'smooth' }); }); await w(2000); ende(); await heim();
    });
    await step('wand', async (cut, ende) => {
      await raum('abend'); await cap('Der Kalender zeigt, wie viele Tage es noch sind'); cut(); await w(2200); await ev(() => { state.opts.kalBild = 'symbol'; wkNeu(); }); await cap('Oder das Symbol des Termins'); await w(2300); ende(); await ev(() => { state.opts.kalBild = 'zahl'; }); await heim();
    });
    await step('timer', async (cut, ende) => {
      await lese(); await cap('⏰ Leseecke: Der Wecker ist ein Timer'); cut(); await w(1700); await p.click('.letm'); await w(1100); await cap('Aufziehen, auch über eine Stunde hinaus'); await p.mouse.move(...await P(30)); await p.mouse.down(); for (let m = 30; m <= 80; m++) { await p.mouse.move(...await P(m)); await w(22); } await w(800); await p.mouse.up(); await w(1000); await p.click('[data-tmlos]'); await cap('Läuft er, siehst du nur den Kreis'); await w(2600); await p.click('.tmr'); await cap('Antippen zeigt kurz die Zeit'); await w(2400); ende(); await heim();
    });
    await step('pomodoro', async (cut, ende) => {
      await zu(); await ev(() => { if (window.TIMER) TIMER._.L = null; store.set('su_tmlauf', null); }); await ev(() => tmAuf()); await w(700); await cap('🍅 Pomodoro: Lernen und Pause im Wechsel'); cut(); await w(700); await p.click('[data-tmp="1"]'); await w(900); await p.click('[data-tms="pa:1"]'); await w(500); await p.click('[data-tms="ru:-1"]'); await w(900); await p.click('[data-tmlos]'); await w(1500); await ev(() => { TIMER._.L.e = Date.now(); TIMER._.tick(); }); await cap('Die Pause hat ihre eigene Farbe'); await w(2000); await ev(() => { TIMER._.L.ru = TIMER._.L.po.ru; TIMER._.L.ph = 'a'; TIMER._.L.e = Date.now(); TIMER._.tick(); }); await cap('Am Ende: Ton, Vibration oder beides'); await w(2600); ende(); await ev(() => TIMER._.ruhe()); await heim();
    });
  },
};
