"""SONIDO del video largo. python3 juegos/largo1/audio.py out/largo-01.wav   Una cancion por mundo (misma formula aprobada, otros instrumentos y acordes) y efectos que cuentan lo que pasa en cada nivel."""
import os, sys, numpy as np; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan, T as tt, R; from fondo import fondo, INSTRUMENTOS
q = lee_plan('largo1'); D, N, G, CA = q['duration'], q['NIVELES'], q['G'], q['CAMBIO'] + [q['duration']]; Z = Mezcla(D); F = Z.F; pon, cam, bum, aire, pie = Z.pon, Z.campana, Z.bum, Z.aire, Z.piedra; L = {n['n']: n for n in N}
# ---- canciones: museo (arpa y cuerdas), mar (marimba y flauta), observatorio (celesta y sintetizador), cumbre (orquesta con mas empuje)
LA = [(0, 69, .6), (.75, 72, .4), (1.5, 74, .6), (2.5, 72, .4), (3, 77, .8)]; RI = [(0, 74, .6), (.75, 77, .4), (1.5, 76, .6), (2.5, 74, .4), (3, 69, .8)]; GO = [(0, 77, .5), (.5, 76, .4), (1, 74, .6), (2, 72, .5), (3, 74, .9)]; ME = [(0, 65, .8), (1, 69, .4), (1.5, 72, .8), (2.5, 74, .4), (3, 72, .8)]
MU = [(['Dm', 'G', 'C', 'Dm', 'Bb', 'C', 'G', 'Dm'], {0: 0, 1: 48, 3: 46}, [LA, RI, GO], 2.31), (['C', 'G', 'Dm', 'Bb', 'C', 'As', 'Dm', 'G'], {0: 12, 1: 49, 3: 24, 2: 73}, [ME, LA, RI], 2.36), (['Dm', 'Bb', 'C', 'G', 'Dm', 'As', 'Bb', 'C'], {0: 8, 1: 50, 3: 11, 2: 42}, [RI, ME, GO], 2.40), (['Dm', 'C', 'Bb', 'C', 'Dm', 'G', 'Bb', 'As'], {0: 0, 1: 48, 3: 45, 2: 42}, [GO, LA, RI], 2.18)]
for i, (AC, ins, mot, comp) in enumerate(MU):
    a, b = CA[i], CA[i + 1]; ex = .9 if i < 3 else 0; d = b - a + ex; S = Mezcla(d, 11 + i); n = round(d / comp); C = (AC * 9)[:n - 1] + ['C']; M = {k: mot[(k // 4) % len(mot)] for k in range(3, n - 1, 5)}
    S.cancion(fondo(d, C, motivos=M, calma=set(range(2)) if i == 0 else set(), empuje=int(n * (.45 if i < 3 else .2)), semilla=4 + i), {**INSTRUMENTOS, **ins}); x = S.C; f = int(.9 * R)
    if i: x[:f] *= np.linspace(0, 1, f)[:, None] ** .5
    if i < 3: x[-f:] *= np.linspace(1, 0, f)[:, None] ** .5
    j = int(a * R); x = x[:len(Z.C) - j]; Z.C[j:j + len(x)] += x
# ---- comunes: llegada, placas, cuenta atras, respuesta y cambio de mundo
def tono(f0, f1, d, k=6): t = tt(d); return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / R) * np.exp(-t * k) * np.minimum(1, t * 200) * np.minimum(1, (d - t) * 40)
def ola(t, g=.34): pon(F, aire(1.1, 160, 2600), t - .55, g); pon(F, bum(52, .8, 6), t - .05, .5)
for a, _ in q['VISTAZOS'][1:]: pon(F, aire(.7, 250, 4200), a - .35, .26); pon(F, bum(60, .4, 10), a, .3)
for c in CA[1:-1]: ola(c)
pon(F, bum(50, 1.0, 5), .02, .7); [pon(F, cam(m, 1.6, 2.6), .02 + .05 * k, .10, (-1) ** k * .4) for k, m in enumerate((74, 81, 86))]; pon(F, bum(48, .8, 6), G['ya'], .75); [pon(F, cam(m, 1.0, 4), G['ya'] + .03 * k, .11) for k, m in enumerate((74, 81, 86, 90))]
for n in N:
    a, b = n['pi']; nd = round(b - a)
    if n['n'] > 1: pon(F, aire(1.1, 200, 2400), n['ini'], .16); pon(F, cam(81, .5, 9), n['ini'] + .7, .07); pon(F, cam(86, .6, 8), n['ini'] + .8, .07)
    for i in range(nd): u = nd - i <= 3; pon(F, cam(81 if u else 76, .22, 20), a + i, .10 if u else .055); pon(F, pie(.08, 300), a + i, .20 if u else .12)
    for i in range(len(n.get('op') or [])): t = n['voz'] + .9 + i * .16; pon(F, pie(.09, 420 + 90 * i), t + .15, .16, (i - 1) * .4); pon(F, cam(74 + 3 * i, .35, 13), t + .15, .045, (i - 1) * .4)
    r = n['rev'] + (.52 if n['n'] == 20 else .95 if n['n'] == 9 else 0); [pon(F, cam(m, 1.6, 2.7), r + .05 * i, .12, (-1) ** i * .4) for i, m in enumerate((74, 78, 81, 86, 90))]; pon(F, Z.eco(bum(48, .9, 5.5), 1.5, .3), r, .55)
    if n.get('pausa'): t = n['pausa'][0]; pon(F, bum(55, .6, 7), t + .1, .45); [pon(F, cam(m, 1.4, 3), t + .12 + .07 * i, .08) for i, m in enumerate((69, 74, 77, 81))]
# ---- cada juego
l = L[1]; pon(F, aire(.6, 200, 2200), l['ac'][1] - .75, .34); pon(F, bum(80, .4, 10), l['ac'][1] - .28, .35); pon(F, aire(.7, 200, 2600), l['pre'] + .4, .30); pon(F, cam(93, 2.2, 1.8), l['rev'], .10); pon(F, aire(.4, 2500, 9000), l['rev'], .12)
l = L[3]; [pon(F, cam(86 + (i * 5) % 12, .18, 24), l['voz'] + .55 + i * .035, .022, (i / 5 - 1) * .7) for i in range(11)]
l = L[4]; pon(F, aire(.7, 180, 2000), l['rev'], .40); [pon(F, pie(.06, 900 + 80 * i), l['rev'] + .35 + i * .07, .10, (-1) ** i * .3) for i in range(8)]
for k, dx, gr in ((5, 2, .20), (15, 2.5, .17)):
    l = L[k]
    for i, p in enumerate(l['pasos']): a, b, _ = p['p'][0]; d = p['b'] - p['a']; pon(F, aire(d * 1.05, 350, 2600), p['a'], gr, ((a + b) / 2 - dx) / 4); pon(F, pie(.06, 520 if k == 5 else 760), p['b'], .16 if k == 5 else .08, (b - dx) / 4)
l = L[5]; pon(F, cam(88, .8, 5), l['levanta'][0] + .15, .10); pon(F, bum(110, .25, 16), l['levanta'][1] + .35, .35)
l = L[7]
for i in range(3): pon(F, tono(500 + 90 * i, 900 + 90 * i, .22, 9), l['voz'] + 1.35 + .12 * i, .12)
for w in l['tandas']:
    for i in range(abs(w['q'])): t = w['a'] + i * .34 + (.62 if w['q'] > 0 else .1); pon(F, tono(420, 860, .24, 9) if w['q'] > 0 else tono(860, 400, .26, 9), t, .16, -.4 if w['q'] > 0 else .4)
[pon(F, cam(74 + (0, 2, 4, 7, 9)[i], .8, 5), l['rev'] + .35 + i * .22, .13, (i - 2) * .3) for i in range(5)]
l = L[8]; [pon(F, bum(62, .22, 16), l['rev'] + .15 + i * .28, .6) for i in range(3)]; [pon(F, bum(58, .2, 18), l['rev'] + 1.25 + i * .9 + s, .35) for i in range(2) for s in (0, .2)]
l = L[9]; pon(F, tono(320, 1300, 1.0, .6), l['rev'], .07); pon(F, pie(.16, 260), l['rev'] + .95, .35); [pon(F, cam(90 + (i * 7) % 11, .5, 9), l['rev'] + 1.0 + i * .06, .05, (-1) ** i * .3) for i in range(10)]
l = L[10]; pon(F, tono(150, 92, 2.6, .7) * (1 + .3 * np.sin(2 * np.pi * 5 * tt(2.6))), l['voz'] + .6, .13); pon(F, tono(95, 165, 2.0, 1), l['rev'] + .4, .16)
l = L[11]; [pon(F, Z.eco(cam((69, 72, 76, 79, 84)[w['k']], 1.3, 3.2), 1.4, .3), w['a'], .22, (w['k'] - 2) * .3) for w in l['luces']]; pon(F, Z.eco(cam(76, 1.6, 2.5), 1.4, .3), l['rev'] + .05, .16)
l = L[12]; pon(F, tono(180, 70, 1.2, 1.6), l['rev'], .22)
l = L[13]; [pon(F, cam((74, 76, 79, 81, 86)[i], .8, 6), l['rev'] + .05 + .2 * i, .10) for i in range(5)]
l = L[14]; pon(F, aire(1.8, 120, 900), l['rev'], .28)
l = L[15]; pon(F, cam(81, 1.4, 3), l['prende'][0], .13); pon(F, cam(76, .8, 5), l['prende'][1] - .3, .07)
l = L[17]; [pon(F, cam(69 + (0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19)[i], .5, 9), l['rev'] + .5 + .36 * i, .13) for i in range(12)]
l = L[18]; [(pon(F, bum(70 - 8 * i, .4, 9), l['voz'] + 1.1 + i * .15, .5, (i - 1) * .4), pon(F, pie(.12, 240), l['voz'] + 1.1 + i * .15, .22, (i - 1) * .4)) for i in range(3)]; pon(F, tono(300, 90, .7, 3), l['rev'], .22); pon(F, bum(42, 1.0, 5), l['rev'] + .16, .7)
l = L[19]; pon(F, aire(1.7, 140, 1500), l['ac'][1] - 1.35, .46); [pon(F, cam(76 + 5 * (i % 2), .4, 11), l['rev'] + .3 + .31 * i, .07) for i in range(4)]
t = L[20]['rev']; pon(F, tono(1900, 300, .42, .8), t + .1, .10); pon(F, aire(.6, 500, 6000), t, .30); pon(F, Z.eco(bum(38, 1.6, 3.2), 2.4, .5), t + .52, 1.0); pon(F, Z.eco(pie(.25, 1400), 1.8, .5), t + .52, .5); [pon(F, cam(m, 2.6, 1.5), t + .55 + .06 * i, .12, (-1) ** i * .5) for i, m in enumerate((62, 69, 74, 78, 81, 86, 90))]
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2, 'listo': .9}); Z.llamados([{'a': G['comenta'] + .7, 'vis': 'escribir', 'k': 1.25}, {'a': G['manda'] + .1, 'vis': 'compartir', 'k': 1.2}, {'a': G['sigue'] + .1, 'vis': 'seguir', 'k': 1.1}])
n = int(1.6 * R); fin = np.concatenate([np.ones(max(0, len(Z.C) - n)), np.linspace(1, 0, n) ** 1.3])[:, None]; Z.C *= fin; Z.F[:len(fin)] *= fin; Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
