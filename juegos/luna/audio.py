"""SONIDO. python3 juegos/luna/audio.py out/luna.wav   Cancion tranquila de concentracion, con piano electrico y cuerdas de espacio; efectos discretos mientras se sigue."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m = q['duration'], q['momentos']; Z = Mezcla(D); F = Z.F
ORB = [(0, 69, .9), (1, 74, .4), (1.5, 76, .9), (2.5, 74, .4), (3, 81, .9)]; VUELVE = [(0, 81, .9), (1, 79, .4), (1.5, 76, .9), (2.5, 77, .4), (3, 79, .9)]
C = ['Dm', 'Bb', 'C', 'Dm', 'Dm', 'G', 'Bb', 'C', 'Dm', 'C', 'G', 'Bb', 'C', 'Dm', 'Dm', 'Bb', 'G', 'Dm', 'C', 'C']
Z.cancion(fondo(D, C, motivos={3: ORB, 5: VUELVE, 7: ORB, 9: VUELVE, 11: ORB, 17: ORB}, calma={0, 1, 2, 14, 15, 16}, empuje=8), {**INSTRUMENTOS, 0: 4}, sube_desde=m['respuesta'])
Z.pon(F, Z.campana(81, 1.8, 2.6), .03, .16); Z.pon(F, Z.aire(1.0, 200, 1800), .0, .22); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .75); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .12)
# cada cambio de material: un brillo corto, siempre igual para las cuatro lunas (no da pistas)
for i, (t, _) in enumerate(q['MATS'][:-1]): Z.pon(F, Z.campana(74 + (0, 3, 7, 10, 12)[i % 5], .55, 8), t, .085, (-1) ** i * .3); Z.pon(F, Z.aire(.3, 900, 5000), t - .1, .07)
Z.pon(F, Z.aire(.9, 150, 1600), m['giro'] - .55, .45); Z.pon(F, Z.bum(38, 1.5, 3), m['giro'], .9); Z.pon(F, Z.aire(1.1, 200, 2600), m['giro'] + .3, .3); Z.pon(F, Z.aire(1.0, 300, 3200), m['rapido'] - .3, .35); Z.pon(F, Z.bum(44, .8, 6), m['rapido'], .5)
Z.pon(F, Z.bum(42, .9, 5), m['alto'], .85); [Z.pon(F, Z.piedra(.16, 110 + 14 * i), m['alto'] + 1.2 + .05 * i, .26, (i - 1.5) * .4) for i in range(4)]
for t, k in zip(q['NOMBRA'], (74, 76, 79, 81)): Z.pon(F, Z.campana(k, .35, 12), t, .07)
for i in range(3): Z.pon(F, Z.campana(69, .5, 8), m['cuenta'] + .8 * i, .22); Z.pon(F, Z.bum(60, .3, 14), m['cuenta'] + .8 * i, .4)
[Z.pon(F, Z.campana(k, 1.8, 2.2), m['respuesta'] + .06 * i, .14, (-1) ** i * .4) for i, k in enumerate((74, 78, 81, 86))]; Z.pon(F, Z.bum(44, 1.0, 5), m['respuesta'], .8); Z.pon(F, Z.aire(1.2, 300, 3000), D - 1.2, .2)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
