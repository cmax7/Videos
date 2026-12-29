"""SONIDO. python3 juegos/luna/audio.py out/luna.wav   Cancion de espacio con pulso; el juego de los vasos con lunas."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m, B = q['duration'], q['momentos'], q['B']; Z = Mezcla(D); F = Z.F
ORB = [(0, 69, .9), (1, 74, .4), (1.5, 76, .9), (2.5, 74, .4), (3, 81, .9)]; VUELVE = [(0, 81, .9), (1, 79, .4), (1.5, 76, .9), (2.5, 77, .4), (3, 79, .9)]
C = ['Dm', 'Bb', 'C', 'Dm', 'Dm', 'G', 'Bb', 'C', 'Dm', 'C', 'G', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'C', 'Dm']
Z.cancion(fondo(D, C, motivos={3: ORB, 5: VUELVE, 8: ORB, 10: VUELVE, 13: ORB}, calma={0, 1, 2, 15, 16}, empuje=4), {**INSTRUMENTOS, 0: 4}, sube_desde=m['respuesta'])
def sube(d, a, b): t = tt(d); u = t / d; return (np.sin(2 * np.pi * np.cumsum(a * (b / a) ** u) / R) * .5 + Z.ruido(d, 300, 5000) * .5) * u ** 2.2   # algo que se carga hasta el golpe
def cae(d, a, b): t = tt(d); return np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (t / d)) / R) * np.exp(-t * 2.4 / d) * np.minimum(1, t * 300)
Z.pon(F, Z.campana(81, 1.8, 2.6), .03, .16); Z.pon(F, Z.aire(1.0, 200, 1800), .0, .22); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .75); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .12); Z.pon(F, Z.bum(46, .9, 5), m['iguales'], .6)
# cambio de material: brillo corto, igual para las cuatro (no da pistas)
for i, (t, _) in enumerate(q['MATS'][:-1]): Z.pon(F, Z.campana(74 + (0, 3, 7, 10, 12)[i % 5], .5, 9), t, .075, (-1) ** i * .3)
# cada cambio de lugar suena como un cuerpo que pasa; mas grave y ancho cuando rodean el planeta
for e in q['pasos']:
    t, d, f = e['t'], e['d'], e['f']
    if t < 0: continue
    p = max(-.7, min(.7, e['x'] * .35)); Z.pon(F, Z.aire(d * 1.05, *{'par': (420, 4200), 'honda': (200, 2600), 'salto': (300, 3400)}[f]), t, {'par': .15, 'honda': .24, 'salto': .20}[f], p); Z.pon(F, Z.bum(62, .28, 13), t + d - .05, .20, p)
for k, w in ((0, -.5), (1, .5)): Z.pon(F, Z.aire(1.6, 200, 3800), m['llegan'] - .5 + .15 * k, .42, w)
Z.pon(F, Z.bum(44, 1.0, 5), m['llegan'] + 1.3, .8); Z.pon(F, sube(1.6, 60, 300), m['inclina'] - 1.2, .22); Z.pon(F, Z.aire(3.4, 90, 900), m['inclina'], .55); Z.pon(F, Z.eco(Z.bum(38, 1.5, 2.8), 2.2, .35), m['inclina'], .8)
Z.pon(F, sube(1.3, 70, 260), m['eclipse'] - 1.2, .26); Z.pon(F, cae(1.8, 180, 45), m['eclipse'] - .1, .38); Z.pon(F, Z.eco(Z.bum(36, 1.6, 2.6), 2.2, .35), m['eclipse'], .85); [Z.pon(F, Z.campana(k, 2.4, 1.6), m['luz'] - .1 + .09 * i, .10) for i, k in enumerate((69, 74, 81))]
Z.pon(F, Z.eco(Z.bum(35, 1.8, 2.2), 2.2, .35), m['luz'], 1.0)
Z.pon(F, Z.bum(40, 1.3, 3.5), m['alto'], 1.1); Z.pon(F, cae(.7, 500, 90), m['alto'], .25); Z.pon(F, Z.aire(1.2, 150, 1500), m['alto'] + .1, .4)
for i in range(3): Z.pon(F, Z.campana(69, .5, 8), m['cuenta'] + q['PASO3'] * i, .22); Z.pon(F, Z.bum(60, .3, 14), m['cuenta'] + q['PASO3'] * i, .4)
Z.pon(F, sube(.8, 200, 900), m['respuesta'] - .8, .16); [Z.pon(F, Z.campana(k, 1.8, 2.2), m['respuesta'] + .06 * i, .14, (-1) ** i * .4) for i, k in enumerate((74, 78, 81, 86))]; Z.pon(F, Z.bum(44, 1.0, 5), m['respuesta'], .9); Z.pon(F, Z.aire(1.2, 300, 3000), D - 1.2, .2)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9, 'alto3': 1.25}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
