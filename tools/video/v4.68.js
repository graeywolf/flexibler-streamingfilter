// Szenen zu 4.67 und 4.68 zusammen: Filmfäden mit Beispielen, Auge und Kino, Zeitstrahl mit Reihen, Zeitstrahl mit Suche und Linien, Stimmungs-Kompass, Lampenlicht
module.exports = {
  name: 'neu-in-4.67-und-4.68',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const view = async v => { await ev(v => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = v; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, v); await w(1200); };
    await step('faeden', async (cut, ende) => {
      await ev(async () => { hideToast(); toast = () => {}; for (const id of [603, 604, 245891, 155, 27205, 1124, 272, 872585, 49026, 299534, 24428, 1726, 1771]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 4, seenAt: Date.now() - id % 90 * 864e5 }; } saveSeen(); await openFaeden(); });
      await da(() => FD.rows.length > 1); await w(1500); await cap('🪢 Filmfäden: 🎬 Beispiele zum Anschauen'); await w(300); cut(); await w(1300);
      await tap('[data-fd="bsp"]'); await w(1800); await tap('#fdRL [data-fdb="0"]'); await da(() => FD.bsp?.n === 'Star Wars' && FD.rows.length > 1); await w(2300);
      await tap('[data-fd="bsp"]'); await w(500); await cap('Jede Filmreihe suchen'); await tap('#fdR'); await p.keyboard.type('toy story', { delay: 70 }); await da(() => /Toy Story/.test(document.querySelector('#fdRL [data-fdb="s0"]')?.textContent || '')); await w(900); await tap('[data-fdb="s0"]'); await da(() => FD.bsp?.n === 'Toy Story' && FD.rows.length > 1); await w(1700);
      await cap('📌 merkt das Bild'); await tap('[data-fd="merk"]'); await w(1100);
      await tap('[data-fd="heim"]'); await w(900); await cap('Oben rechts: welche Titel dranhängen'); await tap('[data-fd="titel"]'); await w(1700); await tap('[data-fdwas="kino"]'); await da(() => FD.was === 'kino' && FD.ext?.size); await ev(() => { const o = FD.rows.find(x => x.bei); document.querySelector('#fdSc').scrollTo({ top: Math.max(0, (o?.y || 0) - 220), behavior: 'smooth' }); }); await w(2400); ende(); await ev(() => { delete state.opts.fdWas; }); await view('discover');
    });
    await step('auge', async (cut, ende) => {
      await ev(async () => { await openFaeden(); fdZeigBsp(FD_BSP[3]); }); await da(() => FD.bsp?.n === 'Marvel' && FD.rows.length > 5); await w(1300); await cap('👁 Auge am Poster: gesehen oder nicht'); await w(300); cut(); await w(1200);
      const k = await ev(() => FD.rows.find(o => o.neu && o.y < 420)?.k); await tap(`[data-fda="${k}"]`); await w(1900); await cap('Alle Fäden treffen sich in Avengers: Doomsday'); await ev(() => document.querySelector('#fdSc').scrollTo({ top: 1e5, behavior: 'smooth' })); await w(2800); ende(); await view('discover');
    });
    await step('zeit', async (cut, ende) => {
      await ev(() => { state.opts.ztV = 'v'; openZeit(); }); await da(() => document.querySelectorAll('.ztz').length > 5); await w(1500); await cap('🕰 Zeitstrahl: 🔍 fährt zum Titel, vom Anfang bis zum Ende'); await w(300); cut(); await w(1300);
      await tap('#ztQ'); await p.keyboard.type('cloud atlas', { delay: 70 }); await w(900); await p.keyboard.press('Enter'); await da(() => ZT.st[ZT.i].n === '2012' && !ZT.auto); await w(1700); await tap('[data-zx]'); await w(400);
      await cap('〰 verbindet Titel mit mehreren Zeiten'); await ev(() => { const L = document.querySelector('#ztL'); L.scrollTop = ZT.y[ZT.st.findIndex(s => s.n === '1980er')]; }); await w(900); await tap('#ztFd'); await w(2300); await tap('#ztFd'); await w(300);
      await cap('Neu: Reihen als lange Balken'); await tap('[data-zf="rei"]'); await da(() => document.querySelectorAll('.zrz').length > 50); await w(2000); await tap('#zrL [data-zr]'); await w(2300); await ev(() => document.querySelector('#zrL [data-zr]').click()); await cap('Ausschnitt: ab 2100'); await tap('[data-zw="fern"]'); await w(2200); ende(); await ev(() => { state.opts.ztF = false; }); await view('discover');
    });
    await step('kompass', async (cut, ende) => {
      await ev(() => openCompass()); await da(() => document.querySelector('#compField')); await w(900); await cap('🧭 Stimmungs-Kompass: tippen, wonach dir ist'); await w(300); cut(); await w(1200);
      for (const s of [0, 1]) { const f = await p.locator('#compField').boundingBox(), z = await ev(([f, s]) => { const el = document.querySelector('#compField'); let b = null; for (let a = 0; a < 6.28; a += .1) for (const r of [.3, .36, .42]) { const x = f.x + f.width * (.5 + r * Math.cos(a)), y = f.y + f.height * (.5 + r * Math.sin(a)), e = document.elementFromPoint(x, y); if (!e || !el.contains(e) || e.closest('button, img, a')) continue; const d = CM.B.length ? Math.min(...CM.B.map(q => { const c = q.e.getBoundingClientRect(); return Math.hypot(c.x + c.width / 2 - x, c.y + c.height / 2 - y); })) : -Math.abs(a - (s ? 1 : 4)); if (!b || d > b[2]) b = [x, y, d]; } return b; }, [f, s]); await p.mouse.click(z[0], z[1]); await da(() => comp.done === comp.run && CM.B.length > 0); await w(3400); } ende(); await view('discover');
    });
    await step('lampe', async (cut, ende) => {
      await ev(() => { state.opts.fx_roomgeh = false; state.opts.roomZeit = 'nacht'; state.opts.roomWetter = 'klar'; store.set('su_pflanze', { s: 0, e: 0, m: 0 }); const l = lampOpt(); l.s = false; l.g = false; GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await da(() => [...document.querySelectorAll('.room img')].every(i => i.complete)); await w(900); await cap('💡 Lampe an: keine zweite Pflanze mehr'); await w(300); cut(); await w(1200); await tap('[data-lampe="s"]'); await w(2400); ende(); await view('discover');
    });
  },
};
