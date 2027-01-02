# TODO / Notizen

> Ideen sammeln hier. Was gebaut werden soll, steht mit Abnahme-Kriterium in `BACKLOG.md`; Regeln für Claude in `CLAUDE.md`.

## Wenn das Repository öffentlich wird
- [x] Repository auf **öffentlich** gestellt. Vorher geprüft: keine Schlüssel und keine E-Mail-Adressen in der Geschichte.
- [x] **GitHub Pages** eingeschaltet (Branch `main`, root)
  - [x] Die App als `index.html` ausliefern, alte Versionen in `archiv/`
  - [x] Web-App-Manifest, App-Symbol, Service Worker (offline, Update-Hinweis)
  - [x] Auf dem Handy testen: installieren, Trailer in der App, Update-Hinweis *(geprüft nach 4.12)*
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
- **Übersichtlich-Modus (seit 4.4, Standard aus):** Alles, was Bedienung umbaut oder verschiebt, hängt am Schalter ⚙ → 🧭 (aus = Stand 4.3). Kommt etwas Neues in eine Leiste/ein Menü des Übersichtlich-Modus, braucht es einen **zweiten Platz**, an dem es auch bei „aus“ erreichbar ist. Neue Funktionen immer auch in ⓘ → „Alles auf einen Blick“ eintragen.


## Gemerkt nach 4.4.5 – für den nächsten Plan
- [x] **Zurück-Taste (Android)** *(4.5)*: Zurück soll immer auf die zuletzt angeklickte Seite führen – auch zwischen Reitern, Unterseiten und Ansichten, nicht nur bei offenen Fenstern.
- [x] **🃏 Sortierung „Bekannte Gesichter“** *(4.14: nach geschätzter Bildschirmzeit)* (Name offen): Karten nach „wie gut kenne ich die Person“ sortieren – wer in mehr gesehenen Serien/Filmen vorkommt (evtl. auch nach Folgen gewichtet), steht weiter oben.
- [x] **❓ „Kennst du das?“ – Gesehen-Liste nachpflegen** *(4.5; TMDB-Abgleich braucht keinen eigenen Schalter: gesehen ohne Sterne wird nicht abgeglichen, ↓ Merken wie sonst auch)*:
  - Große Karte (Bild, Titel, Jahr); bei Serien alle Staffeln mit Folgenzahl und Status (läuft / abgeschlossen / abgesetzt) plus **Direktlink** zum Anbieter, um den eigenen Stand nachzusehen.
  - **Serien (Skizze 2026-12):** oben ca. ⅓ Titelbild, Name, Jahre, Staffeln/Folgen, Status-Chip (abgeschlossen/läuft/abgesetzt), „heute bei …“ (Anbieter-Hinweis: unwahrscheinlich, wenn man den Dienst nie hatte) und Direktlink. Darunter Staffel-Plakate (TMDB hat eigene Plakate pro Staffel, w154 ≈ 10–20 KB) mit Jahr und Folgenzahl, antippen = gesehen; lange drücken = Kurzbeschreibung der Staffel (gibt TMDB meist auf Deutsch, keine KI nötig). Hochformat bleibt Standard.
  - Wischen: → gesehen, ← nicht gesehen, ↑ unsicher (kommt später wieder); ↓ auf die Merkliste – **in der Oberfläche an-/abschaltbar** (Standard aus, damit es schnell und einfach bleibt). Alles auch als Knöpfe, ↶ Rückgängig.
  - Serien „gesehen“: Staffel-Chips antippen („bis Staffel 3“), nichts antippen = alle.
  - Nach N Titeln **Bestätigungs-Übersicht** zum Überfliegen und Korrigieren; N in der Oberfläche einstellbar (Start 20, später höher).
  - Quellen: 🎲 App rät (Lücken in Filmreihen, gleiche Leute, TMDB-Empfehlungen, alte Merkliste-Einträge) · 🏷 Kategorie (+ Zeitraum, Beliebtheit) · 👤 Person mit Reitern „Beliebt“ und „Kennst du wahrscheinlich“ (nach Verbindungen zu dir sortiert), mehrere Personen verknüpfbar (z. B. Bud Spencer + Terence Hill) · 🎬 Filmreihen **plus verwandte Titel** (Spin-offs, Serie/Film mit gleichem Namensteil, z. B. Witcher-Serie + Spin-off, Percy Jackson Film + Serie) · 🔥 Top-Listen.
  - Nachgetragenes als „nachgetragen, ohne Datum“ speichern (zählt nicht in Zeit-Statistiken); Karten-Freischaltungen gesammelt am Rundenende melden; „nicht gesehen“ merken + Knopf zum Zurücksetzen in den Einstellungen; nächste Titel im Hintergrund vorladen; TMDB-Konto-Abgleich dafür extra schaltbar.
