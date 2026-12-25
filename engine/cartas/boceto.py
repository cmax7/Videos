import json, os, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
d = os.path.dirname(os.path.abspath(__file__)) + '/../../out/'; P = json.load(open(d + 'cartas-boceto.json')); SR = 44100; N = int(P['dur'] * SR); m, n = np.zeros(N), np.zeros(N); rnd = np.random.default_rng(3); tt = lambda s: np.arange(int(s * SR)) / SR
def put(b, x, t, g): i = max(0, int(t * SR)); x = x[:max(0, N - i)]; b[i:i + len(x)] += x * g
F = lambda x, f, k: sg.sosfilt(sg.butter(2, np.array(f) / (SR / 2), k, output='sos'), x); hz = lambda q: 440 * 2 ** ((q - 69) / 12)
def camp(q, s=.9): t = tt(s); f = hz(q); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6)) * np.exp(-t * 5) * np.minimum(t / .004, 1)
def bajo(q, s=.42): t = tt(s); f = hz(q); return np.tanh(1.6 * (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .25 * np.sin(6 * np.pi * f * t))) * np.exp(-t * 6) * np.minimum(t / .006, 1)
def piano(q): t = tt(.35); f = hz(q); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 for k in (1, 2, 3, 4, 5)) * np.exp(-t * 9) * np.minimum(t / .003, 1)
def bombo(): t = tt(.25); return np.sin(2 * np.pi * np.cumsum(50 + 170 * np.exp(-t * 40)) / SR) * np.exp(-t * 13)
def caja(): t = tt(.16); return F(rnd.normal(size=len(t)), [900, 7000], 'band') * np.exp(-t * 24)
def plato(): t = tt(.07); return F(rnd.normal(size=len(t)), 7500, 'high') * np.exp(-t * 55)
def roce(s): t = tt(s); u = t / s; return F(rnd.normal(size=len(t)), [1500, 6500], 'band') * np.sin(np.pi * u) ** 1.5
def golpe(): t = tt(.09); return F(rnd.normal(size=len(t)), [500, 4500], 'band') * np.exp(-t * 60) + .6 * np.sin(2 * np.pi * 160 * t) * np.exp(-t * 45)
# musica: bajo caminante de casino que acelera con el nivel
t = 0; k = 0; L = [38, 41, 45, 44, 43, 46, 45, 40]
while t < P['alto']:
    b = .5 if t < 6.9 else .43 if t < P['evento'] else .33; g = .55 if t < P['ya'] else 1; put(m, bajo(L[k % 8], b * .95), t, .5 * g); put(m, plato(), t + b * .66, .16 * g); put(m, bombo(), t, .45 * g)
    if k % 2: put(m, caja(), t, .28 * g); [put(m, piano(q), t + b * .66, .1 * g) for q in ((62, 65, 69, 72) if k % 8 < 4 else (61, 64, 67, 70))]
    t += b; k += 1
for c in P['C']: put(n, roce(c['d']), c['t'], .5); put(n, golpe(), c['t'] + c['d'] - .03, .45)
put(n, roce(.4), P['tapa'], .6); put(n, golpe(), P['tapa'] + .38, .8); put(n, camp(86, 1.), P['ya'], .35); put(n, camp(81, 1.), P['ya'], .25)
for j, (x, _) in enumerate(P['niveles'][1:]): [put(n, camp(q + 3 * j, .5), x + i * .07, .25) for i, q in enumerate((74, 78, 81, 86))]
t = tt(1.4); put(n, np.tanh(2 * np.sin(2 * np.pi * np.cumsum(40 + 110 * np.exp(-t * 9)) / SR)) * np.exp(-t * 3), P['evento'], .8)
for x in np.arange(P['pregunta'], P['respuesta'] - .1, .55): put(n, camp(86, .1), x, .2); put(m, bombo(), x, .4)
t = tt(1.2); put(n, F(rnd.normal(size=len(t)), 5000, 'low') * (t / 1.2) ** 2, P['respuesta'] - 1.2, .15); [put(n, camp(q, 1.6), P['respuesta'] + .1 + i * .08, .3) for i, q in enumerate((69, 74, 78, 81, 86))]; put(n, bombo(), P['respuesta'], .8)
for i in range(5): put(n, golpe(), P['respuesta'] + 1 + i * .07, .3)
def burbuja(f): t = tt(.11); return np.sin(2 * np.pi * np.cumsum(f * (1 + 9 * t)) / SR) * np.exp(-t * 32) * np.minimum(t / .004, 1)
for x in np.arange(.2, P['dur'] - .5, .37): put(n, burbuja(rnd.uniform(320, 900)), x + rnd.uniform(0, .25), .13)
for c in P['C']: put(n, burbuja(420 + 60 * c['a']), c['t'], .3)
for i in range(14): put(n, burbuja(300 + 60 * i), P['evento'] + i * .06, .25)
x = np.tanh(m * .8 + n); x[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR)); wf.write(d + 'cartas.wav', SR, (x / np.abs(x).max() * .85 * 32767).astype(np.int16))
