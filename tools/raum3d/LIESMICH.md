# Der Raum als 3D-Modell
Aus diesen Dateien entstehen die Bilder in `bilder/raum/`. Playwright muss vorhanden sein.

```
cd tools/raum3d && npm install && mkdir hi
node run.js raum.js hi/ gross-tag-2       # Zimmer, doppelte Größe (tag, abend, morgen, nacht)
node run.js raum.js hi/ pfl-tag           # Pflanze, Stufe 1 bis 6 nebeneinander
node run.js raum.js hi/ ebene-tag-5-1.4   # Wuchs-Ebene 1 bis 5 (Stufe 7 bis 11), durchsichtig
node run.js raum.js hi/ wu-tag-5-1        # Vorschau: Zimmer mit Wuchs
python3 webp.py                           # verkleinern und nach bilder/raum/ legen
```

## Zerlegen: leeres Zimmer und einzelne Möbel
Das Modell bleibt in der Werkstatt, in die App kommen nur fertige Bilder. Jedes Möbel trägt im Modell seinen Namen (`userData.teil`) und lässt sich einzeln berechnen, mit durchsichtigem Hintergrund und seinem Schatten.

```
nice -n 15 node run.js raum.js hi/ teile-tag-1    # leer-, teil-<möbel>- und zusammen- (alles wieder aufeinandergelegt)
nice -n 15 node run.js raum.js hi/ tausch-tag-2   # Tauschmöbel: tv-, tvwand-, brett-, kiste- (danach webp.py)
nice -n 15 node run.js raum.js hi/ nah-tag-1.4    # Schreibtisch und Fenster aus der Nähe, neu berechnet statt vergrößert
nice -n 15 node run.js raum.js hi/ nah-tag-1.4-regal   # ebenso -tv (Fernseherecke)
nice -n 15 node run.js raum.js hi/ neu-tag-1      # Vorschau: Zimmer mit allen Tauschmöbeln
nice -n 15 node run.js raum.js hi/ ecke-tag-2     # Ende der Bücherwand am linken Rand, vor kleinem und großem Fernseher
nice -n 15 node run.js raum.js hi/ lese-tag-1.4   # Leseecke; mit -pos die Lage der Fächer in % (LE_F in index.html)
nice -n 15 node run.js terrasse.js hi/ terrasse-tag-1.4   # Dachterrasse, Himmel durchsichtig; mit -pos Leinwand, Linse und Birnen in % (TE_ECK, TE_LINSE, TE_BIRNE in index.html)
nice -n 15 node run.js atelier.js hi/ bilder-tag-2.2   # Ausschnitt mit den Bilderrahmen fürs Vergrößern (atelier-nah-…)
nice -n 15 node run.js atelier.js hi/ hocker-tag-2   # Hocker als eigenes Bild, wackelt in der App
nice -n 15 node run.js atelier.js hi/ atelier-tag-1.4   # Atelier ohne Hocker (nur sein Schatten); mit -pos die Lage der Bilderrahmen in % (AT_R in index.html)
nice -n 15 node run.js raum.js hi/ mate           # vier Mateflaschen für den Tisch
nice -n 15 node run.js raum.js hi/ matez-nacht-2  # Kasten und leere Flasche im Zimmer (auch tag, abend, morgen)
nice -n 15 node run.js raum.js hi/ buch-tag-2    # Mathebuch auf den Dielen (auch abend, morgen, nacht)
nice -n 15 node run.js raum.js hi/ radio-tag-3    # Radio auf der Fensterbank (auch abend, morgen, nacht)
nice -n 15 node run.js raum.js hi/ sachen         # die 24 Spielsachen auf einem Blatt
nice -n 15 node run.js raum.js hi/ liege         # Sofa-Hai zu den vier Tageszeiten (danach webp.py)
nice -n 15 node run.js hai2.js hi/ ansichten      # Sofa-Hai von allen Seiten (Maße: hai-masse.json)
```
- `teile-…` schreibt am Ende eine Zeile `VERGLEICH`: zusammengesetzt gegen am Stück berechnet. Stand 12/2026: im Mittel 0,03 von 255, größte Abweichung 2, zu jeder Tageszeit.
- Teile: leer, teppich, regal, pult, pflanze, sofa, hai, tisch, tv, kiste, kissen, lampe, licht.

## Ein neues Möbel einbauen
1. In `raum.js` als neue Fassung bauen (`stil`, Vorbild `tv: "gross"`) und bei `tausch-…` eintragen.
2. Ausschnitt in `FEST` festlegen, dieselben Zahlen in `index.html` unter `RM_LAGE`. Meldet der Lauf „Ausschnitt zu klein“, ragt etwas über den Rand.
3. Alle vier Tageszeiten berechnen, immer nur einen Lauf gleichzeitig. `… tausch-tag-1-pos` gibt die Eckpunkte in Prozent aus, etwa für die Bildfläche.
4. `webp.py`, dann in der App bei Tag, Nacht mit Lampen und im Urwald ansehen.

Verdeckt ein Möbel ein anderes, braucht es je Hintergrund ein eigenes Bild (`tv-gross-` vor dem Schrank, `tv-wand-` vor dem Wandregal).

## Reihenfolge in `sachen.webp` (6 × 4)
Zufall, Film-Duell, Filmabend, Glücksrad, Kompass, Kennst du das?, Merkliste, Gesehen, Trends, Kino, Kalender, Abo-Check, Statistik, Sammelkarten, Waage, Handschrift, Farbsuche, Nebelkarte, Zeitstrahl, Szenen-Strom, Alchemie, Stöbern, Filmfäden, Schritte. In `index.html`: `RM_SACHE`.
