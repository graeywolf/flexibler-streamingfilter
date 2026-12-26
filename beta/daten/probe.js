// 👀 Umschauen ohne Schlüssel: eine kleine erfundene Welt statt TMDB. Wird nur im Demo-Modus ohne Schlüssel geladen (index.html, ganz oben).
// Alle Titel, Personen und Verfügbarkeiten sind ausgedacht. Bilder: daten/probe.svg, erzeugt mit tools/probe.js
(() => {
  // [Titel, Emoji, Farbe 1, Farbe 2, Jahr, Genres, Minuten, FSK, Note, Dienste, Beschreibung, Merkmale]
  const F = [
    ["Der letzte Leuchtturm", "🗼", "#0b3b5a", "#f2a65a", 2024, [18, 9648], 112, 12, 8.1, [8], "Eine Wärterin empfängt Lichtzeichen von einem Turm, der seit hundert Jahren nicht mehr steht.", ["lighthouse", "island"]],
    ["Pinguin im Pyjama", "🐧", "#7cc8f0", "#3b5fc0", 2023, [16, 10751, 35], 84, 0, 7.6, [337, 9], "Ein kleiner Pinguin kann nicht schlafen und sucht am Südpol die beste Decke der Welt.", ["penguin", "friendship"]],
    ["Nachtzug nach Nirgendwo", "🚂", "#1a1a3c", "#a03c5a", 2022, [53, 9648], 98, 16, 7.4, [8, 30], "Im Schlafwagen fehlt am Morgen ein Abteil. Und niemand erinnert sich an die Leute darin.", ["train", "murder"]],
    ["Omas geheimes Labor", "🧪", "#5a2d82", "#5ad28c", 2025, [35, 10751, 878], 91, 6, 7.2, [337], "Zwei Geschwister finden im Keller ihrer Großmutter eine Maschine, die Gemüse sprechen lässt.", ["grandmother", "scientist"]],
    ["Die Sternenbäckerin", "🥐", "#f0b35a", "#c8506e", 2021, [14, 10751], 95, 6, 7.9, [337, 350], "In ihrer Backstube gehen Wünsche auf, wenn man sie lange genug ruhen lässt.", ["bakery", "magic"]],
    ["Kaffee um Mitternacht", "☕", "#3c2415", "#d28c46", 2023, [10749, 35], 103, 6, 7.0, [9, 8], "Er arbeitet nachts, sie frühmorgens. Sie teilen sich eine Tasse und schreiben sich Zettel.", ["cafe", "letter"]],
    ["Protokoll Null", "🛰️", "#04101c", "#28b4c8", 2025, [878, 28, 53], 128, 12, 7.8, [350, 9], "Ein Satellit sendet Befehle, die erst in zehn Jahren geschrieben werden.", ["space", "artificial intelligence"]],
    ["Der Garten der Uhren", "🕰️", "#1e4632", "#dcbe64", 2019, [14, 12], 117, 12, 8.3, [8], "Hinter dem Tor wachsen Uhren an Bäumen. Wer eine pflückt, gewinnt einen Tag und verliert einen anderen.", ["time travel", "garden"]],
    ["Räuber mit Höhenangst", "🎈", "#e65a46", "#fac85a", 2020, [35, 80], 89, 6, 6.9, [9], "Der perfekte Coup hat nur einen Haken: Der Tresor steht im 40. Stock.", ["heist"]],
    ["Stille Wasser", "🌊", "#0a2832", "#3c9696", 2018, [27, 9648], 101, 16, 7.1, [8, 30], "Der See gibt jeden Sommer etwas zurück. In diesem Jahr ist es eine Tür.", ["lake", "ghost"]],
    ["Drei Schritte bis zum Mond", "🌙", "#14143c", "#b4b4e6", 2017, [18, 36], 124, 6, 8.0, [350], "Die Geschichte einer Näherin, die 1967 einen Raumanzug rettet und dafür nie einen Dank bekam.", ["moon", "sewing"]],
    ["Wolfsbrüder", "🐺", "#28323c", "#8cb4c8", 2022, [12, 18], 109, 12, 7.7, [9, 337], "Zwei Jungen folgen im Winter einem Rudel über die Berge, um ihren Vater zu finden.", ["wolf", "winter"]],
    ["Der Klang von Rost", "🎸", "#50281e", "#dc6432", 2016, [10402, 18], 106, 12, 7.5, [30], "Eine Band aus der Autowerkstatt baut ihre Instrumente aus Schrott und spielt sich ins Freie.", ["band", "music"]],
    ["Mission Marmelade", "🍓", "#c82d46", "#ffb4a0", 2024, [16, 35, 10751], 79, 0, 7.3, [337, 8], "Drei Ameisen, ein Frühstückstisch und ein Glas, das jemand offen gelassen hat.", ["ant", "food"]],
    ["Kodewort Kolibri", "🐦", "#0f3c32", "#3cdc8c", 2021, [28, 53], 119, 16, 7.0, [9], "Eine Vogelkundlerin wird mit einer Agentin verwechselt. Dummerweise ist sie die bessere von beiden.", ["spy", "bird"]],
    ["Papierflieger", "🛩️", "#64a0dc", "#f0f0dc", 2015, [18, 10751], 97, 0, 7.8, [9, 350], "Ein Junge schickt Briefe aus dem Fenster. Eines Tages kommt einer zurück.", ["friendship", "letter"]],
    ["Das Hotel am Ende der Karte", "🏨", "#5a1e3c", "#e6a050", 2020, [35, 9648], 100, 6, 7.6, [8], "Jeder Gast reist einen Tag früher ab, als er gekommen ist.", ["hotel"]],
    ["Neon über Nippon", "🏮", "#28053c", "#ff468c", 2023, [28, 80], 113, 16, 7.2, [283], "Ein Nudelkoch, ein gestohlenes Motorrad und eine Nacht, die nicht enden will.", ["tokyo", "motorcycle"]],
    ["Die Schildkröte und der Blitz", "🐢", "#2d6e3c", "#fae15a", 2018, [16, 12, 10751], 88, 0, 7.5, [337], "Die langsamste Schildkröte der Insel wird vom Blitz getroffen und kann nicht mehr bremsen.", ["turtle", "race"]],
    ["Staub und Sterne", "🤠", "#78461e", "#f0c878", 2014, [37, 18], 121, 12, 7.4, [30, 9], "Eine Kartenzeichnerin zieht durch die Wüste und findet eine Stadt, die auf keiner Karte steht.", ["desert"]],
    ["Winterfest für Anfänger", "🎄", "#0f4632", "#dc3c3c", 2022, [35, 10749, 10751], 93, 0, 6.8, [8, 9], "Zwei Fremde müssen gemeinsam ein Dorffest retten. Leider hat keiner von beiden je eines erlebt.", ["christmas", "village"]],
    ["Unter dem Eis", "🧊", "#0a3250", "#c8f0ff", 2021, [99], 82, 0, 8.2, [337, 350], "Kameras begleiten ein Jahr lang das Leben unter einer zugefrorenen Bucht.", ["nature", "ice"]]
  ];
  // Serien: statt Minuten stehen hier die Folgen je Staffel, dazu Tage bis zur nächsten Folge (0 = beendet)
  const S = [
    ["Morgen in Marisol", "🏝️", "#0f6e82", "#ffc878", 2021, [18, 9648], [8, 8, 6], 12, 8.4, [8], "Auf der Insel Marisol wissen alle schon heute, was morgen geschieht. Bis jemand Neues ankommt.", ["island", "time loop"], 3],
    ["Die Wetterwarte", "⛈️", "#1e2d46", "#82a0c8", 2022, [35, 18], [10, 10], 6, 8.0, [9], "Drei Meteorologen, ein Berg und kein Handyempfang.", ["mountain"], 0],
    ["Kommissarin Krähe", "🐦‍⬛", "#191923", "#c8a03c", 2019, [80, 9648], [6, 6, 6, 6], 12, 7.9, [30, 9], "Sie löst Fälle mit Hilfe einer Krähe. Ihr Kollege glaubt ihr kein Wort.", ["detective", "murder"], 10],
    ["Station Aurora", "🚀", "#0a0a28", "#64dcb4", 2023, [10765, 18], [9, 9], 12, 8.6, [350], "Die Raumstation hat sechs Besatzungsmitglieder und sieben Betten, die jeden Morgen warm sind.", ["space station"], 17],
    ["Pfotenpost", "🐾", "#e68c32", "#ffe6aa", 2020, [16, 10762, 10751], [20, 20], 0, 7.4, [337], "Hund, Katze und Hamster tragen die Post aus. Meistens kommt sie sogar an.", ["dog", "cat"], 0],
    ["Das kleine Orchester", "🎻", "#6e1e2d", "#dca05a", 2018, [18], [8], 6, 8.1, [8, 350], "Ein Dorf ohne Musiklehrer bekommt sechzehn Instrumente geschenkt.", ["orchestra", "village"], 0],
    ["Klinge und Kirschblüte", "🌸", "#3c0f28", "#ffa0be", 2022, [16, 10759, 10765], [12, 12], 12, 8.5, [283], "Eine Schwertschmiedin sucht die acht Klingen ihres Meisters.", ["samurai", "sword"], 5],
    ["Wildnis vor der Tür", "🦊", "#325a28", "#e67832", 2021, [99], [6], 0, 8.0, [337, 9], "Füchse, Falken und Dachse: das geheime Leben mitten in der Stadt.", ["nature", "fox"], 0],
    ["Schichtwechsel", "🏥", "#1e5a5a", "#b4e6dc", 2017, [18, 35], [12, 12, 10], 12, 7.3, [9, 304], "Nachtschicht in der kleinsten Notaufnahme des Landes.", ["hospital"], 0],
    ["Das Erbe der Uhrmacher", "⏳", "#462814", "#f0be50", 2024, [10765, 9648], [7], 12, 8.2, [531], "Vier Geschwister erben je einen Zeiger derselben Uhr.", ["inheritance", "time travel"], 24]
  ];
  const TAG = 864e5, iso = t => new Date(t).toISOString().slice(0, 10), jetzt = Date.now(), datum = (y, i) => `${y}-${String(i % 12 + 1).padStart(2, "0")}-${String(i * 7 % 27 + 1).padStart(2, "0")}`;
  const FID = i => 9000001 + i, SID = i => 9100001 + i, KW = {}, kw = n => ({ id: KW[n] ||= 9500001 + Object.keys(KW).length, name: n });
  const LEUTE = ["Mira Sandvoss", "Jonte Albers", "Fenna Kirchhof", "Tilo Marquand", "Ylva Bruhn", "Caspar Lindqvist", "Nuri Demirbas", "Hedda Falkenau", "Oskar Tamm", "Selma Achterberg", "Bela Winterfeld", "Runa Holt"], ROLLEN = ["die Fremde", "der Nachbar", "die Chefin", "der Kapitän", "die Schwester"], PID = i => 9200001 + i;
  const DIENST = [[8, "Netflix"], [9, "Amazon Prime Video"], [350, "Apple TV"], [337, "Disney Plus"], [283, "Crunchyroll"], [531, "Paramount Plus"], [30, "WOW"], [304, "Joyn"]].map(([id, n], i) => ({ provider_id: id, provider_name: n, logo_path: "/l" + id, display_priority: i, display_priorities: { DE: i } }));
  const T = [...F.map((x, i) => [x, i, "movie", FID(i), "f" + i]), ...S.map((x, i) => [x, i, "tv", SID(i), "s" + i])].map(([x, i, type, id, b]) => ({ x, i, type, id, date: datum(x[4], i), kws: x[11].map(kw),
    r: { id, media_type: type, [type === "movie" ? "title" : "name"]: x[0], [type === "movie" ? "original_title" : "original_name"]: x[0], [type === "movie" ? "release_date" : "first_air_date"]: datum(x[4], i), poster_path: "/p" + b, backdrop_path: "/b" + b, genre_ids: x[5], vote_average: x[8], vote_count: 900 + i * 137, popularity: 200 - i * 6 - (type === "tv" ? 3 : 0), original_language: x[5].includes(16) && x[9].includes(283) ? "ja" : "de", overview: x[10], adult: false, origin_country: ["DE"] } }));
  const GEN = { movie: { 28: "Action", 12: "Abenteuer", 16: "Animation", 35: "Komödie", 80: "Krimi", 99: "Dokumentarfilm", 18: "Drama", 10751: "Familie", 14: "Fantasy", 36: "Historie", 27: "Horror", 10402: "Musik", 9648: "Mystery", 10749: "Liebesfilm", 878: "Science Fiction", 53: "Thriller", 10752: "Kriegsfilm", 37: "Western" }, tv: { 10759: "Action & Adventure", 16: "Animation", 35: "Komödie", 80: "Krimi", 99: "Dokumentarfilm", 18: "Drama", 10751: "Familie", 10762: "Kids", 9648: "Mystery", 10765: "Sci-Fi & Fantasy", 37: "Western" } };
  const seite = (l, n = 1) => ({ page: +n || 1, results: l.slice((n - 1) * 20, n * 20), total_pages: Math.max(1, Math.ceil(l.length / 20)), total_results: l.length });
  const besetzung = t => [0, 1, 2, 3, 4].map(j => ({ id: PID((t.i * 5 + j * 3 + (t.type === "tv" ? 4 : 0)) % 12), name: LEUTE[(t.i * 5 + j * 3 + (t.type === "tv" ? 4 : 0)) % 12], character: ROLLEN[j], order: j, profile_path: "/m" + (t.i * 5 + j * 3 + (t.type === "tv" ? 4 : 0)) % 12, known_for_department: "Acting", popularity: 5 - j }));
  const anbieter = t => ({ results: { DE: { link: "", flatrate: DIENST.filter(d => t.x[9].includes(d.provider_id)) } } });
  function staffeln(t) { let n = 0; return t.x[6].map((c, s) => ({ id: t.id * 10 + s, season_number: s + 1, episode_count: c, name: `Staffel ${s + 1}`, air_date: `${t.x[4] + s}-0${s % 8 + 1}-12`, poster_path: t.r.poster_path, overview: "", vote_average: t.x[8], _ab: (n += c) - c })); }
  const STUD = ["Mondlaterne Film", "Papierboot Studio", "Nordstern Bild", "Kesselhaus Serien"], CID = i => 9400001 + i, stud = i => ({ id: CID(i), name: STUD[i], logo_path: null, origin_country: "DE" }), wessen = t => (t.i + (t.type === "tv" ? 2 : 0)) % STUD.length;
  function voll(t) {
    const g = t.x[5].map(id => ({ id, name: GEN[t.type][id] || GEN.movie[id] || "" })), fsk = String(t.x[7]), o = { ...t.r, genres: g, tagline: "", status: "Released", homepage: "", spoken_languages: [], production_companies: [stud(wessen(t))], production_countries: [{ iso_3166_1: "DE", name: "Germany" }], external_ids: {}, videos: { results: [] }, "watch/providers": anbieter(t) }; delete o.genre_ids; delete o.media_type;
    if (t.type === "movie") return { ...o, runtime: t.x[6], budget: 0, revenue: 0, belongs_to_collection: null, imdb_id: null, keywords: { keywords: t.kws }, release_dates: { results: [{ iso_3166_1: "DE", release_dates: [{ certification: fsk, type: 3, release_date: t.date + "T00:00:00.000Z" }] }] } };
    const se = staffeln(t), l = se[se.length - 1], w = t.x[12], ep = (s, e, d) => ({ id: t.id * 1000 + s * 50 + e, season_number: s, episode_number: e, name: `Folge ${e}`, air_date: d, overview: "", vote_average: t.x[8], vote_count: 40, runtime: 45, still_path: t.r.backdrop_path });
    if (w) l.air_date = iso(jetzt - 14 * TAG);
    return { ...o, episode_run_time: [45], in_production: !!w, type: "Scripted", status: w ? "Returning Series" : "Ended", number_of_seasons: se.length, number_of_episodes: se.reduce((a, s) => a + s.episode_count, 0), seasons: se, networks: [], created_by: [], episode_groups: { results: [] }, keywords: { results: t.kws }, content_ratings: { results: [{ iso_3166_1: "DE", rating: fsk }] },
      last_air_date: w ? iso(jetzt - 4 * TAG) : l.air_date, last_episode_to_air: w ? ep(l.season_number, Math.min(3, l.episode_count - 1), iso(jetzt - 4 * TAG)) : ep(l.season_number, l.episode_count, l.air_date), next_episode_to_air: w ? ep(l.season_number, Math.min(4, l.episode_count), iso(jetzt + w * TAG)) : null };
  }
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ß]+/g, " ").trim(), ids = v => v.split(/[|,]/).map(Number);
  function finde(type, q) {
    const g = k => q.get(k); let l = T.filter(t => t.type === type); const D = type === "movie" ? ["primary_release_date", "release_date"] : ["first_air_date", "air_date"], alle = (v, f) => v.includes("|") ? ids(v).some(f) : ids(v).every(f);
    if (g("with_companies")) l = l.filter(t => ids(g("with_companies")).includes(CID(wessen(t))));
    if (["with_networks", "with_people", "with_cast", "with_crew"].some(g)) return [];
    if (g("with_genres")) l = l.filter(t => alle(g("with_genres"), x => t.x[5].includes(x))); if (g("without_genres")) l = l.filter(t => !ids(g("without_genres")).some(x => t.x[5].includes(x)));
    if (g("with_keywords")) l = l.filter(t => ids(g("with_keywords")).some(x => t.kws.some(k => k.id === x))); if (g("with_watch_providers")) l = l.filter(t => ids(g("with_watch_providers")).some(x => t.x[9].includes(x))); if (g("without_watch_providers")) l = l.filter(t => !ids(g("without_watch_providers")).some(x => t.x[9].includes(x)));
    if (g("with_original_language")) l = l.filter(t => g("with_original_language").split("|").includes(t.r.original_language));
    for (const d of D) { if (g(d + ".gte")) l = l.filter(t => t.date >= g(d + ".gte")); if (g(d + ".lte")) l = l.filter(t => t.date <= g(d + ".lte")); }
    if (g("certification")) l = l.filter(t => t.x[7] === +g("certification")); if (g("certification.lte")) l = l.filter(t => t.x[7] <= +g("certification.lte")); if (g("certification.gte")) l = l.filter(t => t.x[7] >= +g("certification.gte"));
    const min = t => type === "tv" ? 45 : t.x[6]; if (+g("with_runtime.lte")) l = l.filter(t => min(t) <= +g("with_runtime.lte")); if (+g("with_runtime.gte")) l = l.filter(t => min(t) >= +g("with_runtime.gte")); if (+g("vote_average.gte")) l = l.filter(t => t.x[8] >= +g("vote_average.gte")); if (+g("vote_average.lte")) l = l.filter(t => t.x[8] <= +g("vote_average.lte"));
    const [w, r] = (g("sort_by") || "popularity.desc").split("."), k = t => /date/.test(w) ? t.date : /vote_average/.test(w) ? t.x[8] : /title|name/.test(w) ? norm(t.x[0]) : t.r.popularity; return l.sort((a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0) * (r === "asc" ? 1 : -1)).map(t => t.r);
  }
  const mensch = i => ({ id: PID(i), name: LEUTE[i], known_for_department: "Acting", profile_path: "/m" + i, popularity: 12 - i, gender: 0, known_for: T.filter(t => besetzung(t).some(p => p.id === PID(i))).slice(0, 3).map(t => t.r) });
  function antwort(p, q) {   // p = Pfad ohne /3
    let m; const S1 = +q.get("page") || 1;
    if ((m = p.match(/^\/genre\/(movie|tv)\/list$/))) return { genres: Object.entries(GEN[m[1]]).map(([id, name]) => ({ id: +id, name })) };
    if (p === "/watch/providers/regions") return { results: [{ iso_3166_1: "DE", english_name: "Germany", native_name: "Deutschland" }] }; if (/^\/watch\/providers\//.test(p)) return { results: DIENST };
    if ((m = p.match(/^\/discover\/(movie|tv)$/))) return seite(finde(m[1], q), S1);
    if ((m = p.match(/^\/company\/(\d+)$/))) return STUD[m[1] - CID(0)] ? stud(m[1] - CID(0)) : null; if (p === "/search/company") return seite(STUD.map((_, i) => stud(i)).filter(x => norm(x.name).includes(norm(q.get("query") || "~"))));
    if (/^\/trending\/person/.test(p) || p === "/person/popular") return seite(LEUTE.map((_, i) => mensch(i)), S1);
    if ((m = p.match(/^\/trending\/(all|movie|tv)/))) return seite(T.filter(t => m[1] === "all" || t.type === m[1]).sort((a, b) => (a.i * 7 % 10) - (b.i * 7 % 10)).map(t => t.r), S1);
    if ((m = p.match(/^\/search\/(multi|movie|tv)$/))) { const s = norm(q.get("query") || ""), y = q.get("year") || q.get("primary_release_year") || q.get("first_air_date_year"); return seite(T.filter(t => (m[1] === "multi" || t.type === m[1]) && norm(t.x[0]).includes(s) && (!y || +y === t.x[4])).map(t => t.r), S1); }
    if (p === "/search/person") return seite(LEUTE.map((_, i) => mensch(i)).filter(x => norm(x.name).includes(norm(q.get("query") || "")))); if (p === "/search/keyword") return seite(Object.keys(KW).filter(k => k.includes(norm(q.get("query") || "~"))).map(kw));
    if ((m = p.match(/^\/person\/(\d+)(?:\/(\w+))?$/))) { const i = m[1] - PID(0); if (!LEUTE[i]) return null; const cast = T.filter(t => besetzung(t).some(x => x.id === +m[1])).map(t => ({ ...t.r, character: besetzung(t).find(x => x.id === +m[1]).character, episode_count: t.type === "tv" ? 8 : undefined, credit_id: "x" + t.id })); if (m[2]) return m[2] === "combined_credits" ? { cast, crew: [] } : { profiles: [{ file_path: "/m" + i, width: 200, height: 300, vote_average: 5 }] }; return { ...mensch(i), biography: "Erfundene Person für die Beispieldaten.", birthday: `19${70 + i * 2}-0${i % 9 + 1}-14`, place_of_birth: "Beispielstadt", external_ids: {}, combined_credits: { cast, crew: [] } }; }
    if ((m = p.match(/^\/(movie|tv)\/(\d+)(\/.*)?$/))) {
      const t = T.find(t => t.type === m[1] && t.id === +m[2]), r = m[3] || ""; if (!t) return null; if (!r) { const d = voll(t); if (/credits/.test(q.get("append_to_response") || "")) d.credits = d.aggregate_credits = { cast: besetzung(t), crew: [] }; return d; }
      if (r === "/watch/providers" || /^\/season\/\d+\/watch\/providers$/.test(r)) return anbieter(t); if (r === "/credits") return { cast: besetzung(t), crew: [] }; if (r === "/aggregate_credits") return { cast: besetzung(t).map(x => ({ ...x, roles: [{ character: x.character, episode_count: 8 }], total_episode_count: 8 })), crew: [] };
      if (r === "/images") return { backdrops: [{ file_path: t.r.backdrop_path, width: 1280, height: 720, iso_639_1: null, vote_average: 5, aspect_ratio: 1.778 }], posters: [{ file_path: t.r.poster_path, width: 500, height: 750, iso_639_1: "de", vote_average: 5, aspect_ratio: .667 }], logos: [] }; if (r === "/keywords") return { keywords: t.kws, results: t.kws };
      if (/similar|recommendations/.test(r)) return seite(T.filter(u => u !== t && u.type === t.type && u.x[5].some(g => t.x[5].includes(g))).map(u => u.r)); if ((m = r.match(/^\/season\/(\d+)$/))) { const s = staffeln(t)[m[1] - 1]; return s ? { ...s, episodes: Array.from({ length: s.episode_count }, (_, e) => ({ id: t.id * 1000 + s.season_number * 50 + e, season_number: s.season_number, episode_number: e + 1, name: `Folge ${e + 1}`, air_date: s.air_date, overview: "", vote_average: Math.round((t.x[8] + Math.sin(e * 2.1) * .7) * 10) / 10, vote_count: 40, runtime: 45, still_path: t.r.backdrop_path, crew: [], guest_stars: [] })) } : null; }
    }
    if (p === "/movie/now_playing" || p === "/movie/upcoming") return seite(T.filter(t => t.type === "movie" && t.x[4] > 2023).map(t => t.r)); if (p === "/configuration/languages") return []; return { page: 1, results: [], total_pages: 1, total_results: 0, keywords: [], backdrops: [], posters: [], logos: [] };
  }
  if (typeof window === "undefined") { globalThis.PROBE = { F, S, DIENST, LEUTE }; return; }
  window.PROBE_ST = STUD.map((_, i) => ({ kind: "company", id: CID(i), name: STUD[i], logo: null }));
  window.PROBE_IMG = document.currentScript.src.replace(/probe\.js.*$/, "probe.svg#"); window.PROBE_T = [["tv", SID(0), S[0][0], S[0][4]], ["tv", SID(3), S[3][0], S[3][4]], ["tv", SID(9), S[9][0], S[9][4]], ["movie", FID(0), F[0][0], F[0][4]], ["movie", FID(7), F[7][0], F[7][4]], ["movie", FID(15), F[15][0], F[15][4]]];
  // 🌱 Umschauen mit Leben: etwas Gesehenes, Gemerktes und zwei laufende Serien, damit Statistik, Universum, Duell und Rad gleich etwas zeigen.
  // Nur im eigenen Fenster: Die Übungen in anleitung.html (Rahmen) fangen weiter leer an. localStorage ist hier der Ersatz aus index.html, er vergisst alles beim Beenden
  if (window === window.top) {
    const t = (type, i) => T.find(x => x.type === type && x.i === i), k = x => x.type + ":" + x.id, rec = x => ({ type: x.type, id: x.id, title: x.x[0], year: String(x.x[4]), poster: x.r.poster_path }), S0 = {}, W0 = {}, P0 = {}, D0 = [], j = (n, v) => localStorage.setItem(n, JSON.stringify(v));
    [["movie", 7, 5, 3], ["movie", 2, 4, 9], ["tv", 5, 4.5, 16], ["movie", 15, 4, 24], ["movie", 6, 3.5, 33], ["movie", 10, 4.5, 47], ["tv", 7, 4, 60], ["movie", 16, 3, 82], ["movie", 21, 5, 118], ["movie", 4, 4, 160]].forEach(([y, i, rating, vor]) => { const x = t(y, i), at = jetzt - vor * TAG; S0[k(x)] = { ...rec(x), seenAt: at, rating }; D0.push({ t: at, k: k(x) }); });
    [["movie", 0, 2], ["tv", 0, 5], ["movie", 5, 8], ["tv", 3, 12], ["movie", 11, 19], ["movie", 18, 26]].forEach(([y, i, vor]) => { const x = t(y, i); W0[k(x)] = { ...rec(x), added: jetzt - vor * TAG, lastMine: x.x[9].filter(d => [8, 9, 337, 350].includes(d)) }; });
    const folgen = n => Array.from({ length: n }, (_, e) => e + 1), lauf = (i, eps, start) => { const x = t("tv", i), l = voll(x).last_episode_to_air; P0[k(x)] = { ...rec(x), eps, started: jetzt - start * TAG, knownLast: l.season_number + ":" + l.episode_number }; };
    lauf(0, { 1: folgen(8), 2: folgen(5) }, 70); lauf(3, { 1: folgen(4) }, 20); lauf(5, { 1: folgen(8) }, 30); lauf(7, { 1: folgen(6) }, 75);
    [[0, 2, 3, 13], [0, 2, 4, 6], [0, 2, 5, 1], [3, 1, 3, 11], [3, 1, 4, 4]].forEach(([i, s, e, vor]) => D0.push({ t: jetzt - vor * TAG, k: k(t("tv", i)), s, e }));
    j("su_seen", S0); j("su_watch", W0); j("su_progress", P0); j("su_diary", D0.sort((a, b) => a.t - b.t));
  }
  // Nichts verlässt das Gerät: TMDB beantwortet die Beispiel-Welt, alle anderen fremden Adressen bekommen eine leere Antwort
  const echt = window.fetch.bind(window), J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
  // 🕰️ Zeitstrahl der Beispiel-Welt: in welchem Jahr die erfundenen Titel spielen
  const ZEIT = [1924, 2023, 1934, 1986, 1890, 2008, 2140, 1780, 1975, 1954, 1967, 1912, 1978, 2024, 1962, 1949, 1926, 2090, 1860, 1871, 1994, 2021, 1931, 1998, 1888, 2210, 1983, 1957, 1650, 2019, 2017, 1903], Z10 = [...new Set(ZEIT.map(y => Math.floor(y / 10) * 10))];
  const zeit = () => ({ q: "erfunden", p: Z10.map(z => [z, z + 9, z + "er"]), t: T.map((t, i) => [t.type === "tv" ? 1 : 0, t.id, Z10.indexOf(Math.floor(ZEIT[i] / 10) * 10), t.x[0], 50 - i]) });
  window.fetch = async (u, o) => { const a = new URL(u?.url || u, location.href); if (a.origin === location.origin && a.pathname.endsWith("/daten/zeitstrahl.json")) return J(zeit()); if (a.origin === location.origin) return echt(u, o); if (a.hostname === "api.themoviedb.org") { const r = antwort(a.pathname.replace(/^\/3/, ""), a.searchParams); return r ? J(r) : J({ status_message: "Beispiel-Welt: unbekannt" }, 404); } return J({ results: a.hostname.includes("wikidata") ? { bindings: [] } : [], docs: [], data: null }); };
})();
