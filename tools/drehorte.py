#!/usr/bin/env python3
"""Baut daten/drehorte.json und daten/orte.json: wo Filme und Serien gedreht wurden (Wikidata P915), wo sie spielen (P840), Genres (P136) und je Ort Foto, Kurztext, Wikipedia. Wikidata ist CC0.
Aufruf: tools/drehorte.py ORDNER [--holen]   (--holen lädt alles von query.wikidata.org, dauert etwa drei Minuten)
        Die Karte daten/welt.json stammt aus Natural Earth (gemeinfrei), Paket world-atlas 2, Datei countries-50m.json bzw. countries-110m.json: tools/drehorte.py ORDNER --welt PAKETORDNER
Format: {"l":[[Land, ISO-Nummer],…], "o":[[Name, Breite, Länge, Index in l oder -1, Art 0=genauer Ort 1=Gegend 2=ganzes Land 3=erfunden oder ohne Lage],…], "t":[[0=Film 1=Serie, TMDB-Nummer, Titel, Bekanntheit, [Drehorte: Index in o,…], [TMDB-Genres, das eigenste zuerst], [Schauplätze: Index in o,…]],…]}
        orte.json: [[Bilddatei bei Wikimedia Commons, Kurztext, Wikipedia-Artikel "de:…" oder "en:…"],…], gleiche Reihenfolge wie "o", leer = unbekannt"""
import hashlib, collections, concurrent.futures as F, json, os, pathlib, re, subprocess, sys, urllib.parse
W = pathlib.Path(sys.argv[1]); TABU = re.compile(os.environ['PRIVATE_TERMS'], re.I) if os.environ.get('PRIVATE_TERMS') else None
NAME = 'SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". }'
def frag(q):
    for _ in range(4):
        r = subprocess.run(['curl', '-sf', '--compressed', '--max-time', '110', '-A', 'streamingfilter-tool/1.0', '-H', 'Accept: application/sparql-results+json', 'https://query.wikidata.org/sparql', '--data-urlencode', 'query=' + q], capture_output=True)
        if r.returncode == 0: return json.loads(r.stdout)['results']['bindings']
    sys.exit('Abfrage gescheitert: ' + q[:80])
Q = lambda b, k: b[k]['value'].rsplit('/', 1)[1] if k in b else None
if '--welt' in sys.argv:   # nur Umrisse und ISO-Nummern behalten
    P = pathlib.Path(sys.argv[sys.argv.index('--welt') + 1]); aus = {}
    for n in ('110m', '50m'):
        d = json.loads((P / f'countries-{n}.json').read_text()); g = []
        for x in d['objects']['countries']['geometries']: g.append([int(x.get('id') or -1), [x['arcs']] if x['type'] == 'Polygon' else x['arcs'] if x['type'] == 'MultiPolygon' else []])
        aus[n] = {'s': d['transform']['scale'], 'v': d['transform']['translate'], 'a': d['arcs'], 'g': g}
    for n, z in (('110m', 'welt'), ('50m', 'weltfein')): pathlib.Path(f'daten/{z}.json').write_text(json.dumps(aus[n], separators=(',', ':')))
    sys.exit()
if '--holen' in sys.argv:
    def speich(n, l): (W / (n + '.json')).write_text(json.dumps(l))
    T = 'SELECT ?id ?fLabel ?o ?sl WHERE { ?f wdt:P915 ?o; wdt:%s ?id; wikibase:sitelinks ?sl. FILTER(?sl>%d) ' + NAME + ' }'
    film, tv = frag(T % ('P4947', 5)), frag(T % ('P4983', 3)); speich('film', film); speich('tv', tv)
    T2, T3 = T.replace('P915', 'P840').replace('?fLabel ?o', '?fLabel ?o ?oLabel'), 'SELECT ?id ?o WHERE { ?f wdt:P136 ?o; wdt:%s ?id; wikibase:sitelinks ?sl. FILTER(?sl>%d) }'
    sfilm, stv, gfilm, gtv = [frag(x % y) for x in (T2, T3) for y in (('P4947', 5), ('P4983', 3))]
    for n, l in zip(('sfilm', 'stv', 'gfilm', 'gtv'), (sfilm, stv, gfilm, gtv)): speich(n, l)
    gs = [q for q, n in collections.Counter(Q(b, 'o') for b in gfilm + gtv).most_common() if n > 2 and q[0] == 'Q']
    with F.ThreadPoolExecutor(3) as p: speich('genre', sum(p.map(lambda i: frag('SELECT ?o ?oLabel WHERE { VALUES ?o { %s } %s }' % (' '.join('wd:' + x for x in gs[i:i + 400]), NAME)), range(0, len(gs), 400)), []))
    os_ = sorted({Q(b, 'o') for b in film + tv + sfilm + stv if Q(b, 'o') and Q(b, 'o')[0] == 'Q'})
    def teil(i): return frag('SELECT ?o ?oLabel ?c ?k ?l WHERE { VALUES ?o { %s } ?o wdt:P625 ?c . OPTIONAL { ?o wdt:P17 ?l } OPTIONAL { ?o wdt:P31 ?k } %s }' % (' '.join('wd:' + x for x in os_[i:i + 350]), NAME))
    with F.ThreadPoolExecutor(3) as p: speich('ort', sum(p.map(teil, range(0, len(os_), 350)), []))
    def mehr(i): return frag('SELECT ?o (SAMPLE(?b) AS ?bild) (SAMPLE(?d) AS ?text) (SAMPLE(?de) AS ?wd) (SAMPLE(?en) AS ?we) WHERE { VALUES ?o { %s } OPTIONAL { ?o wdt:P18 ?b } OPTIONAL { ?o schema:description ?d FILTER(LANG(?d) = "de") } OPTIONAL { ?de schema:about ?o; schema:isPartOf <https://de.wikipedia.org/> } OPTIONAL { ?en schema:about ?o; schema:isPartOf <https://en.wikipedia.org/> } } GROUP BY ?o' % ' '.join('wd:' + x for x in os_[i:i + 300]))
    with F.ThreadPoolExecutor(3) as p: speich('mehr', sum(p.map(mehr, range(0, len(os_), 300)), []))
    speich('land', frag('SELECT ?l ?lLabel ?iso WHERE { ?l wdt:P299 ?iso . FILTER NOT EXISTS { ?l wdt:P576 ?x } ' + NAME + ' }'))
