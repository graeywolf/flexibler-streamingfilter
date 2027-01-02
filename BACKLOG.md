# BACKLOG – Arbeits-Warteschlange

Status: **vorschlag** (noch nicht freigegeben) · **bereit** (darf im autonomen Lauf gebaut werden) · **in Beta** (fertig, wartet auf Freigabe) · **live** (released)

Der Besitzer setzt Punkte auf **bereit** und legt die Reihenfolge fest. Jeder Punkt hat ein Abnahme-Kriterium – daran wird gemessen, ob er fertig ist.

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 251 | live 4.73 | 🕙 **Zufall:** Uhr antippen und mit dem Finger genau einstellen, mit Vibration | Test grün, in der Beta sichtbar |
| 252 | live 4.73 | ▶ **Schnellauswahl beim Start:** gezeichnete Zeichen statt Emojis | Test grün, in der Beta sichtbar |
| 253 | live 4.73 | 🎬 **Titel-Fenster:** Fassung B (Zeichen im Kästchen) als Standard, A in ⚙ wählbar | Test grün, in der Beta sichtbar |
| 254 | live 4.73 | ℹ **Titel-Fenster „Mehr“:** Mitarbeitende und Folgenlängen. Später: auflisten, was die Schnittstelle noch hergibt | Test grün, in der Beta sichtbar |
| 255 | live 4.73 | 🌿 **Abenteuer:** beide Animationen im Wechsel. Blätter neu (matt, natürlich, Farne), Schatzkarte wie eine alte Weltkarte | Test grün, in der Beta sichtbar |
| 256 | live 4.73 | 🎵 **Musik:** Klangbild und Schallplatte im Wechsel | Test grün, in der Beta sichtbar |
| 257 | live 4.73 | ⓘ **So funktioniert's:** Satz unter der Überschrift auch aufgeklappt, Zeichen bewegen sich beim Aufklappen, Feedback immer | Test grün, in der Beta sichtbar |
| 258 | live 4.73 | 🌫 **Nebelkarte:** Fassung B mit den Genre-Farben der App. Ab und zu fliegt etwas zum Genre Passendes durch und zieht eine Schneise in den Nebel | Test grün, in der Beta sichtbar |
| 259 | live 4.73 | 🎡 **Rad:** „Raus damit“ mit rotem, gemaltem Kreuz | Test grün, in der Beta sichtbar |
| 260 | live 4.73 | 📊 **Statistik:** Filmwelt über das Seh-Jahr | Test grün, in der Beta sichtbar |
| 261 | live 4.73 | 🫙 **Gefühls-Haufen:** Gläser verschieden groß und in die Tiefe gestaffelt, etwa vier vorne. Echtere Gläser, Deckel, Bretter und Pflanzen, Stämme mit Efeu. Regal als zweite Fassung wählbar | Test grün, in der Beta sichtbar |
| 262 | live 4.73 | 📌 **Erinnerungswand:** leichtes Einrasten, Abgenommenes kommt auf einen Stapel statt weg | Test grün, in der Beta sichtbar |
| 263 | live 4.73 | 🎲 **Was schau ich heute?** Bei Schnellwahl und Uhr steht die Laufzeit in Minuten am Titel, bei „bis …“ weiter das Ende | Test grün, in der Beta sichtbar |
| 264 | live 4.73 | 🧵 **Staffel-Fäden:** lange Serie von oben nach unten, jede Person eine Bahn, Gesicht = kommt dazu, Spitze = geht. Einstieg: „Wann dabei?“ und Filmfäden → Beispiele/Suche | `tests/v487.test.js` |
| 265 | verworfen (26.12.2026) | Lieblinge und Rückblick in der Statistik einzeln ausblenden: bleibt, wie es ist | – |
| 266 | nur notiert | 🎨 **Gestaltung, die ihm sehr gefällt:** Kosten an der Kinokasse und der geteilte Balken „Hinter der Kamera“: ein Balken, wenige Farben, sofort lesbar. Vorbild für neue Zahlen-Ansichten | – |
| 268 | live 4.73 | 🗺 **Schatzkarte:** roter Weg folgt dem Pfad, durch eine Höhle statt über den Berg | `v486`, Bild |
| 269 | live 4.73 | ✏ **Zeichen statt Emojis** in Überschriften, Knöpfen und Menüs (ohne ⚙, 🎲 bleibt). Rest in Listen, Karten, Statistik offen | Bild |
| 271 | live 4.74 | 👋 **A Einstieg für Beta-Tester:** App als Neuling durchgehen, Stolperstellen beheben | Liste vorher/nachher, Test |
| 272 | live 4.74 | ⏱ **B Tempo und kein Netz:** große Listen, Statistik, langes Benutzen; erst messen (127) | Messwerte vorher/nachher |
| 273 | live 4.74 | ✏ **C Restliche Emojis** in Listen, Personen, Karten, Statistik (ohne ⚙, 🎲 bleibt) | Bild; danach Code nach Textabfragen durchsuchen |
| 274 | live 4.74 | 📊 **D Zahlenbilder** im Sinn von „Hinter der Kamera“, z. B. Personen, Filmreihen | je 2 bis 3 Fassungen |
| 275 | in Beta; Lasso, Dia, Puzzle: ja, siehe 293 (`tools/entwuerfe`) | 🎭 **E Neue Genre-Animationen**, Entwürfe zur Auswahl | Bildfolgen |
| 276 | erledigt, gab es schon (seit den Decks) | 📤 **F Decks und Kategorien als Datei weitergeben** (112) | Herkunft „von …“, nie überschreiben |
| 277 | bereit, Beta-Lauf 3 | 🔎 **Was TMDB hergibt** (267): 1. für „Mehr“, 2. insgesamt: schon genutzt, noch frei. Je Punkt Idee in Klammern, vorgeschlagener Ort in der App oder neue Rubrik. Hübsch gestaltet für ihn, kein Artefakt nötig | Bildblatt, Quelle: Dokumentation |
| 278 | live 4.74 | 🛋 **Raum einrichten (Housing), Schwerpunkt Dinge als Abkürzung:** Gegenstände führen in ihren Bereich, z. B. Würfel → 🎲, Einmachglas auf der Fensterbank → Gefühls-Haufen, Polaroids an der Wand → Erinnerungswand. Nicht alles einzeln: gesammelt in Spielzeugkiste oder auf dem Schreibtisch (kleines Glücksrad usw.). **Entscheidung:** Alles liegt in der Spielzeugkiste, Lieblingssachen lassen sich von dort auf den Schreibtisch stellen. **Technik (seine Idee):** Zimmer im 3D-Modell in leeren Raum und einzelne Möbelbilder zerlegen, feste Plätze, je Platz passend berechnet; Umschauen über weitere Kamerastandpunkte. **Festgelegt (26.12.2026):** Das 3D-Modell bleibt Werkstatt (`tools/raum3d`), die App bekommt nur fertige Bilder je Blickwinkel. Kein freies Umschauen und kein echtes 3D in der App: feste Bereiche antippen, kurze festgelegte Kamerafahrt, dann ein eigenes scharfes Bild dieses Bereichs. Möbel an festen Plätzen. Speicher im Blick behalten, Größe je Ding nennen. Unten im Raum ein **Inventar** zum Auswählen. Wenige Umbauten für den Anfang, z. B. Schrank gegen Wandregal | Erst Liste: Menüpunkt → Gegenstand → sinnvoll? |
| 279 | live 4.74 | 📺 **Größerer Flachbildfernseher** zum Austauschen, damit die Merkliste besser zu sehen ist | Bild |
| 280 | live 4.74 | 👀 **Im Raum umsehen:** heutige Ansicht bleibt der Überblick (Gläser, Polaroids klein). Antippen führt mit Schwenk näher heran, z. B. nach rechts zu Schreibtisch, Fenster und Fensterbank. Dort groß und scharf mit echten Bildern: Murmeln in den Gläsern, eigene Polaroids. Kein freies Zoomen überall nötig, leichter für das Handy | Bild vorher prüfen |
| 281 | live 4.74 | 🛋 **Raum:** Poster und Polaroids an der Wand (Lavalampe und Teppichfarben gibt es schon) | – |
| 282 | live 4.74 | 📳 **Vibrationsmuster je Bedeutung** (108): Anwendungsfälle vorschlagen, zum Fühlen im Artefakt, falls das Handy es dort zulässt, sicher aber in der Beta. Letzter Ausweg: Video mit Brummton | Testseite |
| 283 | auf dev, `tools/readme.js` | 🖼 **README-Bilder erneuern** | – |
| 284 | live 4.74 | 🧵 **Staffel-Fäden nur bis zu deiner Staffel**, „Rest zeigen“ gegen Spoiler | Test |
| 285 | nur gemerkt | 🏡 **Zweiter Ort neben dem Raum**, z. B. Garten oder Keller, kein ähnliches Zimmer. Noch ohne Idee, wozu | – |
| 286 | „Frauen am Werk“ in Beta, Rest siehe 290 | ✓✗~ **Weitere Zeichen wie der Bechdel-Test:** Frauen am Werk (F-Rating: Regie, Drehbuch, Hauptrolle, aus TMDB ableitbar), Szene nach dem Abspann, wahre Geschichte, Neuverfilmung, Serie fertig erzählt | fehlt eine Angabe: „~“, nie „nein“ raten |
| 287 | gemerkt, vom Besitzer gewünscht (später) | 🌐 **Sprachen als Zusatzpaket:** Englisch zuerst (App ganz auf Englisch bedienbar), danach z. B. Russisch als Paket zum Nachladen. Texte aus index.html herauslösen, je Sprache eine eigene Datei, die erst bei Auswahl geladen und offline gemerkt wird; TMDB-Sprache mitschalten. Rund 2.800 Textstücke, 18.000 Wörter | gehört zu 229 (Aufteilen), Mehrzahl und Datumsformate beachten |
| 288 | live 4.74 | 📡 **Gemerkter Titel ohne Netz:** Titel-Fenster zeigt offline nur einen Hinweis, obwohl Poster, Jahr und Genres auf dem Handy liegen | – |
| 289 | live 4.74 | 🔍 **Suche ohne Treffer:** „Titel stehen darunter“ weglassen, wenn auch keine Titel gefunden wurden | – |
| 306 | live 4.74 | 📺 **Abo-Check und Optimierer: HBO Max fehlt in der Liste.** Es stehen nur die ersten 45 Dienste nach TMDB-Reihenfolge drin, HBO Max ist dort Platz 180 von 198. Bekannte Dienste fest nach oben, dazu eine Dienstauswahl mit deutlich sichtbarer Suche statt Feld plus Auswahlliste | das heutige Suchfeld links hat er nicht als Suche erkannt; auch die anderen Listen mit Obergrenze prüfen |
| 290 | live 4.74 | ✓ **Zeichen oben im Titel-Fenster** neben Bechdel und Frauen am Werk: Szene nach dem Abspann (gibt es keine Angabe: ausgegraut, lange drücken erklärt es), Serie fertig erzählt (kleine Info, auch abgesetzt/läuft), wahre Geschichte (nur zeigen, wenn es zutrifft, sonst unsichtbar) | TMDB-Stichwörter und Status. Fehlende Angabe heißt nicht „nein“ |
| 291 | live 4.74 | 🖼 **Lieblingsbild an der Wand im Raum** muss sichtbar bleiben, zuerst prüfen | Platz nicht von Pflanze oder Lampe verdeckt |
| 292 | live 4.74 | 🔔 **Glocke:** Beim Klingeln wackeln und kurz gelb werden | „weniger Bewegung“ beachten |
| 293 | live 4.74 | 🎭 **Lasso, Dia, Puzzle einbauen**, Puzzle vorher heller. Mehrere je Genre sind in Ordnung und wechseln sich ab | Entwürfe in `tools/entwuerfe` |
| 294 | live 4.74 | 🎬 **TMDB, Titel:** 1 FSK-Gründe, 2 Werbespruch, 6 gesprochene Sprachen, 17 Text zur Reihe | keine neue Abfrage |
| 295 | live 4.74 | 🔎 **TMDB, Stöbern:** 7 neu zum Leihen und Kaufen, 8 nur fertig erzählte Serien, 9 Herkunftsland-Filter | – |
| 296 | live 4.74 | 📺 **TMDB, Staffeln:** 12 Staffeln im Vergleich, 13 Text je Staffel zum Aufklappen, stört nicht | Spoiler |
| 297 | live 4.74 | 👤 **TMDB, Personen:** 15 Alter und Todestag, 16 andere Namen (Fenster und Suche) | nur lateinische Schrift |
| 298 | gibt es schon (Glocke, Filter „Neu & bald“) | 🆕 **10 Diese Woche neu, nur aus der Merkliste:** erst prüfen, was Glocke und „Neu & bald“ schon zeigen | nichts doppelt bauen |
| 299 | live 4.74 | ⛰ **Reiter „Reihe“: Fassung C „Tafel“ statt Bergtour** (je Teil Plakat, Bewertung, Länge, Einnahmen und Kosten). Er mag A auch: Bergtour bleibt umschaltbar. Lange Reihen (27 Bond-Filme) einklappen | Entwurf aus Lauf 3; Lebenswerk bleibt A Häuserzeile |
| 301 | live 4.74 | ✒ **18 Echter Schriftzug** im Titel-Fenster, sonst normaler Titel | dunkle Schriftzüge auf dunklem Grund lesbar machen, Titel bleibt als Text für Vorlesen und Suche |
| 302 | live 4.74 | 🖼 **Bilder zur ganzen Reihe:** im Reiter „Reihe“ und als eigener Abschnitt in der Bildauswahl (Sammelkarten, Gefühls-Haufen, Erinnerungswand) | wirken wie Plakate, er findet sie besser als die Filmbilder |
| 303 | live 4.74 | 🎬 **14 Regie und Drehbuch je Folge:** kleine Zeile, wenn man eine Folge öffnet | – |
| 304 | live 4.74 | 🛋 **Raum: auch an Regal und Fernseherecke heranfahren** | Je Bereich eigenes Bild, rund 120 KB. Was es dort Besonderes gibt, wird später besprochen |
| 309 | live 4.74 | 🎞 **Filmhüllen im Regal, Trailer im Fernseher** (Wahl aus Lauf 4) | „Fundstücke nach Erfolgen“ gibt es schon: Jeder Erfolg stellt seines ins Regal |
| 310 | live in 4.76 | 🖼 **Plakate ohne Schrift** nur für Karten. Im Raum mit Schrift, damit man den Titel erkennt (Entscheidung vom 27.12.2026) | TMDB-Bilder ohne Sprache |
| 311 | gebaut (dev, 4.75) | 👻🤠 **Genre-Animationen überarbeiten:** Horror („Dreimal Licht“) und Western („Saloontür“) | Übrige bleiben. Horror: andere Variante. Saloontür: zu neu und sauber, schwingt zu lange hin und her, das nervt. Also kürzer, kein Pendeln, alt und schmutzig, oder ganz weg. Seine Idee: Duell, zwei Revolverhelden, ein Schuss geht durch das Titelbild. Entwürfe als Bildfolge oder Video zeigen, erst dann einbauen |
| 312 | fertig (28.12.2026) | 🎬 **Vorstellungsvideo für Beta-Tester** mit echten Daten (Wahl aus Lauf 4) | 53 Sekunden, `tools/video/beta-tester.js` |
| 313 | gebaut (dev, 4.75) | 📖 **Bücher-Bereich:** Bücher suchen und merken | nach 4.74 und den Animationen. Erst Skizze: Wo sitzt der Reiter, was kann er? Open Library (Titel, Autor, Cover) |
| 343 | live in 4.76 | 🤏 **Miniserie an der Kachel**: schwarzes Stück rechts im Genre-Streifen (Wunsch vom 26.12.2026) | tests/v498 |
| 342 | live in 4.76 | 🔋 **Dauerläufer aus dem Akkutest (322)**: Packung und verdeckter Raum halten an. Später möglich: Nebelkarte und Raum mit Timer statt 60 Aufrufen, Obergrenze für detailCache | tests/v498 |
| 341 | live in 4.76 | 🔍 **Zwölf Funde des Code-Prüfers** zu 4.76 (Zettel beim Wiedermerken, altes Datum, Auswahl in Fenstern, Tempo) | tests/v498 |
| 340 | live in 4.76 | 👤 **Verstorbene** im Personen-Fenster schwarz-weiß mit † (Wunsch vom 26.12.2026) | tests/v496 |
| 339 | live in 4.76 | ☆ **Gesehenes auch merken** im Menü beim langen Drücken, „Merken“ immer ganz oben (Wunsch vom 26.12.2026) | tests/v497 |
| 338 | live in 4.76 | 👤 **Personen: „Alle“ bleibt** beim Zurückkommen (Wunsch vom 26.12.2026) | tests/v496 |
| 337 | live in 4.76 | ☑ **Mehrere auswählen überall**, zweites langes Drücken öffnet das Menü für alle (Wunsch vom 26.12.2026) | tests/v497 |
| 336 | live in 4.76 | 🃏 **Kartenrückseite:** „Bekannt für“ antippbar (Wunsch vom 26.12.2026) | tests/v496 |
| 335 | live in 4.76 | ♀ **Frauen am Werk:** Erklärung als drei Punkte untereinander (Wunsch vom 26.12.2026) | tests/v488fw |
| 334 | live in 4.76 | 🌠 **Universum ging beim zweiten Mal nicht auf** (lag offen hinter dem Titel), zentral für alle Fenster behoben | tests/v492 |
| 333 | live in 4.76 | 📺 **Staffel-Balken** übertreiben nicht mehr, ⓘ erklärt sie | tests/v492 |
| 332 | live in 4.76 | 🏙 **Lebenswerk:** Pfeile zum Durchklicken der Titel (Wunsch vom 26.12.2026) | tests/v492 |
| 331 | live in 4.76 | 🔍 **← holte den alten Finger-Zoom hervor** (Zoom steckt im Verlaufseintrag des Browsers) | tests/v492 |
| 330 | live in 4.76 | 🎴 **Packungen mit Bildrauschen** auf dem Handy: vermutlich der Grafikchip, hier nicht nachstellbar. Jetzt ohne Chip gezeichnet | Rückmeldung vom Handy |
| 325 | erledigt, Funde unten (P1 bis P36) | 👀 **Prüfrunde mit frischem Blick:** neuer Nutzer, täglicher Nutzer, Gestalter | nur Liste, nichts bauen |
| 323 | gebaut (dev, 4.75) | 🎴 **Kartenpäckchen als echte Folie** zum Aufreißen, neue Kartenrückseite | `tests/lauf9.test.js` |
| 324 | gebaut (4.75) | 🎴 **Packungen als Editionen:** gehört zum auslösenden Film oder zur Serie (Bild, Schriftzug), Genre bestimmt Aussehen und Aufschrift. Rückmeldung: Krimi (Absperrband) sehr gut; Familie, Action, Holo, Science-Fiction gut (Regenbogen weniger übers Bild); Plakatwand gut; Schwarzgold raus; Horror-Krallen, Fantasy-Goldrahmen und Komödie werden neu entworfen. Bei mehreren Genres das markanteste nehmen, nicht blind das erste **Gewählt:** Fantasy Zauberwald und Drache (neu gezeichnet), Horror Blut und Schattenhände, Komödie Comic-Knall und Popcorn, Western und Doku sehr gut, Romantik, Geschichte. Holo-Look nur, wenn eine Holo-Karte drin ist, und auch dann nur bei etwa jeder vierten Packung. Leere Packungen verschwinden nach dem Öffnen | Thriller, Drama und Drache in neuer Fassung gezeigt |
| 327 | Idee, später | 📚 **Karten für Bücher:** gelesene Bücher geben auch Sammelkarten | nur gemerkt |
| 329 | Idee, später | 🗑 **Mülleimer im Raum**, in dem die leeren Packungen liegen | nur gemerkt |
| 328 | gebaut (4.75) | 🎴 **Kartenstapel im Raum**, führt zu den Sammelkarten; zwei, drei lose Karten daneben. Später vielleicht in einem weiteren Bereich mit Kameraschwenk | erste Fassung für 4.75 |
| 326 | Platzhalter gebaut (4.75), **richtige Motive offen, später:** Begleiter in Filmszenen, z. B. Hai als Pirat, Katze als Detektivin (Besitzer: klingt gut) | 🧸 **Maskottchen-Päckchen:** sehr seltene Sammelkarten der Begleiter, nur 3 Karten; kommen durch Beschäftigung mit Begleitern und Raum | Aussehen der Packung „perfekt“, Motive der Karten offen |
| 322 | gemessen, zwei Dauerläufer behoben (342) | 🔋 **Dauertest:** wird die App nach 30 Minuten langsamer, läuft im Hintergrund etwas weiter? | Messwerte |
| 321 | live in 4.76 | 📚 **Lese-Rückblick:** Bücher je Monat im Stil des Mate-Zählers | Test, Bild |
| 320 | live in 4.76 | 📦 **Kisten automatisch füllen** nach Genre (Fantasy, Krimi, Sci-Fi) | Schlagworte von Open Library |
| 319 | erledigt | 🍾 **Ende der Mate-Saison** bleibt geschätzt (Ende Februar, Ende September). Eine ausführliche Suche fand kein belegtes Datum, passt aber zu den Zeiten. In der App steht „geschätzt“. Der Besitzer kann den Hersteller fragen | belegtes Datum, falls je eins auftaucht |
| 318 | gebaut, geht mit 4.75 live | 📦 **Kisten als Ordner** für Bücher, unterstes Fach für Mangas und Comics, 🔔 Mate-Saison, Kosten und Vorrat | `tests/v490le.test.js` |
| 317 | gebaut, geht mit 4.75 live | 🍾 **Mate-Zähler** am Kasten im Raum (Monat und Jahr) und 👣 **Verbindungsleute streichen** bei „Wie viele Schritte“ | `tests/v490le.test.js`, `tests/v476.test.js` |
| 316 | gebaut, geht mit 4.75 live | 🍾 **Mate im Raum:** Flasche in der Leseecke, leere am Teppich, gemischter Kasten mit Zimmerlicht und Schatten. Sorte nach Jahreszeit oder fest, Begleiter schimpft über den Hai. Etiketten eigene Zeichnung ohne Markennamen | `tests/v490le.test.js` |
| 314 | gebaut (dev, 4.75) | 📚 **Leseecke im Raum:** Bücherregal am Rand sichtbar, beim Heranfahren dreht sich der Blick in den bisher unsichtbaren Teil des Zimmers (eigenes Bild, mehr Platz). Lieblingsbücher mit Rücken oder Cover nach vorn | nach 313, braucht die gemerkten Bücher. 3D-Modell um die Rückseite erweitern |
| 315 | später | 🎬 **Großes Rundgang-Video:** alle Bereiche einmal kurz, mit echten Daten, für den Besitzer und Beta-Tester | ganz hinten, nach 312 (Video für Beta-Tester) und möglichst nach 314 (Bücherecke). Vor dem Aufnehmen Ablauf gemeinsam festlegen. Drehbuch: `tools/video/RUNDGANG.md` |
| 305 | mit 4.74 | 🐞 Programmtext auf „Abo-Tagebuch“ und abbrechendes langes Drücken: auf `dev` behoben, geht mit 4.74 live, nicht eilig | – |
| 307 | live 4.74 | 💶 **Steckbrief je Dienst:** Preis im Monat je Tarif, in Klammern frühere Aktionen (z. B. Weihnachten), Bildqualität (SD/HD/4K), Geräte gleichzeitig, Teilen, Werbung. Tarif mit Download blau. Ort: Abo-Check, eigener Knopf ⓘ neben dem gewählten Dienst; dazu lange drücken auf den Dienst in den Leisten | Es gibt keine freie Schnittstelle dafür: eigene Datei `daten/`, von Hand recherchiert, mit Quelle und „Stand“ je Dienst, nach etwa 3 Monaten „kann veraltet sein“. Zuerst die rund 12 großen Dienste. Nichts raten, Lücken weglassen |
| 308 | live 4.74 | 📚 **Buchreihe zum Wischen:** je Band ein Cover, auch bei Mangas und Comics (Open Library) | Startet beim Band der Vorlage. Cover kommen erst, wenn der Band in die Nähe rückt |
| 300 | gemerkt | 19 Plakat ohne Schrift für Sammelkarten und Raum | – |
| 270 | live 4.73 | 🧵 **Staffel-Fäden feiner:** dünner, gedämpft, weichen Gesichtern aus, Bedeutung der Dicke steht unten | `v487` |
| 267 | nur notiert | 🔎 Auflisten, was TMDB für „Mehr“ im Titel-Fenster noch hergibt | Liste im Chat |
| 249 | live 4.73 | ℹ️ **Fenster „So funktioniert's“:** gezeichnete Zeichen in der Akzentfarbe, schönere Aufklapper, evtl. zwei nebeneinander wie im Titel-Fenster | Fassungen mit Bild |
| 250 | live 4.73 | 📊 **Statistikseite komplett durchgehen:** weniger Emojis, Stil des Würfel-Menüs, Akzentfarbe. Diagramme weiter unten prüfen: Sinn, Platzbedarf, schönere Formen statt nur blauer Balken | Fassungen mit Bild |
| 238 | live 4.73 | 🎡 **Filmabend-Rad schlichter:** weniger bunt, an die Akzentfarbe angelehnt | Fassungen mit Bild |
| 239 | live 4.73 | 🎲 **Zufall:** „Gewürfelt wird aus“ hinter ⓘ, damit es aufgeräumter ist | klein |
| 240 | live 4.73 | 🧭 **Stimmungs-Kompass:** Drückt oder zieht man erneut auf der Scheibe, verschwinden die Titel, damit die Beschriftungen wieder lesbar sind | klein |
| 241 | live 4.73 | 🎨 **Farbsuche:** Emojis bei „heller“ und „dunkler“ weg, höchstens kleine gezeichnete Zeichen | klein |
| 242 | live 4.73 | 🌫 **Nebelkarte:** Fehler, der Nebel liegt nur stückweise und ist teils abgeschnitten (auch live). Dazu eine schlichtere Fassung, in der die Reihen trotzdem erkennbar bleiben | Fehler zuerst, dann Fassungen |
| 243 | live 4.73 | 🖋 **Unsichtbare Handschrift:** Menüpunkte oben ohne Emojis, eckiger, passend zum Würfel-Menü | klein |
| 244 | live 4.73 | 🎞 **Szenen-Strom:** Knöpfe unten rechts bei „Einzeln“ verständlicher und ohne Emojis. Lange drücken zeigt den Titel, nochmal lange drücken öffnet ihn (in beiden Ansichten) | Fassungen mit Bild |
| 245 | live 4.73 | 🫙 **Gefühls-Haufen neu gestalten:** Startseite größer und stimmungsvoll wie die Titel-Alchemie: Lichterkette mit hängenden Einmachgläsern als Weg in die Haufen (kleine Titelbilder darin), Pflanzen am Rand, Erinnerungswand mit Polaroids aus eigenen Titeln und Büchern, frei verschiebbar, hinzufügen per langem Drücken auf Bilder. Innen kein großes Glas mehr, gleiche Stimmung | groß, erst Entwurf |
| 246 | live 4.73 | ⚗ **Titel-Alchemie:** Emoji vor der Überschrift weg oder gezeichneter Kessel | klein |
| 247 | live 4.73 | 👋 **Kennst du das? Universen:** weniger auf einmal bei Wikidata fragen, damit es schneller losgeht | klein |
| 248 | live 4.73 | 👋 **Kennst du das? Wischen:** gestrichelte Linie zeigt, ab wo die Karte wegfliegt | klein |
| 236 | live 4.73 | 🎨 **Titel-Fenster, unterer Bereich im Stil des neuen Würfel-Menüs:** gezeichnete, schlichte Zeichen statt Emojis in den vier Reitern und auf allen Knöpfen. Größe und Zweierreihen (4 nach unten) bleiben die bevorzugte Fassung. Zwei Ideen zur Auswahl, dazu eine oder zwei mit anderer Anordnung (untereinander, dünner). Auch Staffeln und Inhalt durchsehen | Bilder A/B/C für die Entscheidung, Test |
| 237 | live 4.73 | 📊 **Reiter „Mehr“ anschaulicher:** Kosten und Einnahmen als kleine Grafik (Gewinn oder Verlust auf einen Blick), Vorhandenes schöner zeigen, prüfen, was TMDB sonst noch Passendes hergibt | kein Muss, Vorschläge mit Bild |
| 235 | live 4.73 | 🌍 **Plakate aus aller Welt** in der Bildergalerie | Haken: viele Titel haben kaum Auswahl |
| 234 | live 4.73 | 🕙 **„Bis wann?“ bei Zufall:** Uhrzeit statt Dauer wählen | Haken: die Dauer-Knöpfe können fast dasselbe |
| 233 | live 4.73 | 🏁 **Abo-Endspurt:** Reicht die Zeit bis zum Aboende für das Gemerkte dort? Passt jetzt ins Abo-Tagebuch | Haken: braucht ein Enddatum, Serienstunden sind nur geschätzt |
| 232 | live 4.73 | 🏆 **Sieger direkt los, Bald weg zuerst, Zettel-Suche** | Test `v477` |
| 231 | live 4.73 | 👁 **„Geschaut?“** nach dem Zurückkommen vom Anbieter | Test `v477`, am echten Handy noch nicht probiert |
| 230 | live 4.73 | 🎬 **Seh-Kalender:** vergangene Tage mit Poster | Test `v477` |
| 1 | live (4.20) | 📺 „Wer ist wann dabei“ für **Filmreihen** (Personen × Teile) | Im Titel-Fenster eines Films mit Filmreihe gibt es den Knopf; Raster zeigt pro Teil, wer dabei ist; seitlich wischbar; Test ergänzt |
| 2 | live (4.20) | 📈 **Serien-Kurve**: Bewertung pro Staffel/Folge | Bei Serien ein Knopf; Kurve der Folgen-Bewertungen über die Zeit, Staffeln farbig getrennt; Tippen auf Punkt zeigt Folge |
| 3 | live (4.20) | 📦 **Prime-Channels als Sammeldienst** in „Meine Dienste“ (wie 🆓 Gratis) | Gruppe ganz oben, einzeln aufklappbar; zählt in Suchen; ein Knopf in der Leiste |
| 4 | live (4.20) | 📡 Dienst-Hinweis auf Kacheln auch in der **normalen Suche**, wenn 🆓 aktiv ist | Bei „nur Gratis“ zeigt jede Kachel „📡 Arte“ o. ä. |
| 5 | live (4.20) | 🔍 **Zoom** auch für Personenfotos, Sammelkarten, Staffel-Plakate | Doppeltippen/Zwei-Finger-Zoom wie bei Bannern; Zurück schließt erst den Zoom |
| 6 | live (4.20) | ⏳ **Nachladen beim Scrollen** für lange Merkliste/Gesehen/Filmografie | Start schneller bei >200 Titeln (Zeit vorher/nachher messen) |
| 7 | verworfen (Besitzer: stört, nur noch in der Karriere-Kurve) | 🍅 **Bewertungsquelle im Titel-Fenster** wählbar (TMDB/IMDb/🍅), gleiche Einstellung wie Karriere | Knopf wie bei der Karriere-Kurve; Einstellung wirkt an beiden Stellen |
| 8 | live (4.20) | Bulk-Import ohne Datum (aus TODO, keine Priorität) | Importierte Gesehen-Einträge zählen als „nachgetragen“, nicht als „heute“ |

