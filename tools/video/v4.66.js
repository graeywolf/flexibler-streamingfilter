// Szenen zu 4.66: Pflanze bis zum Urwald, schärferer Raum, Quellen im Szenen-Strom, Rad mit dem Finger, Titel-Universum
module.exports = {
  name: 'neu-in-4.66',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }).catch(() => {});
    const view = async v => { await ev(v => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = v; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, v); await w(1200); };
    const raum = async (m, z) => { await ev(([m, z]) => { hideToast(); state.opts.fx_roomgeh = false; state.opts.roomZeit = z; state.opts.roomWetter = 'klar'; store.set('su_pflanze', { s: 0, e: 0, m }); GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }, [m, z]); await da(() => [...document.querySelectorAll('.room img')].every(i => i.complete)); };
    await step('raum', async (cut, ende) => {
      await raum(50, 'tag'); await w(1200); await cap('🌴 Die Pflanze wächst weiter: 50 Punkte'); await w(300); cut(); await w(1500);
      for (const [m, t, z] of [[90, '90: größer als das Fenster', 'tag'], [150, '150: rankt am Regal', 'tag'], [260, '260: über die Decke', 'abend'], [460, '460: der Boden wächst zu', 'morgen'], [800, '800: Urwald!', 'nacht']]) { await raum(m, z); await cap('🌴 ' + t); await w(1700); }
      await tap('[data-tukan]'); await w(1900);
      await cap('Lange drücken: Stufe wählen'); const b = await p.locator('[data-pfl]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * .35); await p.mouse.down(); await w(800); await p.mouse.up(); await w(1100); await tap('[data-pw="6"]'); await w(1900); ende(); await view('discover');
    });
    await step('strom', async (cut, ende) => {
      await ev(() => { hideToast(); toast = () => {}; });
      await ev(async () => { for (const id of [603, 27205, 155, 120, 671, 24428, 157336, 680, 299536, 438631]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 4, seenAt: Date.now() - id % 90 * 864e5 }; } saveSeen(); state.opts.strmAll = true; openStrm(); });
      await da(() => document.querySelector('#strmBox img.in')); await tap('#strmWay'); await da(() => document.querySelectorAll('#strmFly > img').length >= 4); await cap('🌊 Szenen-Strom: Neues, Gemerkte oder Gesehene'); await w(300); cut(); await w(1700); await tap('[data-sq="seen"]'); await da(() => document.querySelectorAll('#strmFly > img').length >= 4); await w(2600); ende(); await ev(() => { state.opts.strmFly = false; delete state.opts.strmSrc; }); await view('discover');
    });
    await step('rad', async (cut, ende) => {
      await ev(async () => { for (const id of [13, 278, 238, 550, 769, 862, 129, 105]) { if (!seen['movie:' + id]) watch['movie:' + id] = { ...record(norm(await titleDetails('movie', id), 'movie')), added: Date.now() }; } state.opts.wheel = { mine: false }; openWheel(); }); await da(() => document.querySelector('#whSvg')); await w(900); await cap('🎡 Neuer Haken: Rad selbst drehen'); await w(300); cut(); await w(800); await tap('label:has(#whHand)'); await w(700);
      await ev(() => document.querySelector('.wheelbox').scrollIntoView({ block: 'center' })); await w(400); const r = await p.locator('.wheelbox').boundingBox(), c = [r.x + r.width / 2, r.y + r.height / 2, r.width / 2 * .75], P = g => { const x = g * Math.PI / 180; return [c[0] + Math.sin(x) * c[2], c[1] - Math.cos(x) * c[2]]; };
      await p.mouse.move(...P(-40)); await p.mouse.down(); for (let g = -40; g <= 60; g += 100 / 6) { await p.mouse.move(...P(g)); await w(12); } await p.mouse.up(); await da(() => !wheel.spinning && wheel.res); await w(1800); ende(); await view('discover');
    });
    await step('uni', async (cut, ende) => {
      await ev(async () => { for (const id of [604, 605, 121, 122, 672, 673, 674, 49026, 272, 1726, 10138, 1771, 299534, 11, 1891, 1892]) { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 4, seenAt: Date.now() - id % 90 * 864e5 }; } saveSeen(); state.opts.uniTips = false; openUniverse(); });
      await da(() => uni?.labels.length > 3 && !SP.fitWhenCalm && !document.querySelector('#spWorld').matches('.ruh')); await w(2500); await cap('🌌 Titel-Universum: Gruppen heißen nach Filmreihe'); await w(300); cut(); await w(2400);
      await cap('Beim Schieben gehen die Namen oben aus dem Weg'); const f = await ev(() => { const r = document.querySelector('#spStage').getBoundingClientRect(); for (let y = r.bottom - 12; y > r.top + 60; y -= 14) for (let x = 14; x < r.right - 60; x += 20) if (!document.elementFromPoint(x, y)?.closest('.spn')) return [x, y]; }); await p.mouse.move(...f); await p.mouse.down(); for (let i = 1; i <= 20; i++) { await p.mouse.move(f[0] + i * 3, f[1] - i * 3); await w(25); } await p.mouse.up(); await w(2200); ende(); await view('discover');
    });
  },
};
