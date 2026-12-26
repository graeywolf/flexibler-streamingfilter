#!/usr/bin/env python3
"""Baut daten/zeitstrahl.json: wann Filme und Serien spielen (Wikidata P2408, CC0).
Aufruf: tools/zeitstrahl.py ORDNER   (darin film.json, tv.json, per.json aus den Abfragen unten; mit --holen werden sie geladen)
       tools/zeitstrahl.py ORDNER --reihen [--holen]   baut stattdessen daten/reihen.json (siehe unten)
       tools/zeitstrahl.py --hand                      wendet nur die Handliste daten/zeitstrahl_hand.json auf beide Dateien an
Format: {"p":[[von,bis,Name],…], "t":[[Art 0=Film 1=Serie, TMDB-Nummer, Index in p, Titel, Bekanntheit],…]}"""
import json, os, re, subprocess, sys, pathlib
T = 'SELECT ?f ?fLabel ?id ?p ?sl WHERE { ?f wdt:%s ?id ; wdt:P2408 ?p ; wikibase:sitelinks ?sl . SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". } }'
Q = {'film': T % 'P4947', 'tv': T % 'P4983', 'per': 'SELECT ?p ?pLabel ?a ?b ?c WHERE { { SELECT DISTINCT ?p WHERE { { ?f wdt:P4947 [] } UNION { ?f wdt:P4983 [] } ?f wdt:P2408 ?p } } OPTIONAL { ?p wdt:P580 ?a } OPTIONAL { ?p wdt:P582 ?b } OPTIONAL { ?p wdt:P585 ?c } SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". } }'}
TABU = re.compile(os.environ['PRIVATE_TERMS'], re.I) if os.environ.get('PRIVATE_TERMS') else None   # Zufallstreffer der privaten Wortliste weglassen
W = pathlib.Path(sys.argv[1])
def hol(n, q):
        subprocess.run(['curl', '-sf', '--max-time', '100', '-A', 'streamingfilter-tool/1.0', '-H', 'Accept: application/sparql-results+json', '-G', 'https://query.wikidata.org/sparql', '--data-urlencode', 'query=' + q, '-o', str(W / (n + '.json'))], check=True)
REIHEN = '--reihen' in sys.argv
if '--holen' in sys.argv and not REIHEN:
    for n, q in Q.items(): hol(n, q)
# ---------- Von Hand geprüfte Zeiten (daten/zeitstrahl_hand.json) gewinnen immer gegen Wikidata ----------
def hand_liste(pl, liste):
    H = json.loads((pathlib.Path('daten') / 'zeitstrahl_hand.json').read_text()); pi = {tuple(p): i for i, p in enumerate(pl)}
    for h in H['t']:
        da = [r for r in liste if r[:2] == [h['art'], h['id']]]; liste[:] = [r for r in liste if r[:2] != [h['art'], h['id']]]
        for p in map(tuple, h['neu']):
            if p not in pi: pi[p] = len(pl); pl.append(list(p))
            liste.append([h['art'], h['id'], pi[p], da[0][3] if da else h['titel'], da[0][4] if da else h['bekannt']])
    liste.sort(key=lambda r: (sum(pl[r[2]][:2]) / 2, -r[4]))
def hand_reihen(gruppen):
    H = json.loads((pathlib.Path('daten') / 'zeitstrahl_hand.json').read_text()); neu = {('tv:' if h['art'] else 'movie:') + str(h['id']): sorted([p[0], p[1]] for p in h['neu']) for h in H['t'] + H['r'] if h['neu']}; n = 0
    for g in gruppen:
        for x in g['w']:
            if x.get('k') in neu and x['z'] != neu[x['k']]: print('Reihe', g['n'], '|', x['n'], x['z'], '->', neu[x['k']]); x['z'] = neu[x['k']]; n += 1
        g['w'].sort(key=lambda x: (min(x['z']), x['n']))
    return n
