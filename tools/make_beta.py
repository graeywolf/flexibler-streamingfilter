#!/usr/bin/env python3
"""Erzeugt beta/index.html aus einer index.html (Standard: der Entwicklungsstand vom Branch dev).

Die Beta läuft unter .../flexibler-streamingfilter/beta/ und darf die Live-Daten NIE verändern:
- eigener Speicher: alle localStorage-Schlüssel su_… werden zu sb_…
- eigene IndexedDB ("streamingfilter-beta" statt "streamingfilter")
- kein Service Worker (sw.js lässt /beta/ außerdem in Ruhe)
- beim ersten Start einmalige KOPIE der Live-Daten (su_ → sb_), danach getrennt
- Banner oben: BETA, "Daten neu kopieren", Link zur normalen App

Aufruf: python3 tools/make_beta.py QUELLE.html [ZIEL.html]
"""
import json, re, sys, pathlib

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
dst = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "beta/index.html")
s = src.read_text(encoding="utf-8")

def sub1(old, new):
    global s
    n = s.count(old)
    if n != 1:
        sys.exit(f"make_beta: erwartet genau 1x {old[:60]!r}, gefunden {n}x – Skript anpassen")
    s = s.replace(old, new)

# 1) eigener Speicher
if re.search(r"[A-Za-z0-9]su_", s):
    sys.exit("make_beta: 'su_' kommt in einem anderen Wort vor – Ersetzung wäre unsicher")
s = s.replace("su_", "sb_")
sub1('indexedDB.open("streamingfilter", 1)', 'indexedDB.open("streamingfilter-beta", 1)')
# 2) kein Service Worker, Update-Prüfung gegen beta/version.json
sub1('navigator.serviceWorker.register("sw.js")', 'Promise.resolve()')
sub1('fetch("./version.json?u="', 'fetch("./beta/version.json?u="')
# 2b) Personenbilder: eigene Kopie unter beta/bilder/ (publish_beta.sh legt sie dort ab)
if 'BILD = "bilder/"' in s:
    sub1('BILD = "bilder/"', 'BILD = "beta/bilder/"')
# 2c) Zeitstrahl- und Märchen-Daten: eigene Kopie unter beta/daten/
s = s.replace('fetch("daten/', 'fetch("beta/daten/')
s = s.replace('MB_JS = "daten/', 'MB_JS = "beta/daten/')
s = s.replace('hol("daten/', 'hol("beta/daten/')
s = s.replace('src="daten/probe.js"', 'src="beta/daten/probe.js"')
s = s.replace('const ANL = "anleitung.html"', 'const ANL = "beta/anleitung.html"')
# 3) Bilder/Manifeste liegen eine Ebene höher
sub1("<head>", '<head>\n<base href="../">')
s = re.sub(r"<title>(.*?)</title>", r"<title>BETA · \1</title>", s, count=1)
# 3b) eigene installierbare App: eigenes Manifest + Symbole mit BETA-Band (icons/beta/)
sub1('setLink("manifest", v === "dark" ? "manifest.webmanifest" : `manifest-${v}.webmanifest`);', 'setLink("manifest", "beta/manifest.webmanifest");')
sub1('const iconDir = v => (v && v !== "dark" ? `icons/${v}/` : "icons/");', 'const iconDir = v => "icons/beta/";')
# 4) einmalige Kopie der Live-Daten + Banner
copy_js = """<script>
// BETA: beim ersten Start die Live-Daten kopieren (nur lesen, nie zurückschreiben)
(function () {
  const has = Object.keys(localStorage).some(k => k.startsWith("sb_"));
  window.betaCopy = function () {
    Object.keys(localStorage).filter(k => k.startsWith("sb_")).forEach(k => localStorage.removeItem(k));
    Object.keys(localStorage).filter(k => k.startsWith("su_")).forEach(k => localStorage.setItem("sb_" + k.slice(3), localStorage.getItem(k)));
  };
  if (!has) window.betaCopy();
})();
</script>"""
banner = """<div id="betaBar" style="position:sticky;top:0;z-index:999;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;padding:4px 8px;font:600 12px system-ui,sans-serif;background:#7c3aed;color:#fff">
  🧪 BETA · eigene Datenkopie, deine echte App bleibt unberührt
  <button onclick="if(confirm('Beta-Daten löschen und neu aus der echten App kopieren?')){betaCopy();location.reload()}" style="font:inherit;padding:2px 8px;border-radius:8px;border:0">Daten neu kopieren</button>
  <a href="./" style="color:#fff">zur echten App</a>
</div>"""
m = re.search(r"<body[^>]*>", s)
if not m:
    sys.exit("make_beta: <body> nicht gefunden")
s = s[:m.end()] + "\n" + copy_js + "\n" + banner + s[m.end():]

dst.parent.mkdir(parents=True, exist_ok=True)
manifest = {"name": "Streamingfilter BETA", "short_name": "SF Beta", "description": "Test-Version des Flexiblen Streamingfilters (eigene Datenkopie).",
  "lang": "de", "id": "./", "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#121419", "theme_color": "#7c3aed",
  "icons": [{"src": "../icons/beta/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "../icons/beta/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "../icons/beta/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
(dst.parent / "manifest.webmanifest").write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
dst.write_text(s, encoding="utf-8")
ver = re.search(r'const VERSION = "([^"]+)"', s).group(1)
(dst.parent / "version.json").write_text(json.dumps({"version": ver}) + "\n", encoding="utf-8")
print(f"Beta {ver} geschrieben: {dst}")