lies = lambda n: json.loads((W / (n + '.json')).read_text())
land = {Q(b, 'l'): [b['lLabel']['value'], int(b['iso']['value'])] for b in lies('land')}
GEGEND = set('Q35657 Q11828004 Q9357527 Q10742 Q1221156 Q36784 Q3336843 Q5852411 Q34876 Q13220204 Q47168 Q1352230 Q10864048  Q6465 Q5398059 Q46831 Q8502 Q1901835 Q15089 Q162620 Q107390 Q5283531 Q171809'.split())
WEG = {'Q5107', 'Q9430'}
STADT = set('Q515 Q3957 Q1549591 Q200250 Q1093829 Q532 Q5119 Q174844'.split())   # Kontinente und Ozeane sagen nichts
NUR = {'Erde', 'Mond', 'Europa', 'Afrika', 'Asien', 'Nordamerika', 'Südamerika', 'Ozeanien', 'Mittelmeer', 'Karibik', 'Skandinavien', 'Pazifischer Ozean', 'Atlantischer Ozean'}
ort = {}
for b in lies('ort'):
    x = ort.setdefault(Q(b, 'o'), {'n': b['oLabel']['value'], 'c': b['c']['value'], 'l': set(), 'k': set()}); x['l'].add(Q(b, 'l')); x['k'].add(Q(b, 'k'))
KURZ = {'Vereinigte Staaten': 'USA', 'Vereinigtes Königreich': 'Großbritannien', 'Vereinigte Arabische Emirate': 'V. A. Emirate', 'Volksrepublik China': 'China', 'Dominikanische Republik': 'Dominikan. Rep.', 'Bosnien und Herzegowina': 'Bosnien-Herzeg.', 'Demokratische Republik Kongo': 'DR Kongo'}
L, li, O, oi = [], {}, [], {}
def landnr(q):
    if q not in li: li[q] = len(L); L.append([KURZ.get(land[q][0], land[q][0]), land[q][1]])
    return li[q]
for q, x in sorted(ort.items()):
    m = re.match(r'Point\((-?[\d.E-]+) (-?[\d.E-]+)\)', x['c'])
    if not m or re.fullmatch(r'Q\d+', x['n']) or x['k'] & WEG or x['n'] in NUR or TABU and TABU.search(x['n']): continue
    lk = [l for l in x['l'] if l in land]; lk = q if q in land else sorted(lk)[0] if lk else None; n = x['n'][0].upper() + x['n'][1:]
    oi[q] = len(O); O.append([n, round(float(m[2]), 3), round(float(m[1]), 3), landnr(lk) if lk else -1, 2 if q in land and land[q][1] not in (344, 446, 702, 492, 336) else 1 if x['k'] & GEGEND and not x['k'] & STADT else 0])   # Stadtstaaten sind Orte
