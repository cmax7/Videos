"""Mezcla de autos-10: la Marcha turca de Mozart (cancion10.py) de fondo, efectos reales de Earshot (CC0/MIT) y la voz de ElevenLabs por encima. python3 juegos/autos/audio10.py out/autos-10.wav"""
import json, os, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
A = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(A, '..', '..')); SR = 44100; PL = os.path.join(R, 'out', 'plan-autos-10.json'); M = os.path.join(R, 'out', 'autos-10-musica.wav'); ed = os.path.getmtime
subprocess.run(['node', os.path.join(A, 'timeline.mjs')], env={**os.environ, 'VIDEO': 'autos-10'}, check=True, stdout=subprocess.DEVNULL); P = json.load(open(PL))
if not os.path.exists(M) or ed(M) < max(ed(os.path.join(A, 'cancion10.py')), ed(PL)): subprocess.run([sys.executable, os.path.join(A, 'cancion10.py'), M], check=True, stdout=subprocess.DEVNULL)
so = lambda f, k='low', o=2: sg.butter(o, f, k, fs=SR, output='sos'); fl = lambda x, f, k='low', o=2: sg.sosfilt(so(f, k, o), x, axis=0); tt = lambda d: np.arange(int(d * SR)) / SR; rnd = np.random.default_rng(3); db = lambda g: 10 ** (g / 20)
mus = wf.read(M)[1] / 32768.; N = len(mus); D = N / SR; voz = np.zeros(N); fx = np.zeros((N, 2))
PED = {'trueno': 'a loud thunder crack', 'trueno2': 'thunder clap', 'roce': 'whoosh/pass', 'golpe': 'whoosh/heavy', 'chirrido': 'tyres/screech', 'publico': 'crowd/cheer', 'sube': 'power_up/rise', 'lluvia': 'heavy rain falling', 'pop': 'a soft bubble pop', 'clic': 'a crisp button click', 'soplo': 'whoosh/airy', 'fuego': 'a firework exploding'}
def real(n):   # sonido de Earshot, normalizado; si falta, se vuelve a pedir
    f = os.path.join(R, 'out', 'sonidos', f'a10-{n}.wav')
    if not os.path.exists(f): os.makedirs(os.path.dirname(f), exist_ok=True); subprocess.run(['/root/.local/bin/earshot', 'make', PED[n], '-o', f], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    r, x = wf.read(f); x = x.astype(float) / (np.iinfo(x.dtype).max if x.dtype.kind == 'i' else 1); x = x if x.ndim == 2 else np.stack([x, x], 1); g = np.gcd(r, SR); x = sg.resample_poly(x, SR // g, r // g, axis=0); return x / np.abs(x).max()
FX = {n: real(n) for n in PED}
def put(x, t, g=1., pan=0., corta=None, sale=.15):
    if isinstance(x, str): x = FX[x]
    if x.ndim == 1: x = np.stack([x, x], 1)
    if corta: x = x[:int(corta * SR)].copy(); k = int(sale * SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = int(t * SR); j = max(0, -i); i = max(0, i); x = x[j:j + N - i]; a = (pan + 1) * np.pi / 4; fx[i:i + len(x)] += g * x * [np.cos(a) * 1.414, np.sin(a) * 1.414]
def barrido(d, a, b): x = tt(d); w = rnd.standard_normal(len(x)); u = x / d; y = sum(fl(w, [f, f * 1.6], 'band') * np.clip(1 - abs(u * 5 - i), 0, 1) for i, f in enumerate(np.geomspace(a, b, 6))); return y / np.abs(y).max() * u ** 1.6
tono = lambda f, d, k: np.sin(2 * np.pi * f * tt(d)) * np.exp(-tt(d) * k) * np.minimum(1, tt(d) / .003) * np.minimum(1, (d - tt(d)) / .03)
ev = next(s for s in P['segs'] if s.get('evento')); pico = lambda n: np.argmax(np.abs(FX[n]).max(1)) / SR
put(barrido(1.1, 180, 3200), P['goT'] - 1.1, .22); put('golpe', P['goT'] - .12, .5)
for t, sube in ((P['drain'], 0), (P['falsoT'], 1)):   # cruce de la pantalla: pasada de aire justo cuando los autos la cortan
    put(barrido(.9, 220, 3600), t - .75, .26); put('golpe', t - .02, .55); put('roce', t + .05, .30); sube and put('sube', t + .22, .20)
for i, b in enumerate((0, 6, 11, 15)): put('trueno' if i % 2 == 0 else 'trueno2', ev['t'] + b * ev['beat'] - (pico('trueno') if i % 2 == 0 else pico('trueno2')) + .03, (.62, .66, .34, .30)[i], (-.2, .2, .35, -.35)[i], 3.2, 1.5)
ll = np.concatenate([FX['lluvia']] * 8)[:int((P['revealT'] + .8 - ev['t']) * SR)].copy(); k = int(.7 * SR); ll[:k] *= np.linspace(0, 1, k)[:, None]; ll[-k:] *= np.linspace(1, 0, k)[:, None]; put(ll, ev['t'], .07)
ult = -9
for e in sorted((e for e in P['ev'] if P['drain'] < e['t'] < P['stopT'] and e['z'] > -12), key=lambda e: e['t']):   # solo los adelantamientos cercanos
    if e['t'] - ult > .85: ult = e['t']; put('soplo', e['t'] - .15, .13, float(np.clip(e['x'] / 5, -.8, .8)))
for o in P['obs']: put('roce', o['t'] - .35, .20, float(np.clip(o['x'] / 5, -.7, .7)))
put('chirrido', P['stopT'] + .15, .16, 0, 1.5, .7)
for q in range(3, 0, -1): put(tono(520, .18, 22), P['revealT'] - q, .16); put(tono(780, .14, 30), P['revealT'] - q, .07)
for k in range(8): put(tono(440 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][k] / 12), .12, 26), P['stopT'] + P['stopD'] * .8 + .035 * k, .06)
put(barrido(1.2, 200, 3000), P['revealT'] - 1.2, .20); put('golpe', P['revealT'] - .1, .5); put('publico', P['revealT'] + .1, .17, 0, 3.6, 1.8)
for i in range(9): put('fuego', P['revealT'] + .05 + i * .62 + .5 - pico('fuego'), (.30, .22, .22, .14, .12, .10, .09, .08, .07)[i], (-.5, .4, -.1, .6, -.6, .2, -.3, .5, 0)[i], 2.2, .8)
fi = next((c for c in P['cues'] if c.get('fiesta')), None)
if fi:   # saludo de ano nuevo: salva de fuegos, golpe y publico
    put('golpe', fi['a'] - .1, .42); put('publico', fi['a'] + .05, .15, 0, 3.4, 1.6)
    for i in range(11): put('fuego', fi['a'] - .42 + .05 + i * .26 + .5 - pico('fuego'), (.26, .16, .14, .18, .12, .12, .14, .10, .10, .09, .08)[i], (-.5, .5, 0, .6, -.6, .3, -.3, .5, -.2, .4, 0)[i], 2., .8)
C = {c['vis']: c['a'] for c in P['cues'] if c.get('vis')}; put('pop', C['compartir'] + .12, .30); put('soplo', C['compartir'] + .68, .16, .3); put('pop', C['seguir'] + .12, .30); put('clic', C['seguir'] + .84, .34); [put(tono(f, .35, 12), C['seguir'] + .92 + .07 * i, .06) for i, f in enumerate((880, 1109, 1319))]
dicho = []; fin = 0
for c in [c for c in P['cues'] if c.get('w')]:
    r, x = wf.read(os.path.join(R, 'voces', 'Achird', f"autos10-{c['w']}.wav")); x = sg.resample_poly(x / 32768., 147, 80); x = fl(x, 80, 'high'); x = x + .20 * fl(x, [2500, 7000], 'band'); e = np.sqrt(sg.sosfiltfilt(so(10, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .03) ** .35
    x = x / np.sqrt((x[abs(x) > .05 * abs(x).max()] ** 2).mean()) * .20 * (.92 if c['w'] == 'blancos' else 1.1 if c['w'] in ('ya', 'alto', 'sigue') else 1); x = np.tanh(x * 1.1) / 1.1; t = c['va']; i = int(t * SR); assert t >= fin - .01, 'dos frases se pisan: ' + c['di']; fin = t + len(x) / SR; x = x[:N - i]; voz[i:i + len(x)] += x; dicho.append((c['w'], i, i + len(x))); print(f"{t:6.2f} - {fin:6.2f}  {c['di']}")
# musica: menos sub-grave y mas cuerpo en los medios, para que se sienta en el telefono sin subirla
mus = fl(mus, 48, 'high'); mus = mus - .55 * fl(mus, 110, 'low', 1) + .55 * fl(mus, [260, 1800], 'band', 1); mus = mus - .3 * fl(mus, 4200, 'high', 1); mus /= np.sqrt((mus ** 2).mean()); base = np.tanh(mus * .034 / .20) * .20
q = lambda x: fl(fl(x, 300, 'high'), 4000); V = q(voz); Mm = q((base + fx * .8).mean(1)); g = np.ones(N)
for n, i, j in dicho:
    d = 20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((Mm[i:j] ** 2).mean() + 1e-12)); falta = float(np.clip(14 - d, 0, 9)); m = np.zeros(N); m[max(0, i - 2200):min(N, j + 2200)] = 1; g *= db(-falta * sg.sosfiltfilt(so(4, 'low', 1), m).clip(0, 1)); print(f'{n:9s} voz sobre el resto {d:5.1f} dB, baja {falta:.1f}')
ir = rnd.standard_normal(int(.4 * SR)) * np.exp(-tt(.4) * 13); ir = fl(fl(ir, 5000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum()); v = voz + .035 * sg.oaconvolve(voz, ir)[:N]
if os.environ.get('SOLA'): wf.write(os.environ['SOLA'], SR, (np.clip(base * g[:, None], -1, 1) * 32767).astype(np.int16))
mx = base * g[:, None] + fx * .8 * (g[:, None] ** .8) + v[:, None]; mx = fl(mx, 30, 'high'); mx = np.tanh(mx * 1.7) ; mx *= .80 / np.abs(mx).max(); f = int(.01 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16)); print('listo', round(D, 2))
