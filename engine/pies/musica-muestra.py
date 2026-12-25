# drift phonk de la muestra: la melodia ES el juego (cada nota de la pista suena como un golpe de cencerro)
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json
src = open('/home/user/Videos/engine/audio.py').read(); a = src.index('hz = lambda m'); b = src.index('KB = 0 if AUTOS')
P = json.load(open('/home/user/Videos/out/pies-boceto.json')); SR = 44100; D = P['dur']; N = int(D * SR); rnd = np.random.default_rng(7)
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx')}; exec(src[a:b])
KB = 1; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, -2, -1, 0, -2, -1]; UP = [0, 0, 0, 0, 3, 3, 3]
def tb(x): s = [q for q in P['seg'] if x >= q['b'] - 1e-9][-1]; return s['t'] + (x - s['b']) * s['d']
kicks = []; bars = P['pulsos'] // 4; ocup = {round(n['b'] * 4) for n in P['notas']}
for k in range(bars):
    s = [q for q in P['seg'] if k * 4 >= q['b']][-1]; B = s['d']; s16 = B / 4; t = tb(k * 4); I = [.55, .82, 1.][s['n'] - 1]; gd = GR[k]; up = UP[k]; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); ult = k in (1, 3); pri = k == 0
    for q in range(16):
        if ult and q >= 14: continue
        x = t + q * s16
        if q % 4 == 0 or (I > .6 and q in (6, 14)) or (I > .9 and q == 11): put('drum', K, x, (.95 if q % 4 == 0 else .6) * (.7 if pri else 1)); kicks.append(x)
        if q in (4, 12) and not pri: put('drum', C, x, .66)
        if q % 4 == 2: put('drum', H2, x, .3, .15)
        put('drum', H1, x, (.24 if q % 2 == 0 else .14) * (.6 + .4 * I), -.3 if q % 4 < 2 else .3)
    for q, d, o in ([(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)] if I < .8 else [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]):
        if not (ult and q >= 14): put('bass', bass(root + o, round(d * s16 * .94, 4), round(2.2 + 2.6 * I, 2)), t + q * s16, .6)
    if not pri:
        for q in ([2, 6, 10, 14] if I < .8 else [0, 3, 6, 10, 12, 14]):
            if not (ult and q >= 14): put('pad', stab(ch, round(s16 * 1.9, 4), int(2200 + 3800 * I)), t + q * s16, .42 * I)
    rel = [0, None, 4, None, 7, None, 4, 6, None, 5, None, 4, 2, None, 4, None]   # relleno muy suave donde no hay notas
    for q, g in enumerate(rel):
        if g is not None and (k * 16 + q) not in ocup and not (ult and q >= 14): put('lead', bell(nota(g + gd) + up), t + q * s16, .1, .4 * (-1) ** q)
    if ult:
        for q in range(8, 14): put('drum', C, t + q * s16, .16 + .05 * (q - 8))
# melodia jugable: izquierda graves, derecha agudas, ambas acorde
MI, MD = [4, 2, 4, 3], [7, 9, 8, 7]; ci = cd = 0
for n in P['notas']:
    k = int(n['b'] // 4); gd = GR[k]; up = UP[k]; g = (MI[ci % 4] if n['s'] < 0 else MD[cd % 4]); ci += n['s'] < 0; cd += n['s'] > 0
    if n['a']: g = 0 if n['s'] < 0 else 7
    m = nota(g + gd) + up; p = .35 * n['s']; put('lead', bell(m), n['t'], .8, p); put('lead', bell(m + 12), n['t'], .34, p); put('fx', tone(2400 if n['s'] > 0 else 1800, .06, 60), n['t'], .1, p)
    if n['d']:   # nota larga: sostenida con vibrato y un cierre al soltar
        d = n['f'] - n['t']; x = tt(d); f = hz(m) * (1 + .006 * np.sin(2 * np.pi * 6 * x)); y = np.tanh(2 * filt(saw(hz(m), x) + saw(hz(m) * 1.007, x, .3), [350, 2600], 'band')) * env(x, d, .03, .06) * (.85 + .15 * np.sin(2 * np.pi * 6 * x)); put('lead', y, n['t'], .34, p); put('lead', bell(m + 7), n['f'], .3, p)
E_ = P['evento']; S2 = P['seg'][1]['t']; put('fx', impact(), S2, .6); put('fx', impact(), E_, .95); put('fx', sweep(1.4, 300, 9000, True), S2 - 1.4, .4); put('fx', sweep(1.6, 300, 9000, True), E_ - 1.6, .55); put('fx', sweep(1.1, 400, 3800), E_ + .02, .5)
duck = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
ts = np.arange(N) / SR; sua = np.interp(ts, [0, S2 - .2, S2, E_ - .05, E_], [.62, .72, .86, .9, 1])[:, None]
mx = (bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * duck[:, None] + wet * .2) * sua + bus['lead'] * (.55 + .45 * duck[:, None]) * 1.0 * (.8 + .2 * sua) + bus['fx'] * .6
mx = filt(np.tanh(mx * .95), 32, 'high'); mx = np.tanh(mx * .9); f = int(.3 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .87 / np.abs(mx).max(); wf.write('/home/user/Videos/out/pies.wav', SR, (mx * 32767).astype(np.int16)); print('listo', D, 'rms', round(float((mx ** 2).mean() ** .5), 3))
