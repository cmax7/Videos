"""Sonido de Fortuna: una partitura por actos (curiosidad, juego que se oscurece, calidez, avance, tormenta, noche, cierre), ambiente de cada hora y efectos calzados con la imagen.
python3 juegos/fortuna/audio.py out/money-town.wav   La cancion calla antes de los golpes y sube en los tramos sin voz."""
import os, sys, random, numpy as np, scipy.signal as sg; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T, R, pb
P = lee_plan('fortuna'); D = P['dur']; C = {c['id']: c for c in P['cues']}; a = lambda i, s=0: C[i]['a'] + s; v = lambda i: C[i]['v']; m = Mezcla(D, 7); pon, F, az = m.pon, m.F, random.Random(5)
# ---------------------------------------------------------------- MUSICA
AC = {'Am': (45, 52, 57, 60, 64), 'F': (41, 48, 57, 60, 65), 'C': (36, 48, 55, 60, 64), 'G': (43, 50, 55, 59, 62), 'Dm': (38, 50, 57, 62, 65), 'Em': (40, 52, 55, 59, 64), 'E': (40, 52, 56, 59, 64), 'Bb': (34, 46, 58, 62, 65), 'Gm': (43, 50, 58, 62, 67), 'A': (45, 52, 57, 61, 64), 'D': (38, 50, 57, 62, 66), 'Fm': (41, 48, 56, 60, 65), 'Cm': (36, 48, 55, 60, 63), 'Ab': (44, 51, 56, 60, 63), 'Eb': (39, 51, 58, 63, 67)}
PR = {0: 0, 1: 48, 2: 45, 3: 12, 4: 8, 5: 32, 6: 24, 7: 89, 8: 60, 10: 42, 11: 11}; N = []
def n(c, t, tono, d, f): N.append((max(0, t + az.uniform(-.006, .008) * (c != 9)), c, tono, d, int(max(1, min(120, f + az.uniform(-4, 4))))))
def tramo(t0, t1, ppm, prog, capas, f=0, mel=None):
    """capas: nombre -> fuerza. mel: {compas: [(tiempo, tono, dura)]} en piano y violines."""
    b = 60 / ppm; B = 4 * b; k = 0; t = t0
    while t < t1 - .2:
        c = AC[prog[k % len(prog)]]; L = capas; q = lambda x: t + x * b < t1 - .05
        for e in range(8):
            x = e / 2
            if not q(x): break
            tt = t + x * b
            if 'pizz' in L: n(2, tt, (c[2], c[3], c[4], c[3], c[2] + 12, c[4], c[3], c[4])[e], b * .4, L['pizz'] + 12 * (e in (0, 3, 6)))
            if 'marimba' in L and e in (0, 1, 3, 4, 6): n(3, tt, (c[4], c[3], 0, c[4] + 12, c[2] + 12, 0, c[3] + 12, 0)[e], b * .5, L['marimba'] + 10 * (e == 0))
            if 'guitarra' in L: n(6, tt, (c[1], c[3], c[4], c[3], c[2], c[4], c[3], c[4])[e], b * .9, L['guitarra'] + 8 * (e % 4 == 0))
            if 'ostinato' in L: n(10, tt, c[1] if e % 2 == 0 else c[1] + (7 if e == 3 else 0), b * .32, L['ostinato'] + 16 * (e in (0, 3, 6))); n(1, tt, c[2], b * .26, L['ostinato'] - 8 + 12 * (e in (0, 3, 6)))
            if 'latido' in L and e in (0, 1): n(9, tt, 36, .2, L['latido'] - 12 * e)
        for x, i in ((0, 0), (1.5, 2), (2.5, 0), (3, 1)):
            if 'bajo' in L and q(x): n(5, t + x * b, c[0] + (0 if i == 0 else 7 if i == 1 else 12), b * .8, L['bajo'] - 8 * (i > 0))
        if 'piano' in L:
            for x in (0, 1.5, 3) if L.get('vivo') else (0, 2):
                if q(x): [n(0, t + x * b, y, b * 1.4, L['piano'] - 4 * j) for j, y in enumerate(c[2:])]
            n(0, t, c[0], b * 3, L['piano'])
        if 'solo' in L: [n(0, t + x * b, c[i] + 12, b * 1.8, L['solo'] - 3 * x) for x, i in ((0, 2), (1, 4), (2, 3), (3, 4)) if q(x)]; n(0, t, c[0] + 12, b * 3.8, L['solo'] - 8)
        if 'cuerdas' in L: [n(1, t, y, min(B, t1 - t) * .98, L['cuerdas']) for y in c[1:]]
        if 'graves' in L: [n(10, t, y, min(B, t1 - t) * .98, L['graves']) for y in (c[0], c[1])]
        if 'colchon' in L: [n(7, t, y, min(B, t1 - t) * .98, L['colchon']) for y in (c[1], c[3], c[4])]
        if 'corno' in L: n(8, t, c[3], B * .9, L['corno']); n(8, t, c[2], B * .9, L['corno'] - 6)
        if 'celesta' in L: [n(4, t + x * b, c[i] + 12, b, L['celesta'] - 6 * (j % 2)) for j, (x, i) in enumerate(((0, 4), (.5, 3), (1.5, 2), (2, 4), (3, 3), (3.5, 4))) if q(x)]
        if 'vibra' in L: [n(11, t + x * b, c[i] + 12, b * 2, L['vibra']) for x, i in ((0, 3), (2.5, 4)) if q(x)]
        if 'ritmo' in L:
            g = L['ritmo']
            for x, y, w in ((0, 36, 18), (1, 38, 4), (1.75, 36, 0), (2.5, 36, 10), (3, 38, 6)):
                if q(x): n(9, t + x * b, y if y == 36 or not L.get('suave') else 37, .15, g + w)
            for e in range(16):
                if q(e / 4): n(9, t + e / 4 * b, 82 if L.get('suave') else 42, .06, g - 22 + 10 * (e % 4 == 2) + 5 * (e % 2 == 0))
        for x, y, d in (mel or {}).get(k, ()):
            if q(x): n(0, t + x * b, y, d * b, 80); n(1, t + x * b, y, d * b, 50)
        t += B; k += 1
