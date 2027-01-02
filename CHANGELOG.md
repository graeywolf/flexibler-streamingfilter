# Changelog – Flexibler Streamingfilter

Eine persönliche Streaming-Übersicht für Deutschland als **eine einzige HTML-Datei**.
Daten von TMDB, Verfügbarkeit von JustWatch (über TMDB), optional IMDb/Rotten Tomatoes über OMDb.

---

## v4.86 – Drehort-Globus
- **🌍 Drehort-Globus** (🎲): drehbare Weltkugel mit den Drehorten von 14.261 Titeln. Gesehenes golden, Gemerktes blau. Genaue Orte als Punkt, Gegenden als Ring, Länder als Fläche. Suche, alle Drehorte eines Titels mit Bögen, zufälliger Ort. Daten aus Wikidata (CC0), Umrisse von Natural Earth (gemeinfrei).
- **Globus, zweiter Teil:** Orte zeigen Foto, Kurzbeschreibung und Genres als geteilten Balken. „Mehr über diesen Ort“ öffnet großes Foto mit Urheber, den Anfang des Wikipedia-Artikels und Sätze über den Dreh (beim Antippen aus Wikipedia, Quelle und Lizenz stehen dabei).
- **Gedreht oder spielt:** Umschalter auf dem Globus, dazu Schauplätze von 13.640 Titeln. Beim einzelnen Titel stehen beide getrennt, erfundene Orte wie Mittelerde ohne Punkt. Umschalten wechselt dort auch die Linien (golden oder türkis), Kreis und Raute zusammen heißt: gedreht und spielt hier. Im Titel-Fenster unter „Mehr zum Titel“ mit kleiner Kugel.
- **Genrefarben auf dem Globus**, umschaltbar. Ein Genre antippen fliegt dorthin, wo deine Titel am dichtesten liegen, und klappt sie unten auf. Ein Plakat darin zeigt den Titel auf der Karte.
- **✈️ Filmreise:** fliegt deine gesehenen Titel nach Datum ab und zählt die Kilometer, bei „Gemerkt“ die Merkliste nach dem Tag des Merkens.
- **Ganze Kugel zeigen:** Knopf rechts auf der Karte, sobald man nah dran ist. Die Auswahl bleibt.
- **Folgenführer:** Bild und Text ungesehener Folgen liegen immer hinter Milchglas, antippen macht beides klar. **Behoben:** Bei einer als gesehen markierten Serie blieben zurückgenommene Folgen offen lesbar.
- **🌐 Globus im Raum** auf einem Wandbrett, mit einem Drehort des zuletzt gesehenen Titels.
- **📐 Mathebuch:** vier neue Formeln. Penrose mit sechs Kachelarten (auch der „Hut“), Newton, Lissajous, Sierpinski. Neue Farben „Lila und Orange“ und „Wald“.
- **Deine Zeit:** Folgen zählen mit ihrer echten Länge statt pauschal 45 Minuten. Zurückgenommene Folgen verschwinden auch aus dem Tagebuch, ↶ holt sie zurück. Die Ansicht wandert über Nacht mit, Tage nie über 24 Stunden, Uhr stimmt am Tag der Zeitumstellung.
- **Countdown, Timer, Malecke:** gehen bei vollem Speicher nicht mehr still verloren, zwei offene Fenster überschreiben sich nicht mehr, abgelaufene Countdowns lassen sich neu datieren.
- **⚡ Schneller mit vielen Titeln** (gemessen mit 1000 gemerkten und 1000 gesehenen, gebremster Prozessor): Kalender 14,4 → 0,2 s, Sammelkarten 11,9 → 1,5 s, Start bis zum ersten Poster 3,5 → 2,0 s, Aussetzer nach dem Abhaken deutlich kürzer. Fertig geschaute Serien werden höchstens einmal am Tag nachgesehen.
- **Schmale Handys und Querformat** (12 Größen geprüft): „Kennst du aus“ und der Zeitraum sind wieder ganz lesbar, Würfel-Menü ohne Überlappung. Quer liegen die Kopfknöpfe nicht mehr auf „Statistik“, der Timer zeigt Kreis und Knöpfe nebeneinander.
- **Sicherung:** Die Warnung vor einer älteren Sicherung nennt auch Malbilder, Countdowns und Farben.

## v4.85 – Deine Zeit
- **⏳ Deine Zeit in der Statistik:** Tag, Woche oder 30 Tage, Serien und Filme getrennt, seitlich wischen wechselt den Zeitraum. Dazu ein Satz zum Vergleich („3 Std. weniger als letzte Woche bis jetzt“).
- **Feste Höhe:** Die Balken gehen immer bis 5 Stunden (wählbar 3 oder 8). Was darüber liegt, bricht flackernd oben aus, ragt in die Anzeige darüber und wird danach durchsichtig. Bei reduzierter Bewegung ohne Flackern.
- **Tag antippen:** Uhr mit 24 Stunden (vom Abhaken aus zurückgerechnet) und die Titel des Tages mit Folgen und Dauer. „War früher“ nimmt sie heraus, „Doch mitzählen“ holt sie zurück.
- **Eigener Rahmen** von 1 bis 4 Stunden am Tag als Linie, freiwillig.
- **Nachgetragenes zählt nicht mit:** mehrere Staffeln einer Serie (ab 12 Folgen) oder ab vier Filme in einem Rutsch, und alles, was einen Tag über 24 Stunden brächte. Gilt auch für „Letzte 30 Tage“ und das Seh-Jahr. Eine einzelne Staffel an einem Tag zählt.
- **Nachfrage beim Abhaken** ab vier Folgen: heute oder schon früher, mit „Nicht mehr fragen“ (änderbar unter ⚙ → Merkliste & Gesehen). Filme haben „War früher“ in der Meldung.
- **📅 Countdowns:** Uhrzeit als freiwilliges Feld, unter 24 Stunden in Stunden und Minuten, Vorlage Neujahr. Count-up mit eigenem Knopf, Umschalter und Vorlagen.
- **👤 Social Media bei Personen:** Hat TMDB keine Profile, kommen sie aus Wikidata.

## v4.84 – Wandkalender und Timer
- **📅 Wandkalender im Zimmer:** zeigt die Tage bis zum nächsten Termin, antippen öffnet die Countdowns als bunte Karten. Name, Datum, 50 eigene Symbole, zehn Farben, Vorlagen, jährliche Wiederholung (29. Februar sonst am 28.), Vergangenes zählt hoch. Monate nach dem Kalender gerechnet.
- **🎬 Kinostarts und neue Staffeln** aus der Merkliste mit einem Tipp übernehmen. Verschiebt sich der Termin, zieht der Countdown mit. Auch aus der Filmklappe im Titel-Fenster.
- **Am Kalender wahlweise** das Gesicht mit Zahl (Standard) oder das Symbol des Termins. Im Inventar abnehmbar. Mit „Immer am Kalender zeigen“ hängt ein Termin fest, auch einer, der hochzählt.
- **⏰ Konzentrations-Timer:** Wecker auf dem Tisch der Leseecke. Kreis mit dem Finger aufziehen, über 60 Minuten hinaus liegt die nächste Runde dunkler darüber (bis 4 Stunden). Läuft er, ist nur der Kreis zu sehen; Uhrzeit und Zahlenkranz zuschaltbar.
- **Pomodoro** mit eigener Lern- und Pausenzeit und Runden, eigene Timer mit Name und Farbe, drei Klänge, Ton, Vibration, beides oder stumm. Der Bildschirm bleibt an, solange er offen läuft; Neuladen übersteht er.
- Beides liegt in eigenen Dateien (`daten/countdown.js`, `daten/timer.js`) und lädt erst beim ersten Öffnen.

## v4.83 – Farbtropfen und Radio
- **🎨 Farbfeld statt drei Regler:** In der Malecke unter „Eigene“ mit dem Finger über die Fläche ziehen (rechts kräftiger, oben heller), darunter nur noch der Farbton.
- **⬅ Pfeil zur Leseecke:** Im Zimmer steht jetzt auch links ein Pfeil, am Bücherregal.
- **💧 Farbtropfen:** Im Atelier auf den beklecksten Hocker oder die Farbdosen tippen, dann schwebt ein Tropfen über der ganzen App. Der Hocker wackelt ab und zu, damit man ihn findet. Antippen, Finger auf ein Plakat legen, loslassen: Die Farbe ist gemerkt, mit Farbcode und Herkunft („aus Dune“). Eine Lupe zeigt die Bildpunkte unter dem Finger. Ziehen verschiebt ihn, lange drücken räumt ihn weg.
- **🖼 Bilder im Atelier groß:** Bild oder Wand antippen, dann fährt die Ansicht an alle sechs Rahmen heran (eigenes scharfes Bild). Noch einmal antippen öffnet das Bild, der Knopf unten rechts führt zurück.
- **Drehen von Raum zu Raum:** Der nächste Raum wird vorher fertig gezeichnet, der Drehpunkt bleibt fest. Bekannt: Auf manchen Handys flackert es auf dem Rückweg aus Atelier und Dachterrasse noch kurz.
- **🎨 Gesammelte Farben in der Malecke:** eigener Reiter mit Tropfen-Zeichen, Farbcode kopieren, einzelne Farben entfernen (mit ↶), höchstens 60. Sie sind in der Sicherung enthalten.
- **📻 Radio auf der Fensterbank** (im Inventar einschalten): laufende Aktionen, Zurücksetzungen des letzten halben Jahres als Bild und neue Modelle bei Claude, ChatGPT, Gemini, Grok und Meta. Daten von claude-resets.com (CC BY 4.0), abgefragt höchstens alle drei Stunden und nur, wenn die App offen ist. Leuchtet die Senderskala, gibt es etwas Neues.
- **🗞 Neuigkeiten im Radio:** neue Funktionen von Claude, ChatGPT, Gemini und Mistral, je Dienst und Tag zusammengefasst. Eine GitHub-Aktion (`radio.yml`, `tools/radio_sammeln.js`) liest einmal täglich die offiziellen Feeds und legt `radio.json` auf den Branch `radio-daten`. Kein Schlüssel nötig.

## v4.82 – Atelier und Dachterrasse
- **🖼 Atelier rechts neben dem Zimmer:** neuer Raum im 3D-Modell (`tools/raum3d/atelier.js`), vier Tageszeiten. Gemalte Bilder hängen in sechs Rahmen, jedes dort, wo es am größten zu sehen ist. Rahmen und Tisch öffnen die Malecke.
- **🌇 Dachterrasse hinter dem Atelier:** Leinwand mit den nächsten Kinostarts (`/movie/upcoming`), Projektor, Popcornmaschine, Teleskop und Liegestühle (`tools/raum3d/terrasse.js`). Den Himmel malt die App: Wetter, Tageszeit, Jahreszeit, echte Mondphase, Stadt mit wechselnden Fenstern.
- **Von Raum zu Raum:** Pfeile am Rand und Wischen, zwischen Leseecke, Zimmer, Atelier und Dachterrasse. Wetter und Vorbeifliegendes auch im runden Fenster.

## v4.81 – Malecke im Raum
- **🎨 Malecke:** Staffelei hinter dem Fernseher, schräg wie dessen Fläche. Beim Blick aufs Regal verschwindet sie, im Inventar lässt sie sich wegräumen. Im Dschungel sitzt der Tukan darauf.
- **Nach Vorlage:** acht Begleiter und die Zimmerpflanze in vier Stufen. Die Vorlage scheint durch, Zahlen lassen sich zuschalten. Unten stehen die nötigen Farben, dazu Kräftig, Zart, Natur und selbst gemischte. Stift, Füllen, Radierer, Zurück, Wieder.
- **Pinsel:** freies Malen in drei Dicken, Füllen mit weichem Rand. Gespeichert werden die Striche, das braucht kaum Platz.
- **Eigenes Bild:** Foto wählen, Ausschnitt mit den Fingern verschieben und vergrößern, sechs Grade (16 bis 120 Kästchen), 7, 14 oder 21 Farben. Ausmalen oder nur verpixeln. Das Foto selbst wird nicht gespeichert.
- **Zoom:** zwei Finger vergrößern, die runde Hand verschiebt mit einem Finger, ohne zu malen.
- **Teilen und Speichern:** auf der Staffelei vor dem eigenen, leicht unscharfen Raum oder nur das Bild. Das neueste oder ausgewählte Bild steht im Raum.
- **📖 Abo-Tagebuch** zusätzlich im Abo-Check.
- **Behoben:** Bei eingeschalteter Stehlampe wirkte der Kuschelhai durchsichtig. Im Lichtbild steckte noch der alte Hai.

## v4.80 – Anleitungen zum Üben, alles im Kompass
- **🧭 Anleitungen zum Üben:** Kategorien (nur das, ohne das, aus), Gesehen, Folgen abhaken und Land werden selbst angetippt. Übungstitel und eigene Filter stehen danach wieder wie vorher, auch nach einem Abbruch.
- **Neu:** „Zurück und Dein Weg“ und „Nutzerlisten finden“. „Was schauen wir heute?“ zeigt jeden Bereich des Würfel-Menüs ganz im Rahmen. „Alles sichern“ legt wirklich eine Sicherung an und erklärt Inhalt, Ort und Schlüssel.
- **Kompass:** bleibt nach der letzten Anleitung da, dann ohne Leuchten. Kommt eine Anleitung dazu, leuchtet er wieder und sie trägt „neu“. Beim Antippen dreht sich die Nadel. Ausblenden nur noch in ⚙ → 👆 Bedienung.
- **„Was hast du vor?“** im Kompass: die fünf Themen aus der Anleitung zum Mitmachen, bisher in ⓘ. Sie starten sofort und führen in den Kompass zurück.
- **Wege** zu Bereichen im Würfel-Menü beginnen direkt beim Würfel.
- **🔑 Schlüssel holen:** Knopf „Zeig mir jeden Schritt“ direkt sichtbar, Formular von TMDB nachgezeichnet, Texte zum Kopieren auch in der App. In der installierten App kopieren die Knöpfe den Link, statt eine Seite über die App zu legen.
- **★ Filter:** ✕ hinter Land, Jahr und Laufzeit, „Alle Filter zurücksetzen 🗑“ mit ↶.
- **Merkliste:** Kalender gleich nach „Alle“, „Nutzerlisten“ immer sichtbar.
- **💾 Sichern & Laden** in drei Teilen, Warnung beim Mitsichern des Schlüssels, Erinnerung alle 30 Tage auch dort.
- **ⓘ:** Versionsnummer in Akzentfarbe.
- **Behoben:** „Personen finden“ blieb hängen, wenn zuletzt Karten oder Erfolge offen waren. Im Würfel-Menü schien eine Linie der Leiste dahinter durch.

## v4.79 – Kompass und neues Startmenü
- **🧭 Kompass** neben ⓘ: neun Anleitungen zum Mitmachen. Die Stelle ist umrandet, alles andere abgedunkelt und gesperrt, weiter geht es erst nach dem richtigen Tipp. Beenden nur durch Gedrückthalten. Ring und Liste zeigen den Fortschritt. Sind alle geschafft, verschwindet der Knopf (⚙ → 👆 Bedienung holt ihn zurück). Darunter „Wo finde ich …?“ mit dem Weg zu 17 Bereichen.
- **👋 Startmenü** mit zwei Fragen statt vier: Aussehen (Vorschau je Stufe, „Einfach“ vorgewählt) und Akzentfarbe (färbt sofort). Kinder, Import und genauere Fragen am Ende. Die Frage nach Emoji-Kategorien ist entfallen, der Schalter bleibt in ⚙.
- **🏷 Stufe „Beschriftet“** zwischen Einfach und Alles: alle Funktionen, unter den Zeichen steht ihr Name. „Einfach“ ist jetzt auch beschriftet.
- **💬 Für Neue** (unter zehn Titel, höchstens 45 Tage): Sprechblasen am Stern und anderen Knöpfen, Wisch-Hinweise an Leisten (höchstens zweimal), „Zeig mir den Weg“ beim ersten Öffnen eines Bereichs. Abschaltbar.
- **↔ Reiter:** Merkliste und Gesehen stehen neben Entdecken. Gedrückt halten und ziehen verschiebt jeden Reiter, ⚙ → 👆 Bedienung stellt die übliche Reihenfolge wieder her.
- **🌍 Filter:** Herkunftsland steht oben, Knopf heißt „★ Filter“, Zeitraum mit Uhr statt Kalender. In der Kopfzeile steht „Flexibler“ klein über „Streamingfilter“.
- **🔍 Suche** (Entdecken und Personen) ist nach einem Reiterwechsel leer, die Zurück-Geste holt sie wieder.
- **🏙 Lebenswerk** mit Plakat, **🌍 „So heißt der Film woanders“** auf- und zuklappbar, **🔔** einzelne Meldungen löschen.
- **Behoben:** Mit offener Tastatur griffen im Hochformat die Regeln für „Handy quer“ und Leisten lagen übereinander (Samsung). Auf der Kartenrückseite schien der Schriftzug der Vorderseite durch.

## v4.78 – Mathebuch und ein Schalter für alle Dienste
- **Mathebuch im Raum (P37, Schritt 1):** aufgeschlagenes Buch auf den Dielen (3D-Modell, vier Tageszeiten) und Knopf unter dem Raum. Inhaltsseite mit Formeln, darunter je Formel Bild, Formel mit den eingestellten Werten, zwei bis drei Regler mit Feinschritten, sechs Farbreihen, Zufall, Anfang, Bild sichern oder teilen. Ziehen und mit zwei Fingern vergrößern, einmal antippen zeigt nur das Bild.
- **Schritt 2:** Mandelbrot (Hochzahl 2 bis 8, Schritte, Farbwellen, bis 10¹²-fach) und Julia (Punkt auf einer kleinen Mandelbrot-Karte wählen, Wanderung am Rand entlang). Gerechnet auf der Grafikkarte (WebGL 2): eine genaue Bahn für die Bildmitte, je Bildpunkt nur die Abweichung. In Bewegung gröber, danach in Streifen scharf. Ersatz ohne Grafikkarte von Hand, dort langsamer.
- **Schritt 3, Endlos-Zoom:** Knopf „Endlos“ auf dem Bild bei Mandelbrot und Julia. Mandelbrot fährt auf eine kleine Kopie des Ganzen zu (zwölf ausgesuchte Wege in zufälliger Reihenfolge, aus der eigenen Ansicht heraus wird eine Kopie in der Nähe gesucht) und beginnt dort überblendet von vorn. Julia fährt auf einen festen Punkt zu, um den sich das Bild genau wiederholt. Der Knopf zählt die Vergrößerung weiter, lange drücken wählt das Tempo. Hält nach drei Minuten an, der Bildschirm bleibt so lange wach.
- Handy quer: Bild und Regler nebeneinander, Antippen füllt den ganzen Schirm. Das große Bild zeigt unten rechts die Zoomstufe.
- **🌐 Alle überall gleich (P29):** Statt fünf verschiedener Bedienungen für „nur meine Dienste“ gibt es an allen Stellen denselben Schalter mit rollender Weltkugel. An heißt alles, aus heißt nur deine Dienste. Einmal umgelegt, gilt er in der ganzen App, offene Fenster und die Liste dahinter ziehen nach.
- **„Heraus“** neben „Endlos“ (bei allen Formeln, sobald hineingezoomt ist): fährt denselben Weg im gewählten Tempo zurück, nach dem Endlos-Zoom Runde für Runde. Bei Mandelbrot heißt der Knopf unten links jetzt „Tempo“, die wandernden Farben stecken im selben Menü.
- Mandelbrot macht das Zoomen mit zwei Fingern beim Öffnen kurz vor, bis man es selbst getan hat (höchstens dreimal), und jede Formel sagt dazu, dass Antippen das Bild groß zeigt. „Mehr dazu“ erklärt, warum so tiefes Zoomen am Handy geht.
- **Nach der ersten Rückmeldung:** Regler vibrieren nur noch auf Wunsch (Knopf „Vibration“, Standard aus). − und + laufen beim Halten fließend weiter. „Bewegen“ lange drücken: langsam, mittel, schnell, gilt auch für − und +. Zeile unter der Formel: Pfeile springen zur nächsten besonderen Stelle, in der Mitte öffnet sich „Mehr dazu“ mit Formel, Begründung für die eingestellten Zahlen und besonderen Stellen als kleine Bilder.
- Weitere Formeln: Multiplikationskreise, Spirograph (Rad rollt sichtbar im Ring), Goldener Winkel mit einfärbbaren Spiralen.
- Der Rechenteil `daten/mathe.js` (66 KB) lädt erst beim Öffnen und ist auch offline da. Bewegung hält nach einer Minute an. Einstellungen in `su_mathe`, in der Sicherung enthalten.
- ⓘ „Was ist neu“: Der Stern funkelt beim Aufklappen.

## v4.77 – Folgenführer, Karten mit Glück und eine große Prüfrunde
- **Sammelkarten:** Stufe und Holo stehen nach dem Ziehen fest (`su_cardst`) und ändern sich nicht mehr. Holo ab Silber mit Hauptrolle zu einem Drittel statt immer. „Alle auf einmal“ öffnet sämtliche Packungen, „Sammlung neu aufreißen“ (⚙ → Sammelkarten) legt die Karten zurück in Packungen, gelost wird dabei nur beim ersten Mal. „Kennst du aus“ auf der Rückseite führt zum Titel.
- **Folgenführer** im Titel-Fenster einer Serie: Folgen mit Bild, Text und Wertung. Serienkurve, Heatmap, „Beste Folge“ und „Schwächste“ öffnen die Folge darin. Texte und Bilder ungesehener Folgen bleiben dabei verdeckt.
- **Schriftzug:** Auswahl nach Sprache und Titel statt nur nach Stimmen. Lange drücken stellt auf normale Schrift, unter ⚙ → 🛠 Entwickler lässt sich der Schriftzug je Titel wählen (`su_logo`).
- **Sterne beim langen Drücken** auf eine Kachel und in der Meldung nach „gesehen“.
- **Vibration je Bedeutung** abschaltbar (`state.opts.vibAus`), eigener Abschnitt ⚙ → 🎨 → Vibration mit immer sichtbaren Mustern.
- **Personen-Fenster:** Folgen klein am rechten Rand, darunter Kacheln für Sonnensystem, Pfad, Karriere und Karten, dann Lebenswerk. Sortierung, 🌐 und 🙈 stehen direkt über den Titeln.
- **Kartenrückseite:** Unter „Rollen-Karten“ stehen die eigenen anderen Karten der Person gelb und mit ✓, Antippen öffnet sie.
- Neuer Kuschelhai auf dem Sofa (`tools/raum3d/hai2.js`). Zeichen statt Emojis bei „Angefangen“, „Geschautes zeigen“ und „In Handy-Kalender“.
- Zurück und Reiterwechsel merken Stelle und Suchtext, neu geöffnete Fenster beginnen oben.
- Letzte Folge über „Als Nächstes“ oder „Weiterschauen“: Die Serie landet unter Gesehen, ↶ holt sie zurück. „Als Nächstes“ ordnet nach zuletzt geschaut und zeigt, wie viele Folgen fehlen.
- „Schon gesehen“ fragt überall gleich: früher oder heute, auch in der Merkliste.
- ✕ räumt alle Filter ab (Kategorien, Dienste, Jahr, FSK, Art, Zeitraum), mit ↶. Bei „Nichts gefunden“ steht der Knopf daneben.
- FSK-Filter wirkt auch bei „Nur gesehene“.
- Namenssuche zeigt alles, ein Filter von vorher steht als Knopf daneben. Der genaue Titel steht vor den Personen.
- 🎲 Zufall mit „Nur Gemerktes“. Kalenderliste ab heute, Vergangenes in einer Klappe.
- „Wieder im Kino“ statt „Kinostart“, wenn es einen früheren Start gab. Keine Staffel-Erinnerung bei beendeten Serien.
- Einrichtung: installieren, öffnen, Schlüssel, Dienste, überall in derselben Reihenfolge. Bekannte Dienste stehen fest vorn.
- Alle Haken einer Staffel entfernt: ↶ holt sie jetzt auch zurück, wenn es die einzige angefangene Staffel war, und trägt im Tagebuch nichts doppelt ein.
- Serien, die über die Staffeln hinweg weiterzählen (z. B. lange Anime): Haken in Folgenführer, Kurve und Heatmap sitzen an der richtigen Folge.
- Suche in ⓘ kennt andere Wörter für dasselbe. Abo-Check zeigt zuerst den gewählten Dienst, die Zahl im Glas ist immer lesbar. Nummern in Filmreihen verdecken die Bewertung nicht mehr.

## v4.76 – Bücherkisten, Lese-Rückblick und Vibration
- Mehrere auswählen: Die Sterne im Menü sind nur umrandet, in der Meldung „4 Titel gemerkt“ steht kein Stern mehr davor.
- Titel lange drücken: Loslassen löst nicht mehr versehentlich einen Knopf aus, wenn das Menü unter dem Finger aufgeht.
- **Original und Neuverfilmung:** Bild „Andere Fassungen“ im Universum-Fenster (Plakate nach Jahr und Wertung, ✓ gesehen, darunter die Liste), kurzer Hinweis auf dem Knopf „Universum“. Beleg ist „basiert auf“ bei Wikidata plus ein zweites Zeichen (Titel, Stichwort „remake“ bei TMDB, andere Sprache). Ableger, Fortsetzungen und Parodien bleiben draußen.
- **Plakate ohne Schrift** (abschaltbar): Karten ohne Foto, gemischte Kartenpackungen, große Karten von Nebenfiguren (Szene mit Schriftzug statt fremdsprachigem Titelbild). Bevorzugt dasselbe Motiv wie das bekannte Plakat, fast leere Plakate werden gemieden. Im Raum bleiben die Plakate mit Schrift. Je Titel eine Anfrage in 60 Tagen.
- Lebenswerk: Pfeile neben „Rollen“ gehen Titel für Titel durch die Häuser (im Haus von unten nach oben). Ein gesehener, angetippter Titel ist jetzt auch umrandet.
- Staffeln im Vergleich: Balken beginnen fest bei 5 (bei schwächeren Staffeln tiefer) statt knapp unter der schlechtesten, dazu eine Erklärung hinter ⓘ.
- Fenster, die hinter einem anderen noch offen lagen (z. B. Universum → Titel daraus → wieder Universum), öffneten sich unsichtbar. Behoben für alle Fenster.
- Frauen am Werk: Die Erklärung zeigt die drei Punkte untereinander mit Beschriftung und Namen statt eines Fließtexts.
- Kartenrückseite: „Bekannt für“ führt mit einem Tipp zum Titel, davor ✓ (gesehen) oder ★ (gemerkt). „Aktiv seit“ nimmt das Jahr des ersten eigenen Auftritts, nicht den Start der Serie.
- Mehrere auswählen überall (Entdecken, Trends, Personen, Fenster): lange drücken → „Mehrere auswählen“, weitere antippen. Unten oder mit erneutem langem Drücken alle merken, als gesehen eintragen, bewerten oder in eine Liste legen, mit ↶. Das Bewerten und das zweite lange Drücken gibt es auch in Merkliste und Gesehen.
- Lange drücken auf einen Titel: „Merken“ steht immer ganz oben, auch bei schon Gesehenem (der Titel bleibt gesehen). Gilt auch für mehrere auf einmal.
- Verstorbene: Bild im Personen-Fenster schwarz-weiß mit kleinem †, wie auf der Kartenrückseite.
- Aus der Code-Prüfung: Wird ein gesehener Titel wieder gemerkt, bleiben Zettel und Listen erhalten. „Doch nicht gesehen“ überschreibt keinen neueren Merkeintrag. Netzfehler merkt sich die Suche nach anderen Fassungen nicht mehr.
- Weniger Akku: Eine geschlossene Packung und der von einem Fenster verdeckte Raum zeichnen nicht mehr weiter.
- Miniserien haben auf der Kachel im Genre-Streifen ganz rechts ein schwarzes Stück. Die Angabe kommt mit der Dienste-Abfrage mit, ohne zusätzliche Anfrage.
- Personen-Fenster: Beim Zurückkommen aus einem Titel bleiben „alle Titel“, Sortierung und Karriere-Kurve erhalten.
- Zurück-Knopf ← holt keinen alten Finger-Zoom mehr hervor (der Browser merkte ihn sich im Verlauf).
- Kartenpackungen werden ohne Grafikchip gezeichnet, damit auf manchen Handys kein Rauschen erscheint.
- **📳 Vibrationssprache:** Eine Tabelle mit festen Mustern für alles in der App (Tippen, Umschalten, Einrasten, langes Drücken, Gemerkt, Gesehen, Sterne mit einem Schlag je Stern, Serie geschafft, Erfolg, Seltenes, Rückgängig, Gelöscht, Warnung, Nichts gefunden, Fehler). Beim Halten zum Löschen werden die Stöße länger. Je Aktion kommt genau ein Muster, eine Bremse verhindert Dauerfeuer beim Ziehen. ⚙ → 🎨 → Animationen: Stärke aus, leicht, normal, kräftig und jedes Muster als Bild zum Antippen.
- Bücherkisten füllen sich auf Wunsch selbst nach Genre (`state.opts.kisteA`). Genres stehen als `gn` am Buch, einmal aus den Schlagworten von Open Library, bis zu 20 Bücher je Anfrage. Von Hand Hineingelegtes bleibt, von Hand Herausgenommenes (`xn`) kommt für dieses Genre nicht wieder.
- Lese-Rückblick: gelesene Bücher je Monat als Stapel, Säulen oder Regal, darunter das Jahr, Farben nach Genre oder Sternen, dazu Schnitt, Autoren und wer am meisten gelesen wurde. Lesemonat am Buch (`d`, auch nur ein Jahr), änderbar im Buch-Fenster. Bücher ohne Datum stehen getrennt und zählen nicht mit.