## Ideenrunde Lauf 1 (vorgeschlagen von einem Hilfs-Agenten, bewertet von einem zweiten)

| # | Status | Punkt | Abnahme-Kriterium | Bewertung (Nutzen/Risiko/Aufwand) |
|---|---|---|---|---|
| 9 | live (4.20) | 📋 Filmabend-Rad aus einer **eigenen Liste** drehen | Bei Auswahl einer Liste liegen nur deren ungesehene Titel auf dem Rad | 4/1/S – bauen |
| 10 | live (4.20) | ↶ **Rückgängig** nach „✓ gesehen“ bei „Als Nächstes“ | Nach ✓ erscheint ↶; antippen stellt Fortschritt und Tagebuch wieder her | 4/2/S – bauen |
| 11 | live (4.20) | 📅 Kalender: Knopf **„Heute“**, Tag antippen springt zu dessen Terminen | Nach Blättern führt „Heute“ zurück; Tag mit Punkt hebt Einträge hervor | 3/1/S – bauen |
| 12 | live (4.20) | 🙈 **„Nur Ungesehene“** im Personen-Fenster | Haken an: kein gesehener Titel im Raster | 3/1/S – nur Vorschlag |
| 13 | live (4.20) | ☆ **„N fehlende Teile merken“** bei Filmreihe/Universum | Ein Tipp merkt nur erschienene, ungesehene, ungemerkte Titel | 3/3/M – nur Vorschlag (Massenänderung) |
| 14 | live (4.20) | 🆕 Studio-/Sender-Seite **„Beliebt / Neueste“** | „Neueste“ sortiert nach Datum, auch nach Nachladen | 3/3/M – nur Vorschlag |
| 15 | live (4.20) | 🎲 Nochmal würfeln **ohne Wiederholung** | 5× würfeln ohne Doppelte; enger Pool fällt zurück | 3/2/S – nur Vorschlag |
| 16 | live (4.20) | 🌐 „Ähnliche Titel“ auch **außerhalb deiner Dienste** (abgedunkelt) | Haken „Alle“ zeigt auch fremde; Standard wie heute | 3/2/S – nur Vorschlag (Geschmackssache) |

## Ideenrunde Lauf 2 (vorgeschlagen von einem Hilfs-Agenten, bewertet von einem zweiten)

| # | Status | Punkt | Abnahme-Kriterium | Bewertung (Nutzen/Risiko/Aufwand) |
|---|---|---|---|---|
| 17 | live (4.20) | 🕙 Titel-Fenster: **„fertig um 22:47“** (jetzt gestartet) bei der Laufzeit | Filme mit Laufzeit zeigen die Endzeit | 2/1/S – gebaut |
| 18 | live (4.20) | ⏳ Serien-Fortschritt: **Restzeit** („noch 59 ≈ 55 Std.“) | Erscheint nur, wenn TMDB eine Folgenlänge kennt | 2/1/S – gebaut |
| 19 | live (4.34) | 📤 **Titel teilen** (Name, Jahr, TMDB-Link; sonst Zwischenablage) | Knopf im Titel-Fenster öffnet das Teilen-Menü | 2/1/S – gebaut |
| 20 | live (4.20) | 📚 Nach „gesehen“ bei Filmreihen: **„Nächsten Teil merken?“** | Meldung mit Knopf, nur wenn es einen erschienenen, ungesehenen nächsten Teil gibt | 2/2/M – teilweise durch #13 abgedeckt |
| 21 | abgelehnt | 🕸 Filmabend-Rad: **„nur Ladenhüter“** (über 6 Monate gemerkt) | Rad enthält nur alte Merklisten-Titel | 1/1/S – lohnt erst, wenn die Merkliste älter ist |
| 22 | live (4.20) | 🕘 **„Zuletzt angesehen“** unter dem leeren Suchfeld | Bis zu 8 zuletzt geöffnete Titel | 2/2/M |
| 23 | live (4.34) | 📅 **„Heute vor einem Jahr gesehen“** oben bei Gesehen | Nur echte (nicht nachgetragene) Einträge | 1/1/S – frühestens in einem Jahr sichtbar |
| 24 | live (4.20) | 📱 **App-Kurzbefehle** bei langem Druck aufs Icon (Würfeln, Rad, Schnell merken) | Android zeigt die Kurzbefehle | 2/2/M – 3 Manifeste + Beta, Offline-Start prüfen |

