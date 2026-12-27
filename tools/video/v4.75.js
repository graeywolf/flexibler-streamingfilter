// Szenen zu 4.75: Kartenpackungen als Editionen, Maskottchen-Packung, Raum mit Kartenstapel, Leseecke und Mate-Zähler, Bücher, Genre-Animationen
module.exports = {
  name: 'neu-in-4.75',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 });
    const zu = () => ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); });
    // Echte Titel und Bücher, Sterne und Zähler sind Beispiele. Buchcover sind in der Aufnahme-Umgebung gesperrt, deshalb Buchrücken
    await ev(async () => {
      const M = [120, 68718, 694, 597, 210577, 13, 603, 155, 27205, 862], S = [1399, 1396, 2316];
      await pool([...M.map(i => ['movie', i]), ...S.map(i => ['tv', i])], 6, async ([t, id]) => { const n = (M.indexOf(id) + 1) || 3; seen[t + ':' + id] = { ...record(norm(await titleDetails(t, id), t)), rating: n % 4 ? 5 : 4, seenAt: Date.now() - n * 5 * 864e5 }; }); saveSeen(); updateCounts();
      [['Der Hobbit', 'J. R. R. Tolkien'], ['Dune', 'Frank Herbert'], ['Per Anhalter durch die Galaxis', 'Douglas Adams'], ['Der Herr der Ringe', 'J. R. R. Tolkien'], ['Momo', 'Michael Ende'], ['Die unendliche Geschichte', 'Michael Ende'], ['Krabat', 'Otfried Preußler'], ['Das Parfum', 'Patrick Süskind'], ['Tintenherz', 'Cornelia Funke'], ['Der Schwarm', 'Frank Schätzing'], ['Es', 'Stephen King'], ['Der Vorleser', 'Bernhard Schlink'], ['Sofies Welt', 'Jostein Gaarder'], ['Der Name der Rose', 'Umberto Eco'], ['Faust', 'Johann Wolfgang von Goethe'], ['Die Welle', 'Morton Rhue']].forEach(([n, a], i) => { const b = bkRein({ k: `OLV${i + 1}W`, n, a, y: '' }, 'r'); b.r = 5 - i % 3; if (i < 5) b.h = 1; });
      bkSave(); state.opts.raumBuch = 'ruecken'; const a = ach(); ACH.forEach(([id]) => { a.d[id] = 1; }); a.n = []; store.set('su_ach', a); store.set('su_mate', { [today().slice(0, 7)]: [3, 2, 5, 0], [today().slice(0, 4) + '-11']: [6, 3, 7, 0] });
      Object.assign(state.opts, { fx_roomgeh: false, roomZeit: 'abend', roomWetter: 'klar' }); saveOpts(); cardCheck();
    });
    await da(() => !cardBusy && cardList().length >= 30);
    const start = async () => { await w(700); await ev(() => { state.pcards = false; state.view = 'discover'; renderNav(); loadView(true); }); await w(700); };   // sonst fehlen nach dem Neuladen die Titelkarten
    const raum = async () => { await zu(); await ev(() => { GO.raum(); renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await p.waitForSelector('.rkarten'); await w(1800); await ev(() => $('.room').scrollIntoView({ block: 'center', behavior: 'instant' })); };
    const reissen = async () => { const b = await p.locator('.pkp').boundingBox(), y = b.y + 26; await p.mouse.move(b.x + 6, y); await p.mouse.down(); for (let i = 1; i <= 30; i++) { await p.mouse.move(b.x + 6 + i * b.width / 30, y); await w(18); } await p.mouse.up(); await w(2100); await tap('[data-pa="all"]'); };
    await step('packung', async (cut, ende) => { await zu(); await ev(() => ['tv:1399', 'movie:68718', 'movie:694', 'movie:597', 'tv:2316', 'movie:210577'].forEach(k => pkBereit(Object.assign(cardList().filter(c => c.k === k), { k })))); await w(2500);
      await ev(() => { const l = cardList(); packQ = ['tv:1399', 'movie:68718', 'movie:694', 'movie:597', 'tv:2316', 'movie:210577'].flatMap(k => l.filter(c => c.k === k).slice(0, 5).map(c => c.id)); }); await cap('🎴 Kartenpackungen: jedes Genre sieht anders aus'); cut(); await ev(() => openPack()); await p.waitForSelector('.pkm'); await w(4600); await tap('.pkm'); await w(1500); await cap('Oben aufreißen, Karten umdrehen'); await reissen(); await w(3200); ende(); await zu(); await w(900); });
    await step('maskottchen', async (cut, ende) => { await zu(); await ev(() => { petK.o = [['hai', 'katze', 'drache']]; openPack('pet'); }); await p.waitForSelector('.pkp'); await cap('🧸 Selten: die Maskottchen-Packung'); await w(400); cut(); await w(1800); await reissen(); await w(1900); await tap('.pkc'); await cap('Noch Platzhalter, eigene Motive folgen'); await w(2800); ende(); await zu(); await w(900); });
    await step('stapel', async (cut, ende) => { await raum(); await cap('🃏 Kartenstapel im Raum führt zur Sammlung'); await w(300); cut(); await w(2400); await tap('.rkarten'); await w(2400); ende(); await start(); });
    await step('leseecke', async (cut, ende) => { await raum(); await cap('📚 Neue Leseecke für deine Bücher'); await w(300); cut(); await w(900); await tap('.rmeckk'); await w(4200); ende(); await zu(); await start(); });
    await step('mate', async (cut, ende) => { await raum(); await cap('🍾 Mate-Zähler: Kasten antippen'); await w(300); cut(); await w(1300); await ev(() => $('.room .kasten').click());   // die Würfelkatze läuft manchmal davor
      await w(4200); ende(); await zu(); await start(); });
    await step('western', async (cut, ende) => { await zu(); await ev(() => { state.view = 'discover'; renderNav(); loadView(true); scrollTo({ top: 0, behavior: 'instant' }); }); await w(1500); await cap('🎬 Neue Genre-Animationen, hier Western'); await ev(() => { state.opts.gfxT = 100; openDetail('movie', 429); }); cut(); await w(5200); ende(); await zu(); await w(900); });
    await zu();
  },
};
