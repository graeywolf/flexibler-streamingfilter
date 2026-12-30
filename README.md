<img src="icons/icon-192.png" width="72" alt="App-Symbol">

# Flexibler Streamingfilter

**Zeigt dir, welche Filme und Serien auf deinen Streamingdiensten in Deutschland laufen.**
Du filterst, merkst dir Titel und hakst Folgen ab. Kostenlos, ohne Anmeldung bei der App, fürs Handy gemacht.

### [▶ App öffnen](https://graeywolf.github.io/flexibler-streamingfilter/) · [👀 Erst mal umschauen](https://graeywolf.github.io/flexibler-streamingfilter/?demo=1) · [✨ Alle Funktionen ansehen](https://graeywolf.github.io/flexibler-streamingfilter/funktionen.html)

„Umschauen“ geht sofort und ohne Schlüssel, mit einer kleinen erfundenen Beispiel-Welt.

<p>
  <img src="bilder/readme/filtern.webp" width="300" alt="Ablauf: erst einen Dienst antippen, dann eine Kategorie, dann einen Titel öffnen">
  <img src="bilder/readme/folgen.webp" width="300" alt="Ablauf: Serie öffnen, mit dem Stern merken, drei Folgen abhaken, in der Merkliste steht die nächste Folge">
</p>

*Alle Titel und Personen in den Bildern sind erfunden.*

## Was die App kann

- **Filtern:** nach deinen Diensten, Kategorie, Zeitraum, Bewertung und Altersfreigabe
- **Merken und abhaken:** Merkliste, eigene Listen, Sterne, und bei Serien die nächste Folge
- **Entscheiden:** Vorschläge passend zu deiner Zeit, Film-Duell, Filmabend für mehrere Leute
- **Entdecken:** Trends, Kino, Studios und Personen, denen du folgen kannst
- **Abo-Check:** was ein Dienst hätte, den du nicht hast
- **Sammeln und auswerten:** Sammelkarten aus gesehenen Titeln, Statistik, Zeitstrahl
- **Mitnehmen:** Import aus Letterboxd, IMDb, Trakt und Netflix, Sicherung als Datei

<p>
  <img src="bilder/readme/was-schauen.webp" width="31%" alt="Drei Vorschläge für höchstens 90 Minuten">
  <img src="bilder/readme/sammelkarten.webp" width="31%" alt="Sammelkarten mit goldenem und schillerndem Rand">
  <img src="bilder/readme/statistik.webp" width="31%" alt="Eigene Statistik: Titel, Stunden, Sterne und die letzten 30 Tage">
</p>

## So fängst du an

