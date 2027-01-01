#!/usr/bin/env python3
"""Baut daten/drehorte.json: wo Filme und Serien gedreht wurden (Wikidata P915, CC0).
Aufruf: tools/drehorte.py ORDNER [--holen]   (--holen lädt film.json, tv.json, ort.json, land.json von query.wikidata.org, dauert etwa zwei Minuten)
        Die Karte daten/welt.json stammt aus Natural Earth (gemeinfrei), Paket world-atlas 2, Datei countries-50m.json bzw. countries-110m.json: tools/drehorte.py ORDNER --welt PAKETORDNER
Format: {"l":[[Land, ISO-Nummer],…], "o":[[Name, Breite, Länge, Index in l oder -1, Art 0=genauer Ort 1=Gegend 2=ganzes Land],…], "t":[[0=Film 1=Serie, TMDB-Nummer, Titel, Bekanntheit, [Index in o,…]],…]}"""
import collections, concurrent.futures as F, json, os, pathlib, re, subprocess, sys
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
    os_ = sorted({Q(b, 'o') for b in film + tv if Q(b, 'o') and Q(b, 'o')[0] == 'Q'})
    def teil(i): return frag('SELECT ?o ?oLabel ?c ?k ?l WHERE { VALUES ?o { %s } ?o wdt:P625 ?c . OPTIONAL { ?o wdt:P17 ?l } OPTIONAL { ?o wdt:P31 ?k } %s }' % (' '.join('wd:' + x for x in os_[i:i + 350]), NAME))
    with F.ThreadPoolExecutor(3) as p: speich('ort', sum(p.map(teil, range(0, len(os_), 350)), []))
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
T = {}
for a, n in enumerate(('film', 'tv')):
    for b in lies(n):
        i, t = b['id']['value'], b['fLabel']['value']; q = Q(b, 'o')
        if not i.isdigit() or q not in oi or re.fullmatch(r'Q\d+', t) or TABU and TABU.search(t): continue
        x = T.setdefault((a, int(i)), [a, int(i), t, int(b['sl']['value']), []]); x[3] = max(x[3], int(b['sl']['value'])); oi[q] in x[4] or x[4].append(oi[q])
t = sorted(T.values(), key=lambda x: -x[3]); nutzt = collections.Counter(o for x in t for o in x[4]); neu = {}; O2 = []
for i, o in enumerate(O):
    if nutzt[i]: neu[i] = len(O2); O2.append(o)
for x in t: x[4] = [neu[o] for o in x[4]]
pathlib.Path('daten/drehorte.json').write_text(json.dumps({'q': 'Wikidata (CC0)', 'l': L, 'o': O2, 't': t}, ensure_ascii=False, separators=(',', ':')))
print(len(t), 'Titel', len(O2), 'Orte', collections.Counter(o[4] for o in O2), len(L), 'Länder'); print('Gegenden:', [o[0] for o in O2 if o[4] == 1][:60])
