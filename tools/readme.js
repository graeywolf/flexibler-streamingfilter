// Bilder für das README neu aufnehmen (nur die erfundene Beispiel-Welt).
//   python3 -m http.server 8861 &   dann   NODE_PATH=$(npm root -g) node tools/readme.js [ordner] [name …]
// Ohne Ordner landen sie direkt in bilder/readme/. Danach jedes Bild ansehen.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const BASE = process.env.BASE || 'http://localhost:8861/', ZIEL = path.resolve(process.argv[2] || path.join(__dirname, '../bilder/readme')), NUR = process.argv.slice(3), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-'));
fs.mkdirSync(ZIEL, { recursive: true });

// Einzelbilder zusammensetzen: Titelzeile oben, bei Abläufen gleiche Nachbarbilder zu einem längeren zusammenfassen
const PY = `
import json, sys
from PIL import Image, ImageDraw, ImageFont, ImageChops
j = json.load(open(sys.argv[1])); W = j['w']; bilder = []
def schrift(g):
    for f in ('/usr/share/fonts/truetype/inter/Inter-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        try: return ImageFont.truetype(f, g)
        except OSError: pass
    return ImageFont.load_default()
for f, ms in j['l']:
    i = Image.open(f).convert('RGB'); i = i.resize((W, round(i.height * W / i.width)), Image.LANCZOS)
    if j.get('t'):
        o = Image.new('RGB', (W, i.height + 76), '#1d2733'); d = ImageDraw.Draw(o); s = schrift(26); d.text(((W - d.textlength(j['t'], font=s)) / 2, 22), j['t'], font=s, fill='#fff'); o.paste(i, (0, 76)); i = o
    if bilder and ImageChops.difference(bilder[-1][0], i).getbbox() is None: bilder[-1][1] += ms
    else: bilder.append([i, ms])
if j.get('neben'):
    o = Image.new('RGB', (sum(b[0].width for b in bilder) + 28 * (len(bilder) - 1), max(b[0].height for b in bilder)), '#fff'); x = 0
    for b in bilder: o.paste(b[0], (x, 0)); x += b[0].width + 28
    bilder = [[o, 0]]
a = {'save_all': True, 'append_images': [b[0] for b in bilder[1:]], 'duration': [b[1] for b in bilder], 'loop': 0, 'minimize_size': True} if len(bilder) > 1 else {}
bilder[0][0].save(j['z'], quality=j.get('q', 82), method=5, **a)
`;
const setze = (name, l, extra = {}) => { const f = path.join(TMP, name + '.json'), py = path.join(TMP, 'setze.py'); fs.writeFileSync(py, PY); fs.writeFileSync(f, JSON.stringify({ w: 600, l, z: path.join(ZIEL, name + '.webp'), ...extra })); execFileSync('python3', [py, f], { stdio: 'inherit' }); console.log(name, Math.round(fs.statSync(path.join(ZIEL, name + '.webp')).size / 1024) + ' KB'); };