- [x] **Langes Drücken überall** *(4.5)*: jede Titel-Kachel → schon gesehen (früher/heute), merken, Liebling; Serien: alle Folgen / jetzt nicht / Folgen einzeln.
- [x] **🧵 Entdeckungspfad** *(4.5)*: Person nochmal antippen = Fenster mit allen Filmen & Serien.
- [x] _(Import seit 4.15 gebaut; alte Einträge korrigieren laut Besitzer nicht nötig)_ **Bulk-Import ohne Datum:** Per Import hinzugefügte Gesehen-Einträge als „nachgetragen, ohne Datum“ statt „heute geschaut“; prüfen, ob die Herkunft alter Einträge gespeichert ist, um sie nachträglich herauszurechnen.
- [ ] **Bilderkennung – Neben-Projekt, auf später verschoben.** Schritte, falls es losgeht:
  1. TMDB-API-Bedingungen (Stand 20.10.2023) beachten: verbieten wörtlich, TMDB-Inhalte „in connection with … a machine learning (ML) or artificial intelligence (AI) based Application“ zu nutzen; Cache max. 6 Monate. Gesichtserkennung fällt wohl darunter → **vorher schriftlich bei TMDB nachfragen** (API-Support-Forum), ohne Antwort nichts veröffentlichen.
  2. Datenschutz klären: Gesichtserkennung = biometrische Verarbeitung (DSGVO); nur Bild-Pfade ↔ Personen-IDs speichern, keine Gesichtsdaten.
  3. Privat testen (nur in der Sitzung, nichts veröffentlichen): Stichprobe ~10 Serien, Trefferquote prüfen.
  4. Erst dann: eigenes Repo + automatischer Lauf (GitHub Actions), beliebte Titel zuerst, Merkliste nur gemischt in großen Paketen und als geheimer Wert, Repo ohne Verlauf, Datei alle < 6 Monate neu.
  5. App liest die Datei und ersetzt Titelbilder durch erkannte Szenen.
- Entschieden: Englische Schlagwörter auf der Kartenvorderseite bleiben.
- [x] **🌌 Serien-/Filmuniversum** *(4.11: 🌠 Universum im Titel-Fenster)*: über die Filmreihe hinaus alles aus einem Franchise/Universum (Marvel → auch Serien; The Boys → Gen V). Daten: Wikidata P8345 (Franchise) / P1434 (fiktives Universum) → TMDB-IDs über P4947/P4983.
- [x] **🧪 Experimentelle Suche** *(4.11: 🎲 → 🧪 Stöbern; Geschwindigkeit von „in keinem Abo“ beobachten)*:
  - Laufzeit max. X Minuten (Rad). TMDB-Filter ist ungenau → Länge in der App nachprüfen.
  - Arthouse (TMDB-Schlagwort „arthouse“), Prime-Channels wie Arthaus, falls TMDB sie als Anbieter führt.
  - **„Vergessene Ecke“:** Titel, die kaum verlinkt sind und die man sonst nie findet: **ohne Titelbild**, **bei keinem Dienst**, **in keinem Abo**, kaum Stimmen, keine Beschreibung. Auf einen Haufen werfen, einzeln oder kombiniert filterbar. Von dort direkt zu IMDb/TMDB, um selbst nachzuforschen.