## v4.75 – Kartenpackungen als Editionen, Leseecke, Bücher und Mate
- Kartenpackungen als Editionen: Bild ohne Schrift, Schriftzug und Genre-Druck (Krimi, Western, Horror, Fantasy, Komödie, Thriller, Drama, Romantik, Science-Fiction, Action, Familie, Doku, Geschichte), gemischte Packungen als Plakatwand. Holo-Folie nur, wenn eine Holo-Karte drin ist, und dann bei etwa jeder vierten.
- Maskottchen-Packung mit neun Platzhalterkarten, verdient durch Zeit im Raum. Kartenstapel auf dem Teppich führt zur Sammlung.
- Kartenpäckchen: gezeichnete Metallfolie in vier Farben mit Schweißnähten, Knittern und wanderndem Glanz. Der Streifen biegt sich beim Aufreißen, die Karten steigen oben heraus. Neue Kartenrückseite und Lichtstreif beim Umdrehen.
- Leseecke: Mangas und Comics stehen kleiner im untersten Fach (automatisch erkannt, im Buchfenster änderbar). Zwei Kisten mit Zettel als Ordner im Bücher-Reiter: umbenennen, füllen, im Buchfenster zuordnen. Das Buch auf dem Tisch liegt schräg.
- **📖 Bücher:** neuer Reiter. Titel oder Autor suchen (Open Library), merken, „Lese ich“, „Gelesen“, Sterne, Lieblingsbuch. Balken zeigt den Stand, Antippen filtert. Das Buch-Fenster zeigt Verfilmungen (Wikidata, Poster von TMDB), die ganze Reihe und Links. Merken geht auch bei der Buchvorlage im Titel-Fenster und in der Bücherwand, von dort führen Knöpfe zu allen Büchern des Autors und zu den eigenen. Liegt in der Sicherung.
- **🎬 Genre-Animationen:** Western mit Duell und Steckbrief (statt Saloontür, Lasso bleibt), Horror mit „Die letzte Aufnahme“ und „Augen im Dunkeln“ (statt „Dreimal Licht“). Bei Kindertiteln kommt nur das Lasso.
- **👉 Dreier-Reiter** (Trends/Kino/Studios und Personen/Karten/Erfolge): Nur das aktuelle Zeichen trägt die volle Akzentfarbe, der Knopf ist zart getönt.
- **📚 Leseecke im Raum:** Bücherregal am linken Rand antippen, dann dreht sich der Blick in den bisher unsichtbaren Teil des Zimmers. Gelesene und Lieblingsbücher mit Cover oder Buchrücken, das aktuelle Buch auf dem Tisch.
- **👣 Wie viele Schritte:** Verbindungsleute mit ✕ streichen und ohne sie neu verbinden, mit ↶ wieder zulassen.
- **🍾 Mate-Zähler:** Kasten im Raum antippen, Flasche wählen, sie rutscht nach rechts. Monat für Monat, dazu Jahresübersicht und Kosten (1,08 € je Flasche, änderbar). Dazu Verbrauch je Tag und Vorrat zu Hause mit „reicht noch … Tage“. In der Sicherung enthalten.
- **🍾 Mateflaschen im Raum:** nach Jahreszeit (normal, Granat, Winter ab 15. Oktober, Beere ab Frühjahr) oder fest gewählt, lange drücken zeigt die Zeiten, 🔔 meldet Beginn und Ende der Saison, erfundene Etiketten. Dazu ein kleiner, gemischter Kasten. Der Begleiter schimpft über den Hai.
- **🛋 Regal mit Filmhüllen** führt zu „Gesehen“ nach eigenen Sternen, nicht mehr zu den Fundstücken.
- **✒ Logo im Titel-Fenster:** deutsch, sonst englisch, erst dann ohne Sprachangabe. Heißt der Titel hier anders (Navy CIS), steht er klein darunter. Antippen schaltet das Logo aus und wieder an, der Schalter steht in ⚙ → Titel-Fenster ganz oben.
- **ℹ️ Neuigkeiten und „Alles auf einen Blick“:** Emojis wieder vorn, statt der Punkte, bei allen Versionen.

## v4.74 – Buchreihen, Tarife und ein Raum zum Einrichten
- **📋 Listen von Nutzern:** eigener Bereich mit Pfeil zum Auf- und Zuklappen, jede Liste ist als Knopf erkennbar.
- **🛋 Raum aus der Nähe:** Das Regal zeigt auf Wunsch Filmhüllen der eigenen Lieblinge (4 und 5 Sterne) mit echten Postern, Antippen öffnet den Titel. Der Fernseher spielt Trailer aus der Merkliste.
- Tarife: Netflix, WOW und Apple TV direkt beim Anbieter geprüft, laufende Angebote ergänzt. Der Steckbrief sagt, woher die Angaben stammen.
- Titel-Fenster: Bewertungen in zwei Zeilen (oben 🍅, TMDB, IMDb und Metacritic, darunter Frauen am Werk, Bechdel, Abspann und Preise), Erklärzeile unter dem Trailer entfernt.
- **📚 Buchreihen und Mangas:** Alle Bände mit Cover zum Durchwischen (Open Library, deutsch, wenn vorhanden), antippen macht sie groß. Fehlt ein Cover, steht der Band als gezeichnetes Buch da.
- **💶 Tarife je Dienst:** Preis je Tarif als Balken, Bildqualität, Geräte gleichzeitig, Werbung, Download blau, Teilen, frühere Aktion. Im Abo-Check „Tarife“ oder Dienst in der Leiste lange drücken. Daten von Hand in `daten/tarife.json` mit Quelle und Stand. Unsichere Angaben fehlen, nach 90 Tagen steht „Kann veraltet sein“ dabei.
- **🔎 Stöbern:** Herkunftsland und „nur fertig erzählte Serien“ unter ★, im Kino-Reiter neu zum Leihen und Kaufen.
- **🛋 Raum:** Heranfahren jetzt auch an Regal und Fernseher.
- **📡 Ohne Netz:** Gemerkte und gesehene Titel zeigen, was auf dem Handy liegt. Kommt das Netz zurück, lädt das Fenster nach.
- **Behoben (fremde Prüfung):** gemerkte Filter und Suche in Worten kennen Land und „fertig erzählt“, beides gilt auch bei „nur gesehene“ und Merkmalen, Würfel mit Land, Titel-Universum bei sehr vielen Titeln, Zurück aus der Spielzeugkiste, Verlustfilme in der Tafel, unlesbare dunkle Schriftzüge.
- **📺 Staffeln im Vergleich:** Säule je Staffel, beste gelb. Staffel antippen zeigt den Text. Regie und Drehbuch je Folge in Heatmap, Kurve und „Was bisher geschah“.
- **👤 Personen:** Alter, Todestag und andere Namen.
- **✒ Titel-Fenster:** echter Schriftzug statt Titel (abschaltbar), Werbespruch, Gründe für die FSK, gesprochene Sprachen unter „Mehr“, Text zur Filmreihe.
- **🎬 Genre-Animationen:** Lasso (Western, im Wechsel mit der Saloontür), Dia-Abend (Doku) und Puzzle (Mystery), je mit Linie unter der Filterleiste.
- **🎞 Zeichen beim Film:** Szene nach dem Abspann (grau, wenn keine eingetragen ist) und wahre Geschichte. Abschaltbar in ⚙.
- **📺 Abo-Check:** Dienstauswahl mit Suche und Logos. HBO Max und andere bekannte Dienste stehen oben, vorher schnitt die Liste nach 45 Diensten ab. Im Optimierer holt + jeden Dienst dazu.
- **🔔 Glocke** wird beim Klingeln kurz gelb. **🖼 Lieblingsbild** im Raum hängt höher und vor der Pflanze.
- **⚡ Tempo:** Die Posterwand sortiert und zoomt auch mit vielen Titeln fast sofort. Filmfäden öffnen ab dem zweiten Mal ohne Wartezeit.
- **📡 Ohne Netz:** Die App sagt klarer, was trotzdem geht. Das Titel-Universum verliert dabei keine Verbindungen mehr.
- **🧸 Spielzeugkiste im Raum:** 24 Spielsachen, jedes führt in seinen Bereich. Lieblinge kommen auf Fensterbank, Rechner oder Schreibtisch.
- **🛋 Inventar unter dem Raum:** großer oder kleiner Fernseher, Schrank oder Wandregal. Kiste, Glas und Polaroids lassen sich wegräumen.
- **🫙 Einmachglas** mit deinen Titelbildern (Gefühls-Haufen) und **Polaroids** über dem Fenster (Erinnerungswand).
- **🔍 Näher heran:** Der Knopf unten rechts fährt an Schreibtisch und Fenster.
- **🎭 Drei neue Genre-Animationen:** Drama (jemand malt eine Sonne auf die beschlagene Scheibe), Familie (das Titelbild wird zum Papierflieger) und Animation (erst Bleistift, dann Farbe).
- **👋 Leichterer Einstieg für Neue:** Willkommen ohne Scrollen, mit Weg zur Anleitung. Auf dem iPhone steht, was zuerst kommt.
- **🔑 Schlüssel eintragen verzeiht mehr:** Mitkopiertes fällt weg, der große Knopf unten prüft direkt, und bei einem Fehler steht da, was hilft.
- ⓘ Symbole erklärt Reiter und Farbstreifen.
- **Behoben:** Auf dem Knopf „Abo-Tagebuch“ stand Programmtext, und langes Drücken brach auf Knöpfen mit gezeichneten Zeichen ab.
- **♀ Frauen am Werk:** Neben den Bewertungen zeigen drei Punkte, ob Regie, Drehbuch und Hauptrolle von einer Frau kommen. Voll heißt ja, Ring heißt nein, gestrichelt heißt nicht eingetragen. Antippen nennt die Namen. Abschaltbar in ⚙ beim Titel-Fenster.
- **🏙 Lebenswerk:** Im Personen-Fenster stehen alle Titel als Häuserzeile nach Jahren, in Farben für Genres oder Rollen. Was du gesehen hast, leuchtet.
- **🖼 Bilder zur Filmreihe:** im Reiter „Reihe“ und zur Auswahl für Sammelkarten und Polaroids.
- **📚 Filmreihe als Tafel** (umschaltbar auf Bergtour): Bewertung, Länge, Kosten und Einnahmen aller Teile, dazu, wie viele Stunden dir noch fehlen.
- **🗺 Entdeckungspfad:** Namen überdecken sich nicht mehr.
- **✏ Zeichen statt Emojis:** auch in Hauptleiste, Listen, Personen, Sammelkarten und Studios.
- **📳 Vibration mit Bedeutung:** Gemerkt, Gesehen, Serie geschafft, neuer Erfolg, Rückgängig, Gelöscht und „Nichts gefunden“ haben je ein eigenes Muster. In ⚙ unter „Muster fühlen“ lassen sie sich einzeln ausprobieren.
- **🧵 Staffel-Fäden ohne Verraten:** Bei einer angefangenen Serie enden die Fäden bei der Staffel, in der du gerade bist. „Rest zeigen“ holt die übrigen dazu.

## v4.73 – Nachtlauf: Staffel-Fäden, Gefühls-Haufen im Wald, Schatzkarte
- **🧵 Staffel-Fäden:** Lange Serien Staffel für Staffel, z. B. Navy CIS oder Doctor Who. Jede Person ist ein Faden, je dicker, desto mehr Folgen. Man sieht sofort, wer wann kommt und geht. Unter „Wann dabei?“ und Filmfäden → Beispiele.
- **🫙 Gefühls-Haufen im Wald:** Gläser, Deckel und Schnur wirken echt, Efeu und Farne sind matt und natürlich gezeichnet. Vier Gläser hängen vorn, weitere kleiner und dunkler dahinter, alle antippbar. Unten lässt sich auf ein altes Holzregal umschalten.
- **📌 Erinnerungswand:** Bilder rasten beim Schieben leicht aneinander ein. Abgenommenes landet mit deinen Worten auf einem Stapel unten links (auch hinziehen geht) und lässt sich wieder aufhängen. Gelöscht wird nur dort, mit Nachfrage.
- **🎲 Was schau ich heute?** Die Uhr lässt sich drehen und antippen, in Schritten von 5 Minuten mit leichtem Vibrieren. Unter jedem Titel steht die Laufzeit, bei „bis …“ das Ende. Zu lange Titel kommen jetzt auch bei den festen Zeiten nicht mehr.
- **🐉 Gäste im Nebel:** Manchmal fliegt beim Antippen einer Lücke eine Figur aus dem Genre vorbei und zieht eine Schneise. Häufigkeit in ⚙ → Genre-Animationen. Die Farben der Karte sind jetzt die Genre-Farben der App.
- **🎭 Genre-Animationen:** Abenteuer mit natürlichen Blättern und Farnen, dazu im Wechsel eine alte Landkarte. Ihr roter Weg folgt dem Pfad um den Wald, verschwindet in einer Höhle und kommt hinter dem Berg am X heraus. Musik wechselt zwischen Schallplatte und Klangbild.
- **🎬 Titel-Fenster:** Knöpfe mit kleinen Bildern (in ⚙ auf schlicht umstellbar). Unter „Mehr“ neu: Leute hinter der Kamera, Folgenlängen je Staffel.
- **✏ Zeichen statt Emojis:** Überschriften, Knöpfe und Menüs der Fenster tragen gezeichnete Zeichen in deiner Farbe. Einstellungen, Würfel und Genres bleiben.
- **✨ Kleineres:** Schnellauswahl beim Start mit gezeichneten Zeichen, ⓘ-Zeichen bewegen sich beim Aufklappen, gemaltes Kreuz am Filmabend-Rad, Filmwelt steht in der Statistik über dem Seh-Jahr.
- **🎲 Würfel-Menü neu gestaltet:** ruhige Liste mit gezeichneten Zeichen und kleinen Bildern der jeweiligen Funktion statt bunter Knöpfe. Bunt bleibt nur die Farbsuche. Die Akzentfarbe färbt mit.
- **🫙 Gefühls-Haufen neu gestaltet:** Deine Haufen hängen als Einmachgläser an einer Lichterkette, mit den Titelbildern als Murmeln. Antippen öffnet sie. Im Haufen ist das große Glas weg, zwei Nachbargläser wechseln direkt.
- **📌 Erinnerungswand:** Polaroids von Titeln, die dir etwas bedeuten, mit Poster, Szenenbild oder Buchcover und eigenen Worten. Frei verschiebbar. Aufhängen: lange auf ein Titelbild drücken → „Zu meinen Erinnerungen“.
- **📊 Statistik neu geordnet:** fast halb so lang, gezeichnete Zeichen, alles in deiner Akzentfarbe. Das ganze Seh-Jahr ist auf einmal zu sehen, mit den Titeln je Monat. „Dein Geschmack“ zeigt Genres als Balken mit Anzahl und Schnitt, das Netz kommt auf Knopfdruck.
- **ⓘ So funktioniert's:** ruhige Liste mit kurzer Erklärung je Bereich. Die offene Überschrift bleibt oben stehen und klappt wieder zu.
- **🎡 Filmabend-Rad ruhiger:** nur noch deine Akzentfarbe, ganze Poster, Titel zweizeilig. Der Gewinner leuchtet, der Rest tritt zurück.
- **🗺 Nebelkarte schlichter:** jede Reihe ist eine durchgehende Bahn, je heller, desto mehr gesehen. Der Reihenname leuchtet beim Antippen.
- **🌫 Szenen-Strom „Einzeln“:** feste Leiste am Daumen mit Merken, Titel zeigen und Gesehen. Bild halten zeigt den Titel, noch einmal halten öffnet ihn, in beiden Ansichten. Der Zurück-Knopf lag unsichtbar hinter dem Bild, behoben.
- **🔧 Behoben:** Wer die Filmfäden ohne Daten oder während des Ladens schloss, behielt ein leeres Fenster vor der App. Das Filmabend-Rad blieb hängen, wenn man während der Drehung die Felder änderte. Der Zeitstrahl nannte manchmal ein starkes Jahrzehnt als Lücke. Abgebrochenes „Auf einen Gefühls-Haufen“ legte den Titel später doch noch ab.
- **🎬 Titel-Fenster aufgeräumt:** Gezeichnete Zeichen statt Emojis in den Reitern, auf allen Knöpfen und in den aufklappbaren Zeilen. Die Reiter sind vier gleich große Flächen, der offene geht in den Bereich darunter über.
- **📊 Reiter Mehr:** Kosten und Kinokasse als Balken (grün gelohnt, gelb knapp, rot Verlust, grau ohne Urteil bei wenigen Kinos oder solange der Film läuft). Neu „Vom Kino nach Hause“: nach wie vielen Tagen es ihn digital und auf Blu-ray gab.
- **🗺 Nebelkarte:** Der Nebel liegt wieder als geschlossene Decke auf den Lücken. Vorher bestand er aus Klecksen und war am Rand abgeschnitten.
- **🧭 Stimmungs-Kompass:** Wer erneut auf die Scheibe drückt, sieht erst wieder die Wörter. Die Titel kommen nach dem Loslassen.
- **❓ Kennst du das?** Beim Wischen zeigt ein gestrichelter Rahmen, ab wo die Karte wegfliegt. 🌠 Universen starten schneller: erst deine 40 liebsten Titel, der Rest nur bei Bedarf.
- **🎲 Fenster unter dem Würfel:** gezeichnete Zeichen vor den Überschriften statt Emojis. Bei Zufall steckt „Gewürfelt wird aus“ hinter ⓘ (gelb, wenn deine Auswahl eingeschränkt ist). Farbsuche und Unsichtbare Handschrift haben schlichtere Knöpfe.
- **🏁 Abo-Endspurt:** Im Abo-Tagebuch zeigt jeder laufende Dienst, was von Gemerktem und Angefangenem nur dort läuft. Mit Enddatum steht dabei, was du bis dahin schaffst, ohne Enddatum, wie viele Tage es dauert. Stunden am Tag wählbar.
- **🕙 „Bis wann?“ bei Zufall:** Neben den Dauern gibt es „bis …“ mit Uhrzeit. Es kommen nur Titel, die bis dahin zu Ende sind, mit „fertig um …“.
- **🌍 Plakate aus anderen Ländern:** Poster oder Banner antippen → „Andere Länder“. Je Sprache das beliebteste Plakat, zuerst Deutsch und das Original. Der Knopf kommt ab fünf Sprachen.
- **🎭 Vier neue Genre-Animationen:** Komödie (der Vorhang klemmt), Abenteuer (durchs Dickicht, nur Filme), Krieg und Historie (eine Buchseite wendet sich), Musik (Schallplatte). Sie kommen, wenn keines der sechs bisherigen Genres dabei ist.
- **🖋 Unsichtbare Handschrift:** Wer kein Foto hat, bekommt ein neutrales Bild mit dem Werkzeug des Fachs (Kamera, Noten, Drehbuch, Schere). Es bleibt immer gleich.
- **🎲 Zufall:** Zwei schnelle Würfe hintereinander kommen sich nicht mehr in die Quere.
- **📔 Abo-Tagebuch:** Schreibt von selbst mit, welchen Bezahldienst du wann hattest, sobald du ihn in ⚙ an- oder abwählst. Dazu, was du in der Zeit dort geschaut hast, eine Notiz und „gelohnt? 👍 😐 👎“. Früheres lässt sich nachtragen, bei Probezeiten erinnert die App zwei Tage vor dem Ende. Zu finden in ⚙ → Meine Dienste und in der Statistik.
- **📼 Wann lief was?** Zweite Seite im Abo-Tagebuch: gemerkte und angefangene Titel, seit wann und bis wann sie bei welchem Dienst liefen, mit „Nicht mehr da“, „Bald weg“ und „Nur kurz da“. Unscheinbar steht dasselbe im Titel-Fenster ganz unten unter „Mehr“. Kostet keine Abfragen.
- **🎬 Seh-Kalender:** Vergangene Tage zeigen das Poster des Geschauten, mehrere als Stapel mit Zahl. Darunter „Geschaut in diesem Monat“ mit Folgen und Sternen. Schalter „👁 Geschautes zeigen“. Nachgetragenes ohne Datum fehlt.
- **👁 „Geschaut?“:** Wer aus der App zum Streamingdienst geht und nach etwa 70 % der Laufzeit zurückkommt, wird einmal gefragt (Film: gesehen, Serie: nächste Folge abhaken, beides mit ↶). Nach zwölf Stunden vergessen, abschaltbar.
- **🏆 Vom Sieger direkt los:** Film-Duell und Filmabend-Rad zeigen beim Ergebnis bis zu drei eigene Dienste zum Antippen. Was in 14 Tagen verschwindet, belegt bis zu zwei Plätze sicher (braucht den Schlüssel für „Läuft bald aus“).
- **✎ Zettel-Suche:** Die Suche in Merkliste und Gesehen findet auch „Warum gemerkt?“.
- **🕛 „Heute“ nach Mitternacht:** Zwischen 0 und 1 Uhr (im Sommer 2 Uhr) nahm die App noch das Datum vom Vortag. Behoben.
- **👣 Wie viele Schritte:** Start und Ziel dürfen auch 🌍 Filmwelten sein, z. B. Marvel, Star Wars oder jede Filmreihe. Alle Titel einer Welt zählen dabei als ein Punkt.
- **🪢 Filmfäden:** „Andere Leute“ bringt nicht mehr ständig dieselbe Filmreihe, höchstens zwei Leute aus einem Universum, schon Gezeigtes tritt zurück. Neu daneben: „✨ Ganz neu“ tauscht alle sechs.
- **🧵 Entdeckungspfad:** Lange drücken, nochmal antippen und der Knopf unten öffnen jetzt auch Merkmale (alle Titel dazu, mit „🔎 In der Suche eingrenzen“), Filmreihen (Titel, Reiter Reihe, gleich an der richtigen Stelle), Studios und Sender. Bilder und Namen verdecken sich nicht mehr, auch bei vollem Kreis.
- **🕰 Zeitstrahl:** 59 Angaben berichtigt und 40 bekannte Titel ergänzt, jeweils mit Beleg (`daten/zeitstrahl_hand.json`). Die Handliste gewinnt auch bei jedem Neubau der Daten.

## v4.72 – Der Computer im Raum führt ein Eigenleben
- **⌨ Der Computer ist kaputt:** Nach 8 bis 12 Mal Umschalten streikt der Bildschirm. Dein Begleiter versucht es und gibt auf. Tippst du auf die leuchtende Tastatur, öffnet sich eine kleine Befehlszeile mit sechs Schritten (`ls`, `cat`, `cd`, `ls -a`, `mv`, `reboot`), per Knopf oder selbst getippt. Der Bildschirm bleibt kaputt, bis du ihn reparierst. Alles nur nachgemacht.
- **🏆 Hackerman:** neuer geheimer Erfolg, das Fundstück steht auf dem Schreibtisch. Danach öffnet die Tastatur die Befehlszeile jederzeit.
- **🌀 App in der App:** Höchstens einmal am Tag läuft auf dem Bildschirm von selbst der Streamingfilter in Pixel-Optik. Begleiter und Katze wundern sich, Antippen holt ihn groß heran. Meist endet es mit einem Fehler, selten mit einem Wurmloch, das den Raum verschluckt. Raus und wieder rein, und alles ist wieder da.

## v4.71 – Staffel-Erinnerung fragt von selbst
- **🔔 Neue Staffeln:** Merkst du eine Serie oder gibst ihr ⭐/❤, fragt die App einmal: „An neue Staffeln erinnern?“ Bei Ja kommt die Handy-Erlaubnis. Höchstens zweimal, mindestens eine Woche Abstand, nur in der installierten App.
- **▤ Zeitstrahl-Reihen:** Statt „Quelle: Wikidata“ unter jedem Werk steht ein Sternchen, die Quellen klappen unten einmal auf.
- 💬 README und Anleitung zeigen mit Bild, wo du Feedback geben kannst.
- 🔑 Neuer Einstieg in der Anleitung zum Durchklicken: wozu der Schlüssel da ist, warum jeder einen eigenen braucht, mit kleiner Übung zum Kopieren und Einfügen.

## v4.70 – Popcorn-Knopf
- **🍿 Filmfäden:** Kinofilme sind keine eigene Auswahl mehr, sondern ein Knopf links daneben. Er passt zu „Gesehene“, „Gemerkte“, „Dienste“ und „Alle“ und ist bei den eigenen Fäden an. Beispiele zeigen zuerst nur ihre Reihe.
- **🌫 Szenen-Strom:** „Vorbeiziehen“ ist die Voreinstellung.
- Der App-Titel oben links lässt sich nicht mehr als Text markieren.

## v4.69 – Zeitstrahl ohne Leere, Einstellungen aufgeräumt
- **🕰 Zeitstrahl, Lücken:** Zeiten ohne Titel sind höchstens eine halbe Handybreite lang, in der Liste eine Zeile. Die Jahreszahl läuft darin im Zeitraffer durch, und nichts bleibt in einer Lücke stehen.
- **📳 Zeitstrahl, Vibration:** Ein kurzes Tak bei jedem Zeitraum mit Titeln, bei vollen etwas kräftiger. Knopf oben neben 〰.
- **🛡 Inhalts-Ampel:** Beispielposter zeigen bei jeder Auswahl, welche Titel ein Gesicht bekommen und was bei Locker, Mittel und Streng gemeldet wird. Statt der Kosten steht dort klein, wie viele Abfragen anfallen.
- **🔑 Zugänge:** Verlauf der letzten 35 Tage auch bei TMDB und Rotten Tomatoes (zählt ab dieser Version). „Läuft bald aus“ heißt jetzt „📡 Streaming Availability (⏳ läuft bald aus)“.
- **🎲 Würfel-Menü & Entdecken:** Die früheren Experimente liegen unter 👆 Bedienung.
- **🎬 Titel-Fenster:** „Namen unter den Diensten“ und „Websuche mit“ stehen oben und sind erklärt.
- **🌲 Startbild & Saison:** Übersicht ist ab Werk das Startbild. „📅 Aktuelle Saison“ ist vorgewählt, die Zeiten stecken hinter ⓘ.
- **🪄 Animationen:** Was im Kindermodus an ist, steht zusammen ganz oben.
- Behoben: Beim Runterziehen erschien neben den Augen ein gelbes Feld „Zu den Titeln springen“.

## v4.68 – Zeitstrahl mit langen Balken
- **🕰 Zeitstrahl, Reihen:** 67 Filmreihen, Universen und Buchreihen als Balken zum Vergleichen. Dune und Star Trek sind oben angeheftet (📌 änderbar). Die Achse ist gerafft: unser Jahrhundert bleibt groß, das Jahr 10.191 passt trotzdem hin. Antippen zeigt die einzelnen Titel mit Quelle.
- **🕰 Suche und Scrollen:** 🔍 findet auch Reihen und fährt zum Balken. Beim Springen laden die Bilder am Ziel zuerst. Die Liste zeichnet weniger auf einmal und scrollt ruhiger.
- **🕰 Angaben ohne Gewähr:** Hinweis unter dem Titel, „Fehler melden“ unter ⓘ.
- **🪢 Filmfäden:** Auge links oben am Poster: offen heißt gesehen, Antippen wechselt (mit ↶). Neue Auswahl „🍿 Kino“: was von diesen Leuten gerade läuft oder bald kommt.
- **📼 Dienste:** Mit dem Schlüssel für Ablaufdaten schreibt die App mit, seit wann und bis wann ein gemerkter Titel wo läuft. Kostet keine Abfrage extra. Eine Ansicht dazu kommt später.

## v4.67 – Filmfäden für alle, Zeitstrahl und Kompass
- **🪢 Filmfäden, Beispiele:** 14 fertige Bilder (Star Wars, Marvel, Harry Potter, Star Trek, Nolan …), dazu jede Filmreihe über die Suche. 📌 merkt eigene Bilder (kommen mit in die Sicherung).
- **🪢 Austauschen:** alle Leute statt zwölf, getrennt nach „Trifft die anderen“ und „Ohne Treffpunkt“, Suche nach Name oder Titel. „🧵 Passende Leute dazu“ baut das Bild um eine Person neu auf.
- **🪢 Welche Titel:** Gesehene, Gemerkte, dazu was auf deinen Diensten läuft oder die bekanntesten Titel dieser Leute.
- **🕰 Zeitstrahl:** Die Liste zeigt alle Titel, Jahrhunderte ohne Titel bleiben als Lücke sichtbar, oben ein Maßstab mit gleich breiten Jahren. 🔍 fährt vom Anfang bis zum Ende eines Titels. 〰 zeigt farbige Linien für Titel mit mehreren Zeiten (Standard aus). ⓘ erklärt die Herkunft der Daten.
- **🧭 Stimmungs-Kompass:** rundes Kompassblatt mit Nadel, ohne Emojis, nichts springt mehr, Titel erscheinen als Welle.
- **💡 Raum:** Das Licht der Stehlampe passt zur Größe der Pflanze.

