# BACKLOG – Arbeits-Warteschlange

Status: **vorschlag** (noch nicht freigegeben) · **bereit** (darf im autonomen Lauf gebaut werden) · **in Beta** (fertig, wartet auf Freigabe) · **live** (released)

Der Besitzer setzt Punkte auf **bereit** und legt die Reihenfolge fest. Jeder Punkt hat ein Abnahme-Kriterium – daran wird gemessen, ob er fertig ist.

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 1 | in Beta | 📺 „Wer ist wann dabei“ für **Filmreihen** (Personen × Teile) | Im Titel-Fenster eines Films mit Filmreihe gibt es den Knopf; Raster zeigt pro Teil, wer dabei ist; seitlich wischbar; Test ergänzt |
| 2 | in Beta | 📈 **Serien-Kurve**: Bewertung pro Staffel/Folge | Bei Serien ein Knopf; Kurve der Folgen-Bewertungen über die Zeit, Staffeln farbig getrennt; Tippen auf Punkt zeigt Folge |
| 3 | in Beta | 📦 **Prime-Channels als Sammeldienst** in „Meine Dienste“ (wie 🆓 Gratis) | Gruppe ganz oben, einzeln aufklappbar; zählt in Suchen; ein Knopf in der Leiste |
| 4 | in Beta | 📡 Dienst-Hinweis auf Kacheln auch in der **normalen Suche**, wenn 🆓 aktiv ist | Bei „nur Gratis“ zeigt jede Kachel „📡 Arte“ o. ä. |
| 5 | in Beta | 🔍 **Zoom** auch für Personenfotos, Sammelkarten, Staffel-Plakate | Doppeltippen/Zwei-Finger-Zoom wie bei Bannern; Zurück schließt erst den Zoom |
| 6 | in Beta | ⏳ **Nachladen beim Scrollen** für lange Merkliste/Gesehen/Filmografie | Start schneller bei >200 Titeln (Zeit vorher/nachher messen) |
| 7 | verworfen (Besitzer: stört, nur noch in der Karriere-Kurve) | 🍅 **Bewertungsquelle im Titel-Fenster** wählbar (TMDB/IMDb/🍅), gleiche Einstellung wie Karriere | Knopf wie bei der Karriere-Kurve; Einstellung wirkt an beiden Stellen |
| 8 | in Beta | Bulk-Import ohne Datum (aus TODO, keine Priorität) | Importierte Gesehen-Einträge zählen als „nachgetragen“, nicht als „heute“ |

## Ideenrunde Lauf 1 (vorgeschlagen von einem Hilfs-Agenten, bewertet von einem zweiten)

| # | Status | Punkt | Abnahme-Kriterium | Bewertung (Nutzen/Risiko/Aufwand) |
|---|---|---|---|---|
| 9 | in Beta | 📋 Filmabend-Rad aus einer **eigenen Liste** drehen | Bei Auswahl einer Liste liegen nur deren ungesehene Titel auf dem Rad | 4/1/S – bauen |
| 10 | in Beta | ↶ **Rückgängig** nach „✓ gesehen“ bei „Als Nächstes“ | Nach ✓ erscheint ↶; antippen stellt Fortschritt und Tagebuch wieder her | 4/2/S – bauen |
| 11 | in Beta | 📅 Kalender: Knopf **„Heute“**, Tag antippen springt zu dessen Terminen | Nach Blättern führt „Heute“ zurück; Tag mit Punkt hebt Einträge hervor | 3/1/S – bauen |
| 12 | in Beta | 🙈 **„Nur Ungesehene“** im Personen-Fenster | Haken an: kein gesehener Titel im Raster | 3/1/S – nur Vorschlag |
| 13 | in Beta | ☆ **„N fehlende Teile merken“** bei Filmreihe/Universum | Ein Tipp merkt nur erschienene, ungesehene, ungemerkte Titel | 3/3/M – nur Vorschlag (Massenänderung) |
| 14 | in Beta | 🆕 Studio-/Sender-Seite **„Beliebt / Neueste“** | „Neueste“ sortiert nach Datum, auch nach Nachladen | 3/3/M – nur Vorschlag |
| 15 | in Beta | 🎲 Nochmal würfeln **ohne Wiederholung** | 5× würfeln ohne Doppelte; enger Pool fällt zurück | 3/2/S – nur Vorschlag |
| 16 | in Beta | 🌐 „Ähnliche Titel“ auch **außerhalb deiner Dienste** (abgedunkelt) | Haken „Alle“ zeigt auch fremde; Standard wie heute | 3/2/S – nur Vorschlag (Geschmackssache) |

## Ideenrunde Lauf 2 (vorgeschlagen von einem Hilfs-Agenten, bewertet von einem zweiten)

| # | Status | Punkt | Abnahme-Kriterium | Bewertung (Nutzen/Risiko/Aufwand) |
|---|---|---|---|---|
| 17 | in Beta | 🕙 Titel-Fenster: **„fertig um 22:47“** (jetzt gestartet) bei der Laufzeit | Filme mit Laufzeit zeigen die Endzeit | 2/1/S – gebaut |
| 18 | in Beta | ⏳ Serien-Fortschritt: **Restzeit** („noch 59 ≈ 55 Std.“) | Erscheint nur, wenn TMDB eine Folgenlänge kennt | 2/1/S – gebaut |
| 19 | in Beta (Standard aus) | 📤 **Titel teilen** (Name, Jahr, TMDB-Link; sonst Zwischenablage) | Knopf im Titel-Fenster öffnet das Teilen-Menü | 2/1/S – gebaut |
| 20 | in Beta | 📚 Nach „gesehen“ bei Filmreihen: **„Nächsten Teil merken?“** | Meldung mit Knopf, nur wenn es einen erschienenen, ungesehenen nächsten Teil gibt | 2/2/M – teilweise durch #13 abgedeckt |
| 21 | abgelehnt | 🕸 Filmabend-Rad: **„nur Ladenhüter“** (über 6 Monate gemerkt) | Rad enthält nur alte Merklisten-Titel | 1/1/S – lohnt erst, wenn die Merkliste älter ist |
| 22 | in Beta | 🕘 **„Zuletzt angesehen“** unter dem leeren Suchfeld | Bis zu 8 zuletzt geöffnete Titel | 2/2/M |
| 23 | in Beta (als 📅 Rückblick in der Statistik) | 📅 **„Heute vor einem Jahr gesehen“** oben bei Gesehen | Nur echte (nicht nachgetragene) Einträge | 1/1/S – frühestens in einem Jahr sichtbar |
| 24 | in Beta | 📱 **App-Kurzbefehle** bei langem Druck aufs Icon (Würfeln, Rad, Schnell merken) | Android zeigt die Kurzbefehle | 2/2/M – 3 Manifeste + Beta, Offline-Start prüfen |

## Lauf 3 (vom Besitzer freigegeben)

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 25 | in Beta | 📤 Teilen-Knopf standardmäßig aus, in ⚙ einschaltbar | Titel-Fenster ohne Knopf, mit Haken erscheint er |
| 26 | in Beta | 📦 Prime-Channels: bekannte sichtbar, Rest eingeklappt | ca. 20 direkt sichtbar, „weitere“ klappt den Rest auf |
| 27 | in Beta | ⚠️ Warnung beim Laden einer älteren Sicherung | Zeigt Alter und Zahl der Einträge, die verloren gingen |
