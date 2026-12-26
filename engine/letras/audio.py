"""Musica calmada para los retos de concentracion: colchon suave, kalimba, bajo redondo y un pulso apenas marcado a 72 por minuto. Todo lo que suena despues del final entra por el comienzo, asi el bucle no se nota.
Uso: JUEGO=letras python3 engine/letras/audio.py salida.wav Fenrir"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, os, subprocess, sys
AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQ, '..')); os.environ['JUEGO'] = 'letras'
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
CAN = ['Dm9', 'Bb', 'F', 'C', 'Dm9', 'Bb', 'Gm', 'Dm9', 'Bb', 'F', 'C', 'Bb', 'F']; M = 4 * B; busca = lambda t: any(f['INI'] - .1 <= t < f['FIN'] - .1 for f in (F1, F2))
MEL = [[(0, 74), (3, 77), (6, 76), (10, 72)], [(0, 77), (4, 74), (7, 70), (12, 72)], [(0, 72), (3, 76), (6, 79), (11, 77)], [(0, 76), (5, 74), (8, 72), (13, 67)]]
for k, c in enumerate(CAN + ['Am']):
    t = 2 * k * M; d = 2 * M if k < 13 else M; ba, ch = AC[c]; put('pad', colchon(ch, d + 1.3), t - .25, 1.)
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
# efectos suaves: losas, reloj de madera, campanitas
def losa(f): x = tt(.14); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 36) + .35 * filt(noise(len(x)), [500, 2200], 'band') * np.exp(-x * 55)) * np.minimum(1, x / .004)
for O in P['olas']:
    for n, x0 in enumerate(O): put('fx', losa(140 + 80 * rnd.random()), x0, .075 + .03 * rnd.random(), .5 * (-1) ** n)
    put('fx', soplo(1.2, 300, 1800), O[0] - .3, .07)
def campanas(t, L, g=.3, paso=.09):
    for j, m in enumerate(L): put('fx', kalimba(m), t + paso * j, g, .3 * (-1) ** j)
for F in (F1, F2):
    campanas(F['estalla'] + .1, (81, 86, 88), .16, .06); campanas(F['INI'], (69, 74), .30, .05); campanas(F['FIN'], (74, 77, 81, 86, 89), .24)
    for n in range(1, 11): x0 = F['FIN'] - n; g = .24 if n <= 3 else .13; put('fx', tone(1050 if n <= 3 else 820, .09, 48), x0, g); put('fx', tone(620, .08, 55), x0 + .5, .4 * g)
    for n in (3, 2, 1): put('fx', tone(62, .25, 14), F['FIN'] - n, .32); put('fx', tone(56, .22, 16), F['FIN'] - n + .17, .2)
x = tt(12.); put('fx', filt(noise(len(x)), [3900, 5600], 'band') * (np.sin(2 * np.pi * 4.6 * x) > .2) * (.6 + .4 * np.sin(2 * np.pi * 31 * x)) * curva(12., 4., 3.), 25., .018, .4)   # grillos al caer la noche
C_ = [c for c in P['cues'] if c.get('vis')]
for c in C_: campanas(c['a'] + .08, (79, 84), .15, .07)
put('fx', tone(1900, .1, 34), C_[1]['a'] + .86, .12)

from voz import decir
dicho = []; VC = [c for c in P['cues'] if c.get('di')] if not os.environ.get('SINVOZ') else []; X = []
for c in VC:
    x = decir(c['di'], 9, VOZ); ini = c['a'] + (.05 if c['a'] == 0 else .08)
    if c['di'].endswith('¡Ya!'):   # el "¡Ya!" cae justo cuando parte el reloj
        h = SR // 100; e = np.array([np.abs(x[i:i + h]).max() for i in range(0, len(x) - h, h)]); on = e > .05; f = np.flatnonzero(on)[-1]; hueco = 0; k = f
        while hueco < 12: hueco = 0 if on[k] else hueco + 1; k -= 1
        ini = c['a'] - (k + 13) * .01 - .03
    X.append([ini, x])
X[-1][0] = D - .5 - len(X[-1][1]) / SR
for i, (c, (ini, x)) in enumerate(zip(VC, X)):
    x = x * min(1.9, .20 / np.sqrt((x[np.abs(x) > .05] ** 2).mean())); i0 = int(ini * SR); dicho.append((i0, i0 + len(x))); put('voz', x, ini); print(f"{ini:6.2f} a {ini + len(x)/SR:5.2f} s  {c['di']}")
for (_, j), (i, _) in zip(dicho, dicho[1:]): assert j <= i, 'dos frases se pisan'

ir = noise(int(2.4 * SR) * 2).reshape(-1, 2) * np.exp(-tt(2.4) * 2.6)[:, None]; ir = filt(filt(ir, 4200), 300, 'high'); ir /= np.sqrt((ir ** 2).sum(0)); seco = bus['kal'] + .35 * bus['pad'] + .4 * bus['fx']; eco = np.fft.irfft(np.fft.rfft(seco, axis=0) * np.fft.rfft(np.concatenate([ir, np.zeros((N - len(ir), 2))]), axis=0), N, axis=0)   # reverberacion circular
niv = lambda x, db: x * 10 ** (db / 20) / np.sqrt((x ** 2).mean())
mus = niv(bus['pad'], -31) + niv(bus['kal'], -29.5) + niv(bus['bajo'], -32) + bus['per'] * .10 + niv(eco, -34); fx = bus['fx'] * .42
va = np.abs(bus['voz']).max(1); va = sg.sosfiltfilt(sg.butter(1, 3, fs=SR, output='sos'), (va > .02).astype(float)).clip(0, 1); fondo = (mus * (1 - .6 * va)[:, None] + fx * (1 - .65 * va)[:, None])
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); print('voz sobre el fondo (dB):', ' '.join(f"{db(bus['voz'][i:j]) - db(fondo[i:j]):.1f}" for i, j in dicho))
mx = fondo + bus['voz']; mx = np.where(np.abs(mx) > .6, np.sign(mx) * (.6 + .3 * np.tanh((np.abs(mx) - .6) / .3)), mx); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); wf.write(sys.argv[1].replace('.wav', '-fondo.wav'), SR, (fondo * 32767).astype(np.int16)); print('listo', round(D, 2))
