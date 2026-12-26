// Staffeln im Vergleich, Text je Staffel, Regie je Folge, Alter und andere Namen
const { start, check, finish, OUT } = require('./lib');
(async () => {
  const { browser, page: p, errors } = await start({}), ev = (f, a) => p.evaluate(f, a); p.setDefaultTimeout(30000); await p.setViewportSize({ width: 360, height: 800 });
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  await ev(() => { openDetail('tv', 1399); dTabAn = { k: 'tv:1399', t: 's' }; }); await p.waitForSelector('#dSeasonBody table', { state: 'attached' }); await ev(() => { const D = document.querySelector('#dSeasons'); dTabAuf?.(D); D.open = true; }); await p.waitForSelector('.stv'); await p.waitForTimeout(500);
  const r = await ev(() => ({ n: document.querySelectorAll('.stv > div').length, top: document.querySelectorAll('.stv .top').length, breit: document.querySelector('#detailBody').scrollWidth <= document.querySelector('#detailBody').clientWidth + 1, zu: [...document.querySelectorAll('.sovt')].every(x => x.hidden), sov: document.querySelectorAll('.sov').length }));
  check('Säulen: 8 Staffeln, beste gelb, passt in die Breite', r.n === 8 && r.top >= 1 && r.breit, JSON.stringify(r)); check('Texte sind erst zu', r.zu && r.sov > 3);
  await p.locator('.sov').first().click(); check('Staffel antippen zeigt den Text', await ev(() => !document.querySelector('.sovt').hidden && document.querySelector('.sovt').textContent.length > 30)); await p.locator('#dSeasons').screenshot({ path: OUT + '/st-staffeln.png' });
  await ev(() => { state.opts.reduceMotion = true; openEpHeat(1399, detailCache.get('tv:1399')); }); await p.waitForSelector('#epInfo'); const c = await ev(() => epHeatCache.get(1399)[0].eps[0].cr); check('Regie und Buch je Folge', /Regie: .+ · Buch: /.test(c), c);
  await p.locator('#epBody [data-i], #epBody [data-e], #epBody td button, #epBody .epc').first().click({ force: true }).catch(() => {}); await p.waitForTimeout(300); check('Folge antippen: kleine Zeile', await ev(() => !!document.querySelector('#epInfo .epcr'))); await p.screenshot({ path: OUT + '/st-folge.png' });
  await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await p.waitForTimeout(400);
  const per = async id => { await ev(i => openPerson(i, true), id); await p.waitForFunction(i => personState?.p?.id === i && document.querySelector('#credBody .phead'), id); return ev(() => document.querySelector('#credBody .phead').textContent.replace(/\s+/g, ' ')); };
  const a = await per(2); check('Alter und andere Namen', /geb\. .+\(\d\d\)/.test(a) && /Auch: Mark Richard Hamill/.test(a), a.slice(0, 150)); await p.screenshot({ path: OUT + '/st-person.png' }); const b = await per(3084); check('Todestag mit Alter', /gest\. .+\(mit 80\)/.test(b), b.slice(0, 160));
  const n = await ev(() => [pAlter({ birthday: '2000-12-31', deathday: '2020-12-30' }), pAlter({}), pNamen({ name: 'A B', also_known_as: ['Ａ山', 'a b', 'C D', 'Том'] }).join()]); check('Rechnung und nur lateinische Schrift', n[0] === 19 && n[1] === null && n[2] === 'C D', n.join('|'));
  await browser.close(); finish(errors);
})().catch(e => { console.error(e.message); process.exit(1); });
