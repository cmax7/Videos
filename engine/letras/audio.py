"""Musica y efectos de la muestra de las letras: drift phonk, losas de piedra, reloj de madera, latido y mono. Uso: python3 engine/letras/audio.py salida.wav"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(AQ, '..', 'audio.py')).read(); exec_ = src[src.index('hz = lambda m'):src.index('KB = 0 if AUTOS')]
B = 60 / 140; D = 36 * B; SR = 44100; N = int(round(D * SR)); rnd = np.random.default_rng(7); bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx')}; exec(exec_)
KB = -1; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, 0, -2, -1, 0, -2, -1, 0]; kicks = []; s16 = B / 4; INI, FIN, CAMBIO = 6 * B, 20 * B, 26 * B
RIFF = [[0, None, 4, None, 7, None, 4, 5, None, 4, None, 2, 3, None, 2, None], [0, None, 4, None, 7, None, 9, 8, None, 7, None, 4, 5, 4, 2, None]]
for k in range(9):
    t = k * 4 * B; m = 0 if k < 1 else 1 if k < 5 else 2; gd = GR[k]; up = 3 if m == 2 else 0; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); ult = k == 4; h = 14 if ult else 99
    for q in range(16):
        x = t + q * s16
        if q >= h: continue
        if m == 0:
            if q % 8 == 0: put('drum', K, x, .55); kicks.append(x)
            if q % 2 == 0: put('drum', H1, x, .11, .3 * (-1) ** (q // 2))
            if q in (4, 12): put('drum', C, x, .3)
            continue
        if q % 4 == 0 or q in (6, 14) or (m == 2 and q == 11): put('drum', K, x, .95 if q % 4 == 0 else .6); kicks.append(x)
        if q in (4, 12): put('drum', C, x, .66)
        if q % 4 == 2: put('drum', H2, x, .3, .15)
        put('drum', H1, x, .22 if q % 2 == 0 else .13, -.3 if q % 4 < 2 else .3)
        if m == 2 and q in (7, 15): put('drum', H1, x + s16 / 2, .2, .4)
    if m == 0:
        d = 4 * B; x = tt(d); put('pad', np.tanh(1.6 * filt(saw(hz(root), x) + saw(hz(root) * 1.006, x) + .6 * saw(hz(root + 7), x), 700)) * env(x, d, .05, .05), t, .42); put('bass', bass(root, round(1.8 * B, 4), 2.2), t, .4); put('bass', bass(root, round(1.8 * B, 4), 2.2), t + 2 * B, .36)
    else:
        for q, d, o in ([(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)] if m == 1 else [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]):
            if q < h: put('bass', bass(root + o, round(d * s16 * .94, 4), 3.6 if m == 1 else 4.6), t + q * s16, .6)
        for q in ([2, 6, 10, 14] if m == 1 else [0, 3, 6, 10, 12, 14]):
            if q < h: put('pad', stab(ch, round(s16 * 1.9, 4), 4200 if m == 1 else 6000), t + q * s16, .4)
    for q, g in enumerate(RIFF[k % 2]):
        if g is not None and q < h: M_ = nota(g + gd) + up; put('lead', bell(M_), t + q * s16, .28 if m == 0 else .72); put('lead', bell(M_ + 12), t + q * s16, 0 if m == 0 else .3)
    if ult:
        for q in range(8, 14): put('drum', C, t + q * s16, .16 + .05 * (q - 8)); put('drum', C, t + (q + .5) * s16, .08 + .04 * (q - 8))
def piedra(f=170):   # golpe seco de losa contra losa
    x = tt(.16); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 34) + .8 * filt(noise(len(x)), [700, 3600], 'band') * np.exp(-x * 60)) * np.minimum(1, x / .002)
for t0, cx, cy, p in ((.05, 0, 0, .085), (CAMBIO, 2, -2, .075)):   # ola de losas que giran
    ds = sorted({round(float(np.hypot(c - 4 - cx, 5 - f - cy)) * p, 2) for c in range(9) for f in range(11)})
    for n, d in enumerate(ds): put('fx', piedra(130 + 90 * rnd.random()), t0 + d + .36, .15 + .06 * rnd.random(), .5 * (-1) ** n)
    put('fx', sweep(1.1, 200, 2600), t0, .34)
for a, b in ((INI, FIN),):   # reloj de madera, mas agudo y con latido en los ultimos tres segundos
    for n in range(1, 7):
        x0 = b - n; put('fx', tone(1180 if n <= 3 else 760, .10, 42), x0, .46 if n <= 3 else .30); put('fx', tone(560, .08, 50), x0 + .5, .2)
        if n <= 3:
            for q in (0, .5): put('fx', tone(58, .22, 16), x0 + q, .8); put('fx', tone(52, .2, 18), x0 + q + .16, .5)
put('fx', sweep(1.3, 300, 8000, True), FIN - 1.3, .42); put('fx', impact(), FIN, .85)
for j, r in enumerate((1, 1.26, 1.5, 2, 2.52, 3)): put('fx', tone(587 * r, .8, 6), FIN + .05 * j, .26)
def mono_(d, a, b): x = tt(d); f = a + (b - a) * np.sin(np.pi * x / d); return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(x, d, .015, .05)
for x0, a, b in ((.25, 420, 760), (.45, 480, 900), (FIN + .55, 430, 820), (FIN + .73, 470, 940), (FIN + .91, 520, 1050)): put('fx', filt(mono_(.15, a, b), [350, 2600], 'band'), x0, .22)
put('fx', impact(), CAMBIO + .1, .55); put('fx', tone(880, 1.0, 4), CAMBIO + .6, .22); put('fx', tone(1320, 1.0, 4), CAMBIO + .68, .18)
duck = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
niv = np.interp(np.arange(N) / SR, [0, 4 * B - .1, 4 * B, FIN, D], [.5, .6, .82, 1, 1])[:, None]; mus = (bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * duck[:, None] + wet * .2) * niv; mx = np.tanh(mus * .95 + bus['lead'] * (.55 + .45 * duck[:, None]) * .8 * niv) + bus['fx'] * .62
mx = np.tanh(filt(mx, 32, 'high') * .86); f = int(.25 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .56 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
