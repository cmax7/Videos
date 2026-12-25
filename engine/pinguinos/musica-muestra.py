# musica de la muestra: mismo estilo drift phonk de los autos, con melodia propia, y efectos sincronizados con el movimiento
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, subprocess
src = open('/home/user/Videos/engine/audio.py').read(); a = src.index('hz = lambda m'); b = src.index('KB = 0 if AUTOS')
P = json.load(open('/home/user/Videos/out/pinguinos-boceto.json')); SR = 44100; D = P['dur']; N = int(D * SR); rnd = np.random.default_rng(7)
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx')}; exec(src[a:b])
B = P['bt']; s16 = B / 4; KB = 3; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, -2, -1, 0, -2, -4, -1]
RIFF = [[7, None, 7, 9, None, 7, None, 4, 6, None, 5, 4, None, 2, None, 4], [7, None, 7, 9, None, 11, None, 9, 8, None, 7, None, 6, 4, 5, 6]]
kicks = []; bars = int(round(D / (4 * B))); iy = int(round(P['ya'] / (4 * B))); ie = int(round(P['evento'] / (4 * B)))
for k in range(bars):
    t = k * 4 * B; fase = 'intro' if k < iy else 'mix' if k < ie else 'ext'; up = 3 if fase == 'ext' else 0; gd = GR[k % 8]; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); riff = RIFF[k % 2]; ult = k in (iy - 1, ie - 1)
    if fase == 'intro':
        for q in range(4): put('drum', K, t + q * B, .62); put('drum', K, t + (q + .75) * B, .28) if q % 2 else None
        for q in range(16): put('drum', H1, t + q * s16, .12 + .06 * (q % 4 == 2), .3 * (-1) ** q)
        for q, g in enumerate(riff):
            if g is not None: put('lead', bell(nota(g + gd)), t + q * s16, .40, .15 * (-1) ** q)
        d = 4 * B; x = tt(d); put('pad', np.tanh(1.6 * filt(saw(hz(root), x) + saw(hz(root) * 1.006, x) + .6 * saw(hz(root + 7), x), 800)) * env(x, d, .05, .05), t, .42)
        if ult:
            for q in range(8, 14): put('drum', C, t + q * s16, .16 + .06 * (q - 8)); put('drum', C, t + (q + .5) * s16, .08 + .04 * (q - 8))
        continue
    I = .82 if fase == 'mix' else 1.; hueco = 13 if ult else 99
    for q in range(16):
        if q >= hueco: continue
        x = t + q * s16
        if q % 4 == 0 or q in (6, 14) or (I > .9 and q == 11): put('drum', K, x, .95 if q % 4 == 0 else .62); kicks.append(x)
        if q in (4, 12): put('drum', C, x, .68)
        if q % 4 == 2: put('drum', H2, x, .32, .15)
        put('drum', H1, x, .27 if q % 2 == 0 else .17, -.3 if q % 4 < 2 else .3)
        if q in (7, 15): put('drum', H1, x + s16 / 2, .2, .4)
        g = riff[q]
        if g is not None: m = nota(g + gd) + up; put('lead', bell(m), x, .55, .12 * (-1) ** q); put('lead', bell(m + 12), x, .20, -.25 * (-1) ** q); put('lead', bell(m), x + 3 * s16, .12, .5 * (-1) ** q)
    for q, d, o in [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]:
        if q < hueco: put('bass', bass(root + o, round(d * s16 * .94, 4), round(2.2 + 2.6 * I, 2)), t + q * s16, .66)
    for q in [0, 3, 6, 10, 12, 14]:
        if q < hueco: put('pad', stab(ch, round(s16 * 1.9, 4), int(2200 + 3800 * I)), t + q * s16, .5 * I)
    if ult:
        for q in range(8, 13): put('drum', C, t + q * s16, .22 + .05 * (q - 8))
for x in (P['ya'], P['evento']): put('fx', impact(), x, .9); put('fx', sweep(1.5, 300, 9000, True), x - 1.5, .5)
put('fx', tone(1480, .9, 3.2), P['ya'], .28); put('fx', tone(2220, .7, 4), P['ya'], .16)
# deslizamiento
t = tt(D); v = np.interp(t, [0, P['ya'], P['ya'] + .7, P['evento'], P['evento'] + .9, D], [.5, .55, .85, .85, 1.15, 1.15]); put('fx', filt(noise(len(t)), [1600, 6500], 'band') * v * (.8 + .2 * np.sin(2 * np.pi * .9 * t)), 0, .055)
# bufanda: rafaga, tela que corre y chasquido al soltarse
V0, TA = P['viento'], P['tapa']; u = tt(1.5) / 1.5; put('fx', filt(noise(len(u)), [350, 2600], 'band') * np.sin(np.pi * u) ** 1.3 * (1 + .35 * np.sin(2 * np.pi * 13 * tt(1.5))), V0, .55, .3); put('fx', sweep(.32, 900, 6500, True), TA - .3, .4, .3); t = tt(.12); put('fx', filt(noise(len(t)), [700, 7000], 'band') * np.exp(-t * 45), TA, .8, .3)
# saltos: cada pinguino despega y cae
HZ, PRE = 120, 2; dist = np.array(P['dist']); T = [np.array(x) for x in P['T']]
for r in P['ramp']:
    for i, q in enumerate(T):
        S = dist[:len(q)] + q[:, 1]; k0 = int(np.argmax(S > r['s'])); k1 = int(np.argmax(S > r['s'] + r['a'])); t0, t1 = k0 / HZ - PRE, k1 / HZ - PRE; p = float(np.clip(q[k0, 0] / 5, -.7, .7))
        put('fx', sweep(.42, 500, 3200), t0 - .05, .20, p)
        if t1 < D - .1: t = tt(.22); put('fx', np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 18) * .8 + filt(noise(len(t)), [900, 5000], 'band') * np.exp(-t * 20) * .5, t1, .38, p)
# avalancha
d = D - P['evento']; t = tt(d); x = filt(noise(len(t)), [28, 170], 'band') * 4 + filt(noise(len(t)), [170, 900], 'band') * .8; put('fx', x * np.minimum(1, t / 1.5) ** 1.2 * (.85 + .15 * np.sin(2 * np.pi * 5 * t)), P['evento'], .42)
duck = np.ones(N); e = 1 - .62 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
mus = bus['drum'] * .82 + (bus['bass'] * .95 + bus['lead'] + bus['pad'] * .8 + wet * .2) * duck[:, None]; ts = np.arange(N) / SR; Y, E = P['ya'], P['evento']
nivel = np.interp(ts, [0, Y - .3, Y, E - .1, E, D], [.34, .55, .86, .92, 1, 1]); br = np.interp(ts, [0, Y - .3, Y], [.12, .45, 1])[:, None]; mus = (filt(mus, 480) * (1 - br) * 1.15 + mus * br) * nivel[:, None]
mx = filt(np.tanh(mus * 1.05) + bus['fx'] * .6, 32, 'high'); mx = np.tanh(mx * .85); f = int(.35 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .70 / np.abs(mx).max(); wf.write('/home/user/Videos/out/pinguinos.wav', SR, (mx * 32767).astype(np.int16)); print('listo', D, 'rms', round(float((mx ** 2).mean() ** .5), 3))