S0 = ['Am', 'F', 'C', 'G']
tramo(0, a('h3') + .5, 104, S0, dict(pizz=58, marimba=50, bajo=62, colchon=36, latido=50), mel={0: [(0, 76, .5), (.5, 72, .5), (1, 69, 1), (2.5, 72, .5), (3, 74, 1)], 2: [(0, 76, 1), (1.5, 79, .5), (2, 76, 2)]})
tramo(a('h3', 1.9), a('h4', 4.3), 104, ['Am', 'Em'], dict(colchon=44, graves=48, pizz=42)); tramo(a('h4', 4.4), a('h5'), 104, ['F', 'G'], dict(ostinato=62, cuerdas=54, corno=56, bajo=66, ritmo=58)); tramo(a('h5'), a('a1') - .35, 104, ['Am', 'F', 'C', 'G', 'Am', 'E'], dict(pizz=58, marimba=52, bajo=62, colchon=38, ritmo=46, suave=1))
tramo(a('a1'), a('a5'), 100, ['C', 'Am', 'Dm', 'G'], dict(pizz=62, marimba=58, bajo=62, ritmo=42, suave=1), mel={1: [(0, 72, .5), (.5, 76, .5), (1, 79, 1), (2.5, 77, .5), (3, 76, 1)], 5: [(0, 74, .5), (1, 77, .5), (2, 81, 1), (3, 79, 1)]})
tramo(a('a5'), a('a7'), 100, ['C', 'Am', 'Fm', 'G'], dict(pizz=58, marimba=50, bajo=62, ritmo=46, suave=1, colchon=36)); tramo(a('a7'), a('a8', 1.4), 100, ['Am', 'Dm', 'E'], dict(pizz=44, graves=56, colchon=46, latido=62)); tramo(a('a8', 1.5), a('a10', .7), 72, ['Am', 'F', 'Dm', 'E'], dict(graves=62, cuerdas=46, solo=52, colchon=48))
tramo(a('a10', 1.6), a('a11') - .2, 72, ['Am'], dict(colchon=40)); tramo(a('a11'), a('b1') - .3, 100, ['Am', 'F', 'C', 'G'], dict(pizz=58, marimba=52, bajo=60, colchon=34, ritmo=40, suave=1))
MB = {0: [(0, 67, 1), (1, 72, .5), (1.5, 74, .5), (2, 76, 2)], 2: [(0, 77, 1), (1, 76, .5), (1.5, 74, .5), (2, 72, 2)], 4: [(0, 67, 1), (1, 72, .5), (1.5, 74, .5), (2, 79, 2)], 6: [(0, 77, 1), (1.5, 76, .5), (2, 74, 2)]}
tramo(a('b1'), a('b4'), 96, ['C', 'G', 'F', 'G'], dict(guitarra=62, colchon=38, bajo=58, piano=44, ritmo=42, suave=1), mel=MB); tramo(a('b4'), a('b8'), 96, ['C', 'Em', 'F', 'G'], dict(guitarra=64, bajo=62, vibra=44, ritmo=48, suave=1, piano=40)); tramo(a('b8'), a('b10'), 96, ['Am', 'F', 'Dm', 'G'], dict(guitarra=54, graves=50, colchon=44, latido=54)); tramo(a('b10'), a('b11', .85), 96, ['F', 'G', 'F', 'G'], dict(ostinato=56, bajo=62, ritmo=52, cuerdas=44))
VI = dict(ostinato=60, piano=50, vivo=1, bajo=68, ritmo=62); tramo(a('b11', 2.2), a('c1'), 116, ['Am', 'F'], dict(VI, cuerdas=52)); tramo(a('c1'), a('c3'), 116, ['Am', 'Dm', 'F', 'E'], dict(ostinato=46, graves=50, bajo=58, latido=56)); tramo(a('c3'), a('c5'), 116, ['C', 'G', 'Am', 'F'], dict(VI, cuerdas=46), mel={1: [(0, 76, .5), (.5, 79, .5), (1, 84, 1.5), (3, 83, .5), (3.5, 79, .5)], 3: [(0, 81, 1), (1.5, 79, .5), (2, 76, 2)]}); tramo(a('c5'), a('c6'), 116, ['Am', 'F', 'Dm'], dict(ostinato=48, graves=52, latido=54))
tramo(a('c6'), a('c7') - .2, 72, ['Am', 'F', 'C'], dict(solo=58, colchon=42)); tramo(a('c7'), a('c8'), 116, ['F', 'C', 'G', 'Am'], dict(VI, cuerdas=48)); tramo(a('c8'), a('c9'), 96, ['Dm', 'Am', 'F', 'G'], dict(guitarra=54, colchon=42, bajo=56, latido=50)); tramo(a('c9'), a('c10') - .2, 72, ['Am', 'Em'], dict(solo=52, colchon=40)); tramo(a('c10', .1), a('c11'), 116, ['F', 'G', 'F', 'G'], dict(colchon=44, celesta=46, latido=42))
SU = {0: [(0, 67, .5), (.5, 72, .5), (1, 76, 1), (2, 79, 2)], 2: [(0, 69, .5), (.5, 74, .5), (1, 77, 1), (2, 81, 2)], 4: [(0, 79, 1), (1, 84, 1), (2, 83, .5), (2.5, 84, 1.5)], 6: [(0, 86, 1), (1, 84, 1), (2, 88, 2)]}
tramo(a('c11'), a('c12'), 116, ['C', 'G', 'F', 'G'], dict(VI, cuerdas=54), mel=SU); tramo(a('c12'), a('c13') - .5, 116, ['C', 'G', 'Am', 'F', 'C', 'G'], dict(VI, cuerdas=62, corno=60), mel=SU)
tramo(a('c13', .9), a('c14', 8.4), 116, ['Cm', 'Ab', 'Fm', 'G'], dict(ostinato=66, graves=66, bajo=66, latido=70, corno=48)); tramo(a('c14', 8.5), a('c15') - .1, 116, ['C', 'G'], dict(ostinato=54, piano=48, bajo=60, cuerdas=48)); tramo(a('c15'), a('c16', .6), 72, ['Am', 'Fm', 'E'], dict(graves=60, cuerdas=44, latido=58)); tramo(a('c16', 2.9), a('c17') - .2, 66, ['Am', 'F'], dict(solo=56, colchon=36)); tramo(a('c17', 1.4), a('d1'), 96, ['F', 'G'], dict(cuerdas=56, corno=54, celesta=46))
tramo(a('d1'), a('d5'), 96, ['C', 'Em', 'F', 'G'], dict(guitarra=62, bajo=62, ritmo=48, suave=1, vibra=42, piano=40), mel=MB); tramo(a('d5'), a('d6'), 104, ['F', 'G', 'Am', 'C', 'G'], dict(ostinato=60, cuerdas=62, corno=62, bajo=68, ritmo=60), mel=SU); tramo(a('d6'), a('e1') - .3, 72, ['F', 'C'], dict(solo=56, cuerdas=44))
tramo(a('e1', 1), a('e2'), 104, ['Am', 'E'], dict(pizz=54, colchon=42, latido=48)); tramo(a('e2'), a('e4'), 88, ['Am', 'F', 'C', 'G'], dict(celesta=56, colchon=50, graves=46, latido=44)); tramo(a('e4'), a('e5'), 88, ['F', 'G'], dict(celesta=60, cuerdas=54, colchon=46)); tramo(a('e5'), a('e7'), 72, ['Am', 'Dm', 'F', 'E', 'Am'], dict(graves=60, solo=54, colchon=48)); tramo(a('e7'), a('e9'), 100, ['C', 'G', 'Am', 'F'], dict(pizz=54, bajo=60, colchon=42, ritmo=44, suave=1, vibra=42)); tramo(a('e9'), a('e10'), 72, ['F', 'G', 'C'], dict(cuerdas=62, corno=54, solo=58, graves=54)); tramo(a('e10'), a('f1') - .1, 72, ['Am', 'F', 'C', 'G', 'Am', 'E'], dict(solo=52, colchon=44, graves=42))
tramo(a('f1'), a('f3'), 100, ['C', 'G', 'F', 'G'], dict(guitarra=64, pizz=50, marimba=48, bajo=62, ritmo=48, suave=1), mel=MB); tramo(a('f3'), D - .1, 104, ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'E'], dict(pizz=56, marimba=50, bajo=60, colchon=38, cuerdas=36), mel=MB)
y = pb(pb(m.toca(N, PR, 95), 60, 'high', 2), 7500)[:m.N]; niv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, .35, fs=R, output='sos'), (y ** 2).mean(1)), 1e-9)); ref = np.sqrt((y ** 2).mean()); y /= np.maximum(niv, ref * .35)[:, None] ** .45; y *= .0325 / np.sqrt((y ** 2).mean())
hab = np.zeros(m.N)
for c in P['cues']: hab[int(c['a'] * R):int(c['v'] * R)] = 1
aire = np.clip(sg.sosfiltfilt(sg.butter(1, .7, fs=R, output='sos'), 1 - hab), 0, 1); y *= (1 + .75 * aire)[:, None]
def calla(t, d=.5, s=.12):   # silencio justo antes de un golpe
    i, j, k = int(t * R), int((t + d) * R), int(s * R); g = np.ones(m.N); g[i:j] = .04; g = sg.fftconvolve(g, np.ones(k) / k, 'same'); y[:] *= np.clip(g, 0, 1)[:, None]
