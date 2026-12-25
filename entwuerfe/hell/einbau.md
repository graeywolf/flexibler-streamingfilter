# Helles Design einbauen (Stand 4.62)
**Umfang:** `hell.css` (etwa 10 KB) ans Ende von `<style>`. Dunkel ändert sich nicht, alles hängt an `:root[data-thema="hell"]`.

## Pflicht in index.html
1. **Akzent (Zeile 17559, `applyAccent`)**: zusätzlich `--akz` mit derselben Farbe setzen. Ohne das ist der Akzent im Hellen immer blau.
2. **Thema setzen, bevor etwas gezeichnet wird**: im Startskript im `<head>` (Zeile 4–14) die Option aus `su_opts` lesen und `document.documentElement.dataset.thema = "hell"` setzen. Sonst blitzt die App beim Start dunkel auf. In der Beta gilt `sb_`. Schlüsselnamen dort prüfen.
3. **theme-color (Zeile 19)**: beim Wechsel `content` auf `#f3eee4` (hell) oder `#121419` (dunkel) setzen, sonst bleibt die Statusleiste dunkel.
4. **Schalter** in ⚙ → 🎨 Aussehen → Farbe, unter `#accentPick` (Zeile 1970): „Dunkel (Standard) / Hell“. `state.opts.thema`, `saveOpts()`, dann `applyThema()` und die Ansicht neu zeichnen, weil Canvas-Bilder die alten Farben behalten. `renderLook`, ↩, ↺ und die Einstellungs-Suche mitnehmen. „Wie das Handy“ (`prefers-color-scheme`) ginge später dazu.
5. **ⓘ „Alles auf einen Blick“**, `WHATSNEW`, Anleitung.

## Was CSS allein nicht löst
- **Füllstand im Abo-Optimierer (Zeile 9468, Canvas)**: „74%“ steht dunkel auf dunklem Akzent. Dort `--akz` statt `--accent` lesen.
- **Folgen-Kurve (Zeile 9370)**: Der Text sagt „weißer Rand = gesehen“, im Hellen ist der Rand dunkel. Besser „Rand = gesehen“. In der Heatmap (9394) bleibt er weiß.
- **Uhr im Zufall (Zeile 15457)**: über die festen Farbwerte im SVG umgefärbt. Ändert jemand diese Werte, greift es nicht mehr. Sauberer: Klassen.
- **Startsymbol**: Der Startbildschirm der installierten App kommt aus dem Manifest und bleibt dunkel.

## Bestand
- Rund 830 `var(--…)`, 991 feste Farben im CSS, rund 1660 in HTML und JS (davon etwa 490 Canvas, 190 SVG; Muster-Suche, also ungefähr).
- 344 Regeln mit dunkler Fläche oder heller Schrift. Die meisten gehören zu bewusst dunklen Bereichen.
- `--accent` war Fläche und Schrift zugleich. Im Hellen getrennt: `--akz` für Flächen mit dunkler Schrift, `--accent` abgedunkelt für Schrift und Linien.

## Bleibt dunkel („Inseln“, Abschnitt 2 in hell.css)
Universum, Galaxie, Sonnensystem, Pfad, Serien-Netz, Szenen-Strom, Zeitstrahl, Startbild, Packung, Story, Abspann, Galerie, große Sammelkarte, Raum-Bild, Kompass, Nebelkarte, Studio-Kacheln (weiße Logos), 🎲-Knöpfe. Neue dunkle Fenster müssen in diese Liste.

## Risiken
- **Neue feste Farben**: Jede neue Funktion mit `#…` statt Variable kann im Hellen unlesbar sein. Schutz: `arbeit/lauf.js` + `lesbar.js` als Test übernehmen (Laufzeit etwa 5–7 Minuten, also nur vor Releases).
- `oklch(from …)` braucht einen neueren Browser. Ältere bekommen die einfache Mischung mit `color-mix`, die ich nur in Runde 1 mit Blau gesehen habe.
- **Nicht geprüft**: Kindermodus, breite Ansicht am PC, Saison-Schmuck außer Advent, Genre-Animationen, laufende Spiele (Duell, Rad-Ergebnis, „Kennst du das?“-Karten), Entwicklerfenster, echtes Handy.
