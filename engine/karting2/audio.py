"""Audio completo del karting 2: la cancion aprobada (cancion.py) mas la voz, los llamados del cierre y los fuegos artificiales. python3 engine/karting2/audio.py out/karting-02.wav"""
import json, os, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
A = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(A, '..', '..'); M = os.path.join(R, 'out', 'invierno.wav'); SR = 44100; rnd = np.random.default_rng(3)
if not os.path.exists(M) or os.path.getmtime(M) < os.path.getmtime(os.path.join(A, 'cancion.py')): subprocess.run([sys.executable, os.path.join(A, 'cancion.py'), M], check=True, stdout=subprocess.DEVNULL)
P = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{plan}} from '{A}/guion.mjs'; console.log(JSON.stringify(plan()))"]))
mus = wf.read(M)[1] / 32768.; N = len(mus); D = N / SR; voz = np.zeros(N); fx = np.zeros((N, 2)); so = lambda f, k, o=2: sg.butter(o, f, k, fs=SR, output='sos'); fl = lambda x, f, k='low', o=2: sg.sosfilt(so(f, k, o), x, axis=0); tt = lambda d: np.arange(int(d * SR)) / SR
def lee(n):
    r, x = wf.read(os.path.join(R, 'voces', 'Achird', f'karting2-{n}.wav')); x = x / 32768.; k = np.flatnonzero(abs(x) > .012); return x[max(0, k[0] - 200):k[-1] + 700], r
def frase(n):   # "listo" y "facil" traen dos partes con una pausa larga: se usan por separado, sin estirar ni comprimir
    parte = {'listo': ('listo', 0), 'ya': ('listo', 1), 'facil': ('facil', 0), 'comenta': ('facil', 1)}.get(n); x, r = lee(parte[0] if parte else n)
    if parte:
        h = r // 100; q = np.flatnonzero(np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x), h)]) > .008); j = max(range(len(q) - 1), key=lambda i: q[i + 1] - q[i]); x = x[:(q[j] + 4) * h] if parte[1] == 0 else x[max(0, (q[j + 1] - 2) * h):]
    if n == 'manda':   # la risa y la frase van seguidas: la espera del medio se acorta, la voz no se toca
        h = r // 100; q = np.flatnonzero(np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x), h)]) > .008); j = max(range(len(q) - 1), key=lambda i: q[i + 1] - q[i]); x = np.concatenate([x[:(q[j] + 9) * h], x[max(0, (q[j + 1] - 9) * h):]]); print('risa hasta', round(q[j] / 100, 2), 'frase desde', round((q[j] + 18) / 100, 2))
    x = sg.resample_poly(x, SR // 300, r // 300); x = fl(x, 85, 'high'); x = x + .22 * fl(x, [2500, 7000], 'band'); e = np.sqrt(sg.sosfiltfilt(so(12, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .03) ** .4; f = 300; x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return np.tanh(x / np.sqrt((x[abs(x) > .05 * abs(x).max()] ** 2).mean()) * .20 * 1.05)
fin = 0; dicho = []
for n, t in P['voces']:
    x = frase(n); i = int(t * SR); print(f'{n:9s} {t:6.2f} - {t + len(x) / SR:6.2f}', '' if t >= fin - .01 else f'<- SE PISA {fin - t:.2f}', '' if t + len(x) / SR <= D else '<- SE CORTA'); fin = t + len(x) / SR; x = x[:N - i] * {'ya': 1.35, 'rapido': 1.12, 'ultimo': 1.15}.get(n, 1); voz[i:i + len(x)] += x; dicho.append((n, i, i + len(x)))
def put(x, t, g=1., pan=0.):
    i = int(t * SR); x = x[:max(0, N - i)]; a = (pan + 1) * np.pi / 4; fx[i:i + len(x)] += g * (x[:, None] * [np.cos(a), np.sin(a)] * 1.414)
tono = lambda f, d, k: np.sin(2 * np.pi * f * tt(d)) * np.exp(-tt(d) * k); soplo = lambda d, a, b: (lambda x: fl(rnd.standard_normal(len(x)), [a, b], 'band') * np.sin(np.pi * x / d) ** 2)(tt(d))
C = {c['vis']: c['a'] for c in P['cues'] if c.get('vis')}; s = C['compartir']; put(soplo(.35, 700, 4000), s + .62, .35); [put(tono(f, .3, 12), s + 1.2 + .06 * i, .12) for i, f in enumerate((1320, 1580, 1980))]
s = C['escribir']; [put(tono(2600, .03, 160), s + .45 + .083 * i, .10, .1) for i in range(12)]; put(tono(1760, .35, 11), s + 1.75, .14); s = C['seguir']; put(tono(2100, .12, 30), s + .86, .2); put(tono(2800, .3, 12), s + .93, .14)
for b in range(11):   # fuegos artificiales: lejanos, por debajo de la voz
    t = P['cierre'] + .02 + b * .40; x = tt(1.1); y = np.sin(2 * np.pi * np.cumsum(46 + 60 * np.exp(-x * 18)) / SR) * np.exp(-x * 5.5) + .35 * fl(rnd.standard_normal(len(x)), 1400) * np.exp(-x * 7); y[int(.35 * SR):] += .10 * (fl(rnd.standard_normal(len(x)), 3500, 'high') * (rnd.random(len(x)) > .985) * np.exp(-x * 3) * 6)[int(.35 * SR):]; put(y, t, .16 if b < 2 else .09, .6 * (-1) ** b)
ir = rnd.standard_normal(int(.5 * SR)) * np.exp(-tt(.5) * 11); ir = fl(fl(ir, 5000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum()); v = voz + .05 * sg.oaconvolve(voz, ir)[:N]
mus = mus / np.abs(mus).max(); q = lambda x: fl(fl(x, 300, 'high'), 4000); act = sg.sosfiltfilt(so(4, 'low', 1), np.convolve(abs(voz) > .02, np.ones(3000) / 3000, 'same')).clip(0, 1); g = np.ones(N)
base = mus * .92; V = q(v); Mm = q(base.mean(1)); meta = {'rapido': 8, 'ultimo': 8, 'ya': 2.5}
for n, i, j in dicho:   # la musica baja solo lo necesario para que cada frase quede clara
    d = 20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((Mm[i:j] ** 2).mean() + 1e-12)); falta = float(np.clip(meta.get(n, 11) - d, 0, 11)); m = np.zeros(N); m[max(0, i - 1800):min(N, j + 1800)] = 1; g *= 10 ** (-falta * sg.sosfiltfilt(so(5, 'low', 1), m).clip(0, 1) / 20); print(f'{n:9s} voz sobre musica {d:5.1f} dB, musica baja {falta:.1f}')
mx = base * g[:, None] + fx * .8 + v[:, None]; mx = fl(mx, 30, 'high'); mx = np.tanh(mx * 1.02); mx *= .80 / np.abs(mx).max(); f = int(.008 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