for t, d in ((a('h3') + .55, .9), (a('c1', 1.75), .45), (a('c8', 4.5), .5), (a('c13', .55), .5), (a('c16', .9), .9), (a('b11', .8), 1.2), (a('a10', .35), .7)): calla(t, d)
i = int(.15 * R); y[:i] *= np.linspace(0, 1, i)[:, None]; i = int(1.2 * R); y[-i:] *= np.linspace(1, .35, i)[:, None]; m.C += y
# ---------------------------------------------------------------- AMBIENTE
def capa(x, t0, t1, g, e=1.2):
    x = np.resize(x, int((t1 - t0) * R)); k = int(min(e, (t1 - t0) / 2) * R); x = x.copy(); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); pon(m.F, x, t0, g, 0)
viento = sg.sosfilt(sg.butter(2, [120, 700], 'band', fs=R, output='sos'), m.az.normal(size=20 * R)) * (1 + .5 * np.sin(np.arange(20 * R) / R * .63)); viento /= abs(viento).max()
def grillos(d=12): t = T(d); return np.sin(2 * np.pi * 4300 * t) * np.clip(np.sin(2 * np.pi * 21 * t), 0, 1) * (np.sin(2 * np.pi * .9 * t) > .1) * .5 + np.sin(2 * np.pi * 3700 * t) * np.clip(np.sin(2 * np.pi * 17 * t), 0, 1) * (np.sin(2 * np.pi * .63 * t + 1) > .3) * .4
def pajaro(): d = az.uniform(.09, .2); t = T(d); f = az.uniform(2600, 4200); return np.sin(2 * np.pi * np.cumsum(f + az.choice((-1, 1)) * 900 * np.sin(np.pi * t / d)) / R) * np.sin(np.pi * t / d)
def aves(t0, t1, cada=2.2):
    t = t0
    while t < t1: [pon(F, pajaro(), t + .17 * k, az.uniform(.008, .02), az.uniform(-.8, .8)) for k in range(az.randint(1, 4))]; t += az.uniform(.4, 1.6) * cada