## v4.66 – Urwald im Raum
- **🌴 Pflanze:** fünf neue Stufen bei 90, 150, 260, 460 und 800 Punkten, von „größer als das Fenster“ bis Urwald, zu allen Tageszeiten. Lange drücken: erreichte Stufe wählen, normal weiterwachsen lassen oder neu einpflanzen. Alles im Raum bleibt antippbar.
- **🔍 Raum schärfer:** Zimmer und Pflanze in doppelter Auflösung. Das 3D-Modell liegt in `tools/raum3d/`.
- **🌊 Szenen-Strom:** beim Vorbeiziehen Neues, Gemerkte oder Gesehene. Gemerkte lange drücken wählt die Listen.
- **🎡 Filmabend-Rad:** Haken „selbst drehen“ (Standard aus), dreht erst ab deutlichem Schwung. Es verschiebt sich nicht mehr seitlich.
- **🌌 Titel-Universum:** Gruppen heißen nach Filmreihe oder Universum. Namen oben verschwinden beim Schieben und Zoomen, „👤 Namen“ holt sie zurück. Beschriftung flackert nicht mehr.
- **💬 Feedback:** Das Formular bekommt die App-Version über den Link und trägt sie sichtbar ein, sonst nichts.

## v4.65 – Gastauftritte und mehr unter dem Würfel
- **🎭 Wie viele Schritte:** Schalter „Gastauftritte mitzählen“ (Standard aus) nimmt bei Start und Ziel auch kleine Rollen dazu. An Serien steht „in 1 Folge ›“, Antippen zeigt welche.
- **🎲 Unter dem Würfel:** Filmfäden, Schritte und „Kennst du das?“ als kleine Kacheln.
- **🧵 Filmfäden:** höchstens zwei Leute aus derselben Filmreihe als Vorauswahl, dazu „🔀 Andere Leute“ und „⇄ Person austauschen“.
- **🖋 Unsichtbare Handschrift:** geschrieben wird erst, wenn die Karte zu sehen ist. Der Reiter „Buch“ heißt „Drehbuch“.

## v4.64 – Kategorie-Leiste und Feinschliff
- **🔖 Gemerkte Filter:** 1× grün, 2× rot (schließt seine Kategorien und Dienste aus), 3× aus. Frei gewählte Kategorien bleiben daneben an. Langes Drücken: umbenennen oder löschen.
- **↔ Reihenfolge der Kategorien:** lange drücken → links, rechts oder alle ordnen. In ⚙ zusätzlich ⤒ für ganz nach vorn. Aktive stehen immer links.
- **🎞 Titel-Fenster:** „Ähnliche Titel“ klappt wieder zu. Die Seite hinter einem Fenster scrollt nicht mehr mit.
- **📖 Vorlage:** Buch, Manga und Comic im selben Rahmen wie die anderen Bereiche, mit Sprung aus dem Reiter „Reihe“.
- **🎯 Ensemble-Radar:** wieder alle Köpfe auf vier Ringen, ohne Reihen darunter. Abstand zur Mitte = wie gut du sie kennst. Nichts überdeckt sich mehr.
- **🛋 Raum:** Bildschirme schimmern und die Konsole wackelt, bis man sie angetippt hat. Der Begleiter klopft den Fernseher um.
- **Ruhiger:** kein Zwischenbild mehr unter 🎲. Fotoblende nur beim Öffnen des großen Titelbilds.
- **🛡 „ohne rote Ampel“** heißt der Suchfilter jetzt. Langes Drücken erklärt alle Knöpfe dieser Reihe.
- **Behoben:** Kategorie-Knopf schrumpfte beim Wechsel auf Rot, Text im Szenen-Strom ließ sich markieren.

## v4.63 – Titel-Fenster mit Reitern, Raum und Filmfäden
- **🎞 Titel-Fenster:** vier Reiter unter den Diensten: 🧭 Entdecken, 📚 Reihe (bei Serien 📺 Staffeln), 🏷 Inhalt, ℹ️ Mehr. Der zuletzt gewählte Reiter bleibt gemerkt, laufende Serien öffnen bei Staffeln.
- **🧵 Filmfäden** (Statistik): sechs deiner Leute als farbige Fäden durch deine Titel, nach Filmjahr oder deinem Weg.
- **🌌 Titel-Universum, 🎯 Ensemble-Radar, 🪐 Serien-Galaxie:** neu gestaltet, Regie zählt mit, alles passt ins Bild.
- **🛋 Raum:** Begleiter laufen und drehen sich, 🎲 Würfelkatze, 🎮 Spielkonsole, der Raum wächst mit (Schalter „Alles zeigen“).
- **🏆 Erfolge** in fünf Stufen. Nur angesehene leere Fenster zählen nicht mehr.
- **🗂 Decks weitergeben:** über das Teilen-Menü oder als Datei, einlesen mit Vorschau.
- **⚔️ Duell und Rad:** „1 von 2 Titeln gemerkt“ und „Mit Vorschlägen auffüllen“.
- **Leere Listen** überall mit Bild, Satz und Knopf. **👀 Umschauen** startet mit gefüllter Beispiel-Welt.
- **⚙ Dienste:** eigene stehen oben. „nur meine Dienste“ heißt überall gleich. Studio-Logos behalten ihre Farben.
- **🔋 Akku:** Sammelkarten und Universum rechnen deutlich weniger.
- **Behoben:** viele kleine Fehler, zum Beispiel verdeckte Bewertungen, abgeschnittene Planeten und falsch getrennte Wörter.
- **💬 Feedback:** kurzes Formular (Tally) in der Fußzeile und in ⓘ.
- **README** neu, mit bewegten Bildern. Interaktive Anleitung kennt die Reiter.

## v4.62 – Aufgeräumt nach der Design-Prüfung
- **✕ Listen-Suche:** Neben der Suche in Merkliste und Gesehen steht ein ✕ statt 🔧. Mehrere Titel bearbeiten: Titel lange drücken → „☑ Mehrere auswählen“.
- **👋 Fragen:** neuer Schritt „Emojis oder Wörter?“. „Schnell etwas finden“ und „Merken und bewerten“ wirken jetzt auch. Am Ende: Übersicht, ↶ Zurücknehmen und langes Drücken zum Üben.
- **🎨 Aussehen aufgeteilt:** Farbe & App-Symbol, Animationen, Startbild & Saison, Kindermodus, Personen ohne Foto, Sammelkarten. Der Stimmungs-Filter steht jetzt bei „Merkliste & Gesehen“.
- **Gleiche Namen:** Umfang „Einfach / Alles“, Bewegung „Ruhig / Verspielt“. „Übersichtlich-Modus“ heißt „Namen unter den Emoji-Reitern“.
- **Statuszeile:** „auf 4 Diensten“ statt aller Namen, Antippen nennt sie.
- **Behoben:** leerer Kasten „Weiter entdecken“ bei „Einfach“, helle Zahlenfelder im ★-Menü, „Jetzt Sterne vergeben“ blieb stehen, „1 aktive Tage“, zu langes Band auf dem Poster, „keine großen Lücken“ trotz leerer Jahrzehnte, Einstellungs-Suche findet „Lichterkette“, Hintergrund-Prüfung erkennt die offene App auch direkt nach dem ersten Start.

## v4.61 – Angepinnte Studios, schönere Filmwelt
- **📌 Angepinnte Studios:** Gehört ein Titel zu einem angepinnten Studio oder Sender, hängt es als Schild mit rotem Pin unter dem Poster (höchstens zwei). Antippen öffnet das Studio. Aus: ⚙ → 👆 Bedienung → 🎬 Titel-Fenster.
- **🌍 Filmwelt:** Länder als Knöpfe. Land antippen, auf der Karte oder als Knopf, zeigt die eigenen Titel als Poster.
- **🪐 Serien-Galaxie:** Passt der Merkliste-Filter auf keine angefangene Serie oder ist alles fertig geschaut, sieht man trotzdem Serien. Ladezähler und „Nochmal“ bei Ladefehlern.
- **🐶 Does the Dog Die:** Der alte Suchlink landete auf der Startseite. Jetzt direkt zum Titel (Nummer aus Wikidata), sonst Websuche nur auf dieser Seite mit englischem Titel. Dazu ein Hinweis, falls dort nichts steht.
- **🖋 Unsichtbare Handschrift** auch unter 🎲.
- **🐸 Frosch** in Staffeln & Folgen: langsamer und an der richtigen Stelle.
- **⭐ Wortwahl:** „An neue Staffel erinnern“ statt „melden“.
- **👀 Umschauen:** Der Reiter 🏢 Studios hängt nicht mehr und zeigt erfundene Studios.

## v4.60 – Passende Merkmale und gemerkte Nutzerlisten
- **⚗️ Alchemie, Selbst wählen:** Nach dem ersten Merkmal werden alle Merkmale, die nicht dazu passen, sofort grau. Passende sind umrandet und tragen die Zahl der Titel. Die Zahlen vor der Auswahl bleiben als Übersicht.
- **📋 Nutzerlisten merken:** In „Was kommt darin vor?“ eine Liste lange drücken. Gemerkte Listen stehen in der Merkliste unter „📋 Nutzerlisten“, öffnen sich in einem eigenen Fenster und sind in der Sicherung enthalten.

## v4.59 – Aufgeräumte Kopfzeile
- **🎬 Kino und 🏢 Studios:** Die leere Zeile unter den Reitern ist weg, der Inhalt rückt nach oben.
- **Reiter oben** verrutschen nicht mehr um ein paar Pixel nach oben und werden nicht mehr abgeschnitten. Gleiches gilt für Kategorien, Sortierung und Dienste.
- **ⓘ aufgeräumt:** 7 statt 11 Bereiche. „Alles auf einen Blick“ ist in elf Themen sortiert und durchsuchbar, veraltete Fundorte und Hinweise sind berichtigt. Reiter, Tipps, Abfragen und Daten sind zusammengelegt.

## v4.58 – Neue Staffeln, auch wenn die App zu ist
- **🌙 Neue Staffeln im Hintergrund:** Android weckt die installierte App höchstens etwa einmal am Tag kurz auf. Gibt es bei einer ⭐/❤ Serie eine neue Staffel, kommt eine Mitteilung. Ein- und ausschalten in ⚙ → 🔔 Benachrichtigungen, mit „Jetzt testen“ und der Zeit der letzten Prüfung. Ohne Server: Die Liste bleibt auf dem Gerät, gefragt wird nur TMDB. Nichts wird doppelt gemeldet.
- **🔔 Mitteilung antippen** öffnet jetzt gleich den Titel.
- **📊 Abfragen für „Läuft bald aus“:** Zähler je Tag, 40 Tage lang, auch ohne Entwicklermodus. Monatsstand und Verlauf über 35 Tage in ⚙ → 🔑 und im Entwickler-Fenster, dort auch wofür.

## v4.57 – Läuft bald aus, Suche in Worten
- **⏳ Läuft bald aus:** Die App warnt, bevor ein gemerkter oder angefangener Titel deinen Dienst verlässt: in der Merkliste (eigener Filter, was zuerst geht, steht oben), im Titel-Fenster und unter 🔔. Dafür braucht es einen kostenlosen Schlüssel für die Streaming Availability API by Movie of the Night. Anleitung in ⚙ → 🔑 Zugänge und unter ⓘ, Dauer etwa 2 Minuten.
- **🪄 Suche in Worten:** Unter 🔍 versteht die App Sätze wie „Krimi nach 2015 unter 2 Stunden“, „lustige Filme aus den 90ern“ oder „koreanische Serien ohne Horror“ und stellt die Filter ein. Feste Wortregeln, alles bleibt auf dem Gerät. ↶ stellt die alten Filter wieder her.
- **🙈 Nicht mein Ding:** Kategorien und Arten wie Superhelden, Musicals oder Zombies wählen, die nie mehr vorgeschlagen werden. Gezielte Suche, Personen und eigene Listen bleiben unberührt. ⚙ → 📺 Dienste & Inhalte.

## v4.56 – Merkmale mischen und merken
- **⚗️ Alchemie mit Merkmalen:** „🏷 Merkmale mischen“ kreuzt die Themen beider Titel. „🎛 Selbst wählen“ zeigt Genres, Handlung, Stimmung, Machart und Hinweise unter beiden Titeln. Die Zahl an jedem Merkmal sagt vorher, wie viel passt, Grau passt zu nichts.
- **★ Merkmale merken:** lange auf ein Merkmal drücken. Der Stern erscheint überall, wo es vorkommt, und alle stehen unter 🔍.
- **📚 Bücher öffnen:** In der Bücherwand und im Titel-Fenster gibt es Websuche, „Kaufen oder leihen“ und Wikipedia. Auch einzelne Bände lassen sich antippen.
- **📺 Dienste aufgeräumt:** Im Titel-Fenster stehen die Logos enger, darunter nur ein kurzer Name. In ⚙ → Titel-Fenster geht auch „nur Logos“ oder der ganze Name. Die Textzeile darüber ist weg.
- **📺 In welcher Folge?** Bei Personen lässt sich „3 von 110 Folgen“ jetzt auch bei Regie, Drehbuch und Co. antippen.
- **🔎 Suchmaschine wählbar:** Google, DuckDuckGo, Ecosia, Startpage, Qwant oder Brave (⚙ → Titel-Fenster).
- **🧭 Weiter entdecken** ist aufgeklappt, abschaltbar in ⚙. **🌍 Titel woanders** zeigt zuerst nur Deutsch und Englisch.

## v4.55 – Bücherwand
- **📚 Bücher in der Poster-Wand:** In Merkliste oder Gesehen auf 🖼, dann rechts auf 📚. Statt der Poster stehen dort die Bücher, Comics und Mangas hinter deinen Titeln, mit dem Film klein in der Ecke. Sortiert nach Titel, Autor oder Filmjahr. Ohne Cover zeichnet die App einen Buchdeckel. Abschaltbar in ⚙.

## v4.54 – Aufgeräumt nach der Prüfung
- **Nichts geht verloren:** Zwei offene Fenster gleichen sich ab. Bei vollem Speicher erscheint eine rote Meldung mit „Jetzt sichern“. Eine Sicherung wird ganz geladen oder gar nicht.
- **👁 und Sterne:** Zurückgenommenes „gesehen“ stellt Sterne und Datum wieder her (60 Tage). Stern-Änderungen haben ein ↶. Das Gesehen-Datum ist änderbar.
- **🔧 Mehrere auf einmal:** Titel antippen, dann Gesehen, In Liste, ❤ oder 🗑. Ein ↶ macht alles rückgängig.
- **Stelle merken:** Zurück landet dort, wo du warst, auch bei Personen und „Ähnliche“. Nach dem Neuladen (bis 30 Minuten) geht es an derselben Stelle weiter.
- **Folgen:** Haken rutschen nicht mehr unter dem Finger weg, „Alle davor auch“ steht in der Meldung.
- **Suche:** Zeigt, wenn der Treffer nur bei „Serien“ oder „Filme“ liegt. Offline heißt es ehrlich „Du bist offline“.
- **Einrichten:** „Einfach“ oder „Alles zeigen“ zur Wahl, beliebte Dienste zuerst.
- **Kindermodus** sagt klar, dass er nur das Aussehen ändert, mit Knopf „bis FSK 6“.
- **Aussehen:** Entdecken-Knöpfe im Titel-Fenster eingeklappt, größere Tippflächen, lesbarere Schalter, kürzere Texte im 🎲-Menü.
- **🕰 Zeitstrahl** (🎲): rund 4400 Titel nach der Zeit, in der sie spielen. Quer mit großem Bild oder als Liste mit Leiste am rechten Rand. Daten: Wikidata.
- **🎧 Märchen anhören:** rund 50 Märchen von Grimm, Andersen und Hauff, von Hand ausgesucht. Erscheint bei „Kinder“ oder „Familie“ über den Titeln. Merkt sich die Stelle und hört auf Wunsch nach einem Märchen auf. Aufnahmen: LibriVox.
- **🎓 Anleitung zum Ausprobieren:** die echte App mit Beispieldaten, Schritt für Schritt, mit fünf Anlässen. Geht auch ohne Schlüssel.
- **👀 Umschauen ohne Schlüssel:** eine kleine Beispiel-Welt mit erfundenen Titeln und gezeichneten Bildern. Nichts verlässt das Gerät, nichts wird gespeichert.
- **🃏 Sammelkarten:** Titel-Schriftzug im Bild, wenn das Bild keinen eigenen Titel hat (⚙, im Stil „Clean“ aus). Originaltitel auf der Rückseite, wenn er anders lautet.
- **📱 Quer gehalten** ist der Kopfbereich weniger als halb so hoch. Titel-Fenster, Einstellungen und Zeitstrahl passen quer ebenfalls ins Bild.
- **⌨ Tastatur am Laptop:** Titel öffnen, bewerten und schließen ohne Maus, dazu „Zu den Titeln springen“.
- **Zurück-Taste:** Wer ein Fenster schloss und sofort das nächste antippte, konnte mit „Zurück“ aus der App fliegen. Behoben.
- **Kürzere Texte:** 22 Erklärungen und Meldungen sind im Schnitt 44 % kürzer.
- **⭐ Neue Staffeln:** Liste deiner Lieblingsserien. Zeigt, wann die nächste Staffel kommt, und meldet, wo sie online ist, auch bei Diensten, die du gerade nicht hast. Ist sie gestartet, aber hier noch nirgends zu sehen, wird das ebenfalls gemeldet. Der Hinweis bleibt, bis du ihn erledigst oder auf „In 3 Tagen erinnern“ tippst. Abschaltbar.
- **👋 Einrichtung mit Fragen:** „Was ist dir wichtig?“ Vier kurze Fragen stellen die App passend ein. Alles überspringbar, unter ⚙ wiederholbar und mit ↩ zurücknehmbar.
- **🔖 Filter merken:** Bis zu drei Filter in der Kategorien-Reihe, ein Tipp stellt sie wieder ein.
- **⏸ Serie ruht:** In „Weiterschauen“ lange drücken blendet eine Serie aus. Die nächste abgehakte Folge weckt sie, neue Staffeln werden trotzdem gemeldet.
- **⏱ Aufholplan:** Über dem Fortschritt steht, wie viele Folgen bis zur nächsten Staffel offen sind und welches Tempo reicht.
- **✂ Dienst kündigen:** Links zu den offiziellen Kündigungsseiten deiner Dienste (⚙ → Meine Dienste und im Abo-Optimierer).
- **Bilder im Titel-Fenster:** Die Wisch-Anzeige besteht nur noch aus kleinen grauen Punkten, ohne dunklen Kasten.
- **Abo-Check:** Die Auswahl oben zeigt wieder den Dienst, dessen Titel darunter stehen.
- **🔁 Film nochmal gesehen:** neuer Tagebuch-Eintrag, das erste Datum und die Sterne bleiben, mit ↶.
- **Leichter zu bedienen:** größere Sterne im Titel-Fenster, leere Seiten mit Knöpfen, die weiterführen, App-Name bei großer Schrift lesbar.
- **Vorlese-Hilfe:** Fenster und Symbol-Reiter haben Namen, Meldungen werden angesagt. Dazu Kurzbeschreibung und Vorschau für geteilte Links.
- **🎵 Soundtrack reinhören:** Hörproben von je 30 Sekunden (iTunes), geladen erst beim Aufklappen.
- **🏖 Urlaubsmodus:** Reiseland wählen, dann steht im Titel-Fenster, ob der Titel dort auf deinen Diensten läuft.
- **📖 Vorlage:** Buchcover (Open Library), bei Mangas Kapitel, Bände und ob er noch läuft (AniList).
- **🕕 Uhrzeit** der nächsten Folge in deutscher Zeit, wenn der Sender eine nennt (TVmaze).
- **📺 Welche Folgen?** Im Personen-Fenster bei kurzen Auftritten auf „2 Folgen“ tippen.
- Hinter-den-Kulissen-Videos sind wieder raus. Merkliste-Daten werden nach 24 Stunden aufgefrischt.

## v4.53 – Miniserie im Titel-Fenster
- Bei Miniserien steht oben „Miniserie“ statt „1 Staffel“.
- „FSK 16“, „10 Folgen“ und „136 Min.“ werden nicht mehr in der Mitte umgebrochen.
- Merkmal-Suche: Winzige Vorschläge blitzen beim Tippen nicht mehr kurz auf.

## v4.52 – Merkmal-Suche
- **🏷 Merkmale direkt im Suchfeld:** „Elefant“, „spielt in Island“, „gedreht in Berlin“. Unter dem Feld erscheinen nur Merkmale, die es wirklich gibt, mit Anzahl der Titel.
- Antippen: einmal = mit (grün), zweimal = ohne (rot), dreimal = weg. Mehrere lassen sich verbinden, dazu gelten Kategorie, Jahr, FSK, Sortierung und deine Dienste wie gewohnt.
- **🏆 Oscars:** „Oscar 2024“ zeigt die Gewinner des Jahres, „Oscar“ alle und „Bester Film“.
- **🤏 Miniserie** als neue Kategorie, grün und rot wie die anderen.
- Quellen: Stichwörter von TMDB, Orte und Preise von Wikidata, alles kostenlos.

## v4.51 – Mehr zum Titel
- **👭 Bechdel-Test** bei Filmen neben den Bewertungen: ✓ bestanden, ✗ nicht bestanden, ~ umstritten. Antippen oder lange drücken erklärt ihn. Quelle: Wikidata.
- **📖 Vorlage mit ganzer Reihe:** „Nach dem Buch / Manga / Comic / Spiel“. Antippen zeigt Autor, Jahr und alle Bände der Reihe nach, der passende ist markiert. Titel mit Wikipedia-Artikel sind verlinkt.
- **▶ Trailer je Staffel** direkt unter dem Video, dazu **🎬 Hinter den Kulissen** (Making-of, Pannen, Extras). Hast du eine Staffel fertig, startet gleich der Trailer zur nächsten.
- **💬 Meinungen von Zuschauern** (TMDB), zugeklappt mit Spoiler-Hinweis. Erscheint nur, wenn es welche gibt.
- **ℹ️ Mehr zum Titel:** Kosten und Einnahmen, Titel in anderen Ländern, offizielle Webseite, Folgen, die im Kino liefen. Bei aktuellen Kinofilmen stehen Kosten und Einnahmen schon oben.
- **🔗 Social Media** im Personen-Fenster, zugeklappt.
- Alles im Titel-Fenster ist einzeln abschaltbar (⚙ → 👆 Bedienung → 🎬 Titel-Fenster). Je Titel höchstens eine Wikidata-Anfrage, 60 Tage gemerkt.

## v4.50 – Merkliste ohne Warten
- Die **Merkliste** zeigt sofort alles, was sie schon weiß. Bisher wartete sie auf eine Anfrage je Titel: bei 1000 Titeln rund 14 Sekunden, jetzt etwa 0,2.
- Nachgefragt wird im Hintergrund nur, was fehlt oder älter als 6 Stunden ist, Sichtbares zuerst. Das läuft still: Während du schaust, wird nichts umsortiert, und „Als Nächstes“ ist gleich mit da. „Neu bei“ und „Nicht mehr bei“ können dadurch etwas später erscheinen.
- Kacheln erneuern sich an Ort und Stelle, beim Scrollen springt nichts. Offline bleibt die Liste vollständig.
- Sortieren, Filtern und Suchen in langen Listen ist schneller, weil Kacheln erst gebaut werden, wenn sie gebraucht werden.

## v4.49 – Einstellungen zurücknehmen
- **↩ Rückgängig** oben rechts in den Einstellungen, bis zu 50 Schritte, auch nach einem Neustart. Stellt ein Schalter viele andere mit um (Umfang der App, Animations-Stil, Ampel-Stufe), geht das als ein Schritt zurück.
- **🕘 Verlauf** der letzten 10 Änderungen, jede einzeln zurücknehmbar. Öffnet sich über den Knopf, langes Drücken auf ↩ oder „:last“, „zuletzt“, „verlauf“ in der Einstellungs-Suche.
- **↺ Alles auf Standard** (ganz unten) setzt Aussehen, Bedienung, Ampel, Sprachen, Hinweise und Experimente zurück. Listen, Dienste, Kategorien, Kino und Schlüssel bleiben. Auch das lässt sich zurücknehmen.

## v4.48 – Suche bleibt stehen
- **🔍 Suche und Kategorien:** Kategorie oder Sortierung antippen löscht den Suchtext nicht mehr. Kategorien filtern die Treffer, ausgeblendete lassen sich mit einem Knopf dazuholen. Passt nichts, erscheinen alle Treffer mit Hinweis.
- **Sortierung in der Suche:** „Beliebt“ bleibt markiert, Neu, ★ und A–Z sortieren die ersten 100 Treffer. Die Sortierung in Entdecken bleibt davon unberührt.
- **🏷 „Was kommt darin vor?“** ausschaltbar unter ⚙ → 👆 Bedienung → 🎬 Titel-Fenster.
- Link heißt jetzt „Does the Dog Die“ wie die Seite selbst.

## v4.47 – Einrichtung für Neue
- **🔑 Schlüssel fehlt:** ⚙ ist rot markiert, jede Seite zeigt einen roten Hinweis zum Antippen, und ⚙ öffnet direkt das rot umrandete Feld. Nach „Prüfen & übernehmen“ verschwindet alles Rote.
- **Anleitung in vier Schritten** mit Links zu TMDB und Erklärung der beiden Schlüssel-Arten. Beim Einfügen steht dort, welche Art erkannt wurde.
- 🌫 Szenen-Strom ohne Schlüssel: Hinweis statt Fehler.

## v4.46 – Inhalts-Ampel
- **🛡 Gesicht im Titel-Fenster:** grün, gelb, rot mit „!“ oder grau mit „?“. Zugeklappt steht dort nichts weiter, Einzelheiten kommen erst beim Antippen.
- **Woraus:** alle TMDB-Stichwörter, Begründungen ausländischer Prüfstellen, Altersfreigaben aus bis zu 16 Ländern, Genre und Beschreibung. Zu jedem Hinweis steht die Quelle.
- **Einstellen:** ⚙ → 👆 Bedienung → Inhalts-Ampel. Bei welchen Titeln (aus, Familie, bis FSK 6, bis FSK 12, alle), wie genau (Locker, Mittel, Streng, Eigene) und jedes Thema einzeln (egal, Hinweis, Warnung).
- **Dein Urteil:** „Passt für uns“ oder „Lieber nicht“ überschreibt die Ampel und ist in der Sicherung.
- Auf Wunsch kleine Gesichter auf den Postern, in 🧪 Stöbern „🛡 ohne Rote“.
- **🔌 Schnittstellen auf einen Blick** unter ⚙ → 🔑 Zugänge: welche Daten woher kommen und was sie kosten.
- „Was kommt darin vor?“ braucht für die TMDB-Stichwörter keine eigene Anfrage mehr.
- **🌐 Weltkugel:** überall dieselbe blaue. Sie rollt jetzt auch bei „Ähnliche Titel auf meinen Diensten“ und dreht sich im Knopf auf der Startseite.

## v4.45 – Was kommt darin vor?
- **🏷 Neuer Bereich ganz unten im Titel-Fenster** (Filme und Serien), zugeklappt. Erst beim Aufklappen wird geladen: Handlung & Themen, Gut zu wissen, Stimmung, Machart (TMDB) sowie Handelt von, Motive, Schauplätze, Drehorte, genaueres Genre, Vorlage und Figuren (Wikidata).
- **Merkmal antippen** zeigt andere Filme und Serien, die es auch haben, bekannte zuerst. Mehrere lassen sich verbinden („Alles davon“ oder „Eins davon“), „Auf meinen Diensten“ grenzt ein, „In Stöbern“ nimmt die Auswahl mit.
- **📋 Listen von Nutzern:** zeigt öffentliche TMDB-Listen, in denen der Titel steht, ohne reine Merk- und Gesehen-Listen.
- Rund 750 Stichwörter sind übersetzt, der Rest steht auf Englisch da. Dazu Links zu IMDb-Stichwörtern, IMDb-Leitfaden für Eltern und „Does the Dog Die“.
- Verbraucht keine IMDb-Abfragen (OMDb).

## v4.44 – Karten selbst erzeugen
- **🪄 Neue Option** unter ⚙ → 🛠 Entwickler (Standard aus). Im Personen-Fenster steht dann „🪄 Karte erzeugen“.
- Film oder Serie der Person aussuchen, dann Grad (Normal, Bronze, Silber, Gold), Holo, Bild und Name auf der Karte einstellen, mit Vorschau.
- Die Karten liegen unter 🃏 → 🗂 Decks auf dem Stapel „Erzeugte Karten“, lassen sich dort mit ✎ ändern oder löschen und auch in eigene Decks legen. Sie zählen nicht bei Sammlung, Statistik und Erfolgen und sind in der Sicherung. Echte und erzeugte Karten derselben Figur stören sich nicht. „Alle löschen“ leert den ganzen Stapel.

## v4.43 – Der Raum lebt
- **💡 Lampen:** Steh- und Gelenklampe antippen schaltet sie. Die Gelenklampe lässt sich ziehen, Licht und Schatten wandern mit. Abends und nachts sind beide von selbst an.
- **🐾 Ablauf:** Der Begleiter geht im Raum umher, schaltet mit der Fernbedienung um, tippt am PC (mit Folgen), gießt die Pflanze, schaut fern und schläft.
- **🌱 Pflanze:** wächst in sechs Stufen mit dem, was ab jetzt an gesehenen Titeln (oder je fünf Folgen) dazukommt. Sie schrumpft nie, neu einpflanzen geht.
- **🌦 Fenster:** klar, Regen, Gewitter oder Nebel, dazu Vögel, Flugzeuge und Häuser, in denen das Licht an- und ausgeht.
- **🦈 Hai** hüpft und quietscht, die Tasse dampft.
- **📺 Merkliste im Fernseher:** gedrückt halten öffnet den gezeigten Titel. Dazu sieben neue Programme.

## v4.42 – Fernsehprogramm
- **📺 Fernseher und 🖥 Bildschirm** haben je rund 50 bewegte Programme, alle selbst gezeichnet und mit eigenen Figuren. Nichts wiederholt sich, bevor alles einmal dran war.
- **🔎 Große Ansicht** unter dem Raum, mit Namen und ‹ › zum Durchblättern.

