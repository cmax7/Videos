"""SONIDO. python3 juegos/agua/audio.py out/agua.wav   Cancion de tarde al sol; el agua corre, llena los vasos (el tono sube con el nivel) y cae de piso en piso."""
import os, sys, numpy as np, scipy.signal as sg; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan(os.path.basename(A)); D, m = q['duration'], q['momentos']; Z = Mezcla(D); F = Z.F; RE, VEL = q['REDES'], q['VEL']; pan = lambda x: float(np.clip(x / 7, -.6, .6)); pasa = lambda v: v is not None and v < 1e6   # lo que nunca recibe agua llega como null
LA = [(0, 69, .6), (.75, 72, .4), (1.5, 74, .6), (2.5, 72, .4), (3, 77, .8)]; RI = [(0, 74, .6), (.75, 77, .4), (1.5, 76, .6), (2.5, 74, .4), (3, 69, .8)]; GO = [(0, 77, .5), (.5, 76, .4), (1, 74, .6), (2, 72, .5), (3, 74, .9)]
n = round(D / 2.31); C = (['Dm', 'G', 'C', 'Dm', 'Bb', 'C', 'G', 'Dm'] * 4)[:n - 1] + ['C']; g3 = int(m['giro'] / (D / n))
Z.cancion(fondo(D, C, motivos={3: LA, 6: RI, 9: LA, g3: GO, g3 + 2: LA, n - 3: GO}, calma={0, 1, 2}, empuje=g3), {**INSTRUMENTOS, 0: 11, 1: 24, 3: 46}, sube_desde=m['comenta'])
def corre(d, semilla=0.):   # agua dentro de un tubo: rumor con burbujas
    x = Z.ruido(d, 350, 2600) * .55; t = tt(d); r = np.random.default_rng(int(semilla * 97) + 5)
    for _ in range(int(d * 26)): f = r.uniform(420, 1500); k = tt(.06); y = np.sin(2 * np.pi * (f * k + f * 3.2 * k * k)) * np.exp(-k * 55) * r.uniform(.15, .5); a = int(r.uniform(0, max(.01, d - .07)) * R); x[a:a + len(y)] += y[:len(x) - a]
    return x * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .12)
def llena(d): t = tt(d); f = 330 * (3.4 ** (t / d)); return (np.sin(2 * np.pi * np.cumsum(f) / R) * .20 + sg.sosfilt(sg.butter(2, [250, 5200], 'band', fs=R, output='sos'), Z.az.normal(size=len(t))) * .10) * (.75 + .25 * np.sin(2 * np.pi * 11 * t)) * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .05)   # el tono sube a medida que se llena
def cae(d): return Z.ruido(d, 180, 5200) * np.sin(np.pi * tt(d) / d).clip(0) ** .7
for r in RE:
    k, ab, ll, vs = r['k'], max(0., r['abre']), r['lleno'], r['vasos']
    if k:   # la llave: tension, giro y golpe de agua
        for i in range(5): Z.pon(F, Z.campana(76 if i < 2 else 81, .22, 20), ab - 5 + i, (.055, .07, .10, .10, .10)[i]); Z.pon(F, Z.piedra(.08, 300), ab - 5 + i, (.12, .15, .20, .20, .20)[i])
        for i in range(9): Z.pon(F, Z.piedra(.05, 900 + 60 * i), ab - .30 + i * .045, .07)
        Z.pon(F, Z.bum(58, .7, 7), ab, .6); Z.pon(F, Z.aire(.5, 200, 4000), ab - .05, .30)
    for b in r['tubos']:
        if not pasa(b['ini']): continue
        a0 = max(0., b['ini']); p = pan(b['p'][-1][0]); f = b['ini'] + (b.get('tapon') or b['largo']) / VEL; hasta = f if b.get('tapon') else ll + .1; Z.pon(F, corre(max(.25, hasta - a0), b['largo']), a0, .085, p)
        if b.get('tapon'): Z.pon(F, Z.bum(120, .22, 18), f, .30, p); Z.pon(F, Z.piedra(.08, 240), f, .16, p)
    if k:   # los vasos entran saltando y las uniones suenan al llegar el agua
        for i in range(len(vs)): Z.pon(F, Z.campana((74, 76, 79, 81, 84)[i], .45, 11), r['ini'] + (.50 if k > 1 else .14) + i * .075 + .34, .055, pan(vs[i]['x'])); Z.pon(F, Z.piedra(.05, 1500 + 120 * i), r['ini'] + (.50 if k > 1 else .14) + i * .075 + .34, .05, pan(vs[i]['x']))
    for i, v in enumerate(vs):
        if pasa(v['llega']) and ll - v['llega'] > .15: Z.pon(F, llena(ll - v['llega'] + .05) * (1 if i + 1 == r['gana'] else .35), v['llega'], .55, pan(v['x']))
    if k:
        for i, h in enumerate((74, 78, 81, 86, 90)): Z.pon(F, Z.campana(h + (0, 0, 2, 5)[k], 1.5, 2.8), ll + .05 * i, .12, (-1) ** i * .4)
        Z.pon(F, Z.eco(Z.bum(46, 1.0, 5), 1.6, .3), ll, .6); Z.pon(F, cae(.5), ll, .16)
    else: Z.pon(F, Z.campana(86, 1.0, 5), ll, .09)
    v0 = r['vuelca']; Z.pon(F, Z.piedra(.12, 520), v0 + .05, .14); Z.pon(F, cae(min(1.5, D - v0 - .24)), v0 + .22, .30); Z.pon(F, Z.aire(1.2, 120, 1800), v0 + .15, .34)
    if v0 + 2 < D: Z.pon(F, cae(.9), v0 + 1.05, .26); Z.pon(F, Z.bum(70, .5, 9), v0 + 1.08, .45)
Z.pon(F, Z.campana(81, 1.4, 3), .03, .09); Z.pon(F, Z.bum(48, .8, 6), m['ya'], .7); Z.pon(F, Z.campana(86, .8, 5), m['ya'], .11)
s = m['giro'] - .4; Z.pon(F, Z.aire(3.0, 160, 1500), s, .30); [Z.pon(F, Z.campana(h, 2.2, 1.8), s + .3 + .1 * i, .09, (-1) ** i * .5) for i, h in enumerate((69, 74, 76, 81, 86))]
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
