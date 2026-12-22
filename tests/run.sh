#!/usr/bin/env bash
# Startet einen kleinen Webserver auf dem Repository und lässt alle tests/*.test.js laufen.
#   tests/run.sh                 echte App (index.html)
#   PAGE=beta/index.html tests/run.sh   die Beta
#   SLOW=1 tests/run.sh          inklusive Wikidata-Teile
# Screenshots landen in tests/out/ (nicht im Repository).
set -u
cd "$(git rev-parse --show-toplevel)"
PORT=${PORT:-8769}
python3 -m http.server "$PORT" -d . >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
export BASE="http://localhost:$PORT/"
# Mehrere Tests gleichzeitig (JOBS=1 = nacheinander); die Zeitmessung läuft danach allein.
fail=0; JOBS=${JOBS:-4}; LOGS=$(mktemp -d)
one() { local n; n=$(basename "$1"); timeout 600 node "$1" > "$LOGS/$n.log" 2>&1; echo $? > "$LOGS/$n.rc"; }
for t in tests/*.test.js; do
  case "$t" in */perf.test.js) continue;; esac
  while [ "$(jobs -rp | wc -l)" -gt "$JOBS" ]; do sleep 0.3; done   # der Webserver zählt als einer mit
  one "$t" &
done
while [ "$(jobs -rp | wc -l)" -gt 1 ]; do sleep 0.3; done
one tests/perf.test.js
for t in tests/*.test.js; do
  n=$(basename "$t"); echo "== $t"; cat "$LOGS/$n.log"
  [ "$(cat "$LOGS/$n.rc" 2>/dev/null)" = 0 ] || { echo "✗ $n fehlgeschlagen"; fail=1; }
done
rm -rf "$LOGS"
exit $fail
