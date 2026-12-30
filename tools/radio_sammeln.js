#!/usr/bin/env node
// Sammler fürs Radio: node tools/radio_sammeln.js [alt.json] neu.json
// Liest offizielle Neuigkeiten-Feeds (ohne Schlüssel) und schreibt eine kleine Datei. Fremde Texte werden zu reinem Text, nur https-Links der jeweiligen Seite bleiben.
// Fällt ein Feed aus, bleiben seine bisherigen Einträge stehen. Fallen alle aus, endet der Lauf mit einem Fehler.
const fs = require('fs'), TAG = 864e5, TAGE = 183, JE = 250;
const QUELLEN = [
  { w: 'claude', url: 'https://claude.com/changelog/rss.xml', host: /(^|\.)(claude\.com|anthropic\.com)$/ },
  { w: 'codex', url: 'https://openai.com/products/release-notes/rss.xml', host: /(^|\.)openai\.com$/, art: k => k.includes('chatgpt') },
  { w: 'gemini', url: 'https://blog.google/products/gemini/rss/', host: /(^|\.)(blog\.google|deepmind\.google)$/, art: k => k.some(x => ['Gemini App', 'Gemini models', 'Google Labs'].includes(x)) && !k.some(x => ['Google.org', 'Nonprofits', 'Arts & Culture'].includes(x)) },
  { w: 'mistral', url: 'https://mistral.ai/rss.xml', host: /(^|\.)mistral\.ai$/ },
];
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const ent = s => s.replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|(\w+));/gi, (g, h, d, n) => { if (n) return ENT[n] ?? ' '; const c = h ? parseInt(h, 16) : +d; return c > 31 && c < 0x110000 ? String.fromCodePoint(c) : ' '; });
const rein = (s, n) => { let t = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'); if (/&lt;/.test(t)) t = ent(t); t = ent(t.replace(/<\/(p|li|h\d|div)>/gi, ' ').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …' : t; };
function lesen(xml, q, jetzt = Date.now()) {
  const l = [];
  for (const [, i] of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)) {
    const feld = t => (new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`).exec(i) || [, ''])[1], k = [...i.matchAll(/<category\b[^>]*>([\s\S]*?)<\/category>/g)].map(m => rein(m[1], 60));
    const t = Date.parse(rein(feld('pubDate'), 60)), n = rein(feld('title'), 140); let u; try { u = new URL(rein(feld('link'), 400)); } catch { continue; }
    if (!n || !(t > jetzt - TAGE * TAG && t < jetzt + TAG) || u.protocol !== 'https:' || !q.host.test(u.hostname) || (q.art && !q.art(k))) continue;
    l.push({ w: q.w, t: new Date(t).toISOString(), n, x: rein(feld('description'), 260), u: u.href });
  }
  return l;
}
// alt = bisherige Einträge: kurze Feeds vergessen Älteres, die Datei nicht
const dazu = (neu, alt, jetzt = Date.now()) => { const da = new Set(), l = [...neu, ...alt].filter(e => { const s = e.w + e.u; if (da.has(s) || !(Date.parse(e.t) > jetzt - TAGE * TAG)) return false; da.add(s); return true; }); return l.sort((a, b) => b.t < a.t ? -1 : b.t > a.t ? 1 : 0); };
async function los(altDatei, ziel) {
  let alt = []; try { const a = JSON.parse(fs.readFileSync(altDatei, 'utf8')); if (Array.isArray(a.l)) alt = a.l; } catch { console.log('keine bisherige Datei'); }
  const teile = await Promise.all(QUELLEN.map(async q => { try { const r = await fetch(q.url, { headers: { 'user-agent': 'streamingfilter-radio/1.0' }, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error('HTTP ' + r.status); const l = lesen(await r.text(), q); if (!l.length) throw new Error('kein Eintrag erkannt'); console.log(`${q.w}: ${l.length}`); return { l, ok: true }; } catch (e) { console.log(`${q.w}: ausgefallen (${e.message})`); return { l: [] }; } }));
  if (!teile.some(x => x.ok)) { console.error('Kein Feed erreichbar'); process.exit(1); }
  const l = QUELLEN.flatMap((q, i) => dazu(teile[i].l, alt.filter(e => e.w === q.w)).slice(0, JE)); fs.writeFileSync(ziel, JSON.stringify({ stand: new Date().toISOString(), l }).replace(/},{/g, '},\n{') + '\n'); console.log(`${l.length} Einträge, ${Math.round(fs.statSync(ziel).size / 1024)} KB`);
}
module.exports = { lesen, dazu, rein, QUELLEN };
if (require.main === module) { const a = process.argv.slice(2); los(a.length > 1 ? a[0] : '', a.at(-1)); }
