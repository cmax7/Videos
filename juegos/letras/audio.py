"""Musica calmada para los retos de concentracion (colchon suave, kalimba, bajo redondo, pulso apenas marcado a 72 por minuto) y efectos con cuerpo: golpes contra la piedra, cronometro, cuenta, temblor y apagon. Todo lo que suena despues del final entra por el comienzo, asi el bucle no se nota.
Uso: JUEGO=letras python3 juegos/letras/audio.py salida.wav Fenrir"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, os, subprocess, sys
AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQ, '..', '..', 'motor', 'comun', 'sonido')); os.environ['JUEGO'] = 'letras'
P = json.loads(subprocess.check_output(['node', os.path.join(AQ, 'timeline.mjs')])); VOZ = sys.argv[2] if len(sys.argv) > 2 else 'Fenrir'; SR = 44100; D = P['duration']; N = int(round(D * SR)); rnd = np.random.default_rng(7); B = P['B']; F1, F2 = P['F']
bus = {k: np.zeros((N, 2)) for k in ('pad', 'kal', 'bajo', 'per', 'fx', 'voz')}; hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR; noise = lambda n: rnd.normal(size=n)
def put(b, x, t, g=1., pan=0.):
    if x.ndim == 1: x = np.stack([x * np.sqrt(1 - pan), x * np.sqrt(1 + pan)], 1)
    i = int(round(t * SR)); j = (i + np.arange(len(x))) % N; np.add.at(bus[b], j, x * g)   # lo que pasa del final sigue en el comienzo
def filt(x, f, kind='low', o=2): return sg.sosfilt(sg.butter(o, np.array(f) / (SR / 2), kind, output='sos'), x, axis=0)
def curva(d, a, r): t = tt(d); return np.sin(np.pi / 2 * np.minimum(1, t / a)) ** 2 * np.sin(np.pi / 2 * np.minimum(1, (d - t) / r)).clip(0) ** 2
@functools.cache
def kalimba(m, d=2.6):
    t = tt(d); f = hz(m); x = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.4) + .30 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4) + .16 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * 16); return x * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .2)
def colchon(notas, d):
    t = tt(d); L = np.zeros((len(t), 2))
    for m in notas:
        for k, (c, p) in enumerate(((-.05, .3), (.05, .7), (0, .5))): ph = rnd.random() * 6.28; w = 2 * np.pi * hz(m + c) * t + ph; y = np.sin(w) + .28 * np.sin(2 * w) + .12 * np.sin(3 * w); L[:, 0] += y * (1 - p); L[:, 1] += y * p
    return L * curva(d, 1.0, 1.3)[:, None] / len(notas)
def tone(f, d, dec=8): t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * dec) * np.minimum(t / .004, 1) * np.minimum(1, (d - t) / .02)
def soplo(d, lo, hi): n = int(d * SR); return filt(noise(n), [lo, hi], 'band') * np.sin(np.pi * np.arange(n) / n) ** 2
# acordes en re menor, uno cada dos medios compases (3.33 s); el ultimo medio compas prepara la vuelta al comienzo
AC = {'Dm9': (38, (57, 60, 64, 65)), 'Bb': (34, (58, 62, 65, 69)), 'F': (41, (57, 60, 65, 67)), 'C': (36, (55, 60, 62, 64)), 'Gm': (43, (58, 62, 65, 67)), 'Am': (45, (57, 60, 64, 67))}
CAN = ['Dm9', 'Bb', 'Gm', 'Am', 'Dm9', 'Bb', 'Gm', 'Dm9', 'Am', 'Gm', 'Dm9', 'Bb', 'F', 'C', 'Bb', 'F', 'Am']; M = 4 * B; busca = lambda t: any(f['INI'] - .1 <= t < f['FIN'] - .1 for f in (F1, F2))
MEL = [[(0, 74), (3, 77), (6, 76), (10, 72)], [(0, 77), (4, 74), (7, 70), (12, 72)], [(0, 72), (3, 76), (6, 79), (11, 77)], [(0, 76), (5, 74), (8, 72), (13, 67)]]
for k, c in enumerate(CAN):
    t = 2 * k * M; d = 2 * M; ba, ch = AC[c]; put('pad', colchon(ch, d + 1.3), t - .25, 1.)
    for q in (0, 1.5 * M) if d > M else (0,): x = tt(1.5); put('bajo', (np.sin(2 * np.pi * hz(ba) * x) + .35 * np.sin(4 * np.pi * hz(ba) * x) + .12 * np.sin(6 * np.pi * hz(ba) * x)) * np.exp(-x * 1.7) * np.minimum(1, x / .02) * np.minimum(1, (1.5 - x) / .1), t + q, 1. if q == 0 else .6)
    for q, m in MEL[k % 4]:   # melodia lenta: una nota cada segundo y medio, con eco
        if q * B / 2 >= d: continue
        for e, g in ((0, 1.), (3 * B / 2, .30), (3 * B, .13)): put('kal', kalimba(m), t + q * B / 2 + e, g, (.25 if q % 2 else -.25) * (-1 if e else 1))
    for q in range(int(round(d / B))):   # pulso suave solo mientras se busca
        x0 = t + q * B
        if not busca(x0): continue
        if q % 4 == 0: x = tt(.32); put('per', np.sin(2 * np.pi * np.cumsum(48 + 45 * np.exp(-x * 30)) / SR) * np.exp(-x * 11) * np.minimum(1, x / .004), x0, .8)
        if q % 2 == 1: x = tt(.12); put('per', filt(noise(len(x)), [5000, 9000], 'band') * np.exp(-x * 34) * np.minimum(1, x / .012), x0, .16, .3)
        if q % 8 in (2, 5): put('kal', kalimba(ch[(k + q) % 4] + 12), x0, .22, -.4)
# efectos: cada movimiento de la pantalla tiene su golpe
def mezcla(*L): n = max(len(x) for x in L); y = np.zeros(n); [y.__iadd__(np.pad(x, (0, n - len(x)))) for x in L]; return y
def ruido(d, banda, cae, a=.002): x = tt(d); return filt(noise(len(x)), banda, 'band') * np.exp(-x * cae) * np.minimum(1, x / a)
def bum(f=46, d=1.3, cae=4.): x = tt(d); return np.tanh(2.0 * np.sin(2 * np.pi * np.cumsum(f + 95 * np.exp(-x * 26)) / SR) * np.exp(-x * cae)) * np.minimum(1, (d - x) / .1)
def tambor(f): x = tt(.9); return mezcla(np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f * (1 + .7 * np.exp(-x * 30))) / SR) * np.exp(-x * 6)), .8 * ruido(.12, [300, 2600], 45))
def gong(f=98, d=3.): x = tt(d); return sum(g * np.sin(2 * np.pi * f * k * x + i) * np.exp(-x * c) for i, (k, g, c) in enumerate(((1, 1, 1.3), (1.48, .7, 1.7), (2.03, .8, 2.1), (2.74, .55, 2.6), (3.76, .45, 3.4), (5.1, .35, 4.5)))) * np.minimum(1, x / .006) * np.minimum(1, (d - x) / .3) / 2
def metal(f=1250, d=1.1): x = tt(d); return sum(g * np.sin(2 * np.pi * f * k * x) * np.exp(-x * c) for k, g, c in ((1, 1, 6), (1.51, .6, 8), (2.37, .5, 11), (3.13, .35, 15))) * np.minimum(1, x / .001) * np.minimum(1, (d - x) / .1) / 2
def losa(f): x = tt(.16); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 32) + .75 * filt(noise(len(x)), [600, 3200], 'band') * np.exp(-x * 50)) * np.minimum(1, x / .002)
def raspa(d, lo=180, hi=1300): x = tt(d); n = len(x); g = np.abs(filt(noise(n), 38)); return filt(noise(n), [lo, hi], 'band') * (.35 + g / g.max()) * np.sin(np.pi * x / d) ** .6
def sube_(d, lo, hi): # soplo que crece hasta el golpe
    n = int(d * SR); u = np.arange(n) / n; A, Bb = filt(noise(n), [lo, lo * 3], 'band'), filt(noise(n), [hi / 3, hi], 'band'); return (A * (1 - u) + Bb * u) * u ** 2.2
def latido(t, g): put('fx', bum(50, .35, 12), t, g); put('fx', bum(44, .32, 13), t + .19, .65 * g)
def campanas(t, L, g=.3, paso=.09):
    for j, m in enumerate(L): put('fx', kalimba(m), t + paso * j, g, .3 * (-1) ** j)
for O in P['olas']:
    for n, x0 in enumerate(O): put('fx', losa(120 + 90 * rnd.random()), x0, .20 + .10 * rnd.random(), .5 * (-1) ** n)
    put('fx', soplo(1.1, 250, 2400), O[0] - .3, .22)
# el ojo: piedra que se abre, mira y parpadea
for x0, d, g in ((-.42, .45, .55), (.20, .20, .34), (.60, .26, .38), (1.02, .20, .30), (1.80, .26, .5)): put('fx', raspa(d), (x0 + D) % D, g)
for x0 in (1.38, 1.50, 2.0): put('fx', losa(95), x0, .55)
put('fx', bum(55, .9, 5), 0., .45)
for F in (F1, F2):
    put('fx', sube_(.55, 200, 5200), F['choca'] - .55, .95); put('fx', mezcla(bum(42, 1.5, 3.4), .7 * ruido(.5, [200, 3800], 11)), F['choca'], 1.1); campanas(F['choca'] + .05, (62, 69, 74, 81), .34, .04)
    put('fx', sube_(.28, 500, 6500), F['reloj'] - .12, .8); g0 = F['reloj'] + .16; put('fx', mezcla(bum(50, 1.2, 4.2), .55 * metal(1180), .55 * metal(1764, .8), .6 * ruido(.3, [300, 5000], 16)), g0, 1.0)
    for j in range(10): put('fx', tone(1250 + 75 * j, .06, 60), F['reloj'] + .28 + .066 * j, .30)
    put('fx', soplo(.5, 500, 5000), F['sube'] - .02, .42); put('fx', metal(2200, .4), F['sube'] + .46, .16)
    for j, x0 in enumerate(F['cuenta']): put('fx', mezcla(tambor(62 + 7 * j), .5 * gong(110 * 2 ** (j * 2 / 12), 1.4)), x0, 1.05); put('fx', tone(1400, .08, 45), x0, .25)
    put('fx', sube_(.75, 250, 7000), F['mez'] - .70, .85); put('fx', mezcla(bum(40, 1.4, 3.6), .8 * ruido(.7, [250, 6000], 8)), F['mez'] + .04, 1.0); put('fx', gong(130.8, 3.), F['ya'], .75); campanas(F['ya'], (74, 81, 86), .4, .03)
    for n in range(1, 11):   # tic y tac del cronometro
        x0 = F['FIN'] - n; g = .62 if n <= 3 else .42; put('fx', mezcla(tone(1500 if n <= 3 else 1180, .10, 44), .7 * ruido(.03, [2000, 7000], 120)), x0, g); put('fx', mezcla(tone(820, .09, 50), .5 * ruido(.03, [1500, 5000], 130)), x0 + .5, .55 * g)
        if n <= 3: latido(x0, .85)
    put('fx', sube_(.5, 300, 6000), F['FIN'] - .5, .6); put('fx', mezcla(.8 * bum(52, 1., 5), .4 * ruido(.5, [1500, 8000], 9)), F['FIN'], .8); campanas(F['FIN'], (74, 77, 81, 86, 89, 93), .50, .07); put('fx', soplo(.6, 300, 2600), F['FIN'] + .05, .34)
    def chillido(d, a, b): x = tt(d); f = a + (b - a) * np.sin(np.pi * x / d); return filt(np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f) / SR)), [350, 2600], 'band') * np.minimum(1, x / .015) * np.minimum(1, (d - x) / .05)
    for x0, a1, b1 in ((1.12, 430, 820), (1.30, 470, 940)): put('fx', chillido(.14, a1, b1), F['FIN'] + x0, .16)
# la mitad: temblor, se apagan las antorchas, el ojo rojo, vuelve el fuego
OS, OJ, LZ = P['OSCURO'], P['OJO2'], P['LUZ']; d = OS - F1['vuelve'] + .15; x = tt(d); n = len(x); g = np.abs(filt(noise(n), 14)); put('fx', filt(noise(n), [32, 210], 'band') * (.5 + g / g.max()) * np.sin(np.pi / 2 * np.minimum(1, x / .8)) * np.minimum(1, (d - x) / .15), F1['vuelve'], 2.6)
for k in range(22): put('fx', losa(80 + 70 * rnd.random()), F1['vuelve'] + .2 + (d - .3) * rnd.random(), .34, 1.2 * rnd.random() - .6)
put('fx', ruido(.7, [250, 3000], 7, .02), OS, .85); put('fx', bum(38, 1.6, 2.6), OS + .1, .8)
latido(OS + .42, .7)
put('fx', raspa(.42, 120, 900), OJ - .02, .95); x = tt(1.9); put('fx', np.tanh(1.5 * sum(np.sin(2 * np.pi * f * x + i) for i, f in enumerate((55, 58.3, 82.4, 110.6)))) * np.minimum(1, x / .08) * np.exp(-x * .9) * np.minimum(1, (1.9 - x) / .3), OJ + .12, .42); put('fx', mezcla(bum(36, 1.6, 2.6), .5 * gong(69, 2.)), OJ + .16, 1.0)
for x0 in (OJ + .60, OJ + .82): put('fx', raspa(.18, 150, 1000), x0, .5)
latido(OJ + 1.05, .6); put('fx', raspa(.2, 150, 1000), OJ + 1.44, .6)
put('fx', mezcla(ruido(1.1, [180, 2600], 4, .05), .6 * bum(60, .7, 7)), LZ - .03, .95)
x = tt(12.); put('fx', filt(noise(len(x)), [3900, 5600], 'band') * (np.sin(2 * np.pi * 4.6 * x) > .2) * (.6 + .4 * np.sin(2 * np.pi * 31 * x)) * curva(12., 3., 3.), F2['INI'] - .5, .045, .4)   # grillos en la noche
# llamados del final: teclado, enviar y corazon; boton de seguir; tres envios que llegan
CO, SG, CM = [c['a'] for c in P['cues'] if c.get('vis')]
for j in range(15): put('fx', mezcla(tone(1700 + 300 * rnd.random(), .04, 90), .8 * ruido(.025, [1800, 6000], 150)), CO + .45 + j * .067, .26)
put('fx', soplo(.35, 700, 5200), CO + 1.66, .45); campanas(CO + 1.86, (81, 86, 93), .42, .05); put('fx', bum(80, .25, 18), CO + 1.86, .4)
put('fx', soplo(.3, 600, 4200), SG + .05, .3); put('fx', mezcla(tone(1900, .08, 50), ruido(.02, [2000, 7000], 160)), SG + .86, .45); campanas(SG + .92, (79, 84), .36, .06)
put('fx', soplo(.3, 600, 4200), CM + .05, .3); put('fx', sube_(.3, 400, 3000), CM + .42, .35); put('fx', soplo(.55, 600, 6000), CM + .72, .6)
for j, m in enumerate((81, 84, 88)): put('fx', kalimba(m), CM + 1.22 + .06 * j, .5); put('fx', bum(90, .2, 20), CM + 1.22 + .06 * j, .25)

from voz import decir
dicho = []; VC = [c for c in P['cues'] if c.get('di')] if not os.environ.get('SINVOZ') else []; X = []
for c in VC:
    x = decir(c['di'], 9, VOZ); ini = c['a'] + (.05 if c['a'] == 0 else .08)
    on = np.flatnonzero(np.abs(x) > .03); x = x[max(0, on[0] - 900):on[-1] + 1800]; q = np.abs(x) > .025; f = np.flatnonzero(q); hue = [(f[i], f[i + 1]) for i in range(len(f) - 1) if f[i + 1] - f[i] > .3 * SR]
    for i, j in hue[::-1]: x = np.concatenate([x[:i + int(.09 * SR)], x[j - int(.07 * SR):]])   # pausas largas del narrador
    if c.get('golpe'): ini = c['a'] - .03
    X.append([ini, x])
X[-1][0] = D - .5 - len(X[-1][1]) / SR
for (a, x), (b, _), c in zip(X, X[1:], VC[1:]):   # la cuenta va pegada: cada golpe corta con suavidad la cola del anterior
    m = int((b - a) * SR) - 60
    if c.get('golpe') and m < len(x): k = int(.07 * SR); X[[q[1] is x for q in X].index(True)][1] = x[:m] * np.minimum(1, np.arange(m, 0, -1) / k)
for i, (c, (ini, x)) in enumerate(zip(VC, X)):
    x = x * min(1.9, .20 / np.sqrt((x[np.abs(x) > .05] ** 2).mean())); i0 = int(ini * SR); dicho.append((i0, i0 + len(x))); put('voz', x, ini); print(f"{ini:6.2f} a {ini + len(x)/SR:5.2f} s  {c['di']}")
for (_, j), (i, _) in zip(dicho, dicho[1:]): assert j <= i, 'dos frases se pisan'

ir = noise(int(2.4 * SR) * 2).reshape(-1, 2) * np.exp(-tt(2.4) * 2.6)[:, None]; ir = filt(filt(ir, 4200), 300, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); seco = bus['kal'] + .35 * bus['pad'] + .25 * bus['fx']; eco = np.fft.irfft(np.fft.rfft(seco, axis=0) * np.fft.rfft(np.concatenate([ir, np.zeros((N - len(ir), 2))]), axis=0), N, axis=0)   # reverberacion circular
niv = lambda x, db: x * 10 ** (db / 20) / np.sqrt((x ** 2).mean())
mus = niv(bus['pad'], -31) + niv(bus['kal'], -29.5) + niv(bus['bajo'], -32) + bus['per'] * .10 + niv(eco, -34); fx = bus['fx'] * .29; calla = np.interp(np.arange(N) / SR, [OS - .1, OS + .15, LZ - .05, LZ + .3], [1, .08, .08, 1]); mus = mus * calla[:, None]
va = np.abs(bus['voz']).max(1); va = sg.sosfiltfilt(sg.butter(1, 3, fs=SR, output='sos'), (va > .02).astype(float)).clip(0, 1); fondo = (mus * (1 - .6 * va)[:, None] + fx * (1 - .62 * va)[:, None])
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); print('voz sobre el fondo (dB):', ' '.join(f"{db(bus['voz'][i:j]) - db(fondo[i:j]):.1f}" for i, j in dicho))
mx = fondo + bus['voz']; mx = np.where(np.abs(mx) > .55, np.sign(mx) * (.55 + .31 * np.tanh((np.abs(mx) - .55) / .31)), mx); mx *= .84; wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); wf.write(sys.argv[1].replace('.wav', '-fondo.wav'), SR, (fondo * 32767).astype(np.int16)); print('listo', round(D, 2))