if '--hand' in sys.argv:   # nur die Handliste auf die fertigen Dateien anwenden, ohne neu zu laden
    d = pathlib.Path('daten'); j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    Z = json.loads((d / 'zeitstrahl.json').read_text()); R = json.loads((d / 'reihen.json').read_text()); a = len(Z['t'])
    hand_liste(Z['p'], Z['t']); (d / 'zeitstrahl.json').write_text(j(Z)); print(a, '->', len(Z['t']), 'Einträge,', hand_reihen(R['g']), 'Zeilen in Reihen'); (d / 'reihen.json').write_text(j(R)); sys.exit()

rows = lambda n: json.load(open(W / (n + '.json')))['results']['bindings']
val = lambda x, k: x.get(k, {}).get('value', '')
def jahr(s):
    m = re.match(r'(-?\d+)-', s); return int(m[1]) if m else None
DE = {'Hyborian Age': None, 'Thurian Age': None, '40th millennium BC': None, 'Franco-Diktatur': (1939, 1975), 'Julimonarchie': (1830, 1848), 'Volksrepublik Ungarn': (1949, 1989), 'NS-Staat': (1933, 1945), 'Urgeschichte': (-10000, -3000), 'Sowjetunion': (1922, 1991)}
def zeiten(name):   # Zeiträume aus einer Abfrage: {Q-Nummer: (von, bis, Name)}. Ohne Jahreszahl („Zukunft“) fällt der Eintrag weg
    P = {}
    for x in rows(name):
        q, n = val(x, 'p').split('/')[-1], val(x, 'pLabel').strip()
        a, b, c = jahr(val(x, 'a')), jahr(val(x, 'b')), jahr(val(x, 'c'))
        if not n or n.startswith('http') or re.fullmatch(r'Q\d+', n): continue
        if n in DE:
            if not DE[n]: continue
            a, b = DE[n]
        if (m := re.fullmatch(r'(\d{3,4})(er|s)?( Jahre)?', n)): a = int(m[1]); b = a + (99 if m[2] and a % 100 == 0 and m[2] == 's' else 9 if m[2] else 0); n = f'{a}er' if m[2] else n
        elif (m := re.fullmatch(r'(\d+)(?:\. Jahrhundert|(?:st|nd|rd|th) century)( v\. Chr\.| BC)?', n)): k = int(m[1]); a, b = (-k * 100 + 1, -k * 100 + 100) if m[2] else (k * 100 - 99, k * 100)
        elif (m := re.fullmatch(r'(\d+)\. Jahrtausend v\. Chr\.', n)): k = int(m[1]); a, b = -k * 1000 + 1, -k * 1000 + 1000
        elif a is not None and b is None and c is not None: b = c
        elif a is None and c is not None: a = b = c
        if a is None or b is None or b < a: continue
        alt = P.get(q); P[q] = (a, b, n) if not alt else (min(a, alt[0]), max(b, alt[1]), n)
    return P
z = pathlib.Path(__file__).resolve().parent.parent / 'daten'; z.mkdir(exist_ok=True)

