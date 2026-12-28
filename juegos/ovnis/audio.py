"""Musica y efectos de la muestra de la vaca y los ovnis: drift phonk como el de los autos, con rayo, mugido y agujero negro. Uso: python3 juegos/ovnis/audio.py salida.wav"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(AQ, '..', '..', 'motor', 'comun', 'sonido', 'neon.py')).read(); exec_ = src[src.index('hz = lambda m'):src.index('KB = 0 if AUTOS')]
B = 60 / 140; D = 32 * B; SR = 44100; N = int(round(D * SR)); rnd = np.random.default_rng(7); bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx')}; exec(exec_)
KB = -1; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, 0, -2, -1, 0, -2, -1]; kicks = []; s16 = B / 4; YA, EV, SUBE, CIERRA = 8 * B, 20 * B, 2.05, 2.75
RIFF = [[0, None, 4, None, 7, None, 4, 5, None, 4, None, 2, 3, None, 2, None], [0, None, 4, None, 7, None, 9, 8, None, 7, None, 4, 5, 4, 2, None]]
for k in range(8):
    t = k * 4 * B; m = 0 if k < 2 else 1 if k < 5 else 2; gd = GR[k]; up = 3 if m == 2 else 0; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); ult = k in (1, 4); h = 14 if ult else 99
    for q in range(16):
        x = t + q * s16
        if q >= h: continue
        if m == 0:
            if q % 8 == 0: put('drum', K, x, .55); kicks.append(x)
            if q % 2 == 0: put('drum', H1, x, .11, .3 * (-1) ** (q // 2))
            if k == 1 and q in (4, 12): put('drum', C, x, .3)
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
def mugido(d, f0):   # voz de vaca: zumbido grave que pasa por una boca que se abre
    x = tt(d); u = x / d; f = f0 * (1 + .16 * np.sin(np.pi * np.minimum(1, u * 1.5)) - .20 * u) * (1 + .012 * np.sin(2 * np.pi * 6 * x)); p = np.cumsum(f) / SR; s = 2 * (p % 1) - 1 + .35 * np.sin(np.pi * p * 2); a = np.clip(u * 3.5, 0, 1)[:, None] if False else np.clip(u * 3.5, 0, 1)
    m = filt(s, [190, 420], 'band'); o = filt(s, [430, 760], 'band') + .55 * filt(s, [900, 1300], 'band') + .15 * filt(s, [2200, 3000], 'band'); return np.tanh(2.6 * (m * (1 - .5 * a) + 1.1 * o * a)) * env(x, d, .07, .22)
put('fx', mugido(1.05, 172), .22, .62)
x = tt(SUBE + .3); f = 190 + 330 * (x / SUBE) ** 1.5; w = np.sin(2 * np.pi * np.cumsum(f * (1 + .02 * np.sin(2 * np.pi * 9 * x))) / SR); put('fx', (w * (.6 + .4 * np.sin(2 * np.pi * 14 * x)) + .5 * filt(noise(len(x)), [900, 3800], 'band') * (.5 + .5 * np.sin(2 * np.pi * 14 * x))) * env(x, SUBE + .3, .05, .25), 0, .17)   # rayo
for j, r in enumerate((1, 1.26, 1.5, 2)): put('fx', tone(660 * r, .5, 9), SUBE + .05 * j, .2)   # la vaca aparece en la cupula
put('fx', sweep(.42, 500, 5200, True), CIERRA, .5); put('fx', tone(210, .25, 18), CIERRA + .42, .5); put('fx', filt(noise(3000), [1500, 7000], 'band') * np.exp(-np.arange(3000) / 420), CIERRA + .41, .35)   # se cierran
for x0, g in ((YA, .8), (EV, 1.)): put('fx', impact(), x0, g); put('fx', sweep(1.2, 300, 9000, True), x0 - 1.2, .45)
import subprocess, json; PA = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{plan}} from '{os.path.join(AQ, 'plan.mjs')}'; console.log(JSON.stringify(plan().pasos))"]))
for i, x0 in enumerate(PA): put('fx', sweep(.55, 380, 3000 + 900 * (x0 > EV)), x0 + .05, .30, .5 * (-1) ** i)   # cada cambio de lugar
x = tt(D - EV); f = 52 - 16 * x / x[-1]; put('fx', np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(x, D - EV, .8, .3) * (.7 + .3 * np.sin(2 * np.pi * .9 * x)) + .5 * filt(noise(len(x)), [180, 900], 'band') * env(x, D - EV, 1.2, .3), EV, .34)   # agujero negro
duck = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
niv = np.interp(np.arange(N) / SR, [0, YA - .1, YA, EV, D], [.5, .6, .9, 1, 1])[:, None]; mus = (bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * duck[:, None] + wet * .2) * niv; mx = np.tanh(mus * .95 + bus['lead'] * (.55 + .45 * duck[:, None]) * .8 * niv) + bus['fx'] * .62
mx = np.tanh(filt(mx, 32, 'high') * .86); f = int(.25 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .56 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
