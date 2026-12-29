"""Audio completo de los pies que saben frenar: El can-can (cancion.py), la voz ya grabada, el apagon de las notas rojas y los llamados del cierre. python3 juegos/frena/audio.py out/frena-01.wav"""
import json, os, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
A = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(A, '..', '..'); M = os.path.join(R, 'out', 'cancan.wav'); SR = 44100; rnd = np.random.default_rng(3); ed = lambda f: os.path.getmtime(f)
if not os.path.exists(M) or ed(M) < max(ed(os.path.join(A, 'cancion.py')), ed(os.path.join(A, 'plan.mjs')), ed(os.path.join(R, 'motor', 'comun', 'sonido', 'clasica.py'))): subprocess.run([sys.executable, os.path.join(A, 'cancion.py'), M], check=True, stdout=subprocess.DEVNULL)
P = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{ build }} from '{A}/plan.mjs'; console.log(JSON.stringify(build()))"]))
mus = wf.read(M)[1] / 32768.; N = len(mus); D = N / SR; voz = np.zeros(N); fx = np.zeros((N, 2)); so = lambda f, k, o=2: sg.butter(o, f, k, fs=SR, output='sos'); fl = lambda x, f, k='low', o=2: sg.sosfilt(so(f, k, o), x, axis=0); tt = lambda d: np.arange(int(d * SR)) / SR
def put(x, t, g=1., pan=0.):
    i = int(max(0, t) * SR); x = x[:max(0, N - i)]; a = (pan + 1) * np.pi / 4; fx[i:i + len(x)] += g * (x[:, None] * [np.cos(a), np.sin(a)] * 1.414)
tono = lambda f, d, k: np.sin(2 * np.pi * f * tt(d)) * np.exp(-tt(d) * k); soplo = lambda d, a, b: (lambda x: fl(rnd.standard_normal(len(x)), [a, b], 'band') * np.sin(np.pi * x / d) ** 2)(tt(d)); sierra = lambda f, t: 2 * ((f * t) % 1) - 1
dicho = []; fin = 0
for c in [c for c in P['cues'] if c.get('di')]:
    r, x = wf.read(os.path.join(R, 'voces', 'Achird', f"frena-{c['w']}.wav")); x = x / 32768.; k = np.flatnonzero(abs(x) > .012); x = x[max(0, k[0] - 200):k[-1] + 700]; x = sg.resample_poly(x, SR // 300, r // 300); x = fl(x, 85, 'high'); x = x + .22 * fl(x, [2500, 7000], 'band'); e = np.sqrt(sg.sosfiltfilt(so(12, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .03) ** .4; f = 300; x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    x = np.tanh(x / np.sqrt((x[abs(x) > .05 * abs(x).max()] ** 2).mean()) * .21) * (1.3 if c['w'] == 'ya' else 1.); t = c['va']; i = int(t * SR); assert t >= fin - .01, 'dos frases se pisan: ' + c['di']; fin = t + len(x) / SR; x = x[:N - i]; voz[i:i + len(x)] += x; dicho.append((c['w'], i, i + len(x))); print(f"{t:6.2f} - {fin:6.2f}  {c['di']}")
for n in [n for n in P['notas'] if n['r']]:   # la roja: un apagon breve y grave, nunca una nota; si cambia de color, un chispazo que avisa
    p = .35 * n['s']
    if n['falla']: t = tt(.42); put(np.tanh(3 * (sierra(98, t) + sierra(104, t))) * np.exp(-t * 6) * np.minimum(1, (.42 - t) / .05), n['t'], .16, p); continue
    t = tt(.3); put(np.sin(2 * np.pi * np.cumsum(150 - 95 * t / .3) / SR) * np.exp(-t * 11), n['t'], .20, p); put(fl(rnd.standard_normal(len(t)), 700) * np.exp(-t * 14), n['t'], .16, p)
    if n['camb']: t = tt(.24); put(np.sin(2 * np.pi * np.cumsum(2300 - 1500 * t / .24) / SR) * np.exp(-t * 13), n['tc'], .10, p); put(fl(rnd.standard_normal(len(t)), [2500, 9000], 'band') * np.exp(-t * 30), n['tc'], .16, p)
for x, v in P['cruces']: put(soplo(1.1, 200, 4200), x - .3, .4)
C = {c['vis']: c['a'] for c in P['cues'] if c.get('vis')}; s = C['compartir']; put(soplo(.35, 700, 4000), s + .48, .30); [put(tono(f, .3, 12), s + .92 + .06 * i, .09) for i, f in enumerate((1320, 1580, 1980))]
s = C['escribir']; [put(tono(2600, .03, 160), s + .25 + .055 * i, .08, .1) for i in range(10)]; put(tono(1760, .35, 11), s + .95, .10); s = C['seguir']; put(tono(2100, .12, 30), s + .79, .15); put(tono(2800, .3, 12), s + .86, .10)
ir = rnd.standard_normal(int(.5 * SR)) * np.exp(-tt(.5) * 11); ir = fl(fl(ir, 5000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum()); v = voz + .05 * sg.oaconvolve(voz, ir)[:N]
mus = mus / np.abs(mus).max(); q = lambda x: fl(fl(x, 300, 'high'), 4000); g = np.ones(N); base = mus * .72; V = q(v); Mm = q(base.mean(1)); meta = {'nivel1': 8, 'nivel2': 9, 'nivel3': 9, 'ya': 4}
for n, i, j in dicho:   # la musica baja solo lo necesario para que cada frase quede clara
    d = 20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((Mm[i:j] ** 2).mean() + 1e-12)); falta = float(np.clip(meta.get(n, 11) - d, 0, 12)); m = np.zeros(N); m[max(0, i - 1800):min(N, j + 1800)] = 1; g *= 10 ** (-falta * sg.sosfiltfilt(so(5, 'low', 1), m).clip(0, 1) / 20); print(f'{n:9s} voz sobre musica {d:5.1f} dB, musica baja {falta:.1f}')
mx = base * g[:, None] + fx * .8 + v[:, None]; mx = fl(mx, 30, 'high'); mx = np.tanh(mx * 1.02); mx *= .75 / np.abs(mx).max(); f = int(.008 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