- [x] **🔎 Themen-Suche** *(4.11: in 🧪 Stöbern, mit Vorschlägen beim Tippen)*: „handelt von“ (Wikidata P921) und TMDB-Schlagwörter (nur Englisch → deutschen Begriff übersetzen). Volltextsuche in der Handlung bietet TMDB nicht.
- [x] **📺 „Wer ist wann dabei?“** *(4.10: Raster Person × Staffel, Immer-dabei-Gesichter, + neu / − weg, Gäste zuschaltbar)*: Im Titel-Fenster bei Serien aufklappbar: zeigt, in welchen Staffeln wer wie viele Folgen dabei ist (Neuzugänge, Abgänge). Wer fast immer dabei ist (≥ 85 %), kommt in eine Gesichter-Zeile; wer kaum dabei ist (≤ 10 %), fällt weg. Darstellung: Raster Person × Staffel oder pro Staffel eine Linie mit Markierungen. Daten: eine TMDB-Anfrage pro Staffel. Heute gibt es die Aufteilung pro Staffel nur auf der Karten-Vorderseite (Folgen-Kachel antippen).
- [x] **❓ Zurück erst ins ❓-Menü** *(4.6)*.
- [x] **❓ Feinschliff nach Test** *(4.5.1)*: ⓘ Details & Trailer, Wisch-Schild mittig, ☆ pro Titel / ☆ alle mit Ziel-Liste beim Prüfen, „früher gesehen“ einstellbar, Gemerktes kommt nicht wieder; Sortierungen „Zuletzt hinzugefügt“/„Zuletzt eingetragen“; Gesehen lange drücken: Auch merken / Nochmal schauen (Folgen auf 0).
- [x] **🛠 Entwicklermodus** *(4.6: Zähler, Ladezeiten, Fehler-Protokoll, Zwischenspeicher leeren, IDs/Rohdaten, Update erzwingen; weggelassen: Test-Stand – alte Versionen liegen in GitHub/archiv; „Neu in Version“ – steht schon in ⓘ)*. Ideen waren: Fehler-Protokoll (kopierbar) · TMDB-Anfragen-Zähler mit Cache-Treffern · Ladezeiten anzeigen · Test-Stand sichern & zurückholen · „Neu in Version“ erneut zeigen / Hinweise zurücksetzen · einzelne Zwischenspeicher leeren · IDs/Rohdaten eines Titels zeigen · Update der Offline-Dateien erzwingen.
## Gemerkt nach 4.0.1 – umgesetzt in 4.1
- [x] **Fenster-Reihenfolge:** Pfad und Serien-Netz öffnen sich manchmal *unter* einem schon offenen Fenster (z. B. Karte → Person → Sonnensystem → Titel → Pfad). Das zuletzt geöffnete Fenster muss immer ganz oben liegen.
- [x] **Eigene Listen löschen:** Es gibt keinen Knopf dafür. Idee: lange drücken → Löschen, mit Rückfrage („enthält N Titel“).
- [x] **Gesehen:** Knöpfe „Neu“ und „Bald“ wie in der Merkliste.
- [x] **❤ Favoriten:** In Merkliste und Gesehen lange drücken → Herz. Favoriten stehen ganz oben, Kategorie-Filter gelten weiter. In der Merkliste auch vorne bei „Als Nächstes“.
- [x] **Entwickler-Option:** Wikidata-Link bei der Person neben den anderen zwei Links (umschaltbar).
- [x] **Titel-Universum:** Knoten sollen sich stärker abstoßen, damit kein Haufen in der Mitte entsteht.
- [x] **Sammelkarten – Freischalten:**
  - Serien: Karte erst, wenn die Serie (fast) fertig geschaut ist, nicht schon ab der ersten Folge.
  - Filmreihen (Harry Potter, 28 Days Later …): Karten erst, wenn alle bisher erschienenen Teile gesehen sind.
  - Es gibt insgesamt zu viele Karten. Ideen: nach Genre oder Filmreihe gruppieren.
- [x] **Sammelkarten – Rückseite:** Oft fast leer (z. B. Maggie Smith als Violet Crawley: nur Geboren und Gestorben). Ziel: mindestens 5–6 Abschnitte, mit Ersatzquellen aus TMDB (Bekannt für, Biografie-Auszug, Karriere-Zahlen, Lieblingskollegen …).
- [x] **Sammelkarten – Quelle:** Prüfen, warum unten nur „TMDB“ steht (Wikidata-Abfrage zur Person schlägt fehl oder ist zu langsam?).
- [x] **Sammelkarten – Balance:** Seltenheit und Holo sind nicht gut verteilt. Erst die Ursache verstehen, dann anpassen.

