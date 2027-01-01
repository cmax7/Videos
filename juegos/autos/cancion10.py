"""Musica de autos-10: la Marcha turca de Mozart (Rondo alla Turca, sonata K. 331, 1783, dominio publico) en version electronica y orquestal propia, con el sonido del karting y la bateria al ritmo de la carrera (pedido del viernes 1: "una cancion conocida, clasica, famosa, como en el karting, que no opaque el video sino que lo acompane").
Cada parte de la obra calza con una del video: el tema abre, la segunda parte es el nivel 1, el tema vuelve en los niveles 2 y 3, y el estribillo en mayor suena al revelar la respuesta. Va una octava abajo para que no chille.
python3 juegos/autos/cancion10.py out/autos-10-musica.wav   (usa out/plan-autos-10.json)"""
import json, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '..', '..'); P = json.load(open(os.path.join(RZ, 'out', 'plan-autos-10.json')))
TR = [(s, k) for s in P['segs'] for k in range(round(s['bars'] * 2))]; TEMPO = [s['bpm'] * 2 for s, _ in TR]   # cada "compas" del motor es un compas de 2/4 de la marcha: 8 semicorcheas
exec(open(os.path.join(RZ, 'motor', 'comun', 'sonido', 'clasica.py')).read())
# la melodia, compas por compas: (semicorchea, nota, largo)
sc = lambda q0, *m: tuple((q0 + i, x, 1) for i, x in enumerate(m)); co = lambda q0, *m: tuple((q0 + 2 * i, x, 2) for i, x in enumerate(m))
LEV = sc(4, 71, 69, 68, 69)   # el levare que todos reconocen: si la sol# la
M = {'a1': ((0, 72, 3),) + sc(4, 74, 72, 71, 72), 'a2': ((0, 76, 3),) + sc(4, 77, 76, 75, 76), 'a3': sc(0, 83, 81, 80, 81, 83, 81, 80, 81), 'a4': ((0, 84, 4),) + co(4, 81, 84), 'a5': co(0, 83, 81, 79, 81), 'a7': co(0, 83, 81, 79, 78), 'a8': ((0, 76, 4),), 'ya': ((0, 76, 3),) + co(4, 76, 77),
     'b1': co(0, 79, 79) + sc(4, 81, 79, 77, 76), 'b2': ((0, 74, 4),) + co(4, 76, 77), 'b4': ((0, 74, 4),) + co(4, 72, 74), 'b5': co(0, 76, 76) + sc(4, 77, 76, 74, 72), 'b6': ((0, 71, 4),) + co(4, 72, 74), 'b8': ((0, 71, 3),) + LEV,
     'c4': ((0, 84, 4),) + co(4, 81, 83), 'c5': co(0, 84, 83, 81, 80), 'c6': co(0, 81, 76, 77, 74), 'c7': ((0, 72, 4), (4, 71, 3), (7, 69, 1)), 'c8': ((0, 69, 5),), 'lev': LEV, 'f1': ((0, 72, 8),), 'f2': sc(0, 71, 72, 71, 72, 71, 72, 71, 69),
     'r1': ((0, 85, 4),) + co(4, 81, 83), 'r2': co(0, 85, 83, 81, 80), 'r3': co(0, 78, 80, 81, 83), 'r4': co(0, 80, 76, 81, 83), 'r7': co(0, 78, 83, 80, 76), 'r8': ((0, 81, 4),) + co(4, 81, 83)}
