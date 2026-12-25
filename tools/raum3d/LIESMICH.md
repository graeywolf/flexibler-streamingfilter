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
