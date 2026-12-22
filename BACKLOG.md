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
| 28 | in Beta (Experiment) | 🔀 Türen im Entdeckungspfad: Kamera, Musik, Thema, Studio, Reihe, Zufall | Titel → Tür → Titel klappt am Stück, Schalter aus = wie vorher |
| 29 | in Beta (Experiment) | ⚗️ Titel-Alchemie: zwei Titel mischen, mit Begründung | Mindestens 6 begründete Ergebnisse, gleiche Mischung = gleiches Ergebnis |
| 30 | in Beta | 🪄 Kleine Bewegungen: Sternenwelle, Folgen-Welle, fallende Würfel-Karten | Unter ½ Sekunde, abschaltbar |
| 31 | in Beta | 👋 Meldungen wegwischen, Reiterleiste zeigt aktiven Reiter | Wegwischen löst nie ↶ aus |
| 43 | in Beta (Experiment) | 🫙 Gefühls-Haufen (Idee des Besitzers): Titel mit demselben Gefühl sammeln, Merkmale gewichten, mehr finden | Merkmale erkannt, ＋/− und ★/⊘ wirken, gespeichert |

## Lauf 4 (vom Besitzer freigegeben)

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 44 | in Beta | 🫙 Gefühls-Haufen Runde 2: Auswahl aus Listen, 🔥 Stärke, Wikidata-Themen, einklappen, sanftes −, Nachladen | tests/feel.test.js |
| 45 | in Beta | 🍅 Zähler für die 1000 OMDb-Abfragen mit Verlauf | Zähler steigt nur bei echter Abfrage |
| 46 | in Beta | ⚗️ Glaskolben statt Zauberer (Entwurf C, vom Besitzer gewählt): schneller Knall, fliegende Scherben, drei Treffer steigen auf | Tippen → Knall in gut ½ Sekunde, abschaltbar |
| 50 | in Beta | 🧵 Entdeckungspfad: Pfeile weg, kurzes unregelmäßiges Wippen | einmal, unter 1 Sekunde |
| 47 | in Beta | 🙈 Knöpfe einzeln ausblendbar, 📈 Serien-Kurve und „fertig um“ Standard aus | bleibt nach Neustart |
| 48 | in Beta | ☑ Gesehen: Serien mit nicht abgehakten Folgen, eingeklappt | nur Serien mit Lücken, ↶ stellt genau wieder her |
| 49 | in Beta | 📈 Karriere-Kurve: Info direkt unter dem Diagramm | – |
| 51 | in Beta | 🌫 Szenen-Strom: ⊘ blendet Knöpfe aus, Titel antippbar | bleibt gemerkt, Titel öffnet ohne Knöpfe |
| 52 | in Beta | ⚗️ Stärke der Mischung per Zufall (1, 2 + 1, je 2 Merkmale), kein Haken | wechselt bei jedem Mischen |
| 56 | in Beta | 📅 Zeitstrahl: Jahrzehnt antippen, relative Lücken | 50–20–50 → Mitte |
| 57 | in Beta | 🃏 Hauptfiguren: Szene ohne Schriftzug statt Titelbild; „Nur meine Karten“ | tests/lauf5.test.js |
| 58 | Idee, Besitzer entscheidet | 🖼 Kartenbild selbst wählen („anderes Bild“) und Auswahl als Datei exportieren → feste Liste im Repository | – |
| 59 | Idee, Besitzer entscheidet | 🃏 Serienkarten: Figurenbild von TVmaze (kein Schlüssel, vom Browser abrufbar; Stichprobe 9 Serien: 54 von 54 Hauptrollen mit Bild). Vorher Lizenz und Quellenangabe prüfen | – |
| 60 | erst überlegen, nichts bauen | ✨ Bewegungs-Effekte aus einer Vorlage des Besitzers (33 Stück, 1–19 angekommen). Favoriten: gleitende Markierung, Poster fliegt in die Merkliste, Zähler rollt, Liste wird Raster, Ladekreis | gemeinsam auswählen |

## Kreativrunde Lauf 3 (vier Ideen-Agenten, ein Bewerter; noch nicht freigegeben)

| # | Status | Punkt | Bewertung (Nutzen/Wow/Risiko/Aufwand) |
|---|---|---|---|
| 32 | in Beta | 🧵 **Spur-Leiste:** lange auf ← drücken zeigt den Weg aus Mini-Postern und Gesichtern, Antippen springt zurück | 4/3/4/M |
| 33 | in Beta | 🪝 **Teilen-Fänger:** in Netflix, YouTube oder Chat „Teilen → Streamingfilter“ öffnet den Titel zum Merken | 5/3/3/M – am Handy testen, was die Apps mitschicken |
| 34 | in Beta | 🌫 **Szenen-Strom:** bildschirmfüllende Szenenbilder ohne Titel, hochwischen = nächstes, halten = Titel lüften | 3/5/3/L – Datenverbrauch |
| 35 | abgelehnt (Besitzer) | 🔮 **Weissagung:** App sagt deine Sterne versiegelt voraus, nach dem Bewerten Auflösung und Trefferquote (offene Formel) | 3/5/3/M |
| 36 | später, aktuell nicht relevant | 🖋 **Unsichtbare Handschrift:** Kameraleute und Komponisten, die hinter deinen Lieblingen stecken | 4/4/2/M |
| 37 | wichtig, komplex – nur gemeinsam mit dem Besitzer | 🧩 **Titel-Fenster aufräumen:** Knöpfe in Gruppen (Leute, Weiter entdecken, Folgen), nur im 🧭 Übersichtlich-Modus | 4/2/4/M |
| 38 | vorschlag (KI) | 🎛 **Entdecken mit weniger Knopfreihen,** nur im 🧭 Übersichtlich-Modus | 4/1/4/M |
| 39 | in Beta | 🃏 **Sammelkarten mit dem Finger blättern** | 3/4/3/M |
| 40 | in Beta | 🗺 **Nebelkarte:** Jahrzehnt × Genre, Lücken im eigenen Filmwissen aufdecken | 3/4/2/M |
| 41 | in Beta | ⚖️ **Geschmacks-Waage:** gesehene Titel paarweise vergleichen → echte Rangliste | 3/3/2/M |
| 42 | in Beta | ✎ **Zettel beim Merken:** „Warum gemerkt?“, taucht später im Titel wieder auf | 3/3/2/S |
| 53 | abgelehnt (Besitzer) | 🌫🫙 **Strom aus einem Gefühls-Haufen:** Szenenbilder nur von Titeln, die zum Haufen passen; Passendes direkt drauflegen | noch nicht bewertet |
| 54 | in Beta | 📖 **Rezeptbuch der Alchemie:** gelungene Mischungen speichern und wieder öffnen | noch nicht bewertet |
| 55 | abgelehnt (Besitzer) | 🎞 **Szenen-Rätsel:** Bild aus gesehenen Titeln, vier Antworten, Serie richtiger Antworten | noch nicht bewertet (❓ Kennst du das? ist kein Rätsel, sondern Nachtragen) |

Verworfen u. a.: Poster-Flug 2.0, Fenster nach unten wegziehen, Handy umdrehen, Klang des Jahres, Abendfarben (zu unzuverlässig, zu unruhig oder schon vorhanden).
