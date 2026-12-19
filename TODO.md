# TODO / Notizen

## Wenn das Repository öffentlich wird
- [x] Repository auf **öffentlich** gestellt. Vorher geprüft: keine Schlüssel und keine E-Mail-Adressen in der Geschichte.
- [x] **GitHub Pages** eingeschaltet (Branch `main`, root)
  - [x] Die App als `index.html` ausliefern, alte Versionen in `archiv/`
  - [x] Web-App-Manifest, App-Symbol, Service Worker (offline, Update-Hinweis)
  - [ ] Auf dem Handy testen: installieren, Trailer in der App, Update-Hinweis
- [x] In den GitHub-E-Mail-Einstellungen „Keep my email addresses private“ und „Block command line pushes that expose my email“ aktivieren
- [ ] **`.github/FUNDING.yml`** für den GitHub-Sponsor-Knopf anlegen, sobald die echten Links feststehen (Ko-fi, Buy Me a Coffee, PayPal)
- [ ] **Impressum** prüfen, sobald die App öffentlich mit Unterstützen-Knopf angeboten wird
- [ ] Daten-Umzug: Lokale Datei und Pages-Adresse haben getrennte Speicher, deshalb einmal ⚙ → Sichern & Laden

## Unterstützen-Knopf
- [ ] Eigene Links in `SUPPORT_LINKS` oben in der HTML-Datei eintragen (Ko-fi, Buy Me a Coffee, PayPal) und nicht benötigte leer lassen

## Feedback-Knopf
- [ ] Anonymes Formular anlegen (z. B. Tally oder Google Formulare) und den Link in `FEEDBACK_LINKS.form` eintragen
- [ ] Im Repository **Discussions** einschalten (Settings → General → Features) und den Link in `FEEDBACK_LINKS.board` eintragen

## Für spätere Apps unter graeywolf.github.io
- [ ] Alle Apps unter `graeywolf.github.io` teilen sich **einen** Browser-Speicher. Jede neue App braucht deshalb ein eigenes Präfix für localStorage (diese hier nutzt `su_`), z. B. `xy_`.

## Grundsätze
- Jeder Nutzer holt sich seinen **eigenen TMDB-Schlüssel**, kein geteilter Schlüssel.
- Keine Schlüssel und keine persönlichen Daten in Dateien oder Commits.