(async () => {
  const b = await chromium.launch();
  const seite = async (h, demo = true, dw = 360) => {
    const p = await b.newPage({ viewport: { width: dw, height: h }, deviceScaleFactor: 2, locale: 'de-DE', timezoneId: 'Europe/Berlin' }); p.setDefaultTimeout(20000);
    await p.goto(BASE + (demo ? '?demo=1' : '')); await p.waitForTimeout(demo ? 2500 : 1500); if (demo) await p.waitForSelector('#grid .card');
    if (demo) await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.opts.fx_saison = false; state.opts.gfxT = 0; document.querySelector('#toast')?.classList.remove('show'); });
    await p.waitForTimeout(500); return p;
  };
  let nr = 0; const bild = async (p, opt = {}) => { const f = path.join(TMP, `${String(++nr).padStart(4, '0')}.png`); await p.screenshot({ path: f, ...opt }); return f; };
  const ablauf = p => {   // Film aus Einzelbildern: ruhige Stellen kosten nur ein Bild
    const l = []; return { l,
      halt: async ms => l.push([await bild(p), ms]),
      lauf: async (n = 6) => { for (let i = 0; i < n; i++) { l.push([await bild(p), 90]); await p.waitForTimeout(40); } },
      async tipp(sel) {
        const e = p.locator(sel).first(); await e.waitFor(); const r = await e.boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2;
        await p.evaluate(([x, y]) => { const e = document.createElement('div'); e.id = 'rmTipp'; e.popover = 'manual'; e.style.cssText = `position:fixed;left:${x - 20}px;top:${y - 20}px;width:40px;height:40px;margin:0;padding:0;box-sizing:border-box;border:3px solid #fff;border-radius:50%;background:rgba(255,255,255,.35);pointer-events:none;overflow:hidden`; document.body.append(e); e.showPopover(); }, [x, y]);
        l.push([await bild(p), 420]); await p.evaluate(() => document.querySelector('#rmTipp').remove()); await p.mouse.click(x, y);
      } };
  };
  const macht = {
    async filtern() {
      const p = await seite(604), a = ablauf(p); await a.halt(1100); await a.tipp('#svcQuick [data-id="337"], #svcQuick button:last-of-type'); await a.lauf(6); await a.halt(1100);
      await p.evaluate(() => [...document.querySelectorAll('#moods .chip, #moods button')].find(x => /Komödie/.test(x.textContent))?.setAttribute('data-rm', '1')); await a.tipp('[data-rm]'); await a.lauf(6); await a.halt(1100);
      await a.tipp('#grid .card:nth-of-type(3) .poster'); await a.lauf(8); await p.waitForTimeout(600); await a.halt(2200); setze('filtern', a.l, { t: 'Dienst und Kategorie antippen', q: 70 }); await p.close();
    },
    async folgen() {
      const p = await seite(604), a = ablauf(p); await p.evaluate(() => { delete watch[Object.keys(watch).find(k => /Marisol/.test(watch[k].title))]; saveWatch(); for (const k in progress) if (/Marisol/.test(progress[k].title)) delete progress[k]; saveProgress(); loadView(true); }); await p.waitForTimeout(1200);
      await a.halt(900); await a.tipp('#grid .card:has-text("Marisol") .poster'); await a.lauf(7); await p.waitForTimeout(500); await a.halt(900); await a.tipp('#detailBody [data-act="watch"]'); await a.lauf(9); await p.waitForTimeout(900); await a.halt(800);
      await a.tipp('#detailBody [data-dt="s"]'); await a.lauf(4); await p.evaluate(() => { const e = [...document.querySelectorAll('#detailBody .ep, #detailBody [data-ep]')].find(x => x.offsetParent); e?.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(500); await a.halt(700);
      for (let i = 0; i < 3; i++) { await p.evaluate(i => { document.querySelector('[data-rm]')?.removeAttribute('data-rm'); [...document.querySelectorAll('#detailBody .ep, #detailBody [data-ep]')].filter(x => x.offsetParent)[i].setAttribute('data-rm', '1'); }, i); await a.tipp('[data-rm]'); await a.lauf(3); }
      await p.waitForTimeout(700); await a.halt(900); await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); state.view = 'watch'; renderNav(); loadView(true); scrollTo(0, 0); hideToast(); }); await p.waitForTimeout(1500); await a.halt(2600);
      setze('folgen', a.l, { t: 'Serie merken, Folgen abhaken', q: 70 }); await p.close();
    },
    async 'was-schauen'() {
      const p = await seite(676); await p.evaluate(() => openTonight()); await p.waitForTimeout(1500); await p.evaluate(() => [...document.querySelectorAll('dialog[open] button')].find(x => /90/.test(x.textContent))?.click()); await p.waitForTimeout(2500); setze('was-schauen', [[await bild(p), 0]], { t: 'Was schauen wir heute?' }); await p.close();
    },
    async sammelkarten() {
      const p = await seite(676); await p.evaluate(() => { state.pcards = true; state.view = 'people'; renderNav(); loadView(true); }); await p.waitForSelector('#cSort'); await p.waitForTimeout(3000); await p.evaluate(() => { hideToast(); scrollTo(0, 0); }); await p.waitForTimeout(500); setze('sammelkarten', [[await bild(p), 0]], { t: 'Sammelkarten' }); await p.close();
    },
    async statistik() {
      const p = await seite(676); await p.evaluate(() => { state.view = 'stats'; renderNav(); loadView(true); }); await p.waitForTimeout(3000); await p.evaluate(() => { hideToast(); const h = [...document.querySelectorAll('#stats h3, #stats summary, #stats h2')].find(x => /Geschmacks-Radar/.test(x.textContent)); h?.closest('details')?.setAttribute('open', ''); scrollTo(0, 0); const o = document.querySelector('header').getBoundingClientRect().bottom; h && scrollTo(0, h.getBoundingClientRect().top - 60); }); await p.waitForTimeout(1500); setze('statistik', [[await bild(p), 0]], { t: 'Eigene Statistik' }); await p.close();
    },
    async start() {
      const p = await seite(760, false); const r = await p.evaluate(() => { const a = [...document.querySelectorAll('dialog[open] button')].filter(x => /umschauen|Los geht/i.test(x.textContent)); a[0].scrollIntoView({ block: 'center' }); const q = a.map(x => x.getBoundingClientRect()); return { t: Math.min(...q.map(x => x.top)), b: Math.max(...q.map(x => x.bottom)) }; });
      await p.waitForTimeout(400); setze('start', [[await bild(p, { clip: { x: 0, y: Math.max(0, r.t - 16), width: 360, height: r.b - r.t + 74 } }), 0]]); await p.close();
    },
    async feedback() {
      const p = await seite(400, true, 390), mal = (sel, txt) => p.evaluate(([sel, txt]) => {
        document.querySelector('#fbm')?.remove(); const r = document.querySelector(sel).getBoundingClientRect(), e = document.createElement('div'); e.id = 'fbm'; e.popover = 'manual'; e.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;border:0;padding:0;background:none;pointer-events:none'; const x = r.left + r.width / 2, t = r.top - 9, l = Math.min(Math.max(x + 30, 20), 130);
        e.innerHTML = `<svg width="100%" height="100%" style="position:absolute;inset:0"><rect x="${r.left - 9}" y="${r.top - 7}" width="${r.width + 18}" height="${r.height + 14}" rx="14" fill="none" stroke="#ffd34d" stroke-width="3.5"/><path d="M${l + 70} ${t - 74} Q${l + 40} ${t - 24} ${x + 8} ${t - 9}" fill="none" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/><path d="M${x + 25} ${t - 24} L${x + 6} ${t - 8} L${x + 29} ${t - 5}" fill="none" stroke="#ffd34d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="position:absolute;left:${l}px;top:${t - 116}px;background:#ffd34d;color:#14161c;font:700 16px system-ui;padding:9px 14px;border-radius:12px">${txt}</div>`; document.body.append(e); e.showPopover();
      }, [sel, txt]), unten = () => p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
      await unten(); await p.waitForTimeout(1500); await unten(); await p.waitForTimeout(500); await mal('#footFeedback', 'Ganz unten in der App'); const a = await bild(p);
      await p.evaluate(() => { document.querySelector('#fbm').remove(); openHelp(); }); await p.waitForTimeout(1200); await p.evaluate(() => { document.querySelectorAll('.helpsec[open]').forEach(d => { d.open = false; }); document.querySelector('#helpFeedback').scrollIntoView({ block: 'end' }); }); await p.waitForTimeout(700); await mal('#helpFeedback', 'Oder oben hinter ⓘ');
      setze('feedback', [[a, 0], [await bild(p), 0]], { w: 780, neben: 1 }); await p.close();
    },
  };
  let rot = 0; for (const [n, f] of Object.entries(macht)) if (!NUR.length || NUR.includes(n)) await f().catch(e => { rot = 1; console.error('✗', n, e.message.split('\n')[0]); });
  await b.close(); fs.rmSync(TMP, { recursive: true, force: true }); process.exit(rot);
})();
