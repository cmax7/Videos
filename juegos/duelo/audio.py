"""Sonido de la historia del duelo: El can-can a 158 pulsos (el mismo de `frena`, out/cancan.wav), cortado en seco cuando se para el tiempo. El ultimo instante de musica queda suspendido como un eco congelado, con latidos.
python3 juegos/duelo/audio.py out/duelo-01.wav   (si falta out/cancan.wav: python3 juegos/frena/cancion.py out/cancan.wav)"""
import json, os, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); R = 48000; dB = lambda x: 10 ** (x / 20); rnd = np.random.default_rng(4)
Z = json.loads(subprocess.check_output(['node', os.path.join(AQ, 'plan.mjs'), 'tiempos'])); N = int(Z['DURA'] * R); C = Z['CONGELA']; D = Z['D']; iC = int(C * R)
F0 = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{ build }} from '{RZ}/juegos/frena/plan.mjs'; console.log(build().final)"]))
lee = lambda f, can=1: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(can), '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float).reshape(-1, can)
fil = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=R, output='sos'), x, axis=0); tt = lambda d: np.arange(int(d * R)) / R; rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-9
can = lee(os.path.join(RZ, 'out', 'cancan.wav'), 2); i0 = int(F0 * R); M = np.zeros((N, 2)); M[:iC] = can[i0:i0 + iC]; M[:iC] *= .2 * dB(-1) / rms(M[:iC]); M[iC - 240:iC] *= np.linspace(1, 0, 240)[:, None]
# eco congelado: el espectro del ultimo cuarto de segundo, sostenido con fases al azar
w = 8192; tr = M[iC - int(.3 * R):iC - 240].mean(1); S = np.mean([abs(np.fft.rfft(tr[i:i + w] * np.hanning(w))) for i in range(0, len(tr) - w, 1024)], 0); ho = w // 4; n = N - iC + w; eco = np.zeros((n + w, 2)); v_ = np.hanning(w)
for i in range(0, n, ho):
    for c in (0, 1): eco[i:i + w, c] += np.fft.irfft(S * np.exp(2j * np.pi * rnd.random(len(S))), w) * v_
