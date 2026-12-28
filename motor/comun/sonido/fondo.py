"""Cancion de fondo como la de un videojuego (la formula aprobada en el templo): desafiante, dinamica y con pulso; nunca triste, ni apurada, ni de caja de musica.
Mandan un ritmo de piano medio, cuerdas cortas y tambor de mano, con motivos cortos que terminan subiendo. Cambiar acordes, motivos e instrumentos en cada video para que cada uno tenga su cancion."""
import random
ACORDES = {'Dm': (38, 45, 50, 57, 62), 'G': (43, 50, 55, 59, 62), 'C': (36, 43, 48, 55, 60), 'Bb': (34, 41, 46, 53, 58), 'As': (33, 45, 50, 57, 62)}
INSTRUMENTOS = {0: 0, 1: 48, 2: 42, 3: 45, 4: 116, 5: 117}   # piano, cuerdas, violonchelo, cuerdas pellizcadas, tambores (canal 9: percusion)
SUBE = [(0, 62, .4), (.5, 62, .4), (1, 69, .7), (2, 67, .4), (2.5, 69, .4), (3, 72, .8)]; RETA = [(0, 74, 1.2), (1.5, 72, .4), (2, 69, .4), (2.5, 72, .4), (3, 74, .8)]
def fondo(D, compases, acordes=ACORDES, motivos={}, calma=(), empuje=None, semilla=4):
    """D: duracion del video. compases: lista de nombres de acorde (compases de 4 tiempos que llenan justo D; conviene 95 a 115 pulsos por minuto). motivos: {compas: [(tiempo, tono, dura)]}. calma: compases donde se habla o se memoriza. empuje: compas desde el que sube la energia."""
    n_ = len(compases); B = D / n_; P = B / 4; ppm = 60 / P; print(f"{'OK   ' if 92 <= ppm <= 118 else 'MIRAR'} cancion de fondo: {n_} compases, {ppm:.0f} pulsos por minuto"); az = random.Random(semilla); E = []; empuje = n_ if empuje is None else empuje
    def n(c, m, t, d, v): E.append((max(0, t + az.uniform(-.004, .006) * (c == 0)), c, m, d, int(v + az.uniform(-3, 3))))
    for vuelta in (0, 1):   # dos veces seguidas: la mezcla usa la segunda
        for i, c in enumerate(compases):
            t = (i + n_ * vuelta) * B; a = acordes[c]; cal = i in calma; f = 5 * (i >= empuje)
            for e in range(8):   # acentos 3+3+2: empuja sin correr
                x = t + e * P / 2; ac = e in (0, 3, 6)
                if ac: [n(0, m, x, P * .55, 70 + f) for m in (a[1], a[2], a[3])]; n(0, a[0], x, P * .7, 72 + f)
                else: n(0, a[2], x, P * .32, 50 + f)
                n(2, a[2] + (7 if e == 3 else 0), x, P * .30, (66 if ac else 48) + f); n(3, a[2] + 12 * (e % 2), x, P * .3, 52 if ac else 38)
                if ac: n(1, a[3], x, P * .35, 46 + f)
            for b, m, v in ((0, 45, 62), (1.5, 50, 46), (2, 57, 38), (3, 50, 52), (3.5, 57, 34)): n(4, m, t + b * P, P * .4, v - 8 * cal + f)
            for e in range(16): n(9, 82, t + e * P / 4, P * .1, (58 if e % 4 == 2 else 44 if e % 2 == 0 else 32) - 12 * cal)
            for b, m, v in ((0, 41, 88), (.75, 41, 58), (1.5, 43, 76), (2.5, 41, 72), (3, 45, 70), (3.5, 43, 64)): n(9, m, t + b * P, P * .3, v - 22 * cal + f)
            if not cal: [n(9, 37, t + b * P, P * .2, 60 + f) for b in (1, 3)]; [n(1, (a[2], a[3], a[2], a[4])[e % 4], t + e * P / 4, P * .17, (62 if e % 4 == 0 else 44) + f) for e in range(16)]
            if i >= empuje: [n(9, m, t + b * P, P * .3, v) for b, m, v in ((0, 36, 92), (1, 36, 60), (2, 36, 86), (3, 36, 60), (2, 54, 58))]
            if i % 4 == 3: [n(5, 55 - 3 * k, t + (3 + k * .25) * P, P * .2, 34 + 6 * k) for k in range(4)]
            for b, m, d in motivos.get(i, ()): n(0, m, t + b * P, d * P, 76 + f); n(0, m - 12, t + b * P, d * P, 66 + f); n(1, m, t + b * P, d * P * .8, 44)
    return E