## v4.41 – Erfolge & Raum im Personen-Reiter
- **🏆 Erfolge & Raum** sind die dritte Seite im Reiter 👤/🃏/🏆, nochmal antippen schaltet weiter. Die Knöpfe auf den beiden anderen Seiten sind weg. Ein Punkt am 🏆 zeigt neue Erfolge.
- Im Übersichtlich-Modus hat die Umschaltleiste einen dritten Knopf. Aus einer Erfolgs-Meldung heraus öffnet sich weiter ein Fenster, damit man bleibt, wo man ist.
- **🌠 Nachthimmel:** Im Raum funkeln nachts einzelne Sterne, alle 7 bis 20 Sekunden fliegt eine Sternschnuppe vorbei. Fenster antippen schickt sofort eine. Aus bei „weniger Bewegung“.
- **🐺 Wolf und 🦈 Kuschelhai** sind neue Begleiter, jetzt acht zur Auswahl.

## v4.40 – Der Raum lebt
- **🐾 Begleiter läuft durchs Bild:** quer am unteren Rand, schaut um die Ecke oder kratzt am Rand. Von Haus aus einmal am Tag, einstellbar auf 1, 2, 5, 10 oder nie (⚙ → 🎨 und unter dem Raum). Nicht beim Tippen und nicht in Vollbild-Ansichten.
- **🪟 Großes Fenster** mit vier Tageszeiten nach Datum und Uhr des Geräts, ohne Standort. Das Licht im Raum folgt, abends gehen die Lampen an. Auch fest einstellbar.
- **📺 Fernseher** (steht höher) und **Bildschirm** zeigen je acht selbst gezeichnete Programme, zum Beispiel Kamin, Aquarium, Pausenbild, blauer Bildschirm und Zeichenregen. Antippen schaltet um.
- **🦈 Kuschelhai** auf dem Sofa, **Gelenklampe** am Regal, das Regal hat unten einen Schrank.

## v4.39 – Erfolge, Raum und Genre-Animationen
- **🏆 Erfolge:** 24 Fundstücke als Tafel (4 nebeneinander). Offene sind grau, geheime zeigen ein Fragezeichen, Antippen macht groß und bringt zur Funktion. Knopf bei 👤 Personen und 🃏 Sammelkarten. Abgelesen aus dem, was schon gespeichert ist. Kein Zufall, nichts verfällt, nichts ist gesperrt.
- **🛋 Raum (im Umbau):** Zimmer mit Regal, Sofa, Tisch, Fernseher, Schreibtisch und Monstera. Jeder Erfolg stellt sein Fundstück ins Regal. Sechs Begleiter und vier Lieblingsplätze zur Wahl.
- **🎭 Genre-Animationen:** Horror, Sci-Fi, Krimi, Romantik, Fantasy und Western, über dem Bild im Titel-Fenster (5 %) und unter der Filterleiste (10 %). Häufigkeit, aus und Vorschau in ⚙ → 🎨. Mehrere Genres können zugleich laufen.
- **👤 Personen ohne Foto:** Pfad, Personen-Netze, Ensemble-Radar und „Wer ist wann dabei?“ zeigen Bilder statt Anfangsbuchstaben.
- **💡 Roter Faden:** Leuchtpunkt an einer noch nie benutzten Funktion, höchstens einer am Tag, zuerst auf oft besuchten Seiten. Abschaltbar.

## v4.38 – Erklärungen hinter ⓘ
- **ⓘ 30 lange Erklärungen** in Fenstern (Universum, Nebelkarte, Handschrift, Farbsuche, Alchemie, Wer ist wann dabei, Wie viele Schritte, Abo-Optimierer, Gefühls-Haufen, eigene Kategorie, Folgen abhaken) und in den Einstellungen klappen erst auf Antippen auf.
- **Offen bleiben** Schritt-für-Schritt-Anleitungen, Datenschutz-Hinweise, „Schnell merken“, kurze Bedien-Hinweise und die Legenden der Grafiken.
- **🇩🇪 Deutscher Kinostart** im Titel-Fenster ist jetzt eine Option und von Haus aus aus (⚙ → Bedienung → 🎬 Titel-Fenster). Der 🎬 Kino-Reiter zeigt den Start weiterhin.

## v4.37.2 – Ein Jahr für alles
- **📅 Überall dasselbe Jahr:** Auch die Kino-Kacheln zeigen das Originaljahr, der deutsche Start steht darunter. Früher gemerkte und gesehene Filme werden einmal im Hintergrund angeglichen, ohne sie öffnen zu müssen.
- **🇩🇪 Deutscher Kinostart:** Lag er in einem späteren Jahr, steht er im Titel-Fenster neben der FSK, z. B. „🇩🇪 im Kino ab 2003“.
- **ⓘ Stöbern und Sprachen:** Lange Erklärung hinter dem ⓘ.

## v4.37.1 – Dein Jahr, ruhig
- **✨ „Dein Jahr“ in der Statistik** hat jetzt dieselbe ruhige Farbkante wie die anderen Kästen. Ganz ausblenden: ⚙ → Bedienung → 👁 Gesehen & Fortschritt.

## v4.37 – Aufgeräumt
- **⚙ Einstellungen ohne „Speichern“:** Jeder Haken gilt sofort, die Liste dahinter lädt einmal beim Schließen neu. TMDB- und OMDb-Schlüssel haben einen eigenen Knopf „Prüfen & übernehmen“. Der alte Schlüssel bleibt, bis der neue funktioniert. Beim ersten Start führt „Fertig, los geht’s“ weiter.
- **👁 Gesehen:** 🏷 klappt die Kategorien auf, ☑ die Serien mit offenen Folgen. Eine gewählte Kategorie bleibt unter der Sortierung sichtbar.
- **📊 Statistik:** Universum, Nebelkarte, Handschrift und Waage als ruhige Kästen mit farbiger Kante, „Dein Jahr“ bleibt bunt.
- **🃏 Sammelkarten:** Sortierung als eine Auswahl, Erklärung hinter ⓘ.
- **📅 Originaljahr** überall statt des deutschen Starts. Schon Gemerktes wird beim Öffnen berichtigt.
- **🎟 Kinokarte** beim Abhaken entfernt, das Auge bleibt (geschlossen jetzt mit hängendem Lid).
- **Behoben:** Durchschnitt mit Komma (4,1 statt 41), Schalter „Tage dabei“, abgeschnittener fünfter Stern, lachende Sterne bei falschen Titeln, widersprüchlicher Lücken-Text in der Zeitleiste.
- **Kleinkram:** Schalter in ⚙ gleich breit, Bewertungen mit Komma, „(Stimme)“ statt „(voice)“, „Science Fiction“ einheitlich, Erklärung zu Diensten nur zu dem, was da ist, eigene Warnung beim Trennen des TMDB-Kontos.

## v4.36 – Sicheres Löschen
- **🗑 Überall gleich:** Ist noch etwas drin, kommt zuerst „Vorsicht, nicht leer!“ mit Anzahl und Beispielen. Danach den roten Knopf gedrückt halten. Gilt für eigene Listen (beide Wege), Haufen, Decks, eigene Kategorien, Neuigkeiten und „Nicht gesehen“.
- **⚠️ Abschaltbar:** „Nicht nochmal anzeigen“ überspringt die Warnung, das Halten bleibt. Wieder an unter ⚙ → Bedienung → 🗑 Löschen.
- **Gedrückt halten** auch bei „Auf 0 setzen“, beim Laden einer Sicherung über den jetzigen Stand und wenn der TMDB-Abgleich viele Titel entfernen will.
- **↶ Staffel „alle ✕“:** lässt sich jetzt rückgängig machen.
- **🎬 Intern:** `tools/video.js` nimmt zu jeder Version ein Vorführ-Video auf.

## v4.35 – Bewegungs-Labor 6
- **🪄 20 Animationen**, jede einzeln abschaltbar unter ⚙ → 🎨 → Bewegungen & Animationen. Gibt es mehrere Fassungen, steht die Auswahl direkt darunter. „Clean“ nimmt überall die schlichte, der Kindermodus die süße.
- **🔍 Suchtext** verpufft beim Löschen (auch: wegrutschen, durchschneiden, Monster) · **↔️ Reihen** dehnen sich am Ende, Augen schauen herein · **📺 Dienst-Logos** federn.
- **⏱ 🎲 Zufall:** Uhr zeigt die Zeit wie ein Zifferblatt. 45 Minuten sind drei Viertel, was über eine Stunde geht, liegt dunkler darüber.
- **🐸 Bis hierhin gesehen:** ein Frosch hakt der Reihe nach ab · **★ Sterne** ploppen nacheinander auf · **▶ Weiterschauen:** die Karte geht, die nächste rückt nach · **📂 Eigene Liste:** Poster fliegt in den Ordner.
- **☆ Folgen:** roter Teppich mit Blitzlichtern · **🥳 Partyhut** auf der Personenseite nur am Geburtstag.
- **▦ Raster/Liste** und **🗓 Kalendermonate** ziehen sichtbar um · **← Pfeil** mit Schwung · **💬 langes Drücken** mit Ring und Leuchtrand · **ⓘ ⚙** bewegen sich.
- **😴 Listenende**, **🐣 neue Version**, **🐷 Sicherung** · **🗑 Endgültiges Löschen:** gedrückt halten statt tippen (Tastatur und Vorlesehilfen bestätigen normal).
- **🧸 Nur Kindermodus:** Trailer im Röhrenfernseher, Pfeil und Kopfknöpfe mit Gesicht, lachender Stern ab 8,5, Bären-Uhr. Fernseher und Stern sind auch einzeln einschaltbar.

## v4.34 – Mehr Abwechslung bei Personenbildern
- **👤 Bessere Mischung:** in einer Besetzung wechseln sich jetzt die Motive der bis zu drei Genres, ihre Mischungen und die gewählten Stile sichtbar ab. In einer Liste bekommt jede Person ein anderes Bild; erst wenn alle Kombinationen verbraucht sind, wiederholt sich eines mit möglichst viel Abstand.
- **🎭 Ernste Themen:** ist Krieg, Historie oder Horror dabei, gibt es keine Komödien-Bilder daneben.
- **⚪ Schlichte Bildpunkte:** im Titel-Fenster ist die gelbe Figur über den Punkten jetzt normalerweise aus. Im Kindermodus ist sie da, sonst einschaltbar unter ⚙ → 🎨.

## v4.33 – Bilder für Personen ohne Foto
- **👤 Motiv nach Genre:** wer kein Foto hat, bekommt ein Bild passend zu den Genres der Person, bei zwei Genres auch gemischt. Gilt überall, auch auf Sammelkarten. Ohne Netz erscheint die bisherige einfache Figur.
- **🎨 Zehn Stile zur Wahl**, mehrere gleichzeitig: Standard Scherenschnitt und Tusche im Wechsel. Unter ⚙ → 🎨 mit Vorschaubildern.
- **🧸 Eigene Auswahl für den Kindermodus:** Standard Knete und Papiertheater, passende Stile sind gekennzeichnet, dort keine gruseligen Motive.

## v4.32 – Poster laden
- **🖼 Lade-Animation der Poster wählbar:** Farbe steigt (Standard), Sofortbild aus dem Dunkeln, Lichtstrahl, Mosaik, Dunkelkammer oder abwechselnd. Unter ⚙ → 🎨 mit Vorschau. Nur bei Postern, die neu aus dem Netz kommen, und nicht bei „Bewegung reduzieren“.

## v4.31 – Einstellungen mit Suche
- **🔍 Suche in den Einstellungen:** findet Schalter auch über englische und umgangssprachliche Wörter, schaltet direkt im Ergebnis um und führt mit „zeigen ›“ an die Stelle. Darunter passende Funktionen der App.
- **🗂 Sieben Gruppen** statt 19 Einzelpunkten: Dienste & Inhalte, Aussehen, Bedienung, Hinweise, Daten, Zugänge, Extras. Kein Schalter ist weggefallen. Der Import aus anderen Apps hat einen eigenen Platz unter 💾 Daten.
- **🎚 Umfang der App:** Einfach, Normal oder Eigene. Stellt nur vorhandene Schalter und merkt sich die eigene Auswahl.
- **🃏 Karten einer Person:** kleiner Knopf im Personen-Fenster, sobald es Karten gibt.
- **📈 Karriere-Kurve:** Mit IMDb oder 🍅 zeigt sie einen Ladebalken, bis alle Werte da sind, statt einer halben Kurve.
- **ℹ️ IMDb-Abfragen:** Hinweis nach 250 und 750 von 1000 am Tag, Erklärung unter ⓘ. Abschaltbar unter ⚙ → 🔑 Zugänge → 🍅.
- **🌍 Schalter:** Weltkugel und Affe kugeln, der Affe öffnet die Augen erst am Ende. Bisher sprangen sie auf der Personen-Seite nur um.

## v4.30 – Blättern und Was bisher geschah
- **📑 Blättern im Titel-Fenster:** ‹ › oben rechts geht durch die Liste, aus der du kommst. Eine Zurück-Geste führt immer zur Liste, und die steht dort, wo du aufgehört hast. Abschaltbar unter ⚙ → 🎬 Titel-Fenster.
- **📖 Was bisher geschah:** die letzten drei gesehenen Folgen mit Bild und Text, auf Wunsch frühere. Von der nächsten Folge steht dort nur die Nummer. Nach drei Wochen Pause erscheint der Knopf groß über dem Fortschritt.
- **🏁 Staffel ist komplett:** Meldung unter 🔔, sobald das Finale erschienen ist, und 60 Tage lang ein Hinweis bei „Weiterschauen“.
- **🙂 Tage dabei:** einmal am Tag eine kurze Meldung. Der Zähler fällt nie zurück, abschaltbar unter ⚙ → 🔔.

## v4.29 – Animations-Stil, Kindermodus und Filmfiguren
- **🎛 Animations-Stil:** Clean, Verspielt oder Eigene über allen Einzelschaltern. Wer einen Schalter ändert, ist bei „Eigene“; diese Auswahl bleibt gemerkt.
- **🧸 Kindermodus:** aus / bei Kinder & Familie / immer. Raupe als Folgen-Fortschritt, Rakete statt Pfeil, Meldungen als Toastbrot, Filmklappe und höchste Säule mit Gesicht, Heatmap-Kästchen hüpfen höher. Gesichter auf Planeten gibt es nur noch hier, die Sonne behält ihres.
- **🕵️ Filmfiguren:** zwölf frei erfundene Figuren im Scheinwerferlicht für Personen ohne Foto.
- **🖋 Unsichtbare Handschrift:** Kamera, Musik, Buch und Schnitt, die hinter mehreren deiner Titel stecken.
- **🗂 Startbild „Übersicht“:** drei Serien zum Weiterschauen, dazu der zuletzt benutzte und die meistbenutzten Bereiche. Leere Stelle antippen schließt. Gezählt wird nur im Browser.
- **🎃 Saison-Schmuck:** Advent, Silvester, Fasching, Ostern und Halloween, von selbst nur auf Entdecken. Unter ⚙ → 🎨 lässt sich jede Saison zum Testen vorspielen, dann überall.
- **⚡ Schneller, vor allem im langsamen Netz:**
  - Dienste, Genres und Verfügbarkeiten (6 Stunden) werden gemerkt, Kacheln erscheinen einzeln statt alle auf einmal.
  - Die Merkliste braucht nur noch halb so viele Anfragen und zeigt den letzten Stand sofort, auch nach neuem Merken.
  - Lange Listen laden nur noch Poster in der Nähe des Bildschirms, das große Universum friert nicht mehr ein.
  - Hängende Anfragen brechen nach 15 Sekunden ab und werden einmal wiederholt. Bei Fehlern gibt es „↻ Nochmal“, und sobald das Netz zurück ist, geht es von selbst weiter.
- **🔧 Behoben:**
  - „↶ rückgängig“ bleibt jetzt die vollen sechs Sekunden stehen, andere Meldungen warten.
  - ↶ gibt es auch, wenn du im Titel-Fenster 👁 oder ★ wieder wegnimmst: Sterne, Datum und Listen kommen zurück.
  - Ein zweiter Finger beim Herunterziehen lässt die Seite nicht mehr verschoben stehen.
  - Zurück von einer Person: Die Knöpfe gelten wieder für die gezeigte Person.
  - Bei langsamem Netz überschreibt eine späte Antwort nicht mehr das neue Fenster.
  - 👁 zurückgenommen zählt nicht mehr in der Statistik mit.
  - Esc geht einen Schritt zurück, das Startbild reagiert auf Enter.

## v4.28.1 – Videothek ohne Blitz
- **🎞 Startbild:** Beim Antippen der Videothek wird es nicht mehr kurz dunkel.

## v4.28 – Fenster, Fäden und Planeten mit Gefühl
- **🪟 Fenster kennt seinen Knopf:** Einfache Fenster wachsen aus dem angetippten Knopf und gehen beim Schließen dorthin zurück, auch mit der Zurück-Taste.
- **🪐 Planeten mit Gefühl:** Im Sonnensystem, in der Galaxie und im Universum wabbeln Planeten, Nachbarn rücken zum gezogenen Planeten und schauen ihm zu. Gesichter gibt es nur in dem Moment und nie auf Personen.
- **🧵 Faden im Pfad:** Der Weg im Entdeckungspfad hängt an einem Wollfaden, der mitschwingt. Auch die Fäden im Sonnensystem und „Wie viele Schritte?“ sind Fäden.
- **⬆️ Nach oben:** Pfeil unten rechts, sobald man mehr als zwei Bildschirme gescrollt hat, auch im Personen-Fenster.
- **🎞 Zweites Startbild:** Gang durch die Videothek. Auswahl unter ⚙ → 🎨: Lichtung, Videothek oder abwechselnd.
- Die vier Bewegungen sind einzeln abschaltbar unter ⚙ → 🎨 → 🪄.

## v4.27.1 – Alle Wartesätze
- **👀 Warten:** Auch „Rechne …“, „Schaue …“, „Lese …“ und „Zeichne …“ schimmern, nicht nur „Lade …“ und „Suche …“.

## v4.27 – Mehr Leben beim Warten und Antippen
- **👁 Auge geht auf:** Beim Markieren als gesehen öffnet sich das Auge und schaut sich um, erst danach kommt die Kinokarte. Auch der Filterknopf „aus / mit / nur“ zeigt ein geschlossenes, halbes oder offenes Auge.
- **🟡 Punkte statt „1 / 5“** bei den Bildern im Titel-Fenster und in der Galerie. Sie folgen dem Finger. Bei mehr als zehn Bildern bleibt die Zahl.
- **👀 Warten:** „Lade …“ und ähnliche Sätze schimmern, nach gut eineinhalb Sekunden schauen zwei Augen mit. **🔍 Nichts gefunden** bekommt suchende Augen.
- **⭕ Ladekreis** in Gelb, jetzt auch bei „Ähnliche Titel auf meinen Diensten“.
- **👤 Personen ohne Foto** sind kleine Figuren mit fester Farbe und Frisur: Mitwirkende, Sammelkarten, Pfad, Schritte, Zuletzt angesehen.
- **💬 Meldungen** federn herein. Bei Meldungen zum Antippen läuft im Hintergrund die verbleibende Zeit ab.
- **📈 Karriere- und Serien-Kurve** zeichnen sich von links nach rechts · **📊 Säulen** in der Statistik wachsen beim ersten Ansehen · **🟩 Folgen-Heatmap** taucht als Welle auf und antwortet beim Antippen.
- **〰 Folgen-Fortschritt** schlägt beim Abhaken kurz eine Welle, der Balken beim Import glänzt.
- **🔘 Schalter statt Kästchen** überall, 🌐 und 🙈 rollen als Knopf mit · **📂 Aufklapper** schieben sich auf und zu, in den Einstellungen ruhiger.
- **🪐 Eigene Zeichen** für Sonnensystem, Serien-Galaxie, Titel-Universum und Universum · **👀 Hinter der App** wohnt je nach Reiter jemand anderes.
- Alles einzeln abschaltbar: ⚙ → 🎨 Farbe & App-Symbol → 🪄 Bewegungen & Animationen.

## v4.26 – Filmklappe auch im Titel-Fenster
- **🎬 Kalender-Knopf im Film- und Serienfenster:** dieselbe Filmklappe mit dem heutigen Tag wie in der Merkliste. Beim Antippen klappt sie zu, dann öffnet sich das Eintragen.

## v4.25 – Schritte mit Titeln, Lupe mit Zoom und Kinomomente
- **🔗 Wie viele Schritte?** verbindet Personen, Filme und Serien in jeder Mischung. Unter jedem Film und jeder Serie stehen die bekanntesten Gesichter: antippen wählt die Person, wenn einem der Name nicht einfällt.
- **🔎 Lupe in der Posterwand:** Bei 🌈 Farbe liegen die Farben von innen nach außen (Rot in der Mitte, Schwarz-Weiß am Rand). ＋ und − zoomen hinein und heraus, am Rand wandert der Ausschnitt mit dem Finger mit.
- **🌈 Posterfarbe** zählt jetzt nach Fläche statt nach der kräftigsten Stelle, auch in der normalen Posterwand.
- **🎟 Kinokarte:** Wer einen Film im Titel-Fenster als gesehen markiert, sieht kurz eine Karte, die abgerissen und gestempelt wird.
- **🎬 Abspann mit Extraszene:** wenn die letzte Folge einer beendeten Serie abgehakt ist, mit echter Besetzung, eigenen Zahlen und einem Vorschlag. Nicht beim Nachtragen ganzer Serien.
- **🎞 Poster entwickeln sich** beim ersten Laden wie in der Dunkelkammer, statt grau zu schimmern.
- **📷 Kamerablende** bei großen Bildern und im Szenen-Strom · **🍿 Kinosaal** bei leerer Merkliste oder leerer eigener Liste.
- **🎬 Kalender:** Das Symbol ist eine Filmklappe mit dem heutigen Tag, sie klappt beim Antippen zu.
- **✨ Es war einmal:** „Neu in Version“ auf Wunsch als Laufschrift · **👀 Jemand hinter der App:** ganz oben weit nach unten ziehen, noch weiter lädt neu.
- Alles einzeln abschaltbar: ⚙ → 🎨 Farbe & App-Symbol → 🪄 Bewegungen & Animationen.

## v4.24 – Startbild, Kartenpackungen und neue Ansichten
- **🌲 Startbild:** Einmal am Tag öffnet sich die App mit einer selbst gezeichneten Waldlichtung (Morgen, Tag, Abend oder Nacht, je nach Uhrzeit). Antippen fliegt ins Licht und in die App. In ⚙ → 🎨 Farbe & App-Symbol: einmal am Tag, alle 2 Stunden, bei jedem Öffnen oder aus, dazu Knöpfe zum Ansehen.
- **🎴 Kartenpackungen:** Neue Sammelkarten warten in Packungen zu fünft. Mehrere Packungen werden ausgeteilt, die ausgewählte reißt man oben auf, die Karten dreht man einzeln um. Seltene Karten zittern und leuchten stärker. In der Sammlung sind die Karten sofort.
- **🎲 Zufallsmenü:** klappt direkt am Würfel über der App auf, daneben tippen klappt es ein. Die angetippte Karte wächst zum neuen Fenster, auch bei den Farbkarten in der Statistik.
- **🌫 Szenen-Strom, zweite Ansicht:** „〰 vorbeiziehen“ lässt viele Szenenbilder gleichzeitig durchs Bild ziehen. Antippen hält an und holt eins groß nach vorn.
- **🔎 Lupe in der Posterwand** (Merkliste & Gesehen): alle Titel als dichter Haufen, unter dem Finger werden sie groß. Sortierung wie bei der Wand, bei 🌈 Farbe als Farbkreis.
- **🧮 Abo-Optimierer:** Dienste antippen stellt eine eigene Mischung zusammen, der Ring füllt sich flüssig mit dem Anteil der Merkliste. „Beste Kombi“ antippen übernimmt sie.
- **🧭 Stimmungs-Kompass:** Poster schubsen sich auseinander und weichen dem Finger aus, dazu ein Echolot beim Suchen.
- **🗺 Nebelkarte:** Nebel mit dem Finger wegwischen, er zieht nach ein paar Sekunden wieder zu.
- **🫙 Gefühls-Haufen:** Die Titel liegen als Kugeln in einem Einmachglas, antippen schüttelt.
- **🪐 Serien-Galaxie:** Die angetippte Serie kommt groß nach vorn. **🌌 Universum:** Die Titel einer 👤 Person leuchten als Sternbild auf.
- **📅 Dein Leben in Filmen:** Balken wölben sich unter dem Finger, ein Jahrzehnt zoomt beim Antippen auf.
- **📌 Studios:** In der Übersicht lange drücken pinnt an, die Stecknadel fällt.
- **Behoben:** In der Merkliste rutschte der Umschalter Kacheln/Liste auf schmalen Bildschirmen in eine eigene Zeile.
- Alle Bewegungen einzeln abschaltbar: ⚙ → 🎨 Farbe & App-Symbol → 🪄 Bewegungen & Animationen.

## v4.23 – Entwirrtes Universum und neue Bewegungen
- **🌌 Titel-Universum entwirrt:** Alle Titel stoßen sich ab, auch über größere Entfernung. Beim Aufbau sind die Linien zuerst lang und locker, danach ziehen sie sich zusammen. Titel mit vielen gemeinsamen Leuten bilden Inseln, Einzelgänger schweben außen. 🎛 stellt Abstand, Linienlänge, Federung und Zug zur Mitte ein, 🕳 sortiert alles neu.
- **🪄 Neue Bewegungen:** Häkchen zeichnet sich, Schalter in den Einstellungen, Glocke schwingt bei Neuigkeiten, Lupe wird zum Suchfeld, Poster verweht beim Entfernen von der Merkliste zu Staub (etwa jedes fünfte Mal schluckt es ein schwarzes Loch), Poster schmelzen beim Weiterwürfeln.
- **🗂 Filter klappen ein:** Beim Runterscrollen bleibt eine kleine Leiste mit der aktuellen Auswahl, antippen holt alles zurück.
- **⚙ Aufklappbare Liste „Bewegungen & Animationen“:** jede Bewegung einzeln abschaltbar, dazu „alle an“ und „alle aus“.
- **🏛 Kinofoyer entfernt:** Die App startet wieder direkt in „Entdecken“.

## v4.22 – Farbsuche in Ruhe, Duell mit Vorauswahl
- **⚔️ Film-Duell mit Vorauswahl:** Merkliste wählen (ganze oder eine eigene), dazu Arten wie Anime, Horror oder Komödie, jeweils mit Anzahl. 4 bis 32 Teilnehmer werden ausgelost.
- **🌫 Szenen-Strom:** neuer Knopf 👁 „gesehen“ (Auge blinzelt, ↶ möglich); „lüften“ hat jetzt das Zeichen 🏷. Ganzes Bild: zwei Finger, Doppeltipp oder der Rahmen-Knopf unten links (ganz → quer über den ganzen Schirm → groß).
- **Behoben:** Lange Titel im Szenen-Strom brechen wieder um, statt rechts abgeschnitten zu sein.
- **🎨 Farbsuche überarbeitet:** Das Fenster steht still und das Pixel-Feld klappt nicht mehr von selbst zu. Eine Farbe umfasst jetzt alle ihre Töne; beim genauen Ton stehen die exakten Treffer oben und die anderen Töne darunter. Beim Nachladen kommt Neues hinten dazu, nichts springt mehr um. Bei seltenen Farben wie Grün wird von selbst nachgemischt, und gemischte Poster bleiben 14 Tage gemerkt.
- **🌌 Titel-Universum:** auf Wunsch alle gesehenen Titel (höchstens 600). Beim Herauszoomen verschwinden die Namen, damit es lesbar bleibt.

## v4.21 – Farbsuche, Kinofoyer und Bewegungen
- **🎨 Farbsuche** (🎲-Menü): Farbe auf dem Regenbogen wählen, oben landen die Titel mit den passendsten Postern. „Genauer“ klappt ein Pixel-Feld für hell/dunkel und blass/kräftig auf. Die Farben berechnet das Handy selbst.
- **🏛 Kinofoyer:** Startbild beim Öffnen, passend zu Tages- und Jahreszeit, mit drei Türen zu Vorschlägen. Ein Tipp daneben und es ist weg. Abschaltbar im Foyer selbst und in ⚙ → 🧫 Experimente.
- **📺 Serienkarten:** Bild der Figur von TVmaze (CC BY-SA, Quelle steht auf der Karte und unten in der App). Gesendet wird nur die IMDb-Nummer der Serie. Abschaltbar in ⚙ → 🃏 Sammelkarten.
- **🖼 Anderes Kartenbild:** Knopf unter der großen Karte, mit ‹ › durchblättern. Die Auswahl steht in ⚙ → 🃏 Sammelkarten, lässt sich exportieren und ist Teil der Sicherung. Knopf abschaltbar.
- **🌿 Rezeptbuch:** Ein Tipp aufs Buch schlägt es nur noch auf. Eintragen und wieder streichen geht mit „✎ Ins Buch“, entfernen mit ✕ (mit Rückgängig).
- **📺 Wer ist wann dabei?:** Der Name der Figur steht immer da: Schauspieler klein in der ersten Zeile, Figur größer in der zweiten.
- **Behoben:** Der Serienstatus („läuft weiter“, „abgeschlossen“, „abgesetzt“) steht im Titel-Fenster wieder oben in seiner Farbe statt unten links am Rand (Fehler seit 4.20).
- **🪄 Neue Bewegungen**, einzeln abschaltbar in ⚙ → 🎨 Farbe & App-Symbol: gleitende Markierung, Kategorie-Farbe breitet sich aus, Zähler und Stufen rollen, Listen-Symbol wird Raster, Ladekreis, Poster fliegt beim Merken, Funken beim Merken und Folgen, federnder Würfel.