capa(viento, 0, a('c13'), .018); capa(viento, a('c14', 9), D, .018)
for q, w in (('h1', 'a7'), ('b1', 'c5'), ('c7', 'c9'), ('c11', 'c13'), ('c17', 'e1'), ('e10', None)): aves(a(q), a(w) if w else D - 1)
g = grillos(); [capa(g, x, z, .010) for x, z in ((a('a8'), a('a12', 2)), (a('c6'), a('c7')), (a('c10'), a('c11')), (a('c16'), a('c17')), (a('e2'), a('e10')))]
# ---------------------------------------------------------------- EFECTOS
def tono(f0, f1, d, k=5): t = T(d); return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / R) * np.exp(-t * k) * np.minimum(1, t * 300) * np.minimum(1, (d - t) * 40)
def metal(m0=96, d=.5, k=9): return m.campana(m0, d, k) + .5 * m.campana(m0 + 7.3, d, k * 1.4)
def madera(f=180): return m.piedra(.14, f) + .7 * tono(f * 1.6, f * .9, .14, 28)
def pop(t, g=.10, f=520, p=0): pon(F, tono(f, f * 1.7, .11, 22), t, g, p); pon(F, m.aire(.09, 1200, 6000), t, g * .3, p)
def sube(t, d, g=.16, f0=110, f1=440): x = T(d); s = np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (x / d)) / R) * .5 + np.sin(2 * np.pi * np.cumsum(1.5 * f0 * (f1 / f0) ** (x / d)) / R) * .25; pon(F, s * np.sin(np.pi * np.clip(x / d, 0, 1)) ** .6 * np.minimum(1, (d - x) * 12), t, g * .5); pon(F, m.aire(d, 300, 3800), t, g * .7); [pon(F, tono(700 + 26 * k, 700 + 26 * k, .035, 60), t + d * (k / 26) ** .8, g * .28, .3 * np.sin(k)) for k in range(26)]
def derrumbe(t, g=1.): pon(F, m.bum(44, 2.2, 2), t, .55 * g); pon(F, m.eco(m.ruido(1.4, 60, 900) * np.exp(-T(1.4) * 2.4), 1.8, .5), t, .32 * g); [pon(F, m.piedra(.12, az.uniform(110, 320)), t + .1 + 1.4 * az.random() ** 1.5, .10 * g, az.uniform(-.7, .7)) for _ in range(26)]
def cartel(t, p=0, g=.3): pon(F, madera(150), t, g, p); pon(F, m.bum(80, .3, 14), t, g * .7, p)
def monedas(t, k=8, g=.05, d=.5): [pon(F, metal(az.choice((93, 96, 98, 100, 103)), .35, 14), t + d * az.random(), g * az.uniform(.5, 1), az.uniform(-.8, .8)) for _ in range(k)]
def tics(t0, t1, hz0, hz1, g=.07):
    t = t0; k = 0
    while t < t1: pon(F, tono(2300 if k % 2 else 1750, 1500, .03, 90) + .5 * m.piedra(.03, 900), t, g, .15 * (-1) ** k); u = (t - t0) / (t1 - t0); t += 1 / (hz0 + (hz1 - hz0) * u); k += 1
