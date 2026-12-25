#!/usr/bin/env python3
"""Baut daten/zeitstrahl.json: wann Filme und Serien spielen (Wikidata P2408, CC0).
Aufruf: tools/zeitstrahl.py ORDNER   (darin film.json, tv.json, per.json aus den Abfragen unten; mit --holen werden sie geladen)
Format: {"p":[[von,bis,Name],…], "t":[[Art 0=Film 1=Serie, TMDB-Nummer, Index in p, Titel, Bekanntheit],…]}"""
import json, os, re, subprocess, sys, pathlib
T = 'SELECT ?f ?fLabel ?id ?p ?sl WHERE { ?f wdt:%s ?id ; wdt:P2408 ?p ; wikibase:sitelinks ?sl . SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". } }'
Q = {'film': T % 'P4947', 'tv': T % 'P4983', 'per': 'SELECT ?p ?pLabel ?a ?b ?c WHERE { { SELECT DISTINCT ?p WHERE { { ?f wdt:P4947 [] } UNION { ?f wdt:P4983 [] } ?f wdt:P2408 ?p } } OPTIONAL { ?p wdt:P580 ?a } OPTIONAL { ?p wdt:P582 ?b } OPTIONAL { ?p wdt:P585 ?c } SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". } }'}
TABU = re.compile(os.environ['PRIVATE_TERMS'], re.I) if os.environ.get('PRIVATE_TERMS') else None   # Zufallstreffer der privaten Wortliste weglassen
W = pathlib.Path(sys.argv[1])
if '--holen' in sys.argv:
    for n, q in Q.items():
        subprocess.run(['curl', '-sf', '--max-time', '100', '-A', 'streamingfilter-tool/1.0', '-H', 'Accept: application/sparql-results+json', '-G', 'https://query.wikidata.org/sparql', '--data-urlencode', 'query=' + q, '-o', str(W / (n + '.json'))], check=True)
rows = lambda n: json.load(open(W / (n + '.json')))['results']['bindings']
val = lambda x, k: x.get(k, {}).get('value', '')
def jahr(s):
    m = re.match(r'(-?\d+)-', s); return int(m[1]) if m else None
DE = {'Hyborian Age': None, 'Thurian Age': None, '40th millennium BC': None, 'Franco-Diktatur': (1939, 1975), 'Julimonarchie': (1830, 1848), 'Volksrepublik Ungarn': (1949, 1989), 'NS-Staat': (1933, 1945), 'Urgeschichte': (-10000, -3000), 'Sowjetunion': (1922, 1991)}
P = {}
for x in rows('per'):
    q, n = val(x, 'p').split('/')[-1], val(x, 'pLabel').strip()
    a, b, c = jahr(val(x, 'a')), jahr(val(x, 'b')), jahr(val(x, 'c'))
    if not n or n.startswith('http') or re.fullmatch(r'Q\d+', n): continue
    if n in DE:
        if not DE[n]: continue
        a, b = DE[n]
    if (m := re.fullmatch(r'(\d{3,4})(er|s)?', n)): a = int(m[1]); b = a + (99 if m[2] and a % 100 == 0 and m[2] == 's' else 9 if m[2] else 0); n = f'{a}er' if m[2] else n
    elif (m := re.fullmatch(r'(\d+)\. Jahrhundert( v\. Chr\.)?', n)): k = int(m[1]); a, b = (-k * 100 + 1, -k * 100 + 100) if m[2] else (k * 100 - 99, k * 100)
    elif (m := re.fullmatch(r'(\d+)\. Jahrtausend v\. Chr\.', n)): k = int(m[1]); a, b = -k * 1000 + 1, -k * 1000 + 1000
    elif a is not None and b is None and c is not None: b = c
    elif a is None and c is not None: a = b = c
    if a is None or b is None or b < a: continue
    alt = P.get(q); P[q] = (a, b, n) if not alt else (min(a, alt[0]), max(b, alt[1]), n)
grob = lambda a, b: b - a > (60 if a >= 1850 else 130 if a >= 1000 else 1100)
out, pi, pl = {}, {}, []
for art, n in ((0, 'film'), (1, 'tv')):
    for x in rows(n):
        p = P.get(val(x, 'p').split('/')[-1]); t, i = val(x, 'fLabel').strip(), val(x, 'id')
        if not p or TABU and TABU.search(p[2]) or grob(p[0], p[1]) or not i.isdigit() or not t or re.fullmatch(r'Q\d+', t): continue
        out.setdefault((art, int(i)), [t, 0, set()]); e = out[art, int(i)]; e[1] = max(e[1], int(val(x, 'sl'))); e[2].add(p)
liste = []
for (art, i), (t, sl, ps) in out.items():
    if sl < 2 or TABU and TABU.search(t): continue
    # Enthält ein Zeitraum einen genaueren (1940er und 1944), zählt nur der genauere; höchstens drei Zeiten je Titel
    fein = [p for p in ps if not any(q != p and q[0] >= p[0] and q[1] <= p[1] and (q[1] - q[0]) < (p[1] - p[0]) for q in ps)]
    for p in sorted(fein, key=lambda p: p[1] - p[0])[:3]:
        if p not in pi: pi[p] = len(pl); pl.append(list(p))
        liste.append([art, i, pi[p], t, sl])
liste.sort(key=lambda r: (sum(pl[r[2]][:2]) / 2, -r[4]))
z = pathlib.Path(__file__).resolve().parent.parent / 'daten'; z.mkdir(exist_ok=True)
(z / 'zeitstrahl.json').write_text(json.dumps({'q': 'Wikidata (CC0)', 'p': pl, 't': liste}, ensure_ascii=False, separators=(',', ':')))
print(len(liste), 'Einträge,', len({(r[0], r[1]) for r in liste}), 'Titel,', len(pl), 'Zeiträume')