## Lauf 3 (vom Besitzer freigegeben)

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 25 | live (4.20) | 📤 Teilen-Knopf standardmäßig aus, in ⚙ einschaltbar | Titel-Fenster ohne Knopf, mit Haken erscheint er |
| 26 | live (4.20) | 📦 Prime-Channels: bekannte sichtbar, Rest eingeklappt | ca. 20 direkt sichtbar, „weitere“ klappt den Rest auf |
| 27 | live (4.20) | ⚠️ Warnung beim Laden einer älteren Sicherung | Zeigt Alter und Zahl der Einträge, die verloren gingen |
| 28 | live (4.20) (Experiment) | 🔀 Türen im Entdeckungspfad: Kamera, Musik, Thema, Studio, Reihe, Zufall | Titel → Tür → Titel klappt am Stück, Schalter aus = wie vorher |
| 29 | live (4.20) (Experiment) | ⚗️ Titel-Alchemie: zwei Titel mischen, mit Begründung | Mindestens 6 begründete Ergebnisse, gleiche Mischung = gleiches Ergebnis |
| 30 | live (4.20) | 🪄 Kleine Bewegungen: Sternenwelle, Folgen-Welle, fallende Würfel-Karten | Unter ½ Sekunde, abschaltbar |
| 31 | live (4.20) | 👋 Meldungen wegwischen, Reiterleiste zeigt aktiven Reiter | Wegwischen löst nie ↶ aus |
| 43 | live (4.20) (Experiment) | 🫙 Gefühls-Haufen (Idee des Besitzers): Titel mit demselben Gefühl sammeln, Merkmale gewichten, mehr finden | Merkmale erkannt, ＋/− und ★/⊘ wirken, gespeichert |

## Lauf 4 (vom Besitzer freigegeben)

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 44 | live (4.20) | 🫙 Gefühls-Haufen Runde 2: Auswahl aus Listen, 🔥 Stärke, Wikidata-Themen, einklappen, sanftes −, Nachladen | tests/feel.test.js |
| 45 | live (4.20) | 🍅 Zähler für die 1000 OMDb-Abfragen mit Verlauf | Zähler steigt nur bei echter Abfrage |
| 46 | live (4.20) | ⚗️ Glaskolben statt Zauberer (Entwurf C, vom Besitzer gewählt): schneller Knall, fliegende Scherben, drei Treffer steigen auf | Tippen → Knall in gut ½ Sekunde, abschaltbar |
| 50 | live (4.20) | 🧵 Entdeckungspfad: Pfeile weg, kurzes unregelmäßiges Wippen | einmal, unter 1 Sekunde |
| 47 | live (4.20) | 🙈 Knöpfe einzeln ausblendbar, 📈 Serien-Kurve und „fertig um“ Standard aus | bleibt nach Neustart |
| 48 | live (4.20) | ☑ Gesehen: Serien mit nicht abgehakten Folgen, eingeklappt | nur Serien mit Lücken, ↶ stellt genau wieder her |
| 49 | live (4.20) | 📈 Karriere-Kurve: Info direkt unter dem Diagramm | – |
| 51 | live (4.20) | 🌫 Szenen-Strom: ⊘ blendet Knöpfe aus, Titel antippbar | bleibt gemerkt, Titel öffnet ohne Knöpfe |
| 52 | live (4.20) | ⚗️ Stärke der Mischung per Zufall (1, 2 + 1, je 2 Merkmale), kein Haken | wechselt bei jedem Mischen |
| 56 | live (4.20) | 📅 Zeitstrahl: Jahrzehnt antippen, relative Lücken | 50–20–50 → Mitte |
| 57 | live (4.20) | 🃏 Hauptfiguren: Szene ohne Schriftzug statt Titelbild; „Nur meine Karten“ | tests/lauf5.test.js |
| 58 | live (4.21) | 🖼 Kartenbild selbst wählen und Auswahl als Datei exportieren → `CARD_FIX` in index.html | tests/lauf6.test.js |
| 59 | live (4.21) | 🃏 Serienkarten: Figurenbild von TVmaze (CC BY-SA, Quelle verlinkt) | tests/lauf6.test.js |
| 60 | live (4.21) | ✨ Bewegungs-Effekte: Nr. 2, 5, 6, 7, 14, 15, 17, 18, 19 der Vorlage; 20–33 fehlen noch | tests/lauf6.test.js |
| 61 | live (4.21) | 🎨 Farbsuche mit Pixel-Feld | tests/lauf6.test.js |
| 62 | entfernt (4.23, Besitzer) | 🏛 Kinofoyer beim Öffnen (Besitzer testet, evtl. wieder raus) | tests/lauf6.test.js |
| 63 | live (4.21) | 🌿 Rezeptbuch: Öffnen und Eintragen getrennt, Entfernen sichtbar | tests/lauf5.test.js |
| 65 | live (4.22) | 🌌 Titel-Universum: alle gesehenen Titel statt 60/120 (höchstens 600) | gemessen mit 259 Titeln |
| 66 | live (4.22) | ⚔️ Film-Duell: Merkliste und Arten vorauswählen, Teilnehmerzahl | – |
| 67 | live (4.22) | 🌫 Szenen-Strom: 👁 gesehen, ganzes Bild und quer | – |
| 68 | live (4.23), weitere auf Wunsch | 🪄 Weitere Bewegungen aus seiner Vorlage (54 Effekte) | Sterne stehen nur in seinem Browser |
| 69 | live (4.22) | 🎨 Farbsuche: ruhiges Fenster, alle Töne einer Farbe, selbst nachmischen | – |
| 70 | verworfen (Besitzer) | 🎙 **Deutsche Stimmen:** Synchronsprecher am Titel und eigene Stimmen-Karte | Wikidata P725 kennt sie teils (gut bei Anime/Trickfilm), TMDB nicht |
| 71 | live (4.23) | 🌌 Titel-Universum entwirren: Abstoßung, Inseln, Regler, neu sortieren | – |
| 72 | live (4.23) | 🗂 Filterzeilen klappen beim Scrollen zu kleiner Leiste ein | – |
| 73 | live (4.24) | 🌲 Ruhiges Startbild als 20-Sekunden-Schleife: Lichtung, Weg ins Licht | – |
| 74 | live (4.24), weitere auf Wunsch | 🪄 Bewegungs-Labor 2 (39 Effekte, nach App-Bereichen) | – |
| 75 | live 4.25 | 🪄 Bewegungs-Labor 3: Kinokarte, Abspann, Kamerablende, jemand hinter der App, Es war einmal, Poster entwickeln sich, Kinosaal, Filmklappe am Kalender. Nicht gewünscht: Schnee, kein Empfang, Filmriss | – |
| 76 | live 4.25 | 🔗 Schritte zwischen Personen, Filmen und Serien · 🔎 Lupe: Farbringe und Zoom | – |
| 77 | live 4.28 | 🎞 Videothek-Gang als zweites Startbild (Lichtung, Videothek oder abwechselnd) | – |
| 78 | live 4.26 | 🎬 Filmklappe auch im Titel-Fenster (Bewegungs-Labor 5, Nr. 8) | – |
| 79 | live 4.27 | 🪄 Bewegungs-Labor 5, Gruppe 1 und 2: Lade-Sätze, Ladekreis, Bildpunkte, Auge, Figuren, Nichts gefunden, Meldungen, Karriere-Kurve, Säulen, Heatmap, Fortschritt, Schalter, Weltraum-Zeichen, Aufklapper, Augen je Reiter | – |
| 80 | live 4.28 | 🪄 Bewegungs-Labor 5, Rest: Fenster kennt seinen Knopf, Planeten mit Gefühl, Pfeil nach oben, Faden im Pfad | – |

## Lauf 7 (vom Besitzer freigegeben am 23.12.2026: bis zu 2 Stunden, nur Beta, NICHT live)

Reihenfolge wie in der Tabelle. Für alle gilt: „Bewegung reduzieren“ schaltet Bewegungen ab, jede Funktion bleibt erhalten, kein Schnee, nichts läuft dauerhaft.

| # | Status | Punkt | Abnahme-Kriterium |
|---|---|---|---|
| 83 | live (4.34) | 🔧 **Prüflauf:** Fehler suchen; messen, was die Animationen auf einem langsamen Handy kosten (CPU gedrosselt); wackelige Tests festigen (lauf7 unter Last) | Liste der Funde mit Messwerten vorher/nachher; klare Fehler behoben und mit Test abgesichert; keine Funktion entfernt |
| 84 | live (4.34) | 🎛 **Animations-Stil:** eine Auswahl über allen Einzelschaltern: Clean (nur ruhige Übergänge) / Verspielt (heutiger Stand) / Eigene Auswahl. Einzelschalter bleiben darunter und lassen sich weiter anpassen | Umschalten setzt alle Einzelschalter passend; wer einen Schalter ändert, landet bei „Eigene Auswahl“; bisherige Einstellungen bleiben beim Update unverändert |
| 81 | live (4.34) | 🧸 **Kindermodus** mit Schalter: aus / nur bei Kinder & Familie / immer. „Nur bei“ gilt nur im jeweiligen Bereich: Titel-Fenster eines Familientitels, oder Liste mit Genre-Filter Familie bzw. Kinder (nicht Animation). Inhalt: Gesichter auf Planeten beim Ziehen (heute immer an, auf der Sonne bleibt das Gesicht immer) und neu aus Bewegungs-Labor 5: 🐛 Raupe als Folgen-Fortschritt, 🚀 Rakete statt Pfeil nach oben, 🍞 Meldung als Toastbrot, Säulen mit Gesichtern, Filmklappe mit Gesicht, Heatmap-Kästchen hüpfen | Alle drei Stufen geprüft; außerhalb des Bereichs kein Unterschied zu heute; Standard „nur bei Kinder & Familie“ (Annahme, Besitzer kann ändern) |
| 85 | ersetzt durch 110 | 🎭 **Figuren mit Film-Look** für Personen ohne Foto: eigene, frei erfundene Filmtypen (z. B. Detektiv, Cowboy, Astronautin, Pirat, Vampir, Regisseurin, Superheld, Ritterin). Keine echten Figuren, keine Marken | Mindestens 8 Typen, je Person immer derselbe; auch klein gut erkennbar; Vergleichsbild alt/neu |
| 82 | live (4.39) | 🎭 **Genre-Animationen:** Entwürfe für 6 Genres (Horror, Sci-Fi, Krimi, Romantik, Fantasy, Western), nur im Bereich des Genres (Titel-Fenster, gefilterte Liste) | Testseite außerhalb der App und Video; Besitzer wählt aus |
| 86 | live (4.34) | 🎃 **Saison-Schmuck nur auf Entdecken:** Lichterkette im Advent, Fledermäuse fliegen an Halloween selten vorbei, Luftschlangen an Fasching, evtl. Silvester und Ostern | Testseite und Video mit Datumsschalter; selten und kurz, Knöpfe bleiben frei; später abschaltbar |
| 36 | live (4.34) | 🖋 **Unsichtbare Handschrift:** Kameraleute und Komponisten, die hinter deinen Lieblingen stecken | Ansicht in der Statistik: Person, Fach, deine Titel mit ihr; antippen öffnet die Person; nur Leute mit mindestens 3 gut bewerteten oder gesehenen Titeln |
| 64 | ersetzt durch 158 | 🔍 Satz-Suche im vorhandenen Suchfeld (feste Wortregeln → vorhandene Filter) | Beispielsätze gemeinsam sammeln |
| 87 | live (4.34) | 📶 **Schlechtes Netz und Ladetest:** Lädt alles in allen Netzen schnell (WLAN, 4G, schwaches 3G, offline)? Wenn nicht: Wo ist der Engpass? Hängende Ansichten finden und beheben | Messtabelle je Netz und Ansicht mit benanntem Engpass; jede Hauptansicht zeigt nach kurzer Zeit Inhalt oder eine verständliche Meldung |
| 88 | live (4.34) | 🗄 **Große Sammlung:** App mit 3.000 gesehenen Titeln testen und Bremsen lösen | Messwerte vorher/nachher; Merkliste, Gesehen und Statistik bleiben flüssig |
| 89 | abgelehnt (Besitzer) | 👓 **Lesbarkeit:** zu kleine Schrift, zu kleine Tippflächen, schwache Kontraste finden | Vorher/Nachher-Bilder; Aussehen sonst gleich |
| 90 | live (4.54, siehe 146) | ✏️ **Texte-Durchgang:** Erklärtexte und Meldungen kürzer und einheitlich | Liste alt/neu zum Abnicken, nichts ohne Freigabe geändert |
| 91 | verschoben (Besitzer) | ⚡ **Schnellerer Start:** messen, was beim Öffnen bremst | Messwerte vorher/nachher, keine sichtbare Änderung |
| 92 | erledigt | 💡 **Neue Ideenrunde:** ein Agent schlägt vor, ein zweiter bewertet unabhängig | Höchstens 8 Ideen mit Bewertung, nichts gebaut |

## Kreativrunde Lauf 3 (vier Ideen-Agenten, ein Bewerter; noch nicht freigegeben)

| # | Status | Punkt | Bewertung (Nutzen/Wow/Risiko/Aufwand) |
|---|---|---|---|
| 32 | live (4.20) | 🧵 **Spur-Leiste:** lange auf ← drücken zeigt den Weg aus Mini-Postern und Gesichtern, Antippen springt zurück | 4/3/4/M |
| 33 | live (4.20) | 🪝 **Teilen-Fänger:** in Netflix, YouTube oder Chat „Teilen → Streamingfilter“ öffnet den Titel zum Merken | 5/3/3/M – am Handy testen, was die Apps mitschicken |
| 34 | live (4.20) | 🌫 **Szenen-Strom:** bildschirmfüllende Szenenbilder ohne Titel, hochwischen = nächstes, halten = Titel lüften | 3/5/3/L – Datenverbrauch |
| 35 | abgelehnt (Besitzer) | 🔮 **Weissagung:** App sagt deine Sterne versiegelt voraus, nach dem Bewerten Auflösung und Trefferquote (offene Formel) | 3/5/3/M |
| 37 | wichtig, komplex – nur gemeinsam mit dem Besitzer | 🧩 **Titel-Fenster aufräumen:** Knöpfe in Gruppen (Leute, Weiter entdecken, Folgen), nur im 🧭 Übersichtlich-Modus | 4/2/4/M |
| 38 | vorschlag (KI) | 🎛 **Entdecken mit weniger Knopfreihen,** nur im 🧭 Übersichtlich-Modus | 4/1/4/M |
| 39 | live (4.20) | 🃏 **Sammelkarten mit dem Finger blättern** | 3/4/3/M |
| 40 | live (4.20) | 🗺 **Nebelkarte:** Jahrzehnt × Genre, Lücken im eigenen Filmwissen aufdecken | 3/4/2/M |
| 41 | live (4.20) | ⚖️ **Geschmacks-Waage:** gesehene Titel paarweise vergleichen → echte Rangliste | 3/3/2/M |
| 42 | live (4.20) | ✎ **Zettel beim Merken:** „Warum gemerkt?“, taucht später im Titel wieder auf | 3/3/2/S |
| 53 | abgelehnt (Besitzer) | 🌫🫙 **Strom aus einem Gefühls-Haufen:** Szenenbilder nur von Titeln, die zum Haufen passen; Passendes direkt drauflegen | noch nicht bewertet |
| 54 | live (4.20) | 📖 **Rezeptbuch der Alchemie:** gelungene Mischungen speichern und wieder öffnen | noch nicht bewertet |
| 55 | abgelehnt (Besitzer) | 🎞 **Szenen-Rätsel:** Bild aus gesehenen Titeln, vier Antworten, Serie richtiger Antworten | noch nicht bewertet (❓ Kennst du das? ist kein Rätsel, sondern Nachtragen) |

Verworfen u. a.: Poster-Flug 2.0, Fenster nach unten wegziehen, Handy umdrehen, Klang des Jahres, Abendfarben (zu unzuverlässig, zu unruhig oder schon vorhanden).

## Vorschläge aus der Ideenrunde (23.12.2026)
Von einem Agenten vorgeschlagen, von einem zweiten unabhängig geprüft (14 Ideen, 8 übrig). Nutzen/Wow/Risiko 1–5, bei Risiko ist 5 schlecht. Nichts davon ist gebaut.

| Nr. | Status | Punkt | Bewertung | Kleinste sinnvolle Fassung |
|---|---|---|---|---|
| 93 | live (4.34) | 📖 **Was bisher geschah** | N4 W4 R2 · M | Nach 3 Wochen Pause: Knopf im Fortschritt zeigt die letzten 3 gesehenen Folgen mit Bild und Text, nie Ungesehenes |
| 94 | live (4.34) | 🏁 **Staffel ist komplett** | N4 W2 R2 · S | 🔔 und Kachel melden „Staffel N komplett“, sobald das Finale erschienen ist |
| 95 | live (4.34) | 📑 **Blättern im Titel-Fenster** | N4 W2 R4 · M | ‹ › nur aus dem Hauptraster; eine Zurück-Geste führt immer zur Liste |
| 96 | live (4.54) | ⏸ **Serie ruht** | N4 W1 R3 · S | Lange drücken in „Weiterschauen“ blendet eine Serie aus, die nächste abgehakte Folge weckt sie |
| 97 | live (4.54) | 🔖 **Filter-Lesezeichen** | N3 W1 R3 · S | Höchstens 3 Plätze, erst nach dem ersten Speichern sichtbar |
| 98 | live (4.54) | ⏱ **Aufholplan** | N2 W2 R1 · S | Eine Zeile im Fortschritt: „Staffel 4 in 38 Tagen, noch 19 Folgen“ |
| 99 | live in 4.76 | 🪞 **Original und Neuverfilmung** | N2 W3 R3 · S–M | Gruppe „Andere Fassungen“ im 🌠 Universum |
| 100 | verschoben (Besitzer) | 🎟 **Doppelvorstellung** | N2 W4 R4 · M | Nur als Experiment, Partner nur über gleiche Regie, Kamera oder Musik |