## v4.20 – Entdecken, Decks und Nebelkarte
- **☆ Merkliste ruhiger:** „Neu bei …“ steht nicht mehr auf den Postern, nur noch unter 🔔. „Nicht mehr bei …“ bleibt als kleine Zeile.
- **👤 Personen-Fenster:** Sonnensystem links, Pfad daneben, Karriere ganz rechts – immer in einer eigenen Zeile.
- **🗺 Nebelkarte** (🎲-Menü und Statistik): deine gesehenen Filme als Karte aus Genre × Jahrzehnt. Bekanntes Gebiet ist frei, über Lücken liegt Nebel. Antippen deckt die bekanntesten Filme dort auf, 🔦 springt zu Lücken neben gut bekanntem Gebiet.
- **⚖️ Geschmacks-Waage** (Statistik): zwei gesehene Titel vergleichen, daraus wächst eine Rangliste. Auch als Sortierung in „Gesehen“.
- **🗂 Kartendecks:** Sammelkarten → „🗂 Decks“: fertige Stapel nach Kategorie und eigene Decks, mit dem Finger durchblättern. Auch die große Karte lässt sich wischen.
- **🃏 Fehlende Karten ausblenden:** Der Knopf wechselt zwischen allen Karten, nur meinen und nur fehlenden.
- **🃏 Bild auf Hauptfiguren-Karten:** Statt des Titelbilds mit Schriftzug ein Szenenbild ohne Text, je Karte ein eigenes; sonst Plakat der Person oder Porträt. Markierte Bilder gehen weiter vor.
- **✎ Zettel beim Merken:** kurze Notiz „Warum gemerkt?“ im Titel-Fenster und auf der Kachel der Merkliste.
- **🌿 Rezeptbuch** in der Titel-Alchemie: Tipp aufs Buch notiert die Mischung, zweiter Tipp blättert darin. Die Stärke der Mischung (1, 2 + 1 oder je 2 Merkmale) entscheidet der Zufall.
- **📅 Dein Leben in Filmen:** Jedes Jahrzehnt ist antippbar und zeigt Vorschläge; Lücken werden im Vergleich zu den Nachbar-Jahrzehnten erkannt; „🔄 Andere zeigen“.
- **🧵 Spur-Leiste:** In jedem Fenster lange auf ← drücken zeigt deinen Weg als kleine Poster und Gesichter; antippen springt dorthin zurück.
- **🪝 Teilen-Fänger:** In anderen Apps „Teilen → Streamingfilter“ wählen – die App erkennt den Titel (TMDB- und IMDb-Links direkt, sonst aus dem Text) und bietet ihn zum Merken an. Nur Android, installierte App.
- **🌫 Szenen-Strom** (🎲-Menü, abschaltbar in 🧫 Experimente): bildschirmfüllende Szenenbilder ohne Titel. Hochwischen = nächste Szene, seitlich = umsehen, halten = Titel lüften, ☆ merken. Gesehenes bleibt draußen. Das blasse ⊘ unten rechts blendet alle Knöpfe aus; der gelüftete Titel lässt sich antippen und öffnet das Titel-Fenster.
- **🫙 Gefühls-Haufen, zweite Runde:** Titel aus Gesehen, Merkliste und eigenen Listen auswählen; je Titel 🔥 stark/normal/schwach; Themen aus Wikidata; lange auf einen Titel = seine Merkmale, lange auf eine Person = Personen-Fenster; alles einklappbar; oft mit − Aussortiertes rutscht nach unten; lädt am Ende von selbst weiter.
- **☑ Nicht abgehakte Folgen:** Aufklappbarer Abschnitt in „Gesehen“ mit Serien, bei denen noch Haken fehlen, mit „alle ✓“ (rückgängig möglich).
- **🙈 Knöpfe ausblenden:** ⚙ → 🎬 Titel-Fenster – Ensemble-Radar, Pfad, Universum, Karten, Heatmap, Serien-Netz und weitere einzeln. Die 📈 Serien-Kurve ist jetzt standardmäßig aus.
- **🍅 Zähler für IMDb-Abfragen:** Die Entwickler-Anzeige zeigt, wie viele der 1000 Tages-Abfragen weg sind, und liegt jetzt über allen Fenstern. Im Entwickler-Fenster steht, wofür. Gezählt wird immer, auch bei ausgeschaltetem Entwicklermodus (Stand unter ⚙ → 🛠 Entwickler).
- **🧵 Entdeckungspfad:** In der Liste unten sind die Pfeile weg; statt der langen Welle wippen nur ein paar Karten einmal kurz.
- **📈 Karriere-Kurve:** Infos zum angetippten Punkt stehen direkt unter dem Diagramm.
- **🧫 Experimente** (⚙ → 🧫 Experimente, einzeln abschaltbar):
  - **🔀 Türen im Entdeckungspfad:** Von einem Titel geht es nicht mehr nur über Gesichter weiter, sondern auch über 🎥 Kamera, 🎼 Musik, Themen (z. B. Zeitschleife), 🏢 Studio/Sender, 📚 Reihe oder 🎲 Zufall.
  - **🫙 Gefühls-Haufen:** Titel zusammenwerfen, die sich gleich anfühlen (🎲-Menü oder lange auf eine Kachel drücken). Die App zeigt, was sie verbindet (z. B. Natur, Kindheit, ruhig, gemeinsame Leute), und findet mehr davon. Merkmale antippen: ★ wichtig oder ⊘ ohne. Vorschläge mit ＋ auf den Haufen legen oder mit − ausschließen. Mehrere Haufen, eigene Namen, in der Sicherung enthalten.
  - **⚗️ Titel-Alchemie:** Zwei Titel mischen (🎲-Menü oder lange auf eine Kachel drücken). Themen des einen treffen auf Genres des anderen; jedes Ergebnis sagt, was woher kommt. Feste Regeln. Zwischen den Titeln steht ein Glaskolben: Beim ersten Film blubbert er, beim zweiten raucht er, beim Antippen wackelt er kurz und zerspringt in Scherben, die besten drei steigen auf (eigener Schalter). Haken „2 Merkmale je Titel“ sucht Treffer, die von beiden Titeln je zwei Eigenschaften haben.
- **🪄 Kleine Bewegungen** (⚙ → 🎨, abschaltbar): Sterne hüpfen beim Bewerten, neu abgehakte Folgen laufen als Welle durch, Würfel-Ergebnisse fallen nacheinander herein. „Bewegung reduzieren“ schaltet alles ab.
- **👋 Meldungen wegwischen:** zur Seite oder nach unten; löst nie „Rückgängig“ aus.
- **Reiterleiste:** Der aktive Reiter rutscht immer ins Bild, ein weicher Rand zeigt, dass es rechts weitergeht.
- **📚 Nächsten Teil merken?** Nach „👁 gesehen“ bei einem Film aus einer Reihe bietet eine Meldung den nächsten Teil an. Gemerkt wird nur mit Tipp auf „☆ Merken“. Abschaltbar: ⚙ → 🎬 Titel-Fenster.
- **🕘 Zuletzt angesehen:** Unter dem leeren Suchfeld stehen die letzten 12 geöffneten Titel und Personen (mit „leeren“).
- **📅 Rückblick in der Statistik:** Was du heute vor einem Jahr (vor mehreren Jahren, einem halben Jahr, einem Monat) geschaut hast. Nachgetragenes und Importe zählen nicht.
- **📱 Kurzbefehle am App-Symbol:** Symbol lange drücken → Suchen, Was schauen?, Schnell merken, Merkliste (fest vorgegeben).
- **⚠️ Warnung bei älterer Sicherung:** Würde eine Sicherung Neueres überschreiben, zeigt die App, wie viel verloren geht, und bietet an, vorher den jetzigen Stand zu sichern.
- **📦 Prime-Channels:** Die 22 bekanntesten stehen direkt in der Liste, der Rest ist eingeklappt.
- **📤 Teilen-Knopf** ist jetzt standardmäßig aus (⚙ → 🎬 Titel-Fenster).
- **🍅 Bewertungsquelle** gibt es wieder nur in der Karriere-Kurve; im Titel-Fenster ist nichts mehr umrandet oder antippbar.
- **Fertig um …:** Bei Filmen steht neben der Laufzeit, wann er zu Ende wäre, wenn du jetzt startest (Standard aus: ⚙ → 🎬 Titel-Fenster).
- **⏳ Restzeit bei Serien:** Fortschritt zeigt „noch 59 ≈ 55 Std.“ (wenn TMDB die Folgenlänge kennt).
- **📤 Teilen:** Knopf im Titel-Fenster teilt Name, Jahr und TMDB-Link (sonst Zwischenablage).
- Korrekturen aus Code-Prüfung: Meldung bleibt sichtbar, wenn ihr Fenster geschlossen wird; Würfel zeigt beim Neustart des Durchlaufs weiter „lädt“; Hinweis, wenn Universum-Titel nicht geladen werden konnten.
- **🎲 Würfeln ohne Wiederholung:** Solange das Würfel-Fenster offen ist, kommt kein Titel doppelt; ist alles durch, fängt er von vorn an.
- **🌐 Ähnliche Titel – Alle:** Haken zeigt auch ähnliche Titel außerhalb deiner Dienste (abgedunkelt, hinten), Standard wie bisher.
- **🆕 Studio/Sender: Beliebt ↔ Neueste:** Knopf oben schaltet die Sortierung um (nur Erschienenes, wird gemerkt).
- Korrekturen aus Code-Prüfung: ↶-Meldung war innerhalb von Fenstern nicht antippbar (betraf auch „Als Nächstes“); Universum-Titel werden vor dem Merken mit Titel und Poster geladen.
- **🙈 Nur Ungesehene im Personen-Fenster:** Haken blendet gesehene Titel aus (gilt für alle Personen, wird gemerkt), die Zeile darunter nennt, wie viele ausgeblendet sind.
- **☆ Fehlende Teile merken:** Bei Filmreihe und Universum ein Knopf „☆ N fehlende Teile merken“ – nur erschienene, ungesehene, noch nicht gemerkte Titel. Meldung antippen = rückgängig.
- **📺 Wer ist wann dabei? – jetzt auch für Filmreihen:** Im Titel-Fenster eines Films aus einer Reihe. Raster Person × Teil (1., 2., … mit Jahr), „Immer dabei“-Gesichter oben, kleinere Rollen zuschaltbar, Feld antippen zeigt die Rolle im jeweiligen Film.
- **📈 Serien-Kurve:** Neuer Knopf bei Serien. Jede Folge ist ein Punkt (TMDB-Bewertung), Staffeln farbig mit Durchschnittslinie, beste Folge und beste/schwächste Staffel. Punkt antippen zeigt Titel und Datum. Im selben Fenster zwischen 🟩 Heatmap und 📈 Kurve umschaltbar.
- **Wer ist wann dabei (Verbesserungen nach Code-Prüfung):** Doppelrollen zählen einmal; bei langen Reihen werden erst die Wichtigsten ausgewählt; Ladefehler werden angezeigt und beim nächsten Öffnen neu versucht.
- **📦 Prime-Channels als Sammeldienst:** In „Meine Dienste“ ganz oben neben 🆓 Gratis – ein Haken für alle Prime-Video-Channels, einzeln aufklappbar. In der Dienste-Leiste ein 📦-Knopf statt vieler Logos; in Hinweisen „📦 N Prime-Channels“.
- Serien-Kurve: Staffel-Beschriftung farbig, Überschrift und Hilfetext passen sich an (Heatmap/Kurve).
- **📡 Dienst im Klartext auf Kacheln:** Ist 🆓 (oder 📦) in der Dienste-Leiste aktiv, nennt jede Kachel den Dienst („📡 Arte, ZDF“) – auch in der normalen Suche, nicht nur beim Stöbern.
- Prime-Channels (Korrekturen aus Code-Prüfung): 📦-Knopf zeigt ◐, wenn nur einzelne Channels gefiltert sind (antippen = zurücksetzen); in „nur bei …“ werden Channels weiter einzeln genannt, damit man weiß, welchen man braucht.
- **🔍 Zoom für Sammelkarten:** Doppeltippen auf die Vorderseite öffnet das Bild groß und gleich gezoomt (zwei Finger / Doppeltipp wie bei Bannern, Zurück schließt erst den Zoom). Personenfotos waren schon über die Foto-Galerie zoombar.
- Dienst-Hinweis (Korrekturen aus Code-Prüfung): 📡 erscheint auch bei teilweise gefiltertem Sammeldienst; lange Dienst-Listen werden nach 4 Namen mit „+N weitere“ gekürzt; schneller bei vielen Kacheln.
- **⏳ Nachladen beim Scrollen:** Merkliste und Gesehen zeigen erst 60 Kacheln, der Rest kommt beim Scrollen. Gemessen mit 600 Titeln und Handy-ähnlich gebremster CPU: erste Anzeige ≈ 500–620 ms → 115–125 ms, Poster-Downloads beim Start 199 → 60. Die Suche in der Liste findet trotzdem alle Titel. (Filmografie war schon auf 80 Titel begrenzt.)
- Zoom (Korrekturen aus Code-Prüfung): Doppeltipp auf Sammelkarten klappt auch während der Drehung; im Datensparmodus kleineres Bild; Dienst-Listen im CSV-Export und Titel-Fenster wieder ungekürzt (gekürzt nur in der Statuszeile).
- Nachladen (Korrektur aus Code-Prüfung): Neuzeichnen der Liste (z. B. nach Bewerten) behält die Scrollposition.
- **📥 Import ohne Datum = „nachgetragen“:** Datei-Importe (Letterboxd, IMDb, Trakt, Netflix) ohne Datum zählen nicht mehr als „heute gesehen“, sondern als nachgetragen – die Vorschau zeigt, wie viele das sind. Gleiches gilt für „alle 👁“ bei der Listen-Übernahme (ab 2 Titeln). Einzeln als gesehen markieren bleibt „heute“.
- Korrekturen aus Code-Prüfung: Merkliste behält beim Neuzeichnen die Scrollposition.
- **Aus der Ideenrunde (von Hilfs-Agenten vorgeschlagen und bewertet):** 📋 Filmabend-Rad aus einer eigenen Liste drehen · ↶ „✓ gesehen“ bei „Als Nächstes“ lässt sich zurücknehmen (Meldung antippen) · 📅 Kalender startet immer beim aktuellen Monat, Knopf „Heute“ nach dem Blättern, Tag mit Termin antippen hebt ihn in der Liste hervor.
- Merkliste: Ladefehler beim Neuzeichnen lässt die alte Liste vollständig stehen.
- 📡-Zeile auf Kacheln war nur in der Listenansicht sichtbar (beim Durchsehen der Screenshots aufgefallen, Test prüft jetzt die Sichtbarkeit).
- Rückgängig (Korrekturen aus Code-Prüfung): Doppeltipp auf „✓ gesehen“ wird ignoriert; ↶ nimmt nur genau diese Folge zurück und lässt andere Änderungen stehen.

## v4.14 – Bekannte Gesichter
- **🃏 Sortierung „👀 Bekannte Gesichter“** (Sammelkarten): Personen nach der geschätzten Zeit, die du sie auf dem Bildschirm hattest. Filme zählen mit ihrer Laufzeit, Serien mit den Folgen der Person × Folgenlänge × dem Anteil, den du geschaut hast (Nebenrollen ohne Folgenzahl: geschätzt 15 % der Folgen). Jede Gruppe zeigt „👀 ≈ 152 Std.“. Auch in der ▦ Wand.
- **📈 Karriere-Knopf:** zeigt klein „TMDB“, klein „IMDb“ oder 🍅 (für TMDB und IMDb gibt es kein Emoji).

## v4.13.1 – Karriere-Knopf kürzer
- 📈 Der Bewertungs-Knopf zeigt bei Rotten Tomatoes nur noch 🍅 (statt „🍅 Rotten Tomatoes“). Bei IMDb stand der Name doppelt („IMDb IMDb“) – behoben.

## v4.13 – Zahlen-Filter, Universen in „Kennst du das?“, Karriere-Knopf
- **🎚 Zahlen-Filter** (Entdecken, der ★-Knopf ersetzt die ★-Auswahl):
  - ★ Bewertung, 📅 Erscheinungsjahr und ⏱ Laufzeit, jeweils **≥ ab**, **≤ bis** oder **= genau** – dieselbe Logik wie beim FSK-Knopf.
  - „Genau“ heißt bei der Bewertung 7,0–7,9 und bei der Laufzeit ±10 Minuten. Bei Serien zählt die Laufzeit pro Folge.
  - Jahr und Laufzeit auch frei eintippbar. Der Knopf zeigt, was aktiv ist (z. B. „★ 7+“, „📅≤1999“, „★=7📅⏱“). Gilt auch für „nur gesehene“.
- **❓ Kennst du das? → 🌠 Universen:** Fragt Wikidata in Paketen nach Franchises und fiktiven Universen deiner gesehenen und angefangenen Titel und schlägt die übrigen Titel daraus vor. Je mehr du aus einem Universum kennst, desto weiter vorn („aus „Marvel Cinematic Universe“ – davon kennst du 3“).
- **📈 Karriere-Kurve:** Der Bewertungs-Knopf ist farbig umrandet (TMDB blau, IMDb gelb, 🍅 rot). Antippen wechselt TMDB → IMDb → 🍅 und gilt danach für alle Personen. Lange auf die Kurve drücken öffnet weiterhin die Auswahl mit Erklärung. Geladen wird erst, wenn die Kurve aufgeklappt ist.
- **🍅 OMDb-Werte länger gemerkt:** Standard jetzt 30 Tage statt 7, einstellbar in ⚙ → 🍅 IMDb & Rotten Tomatoes (7 Tage, 30 Tage, 90 Tage, 1 Jahr, immer). Es werden bis zu 2500 Titel gespeichert (vorher 400).
- **Fehler behoben:** „📺 Wer ist wann dabei?“ ließ sich nur am unteren Rand seitlich wischen – jetzt überall im Raster.

## v4.12 – Gratis-Sammeldienst, Karriere-Kurve mit IMDb/🍅
- **🆓 Gratis & Mediatheken als Sammeldienst** (⚙ → 📺 Meine Dienste, ganz oben):
  - Ein Haken wählt alle 18 Gratis-Dienste und Mediatheken (ARD Mediathek, ZDF, Arte, 3sat, KiKA, Funk, Pluto TV, Joyn, Netzkino, Plex, ServusTV, TELE 5, YouTube Free, Prime Video Free …). „▾ einzeln“ klappt die Liste zum Einzeln-Wählen auf.
  - Danach zählen sie überall wie deine anderen Dienste (Entdecken, Suche, Abo-Check …).
  - In der Leiste oben erscheinen sie als **ein 🆓-Knopf** (mit Anzahl), der wie die anderen Logos funktioniert: 1× = nur Gratis, 2× = ohne Gratis, 3× = normal.
  - Lange Anbieter-Listen fassen sie zu „🆓 N Gratis-Dienste & Mediatheken“ zusammen.
- **📈 Karriere-Kurve: Bewertung wählbar**
  - ★ TMDB (wie bisher, sofort), **IMDb** oder **🍅 Rotten Tomatoes** (Anteil positiver Kritiken, 0–100 %). Die Punkte verschieben sich entsprechend, Achse und Höhepunkt passen sich an.
  - Umschalten: Knopf über der Legende antippen, **lange auf die Kurve drücken** oder ⚙ → 🍅 IMDb & Rotten Tomatoes.
  - IMDb/🍅 laufen über OMDb: beim ersten Mal eine Abfrage pro Titel (höchstens 80 pro Person, die bekanntesten zuerst), danach 7 Tage gespeichert. Titel ohne Wert werden gezählt („13 ohne Rotten-Tomatoes-Wert“).
- **🌠 Universum:** „✕ Kein Universum gefunden“ steht jetzt rot und groß da.
- **🧪 Stöbern:** Treffer aus Channels zeigen, über welchen Dienst sie kommen („📡 Arte“, „📡 Joyn“).
- **Fehler behoben:** Ein Menü in einem offenen Fenster lag dahinter und ließ sich nicht antippen. Mit der Maus schloss das Loslassen nach langem Drücken das Personen-Fenster.

## v4.11 – Universum, 🧪 Stöbern mit Themen-Suche
- **🌠 Universum** (Knopf im Titel-Fenster, Filme und Serien):
  - Fragt Wikidata nach **Franchise** (P8345), **fiktivem Universum** (P1434) und **Reihe** (P179) und zeigt alle Filme und Serien daraus, nach Erscheinungsdatum.
  - Gleich benannte Gruppen werden zusammengelegt (Marvel Cinematic Universe: 54 Filme + 28 Serien). The Boys → The Boys, Diabolical, Gen V, Vought Rising.
  - Kacheln laden erst, wenn sie ins Bild scrollen. Kommende Titel zeigen „kommt 2027“. Gesehene werden gezählt.
- **🧪 Stöbern (experimentell)** im 🎲-Menü:
  - **Worum geht's?** Eingabefeld mit Vorschlägen beim Tippen: **TMDB-Schlagwörter** (englisch) und **Wikidata „handelt von“** (deutsch oder englisch, mit Anzahl der Titel). Wählt man ein Wikidata-Thema, werden gleich die passenden englischen TMDB-Schlagwörter angeboten. Schnellknöpfe: arthouse, independent film, cult film, short film, black and white, experimental film …
  - **Channels in Gruppen:** Arthouse & Festival, Klassiker & Kult, Horror & Genre, Western, Asien & Welt, Doku & Wissen, Krimi, Gefühl, Kinder, Gratis & Mediatheken. Gruppe antippen = alle, ▾ = einzeln wählen. Gezählt werden nur Abo/Gratis, kein Leihen.
  - **ODER/UND:** Channels und Schlagwörter/Themen schließen sich standardmäßig nicht aus (ODER). Umschaltbar auf UND.
  - **⏱ Laufzeit max. X Min.** (Regler). „Länge prüfen“ holt die echte Laufzeit und sortiert falsch eingeordnete Titel aus. Die Statuszeile zeigt, wie viele das waren.
  - **Vergessene Ecke:** 🖼 ohne Titelbild · 📝 ohne Beschreibung · 🗳 kaum Stimmen (≤ 10) · 📺 in keinem Abo · 🚫 bei keinem Dienst. Tipp: „ohne Titelbild“ findet mit Reihenfolge „Neu“ deutlich mehr.
  - **Reihenfolge:** Beliebt, Neu, Alt, 🎲 Zufall (zufällige Seiten quer durch TMDB).
  - Lädt in Häppchen (bis ca. 18 Treffer pro Runde), „⬇ Weiter suchen“ bzw. Runterscrollen schaut tiefer. Prüfungen, die Anbieter oder Laufzeit brauchen, kosten eine Anfrage pro Titel.
  - Einstellungen bleiben gespeichert.
- **IMDb-Suche:** Kennt TMDB keine IMDb-Nummer, steht im Titel-Fenster „IMDb-Suche“ (Titel + Jahr) statt nichts.

## v4.10 – Wer ist wann dabei?
- **📺 Wer ist wann dabei?** Neuer Knopf im Titel-Fenster von Serien (neben Folgen-Heatmap und Serien-Netz).
  - Raster **Person × Staffel**, in jedem Feld die Zahl der Folgen. Je kräftiger die Farbe, desto mehr Folgen in dieser Staffel.
  - **Immer dabei:** Wer in mindestens 85 % aller Folgen dabei ist, steht oben als Gesichter-Zeile mit Rollennamen.
  - **Kommen & gehen:** alle anderen Hauptrollen, sortiert nach dem ersten Auftritt. So sieht man Neuzugänge und Abgänge auf einen Blick (z. B. Geralt in The Witcher nur Staffel 1–3).
  - Unterste Zeile: pro Staffel **+ neu** und **− weg**.
  - Gastrollen (nie mindestens 40 % einer Staffel und höchstens 10 % aller Folgen) sind ausgeblendet. „＋ Nebenrollen & Gäste zeigen“ holt alle mit mindestens 2 Folgen dazu.
  - Name/Gesicht antippen öffnet die Person, Feld antippen zeigt „x von y Folgen“.
  - Daten: eine TMDB-Anfrage pro Staffel, danach im Zwischenspeicher. Noch nicht gestartete Staffeln werden übersprungen.

## v4.9 – Bilder zoomen, mehr Bilder, alle Genres als Kategorien
- **🔍 Bilder zoomen:**
  - Banner im Titel-Fenster antippen → Vollbild-Galerie, startet jetzt beim angetippten Bild.
  - **Zwei Finger auseinander** oder **doppelt tippen** zoomt (bis 8×), mit einem Finger verschieben.
  - Beim Zoomen wird das Bild in **Originalgröße** nachgeladen (nicht im Datensparmodus).
  - Wieder normal: **Zurück-Taste**, Doppeltipp oder zusammenziehen. Am PC: Mausrad, ziehen, Doppelklick.
  - Gilt für alle Galerien (Titelbilder, Poster, Personenfotos).
- **🖼 Mehr Bilder:** bis zu 80 Szenenbilder und 40 Poster pro Titel statt 15 + 8. Es bleibt **eine** TMDB-Anfrage. Das Banner zeigt weiter so viele wie unter ⚙ → Daten & Bilder eingestellt.
- **🏷 Alle Genres als Standard-Kategorien:**
  - Neu: Abenteuer, Mystery, Liebesfilm, Krieg (Serien: Krieg & Politik), Western, Historie, Musik, TV-Film, Kinder, Reality, Soap, Talk, News.
  - Film- und Serien-Genres sind zusammengelegt: **Science-Fiction** findet auch Serien aus „Sci-Fi & Fantasy“, **Mystery** gilt für beides, **Thriller** nimmt bei Serien Mystery.
  - Im Serien-Modus werden doppelte Knöpfe ausgeblendet (Science-Fiction, Thriller, Abenteuer stecken dort in Sci-Fi & Fantasy, Mystery, Action).
  - Gibt es schon eine **eigene Kategorie mit gleichem Namen** (z. B. „Romantik“ statt „Liebesfilm“), bleibt die eingebaute weg.
  - Nicht gewollte Kategorien: ⚙ → Kategorien → ausblenden.

## v4.8 – FSK genau / bis / ab, Sonnensystem nach FSK
- **🔞 FSK-Knopf (Entdecken):**
  - Gilt jetzt für **Filme und Serien**. TMDB kann inzwischen auch Serien nach deutscher Freigabe filtern.
  - Standard ist **genau diese Stufe**: „FSK 12“ zeigt nur Titel ab 12, nicht mehr alles bis 12.
  - **Lange drücken** öffnet ein kleines Menü mit kurzer Erklärung: **= genau** · **≤ bis einschließlich** · **≥ ab dieser Stufe**. Der Knopf zeigt dann „FSK 12“, „FSK ≤12“ oder „FSK ≥12“.
  - Durchschalten: aus → 0 → 6 → 12 → 16 → **18**.
- **🌞 Sonnensystem:** Neue Gruppe **„🔞 FSK“**. Alle Titel der Person oder des Studios hängen an Monden für FSK 0, 6, 12, 16, 18 und „ohne FSK“, aufsteigend sortiert. Die Freigaben werden beim ersten Umschalten nachgeladen.
- **⏱ Fußzeile:** „⏱ 30 h Entwicklung seit 18.12.2026“.

---

## v4.7.2 – Kennst du aus: Jahre rechtsbündig
- **🃏 Rückseite „Kennst du aus“:** In den geteilten Zeilen steht das Jahr jeder Hälfte jetzt rechtsbündig am Ende, wie bei den ganzen Zeilen. Ein senkrechter Strich trennt die beiden Hälften.

---

## v4.7.1 – Entwicklungszeit
- **⏱ Entwicklungszeit:** In der Fußzeile („⏱ 30 h Entwicklung“) und unter ☕ Unterstützen steht, wie viel Zeit bisher in der App steckt. Stand: ca. 30 Stunden vom 18.12. bis 21.12.2026. Gezählt wird aktive Arbeitszeit, Pausen über 30 Minuten zählen nicht. Der Wert wird von Hand nachgetragen.

---

## v4.7 – Pfad: alle Titel & Leute, Karten-Raster, Rückseite aufgeräumt
- **🧵 Entdeckungspfad – alle Titel / alle Leute:** Unten rechts „🎬 Alle Titel“ (bei einer Person) bzw. „👥 Alle Leute“ (bei einem Titel). Darunter eine Leiste zum seitlichen Durchwischen mit Plakaten/Gesichtern, Jahr und Rolle, ✓ gesehen / ★ gemerkt, schon im Pfad = blasser. Titel sortierbar: 🔥 Bekannt / 🆕 Neu.
  - **Antippen oder ↑ hochwischen** = wird der nächste Schritt im Pfad (wie die Knoten oben). **Lange drücken** = Titel- bzw. Personen-Fenster öffnen.
  - Beim Aufklappen hüpfen die Kacheln kurz, kleine graue ︿-Pfeile zeigen, dass man sie hochwischen kann. Die Leiste wechselt mit jedem Schritt zwischen Titeln und Leuten.
