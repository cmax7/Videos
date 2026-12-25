import json, os, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
d = os.path.dirname(os.path.abspath(__file__)); P = json.load(open(d + '/boceto.json')); SR = 44100; N = int(P['dur'] * SR); m, n = np.zeros(N), np.zeros(N); rnd = np.random.default_rng(3); tt = lambda s: np.arange(int(s * SR)) / SR
def put(b, x, t, g): i = int(t * SR); x = x[:max(0, N - i)]; b[i:i + len(x)] += x * g
hz = lambda q: 440 * 2 ** ((q - 69) / 12); NOTA = [60, 62, 64, 67, 69, 72, 74, 76, 79]
def camp(q, s=.9): t = tt(s); f = hz(q); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6) + .22 * np.sin(8 * np.pi * f * t) * np.exp(-t * 14)) * np.exp(-t * 4.5) * np.minimum(t / .004, 1)
def bombo(): t = tt(.28); return np.sin(2 * np.pi * np.cumsum(48 + 190 * np.exp(-t * 38)) / SR) * np.exp(-t * 11)
def bajo(q, s): t = tt(s); return np.tanh(1.8 * sum(np.sin(2 * np.pi * hz(q) * k * t) / k for k in (1, 2, 3))) * np.exp(-t * 5) * np.minimum(t / .005, 1)
hat = lambda: sg.sosfilt(sg.butter(2, 7000 / (SR / 2), 'high', output='sos'), rnd.normal(size=int(.05 * SR))) * np.exp(-tt(.05) * 80)
for r, fin, b in ((P['rondas'][0], 6.9, .5), (P['rondas'][1], 16.2, .42)):
    k = 0; t = r['t']
    while t < fin - .05: put(m, bombo(), t, .55); put(m, hat(), t + b / 2, .1); put(m, bajo([36, 36, 32, 34][(k // 4) % 4], b * .9), t + b / 2, .2); t += b; k += 1
    for x, q in zip(r['luces'], r['orden']): put(n, camp(NOTA[q - 1]), x, .5)
    for i, q in enumerate(r['orden']): put(n, camp(NOTA[q - 1], 1.2), r['respuesta'] + i * r['paso'], .5)
    e = r['respuesta'] + len(r['orden']) * r['paso'] + .1; [put(n, camp(q, 1.4), e + i * .06, .22) for i, q in enumerate((72, 76, 79, 84))]
    x = r['pregunta']
    while x < r['respuesta'] - .1: put(n, camp(86, .12), x, .16); x += .5
[put(n, camp(q, .5), 6.95 + i * .07, .3) for i, q in enumerate((74, 78, 81, 86))]
t = tt(1.2); w = rnd.normal(size=len(t)); put(n, sg.sosfilt(sg.butter(2, [400 / (SR / 2), 5000 / (SR / 2)], 'band', output='sos'), w) * (t / 1.2) ** 2, 5.7, .12)
x = np.tanh(m * .8 + n); x[-int(.3 * SR):] *= np.linspace(1, 0, int(.3 * SR)); wf.write(d + '/../../out/bloques.wav', SR, (x / np.abs(x).max() * .85 * 32767).astype(np.int16))