# ---------- Reihen, Universen, Buchreihen als Balken (daten/reihen.json) ----------
# Jede Zeit hat eine Quelle: Wikidata (P2408 an einem Werk der Reihe) oder ein wörtliches Zitat aus der TMDB-Beschreibung, das bei jedem Lauf nachgeprüft wird.
# Format: {"g":[{"n":Name,"q":Q-Nummer,"s":Bekanntheit,"w":[{"n","k":"movie:1","q","z":[[von,bis],…],"c":Anzahl,"b":Zitat,"r":1 = gerechnet}],"o":[[k,Name],…] ohne Jahreszahl}]}
BELEG = [   # Reihe, Art, TMDB-Nummer, von, bis, Sprache, Zitat, gerechnet?
    ('Dune', 'movie', 841, 10191, 10191, 'de-DE', 'Es ist das Jahr 10191', 0), ('Dune', 'tv', 19566, 10191, 10191, 'en-US', 'In the year 10,191', 0), ('Dune', 'tv', 90228, 191, 191, 'de-DE', '10.000 Jahre vor dem Aufstieg von Paul Atreides', 1),
    ('Star Trek', 'tv', 253, 2264, 2264, 'de-DE', 'Wir schreiben das Jahr 2264', 0), ('Star Trek', 'movie', 13475, 2201, 2300, 'de-DE', 'Wir schreiben das 23. Jahrhundert', 0), ('Star Trek', 'tv', 314, 2101, 2200, 'de-DE', 'im 22. Jahrhundert', 0),
    ('Avatar', 'movie', 19995, 2101, 2200, 'en-US', 'In the 22nd century', 0), ('Halo', 'tv', 52814, 2501, 2600, 'de-DE', 'Im 26. Jahrhundert', 0), ('Halo', 'tv', 56295, 2525, 2525, 'de-DE', 'Im Jahr 2525', 0),
    ('The Expanse', 'tv', 63639, 2201, 2300, 'de-DE', 'Im 23. Jahrhundert', 0), ('Firefly', 'tv', 1437, 2517, 2517, 'en-US', 'In the year 2517', 0), ('Cowboy Bebop', 'tv', 30991, 2071, 2071, 'de-DE', 'Wir schreiben das Jahr 2071', 0), ('Cowboy Bebop', 'movie', 11299, 2071, 2071, 'en-US', 'The year is 2071', 0),
    ('Babylon 5', 'movie', 16068, 2265, 2265, 'de-DE', 'Der Film spielt im Jahr 2265', 0), ('Babylon 5', 'tv', 2120, 2267, 2267, 'en-US', 'set in AD 2267', 0), ('Blade Runner', 'tv', 84553, 2032, 2032, 'de-DE', 'Los Angeles, 2032', 0),
    ('Vikings', 'tv', 44217, 701, 800, 'de-DE', 'im 8. Jahrhundert', 0), ('Vikings', 'tv', 116135, 1001, 1100, 'de-DE', 'im frühen 11. Jahrhundert', 0),
    ('Outlander', 'tv', 56570, 1945, 1945, 'en-US', 'nurse from 1945', 0), ('Outlander', 'tv', 56570, 1743, 1743, 'en-US', 'back in time to 1743', 0), ('Outlander', 'tv', 207484, 1701, 1800, 'de-DE', 'des frühen 18. Jahrhunderts', 0), ('Outlander', 'tv', 207484, 1914, 1918, 'en-US', 'battlefields of World War I', 0),
    ('Die Zeitmaschine', 'movie', 2134, 1900, 1900, 'de-DE', 'London um 1900', 0), ('Die Zeitmaschine', 'movie', 2134, 802701, 802701, 'de-DE', 'im Jahre 802.701', 0)]