- **🃏 Karten im Titel-Fenster:** „🃏 N Karten“ zeigt die Karten jetzt als Raster (3 nebeneinander) direkt über dem Titel. Antippen = groß, Zurück = wieder das Raster. „In der Karten-Sammlung zeigen“ führt wie bisher in 👤/🃏.
- **🃏 Blättern im Kreis:** ‹ und › gehen nach der letzten wieder zur ersten Karte und umgekehrt – egal, mit welcher Karte man anfängt.
- **🃏 Rückseite „Kennst du aus“** (statt „Mit dir gesehen“):
  - Filmreihen werden zusammengefasst, z. B. „Harry Potter 1–8 · 2001–11“.
  - Feste Höhe von 7 Zeilen. Ab dem 8. Titel teilen sich die Zeilen von unten in zwei Hälften (Titel kürzer, Jahr dahinter), so passen bis 14 Titel. Darüber steht „+ N weitere“.

---

## v4.6.1 – Genre-Streifen komplett, Holo abschaltbar
- **🌈 Genre-Streifen** unten am Poster zeigen jetzt alle Genres eines Titels (bis 8), vorher wurden nach 4 abgeschnitten (z. B. The End of Evangelion: 6).
- **✨ Holo-Karten:** Unter ⚙ → 🃏 Sammelkarten lassen sich der wandernde Glanz und die Glitzer-Punkte einzeln abschalten. Der Regenbogen-Rahmen und das „✨ Holo“-Schild bleiben.

---

## v4.6 – Entwicklermodus
- **🛠 Entwicklermodus** (⚙ → 🛠 Entwickler, Standard aus). An: kleiner Zähler unten links („🛠 31 Anfr. · 0,9 s“, gelb während geladen wird, ⚠ bei Fehlern). Antippen öffnet das Entwickler-Fenster, das auch ohne Schalter über ⚙ und ⓘ → „Alles auf einen Blick“ erreichbar ist.
  - **📡 TMDB-Anfragen** seit App-Start: Anzahl, Dauer Ø/längste, Treffer aus dem Zwischenspeicher (Titel, Dienste, doppelte Anfragen gespart) mit Quote, Fehler und Wiederholungen. Zähler auf 0 setzbar.
  - **⏱ Ladezeiten:** jede Seite, jedes Titel- und Personen-Fenster mit Dauer und Zahl der Anfragen.
  - **🐞 Fehler-Protokoll:** die letzten 60 Fehler, auch über Neustarts hinweg, zum Kopieren. Schlüssel werden vorher unkenntlich gemacht.
  - **🧹 Zwischenspeicher einzeln leeren:** zuletzt geöffnete Titel, OMDb-Werte, Besetzungs-Index, Studios, Posterfarben, Folgen-Zahlen, Merkliste-Schnellansicht, Karten-Daten (mit Rückfrage). Deine Listen bleiben.
  - **📲 App-Version:** Hintergrund-Dienst, Offline-Speicher, „🔄 Erzwingen“ holt die App neu vom Server.
  - **Titel-Fenster:** IDs (TMDB, IMDb, Wikidata) und „Rohdaten“ (TMDB-Antwort zum Ansehen und Kopieren).
- **❓ Kennst du das?:** Zurück (Taste oder ←) führt aus einer Runde erst ins ❓-Menü – dort steht, wie viele Antworten noch nicht übernommen sind – und erst beim nächsten Zurück raus.

---

## v4.5.1 – Kennst du das? verfeinert, Sortierungen, Gesehen-Menü
- **❓ Kennst du das?**
  - „ⓘ Details & Trailer“ (oder Titel antippen) öffnet das normale Titel-Fenster; ◀ zurück führt zur gleichen Karte.
  - Das Wisch-Schild (gesehen/nein/unsicher) erscheint mittig auf der Karte.
  - **Kurz prüfen:** ☆ pro Titel = zusätzlich auf die Merkliste (auch wenn gesehen), „☆ alle“ für alle auf einmal, Ziel-Liste wählbar. Oben umschaltbar: Gesehen = früher / heute.
  - Neue Einstellung „📅 Gesehen gilt als ‚früher gesehen‘“ (Standard an). Auf „heute“ gesetzt, zählen Filme mit Datum und im Tagebuch.
  - Gemerkte Titel (☆ oder ↓) kommen nicht mehr in die Runde zurück.
- **↕ Sortierung:** Merkliste „Gemerkt“ heißt jetzt „Zuletzt hinzugefügt“. Gesehen hat neu „Zuletzt eingetragen“ (auch nachgetragene Titel ohne Datum landen oben).
- **👁 Gesehen lange drücken:** ☆ Auch merken (bleibt gesehen) · ↩ Doch nicht gesehen (→ Merkliste; abgehakte Folgen bleiben) · 🔄 Nochmal schauen: Folgen auf 0, bleibt gesehen und kommt auf die Merkliste (mit Rückfrage).
- **💾 Sicherung:** enthält jetzt auch die Kennst-du-das-Antworten (nein/unsicher/offen) und die Karten-Ansicht. Die Speicher-Anzeige erklärt, was davon in die Sicherung kommt.

---

## v4.5 – Kennst du das?, Zurück-Taste, Langes Drücken überall
- **❓ Kennst du das?** (Reiter Gesehen → ❓): Gesehen-Liste per Wischen nachpflegen. Große Karte mit Titelbild, Jahren, Status (abgeschlossen/läuft/abgesetzt), „heute bei …“ (auch: „nicht bei deinen Diensten“) und Link „Bei … nachsehen“.
  - **Wischen:** → gesehen · ← nicht gesehen · ↑ unsicher · ↓ auf die Merkliste (abschaltbar, Standard aus). Alles auch als Knöpfe, ↶ Rückgängig. Unten bleibt freie Wischfläche.
  - **Serien:** Staffel-Plakate mit Jahr und Folgenzahl antippen = diese Staffeln gesehen, nichts antippen = alle. Spätere Staffel angetippt → Nachfrage „Staffel 1–4 auch?“. Lange drücken = Kurzbeschreibung der Staffel. Plakate werden kleiner oder weggelassen, damit alles aufs Display passt.
  - **Quellen:** 🎲 App rät (Lücken in Filmreihen, Empfehlungen zu deinen Lieblingen, Leute, die du oft siehst, alte Merkliste-Einträge) · 🏷 Kategorie mit Zeitraum und Bekanntheit · 👤 Person mit „Kennst du wahrscheinlich“, „Beliebt“ und Suche, mehrere verknüpfbar (Duos zuerst) · 🎬 Reihen & Ableger (Spin-offs, Serie/Film mit gleichem Namen) · 🔥 Top-Listen · ❓ Unsichere.
  - **Kurz prüfen:** Nach 20 Titeln (einstellbar) eine Liste zum Korrigieren – erst „Übernehmen“ speichert. Nachgetragenes zählt **ohne Datum** (nicht in Letzte 30 Tage, Tagebuch, Monatsrückblick). Teilweise gesehene Serien landen im 📺 Fortschritt. „Nicht gesehen“ kommt nicht wieder (⚙ → 👁 vergessen).
- **👁 Langes Drücken überall:** Jede Titel-Kachel (Entdecken, Trends, Personen, Empfehlungen, Fenster …) lange drücken → 👁 Schon gesehen (früher, ohne Datum) · 👁 Gerade gesehen (heute) · ☆ Merken · ❤ Liebling. Bei Serien danach: Alle Folgen abhaken · Jetzt nicht · 📺 Folgen einzeln.
- **◀ Zurück-Taste:** führt immer zur vorherigen Seite – auch wenn ein Titel aus einer Person heraus geöffnet wurde (Titel → Person → Titel → zurück → zurück), bei Empfehlungen im Titel, bei 👤/🃏 und mit den ←-Knöpfen in den Fenstern.
- **🧵 Entdeckungspfad:** Eine schon aufgeklappte Person nochmal antippen öffnet sie mit allen Filmen & Serien.
- In Gesehen steht bei nachgetragenen Titeln „nachgetragen“ statt eines Datums.

---

## v4.4.5 – Karten: Titelbild ganz, Folgen rechts
- **🃏 Titelbild:** Kein „🎬 Titelbild“-Schild mehr. Das Bild wird nicht mehr verkleinert oder hineingezoomt, sondern ganz im normalen Bildrahmen gezeigt.
- **🃏 Kachel-Reihenfolge:** Folgen/Laufzeit steht rechts außen (gut mit dem rechten Daumen erreichbar), TMDB ★ links.
- **🃏 Staffel-Liste:** Beim Aufklappen fährt die Karte so weit nach unten, dass die ganze Liste zu sehen ist.

---

## v4.4.4 – Titelbild erkennbar, Folgen pro Staffel
- **🃏 Titelbild erkennbar:** Gibt es kein Bild der Person, zeigt die Karte ein Titelbild – jetzt bewusst anders als ein Szenenbild: verkleinert in der Mitte, unscharfer Rand, Hinweis „🎬 Titelbild“ und bevorzugt mit Titel-Schriftzug. So wirkt es nicht mehr, als wäre die falsche Person gemeint (z. B. Saul auf Nachos Karte).
- **Gruppenplakate sicher erkannt:** Beim Öffnen einer Karte holt die App kurz die markierten Bilder aller Hauptfiguren des Titels. Ist ein Plakat bei mehreren markiert (z. B. Geralt, Yennefer und Ciri auf denselben Witcher-Plakaten), gilt es als Gruppenbild – unabhängig davon, welche Karte du zuerst öffnest. Szenen, auf denen nur diese Person markiert ist, werden bevorzugt.
- **🃏 Folgen 49/63:** Die Kachel zeigt Folgen mit der Figur von allen Folgen. Antippen klappt eine Liste pro Staffel auf („Staffel 3 · 8/10“). Welche Folgen genau, gibt TMDB nur einzeln pro Folge her – pro Staffel reicht eine Anfrage.
- **📈 Karriere-Kurve:** Im Infokasten zu einem Punkt steht der Öffnen-Knopf jetzt mittig, darüber die Rolle und bei Serien „📺 in N Folgen“.

---

## v4.4.3 – Mehr Abwechslung bei den Kartenbildern
- **Stichprobe (99 Hauptfiguren aus 12 Serien und 8 Filmen):** Nur 35 % haben bei TMDB ein Bild, auf dem die Person markiert ist (9 Szenen, 26 Plakate). Bei fast allen anderen fehlen die Markierungen bei TMDB selbst – das tragen Freiwillige von Hand ein (Game of Thrones 6/6, Stranger Things 0/6).
- **Alle Seiten lesen:** Markierte Bilder werden jetzt über bis zu 5 Seiten gelesen, nicht nur die erste.
- **Andere Titelbilder statt Gruppenbild:** Hat TMDB nichts Markiertes, bekommt jede Karte eines Titels ein anderes Titelbild ohne Text (z. B. jede Stranger-Things-Figur ein eigenes Motiv). Ein Ensemble-Plakat, auf dem alle markiert sind, zählt nur für eine Karte.

---

## v4.4.2 – Reiter 👤/🃏
- **👤/🃏 Personen-Reiter** sieht jetzt aus wie 🔥/🎬/🏢 daneben: beide Symbole nebeneinander, das aktive hell, das andere grau. So sieht man gleich, dass es dort auch die Sammelkarten gibt.
- **🧭 Übersichtlich-Modus** ist jetzt **standardmäßig aus** – die App bleibt, wie sie gewachsen ist. Einschalten unter ⚙ → 🧭.

---

## v4.4.1 – Eigene Bilder für jede Figur
- **🃏 Szenenbild pro Figur:** Bisher hatten alle Karten einer Serie dasselbe Titelbild. Jetzt sucht die App bei TMDB nach Bildern, auf denen genau diese Person markiert ist:
  1. **Szenenbilder** (bei Serien aus einzelnen Folgen) – z. B. Lagertha, Björn und Floki aus Vikings je mit eigenem Bild. Zwei Karten desselben Titels bekommen möglichst nicht dasselbe Bild.
  2. Sonst ein **Plakat** der Person, oft ein Figurenplakat (z. B. Harry, Ron, Hermine) – Ausschnitt oben, damit das Gesicht sichtbar ist.
  3. Erst wenn TMDB gar nichts hat, bleibt das Titelbild (Gruppenbild).
- Vorher wurden Bilder aus Folgen und Bilder mit der Sprache „ohne Text“ aussortiert – deshalb kam fast immer das Gruppenbild.

---

## v4.4 – Übersichtlich-Modus
- **🧭 Übersichtlich-Modus** (⚙ → 🧭; seit 4.4.2 Standard aus). Alles, was die Bedienung umbaut, hängt an diesem Schalter – aus = die App ist wieder so, wie sie bis 4.3 gewachsen ist:
  - **Umschaltleiste** unter den Reitern 🔥/🎬/🏢 („🔥 Trends | 🎬 Kino | 🏢 Studios & Sender“) und 👤/🃏 („👤 Personen | 🃏 Sammelkarten“). Nochmal auf den Reiter tippen geht weiterhin.
  - **Sprungleiste** oben in der Statistik: ein Knopf pro Feld (Letzte 30 Tage, Seh-Jahr, Leben in Filmen, Radar, Filmwelt …). Neue Felder kommen automatisch dazu.
- **🧭 Alles auf einen Blick** (ⓘ, immer da): jede Funktion mit Fundort und „hinbringen ›“ – öffnet den Reiter oder das Fenster direkt. Verschiebt nichts.
- **🃏 Vorderseite:** Kennt Wikidata die Figur nicht, füllt TMDB auf: „Zum Film / Zur Serie / Zur Reihe“ mit Genre, Slogan, Regie bzw. Idee von, Studio bzw. Sender, Land und Schlagwörtern (die gibt es bei TMDB nur auf Englisch).

---

## v4.3 – Schneller, sicherer, mehr Karten
- **⚡ Merkliste startet sofort:** Bei großen Merklisten (400+ Titel) fragt die App für jeden Titel Verfügbarkeit und Details bei TMDB ab – das dauerte ein paar Sekunden. Jetzt erscheint sofort die Liste vom letzten Mal („⚡ Merkliste vom letzten Mal – prüfe …“), die frische Prüfung läuft im Hintergrund und ersetzt sie dann.
- **🗄 IndexedDB:** Die großen Karten-Zwischenspeicher (Besetzungen, Wikidata, Rollen) und der Merkliste-Schnellstart liegen jetzt in IndexedDB statt in localStorage. Beides liegt im Browser auf deinem Gerät; IndexedDB hat aber keine 5-MB-Grenze. Beim ersten Start ziehen die Daten automatisch um. Der Speicher-Check zeigt die neue Zeile „🗄 Karten-Zwischenspeicher“.
- **🃏 ▦ Wand:** Alle Karten als dichte Bilderwand, Rahmenfarbe = Seltenheit. Antippen öffnet die Karte.
- **🃏 📊 Deine Sammlung:** Karten, Personen, Titel, Holo, Verteilung Gold/Silber/Bronze/Normal, am meisten gesehen, zuletzt neu – plus **🏅 Sammelziele** mit Fortschrittsbalken (nächste Karten-Marke, 5× Bronze, 3× Silber, 1× Gold, erste Holo, alle Rollen einer Person).
- **🃏 Karten im Titel-Fenster:** „🃏 N Karten“ neben Ensemble-Radar und Pfad springt direkt zu den Karten dieses Titels (bei Filmreihen zur ganzen Reihe).
- **🗓 Letzte 30 Tage:** Neues Feld oben in der Statistik – Stunden, Folgen, Filme, Titel mit ▲/▼ zum Monat davor, meistgeschaute Serie, Top-Genre und neu dazugekommene Genres, 5-Sterne-Titel.
- **💾 Sicherungs-Erinnerung:** Nach 30 Tagen ohne Sicherung erscheint unten ein Hinweis mit „⬇ Jetzt sichern“ (lädt direkt herunter) und „Später“ (7 Tage Ruhe). Abschaltbar wie bisher über die Benachrichtigungen.

---

## v4.2.2 – Liste statt Textblock
- **🃏 Rückseite:** „Mit dir gesehen“ ist jetzt eine Liste – ein Titel pro Zeile, das Jahr rechts. Bis zu 8 Titel, danach „+ N weitere“.

---

## v4.2.1 – Filmreihen-Karten
- **🃏 Filmreihen:** Figuren aus Filmreihen bekommen **eine Karte für die ganze Reihe** statt für einen einzelnen Teil. Hagrid steht z. B. als „Harry Potter Filmreihe · 2001–2011 · 8 Filme“ da; gezählt werden alle gesehenen Teile, in denen die Person mitspielt. Laufzeit zeigt die Summe der Reihe.
- **Rückseite – Abweichungen fallen auf:** „Gestorben“ ist hinterlegt und mit † markiert, das Porträt wird grau mit kleinem †. Preise für genau diese Rolle sind mit ★ hervorgehoben.
- **❤ Langes Drücken:** Am Handy wurde der erste Tipp im Menü verschluckt, man musste zweimal drücken. Jetzt reicht ein Tipp.

---

## v4.2 – Karten mit mehr Charakter
- **🃏 Rückseite neu:** Unter dem Namen steht die Wikidata-Kurzbeschreibung („britische Schauspielerin (1934–2024)“). Steckbrief jetzt mit Geburtsname, Pseudonym, Wohnort, Augen- und Haarfarbe. Neu: **Familie** (Ehe, Kinder, Geschwister) und **Außerdem** (andere Berufe, z. B. Sängerin, Regisseur).
- **Preise kompakt:** „🏆 3 gewonnen · 6 Nominierungen“, darunter der bekannteste Preis (Oscar vor Emmy, Golden Globe, BAFTA …) und die Preise für genau diese Rolle.
- **Raus:** Biografie-Auszug (steht im Personenfenster, war oft mitten im Satz abgeschnitten) und Werdegang.
- **🃏 Vorderseite:** neu Titel/Rang, Wesen (z. B. „fiktiver Mensch · weiblich“), Fähigkeiten, Verbündete, Gegner, Erschaffen von. **Todesursache** nur, wenn unter ⚙ → 🃏 Sammelkarten eingeschaltet (Spoiler, Standard aus).
- **⚙ → 🃏 Karten neu einlesen:** löscht den Zwischenspeicher der Karten, Gesehenes und Fortschritt bleiben. Die Karten entstehen still neu.
- **✨ Holo bei Serien:** Als Hauptrolle zählen die zwei mit den meisten Folgen, nicht mehr die ersten zwei in der TMDB-Reihenfolge.
- **❤ Langes Drücken** auf eine Kachel in Merkliste/Gesehen öffnet ein kleines Menü: ❤ Liebling · 👁 Schon gesehen bzw. ☆ Zurück auf die Merkliste · ✕ Abbrechen. Nichts passiert ohne Bestätigung.
- **🌌 Titel-Universum:** eigene Auswahl Alle / 🎬 Filme / 📺 Serien (startet mit der Auswahl oben) und noch mehr Abstand zwischen den Knoten.

---

## v4.1 – Seltenere Karten, Lieblinge, Aufräumen
- **🃏 Karten freischalten:** Serien bringen erst Karten, wenn du mindestens 80 % der erschienenen Folgen abgehakt oder die Serie als gesehen markiert hast. Filme aus einer **Filmreihe** (Harry Potter, 28 Days Later …) erst, wenn alle bisher erschienenen Teile gesehen sind. Pro Serie höchstens 6 Hauptrollen.
- **✨ Holo ist jetzt sehr selten:** Der Titel ist komplett gesehen **und** die Rolle ist eine der zwei Hauptrollen **und** du hast mindestens **Silber** bei der Person (8 gemeinsame Titel oder die Hälfte ihrer bekannten Titel).
- **Gezählt** für Bronze/Silber/Gold wird, was du gesehen hast oder bei Serien mindestens zur Hälfte geschaut hast.
- **Rückseite voller:** neu „Kurz erzählt“ (Biografie-Auszug von TMDB), „Karriere“ (aktiv seit, Zahl der Filme/Serien/Regie, bekannt für), „Mit dir gesehen“, und wenn es keine Preise für genau diese Rolle gibt, die Zahl ihrer Auszeichnungen.
- **Wikidata zuverlässiger:** Die Karten holen ihre Daten jetzt über die normale Wikidata-Schnittstelle statt über die oft überlastete Abfrage-Datenbank. Fehler werden nicht als „nicht gefunden“ gespeichert, beim nächsten Öffnen wird es erneut versucht. Unten steht „Wikidata Q…“ oder „bei Wikidata nicht gefunden“.
- **❤ Lieblinge:** In Merkliste und Gesehen lange auf eine Kachel drücken. Lieblinge stehen ganz oben (Filter gelten weiter) und in der Merkliste auch vorne bei „Als Nächstes“. Nochmal lange drücken nimmt das Herz weg.
- **🗑 Eigene Liste löschen:** lange auf die Liste drücken → rote Rückfrage mit der Zahl der Titel. Die Titel bleiben auf der Merkliste.
- **🆕 Neu & bald in Gesehen:** zeigt gesehene Serien mit gerade erschienener oder bald kommender Folge/Staffel.
- **Fenster obenauf:** Sonnensystem, Serien-Netz, Pfad und Universum werden nach oben geholt, auch wenn sie schon unter einem anderen Fenster offen waren. Ebenso Personen-Netz und „Wie viele Schritte“.
- **🌌 Titel-Universum:** Knoten stoßen sich stärker ab, weniger Haufen in der Mitte.
- **⚙ 🛠 Entwickler:** Schalter für einen Wikidata-Link bei Personen neben IMDb und TMDB.

---

## v4.0.1 – Karten suchen und zuklappen
- **🔍 Suche im Album:** Das Feld unter den Sortier-Knöpfen findet Karten nach Figur, Person oder Titel („white“, „keanu“, „breaking“). Die Zeile oben zeigt „3 von 17 Karten für …“. Die Suche bleibt stehen, wenn du eine Karte öffnest und wieder schließt.
- **▾ Gruppen zu- und aufklappen:** In „Nach Person“ und „Nach Titel“ klappt ein Tipp auf den Namen die Gruppe zu oder auf. „▸ Alle zu“ / „▾ Alle auf“ macht das für alle auf einmal. Was zu ist, bleibt gespeichert; beim Suchen sind die Treffer immer offen.

---

## v4.0 – Sammelkarten
- **🃏 Album im Personen-Reiter:** Bist du schon bei 👤 Personen, schaltet ein zweiter Tipp auf den Reiter zu deinen Sammelkarten; das Symbol wird dann zu 🃏. Nochmal tippen = zurück zu den Personen.
- **Karten entstehen von selbst** aus deinen gesehenen Titeln (👁 Gesehen und Serien mit abgehakten Folgen). Jede **Hauptrolle** wird eine Karte: bei Filmen die ersten vier im Abspann, bei Serien alle, die in mindestens der Hälfte der Folgen dabei sind wie die Hauptfigur. Dieselbe Figur in mehreren Filmen einer Reihe (Neo in allen Matrix-Filmen) ist eine Karte.
- **Vorderseite = die Figur:** Name der Rolle, Szenenbild, „Die Figur“ (Beruf, voller Name, Decknamen, Geburtstag, Wohnort, Familie) und „Welt“ (basiert auf, inspiriert von, Handlungsorte, Drehorte, Themen, fiktives Universum mit ✓ für Gesehenes). Unten Folgen bzw. Laufzeit, Alter beim Dreh, Alter der Figur und TMDB ★.
- **Rückseite = die Person:** Steckbrief (Geburt, Staatsangehörigkeit, Religion, Sprachen, Größe), Werdegang (Schulen), Unterschrift, **nur Preise für genau diese Rolle**, Rollen-Punkte (gesammelt / bekannte Hauptrollen) und „👤 Alles über …“. Antippen oder ↻ dreht die Karte um, ‹ › blättert.
- **Daten von Wikidata** (frei, ohne Schlüssel), geladen erst beim Öffnen einer Karte und dann zwischengespeichert. Was Wikidata nicht kennt, fehlt einfach – keine leeren Zeilen.
- **Seltenheit:** Bronze ab 3, Silber ab 8, Gold ab 15 gemeinsam gesehenen Titeln – oder 25 / 50 / 75 % ihrer bekannten Titel (ab 200 Bewertungen). **✨ Holo** mit Raster und Glanz, wenn du die Serie komplett (alle erschienenen Folgen) oder die ganze Filmreihe gesehen hast.
- **Sortieren:** Nach Person · Nach Titel · Seltenheit · Neueste. **? Nur fehlende** zeigt die noch fehlenden Hauptrollen einer Person als Platzhalter (bis zu 8 je Person); antippen öffnet den Titel.
- **🃏 Neue Karte:** Wird durch Gesehen oder die letzte Folge eine Karte frei oder eine Karte Holo, sagt die App Bescheid. Das allererste Einlesen bleibt still.
- Zwischenspeicher der Karten lässt sich unter ⚙ → Daten wie die anderen leeren; deine Karten entstehen danach einfach neu.

---

## v3.8.1 – Sprachfilter standardmäßig aus
- **🗣 Sprachfilter aus:** Bisher fielen Titel in anderen Originalsprachen als Deutsch/Englisch raus, wenn sie bei TMDB unter 500 Bewertungen hatten – damit verschwanden fast alle J- und K-Dramen. Jetzt ist der Filter standardmäßig **aus**, alle Sprachen werden gezeigt.
- **Einschaltbar** unter ⚙ → 🗣 Sprachen. Neu: „Andere Sprachen trotzdem zeigen ab … Bewertungen“ mit nie / 50 / 100 / 200 / 500, Standard 100.
- **Kategorien mit eigener Originalsprache** (z. B. eine eigene „J-Drama“ = Drama + Japanisch) zeigen ihre Sprache immer, auch bei eingeschaltetem Filter – wie bisher schon „Anime“.

---

## v3.8 – Aufräumen, Suchen, mehr über Personen
- **🔧 Werkzeug in Merkliste und Gesehen:** Ein Tipp auf 🔧 (rechts neben Alle · Filme · Serien) blendet an jedem Titel ein 👁 ein, in Kacheln und Liste. 👁 schiebt den Titel zu Gesehen, nochmal tippen macht es rückgängig. In Gesehen ist es ein ☆, das den Titel zurück auf die Merkliste holt. Nochmal 🔧 = fertig, dann verschwinden die Knöpfe wieder. Gedacht zum schnellen Aufräumen nach einem großen Import.
- **🔍 Suche in Merkliste und Gesehen:** Das Feld neben Alle · Filme · Serien durchsucht nur die gerade offene Liste, mit Trefferzahl.
- **📋 Prüfliste:** Aufs Bild tippen öffnet den Titel über der Liste – Trailer, Staffeln, Beschreibung. Schließen führt zurück an dieselbe Stelle, die Haken bleiben.
- **🏷 Serienstatus farbig:** ● läuft weiter (türkis), ✓ abgeschlossen (gold), abgesetzt :/ (rot), in Planung (grau).
- **✓ Fertig geschaut → Gesehen:** Ist eine Serie abgeschlossen oder abgesetzt und du hakst die letzte Folge ab, landet sie automatisch bei Gesehen. 👁 im Titel holt sie zurück auf die Merkliste. Abschaltbar unter ⚙ → 👁 Gesehen & Fortschritt.
- **👤 Personen:** Unter jedem Titel steht die Rolle („als Din Djarin“, bei Leuten hinter der Kamera „Regie“, „Drehbuch“ …) und bei Serien „7 von 73 Folgen“ – so siehst du, ob es eine Hauptrolle oder ein Gastauftritt war.
- **👁 Kennst du aus:** zeigt die Rolle dazu, z. B. „Pedro Pascal · Narcos als Javier Peña“. Auch im Ensemble-Radar beim langen Drücken.
- **⊞ Bilder als Raster:** In der Bildergalerie (Personenfotos und Titelbilder) zeigt „⊞ Alle“ alle Bilder auf einen Blick, auch mit zwei Fingern zusammenziehen. Antippen springt zum Bild.
- **💬 Erklärtexte abschaltbar:** ⚙ → 💬 Erklärtexte. Ein Hauptschalter und vier Bereiche: Titel- & Personenfenster · Merkliste, Gesehen & Schnell merken · Grafiken & Extras · Einstellungen. Meldungen wie „4 Titel gefunden“ bleiben.
- **🔭 Ideen & Grenzen:** neuer Eintrag „Direktlinks in die App jedes Dienstes“ – warum das (noch) nicht geht.

---

## v3.7 – Gesehenes gleich richtig einsortieren
- **👁 im Schnell-Merken-Fenster:** Jeder Treffer hat neben ☆ ein 👁. Damit kommt der Titel zu **Gesehen** und nicht auf die Merkliste; war er gemerkt, fliegt er dort raus. Nochmal antippen nimmt das Gesehen zurück.
- **📋 Prüfliste:** Je Zeile schaltet ein Knopf zwischen ☆ merken und 👁 gesehen um, oben „alle ☆“ und „alle 👁“. Der Übernehmen-Knopf zeigt die Aufteilung, z. B. „✓ 20 übernehmen · ★ 15 in ‚Von Netflix‘ · 👁 5“. Bei gesehenen Serien hakt ein Schalter auf Wunsch gleich alle erschienenen Folgen ab.
- **„Alles gesehen?“ bei Serien:** Markierst du eine Serie als gesehen (im Titel oder mit 👁 beim Schnell-Merken), fragt ein kleines Fenster: „Friends: 10 Staffeln · 228 Folgen bisher erschienen“. **✓ Alle Folgen abhaken** trägt sie im 📺 Fortschritt ein, **✕ Nur als gesehen** macht es wie bisher. Bei Filmen und bei schon komplett abgehakten Serien kommt keine Frage. Läuft die Serie noch, erscheinen neue Folgen später unter ▶ Weiterschauen und in 🔔.
  - Abgehakte Folgen zählen **nicht** im Tagebuch als heute geschaut, die Statistik bleibt sauber. Kein Konfetti.
  - **Abschaltbar:** „Nicht mehr fragen“ direkt im Fenster oder neu unter ⚙ → **👁 Gesehen & Fortschritt**.