**1. [App öffnen](https://graeywolf.github.io/flexibler-streamingfilter/)** und „Erst mal umschauen“ antippen. Gefällt sie dir, geht es oben mit „Selbst einrichten“ weiter.

<p><img src="bilder/readme/start.webp" width="300" alt="Die beiden Knöpfe beim ersten Start: „Erst mal umschauen“ und „Los geht’s“"></p>

**2. Kostenlosen Schlüssel holen** (einmalig, etwa 5 Minuten). Alle Filmdaten kommen von der Film-Datenbank TMDB. Dafür braucht jeder einen eigenen Schlüssel, eine Art Bibliotheksausweis ([mehr dazu](ANLEITUNG.md#wozu-brauche-ich-einen-schlüssel)):

   1. [Konto bei TMDB anlegen](https://www.themoviedb.org/signup) und die E-Mail bestätigen.
   2. [Schlüssel beantragen](https://www.themoviedb.org/settings/api), Zweck „persönlich“. Klemmt die Seite am Handy: im Browser-Menü „Desktopwebsite“ einschalten.
   3. Schlüssel kopieren, in der App unter ⚙ → 🔑 einfügen, „Prüfen & übernehmen“.

**3. Deine Dienste anhaken** (⚙ → 📺 Meine Dienste). Fertig.

**4. Auf den Startbildschirm legen:**

   - **Android (Chrome):** Menü ⋮ → „App installieren“ oder „Zum Startbildschirm hinzufügen“
   - **iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“
   - **Computer (Chrome, Edge):** Installieren-Symbol in der Adressleiste

Mehr dazu in der **[Anleitung](ANLEITUNG.md)**. In der App erklärt ⓘ die Symbole und Funktionen. Langes Drücken auf einen Knopf zeigt, was er tut.

## Feedback geben

Was gefällt dir, was nervt, was fehlt? In der App **ganz unten auf Feedback** tippen, oder oben auf ⓘ und dort ans Ende. Es öffnet sich ein kurzes Formular, ohne Konto. Name und Bild sind freiwillig.

<p><img src="bilder/readme/feedback.webp" width="600" alt="Zwei Bilder aus der App: Der Knopf „Feedback“ ist gelb umrahmt, einmal ganz unten auf der Seite und einmal im Fenster hinter ⓘ. Ein Pfeil zeigt darauf."></p>

## Deine Daten

Merkliste, Sterne, Einstellungen und Schlüssel liegen **nur in deinem Browser auf deinem Gerät**. Die App hat keinen eigenen Server. Titel und Bilder holt sie direkt bei den [Quellen unten](#quellen).

- Wer die Browser-Daten löscht, löscht auch die Listen. Deshalb ab und zu sichern: ⚙ → Sichern & Laden.
- Auf dem iPhone am besten installieren: Safari löscht Daten von Seiten, die 7 Tage nicht geöffnet wurden.
- Nur wenn du es einschaltest, gleicht die App Merkliste und Sterne mit deinem TMDB-Konto ab.

## Gut zu wissen

- TMDB weiß nicht, **seit wann** ein Titel bei einem Dienst läuft. „Neu“ meint das Erscheinungsdatum.
- Angaben zur Verfügbarkeit können fehlen oder veraltet sein.

## Technik

Die App steckt in einer Datei, [`index.html`](index.html): reines JavaScript, kein Build-Schritt. Bilder und Beispieldaten liegen in `bilder/` und `daten/`.

```bash
python3 -m http.server 8000
tools/check.sh
tests/run.sh
```

Die erste Zeile startet die App unter `http://localhost:8000`, die zweite prüft den Code, die dritte testet im Browser. Die Tests brauchen Playwright und Zugang zu TMDB.

Zum Ausprobieren neuer Funktionen gibt es eine [Beta](https://graeywolf.github.io/flexibler-streamingfilter/beta/) mit eigenem Speicher. Was sich geändert hat, steht im [Changelog](CHANGELOG.md), Ideen in [TODO.md](TODO.md). Rückmeldungen gehen über 💬 ganz unten in der App.

Entstanden zusammen mit Claude, Version für Version. Ältere Fassungen liegen in [`archiv/`](archiv).

## Quellen

- Titel, Bilder, Bewertungen: [TMDB](https://www.themoviedb.org)
- Streaming-Verfügbarkeit: [JustWatch](https://www.justwatch.com/de) (über TMDB)
- Direktlinks, Handlungszeit, Karten-Infos: [Wikidata](https://www.wikidata.org)
- Serienfiguren und Uhrzeiten: [TVmaze](https://www.tvmaze.com) (CC BY-SA)
- Hörproben: iTunes · Buchcover: [Open Library](https://openlibrary.org) · Manga: [AniList](https://anilist.co)
- Optional, mit eigenem Schlüssel: [OMDb](https://www.omdbapi.com) (IMDb, Rotten Tomatoes, Metacritic) und [Streaming Availability API by Movie of the Night](https://www.movieofthenight.com/about/api) (Ablaufdaten)

> This product uses the TMDB API but is not endorsed or certified by TMDB.
>
> Dieses Produkt nutzt die TMDB-API, wird aber nicht von TMDB unterstützt oder zertifiziert.