## Ideen für den Raum (nach 4.43)
- Lavalampe, Lichterkette, Poster an der Wand, Teppichfarbe wählen
- Weitere Programme: Schattentheater, Bobbahn, Tippspiel, Haustier zum Versorgen am PC

## Überlegung: Inhalts-Ampel erweitern (Grundfassung in 4.46)
- **Does the Dog Die anschließen** (nur mit eigenem Schlüssel des Besitzers): liefert Ja/Nein-Stimmen je Thema und Kommentare. Laut Suche (Seiten selbst nicht gelesen): 10 Anfragen pro Minute, 1.000 im Monat, nur nicht-kommerziell, sichtbare Quellenangabe Pflicht, Zwischenspeicher höchstens 30 Tage, Schlüssel nicht weitergeben. Rund 2 Anfragen je Titel, dazu 1 für Kommentare, also nur auf Antippen. **Offen:** ob der Zugriff direkt aus dem Browser erlaubt ist (CORS). Das zuerst mit einem Schlüssel testen.
- **Wikidata P7367** (Inhaltsangaben von Prüfstellen) als weitere freie Quelle prüfen.
- **IMDb-Leitfaden für Eltern:** nur im kostenpflichtigen Angebot über AWS. Auslesen der Seiten bleibt verboten, Link ist da.
- **MovieLens Tag Genome** als Datei: nach der älteren Lizenz keine Weitergabe ohne Erlaubnis, also nichts für das öffentliche Repo.
- **AniList:** Schlagwörter mit Prozentwert für Anime, Bedingungen ungeprüft.

## Ideen vom 24.12.2026 (nur notiert)
- **Feedback einsammeln ohne Anmeldung:** Tally-Formular (Text, Name freiwillig), Webhook an ntfy, Push aufs Handy. Der ntfy-Name steht nur bei Tally, nie im Repository, sonst könnte jeder mitlesen. Vor dem Einbau prüfen: Vorlage für die lesbare Nachricht, Limits.
- **📚 Buchvorlage mit Buchreihe** im Titel-Fenster (Wikidata: Basiert auf → Reihe → Bände), abschaltbar.
- **🏷 Merkmal-Suche als eigener Einstieg:** Merkmal, Schauplatz oder Drehort direkt eintippen, auch ausschließen („ohne Krieg“).
- **🏆 Preise als Suche**, 💬 Zuschauer-Kritiken (zugeklappt), Kosten und Einnahmen, „So heißt er woanders“.
- **Prüfrunde mit frischem Blick:** drei Rollen (neuer Nutzer, täglicher Nutzer, Gestaltung), nur Liste, nichts bauen.
- **Voller Speicher:** Was passiert, wenn der Browser-Speicher wirklich voll ist? Warnung ab etwa 80 %.

## Interaktive Anleitung „Zeig mir, was das macht“ (irgendwann, Wunsch vom 24.12.2026)
Eigene HTML-Seite, aus der App verlinkt, nicht in der App selbst.
- **Aufbau:** eine Seite mit Einstellungen, daneben die App als Vorschau. Umschalten zeigt sofort, was sich ändert. Am Handy untereinander statt nebeneinander.
- **Geführte Beispiele, 4–5 Stück:** z. B. „Ich habe ein Kind“, „Neu hier: Schlüssel, Dienste, erste Titel“, „Titel-Fenster aufräumen“, „Aussehen und Animationen“. Sprechblase je Schritt, wichtige Stelle gelb umrandet, die App macht den Klick vor.
- **Reihenfolge nach Wichtigkeit:** wichtig, nützlich, selten, experimentell. Bei Animationen eine vergrößerte Vorschau mit vorher und nachher.
- **Umsetzung:** die echte App im eingebetteten Fenster mit eigenem Speicher und Demo-Daten (kein Schlüssel nötig), nicht nachbauen. Schritte als einfache Liste: Text, Stelle, Aktion.
- **Aktuell halten:** Ein Test klickt alle Schritte durch und meldet, wenn eine Stelle nicht mehr passt. Kurze Videos lassen sich aus derselben Liste aufnehmen.
- **Offen:** Demo-Daten ohne Schlüssel (TMDB-Bedingungen: Namensnennung, höchstens 6 Monate gespeichert).
- **Klein anfangen:** Probe mit nur einem Beispiel, „Ich habe ein Kind“. Passt gut zum Einstieg für neue Leute.

