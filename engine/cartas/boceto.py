# Sonido de la muestra: electronica de ciudad nocturna que crece hasta el nivel extremo.
import json, os, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
d = os.path.dirname(os.path.abspath(__file__)) + '/../../out/'; P = json.load(open(d + 'cartas-boceto.json')); SR = 44100; N = int(P['dur'] * SR); m, n = np.zeros((N, 2)), np.zeros((N, 2)); rnd = np.random.default_rng(5); tt = lambda s: np.arange(int(s * SR)) / SR; hz = lambda q: 440 * 2 ** ((q - 69) / 12)
F = lambda x, f, k: sg.sosfilt(sg.butter(2, np.array(f) / (SR / 2), k, output='sos'), x)
def put(b, x, t, g, p=0): i = max(0, int(t * SR)); x = x[:max(0, N - i)]; b[i:i + len(x), 0] += x * g * min(1, 1 - p); b[i:i + len(x), 1] += x * g * min(1, 1 + p)
sierra = lambda f, t: sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9))
def bajo(q, s): t = tt(s); return np.tanh(1.5 * (np.sin(2 * np.pi * hz(q) * t) + .35 * F(sierra(hz(q), t), 700, 'low'))) * np.minimum(t / .008, 1) * np.exp(-t * 5)
def pulso(q, s=.32): t = tt(s); f = hz(q); return (np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) * np.exp(-t * 14) + .2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 20)) * np.exp(-t * 11) * np.minimum(t / .003, 1)
def cristal(q, s=1.1): t = tt(s); f = hz(q); return (np.sin(2 * np.pi * f * t + 1.4 * np.exp(-t * 7) * np.sin(2 * np.pi * f * 3.5 * t)) + .3 * np.sin(4.02 * np.pi * f * t)) * np.exp(-t * 4.5) * np.minimum(t / .003, 1)
def bombo(): t = tt(.32); return np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(44 + 150 * np.exp(-t * 36)) / SR)) * np.exp(-t * 10)
def caja(): t = tt(.2); return F(rnd.normal(size=len(t)), [1200, 8000], 'band') * np.exp(-t * 19)
def plato(k=60): t = tt(.09); return F(rnd.normal(size=len(t)), 8000, 'high') * np.exp(-t * k)
def soplo(s, a, b): t = tt(s); u = t / s; x = rnd.normal(size=len(t)); w = np.sin(np.pi * u) ** 1.6; return (F(x, [a, b], 'band') + .4 * np.sin(2 * np.pi * np.cumsum(a * .5 + a * .4 * np.sin(np.pi * u)) / SR)) * w
def nube(q, s): t = tt(s); return sum(F(sierra(hz(q) * (1 + e), t), 900, 'low') for e in (-.004, .003)) * np.minimum(t / .5, 1) * np.minimum((s - t) / .5, 1)
AC = [(38, (62, 65, 69, 74)), (34, (58, 62, 65, 70)), (41, (60, 65, 69, 72)), (36, (60, 64, 67, 72))]; t = 0; k = 0
while t < P['alto'] - .02:
    bpm = 120 if t < P['abre'] else 138 if t < P['evento'] else 168; b = 60 / bpm; fz = .45 if t < P['ya'] else .75 if t < P['abre'] else .92 if t < P['evento'] else 1.05; r, ch = AC[(k // 8) % 4]
    if k % 8 == 0:
        for q in ch[:3]: put(m, nube(q - 12, 8 * b + .3), t, .035 * fz)
    for j in range(4): put(m, pulso(ch[(k * 4 + j) % 4] + (12 if j == 3 else 0)), t + j * b / 4, .13 * fz, (-.4, .4)[j % 2]); put(m, plato(80), t + j * b / 4, (.05, .03, .1, .03)[j] * fz)
    put(m, bajo(r, b * .5), t, .42 * fz); put(m, bajo(r, b * .5), t + b / 2, .42 * fz)
    if t >= P['ya'] - .1 or k % 2 == 0: put(m, bombo(), t, .62 * fz)
    if k % 2 and t > P['ya']: put(m, caja(), t, .22 * fz)
    t += b; k += 1
def toc(): t = tt(.1); return np.sin(2 * np.pi * np.cumsum(130 + 260 * np.exp(-t * 70)) / SR) * np.exp(-t * 42) + .5 * F(rnd.normal(size=len(t)), [1500, 7000], 'band') * np.exp(-t * 90)
for c in P['C']: put(n, toc(), c['t'] + c['d'] - .03, .5 if c['t'] < P['evento'] else .2)
for c in P['C']: p = ((c['a'] % 3) - 1) * .4; put(n, soplo(c['d'] + .08, 900, 5200), c['t'] - .02, .2, p); put(n, cristal(86 + (c['a'] * 5) % 12, .35), c['t'] + c['d'] - .02, .09, -p)
put(n, soplo(.5, 500, 4000), P['tapa'], .4); put(n, cristal(74, .8), P['tapa'] + .4, .25); [put(n, cristal(q, 1.2), P['ya'], .22) for q in (74, 81, 86)]
put(n, soplo(1.0, 300, 3000), P['abre'] - .1, .55); [put(n, cristal(q, .9), P['abre'] + .75 + i * .07, .22) for i, q in enumerate((74, 78, 81, 86))]
t = tt(1.3); put(n, F(rnd.normal(size=len(t)), [400, 6000], 'band') * (t / 1.3) ** 3, P['evento'] - 1.3, .4); t = tt(2.6); put(n, np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(30 + 120 * np.exp(-t * 6)) / SR)) * np.exp(-t * 1.7), P['evento'], .85)
L = P['alto'] + .8 - P['evento']; t = tt(L); put(n, F(rnd.normal(size=len(t)), [180, 1100], 'band') * (.6 + .4 * np.sin(2 * np.pi * 1.1 * t)) * np.minimum(t / .5, 1) * np.minimum((L - t) / .7, 1), P['evento'], .22)
t = tt(5.4); put(m, sum(np.sin(2 * np.pi * hz(q) * t) for q in (38, 45, 50)) * np.minimum(t / .4, 1) * np.minimum((5.4 - t) / 1, 1), P['alto'] + .1, .07)
put(n, soplo(.9, 300, 2500), P['alto'], .4)
for i, x in enumerate(np.arange(P['pregunta'], P['respuesta'] - .1, .5)): put(n, pulso(74, .2), x, .3); put(m, bombo(), x, .5)
t = tt(1.1); put(n, F(rnd.normal(size=len(t)), 6000, 'low') * (t / 1.1) ** 3, P['respuesta'] - 1.1, .22); [put(n, cristal(q, 2.), P['respuesta'] + .08 + i * .07, .24, (-.3, .3)[i % 2]) for i, q in enumerate((62, 69, 74, 78, 81, 86))]; put(n, bombo(), P['respuesta'], .9)
for i in range(7): put(n, toc(), P['respuesta'] + 1.27 + i * .07, .35)
ir = rnd.normal(size=(int(1.5 * SR), 2)) * np.exp(-tt(1.5) * 4)[:, None]; seco = m * .8 + n; eco = np.stack([sg.fftconvolve(F(seco[:, c], 250, 'high'), ir[:, c])[:N] for c in (0, 1)], 1); x = np.tanh(1.1 * (seco + eco * .012)); x[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR))[:, None]; wf.write(d + 'cartas.wav', SR, (x / np.abs(x).max() * .86 * 32767).astype(np.int16))