Verworfen: Kerze mit Uhrzeit, Kinowoche von damals, Filmrolle (in einem Jahr neu prüfen), Film-Leiter, Bingo, Merklisten-Treffen.

## Große nächste Punkte (Besitzer-Ideen vom 23.12.2026, noch nicht freigegeben)
| Nr. | Status | Punkt | Notiz |
|---|---|---|---|
| 101 | live (4.34) | ⚙ **Einstellungen aufräumen:** Suche oben, 19 Gruppen auf etwa 6 zusammenfassen | Suche findet auch englische Begriffe; kein Schalter fällt weg; Import besser sichtbar; Grundlage für 102 und 103 |
| 102 | live (4.34) | 🎚 **Umfang der App:** Einfach / Normal (= alles wie heute) / Eigene, als große Knöpfe oben in ⚙ | stellt nur vorhandene Schalter, nichts wird gelöscht; Bestandsnutzer bleiben auf „Normal“ |
| 103 | live (4.54) | 👋 **Einrichtung mit Fragen:** „Was ist dir wichtig?“ stellt 102 passend ein, danach Import anbieten | überspringbar, später wiederholbar |
| 104 | erste Fassung live (4.39) | 💡 **Entdecken nach und nach:** kleiner Leuchtpunkt an noch nie benutzten Funktionen, Antippen erklärt | höchstens 1 bis 2 Hinweise pro Tag, abschaltbar, nichts gesperrt. Zwei Arten: a) Knopf ist da, aber nie benutzt → leuchtet; b) Funktion ist aus → erscheint kurz als Neon-Umriss: „Ausprobieren?“, danach „Behalten?“ stellt den Schalter in ⚙ |
| 105 | Idee | 🎬 **Vorstellungsvideo und Seite vor der Installation:** kurze Filme je Anwendungsfall | erfundene Beispieldaten |
| 106 | erste Fassung live (4.39), im Umbau | 🐾 **Begleiter:** wächst durch Schauen und Datenpflege | wird nie traurig, krank oder kleiner; abschaltbar. Favoriten: Axolotl, Kinokatze, Waschbär, Drache, Projektor, Klappe; in 7 Macharten geschickt (`entwuerfe/bilder/`), Auswahl offen. Läuft selten durchs Bild, schläft/gähnt/isst im Regal (107) · Rückmeldung 23.12.: am liebsten Faltpapier und Aufkleber, Pixel nur wenn sehr klein in der Ecke; Filmklappe als Aufkleber besonders gern |
| 107 | erste Fassung live (4.39), im Umbau | 🏠 **Regal mit Erfolgen:** Wer eine Funktion erstmals nutzt, bekommt ihr Fundstück (z. B. Gefühlsglas, Alchemie-Trank) aufs Regal | klein halten, kein ganzes Haus. Tippen = Erfolg ansehen, lange drücken oder „Hingehen“ = zur Funktion; mehrere zusammen schalten Regalbretter frei; Schlafplatz für 106 |
| 108 | live in 4.76 | 📳 **Vibrationssprache:** feste Muster je Bedeutung, Stärke-Auswahl, Test in ⚙ | Web kann nur Dauer und Pausen, keine Stärke; nicht auf iPhone |
| 110 | live (4.34) | 👤 **Personen ohne Foto nach Genre** (ersetzt die Figuren aus 85) | Baukasten Figur + Szene + Farben je Genre, Mischungen bei mehreren Genres; 16 Genres, Familie = kleiner Teddy statt Bär; 11 Stile als Musterblätter geschickt (`entwuerfe/bilder/`), Auswahl offen; gilt auch für Sammelkarten · Rückmeldung 23.12.: alle Stile außer Klötzchen gefallen (Neon sehr, Knete vor allem für Kindertitel). Zweite Runde mit neuen Figuren geschickt (4× Horror, 2× Drama, 2× Mystery, Doku mit Savanne); Dritte Runde: Raumschiff = Jäger, Geist kleiner. **In Beta (4.33, mehr Abwechslung 4.34)**, Standard Scherenschnitt und Tusche im Wechsel, Kindermodus Knete und Papiertheater |
| 111 | live (4.34) | 🖼 **Poster-Ladeanimation wählbar:** neben „Entwickeln“ 2 bis 3 weitere (z. B. Farbe steigt von unten nach oben) | Auswahl oder Abwechseln in ⚙; erst Muster zeigen, Besitzer schaut noch in Bewegungslabor 6 · vier Muster als Video geschickt (Farbe steigt, Sofortbild, Lichtstrahl, Mosaik), alle eingebaut, Standard „Farbe steigt“, Sofortbild beginnt dunkel |
| 112 | live | 📤 **Decks und Kategorien als Datei weitergeben** | beim Laden mit Herkunft „von …“ daneben stellen, nie überschreiben |
| 113 | live (4.54, siehe 144) | 👀 **Probemodus ohne Schlüssel:** App mit festen Beispieldaten ansehen, danach Hilfe beim eigenen Schlüssel | Beispieldaten höchstens 6 Monate alt; kein mitgelieferter Schlüssel |
| 114 | live (4.34) | 🙂 **„An 24 Tagen dabei“** | kleiner Zähler, einmal am Tag beim ersten Öffnen; fällt nie zurück, abschaltbar |
| 115 | live (4.34) | 🃏📈ℹ️🌍 **Wünsche vom 23.12.:** Karten-Knopf bei Personen, Ladebalken in der Karriere-Kurve, Hinweis bei 250/750 IMDb-Abfragen, kugelnde Schalter | |
| 116 | geprüft, nicht gebaut | 📷 **Personenfotos über TVmaze** | Stichprobe aus 80 beliebten Serien: von 125 Personen ohne TMDB-Foto hat TVmaze nur 5 |
| 109 | Idee | 📥 **Import aus TV Time** (gespeicherte Export-Dateien) | Dienst seit 15.07.2026 eingestellt; Beispieldatei nötig |
| 117 | live (4.35) | 🪄 **Bewegungs-Labor 6** (20 Stücke) | Vorschlag geschickt, je Animations-Stil eine Fassung, **Entschieden 23.12.:** Süßes, das für alle gedacht ist (Schwein, Küken, Ordner, Schläfer, Augen, Kartenstapel) in „Verspielt“; Pfeil mit Gesicht und lachender Stern nur Kindermodus; kein Popcorn, kein Lorbeer; Trailer bleibt normal wie heute, nur im Kindermodus Röhrenfernseher; Partyhut nur am Geburtstag. Antworten: Suchtext Verpuffen (Durchschneiden zur Auswahl), Uhr als Zifferblatt mit dunklerer zweiter Runde, Sterne schlicht, Frosch auch in „Verspielt“, roter Teppich, Blase mit Leuchtrand (Grau zur Auswahl), Löschen mit Glühen (Balken und Gesicht zur Auswahl). Als Nächstes: Einrichtung für neue Nutzer (103, 113). Clean / Verspielt / Kindermodus: Suchtext clean/Glanz/Monster · Dienste clean überall · Zeitwahl Uhr/Popcorn/Bär · Reihenende dehnen/Augen/Augen · Sterne clean/Glanz/Gesichter · Folgen abhaken clean/Kino/Frosch · Nächste Folge clean/Stapel/Stapel · Liste clean/Ordner/Ordner · Folgen einer Person Ring/roter Teppich, Partyhut nur am Geburtstag · Raster zu Liste clean · Trailer clean/Leinwand/Röhrenfernseher · Kalender clean · Plakette heute/Lorbeer/Stern · Zurück Schwung/Schwung/Pfeil mit Gesicht · lange drücken clean/Glanz/Augen · Kopfknöpfe heute/Glanz/Gesichter · Listenende clean/Schläfer/Schläfer · Update clean/Küken/Küken · Sicherung clean/Schwein/Schwein · Löschen halten clean/Glanz/Gesicht |
| 118 | live (4.37) | 🧹 **Aufräumen nach dem Rundgang:** Einstellungen ohne „Speichern“, Gesehen, Statistik, Sammelkarten, Originaljahr, Kinokarte raus | |
| 119 | live (4.38) | ⓘ **Erklärtexte durchsehen:** Wo steht in der App viel Text offen, der besser hinter ⓘ passt? | erst Liste mit Bildern zeigen, dann umbauen · Stöbern, Sprachen, Sammelkarten fertig · 23.12.: 72 Stellen als nummerierte Bilder geschickt (30 hinter ⓘ, 42 offen), freigegeben, dazu 55 Folgen abhaken · „Schnell merken“ bleibt offen (Besitzer) |
| 120 | live (4.39) | 👤 **Personen ohne Foto auch in Pfad, „Wer ist wann dabei?“ und Ensemble-Radar:** dort steht noch ein Buchstabe statt des Bildes | gleiche Bilder wie sonst, auch klein erkennbar (Rundgang v4.36, Punkt 10) |
| 121 | später | 🐾 **Häufigkeit des Begleiters ausblenden:** die Auswahl 1/2/5/10× am Tag ist vor allem zum Testen da | Besitzer entscheidet später, ob sie verschwindet; an/aus bleibt |
| 122 | **live (4.45)** | 🏷 **Was kommt darin vor?** Merkmale und Nutzerlisten im Titel-Fenster, antippen sucht Ähnliches | TMDB-Stichwörter, Wikidata, TMDB-Listen; alles kostenlos |
| 123 | **live (4.46)** | 🛡 **Inhalts-Ampel:** Doppelprüfung für Eltern mit grün/gelb/rot, einstellbar | nur kostenlose TMDB-Angaben; „Does the Dog Die“ als mögliche Erweiterung, siehe `TODO.md` |
| 124 | live (4.47) | 🔑 **Einrichtung für Neue:** roter Hinweis ohne TMDB-Schlüssel, Anleitung in vier Schritten | keine Anfragen |
| 125 | live (4.48) | 🔍 **Suche bleibt stehen** bei Kategorie und Sortierung; 🏷-Bereich abschaltbar | keine zusätzlichen Kosten |
| 126 | geht nicht | 🐶 **Does the Dog Die direkt in der App:** Die Seite erlaubt keine Anfragen aus dem Browser (am 25.12.2026 geprüft: keine CORS-Freigabe, auch nicht bei der Vorab-Anfrage). Ein Schlüssel ändert daran nichts | nur mit eigenem Server möglich; der direkte Link seit 4.61 bleibt |
| 127 | Merkliste live (4.50), Rest offen | ⏱ **Tempo-Durchgang durch die ganze App:** Merkliste und Gesehen mit 200/500/1000/2000 Titeln, dazu Start, Suche, Statistik und Extra-Fenster | Einzelheiten in `TODO.md`; erst messen, dann nur das Langsamste ändern |
| 128 | live (4.49) | ↩ **Einstellungen:** Rückgängig, Verlauf, Standard | keine Anfragen |
| 129 | live (4.51) | 👭📖💬 **Mehr zum Titel:** Bechdel-Test, Vorlage mit Buchreihe, Meinungen, Kosten, Titel woanders, Webseite, Kinofolgen, Trailer je Staffel, Social Media | Wikidata und TMDB, kostenlos |
| 130 | live (4.52) | 🏷 **Merkmal-Suche direkt in der Suche**, auch ausschließen; dazu Schauplatz, Drehort, Oscar-Gewinner je Jahr | Ort: unter dem Suchfeld als Vorschläge |
| 131 | live (4.52) | 🎞 **Miniserie wie ein Genre** auswählbar (Doku gibt es schon) | TMDB: Art der Serie |
| 132 | live (4.54) | 🕰 **Zeitstrahl:** wann Filme und Serien spielen, mit dem Daumen durchziehen | unter 🎲; Filter Filme/Serien, später Bücher. Geprüft: Wikidata kennt die Handlungszeit von rund 4500 Filmen und 540 Serien, teils nur grob („20. Jahrhundert“) |
| 133 | live (4.54) | 🏖 **Urlaubsmodus:** Läuft der Titel auch im Reiseland? Zeiten in Ortszeit | abschaltbar, Standard aus |
| 134 | live (4.54) | 🕕 **Uhrzeit neuer Folgen** in deutscher Zeit neben dem Datum | TVmaze, sonst nur Datum |
| 135 | live (4.54) | 👤 **In welcher Folge war die Person?** bei kurzen Auftritten | TMDB, erst beim Antippen |
| 136 | live (4.54) | 🎵 **Soundtrack reinhören** neben dem Trailer, kleiner Spieler in der App | Apple-Suche geprüft: geht ohne Schlüssel und direkt aus der App |
| 137 | live (4.54) | 📚 **Buchcover, Kurztext zum Buch, „Wo geht es im Manga weiter?“** | Open Library (Cover) und AniList geprüft: ohne Schlüssel, direkt aus der App. AniList nennt Kapitel und Bände, aber nicht, welche Folge wo im Manga aufhört |
| 138 | live (4.54) | 🎧 **Märchen-Hörbücher im Kindermodus** | LibriVox hat viele Grimm-, Andersen- und Hauff-Märchen auf Deutsch. Die App darf dort nicht direkt suchen, deshalb feste, von Hand geprüfte Liste |
| 139 | live (4.54) | 🃏 **Karten:** Schriftzug des Titels und Originaltitel auf der Rückseite, wenn Platz ist | TMDB-Logos; erst Muster zeigen |
| 140 | verworfen | 🎙 **Hinter-den-Kulissen-Video nach jeder abgehakten Folge** | TMDB kennt Videos je Folge nur selten |
| 141 | live (4.54) | 🔒 **Datenverlust verhindern:** zwei offene Fenster überschreiben sich, voller Speicher verwirft Gemerktes stumm, Sicherung wird dann nur teilweise geladen, „nicht mehr gesehen“ verliert Sterne und Datum | Prüfung 24.12.: Fenster und Speicher nachgestellt, Sicherung im Code gelesen, Rest laut Prüfer |
| 142 | live (4.54) | 🔧 **Fehler aus der Prüfung:** Statistik zeigt kurz Minuszahlen, Haken rutscht nach dem ersten Tippen weg, Suche nennt „Filme“ nicht als Hindernis, offline „das waren alle“, Meldungen zu schmal, ⓘ ragt bei 360 px heraus | Statistik nachgestellt, Rest laut Prüfer |
| 143 | live (4.54) | ✨ **Wünsche aus der Prüfung:** Gesehen-Datum ändern, mehrere Titel auf einmal bearbeiten, Stelle beim Zurück merken, nach Neuladen dort weitermachen, Kindermodus-Hinweis „filtert nichts“, „Einfach“ schon beim Einrichten anbieten, größere Tippflächen, Titel-Fenster ruhiger | nur Vorschläge |
| 144 | live (4.54) | 👀 **Umschauen ohne Schlüssel** mit erfundener Beispiel-Welt | `daten/probe.js`, Bilder aus `tools/probe.js` |
| 145 | live (4.54) | 📱⌨ **Flacher Kopf im Querformat, Tastaturbedienung** | |
| 146 | live (4.54) | ✂ **Erklärtexte und Meldungen kürzen** | nur mit Freigabe ändern |
| 147 | live (4.54) | 🔎 **Zweite Fehlersuche, Querformat der Fenster, Tempo** | 1000 Zufalls-Tipper, ohne Netz, 4000 Titel: kein Absturz. Tempo gemessen, nur die Lichterkette war unnötig teuer |
| 148 | live (4.54) | ⭐ **Neue Staffeln der Lieblingsserien** melden, auch bei Diensten ohne Abo, mit Erinnerung | `su_staf`, Test `staffeln` |
| 149 | live (4.54) | ✂ **Kündigungsseiten** der eigenen Dienste | offizielle Seiten, kleine Dienste öffnen die Websuche |
| 150 | live (4.55) | 📚 **Bücherwand** in Merkliste und Gesehen | Vorlagen gesammelt von Wikidata, Cover von Open Library/AniList, `su_buch`, Test `buchwand` |
| 151 | live (4.56) | ⚗️ **Alchemie mit Merkmalen**, automatisch und selbst gewählt mit Zahlen | paarweise TMDB-Anfragen, Test `v456` |
| 152 | live (4.56) | ★ **Merkmale merken** durch langes Drücken | `su_mst`, `data-mk` |
| 153 | live (4.56) | 📚 **Bücher anklickbar**, 🔎 Suchmaschine wählbar | Websuche, Wikipedia, Open Library |
| 154 | vorerst verworfen | 🎵 **Soundtrack-Modus:** beim Öffnen eines Titels spielt automatisch das bekannteste Stück | nur 30-Sekunden-Proben, könnte ablenken; wenn, dann nur für Gesehenes und Gemerktes |
| 155 | live (4.56) | 📺 **Dienste im Titel-Fenster enger**, Namen kurz, aus oder ganz | `state.opts.pName` |
| 156 | live 4.57 | ⏳ **Läuft bald aus:** Warnung vor dem Ende bei einem Dienst, eigener kostenloser Schlüssel | Abfrage nur je gemerktem Titel, weil ganze Dienste rund 440 KB je Seite brauchen |
| 157 | live 4.57 | 🙈 **Nicht mein Ding:** Arten nie mehr vorschlagen, gezielte Suche bleibt | Liste in ⚙, nichts wird automatisch gesetzt |
| 158 | live 4.57 | 🪄 **Suche in Worten** ohne KI, feste Wortregeln (ersetzt 64) | Filmtitel dürfen nicht als Satz erkannt werden |
| 159 | verworfen | ✨ **Reihe „Passt zu dir“** | Alchemie, Universum und Gefühls-Haufen decken das ab |
| 160 | geprüft, geht nicht | 🔁 **Letterboxd-Abgleich über den öffentlichen Feed** | Browser dürfen den Feed nicht lesen (keine CORS-Freigabe), Import bleibt |
| 161 | live 4.58 | 🌙 **Neue Staffeln im Hintergrund** (Periodic Background Sync, ohne Server) | `su_hg`/`su_hgs` in IndexedDB, Teil in `sw.js`, nicht in der Beta, Test `v458` |
| 162 | live 4.58 | 📊 **Zähler für „Läuft bald aus“** je Tag, 40 Tage | `su_ausz`, ⚙ und Entwickler-Fenster |
| 163 | live 4.59 | 🎬 **Kino und Studios ohne leere Zeile**, Leisten oben verrutschen nicht mehr | Test `v459` |
| 164 | live 4.59 | ⓘ **aufgeräumt:** 7 statt 11 Bereiche, „Alles auf einen Blick“ nach Themen mit Suche | neue Funktionen in die passende Gruppe von `allAtGlanceHTML` eintragen |
| 165 | live 4.60 | ⚗️ **Alchemie:** nach dem ersten Merkmal graut sofort aus, was nicht passt | Test `v460` |
| 166 | live 4.60 | 📋 **Nutzerlisten merken** (`su_ulist`), Übersicht in der Merkliste | Test `v460` |
| 168 | live 4.61 | ⭐ **Wortwahl:** „An neue Staffel erinnern“ statt „melden“ (klang nach Verstoß melden) | Test `staffeln` |
| 229 | nur notiert, **nicht ohne Zustimmung des Besitzers beginnen**, keine Priorität | ✂️ **`index.html` zum Bauen in Dateien aufteilen (nur Schritt 1, irgendwann):** Der Quelltext wird an den Abschnittsgrenzen in etwa 10 bis 15 Dateien geschnitten, ohne ein Zeichen zu ändern. Ein Skript legt sie vor Tests und Veröffentlichung in derselben Reihenfolge wieder zu einer `index.html` zusammen. Beweis beim ersten Mal: `cmp` mit der alten Datei muss identisch sein. App, Beta, Archiv und Adresse bleiben gleich. Nutzen fast nur in Nachtläufen (mehrere bauen gleichzeitig), kostet eher mehr Tokens. Umschreiben der Teile (Schritt 2) will er nicht | |
| 228 | live 4.73 | 🧵 **Entdeckungspfad: Merkmale öffnen wie alle anderen (Idee des Besitzers):** Lange drücken, nochmal antippen und der Knopf unten sollen auch bei den lila Kacheln zum Ziel führen. Bisher geht das nur bei Personen (`pathOpen`, `door.pid`). Ziele: 🎥/🎼 Person → Personen-Fenster (prüfen, ob es bei allen Fächern geht); Merkmal (Blutig, Entführung, Psychothriller) → Merkmal-Suche mit genau diesem Merkmal; 🏢 Studio → Studio-Seite; 📚 Reihe → Ausgangstitel im Titel-Fenster, zur Reihe gescrollt und aufgeklappt (bei Büchern Reiter Inhalt). 🎲 Zufall bleibt. Zurück muss wieder im Pfad an derselben Stelle landen. Unten beschrifteter Knopf je Art, z. B. „🔎 Merkmal öffnen“. **Dazu aufgefallen:** Bei 13 Kacheln verdecken die Nachbarn die Namen (James McAvoy, Anya Taylor-Joy, Betty Buckley), oben ist aber viel Platz frei: Ring größer oder oval machen, Namen über die Bilder legen | |
| 227 | live 4.72 | 🌀 **App in der App (Idee des Besitzers):** Neues Programm für den Bildschirm am Schreibtisch, gezeichnete Pixel-Fassung ohne echte Daten und ohne Plakate: Mauszeiger klickt das App-Symbol an, Raster erscheint, Titel, Würfel, Trophäen, dann Raum. Darin steht wieder ein Monitor, der gerade die App öffnet. Dann einer von zwei Ausgängen: A) meistens Fehlermeldung „Zu viel Streamingfilter im Streamingfilter“, danach normal weiter. B) selten „Singularität entdeckt“: Wurmloch am Monitor, Dinge, Möbel und zuletzt der Begleiter wirbeln hinein, dann schwarz. Beim nächsten Betreten ist alles wie vorher. Leitplanken: reines Schauspiel, keine Daten ändern sich; Begleiter hat Spaß dabei („Huiii!“), nichts Trauriges; auf Schwarz ein leiser Hinweis und ein sichtbarer Weg hinaus; kein Blitzen, bei weniger Bewegung nur Ausblenden; nie zusammen mit der Störung aus 226; Wurmloch höchstens einmal am Tag von allein | |
| 226 | live 4.72 | ⌨ **Der Computer ist kaputt (Ereignis im Raum, Idee des Besitzers):** Beim Umschalten am Schreibtisch kommt irgendwann eine Störung (nicht beim ersten Besuch, etwa nach 8–12 Mal Antippen). Der Bildschirm zeigt einen Fehler, der Begleiter geht hin, sagt „Oh nein, der Computer ist kaputt!“, probiert es und gibt auf: „Ich habe keine Daumen. Da muss ein Mensch ran.“ Die Tastatur leuchtet und wackelt leicht, Antippen öffnet die Befehlszeile groß. **Der Fehler bleibt gespeichert, auch nach Verlassen und Neustart, bis er gelöst ist.** Level 1: etwa fünf Schritte mit `ls`, `cd`, `ls -a`, `cat` und einem Schluss-Befehl (z. B. versteckte Datei im Sofa finden). Befehle als Knöpfe, zwei bis vier zur Auswahl; falsche geben eine witzige Antwort und kosten nichts; zusätzlich ein Feld zum Selbsttippen, das aber nie von allein die Handy-Tastatur öffnet. Danach geht der Bildschirm wieder, Erfolg „Hackerman“ mit Fundstück. Leitplanken: betrifft nur diesen Bildschirm, blockiert sonst nichts; Begleiter gibt nach zwei Fehlversuchen einen Tipp; weniger Bewegung beachten; geht auch, wenn der Begleiter gerade woanders ist; reine Attrappe, führt nichts aus. Level 2 und 3 (andere Aufgabe, frühestens Wochen später, weniger Knöpfe) erst nach seinem Urteil | |
| 225 | erledigt | 🌙 **Beta-Lauf, Reihenfolge des Besitzers:** 221 Filmfäden abwechslungsreicher → 218 Würfel-Menü (nur Entwürfe) → 187 Abo-Tagebuch → 207 Schritte mit Filmwelten → 215/223 „Wann lief was wo?“ → 192 Bilder und Anleitungen (mittelwichtig) → 212 Zeitstrahl-Angaben (zuletzt). Danach die besten neuen Ideen, von einem Kritiker geprüft. Ende, wenn alles fertig ist, keine Mindestzeit | nur Beta |
| 224 | live 4.71 | ✱ **Zeitstrahl ▤ Reihen:** „Quelle: Wikidata“ steht nicht mehr unter jedem Werk, sondern einmal unten hinter einem Sternchen zum Aufklappen | `tests/v468.test.js` |
| 223 | live 4.73 | 📼 **„Bei Netflix seit 2022“ im Titel-Fenster:** nur klein und unscheinbar, für alle, die danach suchen. Keine wichtige Information, darf nicht auffallen | |
| 222 | live 4.71 | 🔔 **Staffel-Erinnerung von selbst anbieten:** soll eigentlich ab Werk an sein. Weil das Handy Mitteilungen erst erlauben muss, einmal ein kleiner Hinweis im passenden Moment (z. B. wenn man einer Serie folgt oder die erste Serie merkt): „An neue Staffeln erinnern, auch wenn die App zu ist?“ mit Ja (fragt dann die Handy-Erlaubnis) und Später. Höchstens zweimal zeigen | |
| 221 | live 4.73 | 🔀 **Filmfäden „Andere Leute“ abwechslungsreicher:** Bringt oft wieder Marvel, weil immer die Leute mit den meisten Treffpunkten gewinnen und nur ein bis drei getauscht werden. Nötig: nach ein, zwei Mal ganz andere Leute, höchstens zwei aus derselben Reihe, schon Gezeigtes merken. Dazu ein Knopf „Ganz neu“, der alles verwirft | Mit einer Liste voller Marvel-Titel prüfen |
| 220 | live 4.70 | 🍿 **Filmfäden: Kino als eigener Knopf** neben der Auswahl, von Anfang an an; Szenen-Strom zieht vorbei; App-Titel nicht markierbar. Muss in Video 3 zu sehen sein | `tests/v471.test.js` |
| 219 | live 4.69 | 🕰 **Zeitstrahl ohne Leere:** Lücken höchstens 168 px (Liste: eine Zeile), Jahrhunderte im Zeitraffer, 📳 Vibration je Zeitraum | `tests/v470.test.js` |
| 218 | live 4.73 | 🎲 **Würfel-Menü schöner:** ruhigere Farben passend zu den übrigen Menüs (nur die Farbsuche bleibt bunt), eigene gezeichnete Zeichen statt Handy-Emojis, rechts ein Mini-Bild der jeweiligen Funktion (Zeitstrahl mit Balken, Filmfäden mit bunten Fäden, Gefühls-Haufen mit kleinen Einmachgläsern, Titel-Alchemie mit Buch und Kolben, Kompass …). Unterzeilen bleiben | Ohne Scrollen auf einen Bildschirm |
| 217 | live 4.73 | 🎭 **Mehr Genre-Animationen** (bisher sechs Genres, Punkt 82) | |
| 216 | live 4.69 | ⚙ **Einstellungen aufgeräumt:** Beispielbilder in der Inhalts-Ampel, Verlauf der Abfragen bei TMDB und Rotten Tomatoes, Streaming Availability mit Namen, Experimente nach 👆 Bedienung → 🎲 Würfel-Menü, Websuche nach oben, Startbild Übersicht und „Aktuelle Saison“ als Standard, Zeiten der Saison hinter ⓘ, Kindermodus-Animationen zusammen oben, gelbes Feld „Zu den Titeln springen“ beim Runterziehen weg | `tests/v469.test.js` |
| 215 | live 4.73 | 📼 **Wann lief was wo?** Verlauf für gemerkte und angefangene Titel: seit wann und bis wann bei welchem Dienst, wie viele Tage, was nur kurz da war. In der Statistik, dazu eine Zeile im Titel-Fenster | „Seit“ steht in derselben Antwort wie das Ablaufdatum, keine Abfrage extra (`su_lz`, `lzMerk`). Nur mit Schlüssel für Ablaufdaten. Bei nur gesehenen Titeln keine Abfrage |
| 214 | live 4.68 | 🪢 **Filmfäden: Auge am Poster und Kino:** Auge links oben offen = gesehen, Antippen wechselt mit ↶. Titel-Auswahl „🍿 Kino“: was läuft oder bald kommt | `tests/fadenauge.test.js`, `tests/fadenbsp.test.js` |
| 213 | nach den drei Videos (191) | 💌 **Einladung für Beta-Tester:** kurzer Text zum Verschicken, welche Videos dazu, die ersten Schritte (Seite öffnen, ohne Schlüssel umschauen, eigener Schlüssel, installieren), wo die Anleitung ist, wie man Rückmeldung gibt. Vorher den Weg eines neuen Nutzers in leerem Browser prüfen: umschauen, einrichten, Feedback | Text im Chat, nichts Persönliches ins Repository |
| 212 | live 4.73 | 🕰 **Zeitstrahl-Angaben prüfen:** Stimmen die Zeiten bei den bekanntesten Titeln und bei denen, die gerade benutzt werden? Stichprobe gegen eine zweite belegte Quelle, Fehler in `tools/zeitstrahl.py` berichtigen. Hinweise aus dem Feedback dazunehmen | Kurzer Hinweis „Angaben ohne Gewähr“ kommt schon mit 4.68 |
| 211 | live 4.73 (264) | 🧵 **Filmfäden Staffel für Staffel:** bei sehr langen Serien (ab etwa 15 Staffeln, z. B. Doctor Who, Navy CIS) die Staffeln statt der Titel als Stationen, damit man sieht, wer wann dabei war und geht. Bei Trickserien über die Stimmen | Erst bauen, wenn er es sagt |
| 210 | live 4.66 | 🌴 **Pflanze wächst weiter, als Gag bis zum Urwald:** Der heutige größte Stand (50 Punkte) bleibt gut, danach fünf weitere Stufen mit immer größeren Abständen (festgelegt: 90, 150, 260, 460, 800; das Datum des Sehens ist egal, auch „früher gesehen“ zählt): größer als das Fenster → rankt am Regal hoch → über die Decke → Boden zugewachsen → Zimmer ist ein Urwald. Lange drücken auf die Pflanze: Stufe wählen (nur erreichte), „wächst normal weiter“ oder neu einpflanzen (`askDel`). Antippbares im Raum bleibt erreichbar | Bilder aller Stufen zeigen, Test |
| 209 | live 4.66 | 🔍 **Raum überall gleich scharf** (erstes echtes Feedback): Zimmer, Pflanze und Liege sind weicher als Regalfiguren und Begleiter. Aus dem vorhandenen 3D-Modell doppelt so groß neu berechnen, Größe der Dateien im Blick behalten. Quelltext des 3D-Modells mit ins Repo (`tools/raum3d/`) | Vergleich vorher/nachher vergrößert |
| 208 | live 4.65 | 👣 **Wie viele Schritte: Schalter „Gastauftritte mitzählen“**, Standard aus. Beispiel Grand Budapest Hotel ↔ Better Call Saul: direkt über Gabriel Rush (1 Folge), bisher nicht gefunden, weil nur die vorderen Rollen zählen. Die ganze Besetzung kommt schon mit derselben Abfrage. Weitere Kreise dürfen die Zahl der Abfragen nicht aufblähen. Bei Serien „in 1 Folge“ dazuschreiben, antippen zeigt welche | Test mit beiden Stellungen, Abfragen gezählt |
| 207 | live 4.73 | 🔗 **Wie viele Schritte:** auch Filmwelten/Universen verbinden, nicht nur Titel und Personen | kleine Zusatzwahl, Test |
| 206 | live 4.67 und 4.68 | ⏳ **Zeitstrahl ausbauen:** a) „+2 weitere“ weg, senkrecht immer alles zeigen. b) Spätere Jahrhunderte nicht zusammenkürzen, sondern grob je Jahrhundert, damit man ein Gefühl für die Länge bekommt. c) ⓘ: woher die Daten kommen und dass Fehler drin sein können (Wikidata, von Freiwilligen eingetragen). d) Suche nach einem Titel: Zeitstrahl fährt hin; bei langer Spanne vom Anfang bis zum Ende. e) Titel über mehrere Zeiten: farbige Linie rechts neben dem Namen wie bei den Filmfäden, als Wahl (Standard sauber wie jetzt), auch waagerecht. f) Extra-Ansicht: Filmreihen, Universen, Buchreihen als lange Balken vergleichen (Dune, Star Trek) | Bild vorher/nachher zeigen |
| 205 | live 4.66 | 🎡 **Filmabend-Rad mit dem Finger drehen**, nur mit Haken „selbst drehen“ und erst ab deutlichem Schwung, damit Runterscrollen nichts auslöst. Rad verschiebt sich nicht mehr seitlich | Test: Wischen, Scrollen |
| 204 | live 4.66 | 🌊 **Szenen-Strom, „Vorbeiziehen“:** Quelle wählen: nur Gemerkte, nur Gesehene; lange drücken auf Gemerkte wählt die Listen | Test |
| 203 | live 4.64 | ✂ **Text auf Knöpfen nicht markierbar** beim langen Drücken: zuerst Szenen-Strom, dann ganze App durchsehen. Wo langes Drücken eine Funktion hat, nie Markieren | Durchgang mit Liste |
| 202 | live 4.64 | 🧪 **Stöbern (experimentell):** „🛡 ohne Rote“ klarer benennen (Inhalts-Ampel), langes Drücken erklärt es, ebenso „kaum Stimmen“ | Test |
| 201 | live 4.67 | 🧭 **Stimmungs-Kompass schöner:** ruhiger und schlichter (weniger Bunt im Hintergrund, weniger Emojis), Bild springt beim Antippen nicht mehr hoch und runter, Titel erscheinen langsamer und sichtbar wellenartig | Bild A/B zeigen **Entscheidung: Fassung B „Kompassblatt“** (rund, mit Nadel), wird mit 4.67 eingebaut. |
| 200 | live 4.64 | 📷 **Fotoblende** nur noch beim Öffnen des großen Titelbilds von Film und Serie, nicht beim Schließen und nicht bei anderen Bildern | Test |
| 199 | live 4.64 | 🎲 **Zwischenbild weg:** Bei allem unter 🎲 (und den großen Knöpfen in der Statistik) nicht erst eine farbige Fläche mit dem Namen zeigen, sondern gleich das Fenster (Effekt „grow“) | Test |
| 198 | live 4.65, neutrale Bilder auf `dev` (Beta-Lauf 2, 26.12.2026) | 🖋 **Unsichtbare Handschrift:** Name wird erst geschrieben, wenn die Karte wirklich da ist (betrifft das erste Laden). Reiter „Buch“ heißt „Drehbuch“. Personen ohne Foto bekommen hier ein neutrales Bild, das zu keinem Genre gehört und immer gleich bleibt | Test, neue Bilder zeigen |
| 197 | live 4.66 | 🌌 **Titel-Universum:** Die Namen oben verschwinden, sobald man zoomt oder schiebt. Kein Flackern der Beschriftung bei Schwarzes Loch/Einstellungen. Gruppen heißen nach Filmreihe oder Universum statt nach einem Schauspieler | Test |
| 196 | live 4.64 | 🏷 **Kategorie-Leiste:** a) Beim Wechsel auf Rot schrumpft der Knopf nicht mehr auf einen Buchstaben. b) Gemerkter Filter ist ein normaler Knopf: grün → rot (alles darin ausschließen) → aus, ohne Rückgängig-Meldung mit Ablauf. c) Lange drücken auf gemerkten Filter öffnet Umbenennen/Löschen zuverlässig. d) Eigene Reihenfolge der Kategorien. e) Aktive nach links: zuerst frei gewählte, dann gemerkter Filter, rechts davon seine Kategorien. Grün → Rot → Aus bei Kategorien bleibt | Test je Punkt |
| 195 | live 4.65, offen: gemeinsamer Einstieg | 🧵 **Filmfäden:** abwechslungsreicher: höchstens zwei Leute aus derselben Filmreihe, „Andere Leute“ mischt neu, Personen selbst wählen. Filmfäden, „Wie viele Schritte“ und „Kennst du das?“ zusätzlich unter 🎲, eher weiter unten (Menü weiter ohne Scrollen), gemeinsamer Einstieg mit Universum und Personen-Netz | Test |
| 194 | live 4.64 | 🛋 **Raum: zeigen, was man antippen kann.** Beim ersten Besuch schimmern Fernseher/Bildschirme leicht, die Konsole wackelt ab und zu etwas mehr. Jedes Ding hört auf, sobald es 1 bis 2 Mal angetippt wurde; kein Erklärtext. Spaß dazu: Der Begleiter tippt ab und zu selbst gegen den Fernseher und schaltet um. Ruhig bei „weniger Bewegung“. **Der Schatten der großen Pflanze bei Licht bleibt absichtlich drin** (Wunsch des Besitzers: Vorgeschmack, dass sie wächst), nicht als Fehler beheben | neu: Hinweise da; nach Antippen dauerhaft weg |
| 193 | live 4.64 | 🎞 **Titel-Fenster, Rückmeldung aus der Beta:** a) „Ähnliche Titel“ beim zweiten Tippen wieder einklappen (gleiche Knöpfe ebenso prüfen). b) Am Ende des Fensters scrollt der Hintergrund weiter: unterbinden, in allen Fenstern. c) Vorlage/Buchreihe (Beispiel Ghost in the Shell, 1995) ans neue Aussehen anpassen. Reiter noch offen: Inhalt oder Reihe | a, b, c mit Test |
| 192 | live 4.73 | 🖼 **Bilder und Anleitungen auf das neue Aussehen bringen:** README (vor allem die beiden bewegten Bilder und die Statistik), interaktive Anleitung, ANLEITUNG.md, Video-Szenen. Erst wenn die Beta live ist | jedes Bild mit der Live-Version verglichen |
| 191 | als Nächstes nach 4.63 | 🎬 **Drei Vorstellungsvideos**, je unter etwa einer Minute, mit Titelbild und rotem Punkt bei jedem Tippen, als Geschichte, ruhig, ohne lange Pausen. **1. „Was schauen wir am Sonntag?“** Grand Budapest Hotel (Netflix, Prime, Disney+ eingestellt, Verfügbarkeit vorher prüfen): Kategorie → läuft bei mir → in Ruhe durch die vier Reiter → Sonntag im Kalender → Überleitung „Wie viele Schritte“ zu Better Call Saul: direkt über Gabriel Rush (Otto; in Better Call Saul 1 von 63 Folgen) → antippen, in welcher Folge. **2. „Wer steckt dahinter?“** Dune 3 → Entdeckungspfad über die Kamera (Greig Fraser, dann Linus Sandgren) → Buchreihe im Reiter Inhalt; dazu „Was hat den Film so besonders gemacht?“ mit Blade Runner: Inhalt → zwei Merkmale (z. B. Tech-Noir, Cyberpunk) → ähnliche Filme. **3. „Lohnt sich die Serie?“** Better Call Saul: Heatmap, Wer ist wann dabei, Universum; dann Silo: Apple TV als Studio angepinnt, 2 Staffeln gesehen, Staffel 4 ab 8.7.2027, „alles ruhig, noch 10 Folgen“, „Was bisher geschah“; dann Zeitstrahl langsam. **Filmfäden mit Marvel** (Wunsch, muss rein): Downey Jr., Evans, Hemsworth, Mackie, Rudd, Pascal, jeder erst mit eigenen Filmen, dann treffen sich alle sechs in „Avengers: Doomsday“ (1003596, im Kino seit 16.12.2026). **Echte Daten (Festlegung):** Titel, Bewertungen, Anbieter, Termine und Zahlen kommen live aus der App, nichts davon nachgestellt. Nur die Gesehen-Liste ist ein Beispiel. **Zeitpunkt (Festlegung):** nach 4.68 (Zeitstrahl perfekt, mit langen Balken). Er schaut dann einmal alles durch, danach die Videos. Neue Ideen bis dahin nur notieren, ihn daran erinnern. **Abspann** je Video in vier Feldern gleichzeitig, beschriftet: 1: Kindermodus (Animationsfilm ab 0/6, Aussehen wechselt, Altersgrenze in ⚙), Raum, Sammelkarten, Filmabend-Rad; 2: Einstellungen (Animationen mit Vorschau), „Mal Lost?“ mit ⓘ-Übersicht und Suche, weitere; 3: Titelalchemie, Sammelkarten, Kindermodus, Weltkarte; ganz am Ende Zahlen, die aufploppen (Entwicklungsstunden usw., nur echte). Keine Decks | Besitzer nimmt ab |
| 190 | live 4.63 | 🎬 **Leere Listen einheitlich:** überall kleines Bild, ein Satz, ein Knopf statt nur Text; der Kinosaal bleibt bei der Merkliste | alle leeren Ansichten angesehen, Test |
| 189 | live 4.63 | 🔧 **Fehlerrunde „Täglicher Nutzer“:** 16 Punkte (Tagebuch beim Kachelmenü, voller Speicher, Auswahl, Zurück-Taste, leere Filter …) | `tests/v463.test.js` |
| 188 | live | 📖 **README für neue Leute** mit kurzen bewegten Bildern aus der Beispiel-Welt | Besitzer sieht Plus/Minus vorher |
| 187 | live 4.73 | 📔 **Abo-Tagebuch:** Verlauf der eigenen Dienste (auch Probewochen und Channels) mit Zeitraum, „Hat es sich gelohnt?“, Notiz und Titeln, die in der Zeit dort geschaut wurden | Eintrag entsteht beim Entfernen eines Dienstes oder von Hand, in der Sicherung |
| 186 | in Arbeit | 🏁 **Abo-Endspurt:** Enddatum eintragen, zeigt gemerkte Titel, die es nur dort gibt, mit Stunden; Countdown im Kalender | Test |
| 185 | live 4.63 | 🔗 **Verbinden:** ähnliche Bereiche zusammenführen oder zu etwas Neuem verbinden, auch neue Darstellungen | Konzept geprüft, bestes kleines Stück in der Beta |
| 184 | live 4.63 | 🕹 **Spielkonsole im Raum:** kleine Spiele (Schlange, Blöcke, Minen, Raumschiff, Drei gewinnt) in einem Fenster | mindestens zwei Spiele, Test |
| 183 | live 4.63 | 🏆 **Erfolge mit Stufen:** dasselbe Fundstück wächst und glänzt mit jeder Stufe, statt vieler Einzelner | Stufe sichtbar, alte Erfolge bleiben |
| 182 | live 4.63 | 🐾 **Begleiter und Raum:** bessere Bewegung, Umdrehen, Tagesrhythmus, eigener Charakter, kleine Würfel-Katze, Raum ausbaubar | Bilder, Test, alles abschaltbar |
| 181 | live 4.63 | 🎁 **Eigene Decks als Datei weitergeben** (baut auf 112 auf): Datei mit frei gewähltem Namen, beim Einlesen „Deck von …“ | Hin und zurück im Test, eigene Karten unberührt |
| 180 | später | ☀ **Helles Design** als Wahl in ⚙ → 🎨 Aussehen, Standard bleibt **dunkel**. Ganz hinten anstellen. Entwurf liegt vor (warmes Creme); Universum, Pfad, Szenen-Strom und Raum bleiben dunkel. Vor dem Einbau Lesbarkeits-Durchgang nach den Web-Regeln (WCAG AA: Text mindestens 4,5:1, große Schrift und Bedienelemente 3:1): graue Texte kräftiger, Knöpfe und Bereiche klar abgegrenzt | jede Ansicht hell angesehen, Kontrast gemessen, nichts unlesbar |
| 179 | live 4.63 | 🧹 **Titel-Fenster aufräumen:** gewählt ist Fassung B mit vier Reitern | Bilder liegen vor |
| 178 | erledigt (26.12.2026) | 🔋 **Akku:** messen, was die App im Ruhezustand rechnet und ob im Hintergrund etwas weiterläuft | Gemessen: Startseite, Merkliste, Statistik und Titel-Fenster rechnen im Ruhezustand fast nichts (6 bis 13 ms je Sekunde), nach dem Schließen läuft nichts weiter. Sammelkarten halbiert (420 → 224), Universum 217 → 12, Nebelkarte 250 → 146. Raum, Nebelkarte und leeres Kino bewegen sich mit Absicht, solange sie offen sind |
| 177 | live 4.62 | 🎨 **Aussehen aufgeteilt:** Farbe & App-Symbol, Animationen, Startbild & Saison, Kindermodus, Personen ohne Foto, Sammelkarten | Test `v462` |
| 176 | live 4.62 | ✕ **Listen-Suche:** ✕ statt 🔧, mehrere Titel auswählen über langes Drücken | Test `v462`, `v454b` |
| 175 | live 4.62 | 👋 **Fragen:** neuer Schritt „Emojis oder Wörter?“, jede Antwort wirkt, Übersicht und ↶ am Ende | Test `v462`, `einrichtung` |
| 174 | live 4.62 | 🔎 **Design-Prüfung, Fehler und Kleinigkeiten:** leerer Kasten, helle Zahlenfelder, Sterne-Meldung, Einzahl, kürzere Statuszeile, gleiche Namen | Test `v462` |
| 173 | live 4.61 | 🪐 **Serien-Galaxie nie mehr leer:** passt der Merkliste-Filter auf keine angefangene Serie, alle zeigen; Ladezähler, Meldung bei Ladefehler | Test `v461` |
| 172 | live 4.61 | 📌 **Angepinnte Studios** als Schild mit rotem Pin unter dem Poster, abschaltbar | Test `v461` |
| 171 | live 4.61 | 🐶 **Does the Dog Die:** Link öffnet den Titel direkt (Wikidata P13888), sonst Websuche nur auf der Seite | die alte Suchadresse landet auf der Startseite |
| 170 | live 4.61 | 🖋 **Unsichtbare Handschrift auch unter 🎲**, bleibt in der Statistik | Test `v461` |
| 169 | live 4.61 | 🌍 **Filmwelt schöner:** Länder als Knöpfe, Land antippen zeigt Poster statt Textmeldung | Test `v461` |
| 167 | live 4.61 | 🐸 **Frosch** springt langsamer und landet auf den Folgen | misst laufend neu, Test `lauf18` |

