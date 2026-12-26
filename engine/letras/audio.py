"""Musica del 6 escondido: drift phonk que parte bajito, losas de piedra, reloj de madera, latido final y mono. Uso: JUEGO=letras python3 engine/letras/audio.py salida.wav Fenrir"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, os, subprocess, sys
AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQ, '..')); os.environ['JUEGO'] = 'letras'
src = open(os.path.join(AQ, '..', 'audio.py')).read(); a = src.index('hz = lambda m'); b = src.index('KB = 0 if AUTOS')
P = json.loads(subprocess.check_output(['node', os.path.join(AQ, 'timeline.mjs')])); VOZ = sys.argv[2] if len(sys.argv) > 2 else 'Fenrir'; SR = 44100; D = P['duration']; N = int(round(D * SR)); rnd = np.random.default_rng(7)
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx', 'voz')}; exec(src[a:b])
B, INI, FIN, VUELVE, BUCLE = (P[k] for k in ('B', 'INI', 'FIN', 'VUELVE', 'BUCLE')); s16 = B / 4; bars = int(round(D / (4 * B)))
KB = -1; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, 0, 0, 0, -2, -1, 0, -2, 0, 0, -2, -1, 0, -1, 0, -2, 0, 0, -2, -1, -1]; kicks = []
RIFF = [[0, None, 4, None, 7, None, 4, 5, None, 4, None, 2, 3, None, 2, None], [0, None, 4, None, 7, None, 9, 8, None, 7, None, 4, 5, 4, 2, None]]
modo = lambda k: 0 if k < 3 or k == bars - 1 else 1 if k < 9 else 2 if k < 13 else 3 if k < 15 else 2 if k < 17 else 5   # 0 gancho y bucle, 1 primeros diez, 2 ultimos diez, 3 cuenta final, 5 cierre
for k in range(bars):
    t = k * 4 * B; m = modo(k); gd = GR[k]; up = 3 if m == 3 else 0; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); ult = k in (2, 8, 14); h = 14 if ult and k != 2 else 99
    for q in range(16):
        x = t + q * s16
        if q >= h: continue
        if m in (0, 5):
            if q % 8 == 0 or (m == 5 and q % 4 == 0): put('drum', K, x, .55); kicks.append(x)
            if q % 2 == 0: put('drum', H1, x, .11, .3 * (-1) ** (q // 2))
            if (m == 5 or k == 2) and q in (4, 12): put('drum', C, x, .3)
            continue
        if q % 4 == 0 or q in (6, 14) or (m == 3 and q == 11): put('drum', K, x, .95 if q % 4 == 0 else .6); kicks.append(x)
        if q in (4, 12): put('drum', C, x, .62)
        if q % 4 == 2: put('drum', H2, x, .28, .15)
        put('drum', H1, x, .20 if q % 2 == 0 else .12, -.3 if q % 4 < 2 else .3)
        if m == 3 and q in (7, 15): put('drum', H1, x + s16 / 2, .2, .4)
        if q in (3, 10): put('drum', tone(210 if q == 3 else 160, .16, 20), x, .34, .35 if q == 3 else -.35)   # tambor de la selva
    if m in (0, 5):
        d = 4 * B; x = tt(d); put('pad', np.tanh(1.6 * filt(saw(hz(root), x) + saw(hz(root) * 1.006, x) + .6 * saw(hz(root + 7), x), 700)) * env(x, d, .05, .05), t, .42); put('bass', bass(root, round(1.8 * B, 4), 2.2), t, .4); put('bass', bass(root, round(1.8 * B, 4), 2.2), t + 2 * B, .36)
    else:
        for q, d, o in ([(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)] if m < 3 else [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]):
            if q < h: put('bass', bass(root + o, round(d * s16 * .94, 4), 3.4 if m < 3 else 4.4), t + q * s16, .6)
        for q in ([2, 6, 10, 14] if m == 1 else [0, 3, 6, 10, 12, 14]):
            if q < h: put('pad', stab(ch, round(s16 * 1.9, 4), 3600 if m == 1 else 5200), t + q * s16, .36)
    for q, g in enumerate(RIFF[k % 2]):
        if g is not None and q < h: M_ = nota(g + gd) + up; f = .26 if m in (0, 5) else .52 if m == 1 else .66; put('lead', bell(M_), t + q * s16, f, .25 * (-1) ** q); put('lead', bell(M_ + 12), t + q * s16, 0 if m in (0, 5) else .4 * f)
    if ult:
        for q in range(8, 14): put('drum', C, t + q * s16, .14 + .05 * (q - 8)); put('drum', C, t + (q + .5) * s16, .07 + .04 * (q - 8))
def piedra(f=170): x = tt(.16); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 34) + .8 * filt(noise(len(x)), [700, 3600], 'band') * np.exp(-x * 60)) * np.minimum(1, x / .002)   # losa contra losa
for O, t0 in zip(P['olas'], (.05, P['mezcla'], VUELVE)):
    for n, x0 in enumerate(O): put('fx', piedra(130 + 90 * rnd.random()), x0, .10 + .05 * rnd.random(), .5 * (-1) ** n)
    put('fx', sweep(1.1, 200, 2600), t0, .30)
put('fx', sweep(.3, 500, 5200, True), P['ESTALLA'] - .08, .3); put('fx', impact(), P['ESTALLA'] + .16, .4)
for j, r in enumerate((1, 1.5, 2, 3)): put('fx', tone(880 * r, .5, 8), P['ESTALLA'] + .16 + .04 * j, .16)
put('fx', sweep(.25, 700, 4200), 3.1, .2); put('fx', sweep(.55, 400, 5200, True), 4.42, .22); put('fx', impact(), INI, .8)
for j in range(14): put('fx', tone(900 + 60 * j, .05, 60), 3.36 + .055 * j, .12)   # el reloj se llena
for n in range(1, 21):   # segundero de madera; mas presente a los diez y con latido en los tres ultimos
    x0 = FIN - n; g = .44 if n <= 3 else .30 if n <= 10 else .17; put('fx', tone(1180 if n <= 3 else 880 if n <= 10 else 700, .10, 42), x0, g); put('fx', tone(560, .08, 50), x0 + .5, .5 * g)
    if n <= 3:
        for q in (0, .5): put('fx', tone(58, .22, 16), x0 + q, .8); put('fx', tone(52, .2, 18), x0 + q + .16, .5)
put('fx', impact(), INI + 10, .45); put('fx', sweep(1.3, 300, 8000, True), FIN - 1.3, .42); put('fx', impact(), FIN, .85)
for j, r in enumerate((1, 1.26, 1.5, 2, 2.52, 3)): put('fx', tone(587 * r, .8, 6), FIN + .05 * j, .26)
def mono_(d, a, b): x = tt(d); f = a + (b - a) * np.sin(np.pi * x / d); return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(x, d, .015, .05)
for x0, a, b in ((FIN + 1.35, 430, 820), (FIN + 1.53, 470, 940), (FIN + 1.71, 520, 1050), (INI + 6.2, 400, 620), (INI + 14.1, 420, 700), (INI + 14.3, 420, 660)): put('fx', filt(mono_(.15, a, b), [350, 2600], 'band'), x0, .17)
x = tt(12.); put('fx', filt(noise(len(x)), [3800, 6200], 'band') * (np.sin(2 * np.pi * 4.6 * x) > .2) * (.6 + .4 * np.sin(2 * np.pi * 31 * x)) * env(x, 12., 3., 2.), INI + 9, .035, .4)   # grillos al caer la noche
C_ = [c for c in P['cues'] if c.get('vis')]
for c in C_: put('fx', sweep(.22, 700, 4200), c['a'] - .04, .2); put('fx', tone(1320, .18, 18), c['a'] + .12, .10)
put('fx', tone(2100, .12, 30), C_[1]['a'] + .86, .2); put('fx', tone(2800, .3, 12), C_[1]['a'] + .93, .14)

from voz import decir
dicho = []; VC = [c for c in P['cues'] if c.get('di')] if not os.environ.get('SINVOZ') else []
for i, c in enumerate(VC):
    ini = .05 if i == 0 else .08; tope = (VC[i + 1]['a'] if i + 1 < len(VC) else D) - c['a'] - ini; x = decir(c['di'], tope, VOZ); ini += (tope - len(x) / SR - .5) if i == len(VC) - 1 else 0; x = x * min(1.6, .27 / np.sqrt((x[np.abs(x) > .05] ** 2).mean())); i0 = int((c['a'] + ini) * SR); dicho.append((i0, min(N, i0 + len(x)))); put('voz', x, c['a'] + ini, .78 if i == 0 else 1.); print(f"{c['a']:6.2f}s {len(x)/SR:4.2f}s (cabe {tope:.2f})  {c['di']}")
for (_, j), (i, _) in zip(dicho, dicho[1:]): assert j <= i, 'dos frases se pisan'

duck = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
va = np.abs(bus['voz']).max(1); va = sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), (va > .03).astype(float)).clip(0, 1); vd = (1 - .55 * va)[:, None]
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
# empieza baja y apagada, se abre al partir el reloj y vuelve a bajar en el cierre para que el bucle no se note
ts = np.arange(N) / SR; px = [0, INI - .3, INI, INI + 9.9, INI + 10, FIN - 3.1, FIN - 3, FIN, FIN + 2.9, FIN + 3.4, BUCLE, D]
niv = np.interp(ts, px, [.42, .52, .72, .76, .84, .88, .96, 1, .9, .52, .46, .42])[:, None]; bri = np.interp(ts, px, [.12, .30, .75, .85, .95, 1, 1, 1, .9, .45, .22, .12])[:, None]
mus = bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * duck[:, None] + wet * .2; mus = (filt(mus, 480) * (1 - bri) * 1.15 + mus * bri) * niv
mus = np.tanh(mus * .95 + bus['lead'] * (.55 + .45 * duck[:, None]) * (.45 + .55 * niv)) + bus['fx'] * .6 * (1 - .7 * va)[:, None]
def sobre(m):
    q = lambda x: filt(filt(x, 300, 'high'), 4000); V, M = q(bus['voz']).mean(1), q(m).mean(1); return [20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((M[i:j] ** 2).mean())) for i, j in dicho]
for k, d in enumerate(sobre(mus * vd)):
    falta = min(10, max(0, (11 if k else 7) - d)); i, j = dicho[k]; m = np.zeros(N); m[max(0, i - int(.05 * SR)):j + int(.05 * SR)] = 1; vd = vd * (10 ** (-falta * sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), m).clip(0, 1) / 20))[:, None]
print('voz sobre musica (dB):', ' '.join(f'{d:.1f}' for d in sobre(mus * vd)))
mx = filt(mus * vd + bus['voz'], 32, 'high'); mx = np.tanh(mx * .86); f = int(.012 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .68 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
