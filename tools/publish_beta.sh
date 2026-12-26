#!/usr/bin/env bash
# Stellt den Stand eines Branches (Standard: dev) als Beta unter /beta/ online.
# Ändert auf main NUR den Ordner beta/ – die echte App (index.html) bleibt unberührt.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
SRC=${1:-dev}
back=$(git rev-parse --abbrev-ref HEAD)
[ -z "$(git status --porcelain)" ] || { echo "Arbeitskopie nicht sauber – erst committen."; exit 1; }
tools/gruen.sh --ist "$SRC" || { echo "Erst testen: tools/gruen.sh <betroffene Tests>"; exit 1; }   # Sperre: nur ein grün getesteter Stand geht raus
tmp=$(mktemp --suffix=.html)
git show "$SRC:index.html" > "$tmp"
mk=$(mktemp --suffix=.py); git show "$SRC:tools/make_beta.py" > "$mk"   # Skript passend zum Stand, nicht das von main
git fetch -q origin main && git checkout -q main && git merge -q --ff-only FETCH_HEAD
python3 "$mk" "$tmp" beta/index.html
git checkout -q "$SRC" -- beta/manifest.webmanifest beta/icons   # App-Manifest + Symbole der Kurzbefehle
rm -rf beta/bilder beta/daten; git archive "$SRC" bilder daten anleitung.html | tar -x -C beta   # Personenbilder, Zeitstrahl-Daten
tools/check.sh
git add beta
if git diff --cached --quiet; then echo "Beta unverändert."; else
  git commit -q -m "Beta: Stand von $SRC ($(git rev-parse --short "$SRC"))" ${COAUTHOR:+-m "$COAUTHOR"}
  for i in 1 2 3 4; do git push -q origin main && break; sleep $((i*2)); done
  echo "Beta veröffentlicht: https://graeywolf.github.io/flexibler-streamingfilter/beta/"
fi
git checkout -q "$back"
rm -f "$tmp" "$mk"