eco = fil(fil(eco[w // 2:w // 2 + N - iC], 1500), 120, 'high'); t = np.arange(N - iC) / R; eco *= (.2 * dB(-13) / rms(eco[:R]) * (np.exp(-t * .55) * .8 + .2) * np.minimum(1, t / .02))[:, None]; M[iC:] += eco
V = np.zeros(N); fin = 0; VZ = {'quien': 'duelo-quien2', 'vota': 'duelo-vota2', 'perfil': 'duelo-perfil2'}; TR = {}
for k, f in VZ.items():
    x = lee(os.path.join(RZ, 'voces', 'Achird', f + '.wav'))[:, 0]; q = np.flatnonzero(abs(x) > .012); x = x[max(0, q[0] - 200):q[-1] + 900]; x *= .2 / rms(x[abs(x) > .04]); i = int(Z['V'][k] * R); assert i >= fin and i + len(x) <= N, k; fin = i + len(x); V[i:fin] += x; TR[k] = (i, fin); print(f'{k:7s}{i / R:6.2f} a {fin / R:5.2f}')
FX = np.zeros((N, 2)); SO = os.path.join(RZ, 'out', 'sonidos'); os.makedirs(SO, exist_ok=True)
def pon(y, t, g, pan=0.): e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); y = y * .2 * dB(g) / (e.max() + 1e-9); i = max(0, int(t * R)); y = y[:N - i]; FX[i:i + len(y)] += np.stack([y * np.sqrt(1 - pan), y * np.sqrt(1 + pan)], 1)
def fx(t, n, g, dura=None, vel=1., pan=0.):
    f = os.path.join(SO, n.replace('/', '_') + '.wav')
    if not os.path.exists(f): subprocess.run(['earshot', 'make', n, '-o', f], check=True, stdout=subprocess.DEVNULL)
    y = fil(lee(f)[:, 0], 60, 'high'); y = y[:int(dura * R)] if dura else y; y = sg.resample_poly(y, 1000, int(1000 * vel)) if vel != 1 else y.copy(); e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); t -= min(.12, np.argmax(e > e.max() * .35) / R); k = min(len(y) // 3, int(.05 * R)); y[-k:] *= np.linspace(1, 0, k); pon(y, t, g, pan)
for b, g in ((.9, -9), (2.9, -5), (4.1, -11), (5.3, -10), (6.8, -11), (8.6, -11), (10.3, -11), (12, -12), (14.9, -9)): fx(b * D, 'whoosh/soft', g, vel=1.35)            # latigazos de camara
for n in Z['notas']:   # cada tecla suena cuando el pie la toca
    if not n['r'] and n['t'] < C: fx(n['t'], 'keyboard/space' if n['s'] < 0 else 'click/thock', -7, .25, vel=.8 if n['s'] < 0 else .95, pan=.35 * n['s']); x = tt(.16); pon(np.sin(2 * np.pi * np.cumsum(70 + 110 * np.exp(-x * 45)) / R) * np.exp(-x * 24), n['t'], -9, .35 * n['s'])
fx(Z['SEPARA'] + .12, 'hit/metal', -8, .5)
for s, p in (('-1', -.45), ('1', .45)):   # notificacion, zumbido del telefono y error
    a = Z['AVISO'][s][0] * D; fx(a + .03, 'notify/pair' if s == '-1' else 'notify/motif', -4, .9, pan=p); fx(a + .02, 'phone/vibrate', -12, .30, pan=p)
    e = Z['AVISO'][s][1] * D; x = tt(.40); sa = lambda f: 2 * ((f * x) % 1) - 1; pon(np.tanh(3 * (sa(98) + sa(104))) * np.exp(-x * 6) * np.minimum(1, (.4 - x) / .05), e, -5, p)
x = tt(.55); u = x / .55; pon(fil(rnd.standard_normal(len(x)), [900, 8000], 'band') * u ** 3, C - .55, -7)                              # succion antes de parar
x = tt(1.1); pon(np.sin(2 * np.pi * np.cumsum(38 + 95 * np.exp(-x * 11)) / R) * np.exp(-x * 3.4), C, 1); pon(fil(rnd.standard_normal(len(x)), 3000, 'high') * np.exp(-x * 17), C, -9)
fx(C + .01, 'ice/crack', -6, .8); fx(C + .06, 'gem/sparkle', -7, 1.6)   # hielo y brillo
for i, f in enumerate((1568, 2349, 3136)): x = tt(1.1); pon(np.sin(2 * np.pi * f * x) * np.exp(-x * 5) * np.minimum(1, x / .004), C + 1.95 + .07 * i, -20, (-1) ** i * .4)
for i in range(int((Z['DURA'] - C - .5) / .80)): a = C + .62 + .80 * i; [pon(np.sin(2 * np.pi * np.cumsum(46 + 40 * np.exp(-tt(.25) * 30)) / R) * np.exp(-tt(.25) * 13), a + d, g) for d, g in ((0, -5), (.19, -8))]
fx(Z['V']['vota'] + .08, 'pop/mouth', -8, vel=.9); fx(Z['V']['perfil'] - .05, 'whoosh/soft', -11, vel=1.2)
ba = lambda x: fil(fil(x, 300, 'high'), 4000); G = np.ones(N)
for k, (i, j) in TR.items(): d = 20 * np.log10(rms(ba(V)[i:j]) / rms(ba(M.mean(1) + .7 * FX.mean(1))[i:j])); fa = float(np.clip(11 - d, 0, 14)); m = np.zeros(N); m[max(0, i - 1800):j + 1800] = 1; G *= dB(-fa * np.clip(sg.sosfiltfilt(sg.butter(1, 5, fs=R, output='sos'), m), 0, 1)); print(f'{k}: voz sobre musica {d:.1f} dB, baja {fa:.1f}')
ha = np.zeros(N); [ha.__setitem__(slice(i, j), 1) for i, j in TR.values()]; H = np.clip(sg.sosfiltfilt(sg.butter(1, 4, fs=R, output='sos'), ha), 0, 1)
X = V[:, None] * 1.05 + M * G[:, None] + FX * (1 - .40 * H)[:, None]; X = fil(X, 32, 'high'); X[-int(.25 * R):] *= np.linspace(1, 0, int(.25 * R))[:, None]; X = np.tanh(X * 1.1); X *= .9 / abs(X).max()
t = sys.argv[1] + '.tmp.wav'; wf.write(t, R, (X * 32767).astype('i2')); I = float(subprocess.run(['ffmpeg', '-hide_banner', '-i', t, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.rsplit('I:', 1)[1].split()[0])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-af', f'volume={-13 - I:.2f}dB,alimiter=limit=0.80:attack=3:release=80:level=false', '-ar', str(R), '-c:a', 'pcm_s16le', sys.argv[1]], check=True); os.remove(t); print(f'{I:.1f} -> -13 LUFS, {N / R:.2f} s')
