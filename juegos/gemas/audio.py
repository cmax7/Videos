"""SONIDO. python3 juegos/gemas/audio.py out/gemas.wav   Cancion de concentracion, curiosa y brillante; cristal al llegar cada tablero, reloj en los ultimos segundos y un acorde que sube en cada ronda."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m, B = q['duration'], q['momentos'], q['B']; Z = Mezcla(D); F = Z.F; RO = q['RONDAS']
GE = [(0, 81, .5), (.5, 86, .5), (1.5, 84, .6), (2.5, 81, .5), (3, 79, .8)]; MA = [(0, 74, .5), (1, 77, .5), (1.5, 81, .8), (3, 82, .5), (3.5, 81, .5)]
C = ['Dm', 'Bb', 'C', 'Dm', 'Bb', 'C', 'G', 'Dm', 'C', 'Dm', 'G', 'Bb', 'C', 'Dm', 'Bb', 'C', 'Dm', 'G', 'C']
Z.cancion(fondo(D, C, motivos={2: GE, 4: MA, 6: GE, 8: MA, 10: GE, 12: MA, 16: GE}, calma={0, 1, 9, 15, 16}, empuje=9), {**INSTRUMENTOS, 0: 11, 3: 46}, sube_desde=m['comenta'])
def sube(d, a, b): t = tt(d); u = t / d; return (np.sin(2 * np.pi * np.cumsum(a * (b / a) ** u) / R) * .5 + Z.ruido(d, 300, 6000) * .5) * u ** 2.2
def baja(d, a, b): t = tt(d); return np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (t / d)) / R) * np.exp(-t * 2.2 / d) * np.minimum(1, t * 300)
Z.pon(F, Z.campana(86, 1.8, 2.4), .02, .16); Z.pon(F, Z.campana(81, 1.8, 2.4), .10, .10); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .7); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .12)
for i, r in enumerate(RO):
    n = r['c'] * r['f']; Z.pon(F, Z.aire(.62, 400, 5200), r['a'] - .55, .30)
    for k in range(min(16, n)): Z.pon(F, Z.campana(86 + (0, 3, 7, 10, 12, 15)[(k * 5 + i) % 6], .5, 9), r['a'] - .30 + .024 * k, .030, (-1) ** k * .5)   # tintineo al llegar
    for k in range(6): Z.pon(F, Z.campana(98 if k % 2 else 93, .07, 60), r['b'] - 1.5 + .25 * k, .07 + .012 * k)   # reloj al final
    Z.pon(F, sube(.7, 220, 900), r['b'] - .7, .10); Z.pon(F, Z.bum(50, .7, 6), r['b'], .62)
    for j, k in enumerate((0, 4, 7, 12)): Z.pon(F, Z.campana(72 + 2 * i + k, 1.5, 2.6), r['b'] + .05 * j, .12, (-1) ** j * .4)
    Z.pon(F, Z.ruido(.5, 3000, 12000) * np.exp(-tt(.5) * 9), r['b'], .10); Z.pon(F, Z.aire(.5, 300, 3600), r['fin'] - .05, .22)
a = m['abre']; Z.pon(F, sube(1.0, 50, 300), a - .9, .30); Z.pon(F, Z.eco(Z.bum(35, 1.8, 2.2), 2.2, .4), a + .1, 1.0); Z.pon(F, Z.eco(Z.ruido(1.2, 120, 1800) * np.exp(-tt(1.2) * 3.2), 1.8, .3), a + .08, .34); [Z.pon(F, Z.campana(k, 2.2, 1.7), a + .35 + .09 * i, .09, (-1) ** i * .5) for i, k in enumerate((74, 79, 83, 86, 91))]
f = RO[-1]['fin']; [Z.pon(F, Z.campana(k, .9, 5), f + .16 + .13 * i, .13, (i - 2) * .3) for i, k in enumerate((74, 78, 81, 86, 90))]; Z.pon(F, Z.aire(.9, 300, 5000), D - .85, .3)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