OHNE = [('Star Wars', 'Q462'), ('Der Herr der Ringe', 'Q15228'), ('Der Hobbit', 'Q74331'), ('Mittelerde', 'Q79734'), ('Das Lied von Eis und Feuer', 'Q45875'), ('Game of Thrones', 'Q23572'), ('James Bond', 'Q844'), ('Die Tribute von Panem', 'Q11679'), ('Foundation', 'Q1564644'), ('Battlestar Galactica', 'Q237072'), ('Warhammer 40.000', 'Q209026'), ('Die Chroniken von Narnia', 'Q1211909'), ('Scheibenwelt', 'Q253295'), ('Perry Rhodan', 'Q753209'), ('The Witcher', 'Q47500433'), ('Dragon Ball', 'Q2020')]   # gesucht, aber ohne Jahreszahl: die App sagt das offen
NAMEN = {'wizarding world': 'harry potter', 'welt der harry-potter-romane': 'harry potter', 'der wüstenplanet': 'dune', 'the simpsons': 'die simpsons'}   # gehört zusammen
RAUS = re.compile(r'Disney|Pixar|Sony Pictures|Vorhang|BRD-Trilogie|Amerika-Trilogie|Trilogie des Lebens|Tier-Trilogie|Golden-Heart|1001 Nacht|Asadora|taiga|Christmas calendar|BBC|^Liste|^list of|Studio Ghibli|DreamWorks|Winter Olympic|Twilight Zone|Black Mirror|Conan Series', re.I)   # Sammlungen ohne gemeinsame Geschichte
if REIHEN:
    LB = 'SERVICE wikibase:label { bd:serviceParam wikibase:language "de,mul,en". }'; IN = '?w wdt:P179|wdt:P8345|wdt:P1434 ?g'
    if '--holen' in sys.argv:
        hol('werke', 'SELECT DISTINCT ?g ?gLabel ?v ?w ?wLabel ?m ?t ?p WHERE { ?w wdt:P2408 ?p . VALUES ?v { wdt:P179 wdt:P8345 wdt:P1434 } ?w ?v ?g . OPTIONAL { ?w wdt:P4947 ?m } OPTIONAL { ?w wdt:P4983 ?t } ' + LB + ' }')
        hol('zeiten', 'SELECT ?p ?pLabel ?a ?b ?c WHERE { { SELECT DISTINCT ?p WHERE { ?w wdt:P2408 ?p . ' + IN + ' } } OPTIONAL { ?p wdt:P580 ?a } OPTIONAL { ?p wdt:P582 ?b } OPTIONAL { ?p wdt:P585 ?c } ' + LB + ' }')
        hol('werkart', 'SELECT DISTINCT ?w ?tyLabel WHERE { ?w wdt:P2408 ?p . ' + IN + ' . OPTIONAL { ?w wdt:P31 ?ty } ' + LB + ' }')
    P = zeiten('zeiten'); art, name, tm, ist = {}, {}, {}, {}; ohneZeit = {}
    for x in rows('werkart'): art.setdefault(val(x, 'w').split('/')[-1], set()).add(val(x, 'tyLabel'))
    G, sub, gn = {}, {}, {}
    for x in rows('werke'):
        g, w, p = (val(x, k).split('/')[-1] for k in 'gwp'); ty = ' '.join(art.get(w, ()))
        if re.search(r'(?<!Hör)(?<!Fernseh)spiel|video game|Mod\b|eSport|Level|multiplayer|Source Port|Software|Music Video|fan film', ty, re.I): continue   # nur Filme, Serien, Bücher, Comics
        name[w], gn[g] = val(x, 'wLabel'), val(x, 'gLabel'); k = 'movie:' + val(x, 'm') if val(x, 'm') else 'tv:' + val(x, 't') if val(x, 't') else ''
        if k and not (w in tm and tm[w] <= k): tm[w] = k
        q = P.get(p)
        if not q or q[1] - q[0] > 1100: continue   # „Zukunft“ oder zu grob
        G.setdefault(g, {}).setdefault(w, set()).add(q[:2])
        if val(x, 'v').endswith('P179'): sub.setdefault(w, set()).add(g)
    key = lambda n: (lambda k: NAMEN.get(k, k))(re.sub(r'[- ](filmreihe|universum|universe|franchise|reihe|multiversum|film series|saga)$', '', n.lower()))
    M = {}
    for g, ws in G.items():
        n = gn[g]
        if not n or re.fullmatch(r'Q\d+', n) or RAUS.search(n) or TABU and TABU.search(n): continue
        e = M.setdefault(key(n), {'g': set(), 'w': {}}); e['g'].add(g)
        for w, zs in ws.items(): e['w'].setdefault(w, set()).update(zs)
    for b in BELEG: M.setdefault(key(b[0]), {'g': set(), 'w': {}})
    fest = {key(b[0]) for b in BELEG}; ws = {k: set(e['w']) for k, e in M.items()}
    M = {k: e for k, e in M.items() if k in fest or len(ws[k]) > 1 and not any(ws[k] < ws[o] for o in M if o != k and len(ws[o]) < 3000)}
    alle = sorted({g for e in M.values() for g in e['g']} | {s for e in M.values() for w in e['w'] for s in sub.get(w, ())})
    if '--holen' in sys.argv:
        # Reihen der Belege, die Wikidata ohne Zeit führt, über ihre Titel finden
        hol('belegreihe', 'SELECT DISTINCT ?i ?g ?gLabel WHERE { { VALUES ?i { ' + ' '.join(f'"{b[2]}"' for b in BELEG if b[1] == 'movie') + ' } ?w wdt:P4947 ?i } UNION { VALUES ?i { ' + ' '.join(f'"{b[2]}"' for b in BELEG if b[1] == 'tv') + ' } ?w wdt:P4983 ?i } ' + IN + ' . ' + LB + ' }')
        extra = [val(x, 'g').split('/')[-1] for x in rows('belegreihe') if key(val(x, 'gLabel')) in fest]
        hol('gruppen', 'SELECT ?g ?gLabel ?sl ?m ?t WHERE { VALUES ?g { ' + ' '.join('wd:' + g for g in sorted(set(alle) | set(extra)) if g[0] == 'Q') + ' } ?g wikibase:sitelinks ?sl . OPTIONAL { ?g wdt:P4947 ?m } OPTIONAL { ?g wdt:P4983 ?t } ' + LB + ' }')
        hol('mitglieder', 'SELECT DISTINCT ?g ?m ?t ?wLabel ?sl WHERE { VALUES ?g { ' + ' '.join('wd:' + g for g in sorted({g for e in M.values() for g in e['g']} | set(extra)) if g[0] == 'Q') + ' } ' + IN + ' . ?w wikibase:sitelinks ?sl . { ?w wdt:P4947 ?m } UNION { ?w wdt:P4983 ?t } ' + LB + ' }')
    sl, gk = {}, {}
    for x in rows('gruppen'):
        g = val(x, 'g').split('/')[-1]; sl[g] = int(val(x, 'sl')); gn.setdefault(g, val(x, 'gLabel'))
        if val(x, 't'): gk[g] = 'tv:' + val(x, 't')
    for x in rows('belegreihe'):
        g, k = val(x, 'g').split('/')[-1], key(val(x, 'gLabel'))
        if k in fest and g[0] == 'Q': M[k]['g'].add(g); gn.setdefault(g, val(x, 'gLabel'))
    mit = {}
    for x in rows('mitglieder'): mit.setdefault(val(x, 'g').split('/')[-1], []).append(('movie:' + val(x, 'm') if val(x, 'm') else 'tv:' + val(x, 't'), val(x, 'wLabel'), int(val(x, 'sl'))))
    def tmdb(p):
        try: return json.loads(subprocess.run(['curl', '-sf', '-A', 'streamingfilter-tool/1.0', '-H', 'Authorization: Bearer ' + os.environ.get('TMDB_TOKEN', 'eyJ.proxy-injected'), 'https://api.themoviedb.org/3' + p], capture_output=True, text=True).stdout)
        except ValueError: return {}
    def eng(zs):   # überlappende Zeiten zusammenlegen
        o = []
        for a, b in sorted(zs):
            if o and a <= o[-1][1] + 1: o[-1][1] = max(b, o[-1][1])
            else: o.append([a, b])
        return o
    folge = re.compile(r'Episode|Folge|finale|premiere|Staffel|Pilot|serial|clip show|season|Monster of', re.I)
    aus = []
    for k, e in M.items():
        W2, rest = {}, {}
        for w, zs in e['w'].items():
            if w in tm: x = W2.setdefault(tm[w], {'n': name[w], 'k': tm[w], 'q': w, 'z': set()}); x['z'] |= zs; continue
            # Folgen und Hefte gehören zu ihrer Serie oder Unterreihe
            u = sorted((s for s in sub.get(w, ()) if s not in e['g'] or s in gk), key=lambda s: -len(G.get(s, ()))); f = bool(folge.search(' '.join(art.get(w, ()))))
            if u: x = rest.setdefault(u[0], {'n': gn[u[0]], 'q': u[0], 'z': set(), 'c': 0, 'f': f}); x['z'] |= zs; x['c'] += 1
            else: x = rest.setdefault(w if not f else 'folgen', {'n': name[w] if not f else 'Einzelne Folgen', 'q': w if not f else '', 'z': set(), 'c': 0, 'f': f}); x['z'] |= zs; x['c'] += 1
        for g, x in list(rest.items()):
            if g in gk:   # Serie mit TMDB-Nummer
                y = W2.setdefault(gk[g], {'n': x['n'], 'k': gk[g], 'q': g, 'z': set()}); y['z'] |= x['z']; y['c'] = x['c']; y['f'] = x['f']; del rest[g]
        einzeln = [g for g, x in rest.items() if x['c'] == 1]
        if len(einzeln) > 14:
            s = {'n': 'Weitere Bücher und Hefte', 'q': '', 'z': set(), 'c': len(einzeln), 'f': False}
            for g in einzeln: s['z'] |= rest.pop(g)['z']
            rest['weitere'] = s
        for b in BELEG:
            if key(b[0]) != k: continue
            d = tmdb(f'/{b[1]}/{b[2]}?language={b[5]}')
            if b[6] not in (d.get('overview') or ''): print('BELEG FEHLT, weggelassen:', b); continue
            t = d if b[5] == 'de-DE' else tmdb(f'/{b[1]}/{b[2]}?language=de-DE'); x = W2.setdefault(f'{b[1]}:{b[2]}', {'n': '', 'k': f'{b[1]}:{b[2]}', 'z': set()}); x['n'] = x['n'] or t.get('title') or t.get('name'); x['z'].add((b[3], b[4])); x['b'] = (x['b'] + ' … ' if 'b' in x else '') + b[6]
            if b[7]: x['r'] = 1
        W3 = list(W2.values()) + list(rest.values())
        if TABU: W3 = [x for x in W3 if not TABU.search(x['n'])]
        W3 = [x for x in W3 if not re.fullmatch(r'Q\d+', x['n'])]
        if not W3: continue
        if len(W3) == 1 and k not in fest and 0 < W3[0].get('c', 0) < 3: continue   # ein, zwei Folgen sagen nichts über die ganze Serie
        mitK = {x['n'] for x in W3 if x.get('k')}
        for x in W3:
            if not x.get('k') and x['n'] in mitK: x['n'] += ' (Bücher)' if x.get('c', 1) > 1 else ' (Buch)'
        a, b = min(z[0] for x in W3 for z in x['z']), max(z[1] for x in W3 for z in x['z']); hg = max(e['g'], key=lambda g: sl.get(g, 0), default=''); s = sl.get(hg, 0)
        if k not in fest and (b - a < 3 or s < 5 or not W2 and sum(x.get('c', 1) for x in W3) < 3): continue
        da = {x.get('k') for x in W3} | set(gk.get(g) for g in e['g']); o = {}
        for g in e['g']:
            for kk, n, sl2 in mit.get(g, ()):
                if kk not in da and not (TABU and TABU.search(n)) and not re.fullmatch(r'Q\d+', n): o[kk] = max(o.get(kk, (0, '')), (sl2, n))
        W4 = []
        for x in sorted(W3, key=lambda x: (min(x['z']), x['n'])):
            y = {kk: v for kk, v in x.items() if kk in ('n', 'k', 'q', 'c', 'b', 'r') and v}; y.update({'f': 1} if x.get('f') else {}); y['z'] = eng(x['z']); W4.append(y)
        n = next((b[0] for b in BELEG if key(b[0]) == k), None) or re.sub(r'[- ](Franchise|Universum|Filmreihe|Reihe|Saga|Multiversum)$', '', gn[hg])
        aus.append({'n': n, 'q': hg, 's': max(s, 30) if k in fest else s, 'w': W4, 'o': [[kk, v[1]] for kk, v in sorted(o.items(), key=lambda q: -q[1][0])[:12]], 'on': len(o)})
    aus.sort(key=lambda g: -g['s']); hand_reihen(aus)
    for n, q in OHNE:
        if G.get(q): print('hat inzwischen Jahreszahlen:', n)
    (z / 'reihen.json').write_text(json.dumps({'q': 'Wikidata (CC0), Zitate aus TMDB', 'g': aus, 'x': [[n, q] for n, q in OHNE if not G.get(q)]}, ensure_ascii=False, separators=(',', ':')))
    print(len(aus), 'Reihen,', sum(len(g['w']) for g in aus), 'Zeilen'); sys.exit()

P = zeiten('per')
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
hand_liste(pl, liste)
(z / 'zeitstrahl.json').write_text(json.dumps({'q': 'Wikidata (CC0)', 'p': pl, 't': liste}, ensure_ascii=False, separators=(',', ':')))
print(len(liste), 'Einträge,', len({(r[0], r[1]) for r in liste}), 'Titel,', len(pl), 'Zeiträume')
