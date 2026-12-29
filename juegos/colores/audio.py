"""SONIDO. python3 juegos/colores/audio.py out/colores.wav   Cancion con pulso firme (125 por minuto): cada palabra cae en un golpe. El sonido es igual para todas: no da pistas."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m, B = q['duration'], q['momentos'], q['B']; P = B / 4; Z = Mezcla(D); F = Z.F; FIN = m['alto']
RI = [(0, 74, .4), (.75, 74, .3), (1.5, 77, .5), (2.5, 76, .3), (3, 74, .5)]; RE = [(0, 81, .6), (1, 79, .3), (1.5, 77, .5), (2.5, 74, .3), (3, 76, .7)]
C = ['Dm', 'Bb', 'C', 'Dm', 'Dm', 'Bb', 'C', 'Dm', 'G', 'Bb', 'C', 'Dm', 'Dm', 'C', 'Bb', 'C', 'Dm', 'G', 'Dm', 'Bb', 'C', 'Dm', 'C']
Z.cancion(fondo(D, C, motivos={3: RI, 5: RE, 7: RI, 9: RE, 12: RI, 14: RE, 16: RI, 19: RE}, calma={0, 1, 11, 18}, empuje=3), {**INSTRUMENTOS, 0: 4, 3: 28}, sube_desde=m['comenta'])
def baja(d, a, b): t = tt(d); return np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (t / d)) / R) * np.exp(-t * 2.2 / d) * np.minimum(1, t * 300)
def sube(d, a, b): t = tt(d); u = t / d; return (np.sin(2 * np.pi * np.cumsum(a * (b / a) ** u) / R) * .5 + Z.ruido(d, 300, 6000) * .5) * u ** 2.2
# bateria suave desde el "ya" hasta el final del juego
x = 3 * B
while x < FIN - .01:
    k = round((x - 3 * B) / (P / 2)); quieto = m['regla'] - .2 < x < 12 * B - P
    if k % 2 == 0 and not quieto: Z.pon(F, Z.bum(54, .24, 13), x, .30)
    if k % 4 == 2 and not quieto: Z.pon(F, Z.ruido(.13, 900, 7000) * np.exp(-tt(.13) * 34), x, .16)
    if not quieto: Z.pon(F, Z.ruido(.04, 6000, 14000) * np.exp(-tt(.04) * 90), x, .05 if k % 2 == 0 else .085)
    x += P / 2
def cae_letra(g): return Z.bum(66, .30, 11) * g
for i, p in enumerate(q['PALABRAS']):
    t = p['t']; Z.pon(F, cae_letra(1), t, .62); Z.pon(F, Z.piedra(.13, 210), t, .20); Z.pon(F, Z.ruido(.34, 350, 2600) * np.exp(-tt(.34) * 13), t + .015, .17, (-1) ** i * .3); Z.pon(F, Z.aire(.26, 500, 4200), t - .22, .12)
    if i: Z.pon(F, Z.campana(90, .16, 26), t + .60 * (p['fin'] - t), .035)
Z.pon(F, baja(1.0, 420, 40), m['apaga'] - .05, .42); Z.pon(F, Z.eco(Z.bum(38, 1.2, 3.4), 1.8, .35), m['apaga'], .8); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .7); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .12); Z.pon(F, sube(.9, 90, 700), 7 * B - .95, .20)
ult = 1
for p in q['PALABRAS']:   # interruptor cada vez que cambia la luz
    if p['luz'] != ult and p['t'] > 11.9 * B: Z.pon(F, Z.ruido(.05, 1500, 8000) * np.exp(-tt(.05) * 80), p['t'] - .12, .30); Z.pon(F, baja(.30, 520, 120) if not p['luz'] else sube(.16, 300, 900), p['t'] - .12, .10)
    ult = p['luz']
[Z.pon(F, Z.campana(k, 1.4, 2.6), FIN + .05 + .07 * i, .13, (-1) ** i * .4) for i, k in enumerate((74, 78, 81, 86))]
for i in range(5): Z.pon(F, Z.bum(60 + 4 * i, .26, 12), FIN + .30 + .16 * i, .5); Z.pon(F, Z.campana(74 + (0, 4, 7, 9, 12)[i], .6, 7), FIN + .30 + .16 * i, .09)
Z.pon(F, Z.aire(.7, 300, 5000), D - .62, .3)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
