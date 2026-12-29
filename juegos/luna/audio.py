"""SONIDO. python3 juegos/luna/audio.py out/luna.wav   Cancion de espacio con pulso; todo golpe de la coreografia cae en el compas."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m, B = q['duration'], q['momentos'], q['B']; Z = Mezcla(D); F = Z.F
ORB = [(0, 69, .9), (1, 74, .4), (1.5, 76, .9), (2.5, 74, .4), (3, 81, .9)]; VUELVE = [(0, 81, .9), (1, 79, .4), (1.5, 76, .9), (2.5, 77, .4), (3, 79, .9)]
C = ['Dm', 'Bb', 'C', 'Dm', 'Dm', 'G', 'Bb', 'C', 'Dm', 'C', 'G', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'G', 'C']
Z.cancion(fondo(D, C, motivos={3: ORB, 5: VUELVE, 8: ORB, 9: VUELVE, 11: ORB, 13: VUELVE, 18: ORB}, calma={0, 1, 2, 14, 15, 16}, empuje=4), {**INSTRUMENTOS, 0: 4}, sube_desde=m['respuesta'])
def sube(d, a, b): t = tt(d); u = t / d; return (np.sin(2 * np.pi * np.cumsum(a * (b / a) ** u) / R) * .5 + Z.ruido(d, 300, 5000) * .5) * u ** 2.2   # algo que se carga hasta el golpe
def cae(d, a, b): t = tt(d); return np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (t / d)) / R) * np.exp(-t * 2.4 / d) * np.minimum(1, t * 300)
Z.pon(F, Z.campana(81, 1.8, 2.6), .03, .16); Z.pon(F, Z.aire(1.0, 200, 1800), .0, .22); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .75); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .12); Z.pon(F, Z.bum(46, .9, 5), m['iguales'], .6)
# cambio de material: brillo corto, igual para las cuatro (no da pistas)
for i, (t, _) in enumerate(q['MATS'][:-1]): Z.pon(F, Z.campana(74 + (0, 3, 7, 10, 12)[i % 5], .5, 9), t, .075, (-1) ** i * .3)
for i, (t, x, _) in enumerate(q['REBOTES']): Z.pon(F, Z.bum(58 + 3 * (i % 3), .55, 8), t, .8, x * .35); Z.pon(F, Z.piedra(.22, 120), t, .32, x * .35); Z.pon(F, Z.aire(.5, 500, 4500), t, .16, x * .35)
Z.pon(F, sube(1.0, 90, 420), m['vuelta'] - 1.0, .30); Z.pon(F, Z.aire(1.5, 120, 1500), m['vuelta'] - .1, .55); Z.pon(F, cae(1.1, 320, 70), m['vuelta'], .28); Z.pon(F, Z.bum(40, 1.4, 3.2), m['estalla'], 1.0); Z.pon(F, Z.aire(.8, 600, 7000), m['estalla'] - .05, .3)
for i, t in enumerate(q['SALTOS']): Z.pon(F, Z.aire(.34, 500, 5200), t - .17, .24, (-1) ** i * .5)
Z.pon(F, sube(1.9, 60, 700), m['agujero'] - 1.9, .42); Z.pon(F, Z.eco(Z.bum(33, 2.2, 1.8), 2.4, .4), m['agujero'], 1.25); Z.pon(F, cae(1.8, 260, 32), m['agujero'], .42); Z.pon(F, Z.aire(1.4, 150, 5000), m['agujero'] - .1, .4)
for i in range(4): Z.pon(F, Z.aire(.6, 300, 3600), m['roza'] + i * B / 4, .24, (-1) ** i * .7)
Z.pon(F, Z.bum(40, 1.3, 3.5), m['alto'], 1.1); Z.pon(F, cae(.7, 500, 90), m['alto'], .25); Z.pon(F, Z.aire(1.2, 150, 1500), m['alto'] + .1, .4); [Z.pon(F, Z.piedra(.16, 110 + 14 * i), m['alto'] + 1.0 + .06 * i, .26, (i - 1.5) * .4) for i in range(4)]
for t, k in zip(q['NOMBRA'], (74, 76, 79, 81)): Z.pon(F, Z.campana(k, .35, 12), t, .08)
Z.pon(F, Z.campana(93, .3, 12), m['comenta'] + .12, .14); Z.pon(F, Z.aire(.25, 900, 6000), m['comenta'] + .05, .14)   # aparece la barra del comentario
for i in range(3): Z.pon(F, Z.campana(69, .5, 8), m['cuenta'] + q['PASO3'] * i, .22); Z.pon(F, Z.bum(60, .3, 14), m['cuenta'] + q['PASO3'] * i, .4)
Z.pon(F, sube(.8, 200, 900), m['respuesta'] - .8, .16); [Z.pon(F, Z.campana(k, 1.8, 2.2), m['respuesta'] + .06 * i, .14, (-1) ** i * .4) for i, k in enumerate((74, 78, 81, 86))]; Z.pon(F, Z.bum(44, 1.0, 5), m['respuesta'], .9); Z.pon(F, Z.aire(1.2, 300, 3000), D - 1.2, .2)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9, 'alto3': 1.25}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
