// 📚 Bücherwand in Gesehen und Merkliste (v4.55). Wikidata echt, Cover nachgestellt
const { start, check, finish, OUT } = require('./lib');
const fs = require('fs'), path = require('path');
(async () => {
  const liste = [['movie', 120], ['movie', 438631], ['movie', 278], ['movie', 671], ['movie', 550], ['movie', 27205], ['movie', 694], ['tv', 1399], ['tv', 1429], ['tv', 1396]];
  const { browser, ctx, page: p, errors } = await start({ seen: liste });
  const w = t => p.waitForTimeout(t), ev = (f, a) => p.evaluate(f, a);
  const warte = (f, a, t = 70000) => p.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
  const bild = fs.readFileSync(path.join(__dirname, '../icons/icon-192.png'));
  let such = 0, sparql = 0, tot = false;
  await ctx.route('https://openlibrary.org/**', r => {
    such++;
    const q = new URL(r.request().url()).searchParams.get('q');
    const autor = q.split(' ').pop();
    r.fulfill({ json: { docs: autor === 'King' ? [] : [{ title: q, author_name: ['X ' + autor], cover_i: 1 }] }, headers: { 'access-control-allow-origin': '*' } });
  });
  await ctx.route('https://covers.openlibrary.org/**', r => r.fulfill({ contentType: 'image/png', body: bild }));
  await ctx.route('https://graphql.anilist.co/**', r => r.abort());
  await ctx.route('https://query.wikidata.org/**', r => { sparql++; return tot ? r.abort() : r.fallback(); });

  await ev(() => { state.view = 'seen'; state.opts.wallIn_seen = true; saveOpts(); renderNav(); loadView(true); });
  await warte(() => document.querySelector('[data-wb]'));
  check('Knopf steht in der Poster-Wand', await ev(() => !!document.querySelector('[data-wb]') && document.querySelectorAll('.wp').length === 10));

  tot = true;
  await p.click('[data-wb]');
  check('Wikidata weg: klare Meldung mit Nochmal', await warte(() => document.querySelector('[data-bwr]'), null, 20000));
  tot = false;
  await p.click('[data-bwr]');
  check('Bücher erscheinen', await warte(() => document.querySelectorAll('.bk').length > 4), await ev(() => document.querySelectorAll('.bk').length + ' Bücher'));
  await w(3500);
  const l = await ev(() => [...document.querySelectorAll('.bk')].map(b => ({ k: b.dataset.k, n: b.querySelector('b').textContent, a: b.querySelector('small').textContent, c: !!b.querySelector('.bkc') })));
  const hat = k => l.find(x => x.k === k);
  check('nur Titel mit Vorlage, Inception und Breaking Bad fehlen', !!hat('movie:438631') && !!hat('tv:1429') && !hat('movie:27205') && !hat('tv:1396'), l.map(x => x.n + ' (' + x.a + ')').join(', '));
  check('Cover geladen, sonst gezeichneter Buchdeckel', hat('movie:438631')?.c && l.some(x => !x.c), such + ' Anfragen');
  check('A–Z sortiert', JSON.stringify(l.map(x => x.n)) === JSON.stringify(l.map(x => x.n).sort((a, b) => a.localeCompare(b, 'de'))));
  await p.screenshot({ path: OUT + '/buchwand.png' });
  check('nichts ragt seitlich heraus', await ev(() => document.documentElement.scrollWidth <= innerWidth + 1));

  const vor = [sparql, such];
  await p.click('[data-bs="autor"]'); await w(1500);
  check('Umsortieren fragt nicht neu', sparql === vor[0] && await ev(() => document.querySelector('[data-bs="autor"]').classList.contains('on')), `Wikidata ${sparql - vor[0]}, Cover ${such - vor[1]}`);
  await p.click('.bk[data-k="movie:438631"]');
  await warte(() => $('#buchDlg').open); await p.click('#buchBox .on[data-vgo]');
  check('Antippen öffnet den Film', await warte(() => $('#detail').open && detailKey === 'movie:438631', null, 15000));
  await ev(() => { $('#detail').close(); $('#buchDlg').close(); }); await w(700);

  await p.click('[data-wb]'); await w(900);
  check('nochmal antippen: wieder Poster', await ev(() => !document.querySelector('.bk') && document.querySelectorAll('.wp').length === 10));
  await p.click('[data-wb]'); await w(900); await p.click('[data-wl]'); await w(900);
  check('🔎 Lupe löst die Bücher ab', await ev(() => !state.opts.wallBuch && state.opts.wallBlob && !!document.querySelector('.blob')));
  await p.click('[data-wb]'); await w(1200);
  check('… und umgekehrt', await ev(() => !!document.querySelector('.bk') && !document.querySelector('.blob')));

  await ev(() => openSettings('#secTitle')); await w(900);
  check('Schalter in ⚙ ist an', await ev(() => $('#optBuch').checked));
  await ev(() => { $('#optBuch').click(); $('#settings').close(); loadView(true); }); await w(1200);
  check('ausgeschaltet: Knopf weg, Poster da', await ev(() => !document.querySelector('[data-wb]') && !document.querySelector('.bk') && document.querySelectorAll('.wp').length === 10));
  await browser.close(); finish(errors);
})();
