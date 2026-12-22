#!/usr/bin/env bash
# Prüfungen vor jedem Commit (laufen auch in GitHub Actions). Braucht nur bash, grep, python3, node.
# Optional: PRIVATE_TERMS="wort1|wort2" (Umgebungsvariable, NIE im Repository) – diese Wörter dürfen nirgends vorkommen.
set -u
cd "$(git rev-parse --show-toplevel)"
fail=0
bad() { echo "✗ $*"; fail=1; }
ok() { echo "✓ $*"; }

# 1) JavaScript-Syntax der App (und der Beta, falls vorhanden)
for f in index.html beta/index.html; do
  [ -f "$f" ] || continue
  tmp=$(mktemp --suffix=.js)
  sed -n '/^<script>$/,/^<\/script>$/p' "$f" | grep -v '^</\?script>$' > "$tmp"
  if node --check "$tmp" 2>/tmp/check_err.txt; then ok "JS-Syntax $f"; else bad "JS-Syntax $f"; cat /tmp/check_err.txt; fi
  rm -f "$tmp"
done

FILES=$(git ls-files -co --exclude-standard | grep -v '^archiv/' | grep -v '\.png$')

# 2) keine E-Mail-Adressen (außer der Co-Author-Adresse)
if grep -nIoE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' $FILES | grep -v 'noreply@anthropic.com' | grep -v '@media\|@keyframes\|@supports\|@import\|@font-face\|@page'; then
  bad "E-Mail-Adresse gefunden (siehe oben)"; else ok "keine E-Mail-Adressen"; fi

# 3) keine Schlüssel / Tokens / Sitzungs-Links
if grep -nIE 'eyJ[A-Za-z0-9_-]{30,}|apikey=[0-9a-f]{8}\b|api_key=[0-9a-f]{32}|ghp_[A-Za-z0-9]{20,}' $FILES; then bad "Schlüssel-ähnlicher Text gefunden"; else ok "keine Schlüssel"; fi
if grep -nIE 'Claude-Session: *https?://|claude\.ai/code/session_[A-Za-z0-9]' $FILES; then bad "Sitzungs-Link gefunden"; else ok "keine Sitzungs-Links"; fi

# 4) private Wörter (nur wenn die Umgebung sie mitbringt)
if [ -n "${PRIVATE_TERMS:-}" ]; then
  hits=$(git ls-files -co --exclude-standard | xargs -d '\n' grep -IilE "$PRIVATE_TERMS" 2>/dev/null)
  if [ -n "$hits" ]; then bad "privates Wort gefunden in: $(echo $hits)"; else ok "keine privaten Wörter"; fi
else echo "· PRIVATE_TERMS nicht gesetzt – private Wortliste übersprungen"; fi

# 5) Versionsnummern passen zusammen
V=$(grep -oP 'const VERSION = "\K[^"]+' index.html)
JV=$(python3 -c 'import json;print(json.load(open("version.json"))["version"])')
[ "$V" = "$JV" ] && ok "VERSION $V = version.json" || bad "VERSION $V ≠ version.json $JV"
grep -q "\"$V\": \[" index.html && ok "WHATSNEW hat $V" || bad "WHATSNEW ohne Eintrag für $V"
grep -q "^## v$V " CHANGELOG.md && ok "CHANGELOG hat v$V" || bad "CHANGELOG ohne Abschnitt v$V"

exit $fail