## Für 4.77 (Auswahl des Besitzers vom 27.12.2026, ab Montag bauen)
- **Freigegeben:** P1 bis P7, P8, P9, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P21, P23, P24 (Sterne schon erledigt, nur noch die Meldung), P25 bis P29, P33 bis P36.
- **P31 Emojis in Knöpfen:** gebaut (28.12.2026): „Angefangen“, „Geschautes zeigen“, „In Handy-Kalender“. Optimierer 🧮 und Spiele 🎮 behalten ihr Emoji.
- **P32 Personen-Fenster:** gebaut (28.12.2026), Kacheln aus Entwurf A mit der Filterzeile aus Entwurf B.
- **P38 Vibration, alle Muster wie ein Tick:** erledigt (28.12.2026). Bei „kräftig“ sind die Muster am Handy deutlich zu unterscheiden, die Muster bleiben unverändert. Antippen zum Fühlen bleibt auch live. Die Motor-Probe ist wieder entfernt.
- **P37 Mathebuch im Raum (freigegeben am 28.12.2026, als Nächstes nach 4.77, in drei Schritten bauen und nach jedem Schritt zeigen):**
  - **Idee des Besitzers:** ein Mathebuch (kein ganzer Mathebereich) im Raum. Es zeigt schön dargestellte Formeln, man tippt eine an, sieht das Bild und verändert es unten mit etwa zwei Reglern. Es geht ums Staunen, nicht ums Lernen. Bei manchen ein Endlos-Zoom aus der eingestellten oder einer Standard-Ansicht, für eine gewisse Zeit.
  - **Favoriten, in dieser Reihenfolge:** Mandelbrot (absoluter Favorit), Multiplikationskreise, Newton, Julia, Fibonacci-Spirale und Goldener Winkel, Penrose, Spirographen, Lissajous, Sierpinski. Weitere Möglichkeiten: Koch-Schneeflocke, Drachenkurve, Voronoi, Bifurkation, Burning Ship.
  - **Schritt 1 (gebaut am 28.12.2026, in der Beta):** Buch im Raum, Fenster mit Auswahl, zwei bis drei Regler, Farbpaletten. Multiplikationskreise, Spirograph, Goldener Winkel (Canvas 2D).
  - **Schritt 2 (gebaut am 28.12.2026, live in 4.78):** Mandelbrot und Julia mit Reglern (WebGL, Ersatzweg ohne WebGL).
  - **Seine Rückmeldung zu Schritt 1 (28.12.2026, gebaut):** Vibration abschaltbar, Tempo in drei Stufen, − und + beim Halten, besondere Muster durchschalten, Erklärung zur Formel und zu den Mustern.
  - **Schritt 3 (gebaut am 28.12.2026, live in 4.78):** Endlos-Zoom als Schleife: auf eine kleine Mandelbrot-Kopie zufahren und dort unauffällig wieder von vorn beginnen. Die Rechnung aus Schritt 2 reicht bis 10¹²-fach, der Weg nach innen kann also lang sein.
  - **Hinweise beim Öffnen (sein Wunsch vom 28.12.2026, gebaut):** Zoomen mit zwei Fingern wird vorgemacht, dazu „Antippen: Bild ganz groß“. Ein eigener Vollbild-Knopf mit Drehen ist nicht nötig, das Antippen genügt ihm.
  - **Technik:** alles berechnet, keine Bilddateien, keine Bibliothek. Eigene Datei, die erst beim Öffnen lädt (auch offline und in der Beta bedenken), Ziel 20 bis 40 KB. Berechnung, Darstellung und Farben trennen.
  - **Akku:** in Bewegung gröber rechnen, im Stillstand scharf, Zoom nach etwa einer Minute anhalten, bei verdecktem Fenster steht alles still, „Bewegung reduzieren“ beachten.
