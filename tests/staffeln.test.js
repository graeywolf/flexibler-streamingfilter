// ⭐ Neue Staffeln der Lieblingsserien (auch ohne Abo) und ✂ Kündigungsseiten. Staffel-Daten sind nachgestellt
const { start, check, finish, fresh, OUT } = require('./lib');
const holen = require('util').promisify(require('child_process').execFile);
(async () => {
  const { browser, ctx, page: p, errors } = await start({});
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const T = d => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
  const staffeln = [{ season_number: 0, air_date: T(-900) }, { season_number: 1, air_date: T(-800) }, { season_number: 2, air_date: T(-300) }, { season_number: 3, air_date: T(20) }];
  const wo = { 2: [350] };
  let netz = 0;
  await ctx.route(u => u.hostname === 'api.themoviedb.org' && (u.pathname === '/3/tv/95396' || u.pathname.startsWith('/3/tv/95396/season/')), async r => {
    const u = new URL(r.request().url());
    netz++;
    if (u.pathname.endsWith('/watch/providers')) {
      const n = u.pathname.split('/')[5];
      return r.fulfill({ json: { id: 1, results: { DE: { flatrate: (wo[n] || []).map(i => ({ provider_id: i, provider_name: 'x' })) } } } });
    }
    try {
      const { stdout } = await holen('curl', ['-s', '-m', '30', '-H', 'Authorization: Bearer eyJ.proxy-injected', u.href], { maxBuffer: 64e6 }), j = JSON.parse(stdout);
      if (u.pathname === '/3/tv/95396') j.seasons = staffeln.map(s => ({ id: 9000 + s.season_number, name: 'Staffel ' + s.season_number, episode_count: 8, ...s }));
      await r.fulfill({ json: j, headers: { 'access-control-allow-origin': '*' } });
    } catch { await r.abort().catch(() => {}); }
  });
  const pruef = () => ev(async () => {
    detailCache.clear();
    state.opts.notify = { ep: false, follow: false, watch: false, backup: false, staf: state.opts.notify.staf };
    await checkNews(true);
  });
  const X = () => ev(() => staf['tv:95396']);
  const nag = () => ev(() => $('#stNag').hidden ? '' : $('#stNagT').textContent);
  const text = s => p.textContent(s);

  await w(1500);
  await ev(() => { state.selected = [8, 9]; detailCache.clear(); openDetail('tv', 95396); });
  await p.waitForSelector('#dStaf button');
  check('Knopf im Serien-Fenster', (await text('#dStaf')).includes('☆ An neue Staffel erinnern'));
  await p.click('#dStaf button'); await w(1500);
  const x1 = await X();
  check('eingeschaltet, Stand gemerkt, keine Meldung', x1?.s === 2 && !x1.neu && (await text('#dStaf')).includes('Erinnert an'), JSON.stringify(x1));
  await ev(() => $('#detail').close()); await w(700);
  await ev(() => openDetail('movie', 27205)); await w(2500);
  check('im Film-Fenster kein Knopf', await ev(() => $('#detail').open && !$('#dStaf')));
  await ev(() => $('#detail').close()); await w(700);
  await ev(() => stafAuf()); await w(600);
  check('Liste nennt nächste Staffel mit Datum', (await text('#stafList')).includes('Staffel 3 ab '), (await text('#stafList')).trim());
  await ev(() => $('#stafDlg').close()); await w(600);

  staffeln[3].air_date = T(-1); await pruef();
  const x2 = await X();
  check('gestartet, aber bei keinem Dienst: wird gemeldet', x2.neu?.s === 3 && x2.offen === 3 && (await nag()).includes('noch bei keinem Dienst'), await nag());
  await pruef(); check('… aber nur einmal', await ev(() => news.filter(n => n.kind === 'staf').length === 1));
  wo[3] = [350]; await pruef();
  const n1 = await nag();
  check('online beim fremden Dienst: Erinnerung mit Dienst', n1.includes('Severance: Staffel 3 ist online bei Apple TV') && n1.includes('gerade nicht'), n1);
  check('steht auch unter 🔔', await ev(() => news.filter(n => n.kind === 'staf' && n.text.includes('hast du gerade nicht')).length === 1));
  await p.screenshot({ path: OUT + '/staffeln-hinweis.png' });
  await pruef();
  check('zweite Prüfung meldet nicht doppelt', await ev(() => news.filter(n => n.kind === 'staf').length === 2));
  await p.click('[data-stn="spaeter"]'); await ev(() => stafNag());
  check('„In 3 Tagen“ gibt Ruhe', !await nag());
  await ev(() => { staf['tv:95396'].neu.ruhe = Date.now() - 1; stafSave(); }); await w(900);
  await fresh(p); await w(4500);
  check('nach 3 Tagen wieder da, auch nach Neustart', (await nag()).includes('Staffel 3'));
  await p.click('[data-stn="ok"]'); await ev(() => stafNag());
  check('„Erledigt“ beendet sie', !await nag());

  await ev(() => { favs['tv:1396'] = 1; favs['movie:27205'] = 1; saveFavs(); });
  check('❤ Serien sind von selbst dabei, Filme nicht', await ev(() => stafKeys().join() === 'tv:95396,tv:1396'));
  await ev(() => { favs['tv:1399'] = 1; staf['tv:95396'].neu.ok = 0; stafAuf(); }); await w(3000);
  await p.screenshot({ path: OUT + '/staffeln-liste.png' });
  check('Neues steht oben, alle geprüft', await ev(() => $('#stafList .stz').textContent.includes('Staffel 3 online') && !$('#stafList').textContent.includes('wird geprüft')), await ev(() => $('#stafList').innerText.split('\n').join(' ')));
  await p.click('[data-stx="tv:1396"]'); await w(300);
  const weg = await ev(() => !stafKeys().includes('tv:1396'));
  await p.click('#toast'); await w(300);
  check('✕ nimmt heraus, ↶ holt zurück, ❤ bleibt', weg && await ev(() => stafKeys().includes('tv:1396') && !!favs['tv:1396']));
  check('nichts ragt seitlich heraus', await ev(() => $('#stafDlg').scrollWidth <= $('#stafDlg').clientWidth + 1));
  await ev(() => $('#stafDlg').close()); await w(700);
  const vor = netz;
  await ev(() => { state.opts.notify.staf = false; }); await pruef();
  check('Schalter aus: keine Prüfung, kein Hinweis', netz === vor && !await nag());
  check('Sicherung enthält die Liste', await ev(() => backupText().includes('_staf')));

  // ✂ Kündigen
  await ev(() => {
    const ids = ['Netflix', 'Amazon Prime Video', 'Disney Plus', 'Apple TV', 'WOW', 'Paramount Plus', 'Crunchyroll', 'RTL+', 'MUBI', 'ARD Mediathek'];
    state.selected = state.groups.filter(g => ids.some(n => g.name.startsWith(n))).map(g => g.ids[0]);
    kuendAuf();
  });
  await w(700); await p.screenshot({ path: OUT + '/kuendigen.png' });
  const L = await ev(() => [...document.querySelectorAll('#kuendList a')].map(a => ({ n: a.querySelector('b').textContent, h: a.href, t: a.target })));
  const url = n => L.find(l => l.n.startsWith(n))?.h || '';
  check('Links zu den eigenen Diensten', url('Netflix').includes('help.netflix.com') && url('WOW').includes('wowtv.de') && url('Disney').includes('disneyplus.com') && url('RTL+').includes('my.plus.rtl.de') && L.every(l => l.t === '_blank'), L.map(l => l.n + ' → ' + l.h.slice(8, 45)).join(' | '));
  check('kostenlose Dienste fehlen, unbekannte öffnen die Suche', !L.some(l => l.n.startsWith('ARD')) && url('MUBI').includes('google.com/search'));
  check('Hinweis auf Buchung über Dritte', (await text('#kuendList')).includes('dort kündigen'));
  await ev(() => $('#kuendDlg').close()); await w(600);
  await ev(() => openSettings('#secProv')); await w(1200);
  await ev(() => $('#secProv [data-kuend]').click()); await w(400);
  check('aus ⚙ erreichbar', await ev(() => $('#kuendDlg').open));
  await browser.close(); finish(errors);
})();
