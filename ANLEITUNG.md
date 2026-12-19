# Anleitung – Flexibler Streamingfilter

Der Flexible Streamingfilter zeigt dir, **was auf deinen Streamingdiensten läuft**, ohne dass du dich durch fünf Apps klicken musst.
Er ist eine einzige HTML-Datei: herunterladen, im Browser öffnen, fertig. Merkliste, Gesehen, Bewertungen und Schlüssel bleiben **nur in deinem Browser**.

---

## 1. Einrichten (ca. 5 Minuten)

1. **App öffnen:** [graeywolf.github.io/flexibler-streamingfilter](https://graeywolf.github.io/flexibler-streamingfilter/)
   - **Android (Chrome):** Menü ⋮ → „App installieren“ / „Zum Startbildschirm hinzufügen“
   - **iPhone/iPad (Safari):** Teilen-Symbol □↑ → „Zum Home-Bildschirm“
   - **PC (Chrome/Edge):** Installieren-Symbol in der Adressleiste
   - Alternativ: `index.html` herunterladen und lokal im Browser öffnen.
2. **TMDB-Schlüssel holen** (kostenlos):
   - Konto auf [themoviedb.org](https://www.themoviedb.org/signup) anlegen und die E-Mail bestätigen.
   - Einstellungen → [API](https://www.themoviedb.org/settings/api) → Schlüssel beantragen und „persönlich“ wählen.
   - Den „API-Schlüssel“ kopieren und in der App unter ⚙ → „1. TMDB-Schlüssel“ einfügen → **Speichern**.
3. **Deine Dienste anhaken** (⚙ → „3. Meine Dienste“) → **Speichern**.
4. Optional: einen **OMDb-Schlüssel** für IMDb, Rotten Tomatoes und Auszeichnungen ([omdbapi.com](https://www.omdbapi.com/apikey.aspx), „FREE“).

> Prime-Abo = „Amazon Prime Video“. „Amazon Video“ ist nur der Leih- und Kauf-Shop.

---

## 2. Die Reiter

| Reiter | Wofür |
|---|---|
| **Entdecken** | Titel auf deinen Diensten filtern, sortieren und suchen |
| **🔥 Trends** | Nochmal antippen schaltet zu **🎬 Kino** und **🏢 Studios & Sender** weiter |
| **👤** | Personen suchen (Schauspiel, Regie, Sprecher) und ihnen folgen |
| **Merkliste** | Gemerkte Titel und Serien, die du gerade schaust („▶ weiter mit S2E5“) |
| **Gesehen** | Alles Geschaute mit deinen Sternen |
| **Abo-Check** | Lohnt sich ein Monat bei einem Dienst, den du nicht hast? |
| **Statistik** | Geschaute Zeit, Lieblingsgenres, Bewertungen |

---

## 3. Symbole

| Symbol | Bedeutung |
|---|---|
| 🔍 | Titel oder Person suchen (zeigt alle Anbieter) |
| Dienst-Logo ✓ / ⊘ | 1× nur dieser Dienst · 2× diesen ausblenden · 3× normal |
| Kategorie grün / rot | 1× nur das · 2× ohne das · 3× aus (aktive stehen vorne) |
| 👁 aus / mit / nur | Gesehene ausblenden · mit anzeigen · nur gesehene |
| 📅 / ★ | Zeitraum (Erscheinungsdatum) und Mindestbewertung |
| ☰ / ▦ | Liste oder Kacheln |
| ★ ✓ ▶ auf dem Poster | gemerkt · gesehen · am Schauen |
| 🔔 | Neuigkeiten |
| 🎲 | 3 Vorschläge passend zu deiner freien Zeit |
| ⓘ | Hilfe in der App |
| ⚙ | Schlüssel, Dienste, Kategorien, Benachrichtigungen, Sichern |

**Abgedunkelt** heißt: Der Titel läuft nicht auf deinen Diensten.
**Lange drücken** auf einen Knopf zeigt eine Erklärung.

---

## 4. Beispiele

- **Anime-Abend:** Kategorie „Anime“ grün, Sortierung „★ ↓“.
- **Was ist neu?** 📅 „≤ 30 T.“ und „Neu ↓“.
- **Ohne Horror:** „Horror“ zweimal antippen (rot).
- **Eigene Kategorie:** „+ Kategorie“ → Stichwort suchen (z. B. „isekai“, „time travel“) → antippen → speichern.
  Ähnlich geschriebene Stichwörter kommen automatisch mit, „+ alle … zusammenfassen“ nimmt verwandte dazu.
- **Serie weiterschauen:** Serie öffnen → „📺 Fortschritt“ → Folgen antippen. Langes Drücken hakt alles bis dorthin ab.
- **Lieblingsschauspieler:** 👤 → Person suchen → **☆ Folgen**. Neue Titel auf deinen Diensten erscheinen unter 🔔.
- **Lohnt sich WOW?** Abo-Check → „wow“ suchen → ★ 7+. „Neu bei WOW ↗“ zeigt bei JustWatch, was wirklich neu dazugekommen ist.
- **Keine Idee?** 🎲 → „~45 Min.“ → 3 Vorschläge.

---

## 5. Einstellungen (⚙)

1. **TMDB-Schlüssel:** Pflicht.
2. **OMDb-Schlüssel:** Optional, für IMDb, Rotten Tomatoes und Auszeichnungen.
3. **Meine Dienste:** Varianten „mit Werbung“ sind zusammengefasst.
4. **Kategorien:** Ausblenden, sortieren, Emoji-Ansicht. „Standard wiederherstellen“ holt nur ausgeblendete Standard-Kategorien zurück, eigene bleiben.
5. **Benachrichtigungen:** Was unter 🔔 gemeldet wird. Geprüft wird beim Öffnen der App, höchstens alle 6 Stunden.
6. **Sichern & Laden:** Sicherung als Datei oder Text, CSV-Export.

---

## 6. Updates & Umzug

- **Web-App (empfohlen):** Updates kommen automatisch. Liegt eine neue Version bereit, erscheint oben „🆕 Neue Version da – antippen zum Neuladen“. Danach zeigt die App einmal **„Neu in Version …“**.
- **Von der HTML-Datei zur Web-App:** Beide haben getrennte Speicher. In der Datei ⚙ → „Sicherung herunterladen“ wählen, in der Web-App ⚙ → „Sicherung laden“.
- **HTML-Datei:** Die neue Datei unter dem gleichen Namen und am gleichen Ort speichern, sonst über Sichern & Laden umziehen.
- **iPhone:** Safari löscht Daten von Websites, die 7 Tage nicht geöffnet wurden. Als App auf dem Home-Bildschirm passiert das nicht.

---

## 7. Grenzen (ehrlich gesagt)

- **Wann ein Titel zu einem Dienst dazukam**, weiß TMDB nicht. Zeiträume beziehen sich deshalb aufs Erscheinungsdatum.
- **Ablaufdaten** („nur noch bis …“) gibt es in den Daten nicht.
- **Verfügbarkeit gibt es nur pro Staffel.** Einzelne Folgen kennt keine Quelle. Die Staffel-Einteilung von TMDB weicht bei Anime manchmal ab.
- **Echte Handy-Benachrichtigungen** bei geschlossener App bräuchten einen eigenen Server. 🔔 sammelt alles beim nächsten Öffnen.
- **Daten liegen im Browser (localStorage).** Website-Daten löschen heißt Daten weg, deshalb ab und zu ⚙ → Sichern.
- **Direktlinks** zum Titel beim Anbieter gibt es nur, wenn Wikidata sie kennt. Sonst führt der Link zur Suche des Anbieters.
