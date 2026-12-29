"""SONIDO. python3 juegos/faroles/audio.py out/faroles.wav   Cancion tranquila de lago. Cada farol tiene su nota, siempre la misma: la melodia tambien ayuda a recordar."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m = q['duration'], q['momentos']; Z = Mezcla(D); F = Z.F; RO = q['RONDAS']; NOTA = [81, 84, 86, 74, 76, 79, 67, 69, 72]   # de arriba a abajo, mas grave
LA = [(0, 69, .8), (1.5, 72, .5), (2, 74, 1.0), (3.5, 72, .4)]; GO = [(0, 77, .8), (1.5, 74, .5), (2.5, 72, .5), (3, 69, .9)]
n = round(D / 2.35); C = (['Dm', 'C', 'Bb', 'C', 'Dm', 'G', 'Bb', 'C'] * 4)[:n - 1] + ['C']; ab = int(m['sube'] / (D / n))
Z.cancion(fondo(D, C, motivos={2: LA, ab: GO, ab + 4: LA, n - 4: GO}, calma={i for i in range(n) if i < ab}, empuje=ab), {**INSTRUMENTOS, 0: 46, 1: 49, 3: 107}, sube_desde=m['comenta'])
def koto(k, d=1.5): t = tt(d); f = 440 * 2 ** ((k - 69) / 12); return sum(np.sin(2 * np.pi * f * h * t * (1 + .0004 * h * h)) * np.exp(-t * (2.2 + 1.5 * h)) / h ** 1.1 for h in range(1, 8)) * np.minimum(1, t * 900) * .6
def sube(d, a, b): t = tt(d); u = t / d; return (np.sin(2 * np.pi * np.cumsum(a * (b / a) ** u) / R) * .4 + Z.ruido(d, 250, 5000) * .6) * u ** 2
for l in q['LUCES']:
    p = (l['c'] % 3 - 1) * .5; k = NOTA[l['c']]
    if l['ty'] == 0: Z.pon(F, Z.campana(k, 1.5, 2.8), l['a'], .20, p); Z.pon(F, Z.aire(.22, 700, 5000), l['a'] - .03, .05, p)
    else: Z.pon(F, koto(k), l['a'], .26, p); Z.pon(F, koto(k - 12), l['a'], .12, p); Z.pon(F, Z.bum(62, .22, 14), l['a'], .22)
for i, r in enumerate(RO):
    Z.pon(F, Z.campana(93, .5, 9), r['turno'] + .02, .08); Z.pon(F, Z.campana(98, .5, 9), r['turno'] + .10, .08); Z.pon(F, Z.bum(52, .5, 8), r['turno'], .40)
    for x in range(2): Z.pon(F, Z.piedra(.09, 420), r['turno'] + .02 + .31 * x, .12)   # pulso para entrar a tiempo
    for j, k in enumerate((0, 4, 7, 12)): Z.pon(F, Z.campana(74 + (0, 2, 5, 7)[i] + k, 1.4, 3), r['fin'] + .045 * j, .09, (-1) ** j * .4)
Z.pon(F, Z.campana(81, 1.8, 2.2), .02, .10); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .6); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .11)
s = m['sube']; Z.pon(F, sube(1.5, 60, 500), s - .15, .20); Z.pon(F, Z.aire(3.2, 200, 3600), s, .50); Z.pon(F, Z.eco(Z.bum(40, 1.5, 2.8), 2.2, .35), s + .15, .75); [Z.pon(F, koto(k, 2.0), s + .30 + .11 * i, .13, (-1) ** i * .5) for i, k in enumerate((62, 69, 74, 76, 81, 84, 86, 93))]
a = m['alto']; Z.pon(F, Z.eco(Z.bum(44, 1.2, 4), 2, .3), a, .7); [Z.pon(F, Z.campana(k, 1.8, 2), a + .06 * i, .11, (-1) ** i * .5) for i, k in enumerate((74, 78, 81, 86, 90, 93))]; Z.pon(F, Z.aire(2.4, 200, 3000), m['baja'], .30)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