- **P30 Serien-Genres:** „Action & Adventure“ bleibt englisch. Nicht bauen.
- **P20, P22:** nicht gewählt. Zu P22 seine Idee: ein eigener Bereich „Angefangene“ bei Gesehen.
- **344 Vibration je Bedeutung abschalten:** direkt dort, wo man die Muster ausprobiert. Seine drei Stufen findet er gut.
- **347 Entwicklung in ein privates Repository (ab Montag, zuerst):** Privat: `dev`, Backlog, Entscheidungen, Fragen, Tests, Werkzeuge. Öffentlich: nur fertige App, Beta und Anleitung (GitHub Pages braucht kostenlos ein öffentliches Repository). Schritte: 1. private Kopie mit ganzer Geschichte (legt der Besitzer an, github.com/new/import), 2. Zugriff der Cloud-Umgebung prüfen, 3. `publish_beta.sh` und Release-Schritte umstellen und testen, 4. Interna aus dem öffentlichen `main` und `dev` nehmen, 5. fragen, ob auch die alte Geschichte bereinigt werden soll. Vor jedem Löschen nachfragen. **Dazu:** `entwuerfe/` gehört ebenfalls nur ins private Repository. Die private Wortliste erst dort als GitHub-Secret `PRIVATE_TERMS` hinterlegen (trägt der Besitzer ein), falls die Prüfung auch auf GitHub laufen soll.
- **348 Reihenfolge beim Einrichten widerspricht sich:** Überall gleich: 1. als App installieren, 2. App vom Startbildschirm öffnen, 3. Schlüssel eintragen, 4. Dienste anhaken. Grund: Auf dem iPhone hat die installierte App einen eigenen Speicher, ein vorher im Browser eingetragener Schlüssel fehlt dort. **Erledigt am 27.12.2026:** `anleitung.html`, `ANLEITUNG.md`. **Offen:** Begrüßung und Schlüssel-Fenster in `index.html` (Hinweis „Letzter Schritt: als App installieren“) und Einladungstext (213). App-Symbol-Wahl vor dem Installieren mitbedenken. Android nicht nur für Chrome beschreiben, auch Brave.
- **345 Fehler: FSK wirkt nicht bei „Nur gesehene“** (von ihm gefunden, 27.12.2026). Der lokale Filter prüft FSK nicht (`numOk`), auch in der Suche nachsehen. „≥ 18“ ohne „Nur gesehene“ geht (bei TMDB nachgeprüft: From = 18, Lost = 18 und 16).
- **353 Fehler: Schriftzug in fremder Sprache** (Fund bei „True Beauty“, tv:112888: zeigt „Belleza Verdadera“). Ursache: Bei TMDB ist ein spanischer Schriftzug als deutsch eingetragen (`/47LjDKnraqNiOOqYRYaqOH8Rn0Y.png`), `logoWahl` nimmt immer zuerst „de“. Lösung: 1. Ist der deutsche Titel gleich dem englischen, den besser bewerteten aus „de“ und „en“ nehmen (hier der englische mit Stimme), 2. weder „de“ noch „en“ vorhanden: normale Schrift statt eines anderssprachigen Schriftzugs, auch ohne Sprachangabe nur bei gleichem Titel prüfen, 3. kleine Sperrliste für bekannte falsche Bilder, 4. langes Drücken auf den Schriftzug: „Falscher Schriftzug, normale Schrift nehmen“, wird je Titel gemerkt. Gilt auch für Kartenpackungen (zweite Auswahl in `index.html`, Suche nach `iso_639_1 === "de"`).
- **355 Schriftzug selbst aussuchen:** Schalter unter ⚙ bei den Entwicklerfunktionen, Standard aus. Ist er an, zeigt das Titel-Fenster am Schriftzug einen Knopf: alle Schriftzüge des Titels von TMDB als Auswahl (Sprache dabei, deutsche und englische zuerst, dazu „normale Schrift“), Vorschau, dann mit „Übernehmen“ je Titel speichern. Bedienung wie die Bildauswahl bei den Sammelkarten (`cardImgOn`). Eigener Speicher in `BACKUP_KEYS`, „Zurück auf automatisch“ anbieten. Dunkle Schriftzüge auf dunklem Grund lesbar machen. Die Wahl gilt auch für Kartenpackungen. Ersetzt Punkt 4 von 353 nicht, das lange Drücken geht auch ohne Schalter. Testfall: True Beauty hat gelb, weiß, schwarz und rosa.
- **356 „Was passiert in den Folgen?“ auch für nicht angefangene Serien:** „Was bisher geschah“ gibt es nur bei angefangenen Serien mit offener nächster Folge (`bisSeen`). Zusätzlich ein eigener Punkt im Serien-Fenster: Folgenführer mit allen Staffeln und Folgen (Bild, Kurzbeschreibung, Bewertung), daneben in Rot „Spoilergefahr“. Beim Öffnen zählt das als Zustimmung, danach nicht bei jeder Folge nachfragen. Dieselbe Ansicht ist das Ziel aus Kurve und Heatmap (354): zusammen bauen.
- **README-Bild `filtern.webp`** zeigt noch den alten Knopf „🌐 Alle“ statt des Schalters (seit 4.78). Mit `tools/readme.js` beim nächsten Mal erneuern.
- **Stand Kartenbilder (326/357), 28.12.2026:** Der Besitzer erzeugt sie selbst, Claude schreibt Szene und Text. Grundstil `@softfable`, immer 2:3, je Stil ein neuer Gemini-Chat mit dem ursprünglichen Hai-Bild. Fertig: Ausguck, Steuerrad. Texte geliefert: Hängematte, Schiffskino, Popcorn-Kanone, Schatztruhe, Seekarte, Sturm, Schatzinsel, Unterwasser. Bilder erst nach Rücksprache einbauen, nicht ins öffentliche Repository.
- **P40 Raum nach rechts erweitern (Idee des Besitzers, 29.12.2026, Ideenfindung):** Vorschläge: Dachterrasse mit Freiluftkino (Empfehlung), Atelier mit eigenen Bildern an der Wand, Kino-Foyer mit Popcornmaschine. Er erzeugt Entwürfe mit einem Bildgenerator, danach je neuem Möbel ein Blatt mit fünf Ansichten (vorn, Seite, hinten, oben, schräg). Daraus baut Claude die Möbel in `tools/raum3d`. Für das bestehende Zimmer sind keine Blätter nötig, das Modell gibt es schon. Drei Entwürfe und zwölf Blätter liegen vor (29.12.2026, nur im Chat, nicht im Repository). Terrasse: Liegestuhl, Teleskop (Beine goldgelb), Projektor, Leinwand. Foyer: Popcornmaschine, Kinositz. Atelier: Tisch, Hocker, Regal, Hängepflanze, rundes Fenster, Malsachen. Bilderrahmen passend zu den gemalten Bildern selbst bauen. **Reihenfolge entschieden: Atelier, dann Dachterrasse, später Foyer.** Atelier live (4.82, `tests/v482at.test.js`). Dachterrasse live (4.82, `tests/v482te.test.js`). Offen: Foyer (Leuchttafel „heute im Kino“, Vorhang zum Kinosaal der Merkliste). Getränke ohne markenähnliche Etiketten nachbauen.
- **P41 Farbtropfen** (Idee des Besitzers, 30.12.2026): **live (4.83).** Test `v483ft`. Hocker oder Farbdosen im Atelier holen den Tropfen, Fach „Gesammelt“ in der Malecke mit Herkunft (ausdrücklich gewünscht). Grenze: Der Browser gibt keine Bildpunkte vom Bildschirm her, die Stelle wird nachgemalt. Schräg Gezeichnetes (Fernseherbild im Raum), Videos und Schrift können abweichen. Farbfeld statt der drei Mischregler: gebaut. Auf dem Handy waren Bilder zuerst immer schwarz (Leseerlaubnis fehlt im Zwischenspeicher), behoben und im Test nachgestellt.
- **P42 Radio** (Idee des Besitzers, 30.12.2026): **live (4.83).** Test `v483rd`, Quelle claude-resets.com. Von Haus aus aus, nur per Inventar (so entschieden). **Sammler gebaut:** GitHub-Aktion `radio.yml`, täglich 4:23 Uhr UTC, schreibt `radio.json` auf den Branch `radio-daten` (immer nur ein Commit, main bleibt unberührt). Feeds: claude.com/changelog, OpenAI-Versionshinweise (nur ChatGPT), blog.google (Gemini), mistral.ai. Neuigkeiten lassen die Senderskala nicht leuchten, sonst wäre sie immer an. Preisaktionen für Abos führt keine der Quellen.
- **P43 Flackern beim Drehen der Räume** (gemeldet 30.12.2026, nicht dringend, **offen**): Am Android-Handy flackert es kurz auf dem Rückweg von rechts (Atelier oder Dachterrasse → Zimmer), aus der Leseecke nicht. Am Rechner nicht nachstellbar. **Schon versucht, hat nicht geholfen:** (1) Ziel vorher zeichnen lassen (`rmWarm`: `will-change`, Durchsichtigkeit .99/.01), (2) fester Drehpunkt (`rmDreh`). Danach laut Besitzer eher etwas mehr, auch die gemalten Bilder im Atelier flackern. **Nächste Ideen:** `rmWarm` probeweise ganz weglassen; während der Drehung nur ein flaches Standbild je Raum drehen statt hunderter Ebenen; `mix-blend-mode` der Bilder und laufende Bewegungen im Zimmer solange anhalten; Bildschirmaufnahme erbitten oder am Handy über die Fernprüfung von Chrome nachsehen. Seine Vermutung: etwas lädt nach.
- **P44 Wandkalender mit Countdowns** (Wunsch vom 31.12.2026, **live in 4.84**, Test `v484wk`): Gegenstand im Zimmer im Stil der 50 eigenen Kawaii-Symbole (dürfen ins Repository). Zeigt die Tage bis zum nächsten Termin, antippen öffnet bunte Karten. Dabei: Titel, Datum, Symbol, Farbe, Hochzählen, jährliche Wiederholung, Vorlagen, Kinostarts und Staffeln aus der Merkliste übernehmen. Weg: Tags, Symbol-Pakete, Hochladen, App-Export, eigene Einstellungen. Neu schreiben, eigene Datei, erst beim Öffnen laden. Monate nach Kalender rechnen, nicht mit 30 Tagen.
- **P45 Konzentrations-Timer** (Wunsch vom 31.12.2026, **live in 4.84**, Test `v484tm`): Kreis zum Aufziehen, ruhige Ansicht nur mit Kreis (Standard, ohne Ziffern), Ziffern und Zahlenkranz zuschaltbar. Über 60 Minuten weiterdrehen, die zweite Runde liegt dunkler darüber. Pomodoro mit einstellbarer Lern- und Pausenzeit. Am Ende Ton oder nur Vibration. Vorschlag: Wecker auf dem Tisch der Leseecke. Bildschirm anlassen, Laufzeit übersteht Neuladen. Grenze: Bei ausgeschaltetem Bildschirm ist der Alarm in einer Web-App nicht verlässlich.
- **P46 Test `v443` „etwas fliegt vorbei“ ist wackelig** (31.12.2026): in etwa jedem zweiten Lauf rot, auch an v4.83, auch mit 15 Sekunden Wartezeit. Also klären, ob beim Antippen des Himmels manchmal wirklich nichts fliegt.
- **P47 Social Media bei Personen fehlt oft** (31.12.2026, **live in 4.85**): TMDB hat bei manchen keine Profile. Dann kommen sie aus Wikidata. Test `v451`.
- **P48 Uhrzeit beim Countdown** (Wunsch vom 31.12.2026, **live in 4.85**): freiwilliges Feld. Unter 24 Stunden zählt die Karte Stunden und Minuten. Vorlage Neujahr 0 Uhr. Dazu **Hochzählen sichtbar**: eigener Knopf „+ Count-up“, Umschalter in der Eingabe (vorher nur ein Hinweissatz, nicht gefunden). Test `v484wk`.
- **P49 Deine Zeit** (Wunsch vom 31.12.2026, **live in 4.85**, Test `v485zv`; gewählt: Balken plus Uhr für den Tag, 5 Std., eine einzelne Staffel an einem Tag zählt): Statistik mit Tag, Woche, 30 Tage, zwischen Wochen wischen. **Feste Höhe** (5 oder 8 Std.), nie am größten Wert ausgerichtet, sonst sehen 2 und 16 Stunden gleich aus. Was darüber liegt, bricht spaßeshalber wie ein Anzeigefehler in die Fläche darüber aus. Freiwilliger eigener Rahmen als Linie, für Leute, die weniger schauen wollen, ohne Vorwurf. **Dabei beheben:** Ganze Staffeln oder Serien auf einmal abgehakt landen alle auf einem Tag (`epAdd`/`logDiary`), „Letzte 30 Tage“ zeigt dadurch unmögliche Stunden. Solche Stöße erkennen und als nachgetragen nicht mitzählen.
- **357 Bilder mit einem Bildgenerator (Idee, erst ausprobieren):** Der Besitzer erzeugt Bilder von Hand, Claude liefert Vorlage und Text und bereitet das Ergebnis auf (freistellen, verkleinern, einbauen, bewegen). Bester erster Einsatz: Motive für die Maskottchen-Karten (326). Danach Raum im Skizzen-Stil als zusätzliche Auswahl. Regeln: **keine TMDB-Bilder oder Plakate hineingeben** (TMDB-Bedingung), keine echten Personen, keine Marken, Schrift immer in der App setzen statt im Bild, Metadaten entfernen. Nicht für Bedienoberflächen, dort entstehen falsche Texte und Zahlen. **Stand 27.12.2026:** Erste Lieferung (21 Bilder, ZIP beim Besitzer) geprüft. Brauchbar: 8 Begleiter-Karten (832 × 1248; Waschbär und Drache: Papierrand abschneiden, Axolotl: kleine Flagge am Ärmel übermalen), 5 Bögen mit je 9 Dingen (Magenta sauber entfernt, Probe gelungen; Blätter für Abenteuer, Gegenstände für Grusel, Science-Fiction, Fantasy). Raumbilder unbrauchbar: aus einem App-Bildschirmfoto entstanden, Knopf und Begleiter mit im Bild. Einbau erst nach seiner Auswahl. **Stile (Auswahl des Besitzers, 27.12.2026):** mag Street Style, Optische Welle, Systematisches Raster, Farbfeld, Holzschnitt, Botanische Skulptur, Sanfte Fabel, Mid-Century. Nicht: Punk-Comic, Aura. Art déco noch offen. Vorschlag: gezeichneter Aquarellstil bleibt Grundstil (Sanfte Fabel sieht fast gleich aus), dazu je Begleiter eine seltene Sonderkarte im eigenen Stil: Hai Holzschnitt, Axolotl Mid-Century, Waschbär Street Style, Drache Botanische Skulptur, Filmklappe Optische Welle, Projektor Raster, Wolf Farbfeld, Katze Art déco. **Zuerst eine Hai-Piraten-Reihe:** Grundstil @softfable festgelegt, Hai im Ausguck mit Fernrohr gefällt ihm. Weitere Szenen: Schatztruhe, Seekarte, Hängematte, Kanone mit Popcorn, Sturm, Schatzinsel, Unterwasser-Wrack, Schiffskino. Alles in 2:3. **Monstera (27.12.2026):** sechs Wuchsstufen gezeichnet auf Magenta, dazu Fassungen in Holzschnitt, Art déco, Punk-Comic, Mid-Century, Sanfte Fabel (Bilder beim Besitzer). Bei Stufe 5 und 6 ist das Blatt rechts unten verformt, Fehler aus der Vorlage, vor dem Einbau ausbessern. Blätterbogen 2 enthält fast nur Monstera, Farn/Palme/Banane aus Bogen 1 nehmen. Weitere Idee: Blaupausen-Fassung einer Karte als sehr seltene Variante, Beschriftung dann selbst setzen. **Sofa-Hai:** Heute aus wenigen einfachen Körpern (`tools/raum3d/raum.js`, `akt = "hai"`). **Vorlage ist da und ausgemessen: `tools/raum3d/hai-masse.json`** (bereit). Neues Modell aus einer glatten Hülle statt einzelner Kugeln, mit Kiemen, Maul, Zähnen und Naht. Keine Marke und kein Produktname in App, Dateien oder Texten.
- **354 Folgen-Kurve und Heatmap: Folge öffnen.** Tipp auf einen Punkt zeigt unten die Folge, die Zeile wird zum Knopf: „Was passiert?“ mit Kurzbeschreibung und Bild der Folge, Sprung zur Folge in der Staffel. Gilt für **alle** Folgen, nicht nur die beste (ausdrücklicher Wunsch); „Beste Folge“ oben ist nur eine Abkürzung dazu. Bei noch nicht gesehenen Folgen die Beschreibung erst nach einem Tipp zeigen (Spoiler). Fehlt sie auf Deutsch, die englische mit Hinweis nehmen, sonst sagen, dass es keine gibt.
- **352 „Kennst du aus“ auf der Kartenrückseite antippbar:** Jeder Film und jede Serie dort öffnet direkt das Titel-Fenster (`cardKnownList`), so wie es bei „Bekannt für“ schon geht (`data-ck`). Bei zusammengefassten Filmreihen erst die Teile zeigen. Zusammen mit 346 bauen.
- **351 Sterne im Menü beim langen Drücken:** Titel lange drücken → direkt Sterne vergeben, wie bei der Mehrfachauswahl. In beiden Menüs (`tileMenu`, `tileMenuAny`), Sterne als leere ☆, bis man wählt. Geht auch bei noch nicht gesehenen Titeln so wie in der Mehrfachauswahl.
- **349 Packungen überspringen:** „Alle überspringen“ und „Rest überspringen“ leeren sofort und ohne Rückfrage alle wartenden Packungen (`a === "skip"`, `packQ = []`, auch Maskottchen-Packungen). Die Karten sind trotzdem in der Sammlung, nur das Aufreißen ist weg. Neuer Wortlaut, z. B. „Alle auf einmal öffnen“, davor eine Rückfrage mit Erklärung: wie viele Packungen, Karten liegen danach in der Sammlung, Aufreißen lässt sich nicht nachholen. Dazu deutlich „Später weitermachen“: Fenster zu, Packungen bleiben.
- **350 Seltenheit einer Karte bleibt, wie sie bekommen wurde** (Wunsch vom 27.12.2026): Bisher rechnet `cardList` Bronze, Silber, Gold und Holo jedes Mal neu, deshalb werden alte Karten nachträglich besser. Künftig Stufe und Holo beim Bekommen je Karte speichern (Sicherung: `BACKUP_KEYS`) und nicht mehr ändern. Der aktuelle Rang bei der Person steht nur noch an der Gruppe. **Holo nur mit Glück** (entschieden 27.12.2026): Titel komplett, eine der zwei Hauptrollen, mindestens Silber, dann etwa jede dritte; einmal auslosen und speichern. Meldung und Packung „✨ Holo“ für alte Karten entfallen damit. Selbst erzeugte Karten bleiben unberührt. **Kein Hoch- oder Zurückstufen von Hand** (entschieden 27.12.2026). Vorhandene Karten: **„Sammlung neu aufreißen“** (entschieden 27.12.2026, statt Einfrieren): normale Karten weg und als Packungen neu, Stufe nach der neuen Regel. Selbst erzeugte Karten, Maskottchen-Karten und Decks bleiben. Reihenfolge nach Gesehen-Datum (`seenAt`), bei gleichem Datum Zufall, einmal festlegen und speichern. Gesehenes, Sterne und Listen nicht anfassen, vorher Warnhinweis. Kein Zwang: mit „Alle auf einmal öffnen“ (349) sind alle Karten sofort da. Achtung: `packQ` fasst nur 200 Karten, dafür erweitern. „Karten neu einlesen“ (`#cardReset`) darf gespeicherte Stufen nicht löschen. Erst in der Beta zeigen: Zahl der Holos vorher und nachher. Betroffen: Erfolge, Sortierung, Statistik, Tests, `ANLEITUNG.md`.
- **346 Kartenrückseite, „Rollen-Karten“:** Knopf „mehr“ neben „1 von 8 gesammelt“, klappt die fehlenden Karten auf: Rolle und Titel, ein Tipp öffnet den Titel (merken, wo läuft es). Der Name der Person steht schon oben. Daten sind da (`cardMissing`).
- **Personen-Reiter:** Mehrere Personen auswählen geht nicht. Fragen, ob er das möchte (z. B. mehreren folgen).

