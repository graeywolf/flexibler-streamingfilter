// v4.85: Deine Zeit, Nachfrage beim Abhaken, Uhrzeit und Count-up. Echte Titel mit echten Laufzeiten, die Schautage sind ausgedacht
module.exports = {
  name: 'v4.85',
  scenes: async h => {
    const { step, ev, w, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 60000 }), zu = async () => { await ev(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); hideToast(); }); await w(900); };
    const unten = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: 'auto 0 26px 0', pointerEvents: 'none' }); }); }, oben = async t => { await h.cap(t); await ev(() => { Object.assign(document.querySelector('#vcap').style, { inset: '14px 0 auto 0', pointerEvents: 'none' }); }); };
    const heim = async () => { await zu(); await ev(() => { state.view = 'discover'; state.type = 'all'; renderNav(); loadView(true); scrollTo(0, 0); }); await p.waitForSelector('#grid .card'); await w(700); };
    const daten = () => ev(async () => {
      const film = async id => { const d = await titleDetails('movie', id); seen['movie:' + id] = { ...record(norm(d, 'movie')), ...statsInfo('movie', d), rating: 0, seenAt: 0 }; }, serie = async id => { const d = await titleDetails('tv', id), x = { ...record(norm(d, 'tv')), ...statsInfo('tv', d) }; progress['tv:' + id] = { ...x, eps: {}, started: 1 }; return x.epMin || 45; };
      for (const id of [438631, 27205, 129, 346698]) await film(id); for (const id of [95396, 136315, 2316, 1396]) await serie(id); diary = [];
      const h = new Date(); h.setHours(0, 0, 0, 0); const mo = zvTag(h, -((h.getDay() + 6) % 7)), um = (d, st) => zvTag(mo, d) + st * 36e5, ep = (d, st, id, s, e) => diary.push({ t: um(d, st), k: 'tv:' + id, s, e }), f = (d, st, id) => { diary.push({ t: um(d, st), k: 'movie:' + id }); seen['movie:' + id].seenAt = um(d, st); };
      for (const [d, a] of [[-14, [21, 22]], [-13, [20.5]], [-11, [21.5]], [-10, [20, 21, 22]], [-8, [15, 21]]]) a.forEach((st, i) => ep(d, st, 95396, 1, i + 1)); f(-9, 22.5, 129);
      ep(-7, 21, 95396, 1, 7); ep(-7, 22, 95396, 1, 8); ep(-6, 20.5, 136315, 1, 1); f(-5, 22, 346698); ep(-4, 21, 95396, 2, 1); ep(-4, 22, 95396, 2, 2); ep(-3, 21, 136315, 1, 2); [11, 12, 13.2, 14.2].forEach((st, i) => ep(-2, st, 95396, 2, 3 + i)); f(-2, 19, 438631); f(-2, 22.5, 27205); ep(-1, 20, 136315, 1, 3); ep(-1, 21, 136315, 1, 4);
      for (let s = 1; s <= 4; s++) for (let e = 1; e <= 20; e++) diary.push({ t: um(-3, 17) + s * 100 + e, k: 'tv:2316', s, e });
      diary.sort((a, b) => a.t - b.t); store.set('su_diary', diary); saveSeen(); saveProgress(); ZV.a = 'woche'; ZV.t = zvTag(mo, -7); ZV.auf = false; });
    const stat = async () => { await ev(() => { state.view = 'stats'; renderNav(); loadView(true); }); await da(() => $('#zv')); await w(900); };
    const vor = () => ev(() => { ZV.a = 'woche'; ZV.t = zvTag(Date.now(), -((new Date().getDay() + 6) % 7) - 7); });   // nach jeder Szene lädt die Seite neu
    const mitte = () => ev(() => scrollTo({ top: $('#zv').getBoundingClientRect().top + scrollY - 250, behavior: 'smooth' }));
    await step('woche', async (cut, ende) => {
      await daten(); await stat(); await unten('⏳ Neu in der Statistik: Deine Zeit'); cut(); await w(1200); await mitte(); await w(2300); await unten('Mehr als 5 Stunden? Passt nicht hinein'); await w(2600); await unten('Andere Woche, gleiche Höhe'); await p.click('#zv [data-zvd="-1"]'); await w(2400); await p.click('#zv [data-zvd="1"]'); await w(1600); ende(); await heim();
    });
    await step('tag', async (cut, ende) => {
      await vor(); await stat(); await mitte(); await w(1500); await unten('Tag antippen: Was war es?'); cut(); await w(900); await p.locator('.zvbs button').nth(5).click(); await w(3200); await p.click('#zv [data-zvd="-1"]'); await unten('Auf einmal Abgehaktes zählt nicht mit'); await w(1000); await ev(() => $('.zvz.nt').scrollIntoView({ block: 'center', behavior: 'smooth' })); await w(2600); ende(); await heim();
    });
    await step('rahmen', async (cut, ende) => {
      await vor(); await ev(() => { ZV.auf = true; }); await stat(); await mitte(); await w(3600); await unten('🎯 Eigener Rahmen, wenn du magst'); await ev(() => scrollBy({ top: 150, behavior: 'smooth' })); await w(900); cut(); await p.click('[data-zvo="zeitRahm:2"]'); await w(2600); await p.click('[data-zva="mon"]'); await unten('Oder 30 Tage auf einen Blick'); await w(3000); ende(); await heim();
    });
    await step('frage', async (cut, ende) => {
      await ev(() => openDetail('tv', 1396)); await da(() => detailCache.get('tv:1396') && $('#dProgBody')); await w(1200); await oben('👁 Ganze Staffel abgehakt? Heute oder früher'); cut(); await ev(() => toggleSeason(1)); await w(2600); await p.click('label:has(#zvOff)'); await w(900); await p.click('[data-zvf="alt"]'); await w(1500); ende(); await heim();
    });
    await step('countdown', async (cut, ende) => {
      await ev(() => { const h = new Date(); wkHilf().schreiben([{ i: 'a', n: 'Kinoabend', d: isoD(new Date(Date.now() + 5 * 36e5)), u: new Date(Date.now() + 5.4 * 36e5).toTimeString().slice(0, 5), s: 19, f: 4 }]); }); await ev(() => wkAuf()); await da(() => $('.wkk')); await w(900); await oben('📅 Countdowns jetzt mit Uhrzeit'); cut(); await w(1300); await p.click('[data-wkn=""]'); await w(700); await p.locator('[data-wkv]', { hasText: 'Neujahr' }).click(); await w(1500); await p.click('[data-wko]'); await w(1900);
      await oben('🎉 Count-up: seit wann?'); await p.click('[data-wkn="hoch"]'); await w(900); await p.locator('[data-wkv]', { hasText: 'Neues Zuhause' }).click(); await w(600); await p.fill('#wkD', await ev(() => isoDaysAgo(50))); await w(900); await p.click('[data-wko]'); await w(2400); ende(); await heim();
    });
    await step('soziales', async (cut, ende) => {
      await ev(() => openPerson(21688)); await da(() => $('#pSoc')?.textContent.trim()); await w(1200); await oben('👤 Wieder da: Instagram und Co.'); await ev(() => { const d = $('#pSoc details') || $('#pSoc').closest('details'); if (d) d.open = false; $('#pSoc').scrollIntoView({ block: 'center' }); }); await w(500); cut(); await w(900); await ev(() => { const d = $('#pSoc details'); if (d) d.open = true; }); await w(2300); ende(); await heim();
    });
  },
};