---

## v3.6.1 – Mehr Platz für die Prüfliste
- **📋 Liste einfügen:** Nach „Titel suchen“ klappen Erklärung, Knöpfe und Textfeld weg, die Prüfliste nutzt das ganze Fenster (gemessen: 571 statt etwa 150 Pixel Höhe auf einem Pixel 7). „✎ Liste bearbeiten“ holt das Textfeld mit dem eingefügten Text zurück.

---

## v3.6 – Schnell merken, Sprache & Liste einfügen
- **＋ Titel** steht in der Merkliste ganz vorne und öffnet das Fenster **Schnell merken**. Die Merkliste bleibt dahinter.
  - **Suchen & Sprechen:** Titel tippen oder 🎤 antippen und sprechen. Der 🎤-Knopf der App nutzt die Spracherkennung des Browsers; Chrome schickt die Aufnahme dafür an Google. Alternativ geht das Mikrofon der Tastatur. Exakte und bekannte Treffer stehen oben, jeder mit „▶ bei dir auf …“ oder „nicht bei dir · …“.
  - **☆ am Treffer** merkt sofort. **Aufs Bild tippen** öffnet den Titel (z. B. Folgen abhaken), ← führt zurück ins Fenster, Suche und Treffer bleiben stehen. **✕** leert das Feld für den nächsten Titel.
  - **Landet in:** Alles Gemerkte kommt zusätzlich in eine Liste. „＋ Von Netflix / Von Disney Plus …“ legt sie mit einem Tipp an, für jeden deiner Dienste. Das gilt auch, wenn du im geöffneten Titel auf ☆ tippst.
  - **📋 Liste einfügen:** „Prompt kopieren“ gibt einen fertigen Text für eine KI deiner Wahl: Titel von Screenshots ablesen, ein Titel pro Zeile, „Titel (Jahr)“, „?“ bei Unsicherheit. Die Antwort, eine abgetippte Liste oder eine CSV-Datei mit Titel-Spalte einfügen → „Titel suchen“. Die **Prüfliste** zeigt jeden Treffer mit Bild; sichere sind angehakt, bei unsicheren gibt es eine Auswahl anderer Treffer. Nummerierungen, Aufzählungszeichen und Doppelungen werden entfernt, aus Netflix-Verlaufszeilen wie „Serie: Staffel 1: Folge 2“ wird die Serie. Bis zu 200 Zeilen.
- **🔭 Ideen & Grenzen** unter ⓘ: Was noch kommen könnte und wo der Haken ist, zum Aufklappen. Zum Start: Merkliste direkt aus den Diensten übernehmen (DSGVO-Export), Fotos direkt in der App auswerten, „Läuft bald aus“ vorher ankündigen, Dienste mit/ohne Werbung.

---

## v3.5.2 – Feinschliff nach dem ersten Test
- **💬 Sprechblase** schließt, sobald man woanders hintippt oder scrollt (sonst nach 6 Sekunden).
- **Knopfleiste im Titel:** Jeder Symbolknopf hat eine feste Breite, die Zeile bricht nie um. Vorher kam beim Merken der Knopf 📂 dazu, und ▶ Trailer rutschte in eine zweite Zeile. Auf schmalen Handys (360 Pixel) werden die Knöpfe etwas schmaler, damit „▶ Trailer“ ganz lesbar bleibt. Gemessen bei 360 und 412 Pixel Breite: immer eine Zeile.
- **Merkliste:** Sortierung mit kurzen Namen („Gemerkt“, „Neue Folge“, „Beliebt“ …), die Richtung steht beim langen Drücken. Sortierung und ⏱ Zeit sind schmaler, alle Knöpfe passen hochkant in eine Zeile, ohne Wischen. 🎭 Stimmung ist ab jetzt aus und lässt sich in ⚙ → 🎨 Farbe & App-Symbol einschalten; dann rutschen die Symbolknöpfe in eine zweite Zeile, statt die Felder abzuschneiden.
- **🧹 App-Speicher aufräumen** fragt vorher in einem rot umrandeten Fenster nach und sagt genau, was gelöscht wird (App-Datei für den Offline-Start, zuletzt geöffnete Titel) und was nicht (Merkliste, Gesehen, Sterne, Fortschritt, Listen, Kalender, Einstellungen, Schlüssel). „Abbrechen“ ist vorausgewählt.
- **🔍 Speicher genau anschauen** ist jetzt ein Auf-/Zu-Knopf („▴ Speicher-Übersicht zuklappen“). Die 5-MB-Angabe ist erklärt: Der Browser gibt jeder Webseite bzw. Web-App etwa 5 MB für solche Daten, das ist nicht der Speicher des Handys.
- Auswahlfelder (Sortierung, Zeitraum …) werden beim langen Drücken nicht mehr als Text markiert.

---

## v3.5.1 – Zeit & Stimmung in der Merkliste, Meldung bei „Weg“
- **⏱ Zeit:** In der Merkliste neben der Sortierung: ≤ 30 Min., ≤ 60, ≤ 90, ≤ 2 Std., ≤ 2½ Std. Filme zählen mit ihrer Länge, Serien mit der Länge einer Folge. TMDB nennt die Folgenlänge oft nicht, und die letzte Folge ist manchmal eine Doppelfolge (Friends: 48 statt 22–30 Minuten). Dann nimmt die App den Mittelwert der letzten Staffel, holt ihn einmal und merkt ihn sich.
- **🎭 Stimmung:** leicht, spannend, gruselig, fantastisch, nachdenklich, romantisch, über die Genres des Titels. Beide Filter starten bei jedem App-Start wieder auf „alle“.
- **⚠ Wenn ein gemerkter Titel einen Dienst verlässt:** Die tägliche Prüfung im Hintergrund schreibt jetzt auch dann eine Meldung in 🔔, mit „noch bei …“ oder „auf keinem deiner Dienste mehr“. In der Merkliste gibt es dann den Filter „⚠ Weg“ (letzte 30 Tage). Vorher ankündigen geht leider nicht: TMDB kennt keine Ablaufdaten.
- **💬 Sprechblase:** Erklärungen beim langen Drücken erscheinen direkt über der gedrückten Stelle, mit Pfeil, statt unten am Rand. Ist oben kein Platz, erscheinen sie darunter. Stimmenzahlen mit deutschen Tausenderpunkten.

---

## v3.5 – Genre-Mischung, Weiterschauen, Speicher-Check
- **🎭 Genre-Mischung:** Im Titel-Fenster sind die Genres antippbar (gepunktet unterstrichen). Darunter klappt eine Leiste auf mit Titeln, die **alle** diese Genres haben und auf deinen Diensten laufen, beliebteste zuerst. Die Genres stehen dort als grüne Knöpfe: einen antippen lässt ihn weg (mehr Treffer), nochmal antippen nimmt ihn wieder dazu. „Mehr laden“ holt weitere 20.
- **▶ Weiterschauen in Entdecken:** Oben auf der Startseite steht die nächste Folge jeder angefangenen Serie, mit ✓ zum Abhaken. Eingeklappt, bis du sie öffnest. Die App merkt sich, ob sie offen ist.
- **🔍 Speicher genau anschauen** (⚙ → 📶 Daten & Bilder): Wie viel Platz Merkliste, Gesehen, Fortschritt, Kalender, zuletzt geöffnete Titel und Zwischenspeicher im Browser brauchen (Grenze ca. 5 MB), dazu die App-Dateien für den Offline-Start und die Gesamtbelegung laut Browser. Bilder verwaltet der Browser selbst, ihre Größe gibt er nicht heraus.
- **Bewertungen mit Zeichen:** TMDB- und IMDb-Kästchen in deren Farben, 🍅 für Rotten Tomatoes, Metacritic als farbiges Kästchen (grün ab 61, gelb 40–60, rot darunter).
- **Beschreibung antippen** klappt sie auf und zu; „mehr ▾“ bleibt als Hinweis.
- **Kleine Animationen** nur bei Knöpfen, die im Fenster etwas umschalten oder aufklappen: 👁 blinzelt, ★ dreht sich, 📂 und 📚 klappen auf, ▶ stupst nach vorn, 📅 wackelt nach dem Eintragen. Aus mit „Bewegung reduzieren“ oder „Federnde Knöpfe“.
- **Fehler behoben:**
  - Erklärungen beim langen Drücken (z. B. Stimmenzahl bei IMDb) lagen hinter dem Titel-Fenster. Sie liegen jetzt in der obersten Ebene, immer ganz vorn.
  - Langes Drücken auf Bewertungen, Genres, Karten und andere antippbare Stellen markiert keinen Text mehr.
  - 👁 oder ★ bei offenem Trailer schloss den Trailer. Jetzt werden nur noch die Knöpfe und die eigene Bewertung neu gezeichnet; Trailer, Listen, Reihe und Beschreibung bleiben, wie sie sind.

---

## v3.4.4 – Bremse entfernt
- **Fehler aus 3.4.2 behoben:** Der neue Titeldaten-Speicher (Cache Storage) wurde vor **jeder** Anfrage befragt, auch für jede Kachel der Startseite, und hat jede Antwort gespeichert. Am Handy sind diese Speicherzugriffe langsam, und Lesen muss warten, bis alle Schreibvorgänge durch sind. Dadurch lud alles länger. Der Speicher ist entfernt, sein Inhalt wird beim Start gelöscht.
- **Ersatz:** Die letzten 40 im Titel-Fenster geöffneten Titel liegen in einem kleinen Speicher, der sofort lesbar ist, ohne Warten (etwa 7–13 KB je Titel). Ist ein Eintrag älter als 6 Stunden, wird er sofort gezeigt und im Hintergrund aufgefrischt. Alle anderen Anfragen gehen wieder direkt ins Netz, wie in 3.4.1.
- Gemessen in der Handy-Simulation (CPU 4× langsamer, Mobilnetz): erstes Öffnen wie 3.4.1, Wiederöffnen nach Neustart 0,04–0,09 s.
- Platzhalter der Bewertungszeile sind wieder Kästchen statt dünner Striche.

---

## v3.4.3 – Fester Platz für Bewertungen
- **⭐ Bewertungszeile mit fester Höhe:** IMDb, Rotten Tomatoes, Metacritic und Preise kommen von OMDb nach den übrigen Daten. Bisher wuchs die Zeile dann von 1 auf bis zu 5 Zeilen (gemessen 24 → 133 Pixel), und alles darunter rutschte etwa 100 Pixel nach unten. Jetzt ist der Platz von Anfang an reserviert: 1 Zeile ohne IMDb-Schlüssel, 2 Zeilen mit. Platzhalter zeigen, wo die Werte erscheinen. Gemessen bewegen sich Knöpfe und Text beim Nachladen nicht mehr.
- **Kompakte Kästchen:** „TMDB ★ 8.6“, „IMDb ★ 8.4“, „🍅 87%“, „MC 74“, „🏆 4 Oscars“. Stimmenzahlen und die vollständige Preisliste gibt es beim langen Drücken.
- Schon geladene IMDb-Werte (7 Tage gespeichert) stehen sofort mit den übrigen Daten da.

---

## v3.4.2 – Nichts verrutscht, Titel aus dem Speicher
- **📐 Feste Fenstergröße:** Das Titel-Fenster hat von Anfang an seine volle Höhe. Bis die Daten da sind, steht ein Platzhalter-Gerüst in genau der Form des fertigen Fensters da (Knöpfe, Textzeilen, Dienste). Gemessen bleiben die Knöpfe beim Füllen auf den Pixel an ihrer Stelle. Vorher wuchs das Fenster von etwa 310 auf 755 Pixel.
- Der Balken „Nächste Folge“ steht jetzt unter den Knöpfen, damit er sie bei Serien nicht nach unten schiebt.
- **💾 Titeldaten im Speicher** (in 3.4.4 ersetzt, weil er am Handy bremste): Beschreibung und Dienste eines schon geöffneten Titels merkt sich die App, auch über einen Neustart hinweg. Nach 12 Stunden frischt sie sie im Hintergrund auf. Wiederholtes Öffnen: Infos nach 0,03 statt 0,3 s. Riesige Listen (Altersfreigaben aller Länder, alle Videos) werden vorher gekürzt. „App-Speicher aufräumen“ leert auch diesen Speicher.
- **⚡ Kleinere Anfrage:** „Ähnliche Titel“ hängt nicht mehr an der Hauptanfrage (die ist jetzt etwa 3-mal kleiner) und lädt erst beim Antippen.
- **Vorrang:** Anfragen fürs Titel-Fenster überholen andere Ladevorgänge, z. B. wenn die Liste gerade nachlädt. Die Verbindung zu TMDB wird schon beim Start aufgebaut.
- **🖼 Poster antippen** zeigt nur noch dieses eine Poster groß. Durchwischen geht weiter über das Banner und bei Personenfotos.
- Service Worker (v6) behält den Titeldaten-Speicher bei Updates.

---

## v3.4.1 – Titel-Fenster öffnet sofort
Vorher lud das Titel-Fenster in Stufen: erst „Lade …“, dann Text, dann Banner, dann Poster, dann der Farbschein. Jede Stufe wartete auf die vorige, bei mobilen Daten sah man das deutlich.
- **Sofort-Ansicht:** Titel, Jahr und Poster kommen direkt aus der Liste. Das Poster lädt jetzt in Kachelgröße und liegt damit schon im Speicher.
- **Alles gleichzeitig:** Beim Antippen starten Daten, Dienste, Bannerbild und Posterfarbe parallel. Vorher kamen Bild und Farbe erst nach den Daten.
- **Vorladen beim Aufsetzen des Fingers:** Die Anfragen starten schon, bevor der Finger losgelassen wird. Beim Scrollen passiert das nicht.
- Banner und Poster bleiben beim Füllen des Fensters stehen und werden nicht neu aufgebaut.
- Fehlt die deutsche Beschreibung, wird die englische nachgeladen, ohne das Fenster aufzuhalten.
- Gleichzeitige doppelte Anfragen an TMDB werden zusammengelegt.
- Gemessen (Klick bis sichtbar) bei simuliertem 4G: Titel und Poster 0,26 s → sofort, Banner 0,46 s → 0,20 s, Farbschein 0,57 s → 0,19 s. Bei 3G: Banner 0,94 s → 0,43 s, Farbschein 1,57 s → 0,37 s.

---

## v3.4 – TMDB-Konto, Filmabend-Rad & Daten-Einstellungen
- **🔄 TMDB-Konto abgleichen (optional, ⚙):** Merkliste ↔ TMDB-Watchlist und Sterne ↔ TMDB-Bewertungen (★ × 2, also ★★★★ = 8/10).
  - Anmeldung direkt bei TMDB („Genehmigen“), die App sieht kein Passwort. Die Sitzung bleibt nur im Browser und kommt nicht in Sicherungsdateien.
  - Erster Abgleich führt nur zusammen und löscht nichts. Danach gleicht die App in beide Richtungen ab, über den letzten gemeinsamen Stand: Was hier entfernt wird, verschwindet auch bei TMDB, und umgekehrt.
  - Änderungen in der App gehen nach ein paar Sekunden zu TMDB. Änderungen bei TMDB holt die App beim Start (höchstens alle 15 Minuten) oder per „Jetzt abgleichen“.
  - Schutz: Fehlen bei TMDB plötzlich mehr als die Hälfte der Merkliste, fragt die App erst nach. Nach dem Laden einer Sicherung wird wieder nur zusammengeführt.
  - Ohne Verbindung funktioniert alles wie bisher.
- **🎡 Filmabend-Rad** (🎲-Menü): 6, 8 oder 12 Titel der Merkliste auf einem Glücksrad mit Postern und Genre-Farben. Filter Filme/Serien und „nur auf meinen Diensten“. Der Zeiger tickt (mit Vibration), am Ende gibt es Konfetti. „Raus damit & nochmal“ wirft den Titel raus und dreht neu.
- **📶 Neuer Bereich ⚙ → Daten & Bilder:**
  - „Kleinere Bilder“ ist von „Farbe“ hierher umgezogen.
  - **🖼 Titelbilder oben:** aus, nur eins, bis zu 3, bis zu 5 (Standard) oder alle. Bei „aus“ oder „nur eins“ lädt die App die Bilderliste gar nicht erst.
  - **🎬 Unterschiedliche Szenen:** TMDB hat oft dasselbe Plakat mehrfach (ohne Schrift, mit deutschem und englischem Titel). Davon kommt nur noch eins, echte Szenenbilder zuerst.
  - Anzeige, wie viel Speicher Listen und App belegen, und „App-Speicher aufräumen“.
- **🖼 Banner nicht mehr schwarz:** Bis das große Bild da ist, steht das unscharfe Poster dahinter (meist schon im Speicher). Das erste Bild wird nicht mehr durch ein anderes ersetzt, sobald die Bilderliste kommt. Vorher musste dann ein zweites großes Bild laden.

---

## v3.3.2 – Farbige Genres & Datensparen
- **🖍 Genres im Titel-Fenster farbig:** Unter dem Titel stehen die Genres in derselben Farbe wie ihr Streifen am Poster. Eigener Schalter unter ✨ Lebendiges Design.
- **👁 „Kennst du aus …“ eingeklappt:** Zeigt nur noch, wie viele Leute du kennst. Antippen klappt auf, das Auge blinzelt und schaut sich um.
- **📶 Kleinere Bilder** (⚙ → 🎨 Farbe, Standard „automatisch bei mobilen Daten“): Poster auf Karten in w185 statt w342 (ca. 11 statt 37 KB), Bilder im Sonnensystem, Pfad usw. in w92 (ca. 4 KB), Titelbilder oben in w300 statt w780. Greift automatisch bei mobilen Daten und im Datensparmodus des Handys, oder immer bzw. nie.
- **⚡ Weniger Daten, schneller Start** (gemessen mit simuliertem 3G/4G):
  - Die App startet sofort aus dem Speicher des Handys und holt eine neue Fassung im Hintergrund (vorher bei jedem Start ~150 KB aus dem Netz, bevor etwas zu sehen war).
  - Die Update-Prüfung liest nur noch die kleine Datei `version.json` statt der ganzen App (~150 KB weniger pro Start und Rückkehr in die App). Alte, angesammelte Kopien im App-Speicher werden aufgeräumt.
  - Titelbilder oben im Titel-Fenster: nur das erste wird sofort geladen, die anderen erst beim Wischen (~110 KB weniger pro geöffnetem Titel).
  - Sonnensystem, Pfad & Co.: kleine Kreise laden die kleinste Bildgröße.

---

## v3.3.1 – Feinschliff nach Feedback
- **✨ Effekte einzeln schaltbar** (⚙ → 🎨 Farbe & App-Symbol): Der Hauptschalter „Lebendiges Design“ schaltet alles ab, was mit v3.3 an Effekten dazukam (schlichtes Design wie vorher). Darunter lässt sich jeder Effekt einzeln an- und abschalten: Genre-Streifen, Genre-Namen in Farbe, „Kennst du aus …“, federnde Knöpfe/Glühen, Reiter-Gleiter/Zählen, Platzhalter, Konfetti, Poster-Flug, Genre-Ambiente.
- **Standardmäßig aus:** ✈️ Poster-Flug und 🕯 Genre-Ambiente. Das Ambiente erscheint nur noch auf dem ersten Bild und verschwindet, sobald du durch die Bilder wischst.
- **🌈 Genre-Farben:** Genre-Namen auf den Karten (Listenansicht) stehen in der Farbe ihres Streifens. Unter „Genre-Farben ansehen & ändern“ steht, welche Farbe zu welchem Genre gehört, und jede Farbe lässt sich ändern.
- **Schneller:** Fenster gleiten kürzer auf (0,2 s), „Kennst du aus …“ lädt erst nach den wichtigen Daten und mit weniger Abfragen.
- **📺 Fortschritt wieder getrennt:** Folgen abhaken sieht wieder aus wie vor v3.3. Die Bewertungs-Farben gibt es weiterhin in „🟩 Folgen-Heatmap“.
- **Karriere-Kurve:** Die Liste „Noch nicht gesehen“ und die goldenen Punkte sind wieder raus.
- **🖼 Poster-Wand direkt in der Seite** statt im eigenen Fenster. Sie bleibt eingeschaltet (getrennt für Merkliste und Gesehen), bis du wieder auf 🖼 tippst.
- **▶ Als Nächstes zuklappbar:** Antippen klappt die Leiste zu (das Dreieck dreht sich), die App merkt es sich.
- **🪐 Serien-Galaxie** zeigt nur die Serien des gerade gewählten Merkliste-Filters (z. B. 🎌 Anime oder eine eigene Liste).
- **🏢 Gefolgte Studios im Personen-Reiter** öffnen sich als eigenes Fenster mit Titeln, 🌞 Sonnensystem, Folgen, Anpinnen und 🌐 Alle. Zurück führt wieder zu den Personen.
- **Behoben:** Studios wie Ghibli zeigten mit strengem Sprachfilter nichts, weil ihre Titel japanisch sind. Der Sprachfilter gilt in Studios jetzt nicht mehr.
- **Sonnensystem:** Der Knopf für die Titelzahl heißt jetzt „🔢 40 Titel · auf 80 erweitern“ bzw. „zurück auf 40“ und ist von den Gruppen abgesetzt.
- **Anbieter-Links:** Unter jedem Logo steht, was passiert: „▶ direkt“ (grün unterstrichen, öffnet den Titel in der App), „Suche“ (wellig, sucht beim Anbieter) oder „Liste“ (gepunktet, JustWatch-Übersicht). Mit Legende darunter.
- **Entdeckungspfad:** Die Zeile unten erklärt jetzt ✓, ★ und den Rand (= läuft auf deinen Diensten).

---

## v3.3 – Mehr Leben
- **👁 Kennst du aus …:** Unter den Knöpfen im Titel-Fenster steht, aus welchen deiner gesehenen (oder angefangenen) Titel du Leute aus der Besetzung kennst. Antippen öffnet die Person.
- **✨ Karriere-Kurve 2.0:** Pro Jahr leuchtet der beste noch nicht gesehene Titel golden auf, darunter stehen bis zu 8 davon als Knöpfe zum Öffnen.
- **🟩 Folgen-Heatmap im Fortschritt:** Die Kästchen im 📺 Fortschritt sind nach der TMDB-Bewertung der Folge gefärbt, in der Posterfarbe: hell = stark, dunkel bis schwarz = schwach. Die Skala passt sich der Serie an, die Legende darüber zeigt die Werte. Gesehen = weißer Rand mit ✓. Mit „Farben aus“ abschaltbar.
- **🌈 Genre-DNA:** Ein dünner Farbstreifen unten am Poster zeigt die Genres (z. B. Sci-Fi türkis, Horror dunkelrot, Komödie gelb).
- **Bewegung:** Knöpfe und Karten federn beim Tippen, das Poster fliegt beim Öffnen ins Titel-Fenster, aktive Knöpfe glühen leicht in der Akzentfarbe, beim Laden schimmern Platzhalter-Karten, die Reiter-Markierung gleitet zum neuen Reiter, Zahlen in der Statistik zählen hoch, Fenster gleiten sanft auf.
- **🎉 Konfetti:** wenn eine Serie komplett gesehen oder aufgeholt ist, und bei Meilensteinen (10, 25, 50, 100, 250, 500 … gesehene Titel).
- **🕯 Genre-Ambiente** (⚙ → Farbe, Standard an): dezente Effekte im Bild oben im Titel-Fenster. Horror: Nebel, Flackern, Spinnennetz. Sci-Fi: Sterne, Scanlines. Fantasy: Goldfunkeln. Western: Sepia und Staub. Krimi: Filmkorn und Jalousie-Schatten. Romanze: rosa Lichtpunkte. Anime: Speedlines. Komödie: hüpfende Punkte und extra federnde Knöpfe.
- **📳 Vibration** (⚙ → Farbe, Standard an, nur Android): kurzes Antippen-Feedback und leichte Ticks an Reglern (Serien-Netz-Staffelregler, Stimmungs-Kompass beim Ziehen).
- **🐢 Bewegung reduzieren** (⚙ → Farbe): schaltet Animationen, Konfetti und Ambiente ab. Ohne eigene Wahl folgt die App der Systemeinstellung.
- **Behoben:** „Titel öffnen“ im Entdeckungspfad und im Sonnensystem öffnete nichts, wenn das Titel- oder Personen-Fenster schon im Hintergrund offen war.
- **Sonnensystem & Pfad:** Gruppen-Monde stoßen sich auf große Entfernung ab, Titel verschiedener Gruppen halten mehr Abstand. Im Pfad stößt sich der goldene Hauptweg ab, die Zweige verschiedener Schritte hängen nicht mehr ineinander.

---

## v3.2 – Netze & Welten
Alle neuen Ansichten teilen sich eine „lebendige“ Grafik: Knoten lassen sich ziehen und schwingen zurück, mit einem Finger verschiebst du die Ansicht, mit zwei zoomst du, ⤢ holt alles ins Bild. Ruht alles, pausiert die Grafik und schont so den Akku.

- **🌞 Sonnensystem** (Studio öffnen → 🌞, Person → „🌞 Sonnensystem“): Das Studio oder die Person ist die Sonne, die bekanntesten Titel (Top 40, auf Wunsch 80) hängen an Fäden. Größe = Bekanntheit, näher an der Sonne = besser bewertet, ✓ gesehen, ★ gemerkt, blauer Rand = auf deinen Diensten. Gruppieren nach Genre, Jahrzehnt, Bewertung, deinem Stand, Verfügbarkeit, Regie (Studios) oder Rolle (Personen), jede Gruppe bekommt einen eigenen Mond. Bei Studios wie Ghibli überspringt die Genre-Gruppe das Genre, das fast alle Titel haben (Animation).
- **🕸 Serien-Netz** (Serie öffnen → „🕸 Serien-Netz“): Wer spielt mit wem, und in wie vielen Folgen? Groß und mittig sind die Hauptfiguren, dicke Linien bedeuten viele gemeinsame Folgen. Der Staffel-Regler (▶ spielt ab) lässt das Netz Staffel für Staffel wachsen. Umschalter Schauspieler ↔ Rollennamen, gelbe Zahl = so viele Titel von der Person hast du schon gesehen. Linie antippen zeigt z. B. „33 gemeinsame Folgen, zuerst zusammen in S1E1“. Hinweis: Die Hauptbesetzung kennt TMDB nur pro Staffel, Gaststars dagegen genau pro Folge.
- **🪐 Serien-Galaxie** (Merkliste → 🪐): Deine angefangenen Serien kreisen um dich. Größe = Folgenzahl, Ring = Fortschritt, je länger nicht geschaut, desto weiter draußen. Antippen zeigt „weiter mit S2E4“.
- **🌌 Titel-Universum** (Statistik → „Dein Titel-Universum“): Deine gesehenen Titel, verbunden über gemeinsame Hauptdarsteller und Regie, so dass sich Cluster wie „Nolan-Welt“ bilden. Oben stehen deine Knotenpunkt-Personen, ein Tipp darauf hebt ihre Titel hervor. ✨ Tipps sind die bekanntesten noch nicht gesehenen Titel dieser Personen. Die Besetzungen werden einmal geladen und dann auf dem Gerät gemerkt.
- **🧵 Entdeckungspfad** (Titel → „🧵 Pfad“ oder Person → „🧵 Pfad“): Tippen klappt auf, abwechselnd Titel → Personen → Titel. Dein Weg leuchtet golden, unten stehen die Brotkrumen zum Zurückspringen, lange drücken öffnet.
- **🧭 Stimmungs-Kompass** (🎲 → 🧭): Ein Feld mit leicht ↔ schwer und ruhig ↔ spannend. Antippen oder ziehen, und passende Titel auf deinen Diensten erscheinen als Punkte im Feld und als Liste. Mit 🌐 auch auf allen Diensten.
- **🎯 Ensemble-Radar:** Lange auf eine Person drücken zeigt die Titel, aus denen du sie kennst.

---

## v3.1.1 – Filmabend überarbeitet
- **Kategorien statt fester Genres:** Der Filmabend nutzt jetzt deine App-Kategorien (die gleichen wie in Entdecken), für Film und Serie gleich. „＋ Kategorie“ legt direkt eine neue an.
- **👻 Horror auch bei Serien:** TMDB kennt für Serien kein Horror-, Thriller- oder Romance-Genre. Horror läuft bei Serien deshalb über Stichwörter (horror, j-horror).
- **„eins davon reicht“ / „alles zusammen“:** Wählt jemand mehr als eine Sache (Kategorien oder Schauspieler), legt man pro Person fest, ob ein Treffer reicht oder alles passen muss. Beispiel: Heino will Fantasy UND Anime, Heike Horror → Horror-Fantasy-Anime.
- **🌐 auch außerhalb meiner Dienste:** zeigt auch Titel, die du nicht im Abo hast, mit dem Hinweis, wo sie laufen.
- **Alle Treffer:** keine Begrenzung mehr. „Passt für alle“ zuerst, dann „Passt für n−1“. „⬇ Mehr suchen“ lädt weitere Seiten, bis TMDB nichts mehr hat.
- Bis zu 3 Schauspieler pro Person.

---

## v3.1 – Design & Entscheiden
**Titel-Fenster**
- **🎨 Posterfarbe:** Das Titel-Fenster übernimmt die Hauptfarbe des Posters für Hintergrund und Knöpfe. Abschalten geht in ⚙ → Farbe & App-Symbol.
- **🎯 Ensemble-Radar:** Die Besetzung steht auf Ringen um das Poster. Je näher an der Mitte, desto mehr hast du von der Person schon gesehen. Eine Person antippen öffnet sie.