### Plan Beta-Lauf 6 (Nacht auf den 28.12.2026, freigegeben, nur Beta; 1 bis 5 sind Pflicht)
**Stand 28.12. abends: 4.78 ist live (Mathebuch Schritt 1 bis 3, P29). Davor live in 4.77: 1 bis 5 gebaut. Von 6 gebaut: 348, P9, P10, P12, P14, P15, P18, P19, P21, P33 bis P35. P29 live in 4.78. Auch 7 ist fertig und seit 4.77 live: P31, P32, neuer Sofa-Hai.**

1. **Sammelkarten:** 350, 349, 352 mit 346.
2. **Folgen und Schriftzüge:** 354 mit 356, 353, 355.
3. **Fehler:** 345, P1 bis P7, P11, P13, P16, P17, P23 bis P28, P36.
4. **Sterne beim langen Drücken:** 351 mit P8.
5. **Vibration je Bedeutung abschalten:** 344.
6. **Danach, wenn Volumen bleibt:** 348 (Rest), P9, P10, P12, P14, P15, P18, P19, P21, P29, P33 bis P35.
7. **Erledigt, live in 4.77:** P31, P32, neuer Sofa-Hai.

### In 4.79 (29.12.2026)
- 🔔 löschen, 🔍 Suche leer, 📱 Tastatur, 🃏 Rückseite (am Gerät bestätigen lassen), 🏙 Plakat, 🌍 woanders, 🧭 Kompass mit Führung B, Startmenü, Stufe „Beschriftet“, Sprechblasen, Wisch-Hinweise, Wegweiser, Land oben im Filter, Reiter verschieben.