# Genre-Namen aus Wikidata auf die Genres von TMDB abbilden. Reihenfolge = das eigenste zuerst, Drama und Komödie zuletzt
GENRE = [(99, r'dokumentar|doku\b|fernsehdoku|naturfilm'), (27, r'horror|slasher|zombie|vampir|werwolf|geisterfilm|splatter|satanist|dämon'), (878, r'science|sciencefiction|dystop|endzeit|cyberpunk|mecha|zeitreise|apocalyptic|steampunk|kaij|superheld'), (14, r'fantasy|märchen|magical|übernatürlich|sword and'), (37, r'western'), (10752, r'krieg|war film|military'), (10402, r'musik|musical|konzert'), (36, r'histor|biograf|kostüm|monumental|sandalen|mittelalter'), (16, r'animation|anim(e|iert)|zeichentrick|cartoon|manga'), (80, r'krimi|gangster|detektiv|detective|mafia|heist|polizei|police|noir|gefängnis|crime'), (53, r'thriller|agentenfilm|spannend|verschwör'), (9648, r'mystery'), (12, r'abenteuer|piraten|schatz|mantel|survival|roadmovie|dschungel|adventure'), (28, r'action|martial|kung|ninja|katastrophen|monsterfilm|boxer|samurai'), (10749, r'liebes|romant|romance|romanze|melodram'), (10751, r'familien|kinder|jugendfilm|weihnacht|tierfilm|children'), (35, r'komö|comedy|komödi|parodie|satire|slapstick|sitcom|humor|dramedy|mockumentary'), (18, r'drama|telenovela|seifenoper|coming-of-age|dramaserie')]
gn = {Q(b, 'o'): [g for g, m in GENRE if re.search(m, b['oLabel']['value'], re.I)] for b in lies('genre')}; rang = {g: i for i, (g, _) in enumerate(GENRE)}
schau = collections.defaultdict(list); genre = collections.defaultdict(set); frei = {}
for a, n in enumerate(('film', 'tv')):
    for b in lies('g' + n): genre[a, b['id']['value']].update(gn.get(Q(b, 'o'), []))
T = {}
for feld, vor in ((4, ''), (6, 's')):
    for a, n in enumerate(('film', 'tv')):
        for b in lies(vor + n):
            i, t, sl = b['id']['value'], b['fLabel']['value'], int(b['sl']['value']); q = Q(b, 'o')
            if not i.isdigit() or re.fullmatch(r'Q\d+', t) or TABU and TABU.search(t) or not q or q[0] != 'Q': continue
            if q not in oi:   # Schauplätze ohne Lage: Mittelerde, Gotham City
                on = b['oLabel']['value'] if feld == 6 else ''
                if not on or q in ort or re.fullmatch(r'Q\d+', on) or on in NUR or on.isdigit() or on[0].islower() or len(on) > 40 or TABU and TABU.search(on): continue
                oi[q] = len(O); O.append([on, 0, 0, -1, 3])
            if feld == 6 and (a, int(i)) not in T and sl < (20 if a == 0 else 12): continue   # nur Schauplatz bekannt: nur die bekannteren Titel
            x = T.setdefault((a, int(i)), [a, int(i), t, sl, [], sorted(genre[a, i], key=rang.get)[:3], []]); x[3] = max(x[3], sl); oi[q] in x[feld] or x[feld].append(oi[q])
t = sorted((x for x in T.values() if x[4] or any(O[o][4] != 3 for o in x[6])), key=lambda x: -x[3]); nutzt = collections.Counter(o for x in t for o in x[4] + x[6]); neu = {}; O2 = []; qs = {i: q for q, i in oi.items()}; Q2 = []
for i, o in enumerate(O):
    if nutzt[i]: neu[i] = len(O2); O2.append(o); Q2.append(qs[i])
for x in t: x[4] = [neu[o] for o in x[4]]; x[6] = [neu[o] for o in x[6]]
mehr = {Q(b, 'o'): b for b in lies('mehr')}; M = []
for q, o in zip(Q2, O2):
    b = mehr.get(q, {}); v = lambda k: urllib.parse.unquote(b[k]['value']) if k in b else ''; wiki = lambda k, l: l + ':' + v(k).split('/wiki/', 1)[1].replace('_', ' ') if k in b else ''
    bild = v('bild').split('FilePath/', 1)[-1]; text = b.get('text', {}).get('value', ''); text = '' if len(text) > 110 or TABU and TABU.search(text) else text
    M.append([bild if re.search(r'\.(jpe?g|png|webp)$', bild, re.I) and not (TABU and TABU.search(bild)) else '', text, wiki('wd', 'de') or wiki('we', 'en')])
v = hashlib.sha1(json.dumps(O2).encode()).hexdigest()[:10]   # gleiche Kennung in beiden Dateien, sie hängen über die Reihenfolge zusammen
pathlib.Path('daten/drehorte.json').write_text(json.dumps({'q': 'Wikidata (CC0)', 'id': v, 'l': L, 'o': O2, 't': t}, ensure_ascii=False, separators=(',', ':')))
pathlib.Path('daten/orte.json').write_text(json.dumps({'id': v, 'm': M}, ensure_ascii=False, separators=(',', ':')))
print(len(t), 'Titel', sum(1 for x in t if x[4]), 'mit Drehort', sum(1 for x in t if x[6]), 'mit Schauplatz', sum(1 for x in t if x[4] and x[6]), 'beides', sum(1 for x in t if x[5]), 'mit Genre;', len(O2), 'Orte', collections.Counter(o[4] for o in O2), len(L), 'Länder'); print('je Ort', [sum(1 for m in M if m[i]) for i in range(3)], 'Genres', collections.Counter(x[5][0] for x in t if x[5]).most_common()); print('Erfunden:', [O2[i][0] for i, _ in collections.Counter({neu[o]: n for o, n in nutzt.items() if O[o][4] == 3}).most_common(60)])
