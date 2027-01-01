"""Musica de autos-10: accion de pelicula, audaz y agil (pedido del jueves 31: "nada tecno, retro ni chillon"). Cuerdas graves cortas en 3-3-2, tambores grandes, trompas y un motivo que sube con cada nivel. Sin cencerro, sin sintetizador solista y sin notas agudas.
python3 juegos/autos/cancion10.py out/autos-10-musica.wav   (usa out/plan-autos-10.json)"""
import json, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '..', '..'); P = json.load(open(os.path.join(RZ, 'out', 'plan-autos-10.json')))
TR = [(s, k) for s in P['segs'] for k in range(round(s['bars'] * 2))]; TEMPO = [s['bpm'] * 2 for s, _ in TR]   # cada "compas" del motor es aqui medio compas: 2 tiempos, 8 semicorcheas
exec(open(os.path.join(RZ, 'motor', 'comun', 'sonido', 'clasica.py')).read())
mixn = {s['idx']: i + 1 for i, s in enumerate([s for s in P['segs'] if s['fase'] == 'mix'])}   # 1 ciudad, 2 tunel, 3 costa (nivel 2), 4 tormenta (nivel 3)
AC = [(38, (50, 53, 57)), (34, (50, 53, 58)), (31, (50, 55, 58)), (33, (49, 52, 57))]            # re menor, si bemol, sol menor, la
OST = (0, 0, 12, 0, 0, 12, 0, 7), (0, 0, 12, 0, 0, 12, 10, 7)                                    # ostinato de cuerdas, acentos en 3-3-2
MOT = {0: ((0, 62, 3), (3, 65, 3), (6, 67, 2)), 1: ((0, 69, 6), (6, 67, 2)), 2: ((0, 70, 3), (3, 69, 3), (6, 67, 2)), 3: ((0, 69, 8),), 4: ((0, 62, 3), (3, 67, 3), (6, 70, 2)), 5: ((0, 69, 3), (3, 67, 3), (6, 65, 2)), 6: ((0, 64, 3), (3, 65, 3), (6, 67, 2)), 7: ((0, 69, 8),)}
def taiko(x, g, m=41): toca('taiko', m, x, .5, g); put('bat', golpe('boom')[:int(.5 * SR)] * np.exp(-tt(.5) * 7), x, .30 * g)
def grupo(c, h, nivel, tr, seg, k):   # medio compas de carrera
    T0 = c0(c); s16 = (c0(c + 1) - T0) / 8; r, ac = AC[(h // 2) % 4]; r += tr; ac = tuple(a + tr for a in ac); ult = k == round(seg['bars'] * 2) - 1
    for q, o in enumerate(OST[h % 2]):
        x = T0 + q * s16; en = q in (0, 3, 6); g = (.80 if en else .40) + .05 * nivel; toca('chelo', r + 12 + o, x, s16 * .72, g); toca('viola', r + 24 + (o if o < 12 else 0), x, s16 * .6, g * .62)
        if en: toca('bajos', r, x, s16 * 2.4, .9); put('bajo', bajo(r, round(s16 * 2.2, 4)), x, .26 + .05 * nivel)
        put('bat', golpe('hat'), x, (.035 if en else .018) * (nivel > 1), .3 * (-1) ** q)
    for q in (0, 3, 6): taiko(T0 + q * s16, (.95 if q == 0 else .62) + .06 * nivel, 38 if q == 0 else 45)
    if nivel > 1: taiko(T0 + 4 * s16, .5, 50); put('bat', golpe('caja'), T0 + 4 * s16, .12 + .04 * nivel)
    if nivel > 2: [taiko(T0 + q * s16, .34, 52) for q in (2, 5, 7)]
    if nivel > 1:
        for q, m, l in MOT[h % 8]: toca('trompa', m + tr - 12 * (nivel < 3), T0 + q * s16, l * s16 * .92, .62 + .07 * nivel); nivel > 2 and toca('viola', m + tr, T0 + q * s16, l * s16 * .9, .55)
    if nivel > 2 and h % 2 == 0: [toca('bronce', a, T0 + q * s16, s16 * 1.5, .62) for a in ac for q in (0, 3)]
    if nivel > 3: [toca('coro', a + 12, T0, 7.6 * s16, .46) for a in ac]; toca('timbal', r + 12, T0, .8, .8)
    if ult:
        for i in range(8): put('bat', golpe('caja'), T0 + i * s16, .04 + .022 * i); toca('timbal', r + 12, T0 + i * s16, .12, .25 + .06 * i)
TON = {1: 0, 2: 0, 3: 2, 4: 3}; h = 0; prev = None
for c, (s, k) in enumerate(TR):
    T0 = c0(c); s16 = (c0(c + 1) - T0) / 8; f = s['fase']; nuevo = s['idx'] != prev
    if nuevo: h = 0
    prev = s['idx']
    if f == 'mix':
        n = mixn[s['idx']]; grupo(c, h, n, TON[n], s, k)
        if nuevo: put('fx', golpe('plato'), T0, .10 + .03 * n); put('fx', golpe('boom'), T0, .55 + .08 * n); toca('timbal', 38 + TON[n], T0, 1., 1.); [toca('bronce', a + TON[n], T0, .5, .8) for a in (38, 45, 50)]
    elif f in ('intro', 'bucle'):   # arranca en marcha: cuerdas cortas y tambor, para que encima se entienda la voz
        kk = k if f == 'intro' else k % 4; r, ac = AC[(kk // 2) % 4]; fin = f == 'intro' and k >= 6
        for q, o in enumerate(OST[kk % 2]):
            en = q in (0, 3, 6); x = T0 + q * s16
            if fin and k == 7 and q > 3: continue   # silencio justo antes del ya
            toca('chelo', r + 12 + o, x, s16 * .7, (.62 if en else .30)); en and toca('pizz', r + 24, x, .2, .42)
        for q in ((0, 6) if kk % 2 == 0 else (0, 3, 6)):
            if not (fin and k == 7 and q > 3): taiko(T0 + q * s16, .62 if q == 0 else .40, 38 if q == 0 else 45)
        if kk % 2 == 0: toca('bajos', r, T0, 14 * s16, .55)
    elif f == 'show':
        [toca('bronce', a, T0, .45, .85) for a in (38, 45, 50, 53)]; taiko(T0, 1.1, 36); put('fx', golpe('boom'), T0, .7); put('fx', golpe('plato'), T0, .14)
        for q, o in enumerate(OST[0]): toca('chelo', 50 + o, T0 + q * s16, s16 * .7, .5 + .04 * q); put('bat', golpe('caja'), T0 + q * s16, .03 + .018 * q)
    elif f in ('stop', 'guess'):   # queda el pulso, como un corazon, y una nota larga
        if nuevo and f == 'stop': put('fx', golpe('boom'), T0, .9); toca('timbal', 41, T0, 1.2, 1.); [toca('bronce', a, T0, .6, .8) for a in (41, 48, 53)]
        if nuevo: L = s['d']; [toca('chelo', a, T0, L, .30) for a in (41, 53)]; toca('bajos', 29, T0, L, .5)
        for q, g in ((0, .62), (1.4, .36), (4, .62), (5.4, .36)): taiko(T0 + q * s16, g, 38)
        for q in range(0, 8, 2): toca('pizz', 65 if q % 4 == 0 else 60, T0 + q * s16, .15, .30 + .2 * (f == 'guess'))
    elif f == 'reveal':
        r, ac = ((38, (50, 54, 57)), (43, (50, 55, 59)), (45, (49, 52, 57)), (38, (50, 54, 57)))[(k // 2) % 4]   # re mayor: gana
        if k < 2: g = 1.
        else: g = .55
        if nuevo: put('fx', golpe('plato'), T0, .22); put('fx', golpe('boom'), T0, 1.); [toca('bronce', a, T0, 1.2, .9) for a in (38, 50, 54, 57)]; [toca('coro', a, T0, 2.2, .6) for a in (62, 66, 69)]; toca('timbal', 38, T0, 1.2, 1.)
        for q, o in enumerate(OST[0]): en = q in (0, 3, 6); toca('chelo', r + 12 + o, T0 + q * s16, s16 * .72, (.72 if en else .36) * (.6 + .4 * g)); en and toca('pizz', ac[q // 3], T0 + q * s16, .2, .5)
        for q in (0, 3, 6): taiko(T0 + q * s16, (.72 if q == 0 else .42) * g, 38 if q == 0 else 45)
        if k % 2 == 0: [toca('trompa', a, T0, 7.5 * s16 * 2, .42 * g) for a in ac[:2]]
    h += 1
t = {s['fase'] + str(s['idx']): s['t'] for s in P['segs']}; m = [s['t'] for s in P['segs'] if s['fase'] == 'mix']
mezcla(sys.argv[1], [(0, -3), (P['goT'] - .05, -3), (P['goT'], -2), (m[0], -2), (m[2], -1.6), (m[3], -1.2), (P['stopT'], -1.2), (P['stopT'] + .6, -4), (P['revealT'] - .05, -3), (P['revealT'], -1), (P['revealT'] + 2.4, -3.5), (P['duration'], -3)]); print('musica', round(N / SR, 2))
