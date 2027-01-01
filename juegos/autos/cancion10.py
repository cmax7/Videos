"""Musica de autos-10: banda de accion con ritmo desde el segundo cero (pedido del viernes 1: "empieza muy epica, como medieval; que tenga ritmo, que uno se sienta motivado, energico"). Bateria, bajo con pua, guitarra apagada y piano; las cuerdas de accion quedan de apoyo. Sin timbales, tambores de guerra, trompas, cencerro ni sintetizador solista.
python3 juegos/autos/cancion10.py out/autos-10-musica.wav   (usa out/plan-autos-10.json)"""
import json, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '..', '..'); P = json.load(open(os.path.join(RZ, 'out', 'plan-autos-10.json')))
TR = [(s, k) for s in P['segs'] for k in range(round(s['bars'] * 2))]; TEMPO = [s['bpm'] * 2 for s, _ in TR]   # cada "compas" del motor es aqui medio compas: 2 tiempos, 8 semicorcheas
exec(open(os.path.join(RZ, 'motor', 'comun', 'sonido', 'clasica.py')).read())
EXTRA = {'kit': (128, 16, 0, .98, 0, 0), 'plati': (128, 16, 0, .75, .12, 0), 'baj': (0, 34, .0, 1.25, 0, 0), 'guit': (0, 28, .0, .88, -.55, 0), 'guit2': (0, 28, .012, .88, .55, 0), 'rocas': (0, 29, .01, .55, .3, 0), 'piano': (0, 0, .0, 1.3, -.15, 0)}
mixn = {s['idx']: i + 1 for i, s in enumerate([s for s in P['segs'] if s['fase'] == 'mix'])}   # 1 ciudad, 2 tunel, 3 costa (nivel 2), 4 tormenta (nivel 3)
DM, SB, FA, DO = (38, 50, (62, 65, 69)), (34, 46, (62, 65, 70)), (41, 41, (60, 65, 69)), (36, 48, (60, 64, 67))   # bajo, guitarra, piano
VUELTA = (DM, SB, FA, DO)   # re menor, si bemol, fa, do: empuja y levanta el animo
GAN = {0: ((0, 69, 3), (3, 69, 3), (6, 67, 2)), 1: ((0, 65, 3), (3, 67, 5)), 2: ((0, 70, 3), (3, 69, 3), (6, 65, 2)), 3: ((0, 62, 7),), 4: ((0, 69, 3), (3, 72, 3), (6, 69, 2)), 5: ((0, 67, 3), (3, 65, 5)), 6: ((0, 67, 3), (3, 67, 3), (6, 69, 2)), 7: ((0, 64, 3), (3, 67, 5))}   # el motivo que se pega
K, C_, H, HO, PL, PAL = 36, 38, 42, 46, 49, 39
def kit(n, t, g): toca('plati' if n in (H, HO, PL) else 'kit', n, t, .2, g)   # los platillos van aparte y suaves: que den paso, no que chillen
def banda(T0, s16, ac, h, n, tr=0, motivo=False, fuerza=1., hasta=8, relleno=False):   # medio compas; n de 0 (comienzo) a 4 (tormenta)
    b, g, pi = ac; par = h % 2 == 0; f = fuerza; X = lambda q: T0 + q * s16; ok = lambda q: q < hasta
    for q in ((0, 3) if par else (0, 2, 6)) + ((7,) if n > 2 and not par else ()):
        if ok(q): kit(K, X(q), (.95 if q == 0 else .72) * f); put('bat', golpe('bombo'), X(q), (.42 if q == 0 else .28) * f); kicks.append((X(q), .30))
    if ok(4): kit(C_, X(4), .92 * f); kit(PAL, X(4), .34 * f); put('bat', golpe('caja'), X(4), (.13 + .025 * n) * f)
    for q in range(0, 8, 1 if n > 2 else 2):
        if ok(q): kit(HO if q == 6 and not par and n > 0 else H, X(q), (.50 if q % 4 == 2 else .40 if q % 2 == 0 else .20) * f)
    if n > 1:
        for q in (3, 7): ok(q) and kit(C_, X(q), .16 * f)
    for q in range(0, 8, 2):
        if ok(q): m = b + tr + (12 if q == 6 and not par else 0); toca('baj', m, X(q), s16 * 1.7, (.92 if q in (0, 4) else .74) * f); put('bajo', bajo(b + tr, round(s16 * 1.6, 4)), X(q), .17 * f)
    for q in range(8):   # guitarra apagada: el motor. Acentos en 3-3-2
        if ok(q): en = q in (0, 3, 6); [toca(w, g + tr + o, X(q), s16 * .85, (.90 if en else .46) * f) for w in ('guit', 'guit2') for o in ((0, 7, 12) if en else (0,))]
    if n > 0 or h > 1:
        for q in (0, 3, 6): ok(q) and [toca('piano', a + tr, X(q), s16 * 1.6, (.60 + .04 * n) * f) for a in pi]
    for q in range(8):   # cuerdas de accion, de apoyo
        if ok(q) and n > 0: en = q in (0, 3, 6); toca('chelo', g + tr + (12 if en and q else 0), X(q), s16 * .7, (.42 if en else .22) * f + .03 * n)
    if motivo:
        for q, m, l in GAN[h % 8]:
            if ok(q): toca('piano', m + 12 + tr, X(q), l * s16 * .95, .82 * f); toca('viola', m + tr, X(q), l * s16 * .9, (.46 + .05 * n) * f); n > 2 and toca('rocas', m - 12 + tr, X(q), l * s16 * .9, .62 * f)
    if n > 2 and par: [toca('rocas', g + tr + o, X(0), 7.4 * s16, .46 * f) for o in (0, 7)]
    if n > 3: [toca('bronce', a + tr, X(q), s16 * 1.4, .34 * f) for a in pi for q in (0, 3) if par]
    if relleno:   # redoble corto de caja y toms hacia la parte que sigue
        for i, (q, d) in enumerate(((4, C_), (5, C_), (6, 48), (7, 45))): kit(d, X(q), .55 + .12 * i)
