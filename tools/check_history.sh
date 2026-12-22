#!/usr/bin/env bash
# Durchsucht die GESAMTE Git-Geschichte (alle Commit-Texte und alle jemals eingecheckten Änderungen)
# nach Schlüsseln, E-Mail-Adressen, Sitzungs-Links und – falls gesetzt – privaten Wörtern (PRIVATE_TERMS).
# Braucht die volle Geschichte (in GitHub Actions: fetch-depth: 0).
set -u
cd "$(git rev-parse --show-toplevel)"
fail=0
bad() { echo "✗ $*"; fail=1; }
ok() { echo "✓ $*"; }
KEYS='eyJ[A-Za-z0-9_-]{30,}|apikey=[0-9a-f]{8}\b|api_key=[0-9a-f]{32}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}'
SESS='Claude-Session: *https?://|claude\.ai/code/session_[A-Za-z0-9]'
MAIL='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
n=$(git rev-list --all | wc -l)

msgs=$(git log --all --format='%H%n%B')
hit=$(echo "$msgs" | grep -nIE "$KEYS|$SESS"); [ -z "$hit" ] && ok "Commit-Texte ($n): keine Schlüssel/Sitzungs-Links" || { bad "Commit-Texte: Treffer"; echo "$hit" | head -5; }
hit=$(echo "$msgs" | grep -oIE "$MAIL" | grep -v 'noreply@anthropic.com\|@users.noreply.github.com' | sort -u); [ -z "$hit" ] && ok "Commit-Texte: keine E-Mail-Adressen" || { bad "Commit-Texte: E-Mail-Adressen"; echo "$hit" | head -5; }

# Änderungen aller Commits (nur hinzugefügte Zeilen, Textdateien)
diffs=$(git log --all -p --no-color --format='commit %h' -- . ':(exclude)*.png' ':(exclude)archiv/*' | grep -E '^(commit |\+)')
hit=$(echo "$diffs" | grep -IE "^\+.*($KEYS|$SESS)" | head -5); [ -z "$hit" ] && ok "Änderungen: keine Schlüssel/Sitzungs-Links" || { bad "Änderungen: Treffer"; echo "$hit"; }
hit=$(echo "$diffs" | grep -E '^\+' | grep -oIE "$MAIL" | grep -v 'noreply@anthropic.com\|@users.noreply.github.com' | sort -u | head -5); [ -z "$hit" ] && ok "Änderungen: keine E-Mail-Adressen" || { bad "Änderungen: E-Mail-Adressen"; echo "$hit"; }
# Autoren-Angaben der Commits
hit=$(git log --all --format='%ae%n%ce' | sort -u | grep -v 'noreply'); [ -z "$hit" ] && ok "Autoren: nur noreply-Adressen" || { bad "Autoren mit echter Adresse"; echo "$hit" | sed 's/^\(..\).*@/\1…@/'; }

if [ -n "${PRIVATE_TERMS:-}" ]; then
  c=$( { echo "$msgs"; git log --all -p --no-color -- . ':(exclude)*.png'; } | grep -ciE "$PRIVATE_TERMS")
  [ "$c" = 0 ] && ok "keine privaten Wörter in der Geschichte" || bad "private Wörter in der Geschichte: $c Zeilen (Details lokal mit grep ansehen, nicht ausgeben)"
else echo "· PRIVATE_TERMS nicht gesetzt – private Wortliste übersprungen"; fi
exit $fail