Am, Em, B7, C, G, E7, F, Dm, A, D, Bm = (33, (60, 64, 69)), (28, (59, 64, 67)), (35, (59, 63, 66)), (36, (60, 64, 67)), (31, (59, 62, 67)), (28, (59, 62, 68)), (29, (60, 65, 69)), (38, (62, 65, 69)), (33, (61, 64, 69)), (38, (62, 66, 69)), (35, (59, 62, 66))
H2 = {'a1': (Am, Am), 'a2': (Am, Am), 'a3': (Am, Am), 'a4': (Am, Am), 'a5': (Em, Em), 'a7': (Em, B7), 'a8': (Em, Em), 'ya': (C, G), 'b1': (C, C), 'b2': (G, G), 'b4': (G, G), 'b5': (Am, Am), 'b6': (E7, E7), 'b8': (E7, E7), 'c4': (Am, Am), 'c5': (F, B7), 'c6': (Am, Dm), 'c7': (Am, E7), 'c8': (Am, Am), 'lev': (Am, E7), 'f1': (Am, Am), 'f2': (E7, E7), 'r1': (A, A), 'r2': (A, E7), 'r3': (D, D), 'r4': (E7, E7), 'r7': (Bm, E7), 'r8': (A, A)}
ORDEN = {0: 'a1 a2 a3 a4 a5 a5 a7 a8', 1: 'ya', 2: 'b1 b2 b1 b4 b5', 3: 'b6 b5 b6 b5 b8', 4: 'a1 a2 a3 c4 c5 c6 c7 c8 lev', 5: 'a1 a2 a3 c4 c5 c6 c5 c6 f1 f2', 8: 'r1 r2 r3 r4 r1 r2 r7 r8 r1 r2 r7', 9: 'b5 b6 b5 b8'}
def compas(c, k, n, g=1., hasta=8, relleno=False):   # n: 0 comienzo y cierre, 1 a 4 las cuatro partes de la carrera
    ritmo(c); T0 = c0(c); s = (c0(c + 1) - T0) / 8; X = lambda q: T0 + q * s; ok = lambda q: q < hasta; mayor = k[0] == 'r'
    for q, m, l in M[k]:   # la melodia: cuerdas cortas y pizzicato una octava abajo; arriba, apenas un brillo en los niveles 2 y 3
        if not ok(q): continue
        en = q % 4 == 0; x = X(q); d = l * s * (.72 if l < 3 else .85); nota(m - 12, x, round(d, 4), (.98 if en else .76) * g, 3200 + 450 * n, sint=1.15); toca('pizz', m - 12, x, .25, (.95 if en else .75) * g); put('fx', guia(m - 12, round(d, 4), 1800 + 300 * n), x, (.34 + .03 * n) * g)
        if n < 1: toca('fagot', m - 24, x, d, .7 * g)
        if n > 2 or mayor: toca('vuelo', m, x, d, (.24 + .05 * max(0, n - 2)) * g)
    for j in (0, 1):
        r, ac = H2[k][j]; q = 4 * j
        if not ok(q): continue
        bombo(X(q), (.72 if j == 0 else .46) * g); j == 0 and ok(7) and n > 0 and bombo(X(3), .34 * g)
        put('bajo', (grunido(r, round(s * 3.5, 4), 1) if n > 2 and j == 0 else bajo(r, round(s * 1.7, 4))), X(q), (.42 + .05 * n) * g); put('bajo', bajo(r + 12, round(s * 1.1, 4)), X(q + 2), .30 * g); toca('bajos', r + 12, X(q), s * 2, .6 * g)
        for o in (2,) if n < 2 else (2, 3): [toca('pizz', m, X(q + o), .2, (.34 if o == 2 else .2) * g) for m in ac]   # el acompanamiento de la mano izquierda: bajo y acorde
        if n > 1: [put('epi', coro(m, round(3.7 * s, 4)), X(q), (.05 + .03 * n) * g) for m in ac]
        if n > 2: [toca('trompa', m - 12, X(q), 3.6 * s, (.22 + .06 * (n - 2)) * g) for m in ac[:2]]
        if n > 3: [toca('chelo', r + 24, X(q + i), s * .7, .42 if i == 0 else .26) for i in range(4)]
    if ok(4): put('bat', golpe('caja'), X(4), (.20 + .035 * n) * g)
    for q in range(8):
        if ok(q): put('bat', golpe('hat'), X(q), (.07, .035, .09, .035)[q % 4] * (.8 + .12 * n) * g, .3 * (-1) ** q)
    if n > 1: [put('bat', golpe('open'), X(q), (.022 + .008 * n) * g, .2) for q in (2, 6)]
    if relleno:
        for i in range(4): put('bat', golpe('caja'), X(4 + i), (.08 + .05 * i) * g)
def entra(t, g=1.): put('fx', golpe('plato'), t, .16 * g); put('fx', golpe('boom'), t, .55 * g)
c = 0; n = 0
for s in P['segs']:
    L = round(s['bars'] * 2); f = s['fase']; t = c0(c); i = s['idx']
    if f == 'mix': n += 1
    if f in ('show', 'mix', 'reveal'): entra(t, .7 + .1 * (n if f == 'mix' else 3 if f == 'reveal' else 0))
    if i in ORDEN:
        for k, x in enumerate(ORDEN[i].split()):
            fin = k == L - 1; compas(c + k, x, {'intro': 0, 'show': 1, 'mix': n, 'reveal': 2, 'bucle': 0}[f], 1. if f != 'reveal' or k < 2 else .8, 4 if f == 'intro' and fin else 8, fin and f in ('mix', 'reveal', 'bucle'))
    elif f == 'stop':   # se detiene en el la y queda el pulso: la mano izquierda sola, de puntillas
        put('fx', golpe('boom'), t, .9); bombo(t, 1.); nota(57, t, .5, .9, 3000); nota(69, t, .5, .6, 3000); put('bajo', bajo(33, .8), t, .7)
        for k in range(1, L):
            T = c0(c + k); u = (c0(c + k + 1) - T) / 8
            for q in (0, 4): bombo(T + q * u, .5 if q == 0 else .3); toca('pizz', 45 if q == 0 else 52, T + q * u, .25, .8); [toca('pizz', m, T + (q + 2) * u, .2, .4) for m in Am[1]]
            [put('bat', golpe('hat'), T + q * u, .05, .3 * (-1) ** q) for q in range(0, 8, 2)]
    elif f == 'guess':   # el levare famoso sube de a poco, como una pregunta, y desemboca en el estribillo
        for k, x in enumerate((sc(0, 71, 69, 68, 69, 71, 69, 68, 69), sc(0, 74, 72, 71, 72, 74, 72, 71, 72), sc(0, 77, 76, 75, 76) + co(4, 81, 83))):
            T = c0(c + k); u = (c0(c + k + 1) - T) / 8; r = (33, 33, 28)[k]
            for q, m, l in x: toca('pizz', m - 12, T + q * u, .25, .7 + .08 * k); nota(m - 12, T + q * u, round(l * u * .6, 4), .26 + .12 * k, 2000 + 300 * k, sint=.6)
            for q in (0, 4): bombo(T + q * u, .4 + .08 * k); put('bajo', bajo(r, round(u * 1.5, 4)), T + q * u, .4 + .06 * k)
            [put('bat', golpe('caja'), T + q * u, (.02 + .016 * q) * (k == 2)) for q in range(8)]
    c += L
m = [s['t'] for s in P['segs'] if s['fase'] == 'mix']
mezcla(sys.argv[1], [(0, -2.5), (P['goT'] - .05, -2.5), (P['goT'], -1.6), (m[2], -1.4), (m[3], -1.), (P['stopT'], -1.), (P['stopT'] + .6, -2.5), (P['revealT'] - .05, -2), (P['revealT'], -1), (P['revealT'] + 2.4, -2.5), (P['duration'], -2.5)]); print('musica', round(N / SR, 2))