def brillo(t, g=.10, ns=(76, 81, 88)): [pon(F, m.campana(y0, 1.6, 2.6), t + .07 * k, g, (-.4, 0, .4)[k % 3]) for k, y0 in enumerate(ns)]
def barrido(t, d=.7, g=.16): pon(F, m.aire(d, 220, 2600), t, g)
# comienzo
monedas(.15, 34, .045, 2.6); barrido(a('h2') - .1, 1.3, .16); sube(a('h2', 1.5), 3.4, .22, 98, 392); brillo(v('h2') + .02, .09); derrumbe(a('h3', 1.15)); [cartel(a('h4', x + .10), p) for x, p in ((1.5, -.6), (2.05, -.3), (2.6, .4), (3.15, .6), (3.7, -.7))]; sube(v('h4') - 2.9, 2.6, .24, 110, 494); brillo(v('h4') - .25, .12, (72, 76, 79, 84)); barrido(a('h5', .4), 1.1, .15); [pop(a('h5', x)) for x in (1.6, 2.8, 4.7)]; [pop(a('h6', x), .11, f) for x, f in ((1.9, 440), (3.1, 520), (4.6, 660))]; tics(a('h6', 4.8), a('a1') - .1, 2, 9)
for i in ('a1', 'b1', 'c17'): pon(F, m.bum(58, 1.4, 3), a(i, .3 if i != 'c17' else .95), .34)
# monedas justas
for t0 in (.5, 3.0, 5.5): pon(F, metal(98, .9, 5), a('a2', t0), .11); pon(F, metal(91, .7, 6), a('a2', t0 + 2.42) if t0 < 5 else a('a2', 7.9), .10)
[pop(a('a2', x), .08) for x in (1.5, 3.1, 4.2, 5.4)]; pon(F, metal(100, .9, 5), a('a3', 1.6), .13); pon(F, metal(95, .6, 8), a('a3', 3.5), .13); monedas(a('a3', 5.1), 12, .06, 1.2); pop(a('a4', .2), .09, 300, -.4); pop(a('a4', .35), .09, 420, .4)
tics(a('a5', .7), a('a5', 6), 2, 3); tics(a('a6', .1), a('a6', 1.8), 6, 10); tics(a('a7', .2), a('a7', 2.5), 7, 12); tics(a('a8', .2), a('a8', 4.8), 7, 16, .06); [pon(F, tono(420, 90, .5, 7), a('a7', 1.2 + .28 * k), .05, az.uniform(-.7, .7)) for k in range(12)]; [pon(F, tono(330, 70, .6, 6), a('a8', .5 + .3 * k), .05, az.uniform(-.7, .7)) for k in range(12)]
[pon(F, m.campana(69 + (0, 3, 7, 10, 12)[k % 5] + 12 * (k > 4), 1.6, 2.6), a('a9', .2 + .12 * k), .06, az.uniform(-.6, .6)) for k in range(10)]; pon(F, metal(84, 1.6, 3), a('a10', .75), .22); [pon(F, metal(88 + k * .3, .3, 14), a('a10', .95 + 1.6 * (1 - .93 ** k)), .09 * .93 ** k) for k in range(26)]
for s, k in ((.15, 25), (1.3, 30), (2.8, 24)): [pon(F, metal(94 + j * .22, .16, 26), a('a11', s + .28 + .028 * j), .05, (s - 1.3) * .35) for j in range(k)]
pon(F, tono(420, 200, .5, 5), a('a11', 6.4), .12); barrido(a('a12', 1.8), 1.1, .2); sube(a('a12', 3.4), 2.6, .13)
# la vida
barrido(a('b1', .1), 1.2, .14); [pop(a('b1', 2.3 + .35 * k), .10, 400 + 90 * k, (-.5, .5, .4, -.4)[k]) for k in range(4)]; barrido(a('b1', 2.2), 1.8, .14); [pop(a('b2', x), .09) for x in (1.6, 3.1, 4.8, 6.0)]; [monedas(a('b3', .9 + .22 * j), 8, .05, .5) for j in range(4)]; [pon(F, m.piedra(.05, 500), a('b4', 2.6 + .11 * k), .10, .4) for k in range(9)]; pon(F, madera(90), a('b4', 3.9), .3, .4); [cartel(a('b6', x), p, .2) for x, p in ((1.35, -.4), (1.75, .4))]; [cartel(a('b6', x), p, .3) for x, p in ((7.4, -.3), (7.85, 0))]
pon(F, tono(300, 330, .32, 3) + tono(380, 418, .32, 3), a('b7', 1.3), .10, .4); pon(F, tono(300, 330, .5, 3) + tono(380, 418, .5, 3), a('b7', 1.7), .10, .4); pon(F, m.aire(.5, 1500, 9000), a('b7', 2.2), .2); [pon(F, m.campana(az.choice((84, 88, 91, 96)), .3, 12), a('b7', 2.3 + 1.6 * az.random()), .05, az.uniform(-.8, .8)) for _ in range(14)]
barrido(a('b8', .9), 1.6, .2); [pon(F, m.aire(.10, 700, 5000), a('b8', 1.9 + 2.6 * az.random()), .10, az.uniform(-.8, .8)) for _ in range(40)]; tics(a('b9', .2), a('b9', 1.9), 14, 26, .035); brillo(a('b9', 4.0), .10); [pop(a('b10', x), .14, f, p) for x, f, p in ((1.6, 392, -.5), (2.1, 440, .5), (2.9, 494, .5), (3.5, 587, -.5))]; pon(F, m.bum(60, 1.6, 2.6), a('b11', 2.2), .5); brillo(a('b11', 2.2), .10, (69, 76, 81)); tics(a('b11', 2.4), a('c1', .5), 3, 12)
# los anos
pon(F, m.aire(.5, 300, 2500), a('c1', 1.55), .2); pon(F, m.bum(52, 1, 4), a('c1', 2.05), .5); pon(F, madera(110), a('c1', 2.05), .3); [monedas(a('c2', .55 + .62 * j), 4, .045, .2) for j in range(7)]; [pon(F, tono(240, 200, .12, 18), a('c2', 1.0 + .62 * j), .09) for j in range(7)]; tics(a('c2', .8), a('c2', 5.4), 2, 3, .05); tics(a('c3', .0), a('c3', .6), 8, 12); brillo(a('c4', .7), .10, (74, 78, 81)); barrido(a('c5', .1), 1.6, .15); [cartel(a('c5', x + .5), p, .24) for x, p in ((1.9, .5), (2.4, .3), (2.9, .6), (4.2, -.5), (4.6, -.3))]; tics(a('c5', 5.2), a('c6', .9), 9, 14, .05); cartel(a('c6', 1.65), -.5, .36); tics(a('c6', 6.9 + 1.4), a('c7', 1), 8, 14, .05)
tics(a('c7', 1.3), a('c7', 2.8), 18, 26, .03); pon(F, tono(200, 150, .3, 9), a('c7', 6.4), .14); tics(a('c7', 7.5), a('c8', .9), 8, 12, .05); pon(F, m.aire(.4, 300, 2000), a('c8', 4.7), .16); pon(F, madera(85), a('c8', 5.0), .75); pon(F, m.bum(62, 1.1, 4), a('c8', 5.0), .55); pon(F, madera(95), a('c8', 5.42), .22); tics(a('c8', 8.4), a('c9', .6), 10, 14, .05); pon(F, tono(900, 900, .05, 60) + m.piedra(.05, 800), v('c10') + .1, .22); brillo(v('c10') + .15, .12, (72, 79, 84)); sube(a('c11', .1), .9, .16, 196, 330); sube(a('c11', 2.9), 1.7, .2, 220, 494); brillo(a('c11', 1.5), .08); barrido(a('c12', .4), 1.3, .14); sube(a('c12', 2.2), 5, .24, 98, 523); brillo(a('c12', 7.6), .13, (72, 76, 79, 84, 88))
def trueno(t, g=1.): pon(F, m.ruido(.12, 200, 5000) * np.exp(-T(.12) * 20), t, .3 * g); x = m.ruido(3.2, 30, 260) * np.exp(-T(3.2) * 1.3) * (1 + .5 * np.sin(T(3.2) * 13)); pon(F, x, t + .05, .5 * g)
[trueno(a(i, s), g) for i, s, g in (('c13', 1.05, 1.1), ('c13', 3.1, .6), ('c14', 2.2, .6), ('c14', 5, .5))]; ll = m.ruido(9, 900, 9000); capa(ll, a('c13', .3), a('c14', 10), .035, 1.5); pon(F, tono(440, 82, 1.5, 1.4), a('c13', 1.9), .16); [pon(F, m.piedra(.06, 420), a('c14', .9 + 1.6 * az.random()), .09, az.uniform(-.8, .8)) for _ in range(30)]; brillo(a('c14', 9.0), .09, (72, 76, 79)); tics(a('c14', 8.6), a('c14', 11.2), 5, 8, .05)
[pon(F, m.piedra(.07, 260 - 5 * k), a('c15', 1.7 + 4.6 * k / 26), .12) for k in range(26)]; pon(F, tono(220, 55, 4.2, .5), a('c15', 2.0), .10); derrumbe(a('c16', 1.25), 1.15); tics(a('c17', .1), a('c17', .85), 6, 3); [pon(F, m.eco(m.campana(57, 3.2, 1.2) + .6 * m.campana(64, 3.2, 1.5), 1.6, .3), a('c17', .95 + .0 + 1.5 * k), .20) for k in range(2)]
# resultados
[barrido(a(i, .1), 1.1, .12) for i in ('d1', 'd2', 'd3', 'd4', 'e10')]; [pop(a(i, s), .10, f) for i, s, f in (('d1', 2.9, 420), ('d1', 4.9, 380), ('d2', 2.2, 440), ('d2', 5.5, 380), ('d3', 2.1, 560), ('d3', 4.2, 620), ('d4', 3.0, 360), ('d4', 4.9, 320))]; [brillo(a('d5', 1 + .35 * k), .08, (74 + 3 * k, 81 + 3 * k)) for k in range(3)]; brillo(a('d5', 6.95), .15, (72, 76, 79, 84, 88)); pon(F, m.aire(.6, 1200, 9000), a('d5', 6.95), .2)
x = m.ruido(5.2, 400, 5000) * (1 + .8 * np.sin(2 * np.pi * np.cumsum(np.linspace(5, 22, int(5.2 * R))) / R)); capa(x, a('e1', .7), a('e1', 5.9), .06, .3); pon(F, m.bum(58, 1.4, 3), a('e1', 5.95), .34); [pop(a('e2', x), .09, f) for x, f in ((.2, 440), (1.2, 440), (2.4, 440), (3.7, 620), (5.5, 560))]; sube(a('e3', .4), 5, .15, 98, 330); [brillo(a('e4', .3 + .22 * k), .06, (76 + 2 * k,)) for k in range(6)]; [pon(F, tono(360 - 5 * k, 90, .4, 8), a('e5', .6 + 2.1 * k / 34), .055, -.8 + 1.6 * k / 34) for k in range(34)]; pon(F, m.aire(.3, 500, 4000), a('e6', 2.1), .2, .5); pon(F, madera(130), a('e6', 2.4), .3, .5); [pon(F, m.piedra(.04, 700), a(i, .5 + .018 * k), .05, -.5 + k % 10 / 10) for i in ('e7', 'e8') for k in range(100)]; brillo(a('e9', .15), .08, (72, 79)); brillo(a('e9', 3.15), .10, (74, 81, 86)); [pon(F, metal(92 + (k % 7), .2, 20), a('e11', 2.6 + .05 * k), .05, -.5) for k in range(31)]; pon(F, metal(84, .4, 12), a('e11', 7.2), .10, -.3); pon(F, metal(84, .4, 12), a('e11', 7.35), .10, -.3)
[pop(a('f1', .3 + .14 * g), .10, 400 + 60 * g) for g in range(4)]; [pon(F, tono(1900, 1500, .025, 80), a('f1', 1.85 + .055 * k + .02 * az.random()), .05) for k in range(24)]; pop(a('f2', .0), .10); pon(F, m.piedra(.04, 900), a('f2', 1.15), .22); brillo(a('f2', 1.2), .10, (79, 84)); sube(a('f2', 2.1), 1.4, .15, 147, 494); barrido(a('f3', .3), 1.3, .15); monedas(D - 1.6, 20, .03, 1.5)
m.voz('fortuna', [(c['id'], c['a']) for c in P['cues']]); m.escribe(sys.argv[1] if len(sys.argv) > 1 else 'out/money-town.wav', '/tmp/claude-0/s/660787725556/scratchpad/pista' if '--pistas' in sys.argv else None)
