"""Saca de Natural Earth (paquete world-atlas, dominio publico) los contornos de los continentes, simplificados, y los guarda en mapa.json: lon, lat con un decimal.
python3 juegos/largo1/mapa.py <carpeta de world-atlas>"""
import json, os, sys
A = json.load(open(os.path.join(sys.argv[1], 'countries-110m.json'))); sx, sy = A['transform']['scale']; tx, ty = A['transform']['translate']; arcs = []
for a in A['arcs']:
    x = y = 0; o = []
    for dx, dy in a: x += dx; y += dy; o.append((x * sx + tx, y * sy + ty))
    arcs.append(o)
def anillo(r):
    o = []
    for i in r: p = arcs[i] if i >= 0 else arcs[~i][::-1]; o += p[1:] if o else p
    return [[round(a, 1), round(b, 1)] for a, b in o]
def polis(g): return [anillo(r[0]) for r in ([g['arcs']] if g['type'] == 'Polygon' else g['arcs'])] if g.get('arcs') else []
T = [p for g in A['objects']['land']['geometries'] for p in polis(g)]; AU = [p for g in A['objects']['countries']['geometries'] if g['properties']['name'] == 'Australia' for p in polis(g)]
B = json.load(open(os.path.join(sys.argv[1], 'countries-50m.json')))
json.dump({'tierra': T, 'australia': AU}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mapa.json'), 'w'), separators=(',', ':')); print(len(T), [len(p) for p in AU])
