"""Los pies que saben frenar: drift phonk donde la melodia ES el juego. En las notas rojas la melodia CALLA: con los ojos cerrados tambien se sabe cuando no moverse. python3 juegos/frena/audio.py out/frena-01.wav"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, os, subprocess, sys
AQ = os.path.dirname(os.path.abspath(__file__)); SON = os.path.join(AQ, '..', '..', 'motor', 'comun', 'sonido'); sys.path.insert(0, SON); os.environ['JUEGO'] = 'frena'
src = open(os.path.join(SON, 'neon.py')).read(); a = src.index('hz = lambda m'); b = src.index('KB = 0 if AUTOS')
P = json.loads(subprocess.check_output(['node', os.path.join(AQ, 'timeline.mjs')])); VOZ = sys.argv[2] if len(sys.argv) > 2 else 'Fenrir'; SR = 44100; D = P['duration']; N = int(round(D * SR)); rnd = np.random.default_rng(7)
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx', 'voz')}; exec(src[a:b])
KB = 3; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, -2, -4, -1, 0, -2, -1, -3]
SEG = P['seg']; seg = lambda x: [q for q in SEG if x >= q['b'] - 1e-9][-1]; tb = lambda x: seg(x)['t'] + (x - seg(x)['b']) * seg(x)['d']
def modo(k): i = SEG.index(seg(k * 4)); return 0 if k == 0 or k == P['pulsos'] // 4 - 1 else [5, 1, 2, 3, 4, 5][i]   # 0 comienzo/bucle, 1-2-3 niveles, 4 final, 5 cierre
UPS = {0: 0, 1: 0, 2: 0, 3: 3, 4: 5, 5: 0}; INT = {0: .3, 1: .55, 2: .82, 3: 1., 4: 1.1, 5: .4}; kicks = []; bars = P['pulsos'] // 4; ocup = {round(n['b'] * 4) for n in P['notas']}; TOCA = [n for n in P['notas'] if not n['r']]; ROJAS = [n for n in P['notas'] if n['r']]; grado = lambda k: GR[k % 8] if modo(k) else 0
for k in range(bars):
    s = seg(k * 4); B = s['d']; s16 = B / 4; t = tb(k * 4); m = modo(k); I = INT[m]; gd = grado(k); up = UPS[m]; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); sig = modo(k + 1) if k + 1 < bars else 0; ult = m in (1, 2, 3) and sig != m; h = 14 if ult else 99
    for q in range(16):
        if q >= h: continue
        x = t + q * s16
        if m in (0, 5):
            if q % 4 == 0 or q == 14: put('drum', K, x, .62 if q % 4 == 0 else .3); kicks.append(x) if q % 4 == 0 else None
            put('drum', H1, x, .13 if q % 2 == 0 else .07, .3 * (-1) ** q)
            if m == 5 and q in (4, 12): put('drum', C, x, .3)
            continue
        if q % 4 == 0 or (I > .6 and q in (6, 14)) or (I > .9 and q == 11) or (m == 4 and q == 3): put('drum', K, x, .95 if q % 4 == 0 else .6); kicks.append(x)
        if q in (4, 12): put('drum', C, x, .66)
        if q % 4 == 2: put('drum', H2, x, .3, .15)
        put('drum', H1, x, (.24 if q % 2 == 0 else .14) * min(1.1, .6 + .4 * I), -.3 if q % 4 < 2 else .3)
        if m >= 3 and q in (7, 15): put('drum', H1, x + s16 / 2, .2, .4)
        if m == 4 and q % 2: put('drum', H1, x + s16 / 2, .13, -.4)
    if m in (0, 5):
        d = 4 * B; x = tt(d); put('pad', np.tanh(1.6 * filt(saw(hz(root), x) + saw(hz(root) * 1.006, x) + .6 * saw(hz(root + 7), x), 650)) * env(x, d, .05, .05), t, .42); put('bass', bass(root, round(1.8 * B, 4), 2.2), t, .4); put('bass', bass(root, round(1.8 * B, 4), 2.2), t + 2 * B, .36)
    else:
        for q, d, o in ([(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)] if I < .8 else [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]):
            if q < h: put('bass', bass(root + o, round(d * s16 * .94, 4), round(2.2 + 2.6 * min(1, I), 2)), t + q * s16, .6)
        for q in ([2, 6, 10, 14] if I < .8 else [0, 3, 6, 10, 12, 14]):
            if q < h: put('pad', stab(ch, round(s16 * 1.9, 4), int(2200 + 3800 * min(1, I))), t + q * s16, .42 * min(1.05, I))
    for q, g in enumerate([0, None, 4, None, 7, None, 4, 6, None, 5, None, 4, 2, None, 4, None]):   # relleno suave donde no hay notas
        if g is not None and (k * 16 + q) not in ocup and q < h: put('lead', bell(nota(g + gd) + up), t + q * s16, .16 if m in (0, 5) else .1, .4 * (-1) ** q)
    if ult:
        for q in range(8, 14): put('drum', C, t + q * s16, .16 + .05 * (q - 8)); put('drum', C, t + (q + .5) * s16, .08 + .04 * (q - 8))
# melodia jugable: izquierda graves, derecha agudas, ambas en acorde. Cambia de frase cada dos compases
MI = [[4, 2, 4, 3], [2, 4, 5, 4]]; MD = [[7, 9, 8, 7], [9, 7, 11, 8]]; ci = cd = 0
for n in TOCA:
    k = int(n['b'] // 4); m = modo(k); gd = grado(k); up = UPS[m]; v = (k // 2) % 2; izq = n['s'] < 0; g = MI[v][ci % 4] if izq else MD[v][cd % 4]; ci += izq; cd += not izq
    if n['a']: g = 0 if izq else 7
    M_ = nota(g + gd) + up; p = .35 * n['s']; f = .7 if m == 5 else 1; put('lead', bell(M_), n['t'], .8 * f, p); put('lead', bell(M_ + 12), n['t'], .34 * f, p); put('fx', tone(2400 if not izq else 1800, .06, 60), n['t'], .1 * f, p)
    if n['d']:
        d = n['f'] - n['t']; x = tt(d); w = hz(M_) * (1 + .006 * np.sin(2 * np.pi * 6 * x)); y = np.tanh(2 * filt(saw(hz(M_), x) + saw(hz(M_) * 1.007, x, .3), [350, 2600], 'band')) * env(x, d, .03, .06) * (.85 + .15 * np.sin(2 * np.pi * 6 * x)); put('lead', y, n['t'], .34, p); put('lead', bell(M_ + 7), n['f'], .3, p)
T1, T2, T3, T4, TB = SEG[2]['t'], SEG[3]['t'], SEG[4]['t'], SEG[5]['t'], P['bucleT']; G1 = SEG[1]['t']
for x, g in ((G1, .4), (T1, .6), (T2, .95), (T3, 1.), (T4, .9)): put('fx', impact(), x, g); put('fx', sweep(1.5, 300, 9000, True), x - 1.5, .3 + .25 * g)
put('fx', tone(1480, .9, 3.2), T4, .22); put('fx', tone(2220, .7, 4), T4, .14)
for x, v in P['cruces']: put('fx', sweep(.9, 200, 4200), x - .05, .4)   # las pistas se levantan y vuelven
for k in range(SEG[4]['c']): t = tt(.5); put('fx', filt(noise(len(t)), [1800, 9000], 'band') * np.exp(-t * 7) * np.minimum(t / .02, 1), tb(SEG[4]['b'] + 4 * k), .16)   # chorros de chispas
Z = T4   # los tres llamados del cierre: burbuja, compartir, seguir
C_ = [c for c in P['cues'] if c.get('vis')]
for c in C_: put('fx', sweep(.22, 700, 4200), c['a'] - .04, .2); put('fx', tone(1320, .18, 18), c['a'] + .12, .10)
put('fx', tone(2100, .12, 30), C_[2]['a'] + .86, .2); put('fx', tone(2800, .3, 12), C_[2]['a'] + .93, .14)

for n in ROJAS:   # la roja: apagon breve y grave, nunca una nota; si cambia de color, un chispazo que avisa
    p = .35 * n['s']
    if n['falla']: t = tt(.42); put('fx', np.tanh(3 * (saw(98, t) + saw(104, t))) * np.exp(-t * 6) * np.minimum(1, (.42 - t) / .05), n['t'], .42, p); continue
    t = tt(.3); put('fx', np.sin(2 * np.pi * np.cumsum(150 - 95 * t / .3) / SR) * np.exp(-t * 11), n['t'], .34, p); put('fx', filt(noise(len(t)), 700) * np.exp(-t * 14), n['t'], .2, p)
    if n['camb']: t = tt(.24); put('fx', np.sin(2 * np.pi * np.cumsum(2300 - 1500 * t / .24) / SR) * np.exp(-t * 13), n['tc'], .2, p); put('fx', filt(noise(len(t)), [2500, 9000], 'band') * np.exp(-t * 30), n['tc'], .3, p)
dicho = []
for c in [c for c in P['cues'] if c.get('di')]:   # voces ya grabadas, cada una en su segundo
    sr_, x = wf.read(os.path.join(AQ, '..', '..', 'voces', 'Achird', f"frena-{c['w']}.wav")); x = sg.resample_poly(x / 32768., 147, 80); x = x * min(1.6, .27 / np.sqrt((x[np.abs(x) > .05] ** 2).mean())); i0 = int(c['va'] * SR); dicho.append((i0, min(N, i0 + len(x)))); put('voz', x, c['va'], 1.); print(f"{c['va']:6.2f}s {len(x)/SR:4.2f}s  {c['di']}")
for (_, j), (i, _) in zip(dicho, dicho[1:]): assert j <= i, 'dos frases se pisan'

duck = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
va = np.abs(bus['voz']).max(1); va = sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), (va > .03).astype(float)).clip(0, 1); vd = (1 - .55 * va)[:, None]
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
# empieza baja y apagada, se abre en cada nivel y vuelve a bajar para que el bucle no se note
ts = np.arange(N) / SR; px = [0, G1 - .2, G1, T1 - .1, T1, T2 - .05, T2, T3 - .05, T3, T4, T4 + .35, TB, D]
niv = np.interp(ts, px, [.42, .5, .6, .66, .78, .82, .92, .94, 1, 1, .55, .46, .42])[:, None]; bri = np.interp(ts, px, [.10, .22, .55, .7, 1, 1, 1, 1, 1, 1, .5, .2, .10])[:, None]
mus = bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * duck[:, None] + wet * .2; mus = (filt(mus, 480) * (1 - bri) * 1.15 + mus * bri) * niv
mus = np.tanh(mus * .95 + bus['lead'] * (.55 + .45 * duck[:, None]) * (.45 + .55 * niv)) + bus['fx'] * .6 * (1 - .7 * va)[:, None]
def sobre(m):
    q = lambda x: filt(filt(x, 300, 'high'), 4000); V, M = q(bus['voz']).mean(1), q(m).mean(1); return [20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((M[i:j] ** 2).mean())) for i, j in dicho]
for k, d in enumerate(sobre(mus * vd)):
    falta = min(10, max(0, (11 if k else 7) - d)); i, j = dicho[k]; m = np.zeros(N); m[max(0, i - int(.05 * SR)):j + int(.05 * SR)] = 1; vd = vd * (10 ** (-falta * sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), m).clip(0, 1) / 20))[:, None]
print('voz sobre musica (dB):', ' '.join(f'{d:.1f}' for d in sobre(mus * vd)))
mx = filt(mus * vd + bus['voz'], 32, 'high'); mx = np.tanh(mx * .86); f = int(.012 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .68 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
