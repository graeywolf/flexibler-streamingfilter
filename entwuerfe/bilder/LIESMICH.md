# Bildvorlagen (Entwürfe, nicht Teil der App)
Zeichnet die Musterblätter für „Personen ohne Foto“ (16 Genres, 11 Stile) und die Begleiter (6 Wesen, 7 Macharten).
- `npm i three@0.170 esbuild` in einem Ordner außerhalb des Projekts, diese Dateien dazulegen
- `node run.js sheet.js a- 1,2` (Stil-Nummern, `alle` = Vergleich) · `node run.js pets.js pet- ABCDEFG`
- `data.js` Genres und Figuren, `st2.js` gezeichnete Stile, `g3.js` 3D-Stile, `pets.js` Begleiter
- `data2.js` zweite Runde: neue Figuren (Zombie, Werwolf, Geist, Kürbismann, zwei Dramas, zwei Mysterys), Requisiten und Kulissen
- `lade-muster.js` vier Lade-Animationen für Poster als Video (braucht vier Poster als `<TMDB-Nummer>.jpg` daneben, nicht im Projekt)
- Stil 2 (Klötzchen) ist verworfen, der Code bleibt nur als Ablage

`raum.js` zeichnet Raum, Fundstücke, Umbau-Schild und die Begleiter ohne Hintergrund: `node run.js raum.js <ausgabe>- [morgen|tag|abend|nacht|raum|dinge|schild|begleiter]`. Es gibt auch die Plätze im Bild in Prozent aus (`POS`). Danach als webp nach `bilder/raum/`. Die vier Tageszeiten sind derselbe Raum mit anderem Himmel und Licht. Fernseher und Bildschirm bleiben schwarz, ihren Inhalt zeichnet die App (`TV`, `PC`, Ecken in `SCR_ECK`).

**Seit 4.43 besteht der Raum aus Schichten** (`node run.js raum.js <ausgabe>- [morgen|tag|abend|nacht|pflanze|liege|licht|kopf]`): `zimmer-<zeit>` ohne Pflanze, Hai und Lampenlicht, `pflanze-<zeit>` mit sechs Wuchsstufen nebeneinander, `liege-<zeit>` der Hai, `licht-steh` und `licht-gelenk` als reines Zusatzlicht (hell minus dunkel, 9 × 4 Stellungen mit Schatten), `kopf` Lampenkopf aus/an, `fern` Fernbedienung (Ausgabe `fb`). Maße der Gelenklampe stehen hier (`LA`, `LX`, `LY`) und in der App (`LAMPE`) und müssen zusammenpassen.
