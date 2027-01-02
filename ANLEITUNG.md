# Anleitung – Flexibler Streamingfilter

Der Flexible Streamingfilter zeigt dir, **was auf deinen Streamingdiensten läuft**, ohne dass du dich durch fünf Apps klicken musst.
Er ist eine einzige HTML-Datei: herunterladen, im Browser öffnen, fertig. Merkliste, Gesehen, Bewertungen und Schlüssel bleiben **nur in deinem Browser**.

---

## 1. Einrichten (ca. 5 Minuten)

1. **App öffnen und zuerst aufs Handy legen:** [graeywolf.github.io/flexibler-streamingfilter](https://graeywolf.github.io/flexibler-streamingfilter/)
   - **Android (im Browser):** Menü ⋮ → „Installieren und Verknüpfung erstellen“ (oder „App installieren“ / „Zum Startbildschirm hinzufügen“) → **„Installieren“**, nicht „Verknüpfung erstellen“. Nur dann verhält sie sich wie eine richtige App.
   - **iPhone/iPad (Safari):** ⋯ → „Teilen“ □↑ → „Zu Home-Bildschirm hinzufügen“ (älter: „Zum Home-Bildschirm“) → „Hinzufügen“. Gibt es den Schalter „Als Web-App öffnen“, muss er an sein.
   - Mit Bildern Schritt für Schritt: [Anleitung zum Durchklicken](https://graeywolf.github.io/flexibler-streamingfilter/anleitung.html#neu)
   - **PC (Chrome/Edge):** Installieren-Symbol in der Adressleiste
   - Danach die App **vom Startbildschirm** öffnen und alles dort eintragen. Auf dem iPhone ist das wichtig: Sie hat dort einen eigenen Speicher, ein Schlüssel aus Safari würde fehlen.
   - Alternativ: `index.html` herunterladen und lokal im Browser öffnen.
2. **TMDB-Schlüssel holen** (kostenlos, [wozu eigentlich?](#wozu-brauche-ich-einen-schlüssel)):
   - Konto auf [themoviedb.org](https://www.themoviedb.org/signup) anlegen und die E-Mail bestätigen.
   - Einstellungen → [API](https://www.themoviedb.org/settings/api) → Schlüssel beantragen und „persönlich“ wählen.
   - Im Formular eintragen: Anwendungsname `Flexibler Streamingfilter`, Anwendungs-URL `http://localhost`, Nutzungsart „Website“, Anwendungsübersicht `Private Übersicht, welche Filme und Serien auf meinen Streamingdiensten laufen`. Name, Adresse, Postleitzahl und Telefonnummer fragt TMDB auch ab.
   - In der installierten App kopiert ein Tipp auf die TMDB-Knöpfe den Link. Füge ihn in deinem Browser ein, die App bleibt dabei offen.
   - Mit Bild und Knöpfen zum Kopieren: [Dein Schlüssel in 3 Schritten](https://graeywolf.github.io/flexibler-streamingfilter/anleitung.html#schluessel)
   - Den „API-Schlüssel“ kopieren und in der App unter ⚙ → „🔑 TMDB-Schlüssel“ einfügen → **Prüfen & übernehmen**.
3. **Deine Dienste anhaken** (⚙ → „📺 Meine Dienste“, jeder Haken gilt sofort) → **Fertig, los geht’s**.
   Wer noch im Browser ist, bekommt danach den Hinweis „Letzter Schritt: als App installieren“. Wer ein anderes App-Symbol möchte (Dunkel, Gelb, Weiß), wählt es **vor dem Installieren** unter ⚙ → „🎨 Farbe & App-Symbol“.
4. Optional: einen **OMDb-Schlüssel** für IMDb, Rotten Tomatoes und Auszeichnungen ([omdbapi.com](https://www.omdbapi.com/apikey.aspx), „FREE“).

> Prime-Abo = „Amazon Prime Video“. „Amazon Video“ ist nur der Leih- und Kauf-Shop.

### Wozu brauche ich einen Schlüssel?

Kurz: Er ist wie ein **Bibliotheksausweis** für die Film-Datenbank TMDB.

- **Was passiert damit?** Die App selbst enthält keine Filme. Titel, Bilder, Bewertungen und wo etwas läuft, holt sie jedes Mal frisch bei TMDB. Dabei zeigt sie deinen Schlüssel vor, und TMDB schickt die Daten.
- **Warum ein eigener?** Hinter der App steht keine Firma und kein Server. TMDB gibt jeden Schlüssel an eine Person, man darf ihn nicht weiterreichen. Ein gemeinsamer wäre für alle sichtbar und könnte jederzeit gesperrt werden, dann ginge die App bei niemandem mehr. [Schritt für Schritt zum Durchklicken](https://graeywolf.github.io/flexibler-streamingfilter/anleitung.html#schluessel)
- **Kostet das etwas?** Nein. Ein Konto bei TMDB genügt, Zahlungsdaten brauchst du nicht.
- **Ist das sicher?** Der Schlüssel bleibt in deinem Browser und geht nur an TMDB. Dein Passwort kennt die App nicht. Gib ihn trotzdem nicht weiter, er gehört zu deinem Konto.
- **Muss ich programmieren können?** Nein. „API“ heißt hier nur: Ein Programm darf ein anderes nach Daten fragen. Du kopierst einmal eine Zeichenfolge und fügst sie ein.

### Feedback geben

Was gefällt dir, was nervt, was fehlt? In der App **ganz unten auf Feedback** tippen, oder oben auf ⓘ und dort ans Ende. Es öffnet sich ein kurzes Formular, ohne Konto. Name und Bild sind freiwillig.

<p><img src="bilder/readme/feedback.webp" width="600" alt="Zwei Bilder aus der App: Der Knopf „Feedback“ ist gelb umrahmt, einmal ganz unten auf der Seite und einmal im Fenster hinter ⓘ. Ein Pfeil zeigt darauf."></p>

---

## 2. Die Reiter

| Reiter | Wofür |
|---|---|
| **Entdecken** | Titel auf deinen Diensten filtern, sortieren und suchen |
| **🔥/🎬/🏢** | Trends, Kino, Studios & Sender – **nochmal antippen** schaltet weiter (der helle Teil ist aktiv) |
| **👤** | Personen suchen und ihnen folgen, 🕸 Personen-Netz, 👣 „Wie viele Schritte?“ (zwei Personen, Titel oder 🌍 Filmwelten), 🌞 Sonnensystem, 🧵 Entdeckungspfad |
| **Merkliste** | Gemerkte Titel, „▶ Als Nächstes“, eigene Listen, 🎬 Kalender (Filmklappe, auch im Titel-Fenster zum Eintragen), Filter „Angefangen / Neu & bald / Anime“, Sortierung |
| **Gesehen** | Alles Geschaute mit deinen Sternen, filter- und sortierbar |
| **Bücher** | Titel oder Autor suchen, ＋ merkt. Buch antippen: Gemerkt, Lese ich, Gelesen, Sterne, Lieblingsbuch, Verfilmungen und die ganze Reihe |
| **Abo-Check** | Lohnt sich ein Monat bei einem Dienst, den du nicht hast? 🧮 Optimierer für deine Merkliste. „Tarife“ zeigt Preis, Bild, Geräte, Werbung und Download des Dienstes (auch: Dienst in der Leiste lange drücken) |
| **Statistik** | ✨ Jahr als Story, geschaute Zeit, ⏳ Deine Zeit, 📔 Seh-Jahr, Dein Geschmack (auch als Netz), 🌍 Filmwelt, Bewertungen |

---

## 3. Symbole

| Symbol | Bedeutung |
|---|---|
| 🔍 | Titel oder Person suchen (zeigt alle Anbieter). Nach einem Reiterwechsel ist die Suche leer, die Zurück-Geste holt sie wieder |
| Dienst-Logo ✓ / ⊘ | 1× nur dieser Dienst · 2× diesen ausblenden · 3× normal |
| Kategorie grün / rot | 1× nur das · 2× ohne das · 3× aus (aktive stehen vorne). Lange drücken: Reihenfolge ändern |
| 👁 aus / mit / nur | Gesehene ausblenden · mit anzeigen · nur gesehene |
| 🕘 | Zeitraum (zuletzt erschienen: 30 Tage bis 1 Jahr) |
| ★ Filter | Herkunftsland (z. B. nur britische Serien), Bewertung, Erscheinungsjahr, Laufzeit – jeweils ≥ ab / ≤ bis / = genau |
| FSK | Altersfreigabe für Filme & Serien: aus → 0 → 6 → 12 → 16 → 18. Standard: genau diese Stufe. Lange drücken: = genau / ≤ bis / ≥ ab |
| 🌐 Alle | Schalter: aus = nur deine Dienste, an = auch alle anderen Titel. Einmal umgelegt, gilt er überall in der App (Liste, Personen, Ähnliche Titel, Stöbern, Duell, Filmabend, Rad …) |
| 👥 📂 👁 ☆ ▶ | Im Titel-Fenster: Mitwirkende · eigene Listen · gesehen · merken · Trailer |
| 📋 | Im Titel: Titel oder Dienst-Logo lange drücken kopiert den Titel |
| Genres im Titel (gepunktet unterstrichen) | Antippen: Titel mit derselben Genre-Mischung auf deinen Diensten. Grüne Genres antippen = weglassen |
| ＋ Titel | In der Merkliste: Schnell merken. 🎤 sprechen oder tippen, ☆ merkt direkt, „Landet in“ wählt eine Liste (z. B. „Von Disney Plus“). Reiter „📋 Liste einfügen“: Prompt für eine KI kopieren, Antwort oder CSV einfügen, prüfen, übernehmen |
| 👁 im Schnell-Merken-Fenster | Schon geschaut: kommt zu Gesehen statt auf die Merkliste. In der Prüfliste je Zeile ☆ oder 👁 umschalten |
| „Alles gesehen?“ | Beim Markieren einer Serie als gesehen: alle erschienenen Folgen abhaken (zählen nicht im Tagebuch als heute geschaut). Abschaltbar: ⚙ → 👁 Gesehen & Fortschritt |
| 🔍 neben Alle/Filme/Serien | In Merkliste und Gesehen: sucht nur in dieser Liste |
| ✕ | Neben der Suche: Suche löschen. Mehrere Titel bearbeiten (geht überall, auch in Entdecken und in Fenstern): Titel lange drücken → ☑ Mehrere auswählen, weitere antippen, dann unten wählen oder lange drücken (merken, gesehen, Sterne für alle, Liste). Unten: 👁 Gesehen / ☆ Merkliste, 📂 In Liste, ❤, 🗑. ✕ unten beendet die Auswahl |
| 🗂 Reiter im Titel | Unter den Diensten: Entdecken, Reihe (bei Serien 📺 Staffeln), Inhalt, Mehr. Dein Reiter wird für Filme und Serien getrennt gemerkt, angefangene Serien starten bei Staffeln |
| 📅 Datum | Im Titel-Fenster neben den Sternen: ändern, wann du den Titel gesehen hast |
| 🌍 Drehort-Globus | 🎲 → Drehort-Globus: drehbare Weltkugel mit den Drehorten von über 14.000 Titeln. Gesehenes leuchtet golden, Gemerktes blau. Punkt = genauer Ort, Ring = Gegend, ganze Länder leuchten als Fläche. Ort oder Land antippen zeigt die Titel, der Knopf unter einem Plakat alle Orte dieses Titels. Die goldene Linie ist der kürzeste Weg, nicht die Reihenfolge der Dreharbeiten. 🔍 sucht Orte, Länder und Titel, „Irgendwohin“ fliegt an einen zufälligen Ort. Zwei Finger oder zweimal tippen vergrößern |
| 🗺️ Globus: Gedreht oder spielt | Umschalter oben links auf dem Globus. Beim einzelnen Titel: goldener Kreis = gedreht, türkise Raute = spielt dort, beides zusammen = beides. Die Linien folgen der gewählten Ansicht. Auch im Titel-Fenster unter „Mehr zum Titel“ |
| 🎨 Globus: Genres | Färbt Orte nach ihrem häufigsten Genre. Ein Genre antippen fliegt zu deinen Titeln und klappt sie unten auf, ✕ führt zurück |
| 📍 Globus: Mehr über diesen Ort | Foto, Beschreibung, Link zu Wikipedia, dazu Sätze über die Dreharbeiten (braucht Internet, manchmal auf Englisch, kann etwas verraten) |
| ✈️ Filmreise | Globus → Filmreise: deine gesehenen Titel nach Datum, mit Kilometern. Ist oben „Gemerkt“ gewählt, reist sie durch die Merkliste. Schieber, Pfeile und Tempo zum Steuern |
| 🌐 Globus im Raum | Wandbrett links vom Fenster, antippen öffnet den letzten Titel auf dem Globus. Wegräumen im Inventar |
| 🕰 Zeitstrahl | 🎲 → Zeitstrahl: unten durchziehen, oben erscheint, was in dieser Zeit spielt. „↕ Liste“ zeigt alle Titel links und die Leiste rechts. Zeiten ohne Titel sind kurz und laufen im Zeitraffer durch. 📳 gibt bei jedem Zeitraum mit Titeln ein kleines Tak (an/aus oben). Auf der dünnen Linie oben ist jedes Jahr gleich breit. 🔍 sucht einen Titel und fährt hin, bei mehreren Zeiten von der ersten bis zur letzten. 〰 verbindet Titel, die zu mehreren Zeiten spielen, mit farbigen Linien (Antippen nennt den Titel, ↓ ↑ springt zur nächsten Zeit). „Reihen“ zeigt Filmreihen, Universen und Buchreihen als Balken untereinander, auch weit in der Zukunft (Dune, Star Trek). Antippen klappt die Titel mit Quelle auf, 📌 heftet eine Reihe zum Vergleichen oben an, die Auswahl darüber vergrößert einen Teil der Achse. Alle Angaben sind ohne Gewähr. ⓘ sagt, woher die Zeiten kommen und wie genau sie sind, dort kannst du auch Fehler melden |
| 🎵 Soundtrack | Im Titel-Fenster unter Inhalt aufklappen und ein Lied antippen: 30 Sekunden Hörprobe |
| 🎧 Märchen | Kategorie „Kinder“ oder „Familie“ antippen, dann „Märchen anhören“ über den Titeln. Auch unter ⚙ → 🎨 → 🧸 Kindermodus |
| 🔁 Nochmal gesehen | Titel-Fenster unter den Sternen „Heute nochmal“, oder in Gesehen lange drücken |
| 🎓 Üben | `anleitung.html`: die App mit Beispieldaten ausprobieren, eigene Daten bleiben unberührt. Fünf Anlässe, geht auch ohne Schlüssel |
| 👀 Umschauen | Beim ersten Start „Erst mal umschauen“: erfundene Beispieltitel, ohne Schlüssel. Etwas ist schon gesehen, gemerkt und angefangen, damit auch Statistik, Duell und Universum etwas zeigen |
| ⌨ Tastatur | Tab springt weiter, Enter öffnet, Pfeile wechseln die Sterne, Esc schließt |
| 🏖 Urlaub | ⚙ → 📺 Dienste & Inhalte → Urlaubsmodus: Land wählen, dann steht in jedem Titel, ob er dort läuft |
| ● läuft weiter / ✓ abgeschlossen / abgesetzt :/ | Serienstatus im Titel-Fenster. Bei abgeschlossenen und abgesetzten Serien: letzte Folge abgehakt → automatisch zu Gesehen (abschaltbar) |
| ⊞ Alle | In der Bildergalerie: alle Bilder als Raster (oder mit zwei Fingern zusammenziehen) |
| 🆓 | Gratis-Dienste & Mediatheken als ein Knopf in der Leiste. Auswahl: ⚙ → Meine Dienste ganz oben |
| 📈 Bewertung | Karriere-Kurve: farbigen Knopf über der Kurve antippen = TMDB → IMDb → 🍅 Rotten Tomatoes (gilt für alle); lange auf die Kurve drücken = Auswahl |
| 👀 Bekannte Gesichter | Sammelkarten-Sortierung: wen du am längsten auf dem Bildschirm hattest |
| 🌠 Universum | Im Titel-Fenster unter Entdecken: alle Filme & Serien aus demselben Franchise/Universum (Wikidata) |
| 🛡 Inhalts-Ampel | Gesicht unter den Knöpfen im Titel-Fenster: 🟢 nichts Auffälliges eingetragen, 🟡 ein Blick lohnt sich, 🔴 bitte vorher anschauen, ⚪ zu wenig Angaben. Antippen zeigt warum. Einstellen: ⚙ → 👆 Bedienung → Inhalts-Ampel. Grün ist keine Garantie |
| 🪄 Suche in Worten | 🔍 antippen und beschreiben: „Krimi nach 2015 unter 2 Stunden“, „lustige Filme aus den 90ern“, „koreanische Serien ohne Horror“, „gute Filme ab 12 auf Netflix“. Den Vorschlag antippen stellt die Filter ein, ↶ nimmt es zurück |
| 🙈 Nicht mein Ding | ⚙ → 📺 Dienste & Inhalte: Arten antippen, die nie vorgeschlagen werden sollen. Gezielte Suche und deine Listen bleiben, wie sie sind |
| ⏳ Läuft bald aus | Braucht einen kostenlosen Schlüssel (⚙ → 🔑 Zugänge, etwa 2 Minuten). Danach zeigt die Merkliste, was deine Dienste bald verlässt, und 🔔 meldet es |
| 🏷 Merkmal-Suche | 🔍 antippen und „Elefant“, „spielt in Island“, „gedreht in Berlin“ oder „Oscar 2024“ tippen. Vorschlag 1× antippen = mit, 2× = ohne, 3× = weg |
| 👭 ✓ / ✗ / ~ | Bechdel-Test neben den Bewertungen eines Films: Reden zwei Frauen über etwas anderes als einen Mann? |
| ♀ Frauen am Werk | Neben den Bewertungen eines Films: Haben Frauen Regie geführt, das Drehbuch geschrieben oder eine der beiden Hauptrollen? Antippen zeigt, wer. Abschaltbar in ⚙ |
| Lebenswerk | Bei Personen: jedes Haus ein Jahr, jedes Fenster ein Titel, die hellen hast du gesehen. Antippen zeigt Plakat, Titel und Rolle |
| Tafel | Bei Filmreihen im Reiter „Reihe“: je Teil Bewertung, Länge, Einnahmen und Kosten, blauer Rand = gesehen. Oben steht, wie lange alles am Stück dauert. Unten umschaltbar auf die Bergtour |
| Bilder zur Reihe | Plakate der ganzen Filmreihe stehen beim Polaroid und bei den Sammelkarten (🖼) mit zur Auswahl |
| Vibration | ⚙ → 🎨 → Vibration: aus, leicht, normal oder kräftig. Darunter siehst du den Rhythmus jeder Bedeutung (Gemerkt, Gesehen, je Stern ein Schlag, Seltenes, Gelöscht …) und fühlst ihn beim Antippen. Beim Halten zum Löschen werden die Stöße länger. Auf dem iPhone geht Vibration im Browser nicht. Der Schalter daneben stellt eine einzelne Bedeutung ab |
| 📖 Nach dem Buch … | Im Titel-Fenster unter Inhalt: Vorlage eines Films oder einer Serie (auch 🎌 Manga, 💬 Comic, 👾 Spiel). Antippen zeigt alle Bände |
| ▶ Trailer | Unter dem Video: Staffel oder anderen Trailer wählen |
| 💬 Meinungen · ℹ️ Mehr zum Titel | Im Titel-Fenster unter Inhalt und Mehr |
| 🏷 Was kommt darin vor? | Im Titel-Fenster unter Inhalt aufklappen: Themen, Stimmung, Schauplätze, Listen anderer Nutzer. Merkmal antippen = andere Filme und Serien damit, mehrere lassen sich verbinden. Lange drücken = mit ★ merken, alle gemerkten stehen unter 🔍 |
| 📋 Nutzerlisten merken | In „Was kommt darin vor?“ bei „Listen von Nutzern“ eine Liste lange drücken = ★. Übersicht: Merkliste → 📋 Nutzerlisten. Antippen öffnet die Liste, ★ nimmt sie wieder weg |
| 🧪 Stöbern | 🎲 → Stöbern: Schlagwörter & Themen (mit Vorschlägen), Channel-Gruppen, Laufzeit max. X, vergessene Ecke (ohne Bild/Beschreibung/Abo) |
| 📌 Erinnerungswand | 🎲 → Gefühls-Haufen → Erinnerungswand. Lange auf ein Titelbild drücken → „Zu meinen Erinnerungen“. Antippen: eigene Worte, anderes Bild. Ist die Wand lang: kurz halten, dann ziehen. Abgenommenes liegt auf dem Stapel unten links und lässt sich wieder aufhängen |
| 📊 Kosten und Kinokasse · Vom Kino nach Hause | Im Titel-Fenster unter „Mehr“. Der Strich im Balken markiert das 2,5-Fache der Kosten, ab dort hat sich ein Film im Kino meist gelohnt |
| 📺 Wer ist wann dabei? | Im Titel-Fenster einer Serie: Raster Person × Staffel mit Folgenzahl. Oben „Immer dabei“, darunter wer kommt und geht. Name = Person, Feld = Zahlen |
| 🌍 Andere Länder | Poster oder Banner im Titel-Fenster antippen, dann „Andere Länder“: das Plakat in anderen Sprachen (ab fünf Sprachen) |
| 🔍 Zoom | In der Bildergalerie: zwei Finger auseinander oder doppelt tippen. Zurück, Doppeltipp oder zusammenziehen = wieder normal. Banner im Titel-Fenster antippen öffnet die Galerie |
| 💬 Erklärtexte | ⚙ → kleine Anleitungstexte je Bereich ausblenden |
| 👤 → 🃏 | Im Reiter Personen nochmal auf 👤 tippen: deine Sammelkarten. Jede Hauptrolle aus gesehenen Titeln wird eine Karte; antippen = groß, nochmal = umdrehen. Bronze/Silber/Gold nach gemeinsam gesehenen Titeln, ✨ Holo bei kompletter Serie oder Filmreihe. Filmreihen ergeben eine Karte pro Figur für die ganze Reihe. 🔍 sucht nach Figur, Person oder Titel; Namen antippen klappt eine Gruppe zu |
| ❤ | Lange auf eine Kachel in Merkliste/Gesehen drücken: Menü mit ❤ Liebling (steht oben) und 👁/☆ verschieben. Lange auf eine eigene Liste drücken: Liste löschen |
| 🏆 Erfolge & Raum | Dritte Seite im Reiter 👤/🃏/🏆 (nochmal antippen schaltet weiter): 25 Fundstücke, antippen macht groß und bringt zur Funktion. 🛋 Raum zeigt sie im Regal, dazu ein Begleiter (Figur und Platz wählbar, antippen streichelt, er ist auch selbst unterwegs). Beide Lampen antippen schaltet sie, die Gelenklampe lässt sich ziehen. Die Pflanze wächst mit neu gesehenen Titeln. Wetter wählbar. Zeigt der Fernseher deine Merkliste, öffnet Gedrückthalten den Titel. Fernseher und Bildschirm antippen schaltet um (je rund 50 Programme), darunter gibt es beide in groß, das Fenster zeigt die Tageszeit, nachts mit funkelnden Sternen und Sternschnuppen (antippen schickt sofort eine) |
| 🧸 Spielzeugkiste im Raum | Kiste antippen: 24 Spielsachen, jedes führt in seinen Bereich. Lieblinge auf Fensterbank, Rechner oder Schreibtisch stellen: freien Platz antippen, dann das Spielzeug. Nochmal antippen legt es zurück. Einmachglas = Gefühls-Haufen, Polaroids = Erinnerungswand |
| 🪑 Inventar unter dem Raum | Kleiner oder großer Fernseher, Schrank oder Wandregal. Kiste, Glas und Polaroids lassen sich wegräumen. Der Knopf unten rechts im Raum geht näher heran: Schreibtisch und Fenster, Regal oder Fernseher |
| 📐 Mathebuch | Erfolge → Raum: das aufgeschlagene Buch auf dem Boden oder der Knopf darunter. Mandelbrot, Julia, Multiplikationskreise, Goldener Winkel, Penrose und andere Kacheln, Spirograph, Newton, Lissajous und Sierpinski. Formel antippen, an den Reglern drehen, Farbe wählen. Bei Mandelbrot mit zwei Fingern tief hineinzoomen, bei Julia den Punkt auf der kleinen Karte ziehen. „Bewegen“ lässt das Bild wandern (hält nach einer Minute an), lange drücken wählt langsam, mittel oder schnell. − und + laufen beim Halten weiter. Die Pfeile unter der Formel springen zu besonderen Mustern, ein Tipp dazwischen öffnet „Mehr dazu“ mit Erklärung und kleinen Bildern. „Endlos“ auf dem Bild fährt bei Mandelbrot und Julia immer weiter hinein (von deiner Ansicht aus, hält nach drei Minuten an, lange drücken wählt das Tempo). „Heraus“ fährt den Weg wieder zurück. „Vibration“ schaltet das Rasten der Regler ein, 🎲 würfelt Werte, „Bild“ sichert oder teilt es. Ziehen verschiebt, zwei Finger vergrößern, zweimal tippen setzt die Ansicht zurück, einmal tippen zeigt nur das Bild |
| 📚 Leseecke im Raum | Links auf das Bücherregal tippen (oder der Knopf unten rechts → Leseecke): Der Blick dreht sich. Bücher mit Herz und gelesene stehen im Regal, umschaltbar zwischen Cover und Buchrücken. Im untersten Fach stehen Mangas und Comics. Was du gerade liest, liegt auf dem Tisch. Die zwei Kisten mit Zettel öffnen eigene Ordner im Bücher-Reiter (umbenennen, füllen). Mateflaschen je nach Jahreszeit, unter dem Raum umstellbar, lange drücken zeigt die Zeiten, 🔔 meldet die Saison. Mate-Kasten antippen zählt getrunkene Flaschen je Monat, mit Kosten und Vorrat |
| 🌇 Dachterrasse im Raum | Vom Atelier noch einmal nach links wischen oder Knopf unten rechts → Dachterrasse. Auf der Leinwand laufen die nächsten Kinostarts mit Plakat und Datum, alle acht Sekunden der nächste. Leinwand antippen öffnet den Film, der Projektor schaltet weiter, „Demnächst im Kino“ zeigt die ganze Liste. Der Himmel folgt Wetter, Tages- und Jahreszeit, nachts mit der echten Mondphase. Popcornmaschine, Teleskop, Liegestühle, Pflanze und Himmel lassen sich antippen |
| 🖼 Atelier im Raum | Pfeil am rechten Rand, nach links wischen oder Knopf unten rechts → Atelier. Gemalte Bilder hängen in sechs Rahmen, das neueste im größten, Querformat im queren. Ein Bild antippen zeigt alle sechs groß, noch einmal antippen öffnet es. Der Tisch öffnet die Malecke. Bei mehr als sechs Bildern wechselt „Andere Bilder“. Wetter und Tageszeit sieht man auch im runden Fenster. Nach rechts wischen führt zurück, im Zimmer noch einmal zur Leseecke |
| 📦 Bücherkisten nach Genre | Bücher → Kiste antippen → „Automatisch“: Ein Genre wählen, passende Bücher erscheinen von selbst darin und bleiben auch an ihrem Platz. Mit „Füllen“ legst du einzelne dazu oder nimmst sie heraus, das bleibt dann so |
| 📚 Lese-Rückblick | Bücher → „Lese-Rückblick“ oder in der Statistik. Oben die Bücher des Monats, darunter das Jahr. „Fertig“ legt ein laufendes Buch in den Monat. Wann du ein Buch gelesen hast, stellst du im Buch-Fenster ein, auch nur mit Jahr |
| 🖥 Computer im Raum | Antippen schaltet um. Irgendwann streikt er, dann hilft nur die Tastatur daneben. Steht dein Begleiter staunend davor: antippen holt den Bildschirm groß heran. Alles nur Spielerei, deine Daten bleiben unberührt |
| 🌴 Pflanze im Raum | Wächst mit jedem Titel, den du nach dem Einpflanzen als gesehen einträgst (Datum egal, fünf Folgen zählen wie einer), in elf Stufen bis zum Urwald. Lange drücken: Stufe wählen, normal weiterwachsen lassen, neu einpflanzen |
| 🐾 Begleiter läuft | Kommt ab und zu durchs Bild, von Haus aus einmal am Tag. Wie oft oder nie: ⚙ → 🎨 oder unter dem Raum |
| 🎭 Genre-Animationen | ⚙ → 🎨 Farbe & App-Symbol: wie oft sie im Titel-Fenster und unter der Filterleiste kommen, aus, ansehen |
| 💡 Roter Faden | Leuchtpunkt an etwas, das du noch nie benutzt hast, höchstens einmal am Tag. Aus: ⚙ → 🎨 |
| ▦ Wand / 📊 | In den Sammelkarten: ▦ zeigt alle Karten als Bilderwand, 📊 zeigt Zahlen zu deiner Sammlung und 🏅 Sammelziele |
| 🃏 N Karten | Im Titel-Fenster: springt zu deinen Karten aus diesem Titel |
| 🫙 Gefühls-Haufen | 🎲 → 🫙 oder lange auf eine Kachel drücken: Titel mit demselben Gefühl sammeln (auch aus deinen Listen), Merkmale und Themen mit ★/⊘ gewichten, unter dem Poster 🔥 stark/schwach, Vorschläge mit ＋/− sortieren. Lange auf einen Titel oder eine Person drücken zeigt mehr. Unten zwischen Lichterkette und Regal umschalten |
| 🗺 Nebelkarte | 🎲 oder 📊: Genre × Jahrzehnt, Nebel = kaum gesehen. Wischen pustet ihn kurz weg, antippen zeigt die bekanntesten Filme dort. Manchmal fliegt dabei eine Figur vorbei (⚙ → Genre-Animationen, 0 = nie) |
| ⚖️ Geschmacks-Waage | 📊: zwei Titel vergleichen → Rangliste, auch als Sortierung in Gesehen |
| 🌿 Rezeptbuch | in ⚗️ oben rechts: Tipp = aufschlagen · „✎ Ins Buch“ = eintragen, nochmal = streichen |
| 🎨 Farbsuche | 🎲 oben: Farbe ziehen, „Heller, dunkler, blasser“ = genauer Ton |
| 🎞 Original und Neuverfilmung | Titel-Fenster → Entdecken → Universum. Der Knopf sagt schon, ob es ein Original oder andere Fassungen gibt. Im Bild stehen sie nach Jahr, je höher desto besser bewertet, ✓ heißt gesehen |
| 🖼 Plakate ohne Schrift | Sammelkarten ohne Foto zeigen Plakate ohne Titel darauf. Gibt es keins, bleibt das normale. Ausschalten: ⚙ → 🎨 Aussehen → 🃏 Sammelkarten |
| 🖼 Anderes Kartenbild | Karte groß öffnen → 🖼 → ‹ › · Liste und Export: ⚙ → 🃏 Sammelkarten |
| 🎴 Sammlung neu aufreißen | ⚙ → 🃏 Sammelkarten: legt alle Karten zurück in Packungen. Stufe und Holo werden nur beim ersten Mal neu gelost. „Alle auf einmal“ öffnet den ganzen Stapel. Deine Titel bleiben unberührt |
| 📺 Folgenführer | Bei einer Serie im Titel-Fenster: alle Folgen mit Bild, Text und Wertung. Bei ungesehenen Folgen liegen Bild und Text hinter Milchglas, ein Tipp auf eins davon macht beides klar. Auch über Serienkurve und Heatmap |
| ✒ Falscher Schriftzug | Im Titel-Fenster lange auf den Schriftzug drücken → normale Schrift. Selbst wählen: ⚙ → 🛠 Entwickler |
| ★ Schnell bewerten | Titelbild lange drücken → Sterne. Derselbe Stern nochmal nimmt die Bewertung weg |
| 🎲 Nur Gemerktes | Im Zufall: würfelt aus deiner Merkliste statt aus allem |
| 🗂 Kartendecks | 🃏 → 🗂 Decks: wischen = blättern, ＋ = eigenes Deck, weitergeben und einlesen |
| 🧵 Filmfäden | 🎲 oder Statistik → Filmfäden: sechs deiner Leute und wo sie sich treffen. 🔀 holt andere Leute, ✨ tauscht alle sechs, ⇄ tauscht eine Person aus (alle aus deinen Titeln, Suche nach Name oder Titel). Gesicht antippen → „🧵 Passende Leute dazu“ baut das Bild um diese Person neu auf. 🎬 Beispiele: Star Wars, Marvel, Harry Potter und mehr, oder jede Filmreihe über die Suche. 📌 merkt ein Bild. Oben rechts wählst du, welche Titel an den Fäden hängen: gesehene, gemerkte, dazu was auf deinen Diensten läuft, was im Kino ist oder bald kommt, oder die bekanntesten. Das Auge links oben am Poster ist offen, wenn du den Titel gesehen hast, Antippen wechselt (ohne Datum, mit ↶). Filmjahr oder „Mein Weg“ |
| 🧵 Staffel-Fäden | Lange Serien Staffel für Staffel: Jede Person ist ein Faden, das Gesicht zeigt, wo sie dazukommt, die Spitze, wo sie geht. Serie öffnen → Entdecken → „Wann dabei?“ → „Als Fäden ansehen“, oder Filmfäden → 🎬 Beispiele (dort auch jede Serie suchen) |
| ⚔️ Duell oder Rad fast leer | „Mit Vorschlägen auffüllen“; gemerkt wird ein Vorschlag nur mit ☆ |
| 🪄 Karten erzeugen | ⚙ → 🛠 Entwickler einschalten (Standard aus) → Person öffnen → 🪄 Karte erzeugen: Titel, Grad, Holo, Bild und Name wählen. Liegen unter 🗂 Decks → „Erzeugte Karten“, ✎ ändert oder löscht |
| ✎ Zettel | gemerkter Titel → „Warum gemerkt?“ unter den Knöpfen |
| 🌫 Szenen-Strom | 🎲 → 🌫: Szenenbilder ohne Titel. „〰 vorbeiziehen“ zeigt viele gleichzeitig, auf Wunsch nur ☆ Gemerkte (lange drücken: Listen wählen) oder 👁 Gesehene. Hoch = weiter, seitlich = umsehen, halten = Titel, noch einmal halten = Titel-Fenster, zwei Finger oder Doppeltipp = ganzes Bild, Rahmen unten links = ganz / quer / groß, 👁 = schon gesehen |
| 🧵 Spur-Leiste | In jedem Fenster lange auf ← drücken und zu einer früheren Station springen |
| 🪝 Teilen-Fänger | In einer anderen App „Teilen → Streamingfilter“ (Android, installierte App; nach dem Update kann es etwas dauern oder eine Neuinstallation brauchen – vorher Sicherung machen) |
| 🙈 Knöpfe ausblenden | ⚙ → 🎬 Titel-Fenster: einzelne Knöpfe im Titel- und Personen-Fenster, „fertig um“ einschalten |
| ⚗️ Titel-Alchemie | 🎲 → ⚗️ oder lange auf eine Kachel drücken: zwei Titel mischen, die Begründung steht unter jedem Ergebnis. 🏷 mischt die Merkmale beider Titel, mit 🎛 wählst du sie selbst; die Zahl zeigt, wie viel passt. Nach dem ersten Merkmal wird grau, was nicht dazu passt |
| 🔀 Türen | Im Entdeckungspfad unter der goldenen Spur: weiter über Kamera, Musik, Thema, Studio, Reihe oder Zufall. An/aus: ⚙ → 👆 Bedienung → 🎲 Würfel-Menü |
| 👁 „Geschaut?“ | Nach dem Zurückkommen vom Streamingdienst fragt die App einmal, ob du fertig geschaut hast. An/aus: ⚙ → 👆 Bedienung → 🎬 Titel-Fenster |
| 🎬 Seh-Kalender | Im Kalender zeigen vergangene Tage, was du geschaut hast. Tag antippen zeigt die Titel, „Geschautes zeigen“ schaltet es ab. Die Liste beginnt mit heute, Vergangenes liegt in der Klappe „Schon vorbei“ |
| 👋 Meldung wegwischen | Meldung unten zur Seite oder nach unten schieben |
| 🕘 Zuletzt angesehen | 🔍 antippen: unter dem leeren Suchfeld stehen die letzten Titel und Personen |
| 📚 Nächster Teil | Nach „gesehen“ bei einer Filmreihe: Meldung mit „☆ Merken“. Abschaltbar: ⚙ → 🎬 Titel-Fenster |
| 📤 Teilen | Knopf im Titel-Fenster, einschaltbar unter ⚙ → 🎬 Titel-Fenster |
| 📱 App-Symbol lange drücken | Kurzbefehle: Suchen, Was schauen?, Schnell merken, Merkliste (Android, installierte App) |
| 📅 Rückblick | In der Statistik: was du heute vor einem Jahr, einem halben Jahr oder einem Monat geschaut hast |
| ⏳ Deine Zeit | Oben in der Statistik: Stunden am Tag, in der Woche oder in 30 Tagen. Seitlich wischen wechselt die Woche, ein Tipp auf den Tag zeigt, was es war. „War früher“ nimmt etwas heraus, „Höhe und Rahmen“ stellt die Balken und deinen eigenen Rahmen ein |
| 🗓 Letzte 30 Tage | Oben in der Statistik: was du im letzten Monat geschaut hast, ▲/▼ im Vergleich zum Monat davor |
| ⚡ | Merkliste vom letzten Mal – wird gerade im Hintergrund frisch geprüft |
| 🧭 Übersichtlich-Modus | ⚙ → 🧭: Umschaltleiste unter 🔥/🎬/🏢 und 👤/🃏/🏆, Sprungleiste in der Statistik. Aus = Bedienung wie bis 4.3 |
| 🧭 Alles auf einen Blick | ⓘ → jede Funktion mit Fundort und „hinbringen“ |
| ❓ | In Gesehen oder 🎲: **Kennst du das?** – Titel per Wischen nachtragen (→ gesehen, ← nein, ↑ unsicher), bei Serien Staffeln antippen. Nach 20 Titeln kurz prüfen, dort mit ☆ zusätzlich merken. ⓘ öffnet das Titel-Fenster |
| 👁 lange drücken | Jede Titel-Kachel lange drücken: schon gesehen (früher/heute), merken, Liebling |
| 🛠 | Entwicklermodus (⚙ → 🛠 Entwickler): Zähler unten links, Fenster mit Anfragen, Ladezeiten, Fehler-Protokoll, Zwischenspeicher leeren; im Titel IDs & Rohdaten |
| 🧵 Alle Titel / Alle Leute | Im Entdeckungspfad unten rechts: Leiste mit allen Titeln einer Person bzw. allen Leuten eines Titels. Antippen oder hochwischen = nächster Schritt, lange drücken = öffnen. Das geht auch bei den lila Kacheln: Merkmal, Reihe, Studio, Kamera, Musik |
| ⏱ Zeit / 🎭 Stimmung | In der Merkliste: nur Titel, die in die Zeit passen (Serien: Folgenlänge) oder zur Stimmung passen. 🎭 einschalten unter ⚙ → 🎨 |
| ⚠ Weg | In der Merkliste: gemerkte Titel, die in den letzten 30 Tagen einen deiner Dienste verlassen haben |
| ▶ Weiterschauen | Oben in Entdecken: nächste Folge jeder angefangenen Serie, antippen klappt auf, ✓ hakt ab |
| direkt / JustWatch | Unter dem Dienst-Logo im Titel: „direkt“ öffnet den Titel sofort. „JustWatch“ zeigt erst die Liste „Wo ansehen“, dort aufs Logo tippen |
| ⇅ | Sortierung umkehren |
| ← | Oben links in jedem Fenster: schließen. Die Zurück-Geste des Handys macht dasselbe |
| ☰ / ▦ | Liste oder Kacheln |
| 🖼 | Poster-Wand (Merkliste & Gesehen). Rechts darin 🔎 Lupe: alle Titel als Haufen, mit dem Finger darüberfahren, ＋/− zoomt. 📚 zeigt die Bücher, Comics und Mangas hinter deinen Titeln (abschaltbar in ⚙). Antippen: Websuche, kaufen oder leihen, Wikipedia, Reihe. Die Suchmaschine wählst du in ⚙ → Titel-Fenster |
| 🌲 | Startbild einmal am Tag (Lichtung, Videothek oder abwechselnd), antippen führt in die App. Einstellen: ⚙ → 🎨 Farbe & App-Symbol |
| 🖼 | Poster laden: fünf Animationen oder abwechselnd, mit Vorschau: ⚙ → 🎨 Farbe & App-Symbol |
| 👤 Personen ohne Foto | ⚙ → 🎨: Bild-Stile mit Vorschau, mehrere gleichzeitig. Eigene Auswahl für den Kindermodus |
| 🎛 | Animations-Stil Clean, Verspielt oder Eigene und 🧸 Kindermodus: ⚙ → 🎨 Farbe & App-Symbol |
| 🪄 Fassungen | ⚙ → 🎨 → Bewegungen & Animationen: Unter vielen Schaltern stehen mehrere Fassungen zur Wahl, z. B. Frosch oder Umklappen |
| 🗑 gedrückt halten | Endgültiges Löschen: Ist noch etwas drin, kommt erst eine Warnung mit Anzahl. Dann roten Knopf gut eine Sekunde halten, loslassen bricht ab. Warnung an/aus: ⚙ → Bedienung |
| ⏱ Uhr in 🎲 | Zeigt die gewählte Zeit wie ein Zifferblatt; was über eine Stunde geht, liegt dunkler darüber |
| 🎃 | Saison-Schmuck auf Entdecken; zum Testen vorspielen: ⚙ → 🎨 Farbe & App-Symbol |
| 🗂 | Startbild „Übersicht“: ⚙ → 🎨 Farbe & App-Symbol → Welches Bild |
| 🔍 | Ganz oben in ⚙: Einstellung suchen und gleich umschalten |
| ↩ | In ⚙ oben rechts: letzte Änderung zurücknehmen (bis zu 50). Lange drücken, 🕘 Verlauf oder „:last“ in der Suche zeigt die letzten 10 |
| ↺ | Ganz unten in ⚙: alles auf Standard. Listen, Dienste und Schlüssel bleiben |
| 🎚 | Umfang der App: Einfach, Beschriftet, Alles oder Eigene (⚙ ganz oben) |
| ← lange drücken | „Dein Weg“: alle Fenster, durch die du gekommen bist. Antippen springt dorthin, „Anfang“ schließt alles. Schneller: neben das Fenster tippen |
| ✕ im Filter | Nimmt nur Land, Jahr oder Laufzeit weg. „Alle Filter zurücksetzen 🗑“ räumt alles ab |
| 🧭 Kompass | Oben neben ⓘ: kurze Anleitungen, „Was hast du vor?“ zum Mitmachen mit Beispieldaten (Kind, heute Abend, Serien, Abo, andere App) und der Weg zu jedem Bereich. Kommt eine Anleitung dazu, leuchtet er wieder und sie trägt „neu“. Hast du alles gemacht, bleibt er da, leuchtet aber nicht mehr. Ausblenden nur über ⚙ → 👆 Bedienung |
| ↔ Reiter oben | Gedrückt halten und ziehen: eigene Reihenfolge. Zurück über ⚙ → 👆 Bedienung |
| 💬 Tipps am Anfang | Sprechblasen und Wisch-Pfeile bis zehn Titel, abschaltbar unter ⚙ → 👆 Bedienung |
| 🃏 | Im Personen-Fenster: alle deine Karten dieser Person |
| ‹ › | Im Titel-Fenster oben rechts: vorheriger/nächster Titel der Liste. ← führt direkt zur Liste zurück |
| 📖 | Was bisher geschah: letzte gesehene Folgen mit Bild und Text. Serie öffnen → Reiter 📺 Staffeln |
| 🏁 | Alle Folgen der Staffel sind erschienen |
| 🖋 | Unsichtbare Handschrift, unter 🎲 und in der Statistik: Kamera, Musik, Drehbuch und Schnitt hinter deinen Titeln |
| ⬆️ | Pfeil unten rechts in langen Listen: zurück nach oben |
| 👁 | Als gesehen markieren: geschlossenes Auge = noch nicht gesehen, offenes = gesehen. Im Filter: zu = Gesehene aus, halb offen = mit, offen = nur Gesehene |
| ⚪ ● ● ● | Bilder im Titel-Fenster: der helle, breite Punkt zeigt, wo du bist; im Kindermodus hüpft eine gelbe Figur mit (ab elf Bildern steht stattdessen eine Zahl) |
| 🎴 | Packung mit neuen Sammelkarten: oben entlangziehen reißt sie auf. Ab drei neuen Karten hat ein Titel seine eigene Packung im Stil seines Genres, der Rest kommt gemischt. Schimmert sie, ist sicher eine Holo-Karte drin |
| 🧸 | Maskottchen-Packung: selten, drei Karten. Kommt, wenn du dich im Raum mit den Begleitern beschäftigst |
| 🃏 | Kartenstapel auf dem Teppich im Raum: führt zu den Sammelkarten |
| 🪐 | Serien-Galaxie (Merkliste): angefangene Serien als Planeten |
| 🌞 | Sonnensystem eines Studios oder einer Person |
| ⤢ | In den lebendigen Grafiken: alles ins Bild holen |
| ★ ✓ ▶ auf dem Poster | gemerkt · gesehen · am Schauen |
| 🔔 | Neuigkeiten. Einzelne Meldungen mit ✕ oder durch Wischen zur Seite entfernen, ↶ holt sie zurück |
| ⭐ Neue Staffeln | in 🔔, oder im Serien-Fenster „☆ An neue Staffel erinnern“. ❤ Serien sind von selbst dabei. Geprüft wird beim Öffnen der App und mit 🌙 (⚙ → 🔔 Benachrichtigungen) etwa einmal am Tag auch, wenn sie zu ist. In der installierten App fragt sie dich einmal von selbst danach |
| 👋 Fragen | ⚙ ganz oben: vier Fragen stellen die App passend ein |
| 🔖 Filter merken | Entdecken filtern, dann in der Kategorien-Reihe antippen. Antippen: grün, dann rot (alles darin ausschließen), dann aus. Lange drücken: umbenennen, löschen |
| ⏸ Serie ruht | in „Weiterschauen“ lange drücken, oder im Serien-Fenster unter 📺 Staffeln |
| ✂ Dienst kündigen | ⚙ → Meine Dienste, ganz unten |
| 📔 Abo-Tagebuch | Im Abo-Check auf „Tagebuch“, in der Statistik oder ⚙ → Meine Dienste, ganz unten. Welchen Dienst du wann hattest, was du dort geschaut hast, ob es sich gelohnt hat. Zweite Seite: 📼 Wann lief was? |
| 💧 Farbtropfen | Raum → Atelier: den beklecksten Hocker oder die Farbdosen antippen. Ein Tropfen schwebt dann über der ganzen App. Zum Plakat gehen, Tropfen antippen, Finger auflegen und hinschieben, die Lupe zeigt die Bildpunkte und den Farbcode. Beim Loslassen ist die Farbe gemerkt, mit Herkunft wie „aus Dune“. In der Malecke liegen alle beim Tropfen-Zeichen. Ziehen verschiebt den Tropfen, lange drücken räumt ihn weg. Bei Videos und beim schräg gezeichneten Fernseherbild kann die Farbe abweichen. |
| 📅 Countdowns | Raum → Kalender an der Wand. „+ Countdown“ zählt bis zu einem Tag, „+ Count-up“ zählt seit einem Tag. Oder unter „Aus deiner Merkliste“ einen Kinostart oder eine neue Staffel antippen. Eine Karte antippen ändert sie. Mit Uhrzeit (freiwillig) steht sie auf der Karte, in den letzten 24 Stunden zählt sie Stunden und Minuten. „Immer am Kalender zeigen“ hängt ihn fest an die Wand. Ganz unten wählst du, ob der Kalender die Zahl oder das Symbol des Termins zeigt. Abhängen: Inventar → Wandkalender |
| ⏰ Konzentrations-Timer | Raum → Leseecke → Wecker auf dem Tisch. Kreis aufziehen, auch über 60 Minuten, dann starten. Läuft er, siehst du nur den Kreis; antippen zeigt kurz die Zeit. „Pomodoro“ wechselt Lernen und Pause ab. Unter „Anzeige und Alarm“ stehen Uhrzeit, Zahlenkranz, Klang und Vibration. Handy-Bildschirm aus: Der Alarm kann sich verspäten |
| 📻 Radio | Raum → Inventar → Radio, dann steht es auf der Fensterbank. Antippen zeigt laufende Aktionen, wann Claude, ChatGPT, Gemini, Grok und Meta das Volumen zurückgesetzt haben, neue Modelle und unter „Neuigkeiten“ neue Funktionen, auch von Mistral (auf Englisch, einmal täglich gesammelt). Eine Zeile im Bild antippen grenzt den Verlauf auf diesen Dienst ein. Leuchtet die Senderskala, gibt es etwas Neues. Abgefragt wird nur bei offener App, höchstens alle drei Stunden, bei claude-resets.com. |
| 🎨 Malecke | Erfolge → Raum, die Staffelei hinter dem Fernseher oder der Knopf darunter. Begleiter, Hai und Pflanze als Pixelbild ausmalen (vier Stufen, auf Wunsch mit Zahlen) frei pixeln oder mit dem Pinsel malen (drei Dicken, Füllen, Radierer, Zurück). „Eigenes Bild“ verwandelt ein Foto in Kästchen: Ausschnitt mit den Fingern zurechtschieben, Feinheit und 7, 14 oder 21 Farben wählen, dann ausmalen oder nur verpixeln. Das Foto bleibt auf dem Gerät. Ein Finger malt, zwei vergrößern. Vergrößert verschiebt die Hand unten rechts das Bild mit einem Finger, ohne zu malen; die nächste Farbe antippen malt weiter. „Fertig“ teilt oder speichert das Bild, auf der Staffelei vor deinem eigenen Raum oder allein. Dein neuestes oder ausgewähltes Bild steht im Raum. |
| 🏁 Abo-Endspurt | Im Abo-Tagebuch beim Dienst auf „Was will ich hier noch schauen?“ tippen. Mit eingetragenem Ende: „Reicht die Zeit?“ |
| 🎲 | Was schauen wir heute? Zufall, ⚔️ Film-Duell, 🍿 Filmabend, 🎡 Filmabend-Rad (Haken „selbst drehen“: mit dem Finger Schwung geben) oder 🧭 Stimmungs-Kompass (ins runde Feld tippen: leicht oder schwer, ruhig oder spannend. Eine Welle bringt passende Titel, antippen öffnet sie) |
| ⓘ | Hilfe in der App |
| ⚙ | Schlüssel, Dienste, Kategorien, Farbe & Symbol, Daten, Sichern |
| 💬 | Feedback: ganz unten in der App oder hinter ⓘ (Bild: [So geht’s](#feedback-geben)) |

**Abgedunkelt** heißt: Der Titel läuft nicht auf deinen Diensten.
**Lange drücken** auf einen Knopf zeigt eine Erklärung.

---

## 4. Beispiele

- **Anime-Abend:** Kategorie „Anime“ grün, Sortierung „★ ↓“.
- **Was ist neu?** 📅 „≤ 30 T.“ und „Neu ↓“.
- **Ohne Horror:** „Horror“ zweimal antippen (rot).
- **Zombie-Abend:** „+ Kategorie“ → Vorlage „🧟 Zombie“ antippen → speichern.
- **Eigene Kategorie:** „+ Kategorie“ → Stichwort suchen (z. B. „isekai“, „time travel“) → antippen → speichern.
  Ähnlich geschriebene Stichwörter kommen automatisch mit, „+ alle … zusammenfassen“ nimmt verwandte dazu.
- **Serie weiterschauen:** Serie öffnen → „📺 Fortschritt“ → Folgen antippen. Langes Drücken hakt alles bis dorthin ab.
- **Lieblingsschauspieler:** 👤 → Person suchen → **☆ Folgen**. Neue Titel auf deinen Diensten erscheinen unter 🔔.
  Foto antippen zeigt alle Bilder (wischen oder rechts/links antippen), dazu Links zu IMDb und TMDB.
- **Ins Kino?** ⚙ → 🎟 Mein Kino eintragen. Bei Kinofilmen führt der Knopf „🎟 Dein Kino ↗“ zu Spielzeiten und Tickets.
- **Lieblingsstudio:** Studio öffnen → 📌. Dann steht es oben in der Studio-Übersicht. Bei jedem Titel davon hängt es außerdem als kleines Schild mit rotem Pin unter dem Poster (höchstens zwei). Antippen öffnet das Studio. Aus: ⚙ → 👆 Bedienung → 🎬 Titel-Fenster.
- **Lohnt sich WOW?** Abo-Check → „wow“ suchen → ★ 7+. „Neu bei WOW ↗“ zeigt bei JustWatch, was wirklich neu dazugekommen ist.
- **Keine Idee?** 🎲 → „~45 Min.“ → 3 Vorschläge. Der gelbe Kasten zeigt, welche Dienste und Kategorien aus „Entdecken“ genutzt werden.
- **Eigene Liste:** Titel öffnen → ☆ → 📂 → „＋ Neue Liste“ (z. B. „🎄 Weihnachten“). In der Merkliste oben die Liste antippen.
- **Kinderabend:** Filme, FSK ≤ 6.
- **Was kommt als Nächstes?** Merkliste → oben „▶ Als Nächstes“ → „✓ gesehen“ hakt die Folge ab.
- **Termine im Handy-Kalender:** Merkliste → 🎬 Kalender → „.ics exportieren“ → Datei mit dem Kalender öffnen.
- **Ganze Filmreihe:** Film öffnen → Reiter „Reihe“.
- **Was schauen wir heute?** 🎲 → ⚔️ Film-Duell → Merkliste und Art auswählen (z. B. nur Anime) → immer den lieberen Titel antippen, bis ein Sieger feststeht. Zu wenig gemerkt? „✨ Mit Vorschlägen auffüllen“ nimmt beliebte Titel deiner Dienste dazu, auch beim 🎡 Rad. Gemerkt werden sie nur mit ☆.
- **Filmabend zu dritt:** 🎲 → 🍿 Filmabend → pro Person Kategorien antippen (1× 👍, 2× 🚫, „＋ Kategorie“ für eigene) → bei mehreren Wünschen „eins davon reicht“ oder „alles zusammen“ wählen → „Filme finden“. 🌐 Alle zeigt auch alles andere; „⬇ Mehr suchen“ lädt weitere Treffer.
- **Welches Jahr steht am Titel?** Das Jahr, in dem der Film zuerst regulär ins Kino kam, meist im Herkunftsland. Bei Serien die erste Ausstrahlung. Kam er in Deutschland erst in einem späteren Jahr ins Kino, kannst du das im Titel-Fenster einblenden (⚙ → Bedienung → 🎬 Titel-Fenster, Standard aus).
- **Welche Horrorfilme habe ich gesehen?** Gesehen → 🏷 → „Horror“ antippen.
- **Poster-Regenbogen:** Gesehen → 🖼 → „🌈 Farbe“.
- **Lohnt sich die Serie bis zum Ende?** Serie öffnen → „🟩 Folgen-Heatmap“.
- **Welches Abo als Nächstes?** Abo-Check → „🧮 Optimierer“ → Abo-Hopping-Plan.
- **Dein Jahresrückblick:** Statistik → „✨ Dein Jahr …“ → durchtippen → am Ende teilen.
- **Wie hat sich jemand entwickelt?** Person öffnen → „📈 Karriere“.
- **Was fehlt mir noch von Ghibli?** 🏢 Studios → Studio Ghibli → 🌞 → „👁 Dein Stand“.
- **Wer gehört bei einer Serie zum Kern?** Serie öffnen → „🕸 Serien-Netz“ → ▶ und zusehen, wie das Netz wächst.
- **Welche Serie habe ich liegen lassen?** Merkliste → 🪐 → die Planeten ganz außen.
- **Neues über Lieblingsleute finden:** Statistik → „🌌 Dein Titel-Universum“ → ✨ Tipps antippen. Zu eng? 🎛 stellt den Abstand ein, 🕳 sortiert neu. Die Schilder nennen Filmreihe oder Universum, sonst mit 👤 die Person, die verbindet.
- **Von einem Film zum nächsten treiben lassen:** Titel öffnen → „🧵 Pfad“ → abwechselnd Personen und Titel antippen.
- **Heute eher leicht und lustig?** 🎲 → 🧭 → unten links ins Feld tippen.
- **Woher kenne ich die?** Titel → „🎯 Ensemble-Radar“ → lange auf ein Gesicht drücken.
- **Kevin-Bacon-Spiel:** 🎲 oder 👤 → „👣 Wie viele Schritte?“ → zwei Personen, Filme oder Serien wählen, auch gemischt. Name entfallen? Film oder Serie eintippen und darunter das Gesicht antippen. „🎭 Gastauftritte mitzählen“ nimmt auch kleine Rollen und einzelne Folgen dazu, „in 1 Folge ›“ zeigt welche.
- **Umzug von Letterboxd:** Bei Letterboxd unter Settings → Data die Daten exportieren. Dann hier ⚙ → Sichern & Laden → „📥 Import“ → ZIP wählen → Übernehmen.

---

## 5. Einstellungen (⚙)

Alle Bereiche lassen sich auf- und zuklappen.

1. **🔑 TMDB-Schlüssel:** Pflicht. Nach dem Übernehmen steht dort nur „✅ Gespeichert ••••1234“, zum Ändern auf „Ändern“ tippen.
   - **🔄 TMDB-Konto abgleichen (optional):** „Mit TMDB-Konto verbinden“ öffnet TMDB. Dort anmelden und „Genehmigen“ tippen, dann zurück in die App. Kommt die App nicht von selbst zurück, „✅ Ich habe genehmigt“ tippen. Danach gleicht sie Merkliste und Sterne ab. Einzeln abschaltbar, „Trennen“ beendet den Abgleich, deine Listen bleiben an beiden Orten.
2. **OMDb-Schlüssel:** Optional, für IMDb, Rotten Tomatoes und Auszeichnungen. Gratis sind 1000 Abfragen am Tag. Ergebnisse merkt sich die App 7 Tage, beim Limit pausiert sie bis zum nächsten Tag.
3. **📺 Meine Dienste:** Oben deine Dienste, dann früher gewählte, beliebte, Amazon-Channels und der Rest. Mit Suchfeld. Varianten „mit Werbung“ sind zusammengefasst.
4. **Kategorien:** Ausblenden, sortieren, Emoji ändern (aufs Emoji tippen), auch bei eigenen Kategorien. „Standard wiederherstellen“ holt nur ausgeblendete Standard-Kategorien zurück, eigene bleiben.
5. **🗣 Sprachen:** Nur Titel mit angehakter Originalsprache, Standard Deutsch und Englisch. „🌍 Bekannte Titel trotzdem zeigen“ lässt große Titel durch, die es meist auch auf Deutsch gibt. Bei grüner Kategorie „Anime“ zählt Japanisch automatisch dazu.
6. **Benachrichtigungen:** Was unter 🔔 gemeldet wird, auch die Sicherungs-Erinnerung nach 30 Tagen. Geprüft wird beim Öffnen der App, höchstens alle 6 Stunden.
7. **🎨 Farbe & App-Symbol:** Akzentfarbe (wirkt sofort) und App-Symbol. Dazu: Titel-Fenster in Posterfarbe, ✨ Lebendiges Design (Hauptschalter für alle Effekte, darunter aufklappbar „🪄 Bewegungen & Animationen“, jede einzeln abschaltbar), 🌈 Genre-Farben ansehen & ändern, 📳 Vibration und 🐢 Bewegung reduzieren. Das Symbol übernimmt das Handy beim Installieren. Ist die App schon installiert: sichern → deinstallieren → Symbol wählen → neu installieren.
8. **📶 Daten & Bilder:** Kleinere Bilder (automatisch bei mobilen Daten), wie viele Titelbilder oben im Titel-Fenster (aus bis alle), unterschiedliche Szenen statt doppelter Plakate, Speicheranzeige und „App-Speicher aufräumen“.
9. **🔒 Deine Daten:** Was gespeichert ist und wo, wann zuletzt gesichert wurde.
10. **Sichern & Laden:** Sicherung als Datei oder Text (mit Warnung, wenn eine ältere Sicherung Neueres überschreiben würde), CSV-Export, 📥 Import aus Letterboxd, IMDb, Trakt und Netflix, 📤 Export für Letterboxd.

---

## 6. Updates & Umzug

- **Web-App (empfohlen):** Updates kommen automatisch. Liegt eine neue Version bereit, erscheint oben „🆕 Neue Version da – antippen zum Neuladen“. Danach zeigt die App einmal **„Neu in Version …“**.
- **Von der HTML-Datei zur Web-App:** Beide haben getrennte Speicher. In der Datei ⚙ → „Sicherung herunterladen“ wählen, in der Web-App ⚙ → „Sicherung laden“.
- **HTML-Datei:** Die neue Datei unter dem gleichen Namen und am gleichen Ort speichern, sonst über Sichern & Laden umziehen.
- **iPhone:** Safari löscht Daten von Websites, die 7 Tage nicht geöffnet wurden. Als App auf dem Home-Bildschirm passiert das nicht.

---

## 7. Deine Daten

- Alles (Merkliste, Gesehen, Sterne, Listen, Einstellungen, Schlüssel) liegt **nur in deinem Browser** auf deinem Gerät.
- Nichts davon landet bei GitHub oder beim Entwickler. Die App fragt TMDB (und ggf. OMDb) mit **deinem** Schlüssel direkt an.
- Ausnahme, nur wenn du es einschaltest: Beim 🔄 TMDB-Konto-Abgleich gehen Merkliste und Sterne an **dein** TMDB-Konto.
- Website-Daten löschen oder Browser wechseln heißt: Daten weg. Deshalb ab und zu ⚙ → Sichern. 🔔 erinnert nach 30 Tagen.

---

## 8. Grenzen (ehrlich gesagt)

- **Wann ein Titel zu einem Dienst dazukam**, weiß TMDB nicht. Zeiträume beziehen sich deshalb aufs Erscheinungsdatum.
- **FSK bei Serien:** TMDB kennt nicht für jede Serie eine deutsche Freigabe. Serien ohne Eintrag fehlen, sobald der FSK-Knopf an ist.
- **Ablaufdaten** kennt TMDB nicht. Mit einem eigenen kostenlosen Schlüssel (⚙ → 🔑 Zugänge → 📡 Streaming Availability) warnt die App bei gemerkten Titeln. Termine können sich ändern.
- **Verfügbarkeit gibt es nur pro Staffel.** Einzelne Folgen kennt keine Quelle. Die Staffel-Einteilung von TMDB weicht bei Anime manchmal ab.
- **Echte Handy-Benachrichtigungen** bei geschlossener App bräuchten einen eigenen Server. 🔔 sammelt alles beim nächsten Öffnen.
- **Daten liegen im Browser (localStorage).** Website-Daten löschen heißt Daten weg, deshalb ab und zu ⚙ → Sichern.
- **Ob sich bei einem Link die Anbieter-App öffnet**, entscheidet der Anbieter. Netflix macht das, Prime Video und andere öffnen oft nur die Webseite. Tipp: Titel oder Logo lange drücken kopiert den Titel, dann in der App bei Suche einfügen.
- **Direktlinks** zum Titel beim Anbieter gibt es nur, wenn Wikidata sie kennt. Sonst führt der Link zur Suche des Anbieters.