## Tempo-Durchgang (später, Wunsch des Besitzers)
Erst messen (gedrosselt wie ein Mittelklasse-Handy, erfundene Titel), dann nur das Langsamste verbessern. `tests/perf.test.js` misst bisher nur Gesehen mit 600 Titeln.
- **Große Listen:** Merkliste und Gesehen mit 200, 500, 1000 und 2000 Titeln: öffnen, scrollen, sortieren, filtern, darin suchen, Titel abhaken.
- **Gemessen am 24.12.2026 (4.49, `tools/tempo.js`, Prozessor 4-fach gedrosselt, TMDB mit 100 ms simuliert), Titel 200 / 500 / 1000 / 2000:**
  - Merkliste zum ersten Mal: 3,1 / 7,5 / 14 / 31 s. Ursache: `loadWatch` holt vor dem ersten Bild zu jedem Titel eine Anfrage.
  - Merkliste nach Neustart: erste Kacheln 0,3 / 0,5 / 1,0 / 2,1 s (Schnellstart), danach wieder je Titel eine Anfrage, fertig nach 3 / 7 / 16 / 37 s.
  - Merkliste nochmal in derselben Sitzung: 0,4 / 0,6 / 1,3 / 5 s, dabei eingefroren.
  - Gesehen: 0,06 bis 0,3 s. Suche in Listen, erster Buchstabe: 0,05 bis 0,7 s. Statistik 0,2 bis 0,6 s, Posterwand 0,2 bis 1,3 s, Extra-Fenster höchstens 1,7 s.
  - Speicher bei 2000 + 2000 Titeln: 1,3 MB von rund 5 MB. Start 1,2 bis 1,8 s, kaum abhängig von der Menge.
  - Noch offen: offline, Akku, langes Benutzen, Dateigröße.
- **Zweiter Durchgang am 01.01.2027 (4.86), 2000 Titel, 4-fach gedrosselt, Median aus 3, vorher → nachher:** Start bis erstes Poster 6,2 → 1,8 s, Sammelkarten 26 → 3,2 s, Kalender 29 → 0,2 s, Titel öffnen 1,7 → 0,5 s, Aussetzer nach dem Abhaken 1,3 bis 1,5 → 0,2 s. `tests/v486tempo.test.js` prüft die Richtigkeit.
  - Noch offen: Sammelkarten schreiben weiter alle Karten auf einmal (2,4 s Aussetzer bei 9000 Karten), Statistik 0,8 s am Stück (Rückblick rechnet je Eintrag und Jahr ein Datum aus), der allererste Kalender und der erste Start am Tag laden weiter je Titel eine Anfrage, jetzt aber im Hintergrund.
  - Für `tools/tempo.js`: Die SVG-Testbilder machen Ansichten mit vielen Hintergrundbildern etwa achtmal zu langsam, besser JPEG nehmen. Und angefangene Serien (`su_progress`) mit anlegen, sonst fällt der langsame Start nicht auf.
- **App-Start:** Zeit bis zum ersten Poster, mit leerem und mit vollem Speicher, dazu offline.
- **Statistik und Extra-Fenster** bei vielen Titeln: Universum, Galaxie, Netz, Nebelkarte, Farbsuche, Geschmacks-Waage, Jahresrückblick.
- **Speicher:** Wie voll wird der Browser-Speicher (meist rund 5 MB) bei 2000 Titeln, und was passiert, wenn er voll ist?
- **Datenverbrauch:** Anfragen und Megabyte je Ansicht, doppelte Anfragen finden.
- **Animationen und Akku:** ruckelt etwas, läuft etwas im Hintergrund weiter?
- **Dateigröße** von `index.html`: Was davon kostet beim Start Zeit?
- **Langes Benutzen:** Wird die App nach 30 Minuten und vielen geöffneten Titeln langsamer?