### In 4.80 (29.12.2026)
1. Anleitungen zum Üben: Kategorien grün/rot/aus, Gesehen, Folgen abhaken, Land. Danach stehen Übungstitel und eigene Filter wieder wie vorher.
2. Neue Anleitungen „Zurück und Dein Weg“ und „Nutzerlisten finden“.
3. Wege zu Bereichen im Würfel ohne Umweg über Merkliste oder Gesehen.
4. „Personen finden“ hing, wenn zuletzt Erfolge oder Karten offen waren.
5. Würfel-Anleitung: drei Schritte, jeder Kasten ganz im Rahmen. Durchscheinende Linie im Menü weg.
6. Filter: ✕ an Land, Jahr, Laufzeit, „Alle Filter zurücksetzen 🗑“ (mit ↶).
7. Merkliste: Kalender gleich nach „Alle“, „Nutzerlisten“ immer da, leer mit „Zeig mir, wo“.
8. Sichern & Laden in drei Teilen, Warnung am Schlüssel, Erinnerung auch dort, Anleitung mit echtem Sichern.
9. Schlüssel holen: großer Knopf „Zeig mir jeden Schritt“ direkt sichtbar, führt nur zu den drei Schlüssel-Schritten. Formular von TMDB nachgezeichnet, Texte zum Kopieren, dasselbe klein in der App.
10. Installierte App: TMDB-Links werden kopiert, statt sich über die App zu legen, mit Weg in den Browser. Formularwerte: `http://localhost`, kurzer deutscher Zweck.
11. Kompass bleibt nach allen Anleitungen da, nur ruhig. Neue Anleitungen lassen ihn wieder leuchten und tragen „neu“. Beim Antippen dreht sich die Nadel.
12. „Anleitung zum Mitmachen“ aus ⓘ liegt jetzt im Kompass unter „Was hast du vor?“ und führt danach zurück.
13. ⓘ: Versionsnummer bei „Was ist neu“ in Akzentfarbe.
14. „Kompass ausblenden“ aus dem Kompass entfernt, geht nur noch in ⚙ → 👆 Bedienung.

### Plan Beta-Lauf 7 (Nacht auf den 02.01.2027, freigegeben, nur Beta)
1. **Geräte-Prüfung** samt iPhone-Größen (Liste unten).
2. **Tempo mit vielen Titeln** (127): messen, nur das Langsamste ändern. Vier Änderungen gebaut. Offen: Statistik rechnet bei 2000 Titeln 0,9 s am Stück, Sammelkarten und Raum lasten im Ruhezustand einen Kern aus (Ursache unbekannt).
3. **Fremder Prüfer** für alles seit 4.78: 16 Fehler gefunden, alle behoben (`tests/v486fehler.test.js`).
4. **P50 Drehort-Globus.**
5. **P52 Mathebuch: Newton, Penrose, Lissajous, Sierpinski (live in 4.86).** Ohne Endlos-Zoom. Wie bei den anderen Seiten: Erklärung, besondere Formen zum Auswählen, Farben änderbar. Penrose: Lila mit Orange gefällt ihm sehr, als erste Farbe. Dazu erzählen, welche Kacheln sich sonst nie wiederholen (auch die einzelne Kachel „Hut“).
Modelle: Opus baut und prüft, Sonnet sieht Bildschirmfotos durch. Nicht in diesem Lauf: Flackern (P43), README-Bilder, Kino-Foyer, Karte der Fantasiewelten (später).

### Plan Beta-Lauf 8 (02.01.2027, besprochen, **Start erst auf sein Stichwort**, nur Beta)
Rückmeldung zur Beta: Mathebuch klappt gut, den Globus findet er richtig toll, die Bögen auch. Ihm fehlt mehr zu den Orten („Hobbiton … da fehlt mir irgendwie was“).
1. **P53 Ortskarte mit Inhalt:** (**live in 4.86**, Lauf 8) Foto des Ortes (Wikidata `P18`, Wikimedia Commons, mit Urheber und Lizenz), ein Satz zum Ort, Link zu Wikipedia, geteilter Genre-Balken. Gemessen für 5.952 Orte: Bild 92 %, deutscher Satz 86 %, deutscher Wikipedia-Artikel 71 %, englischer 85 %.
2. **P54 Spielt in … / gedreht in …:** (**live in 4.86**, Lauf 8) Schauplatz (`P840`) neben dem Drehort (`P915`), bei rund 14.000 Filmen gibt es beides. Auf der Kugel zwei Farben.
3. **P55 Genrefarben auf dem Globus** (**live in 4.86**, Lauf 8) (seine Idee): umschaltbar, Punkt in der Farbe des häufigsten Genres (vorhandene Genrefarben der App). Gesehen und gemerkt müssen erkennbar bleiben.
4. **P56 Drehorte im Titel-Fenster:** (**live in 4.86**, Lauf 8) unter „Mehr“ oder in einem Reiter, nicht oben.
5. **P57 Globus als Gegenstand im Raum** (**live in 4.86**, Lauf 8), antippen öffnet ihn, zeigt den Drehort des zuletzt gesehenen Films.
6. **P58 Filmreise:** (**live in 4.86**, Lauf 8) Die Kugel fliegt die gesehenen Filme der Reihe nach ab.
- **P59 Was wurde dort gedreht?** (**live in 4.86**, Lauf 8) Nur als Versuch: Sätze aus dem Wikipedia-Artikel des Films, in denen der Ort vorkommt, mit Quelle und Link, erst beim Antippen geladen. In Wikidata steht das fast nie (39 Angaben). Aus dem Rechenzentrum sperrt Wikipedia (429), prüfen kann er es nur am Handy.
- **Reihenfolge der Bögen** ist der kürzeste Weg, nicht die Drehfolge (Drehdaten gibt es nur bei rund 240 Angaben). In der App dazuschreiben.
- Fotos vom Dreh selbst: keine freie Quelle.
Modelle: Opus baut und prüft, Sonnet sieht Bildschirmfotos durch.

- **P60 Rückmeldung zu Lauf 8** (02.01.2027, **live in 4.86**, Test `v486ebene`): Ebene beim einzelnen Titel, Ort mit beidem als Kreis und Raute, ganze Kugel zeigen, Genre fliegt hin und klappt Titel auf, Filmreise für Gemerktes, Milchglas im Folgenführer.

### Später, eigenes Projekt
- **Klang sehen** (gefällt ihm): zwei Töne spielen und dabei ihre Lissajous-Figur sehen. Vielleicht als Zusatz auf der Lissajous-Seite im Mathebuch.

### Für den nächsten Beta-Lauf
- **P50 Drehort-Globus** (01.01.2027, **live in 4.86**, `daten/globus.js`, Daten über `tools/drehorte.py`): drehbare Weltkugel mit Drehorten, Antippen zeigt die Titel, eigene gesehene und gemerkte hervorgehoben. Quelle Wikidata (`P915` mit Koordinaten), geprüft am 02.01.2027: rund 22.800 Filme und 2.900 Serien mit TMDB-Nummer. Ganze Länder neben genauen Orten, also verschieden darstellen. Weltkarte aus freien Daten, kein Google Maps.
- **P51 Morse-Trainer** (01.01.2027, **Idee**): entsteht zuerst als eigene Web-App in einem anderen Chat. Danach gemeinsam entscheiden, ob eine kleine Fassung in die App kommt (z. B. Gegenstand im Raum, erst beim Öffnen geladen). Thematisch nicht nötig.
- **Geräte-Prüfung (02.01.2027, erledigt):** 12 Größen mal 19 Ansichten, fünf von sieben Funden behoben. Offen:
  - Gesehen bei 344 bis 360 px: lange Sortiernamen werden abgeschnitten.
  - Dienste-Leiste bei 344 px: nur drei von fünf sichtbar, ohne Hinweis auf weitere.
  - **Echtes iPhone nötig** (Safari gibt es in der Testumgebung nicht): Liegt die Kopfzeile unter der Statusleiste? Zoomt Safari beim Antippen von Eingabefeldern (Schrift unter 16 px)?
  - Große Systemschrift (130 %) noch einmal richtig nachstellen.
- **Nach 4.79:** README-Bilder, `anleitung.html` und Video-Szenen zeigen noch die alte Kopf- und Filterzeile.

### Nur notiert
- **Vorgabe „So benutzt es der Entwickler“** in ⚙: stellt Reihenfolge, Umfang und Aussehen so ein. Braucht zuerst seine Einstellungen (nur Optionen, keine Listen).
- **Personen ausblenden:** eine Person überall sperren, egal in welcher Aufgabe (Schauspiel, Regie, Drehbuch, Musik). Ihre Titel erscheinen dann nirgends mehr.

### Nur gemeinsam mit dem Besitzer
- **347** privates Repository (wichtig, vom Besitzer am 28.12. noch einmal verschoben).
- **Bilder (326, 357):** zuerst die Hai-Reihe fertig (Stand 28.12.: Hai-Reihe vollständig, die Mateflasche im Sand bei der Hängematte bleibt drin; Katze als Detektivin mit sechs Szenen fertig: Pinnwand, Pfotenspur, Verfolgung, Verkleidung, Nachtzug, Fall gelöst; Axolotl fertig: Mondlandung, Schwerelos, Kometenritt, Neue Freunde, Reparatur, Sternenkino; Waschbär fertig: Der Plan, Lichtstrahlen, Tresor, Tarnung, Flucht, Beute geteilt; als Nächstes Drache, Projektor, Filmklappe, Wolf; bei Schiffskino und Schatztruhe sitzt die Augenklappe auf der anderen Seite, Bild vor dem Einbau spiegeln), dann einzelne Szenen in einem zweiten Stil, danach Begleiter für Begleiter genauso. Szenen und Stile stehen bei 357. Danach Auswahl und Einbau als Maskottchen-Karten.
- **Videos:** 4.76, danach Rundgang (315).

## Prüfrunde Lauf 5 (27.12.2026): Funde
Art: F = nachgestellter Fehler, G = Geschmack. Aufwand S/M.

### Täglicher Nutzer mit vielen Daten
| Nr | Art | Fund | Vorschlag |
|---|---|---|---|
| P1 | F S | Letzte Folge über „Als Nächstes“ oder „Weiterschauen“ abgehakt: Serie landet nicht unter Gesehen, kein Abspann | `afterProg` auch dort, mit ↶ |
| P2 | F S | „Schon gesehen“ heißt in Entdecken „früher“, in der Merkliste trägt es heute ein, auch bei mehreren | überall „früher / heute“ |
| P3 | F M | Reiterwechsel und Zurück verliert Scrollstelle, Nachgeladenes und Suchtext | je Reiter merken |
| P4 | F S | Studio öffnet mitten in der Liste | nach oben |
| P5 | F S | „Als Nächstes“ stellt gemerkte Serien nach hinten, auch eben geschaute | `progress[k].updated` nehmen, „noch 13“ zeigen |
| P6 | F S | Leiste springt nach dem Abhaken an den Anfang | seitliche Stelle behalten |
| P7 | F S | Titel-Fenster vergisst „Kennst du aus“ und „mehr“, wenn ein anderer Titel dazwischen lag | in `trailKeep` aufnehmen |
| P8 | G S | Nach „gesehen“ per langem Drücken fehlen die Sterne | Sterne in der Meldung |
| P9 | G S | Namenssuche gehorcht einem vergessenen Genre-Filter | erst alles zeigen, Filter als Knopf |
| P10 | G S | Kalenderliste beginnt am Monatsersten | ab heute, Vergangenes in eine Klappe |
| P11 | F S | Kalender, Handschrift, Abo-Tagebuch, Stöbern, Filmabend öffnen an der alten Stelle | neu geöffnet nach oben |
| P12 | G M | 🎲 Zufall kennt „nur Gemerktes“ nicht | Schalter neben den Zeiten |

### Neuer Nutzer
| Nr | Art | Fund | Vorschlag |
|---|---|---|---|
| P13 | F S | „✕ zurücksetzen“ räumt nur Kategorien ab, Jahr und Art bleiben auch nach dem Neustart, der Zufall gehorcht ihnen still | alles abräumen, im Zufall zeigen |
| P14 | G S | „Nichts gefunden“ bei mehreren Genres ohne Ausweg | Knopf „Filter zurücksetzen“ |
| P15 | F S–M | Hilfe-Suche kennt bewerten, abhaken, Handy wechseln, Sicherung, Sprache nicht | Suchwörter je Zeile |
| P16 | F S | „Kinostart ab …“ bei Filmen, die schon liefen (längere Fassung) | „Wieder im Kino“, sobald es einen früheren Start gab |
| P17 | F S | Abo-Check öffnet mitten in der Liste | nach oben |
| P18 | G S | RTL+ und HBO Max weit hinten in der Dienstwahl | feste kurze Liste |
| P19 | G S | Suche: Titel erst nach Merkmalen und Leuten, genauer Treffer nicht vorn | genauer Treffer zuerst |
| P20 | G M | Tippfehler enden ohne Treffer | „Meintest du …“ |
| P21 | G S | Langes Drücken auf Titelbilder wird in der Einrichtung nicht erklärt | ein Satz im Übungsknopf |
| P22 | G S | „Gesehen“ leer, obwohl Folgen abgehakt sind | Hinweis auf angefangene Serien |
| P23 | F S | „An neue Staffel erinnern“ bei abgeschlossenen Serien | ausblenden |
| P24 | F S | Hinweis verdeckt das Menü der Mehrfachauswahl, Sterne wirken vergeben | Meldung schließen, Umriss |

### Gestalter
| Nr | Art | Fund | Vorschlag |
|---|---|---|---|
| P25 | F S | Kleine Leiste beim Scrollen zeigt „// ▾“ bei Reitern mit Zeichen | Zeichen und Name |
| P26 | F S | Abo-Check nennt den gewählten Dienst nicht, Plakate grau | gewählten zuerst, Farbe |
| P27 | F S | Kino: „seit 2006“ bei Wiederaufführungen | „wieder im Kino“ |
| P28 | F S | 360 Pixel: Texte laufen in Bilder oder brechen im Wort | Platz anpassen |
| P29 | G M | Fünf Bedienungen für „nur meine Dienste“, teils umgekehrt | überall der Schalter mit der Weltkugel → **live (4.78)**, ein Schalter gilt für die ganze App |
| P30 | F S | Serien-Genres englisch, Statistik widerspricht sich bei Fantasy | deutsch und zusammengefasst |
| P31 | gebaut | Übrige Emojis in Knöpfen (Raum, „Kennst du das?“, Optimierer …) | gezeichnete Zeichen |
| P32 | gebaut | Personen-Fenster: sieben Bedienelemente vor dem Lebenswerk | ordnen |
| P33 | G S | „2026 · Film“ zerreißt auf der Kachel | zusammenhalten |
| P34 | G S | Filmreihe: Nummer liegt auf der Wertung | untere Ecke |
| P35 | G S | Abo-Optimierer: Wasserlinie schneidet die Zahl | heller Rand, Vergleich „jetzt / beste Kombi“ |
| P36 | F S | Kleinkram: Text sagt Stern statt Glocke, Zeichen kleben am Text, „gesehen“ mal blau | angleichen |

## v4.81 (live)
- **361 Abo-Tagebuch auch im Abo-Check** (Wunsch vom 29.12.2026): gebaut auf `dev`, Knopf „Tagebuch“ neben dem Optimierer. In Statistik und ⚙ bleibt es. Test `v475`.
- **P39 Malecke im Raum** (Idee des Besitzers, 29.12.2026): **Schritt 1 gebaut**, zum Ausprobieren in der Beta. Test `v481mal`.
  - Gebaut: neun Vorlagen (acht Begleiter und die Pflanze) in vier Stufen, durchscheinend, Zahlen zum Zuschalten. Unten die nötigen Farben, dazu Kräftig, Zart, Natur und selbst gemischte. Jede Farbe geht überall. Füllen, Radierer, Zurück und Wieder, Zoom mit zwei Fingern, leere Leinwand, sichert von selbst (`su_mal`, höchstens 40 Bilder).
  - Gebaut: Teilen und Speichern, auf der Staffelei vor dem eigenen Raum (weich gezeichnet) oder nur das Bild. Staffelei im Raum hinter dem Fernseher, schräg wie dessen Fläche, beim Blick aufs Regal ausgeblendet, im Inventar abschaltbar. Im Urwald sitzt der Tukan auf der Staffelei (sonst wäre er verdeckt). Test `urwald`.
  - **Schritt 2 gebaut** auf `dev`: freies Malen mit Pinsel in drei Dicken, Füllen mit weichem Rand, Radierer, Zurück und Wieder, Zoom. Gespeichert werden die Striche als Text (etwa 5 bis 40 KB je Bild, höchstens 15 Pinselbilder), dazu eine kleine Vorschau. Test `v481pinsel`.
  - Rückmeldung nach der Beta (29.12.2026): flüssig, die drei Dicken passen. Dazu gebaut: eine kleine runde Hand ohne Text unten rechts im vergrößerten Bild, zum Verschieben. Farbe oder Werkzeug antippen malt weiter.
  - **Schritt 3 gebaut**: „Eigenes Bild“ als Vorlage. Format (ganz, hoch, Quadrat), sechs Grade bis 120 Kästchen („Ultra“ auf Wunsch des Besitzers), 7/14/21 Farben, Ausschnitt mit den Fingern, sofort sichtbar. „Ausmalen“ oder „Nur verpixeln“. Durchsichtiges gehört nicht zur Vorlage. Gespeichert werden nur die Kästchen, höchstens 15 eigene. Test `v481foto`. Lieblingsposter direkt aus der App: nicht gebaut, der Besitzer wollte einfach jedes Bild hochladen können.
