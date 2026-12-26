#!/usr/bin/env bash
# Vermerkt, dass genau dieser Stand von index.html die betroffenen Tests bestanden hat.
#   tools/gruen.sh v486 smoke …   Tests laufen lassen (rote einmal allein wiederholen), bei Grün vermerken
#   tools/gruen.sh --ist [Branch] prüft, ob der Stand (Arbeitskopie oder Branch) vermerkt ist
set -u
cd "$(git rev-parse --show-toplevel)"
V="$(git rev-parse --absolute-git-dir)/gruen"
stand() { if [ -n "${1:-}" ]; then git rev-parse "$1:index.html"; else git hash-object index.html; fi; }
if [ "${1:-}" = --ist ]; then
  h=$(stand "${2:-}"); if grep -qs "^$h " "$V"; then echo "grün: $(grep "^$h " "$V" | tail -1 | cut -c42-)"; exit 0; fi
  echo "✗ Dieser Stand von index.html ist nicht grün getestet."; exit 1
fi
[ $# -gt 0 ] || { echo "Welche Tests? Beispiel: tools/gruen.sh smoke lauf15"; exit 1; }
for t in "$@"; do [ -f "tests/$t.test.js" ] || { echo "✗ tests/$t.test.js gibt es nicht"; exit 1; }; done
h=$(stand); PORT=${PORT:-$((8300 + RANDOM % 400))}; L=$(mktemp -d); export NODE_PATH=${NODE_PATH:-$(npm root -g)} BASE="http://localhost:$PORT/"
python3 -m http.server "$PORT" >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null; rm -rf "$L"' EXIT; sleep 1
# Bremse für den ganzen Rechner: alle Klone zusammen höchstens PLAETZE Tests gleichzeitig, sonst werden Tests nur durch Überlast rot
P="${TMPDIR:-/tmp}/gruen-plaetze"; mkdir -p "$P"
one() { local i fd; while :; do for i in $(seq "${PLAETZE:-5}"); do exec {fd}>"$P/$i"; if flock -n "$fd"; then timeout 300 node "tests/$1.test.js" > "$L/$1" 2>&1; echo $? > "$L/$1.rc"; exec {fd}>&-; return; fi; exec {fd}>&-; done; sleep 0.5; done; }
for t in "$@"; do while [ "$(jobs -rp | wc -l)" -gt "${JOBS:-4}" ]; do sleep 0.3; done; one "$t" & done
while [ "$(jobs -rp | wc -l)" -gt 1 ]; do sleep 0.3; done
rot=()
for t in "$@"; do [ "$(cat "$L/$t.rc")" = 0 ] || { echo "$t: rot, noch einmal allein"; grep -a "✗\|rror" "$L/$t" | cut -c1-250; one "$t"; [ "$(cat "$L/$t.rc")" = 0 ] || { rot+=("$t"); grep -a "✗\|rror" "$L/$t" | cut -c1-300; }; }; done
[ ${#rot[@]} = 0 ] || { echo "✗ rot: ${rot[*]}"; exit 1; }
[ "$(stand)" = "$h" ] || { echo "✗ index.html wurde während der Tests geändert – noch einmal."; exit 1; }
echo "$h $(date -u +%FT%TZ) $*" >> "$V"; echo "grün: $*"
