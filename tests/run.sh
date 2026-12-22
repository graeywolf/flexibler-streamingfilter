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
fail=0
for t in tests/*.test.js; do
  echo "== $t"
  timeout 600 node "$t" || fail=1
done
exit $fail