def entra(T0, g=1.): kit(PL, T0, .85 * g); kit(K, T0, 1.); put('fx', golpe('plato'), T0, .09 * g)
TON = {1: 0, 2: 0, 3: 2, 4: 3}; h = 0; prev = None
for c, (s, k) in enumerate(TR):
    T0 = c0(c); s16 = (c0(c + 1) - T0) / 8; f = s['fase']; nuevo = s['idx'] != prev; ult = k == round(s['bars'] * 2) - 1
    if nuevo: h = 0
    prev = s['idx']
    if f == 'intro':   # ritmo completo desde el primer cuadro; se corta justo antes del "ya"
        nuevo and entra(T0, .6); banda(T0, s16, VUELTA[(k // 2) % 4], k, 0 if k < 4 else 1, hasta=4 if k == 7 else 8, fuerza=.94)
    elif f == 'bucle':   # vuelve al comienzo: si bemol y do empujan hacia el re menor del segundo cero
        banda(T0, s16, (SB, DO)[(k // 2) % 2], k + 2, 1, fuerza=.94, relleno=ult)
    elif f == 'show':
        entra(T0); banda(T0, s16, DO, 1, 1); [kit(C_, T0 + q * s16, .3 + .08 * q) for q in range(8)]
    elif f == 'mix':
        n = mixn[s['idx']]; nuevo and entra(T0); banda(T0, s16, VUELTA[(h // 2) % 4], h, n, TON[n], motivo=n > 1 or h > 1, relleno=ult)
    elif f in ('stop', 'guess'):   # la banda se aparta y queda el pulso: bombo, platillo cerrado y bajo
        if nuevo and f == 'stop': entra(T0); [toca(w, 50 + o, T0, 1.1, .9) for w in ('guit', 'guit2', 'rocas') for o in (0, 7, 12)]; toca('baj', 38, T0, 1.1, 1.)
        for q, g in ((0, .74), (3, .42)) if h % 2 == 0 else ((0, .62),): kit(K, T0 + q * s16, g)
        kit(37, T0 + 4 * s16, .5); [kit(H, T0 + q * s16, .34 if q % 4 == 0 else .24) for q in range(0, 8, 2)]
        if h: [toca('baj', (38 if f == 'stop' else 34 if k < 2 else 36), T0 + q * s16, s16 * 1.1, .6) for q in range(0, 8, 2)]
        if f == 'guess': [toca('guit', (46 if k < 2 else 48), T0 + q * s16, s16 * .8, .32 + .05 * q * (k + 1) / 3) for q in range(8)]; ult and [kit(C_, T0 + q * s16, .25 + .09 * q) for q in range(8)]
    elif f == 'reveal':   # gana: fa, do, re menor, si bemol, con toda la banda
        nuevo and (entra(T0), put('fx', golpe('boom'), T0, .5)); banda(T0, s16, (FA, DO, DM, SB)[(k // 2) % 4], h, 2, motivo=k < 2, fuerza=1. if k < 2 else .84, relleno=ult)
    h += 1
m = [s['t'] for s in P['segs'] if s['fase'] == 'mix']
mezcla(sys.argv[1], [(0, -2.5), (P['goT'] - .05, -2.5), (P['goT'], -1.6), (m[2], -1.4), (m[3], -1.), (P['stopT'], -1.), (P['stopT'] + .6, -3), (P['revealT'] - .05, -2.5), (P['revealT'], -1), (P['revealT'] + 2.4, -3), (P['duration'], -2.5)]); print('musica', round(N / SR, 2))