**Merkliste & Gesehen**
- **🖼 Poster-Wand** (Knopf 🖼): alle Poster als Wand, sortiert nach Jahr (bei vielen Jahren nach Jahrzehnt), Bewertung, Farbe (Regenbogen mit Farbgruppen), Datum oder A–Z. Beim Umsortieren fliegen die Poster an ihren neuen Platz. Zoomen geht mit − / ＋ oder zwei Fingern.
- **Kategorien im Gesehen-Tab:** Eine Zeile mit deinen Kategorien zeigt z. B. alle gesehenen Horrorfilme. „+ Kategorie“ legt eine neue an, die auch in Entdecken erscheint. Für Stichwort-Kategorien lädt die App die Stichwörter einmalig nach.

**Statistik**
- **📅 Dein Leben in Filmen:** Ein Zeitstrahl nach Erscheinungsjahr mit Jahrzehnt-Kacheln. Lücken sind gelb markiert. „Lücke füllen“ zeigt die besten Filme dieses Jahrzehnts auf deinen Diensten.

**Entscheiden (🎲)**
- 🎲 öffnet jetzt ein Menü mit Zufall, Film-Duell und Filmabend.
- **⚔️ Film-Duell:** Bis zu 16 Titel der Merkliste treten im K.-o.-System gegeneinander an, vom Viertelfinale bis zum Finale. Optional nur Titel auf deinen Diensten. Wenn du dich nicht entscheiden kannst, wählt der Zufall. Am Ende steht ein Sieger mit Konfetti.
- **🍿 Filmabend:** 2–6 Personen, jede mit Lieblingsgenres (👍), No-Gos (🚫) und optional Lieblingsschauspielern. Die App sucht Titel auf deinen Diensten, die für alle passen, und zeigt bei jedem, warum. Runden lassen sich speichern und sind in der Sicherung enthalten.

**Kleinigkeiten**
- Das ✕ zum Löschen der Suche ist blau hinterlegt, damit man den Weg zurück sofort sieht.
- Abo-Check: Der 🧮 Optimierer steht direkt neben „Neu bei …“. Die Sortierzeile passt auch auf schmale Handys mit großer Schrift.

## v3.0 – Rückblick, Heatmaps, Optimierer
- **✨ Dein Jahr als Story:** In der Statistik oben steht „Dein Jahr 2026“. Wie bei einer Story tippst du durch die Karten: Filme und Folgen, Stunden, Genre des Jahres, Binge-Serie, stärkster Monat, Highlight, die Person, die du am häufigsten gesehen hast, Länder, erster und letzter Titel. Zum Schluss kommt ein Teilen-Knopf. Rechts tippen blättert weiter, links zurück, Halten pausiert.
- **🟩 Folgen-Heatmap:** Im Titel-Fenster einer Serie zeigt „Folgen-Heatmap“ jede Folge als farbiges Kästchen nach TMDB-Bewertung, mit Staffel-Schnitt, bester und schwächster Folge. Gesehene Folgen haben einen weißen Rand.
- **🧮 Abo-Optimierer** (Abo-Check → 🧮): Zeigt, wie viel deiner Merkliste du mit deinen Diensten schauen kannst, die beste Kombi aus 1, 2 oder 3 Diensten und einen **Abo-Hopping-Plan**: jeden Monat ein Dienst, die Titel aufklappbar. Channel-Varianten zählen zum Hauptdienst.
- **🎯 Geschmacks-Radar:** Ein Netzdiagramm deiner Genres zeigt, wie viel du schaust und wie gut du bewertest. Darunter steht **⚖️ Wo du anders bewertest**: deine Sterne gegen den TMDB-Schnitt, mit den größten Abweichungen nach oben und unten.
- **🌍 Deine Filmwelt:** Eine Punkte-Weltkarte, auf der jedes Land nach der Zahl deiner Titel leuchtet. Ein Land antippen zeigt Beispiele.
- **📈 Karriere-Kurve:** Im Personen-Fenster zeigt „📈 Karriere“ alle Titel nach Jahr und Bewertung. Größere Punkte sind bekannter, blaue hast du gesehen, die gelbe Linie ist der Trend. Ein Punkt antippen zeigt Details und „Öffnen“.
- Die Statistik zeigt die Bewertungs-Balken nur, wenn du schon etwas bewertet hast.
- Kalender-Einträge zeigen immer den richtigen Titel und das Poster.

## v2.9 – Großes Update: Vorlagen, Reihen, Kalender, Netz, Tagebuch, Import
**Kategorien**
- **32 Vorlagen** im Kategorie-Dialog, z. B. Zombie, Apokalypse, Zeitreise, Superhelden, True Crime, Heist, Spionage, Weltraum, Dystopie, Isekai, Samurai, Weihnachten, K-Drama. Ein Tipp legt die Kategorie an, ein zweiter nimmt sie wieder raus.
- Bei der Stichwortsuche nimmt ein Tipp auf ein ausgewähltes Ergebnis es wieder raus. Nichts wird mehr automatisch mit ausgewählt.

**Titel & Merkliste**
- **📚 Filmreihen:** Gehört ein Film zu einer Reihe, zeigt das Titel-Fenster „Teil der Reihe“. Dort stehen alle Teile in Reihenfolge, nummeriert und mit „n davon gesehen“.
- **▶ Als Nächstes:** Oben in der Merkliste steht für jede angefangene Serie die nächste Folge, mit „✓ gesehen“ zum Abhaken. Serien, die in den nächsten 14 Tagen weitergehen, sind mit „📅 in N T.“ markiert.
- **📅 Kalender** (Merkliste → 📅): Monatsansicht mit neuen Folgen und Kinostarts aus deiner Merkliste, dazu eigene Termine über 📅 im Titel-Fenster. Als `.ics` in jeden Kalender exportierbar.
- 🔔 kann auch Handy-Benachrichtigungen schicken, z. B. wenn ein gemerkter Titel auf einem deiner Dienste erscheint.

**Personen**
- **🔥 Diese Woche angesagt** statt einer festen Liste. Schauspiel und Regie, ohne Randfiguren.
- **🕸 Personen-Netz:** Deine gefolgten Personen als Netz. Linien zeigen gemeinsame Titel, eine Linie antippen listet sie. Graue Punkte sind Leute, die mit mehreren deiner Favoriten gedreht haben. Das stärkste Paar wird als **👑 Lieblings-Duo** gold hervorgehoben. Talkshows, Preisverleihungen und Gastauftritte zählen nicht.
- **🔗 Wie viele Schritte?** Zwei Personen wählen. Die App sucht die kürzeste Verbindung über gemeinsame Filme und Serien, bis zu 3 Schritte.

**Statistik, Import & Export**
- **📔 Dein Seh-Jahr:** Heatmap der letzten 12 Monate mit aktiven Tagen und längster Serie am Stück. Ein Kästchen antippen zeigt, was du an dem Tag geschaut hast. Ab jetzt merkt sich die App dafür jede gesehene Folge und jeden Film mit Datum.
- **📥 Import** (⚙ → Sichern & Laden): Letterboxd (ZIP oder CSV), IMDb (Watchlist oder Bewertungen), Trakt (JSON) und Netflix-Sehaktivität. Die Dateien werden nur im Browser gelesen. Bestehendes bleibt, es kommt nur dazu.
- **📤 Für Letterboxd:** Gesehenes mit Sternen oder die Merkliste als Letterboxd-CSV.

**Sonstiges**
- Die Leisten oben schieben sich beim Runterscrollen weg und kommen beim Hochscrollen zurück.
- Doppelte Dienste wie „Crunchyroll Amazon Channel“ neben Crunchyroll werden zusammengefasst.
- Im Abo-Check stehen Channels und Kids-Varianten nur noch über die Suche.

## v2.8.1 – Filterzeile passt immer
- Die Filterzeile in Entdecken bricht auch auf schmalen Handys und bei großer Schrift nicht mehr um. ☰ bleibt rechts, die Auswahlfelder werden schmaler.
- **🌐 Alle** ist jetzt ein Knopf ohne Kästchen. Ist er an, leuchtet er blau.
- Das Beispiel-Kino in den Einstellungen ist jetzt „CinemaxX Stuttgart“.

## v2.8 – Anpinnen, Mein Kino, Zurück-Weg
- **📌 Studios anpinnen:** Oben stehen nur noch Studios, die du angepinnt hast oder denen du folgst. Gesuchte oder einmal besuchte Studios bleiben nicht mehr automatisch hängen. Die alte automatische Liste wurde einmalig geleert.
- **🎟 Mein Kino:** In ⚙ trägst du dein Kino ein, z. B. „CinemaxX Stuttgart“. Bei Filmen, die gerade oder bald im Kino laufen, sucht ein Knopf im Titel-Fenster Spielzeiten und Tickets dort.
- **← Zurück geht deinen Weg zurück:** Über Reiter, Trends/Kino/Studios und ein geöffnetes Studio, bis du wieder bei Entdecken bist. Die App schließt sich erst danach.
- **Personenfotos:** Rechts oder links antippen blättert weiter. Wischen geht weiterhin.
- Die Studio-Kacheln sind dunkelblau, die Logos hell.
- Unter ⓘ ist alles eingeklappt, nur „Was ist neu“ ist offen.
- Der FSK-Knopf hat eine feste Breite, die Zeile verschiebt sich nicht mehr.

## v2.7 – Ruhigere Trends, mehr Studios, Personenfotos
**Trends / Kino / Studios**
- Der Reiter heißt **🔥/🎬/🏢**. Nochmal antippen schaltet weiter, der aktive Teil ist hell hervorgehoben. Die Extra-Knöpfe darunter sind weg.
- Beim Umschalten springt nichts mehr: Die Bedienzeile bleibt gleich hoch, und die Kino-Zeile passt in die Breite.
- **Kachel/Liste-Umschalter** gibt es jetzt auch hier.
- In der Kino-Liste steht das Datum nur noch einmal.
- **Studios:** Die Kacheln sind gedämpft statt weiß. Es gibt mehr Studios, gruppiert nach ⭐ Deine, 🎌 Anime, 🎬 Film & Animation und 📺 Sender & Streaming, jeweils A–Z.

**Abo-Check**
- Die Dienstliste ist schmaler und kürzer: Beliebte Dienste plus eine Auswahl A–Z. Channels findest du über die Suche.
- Die Sortierung sagt die Richtung dazu, z. B. „★ TMDB: beste zuerst“ / „schwächste zuerst“. Das gilt auch in Merkliste und Gesehen.

**Personen**
- Das Foto verzerrt nicht mehr, wenn man die Biografie aufklappt.
- Es gibt Links zu **IMDb** und TMDB.
- **Foto antippen** öffnet alle Fotos zum Wischen. Sie werden erst beim Antippen von TMDB geladen.

## v2.6 – Einheitlicher (nach Rundgang mit echten Daten)
**Fehler behoben**
- Im Fuß stand immer „v2.0“, jetzt steht dort die echte Version.
- „1 Serien“, „1 Personen“ heißen jetzt richtig „1 Serie“, „1 Person“.
- Kino zeigt keinen Filme/Serien-Umschalter mehr (Kino = Filme).
- Abo-Check-Dienstliste ohne Leih- und Kauf-Shops (Amazon Video, Sky Store, Videobuster …) und ohne JustWatch-eigene Angebote. Geordnet: ⭐ Beliebt, weitere Dienste A–Z, Amazon- & Apple-Channels.
- Lange Wörter in Titeln brechen um, statt abgeschnitten zu werden.

**Einheitlicher**
- **„🌐 Alle“** überall gleich: in Entdecken, Trends, Studios und bei Personen. Vorher gab es „Nur meine Dienste“ (umgekehrt) und zwei Knöpfe.
- **Abo-Check sortiert wie Merkliste & Gesehen:** Auswahlmenü (Beliebtheit, Erscheinungsdatum, ★ TMDB, A–Z) plus ⇅.
- **← oben links in allen Fenstern** (Einstellungen, Würfel, Neuigkeiten, Hilfe). Unten bleiben nur Aktionen wie „Speichern“ oder „Nochmal“.
- **Doppelte Dienste zusammengefasst:** „HBO Max Amazon Channel“ fällt weg, wenn „HBO Max“ dabei ist (auch RTL+, Apple TV, Crunchyroll …).
- **Zeitraum & Sterne im Abo-Check wie in Entdecken:** „📅 alle / ≤ 30 T. …“ und auch ★ 5+.
- **🔥 Trends** heißt immer gleich, Kino und Studios schaltet man über die Knöpfe darunter.
- Unter Dienst-Logos steht nur noch **„direkt“**, wenn es einen Direktlink gibt.
- Englische Biografien bei Personen sind mit „(englisch)“ gekennzeichnet.

## v2.5 – Sprachfilter & Titel kopieren
- **🗣 Sprachfilter** in ⚙:
  - Zeigt nur Titel, deren Originalsprache angehakt ist. Standard: Deutsch und Englisch, weitere Sprachen zum Anhaken.
  - **🌍 Bekannte Titel in anderen Sprachen trotzdem zeigen** (standardmäßig an, ab 500 TMDB-Bewertungen), z. B. Squid Game oder Haus des Geldes. Die gibt es fast immer auch auf Deutsch.
  - Ist die Kategorie „Anime“ grün, kommt Japanisch automatisch dazu.
  - Gilt für Entdecken, Trends, Kino, Abo-Check und 🎲, nicht für die Suche und Studios.
  - TMDB kennt keine Synchronfassungen, deshalb gilt der Filter nach Originalsprache.
- **📋 Titel kopieren:** Im Titel-Fenster Titel oder Dienst-Logo lange drücken. Dann beim Anbieter in die Suche einfügen.
- **Listenansicht schlanker:** Die Bewertung steht wieder auf dem Bild, daneben nur noch „🆕 seit …“ oder „erscheint …“. Die Originalsprache ist raus.
- **📱 App-Knopf entfernt:** Chrome lässt Webseiten Apps nur über deren Web-Links starten, und die öffnen bei Prime & Co. nur den Browser.

## v2.4 – Listenansicht überall kompakt
- Die **Listenansicht (☰)** in Entdecken, Trends, Kino und Abo-Check sieht jetzt aus wie in der Merkliste: kleines Bild, mehr Titel auf einen Blick.
- Statt der auf 2 Zeilen abgeschnittenen Beschreibung stehen dort **kurze Infos**: ★ Bewertung (Stimmen) · Originalsprache (außer Deutsch) · bei Titeln der letzten 30 Tage „🆕 seit …“, bei kommenden „erscheint …“.
- Die ganze Beschreibung steht weiter im Titel-Fenster.

## v2.3 – Filter an/aus
- **Merkliste & Gesehen** starten immer mit „Alle“.
- Eine **Liste oder einen Filter nochmal antippen** schaltet zurück auf „Alle“, ohne zurückscrollen.

## v2.2 – App-Knopf & Fehlerbehebung
- **📱 App-Knopf** unter den eigenen Diensten im Titel-Fenster, nur auf Android:
  - Startet die installierte App: Prime Video, Disney+, Crunchyroll, WOW, Joyn, RTL+ oder HBO Max.
  - Der Titel wird vorher kopiert, in der App einfach bei Suche einfügen.
  - Ohne App öffnet sich die Webseite.
  - Hintergrund: Viele Anbieter öffnen Links, auch die von JustWatch, nur im Browser statt in ihrer App. Netflix ist die Ausnahme.
- **„mehr ▾“** bei der Beschreibung steht in der Mitte, gut erreichbar für beide Hände.
- **Fehler behoben:** Gesehen an- und wieder abwählen hat IMDb-Wertung und Auszeichnungen jedes Mal doppelt angehängt.
- **Auszeichnungen** auf Deutsch und nicht mehr abgeschnitten, z. B. „🏆 59 Emmys · 395 Preise · 649 Nominierungen“.
- Direkte Prime-Links sind wieder normale Links, der Android-App-Link aus v2.1 hat nicht funktioniert.

## v2.1 – Titel-Fenster kompakt, bessere Dienst-Links
- **Knöpfe in einer Zeile rechts:** 👥 Mitwirkende · 📂 Listen · 👁 Gesehen · ☆ Merken · **▶ Trailer ganz rechts**. Der Trailer erscheint direkt darunter.
- **Beschreibung auf 3 Zeilen** gekürzt, „mehr ▾“ klappt sie auf. Das **Bild oben ist flacher**, die Dienste stehen direkt unter der Beschreibung. So sind Dienste, Fortschritt und Staffeln meist ohne Scrollen zu sehen.
- **Dienst-Knöpfe:**
  - „direkt“, wenn Wikidata den Link kennt.
  - Sonst „JustWatch“: Das öffnet die TMDB-Liste „Wo ansehen“, dort führt ein Tipp aufs Logo über JustWatch zum richtigen Titel beim Anbieter, meist in dessen App.
  - Das ersetzt die Suchlinks, die z. B. bei WOW, Sky oder HBO Max nur bei der JustWatch-Suche landeten.
- **Prime Video:**
  - Kein Link mehr in den Amazon-Shop (dort erschien „kaufen“).
  - Auf Android öffnen direkte Links die Prime-Video-App, ohne App die Webseite.
- **Langes Drücken** auf Knöpfe markiert keinen Text mehr.
- **Schlüsselfelder** sind keine Passwortfelder mehr, dadurch fragt Chrome nicht mehr „Passwort speichern?“. Der Schlüssel bleibt trotzdem verdeckt.

## v2.0 – Großes Aufräumen
**Bedienung**
- **← Zurück-Pfeil** oben im Titel-Fenster bleibt beim Scrollen sichtbar. „Schließen“ unten ist weg.
- **Zurück-Geste/-Taste (Android)** schließt das oberste Fenster, statt die App zu verlassen. Bei „Mitwirkende“ geht sie eine Ebene zurück.
- **📺 Fortschritt** zeigt den Balken auch eingeklappt.
- **Kürzere Links:** „▶ YouTube“, dazu TMDB, JustWatch, IMDb und MAL als kleine Knöpfe.

**Filter**
- **FSK-Knopf:** aus → ≤ 0 → ≤ 6 → ≤ 12 → ≤ 16. Gilt nur für Filme, weil TMDB bei Serien keine deutsche Altersfreigabe filtern kann.
- „Alle Anbieter“ heißt jetzt **🌐 Alle**, neu ist **★ 9+**.
- **Abo-Check** lässt sich sortieren (Beliebt, ★, Neu, A–Z).
- **🎲 Was schau ich heute** zeigt oben gut sichtbar, welche Dienste und Kategorien aus „Entdecken“ übernommen werden, mit „ändern“.

**Merkliste & Gesehen**
- **Mehrere Listen:** automatische Filter (▶ Angefangen, 🆕 Neu & bald, 🎌 Anime) und eigene Listen („＋ Liste“, im Titel-Fenster „📂 Listen“). Ist eine eigene Liste gewählt, lässt sie sich über ✎ umbenennen oder löschen.
- **Sortieren** (Standard, zuletzt gemerkt, nächste Folge, Erscheinen, Beliebtheit, ★, A–Z) mit ⇅ umkehren.
- **Kompakte Liste** mit kleinem Bild, „Neue Folge“ und „nächste Folge in X Tagen“ bleiben sichtbar.
- **Gesehen:** Filter (bewertet, ★ 4+, unbewertet, Anime) und Sortierung auch nach deinen Sternen.

**Einstellungen**
- **Aufklappbare Bereiche.** Beim ersten Start sind Schlüssel und Dienste offen.
- **Schlüssel geschützt:** „✅ Gespeichert ••••1234“ mit „Ändern“, kein versehentliches Antippen mehr.
- **Dienste sortiert:** Deine Dienste, früher gewählte, beliebte, Amazon-Channels, Rest, dazu ein Suchfeld.
- **Emoji für alle Kategorien**, auch eigene.
- **🎨 Farbe & App-Symbol:** sechs Akzentfarben, App-Symbol Dunkel, Gelb oder Weiß. Das Symbol am besten vor dem Installieren wählen.
- **🔒 Deine Daten:** Was wo gespeichert ist, letzte Sicherung.
- **💾 Sicherungs-Erinnerung** unter 🔔 nach 30 Tagen ohne Sicherung, abschaltbar.

**Sonstiges**
- Nach der ersten Einrichtung: **„✅ Fertig! Letzter Schritt: als App installieren“**.
- **💬 Feedback** im Fuß und im ⓘ-Fenster (Formular und Forum, Links noch nicht eingerichtet).
- **OMDb:** Ergebnisse werden 7 Tage gemerkt. Ist das Tageslimit (1000) erreicht, fragt die App bis zum nächsten Tag nicht mehr nach und meldet das einmal.
- „Was ist neu“ in der ⓘ-Hilfe reicht jetzt bis v1.0 zurück.

## v1.9 – Neues App-Symbol
- **Flicken-Monster:** Vier Dienst-Kacheln fallen in einen Trichter, unten kommt ein fröhliches, zusammengenähtes Monster heraus. Dunkler Hintergrund mit feiner weißer Kontur.
- Neue Symbol-Dateien in allen Größen (192, 512, maskable 512, Apple 180).
- Bereits installierte Apps: Android tauscht das Symbol meist von selbst aus, das kann ein paar Tage dauern. Sonst neu installieren (vorher sichern).
- Die Zeichen auf den Flicken sind eigene, vereinfachte Zeichnungen, keine Original-Logos.

## v1.8 – Web-App
- **Läuft unter fester Adresse** über GitHub Pages: https://graeywolf.github.io/flexibler-streamingfilter/
- Die App heißt jetzt `index.html`, alte Versionen liegen im Ordner `archiv/`.
- **Startbildschirm-App:** Manifest und App-Symbol (damals: Trichter mit Play-Zeichen), Vollbild ohne Browserleiste.
- **Offline startbar** über einen Service Worker. Updates werden immer zuerst aus dem Netz geholt.
- **Hinweis „Neue Version da – neu laden“**, wenn auf dem Server eine neuere Version liegt.
- **ⓘ-Hilfe:** Neuer Abschnitt „📲 Als App auf den Startbildschirm“ für Android, iPhone und PC, mit dem 7-Tage-Hinweis für Safari.
- **Begrüßung:** Hinweis, wie man Daten aus der HTML-Datei-Version mitnimmt.
- **Trailer** laufen über die Web-Adresse direkt in der App.
- Die HTML-Datei funktioniert weiterhin auch lokal.

## v1.7.1 – Unterstützen
- **☕ „Unterstützen“** im Fuß der App und im ⓘ-Fenster: Ko-fi, Buy Me a Coffee und PayPal. Die Links stehen oben in der Datei in `SUPPORT_LINKS` und sind noch leer, die Knöpfe zeigen deshalb „noch nicht eingerichtet“.
- Der Browser wird gebeten, die gespeicherten Daten dauerhaft zu behalten (`navigator.storage.persist`).
- Der „Neu in Version“-Hinweis vergleicht jetzt auch dreistellige Versionsnummern richtig.

## v1.7 – Hilfe & Feinschliff
- **Aktive Kategorien rücken nach links:** Grüne und rote Knöpfe stehen vorne, so lassen sie sich ohne Scrollen wieder abwählen.
- **Abo-Check repariert:** Mit Zeitraum brauchen Titel jetzt nur noch wenige TMDB-Bewertungen. Vorher fielen ganz neue Titel komplett raus, z. B. „bei WOW nichts in 60 Tagen“.
- Der Zeitraum heißt jetzt ehrlich **„erschienen ≤ …“**, denn TMDB kennt nur das Erscheinungsdatum, nicht das Datum, an dem ein Titel beim Dienst dazukam.
- **„Neu bei … ↗“** öffnet die Neuheiten-Seite des Dienstes bei JustWatch.
- **ⓘ-Hilfe** oben: Reiter, Symbole, Beispiele, Tipps und „Was ist neu“.
- **Begrüßung** beim allerersten Start (3 Schritte) und einmaliger **„Neu in Version …“**-Hinweis nach einem Update.

## v1.6 – Kompakter, Folgen-Fortschritt, Personen
- **Kompaktere Oberfläche:**
  - 🔍 klappt in der Logo-Zeile auf.
  - Sortierung und 👁 teilen sich eine Zeile.
  - Die Reiterzeile verschwindet beim Runterscrollen.
- **👤 Personen-Reiter:** Suche und beliebte Personen. Die Titelsuche zeigt passende Personen als Fotoleiste.
- **Folgen:** Personen und Studios kann man jetzt folgen.
- **📺 Folgen abhaken:** Kästchen pro Folge. Langes Drücken hakt alles bis zu dieser Folge ab, dazu gibt es „weiter mit S2E5“.
- **Merkliste:** Zeigt zusätzlich alle angefangenen Serien.
- **🔔 Neuigkeiten:** Neue Folgen und Staffeln, neue Titel von gefolgten Personen und Studios, Merkliste-Titel neu auf deinen Diensten. Was gemeldet wird, stellst du in ⚙ ein.
- **Kategorien verwalten:** Ausblenden, sortieren, „Standard wiederherstellen“ (eigene bleiben), Emoji-Ansicht.
- **Stichwörter zusammenfassen:** Ähnlich geschriebene kommen automatisch mit (family / familie / família). Mit „+ alle zusammenfassen“ kommen auch verwandte Stichwörter dazu.
- **Würfel:** 3 Vorschläge nebeneinander, das Fenster springt nicht mehr.

## v1.5 – Mitwirkende, Trends, Kino, Studios
- **👥 Mitwirkende:** Besetzung und Macher mit Fotos. Personen-Seite mit Lebenslauf und Titeln (auf meinen Diensten oder alle).
- **Neuer Reiter 🔥 Trends → 🎬 Kino → 🏢 Studios & Sender:** Logo-Kacheln. Weitere Studios lassen sich suchen.
- **Episodengruppen:** Alternative Staffel-Einteilungen in der Staffel-Tabelle.
- **Gesehene:** aus / mit / nur.
- **Kachel- oder Listenansicht, Endlos-Scrollen.**
- **Klarere Statuszeile:** Ausgeblendete Titel stehen nach Grund aufgeteilt da (gesehen / nur Leihen-Kaufen / nicht auf deinen Diensten).
- **Abo-Check:** Hat ein Suchfeld für den Dienst.
- **Bilder im Kreis wischen:** Titelbild und Galerie.
- **Würfel:** Nur noch „Wie viel Zeit hast du?“ und 3 Vorschläge.
- **„Netflix“ und „Netflix mit Werbung“** (usw.) sind zu einem Dienst zusammengefasst.
- **Kino-Texte:** „Wieder im Kino ab …“, „Kinostart ab …“, „Digital ab …“.
- **Neues Kategorie-Fenster:** Stichwort zuerst, Name automatisch, „Feinere Auswahl“ eingeklappt, Standard „Filme & Serien“.
- **Kürzere Filter-Beschriftungen:** „★ 7+“, „≤ 90 T.“.

## v1.4 – Sortierung & Übersicht
- **Eine Sortier-Zeile** (Beliebt / Neueste / Bewertung / A–Z). Nochmal antippen dreht die Richtung um.
- **Richtig sortiert über alle Seiten hinweg**, auch wenn Filme und Serien gemischt sind.
- **Logo-Leiste der eigenen Dienste:** ✓ nur dieser / ⊘ ausblenden.
- **Großes Titelbild** zum Wischen.
- **Hinweise auf dem Poster:** „Neue Staffel“, „Digital in X T.“.
- **Staffel-Tabelle** mit Verfügbarkeit pro Staffel.
- **Abo-Check** mit Erklärung (ⓘ).
- **Neue Funktionen:** 🎲 Zufallsvorschlag, 📊 Statistik, langes Drücken erklärt Knöpfe.
- **Stichwörter** nach Anzahl der Titel sortiert.

## v1.3 – Sichern, Direktlinks, Bewertungen
- **Sichern & Laden:** JSON-Datei oder Text, optional mit Schlüsseln. CSV-Export von Gesehen und Merkliste.
- **Ansicht „Alles“:** Filme und Serien zusammen.
- **Kategorien mit drei Zuständen:** grün = nur das, rot = ohne das.
- **Direktlinks** zum Titel beim Anbieter (über Wikidata), sonst Suchlinks.
- **Staffeln & Folgen** im Titel-Fenster.
- **IMDb, Rotten Tomatoes und Metacritic** über OMDb (optionaler Schlüssel).
- **Bildergalerie** im Vollbild, **ähnliche Titel** auf meinen Diensten, Link zu MyAnimeList bei Anime.

## v1.2 – Name & Version
- Datei heißt jetzt `flexibler-streamingfilter-v1.2.html`, die Version steht im Fuß.

## v1.1 – Erster großer Ausbau
- **Doppelprüfung:** Jeder Titel wird einzeln geprüft, ob er wirklich im Abo läuft (nicht nur Leihen/Kaufen).
- **Titelsuche, Sortierung, Trailer** (YouTube-App auf Android).
- **Merkliste** mit Hinweis „Neu bei / Nicht mehr bei …“, **„Erscheint in X Tagen“**.
- **Gesehen** mit eigenen Sternen.
- **Eigene Kategorien** per Stichwort, „Alle Anbieter“-Schalter.
- Erste Version von **„Lohnt sich“** (später Abo-Check).

## v1.0 – Start (`index.html`)
- **Web-App in einer HTML-Datei:** TMDB-Schlüssel eintragen, eigene Dienste wählen (Region Deutschland).
- **Filme und Serien** auf den eigenen Diensten entdecken, mit Kategorien wie Anime, Fantasy und Krimi.
- **Titel-Fenster** mit Beschreibung und Verfügbarkeit.
- Schlüssel und Daten liegen nur im Browser (localStorage), nicht in der Datei.
