#!/usr/bin/env python3
"""Lo que YouTube y Google completan solos al escribir (gratis; no dice cuantas busquedas hay).
python3 herramientas/sugerencias.py "test de memoria" "juegos mentales"      numero = en cuantos de 4 paises sale (CL MX ES AR)"""
import collections, concurrent.futures as cf, json, sys, urllib.parse, urllib.request
def pide(a):
    s, g, ds = a; p = dict(client='firefox', hl='es', gl=g, q=s, ie='utf8', oe='utf8'); p.update({'ds': ds} if ds else {})
    r = urllib.request.Request('https://suggestqueries.google.com/complete/search?' + urllib.parse.urlencode(p), headers={'User-Agent': 'Mozilla/5.0'})
    return a, json.loads(urllib.request.urlopen(r, timeout=10).read().decode('utf8', 'replace'))[1]
S = sys.argv[1:]; A = [(s, g, d) for s in S for g in ('CL', 'MX', 'ES', 'AR') for d in ('yt', '')]
with cf.ThreadPoolExecutor(4) as x: R = dict(x.map(pide, A))
for s in S:
    for d, n in (('yt', 'YouTube'), ('', 'Google')):
        c, p = collections.Counter(), collections.Counter()
        for g in ('CL', 'MX', 'ES', 'AR'):
            for i, w in enumerate(R[s, g, d]): c[w] += 1; p[w] += 10 - i
        print(f'{s} | {n}:', ', '.join(f'{w} ({c[w]})' for w, _ in p.most_common(8)) or 'nada')
