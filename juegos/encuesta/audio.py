"""Sonido de la historia con encuesta: la musica y los efectos del propio video (neon.py, sin voz), cortados en el compas, mas la voz de Achird y unos efectos reales de Earshot.
JUEGO=encuesta python3 motor/comun/sonido/neon.py out/encuesta-base.wav no   (una vez)   y   python3 juegos/encuesta/audio.py out/encuesta-01.wav"""
import json, os, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); R = 48000; dB = lambda x: 10 ** (x / 20)
Z = json.loads(subprocess.check_output(['node', os.path.join(AQ, 'plan.mjs'), 'tiempos'])); N = int(Z['DURA'] * R); BASE = os.path.join(RZ, 'out', 'encuesta-base.wav')
if not os.path.exists(BASE): subprocess.run([sys.executable, os.path.join(RZ, 'motor', 'comun', 'sonido', 'neon.py'), BASE, 'no'], env={**os.environ, 'JUEGO': 'encuesta'}, check=True)
lee = lambda f, can=1: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(can), '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float).reshape(-1, can)
fil = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=R, output='sos'), x, axis=0)
b = lee(BASE, 2); M = np.zeros((N + R, 2)); ev = Z['DESDE'] - 1.125; F = int(.006 * R)
def pega(t, a, d, g=1.):   # un pedazo de la cancion del video, con bordes de 6 ms
    n = int(round(d * R)); i, j = int(round(t * R)), int(round(a * R)); y = b[j:j + n + F].copy() * g; u = np.linspace(0, 1, F)[:, None]; y[:F] *= u if t > 0 else 1; y[-F:] *= u[::-1]; M[i:i + len(y)] += y
pega(0, 0, Z['MARCA'], dB(7)); pega(Z['MARCA'], ev, 1.5); pega(Z['MARCA'] + 1.5, ev + 3, 1.125); pega(Z['JUEGA'], Z['DESDE'], Z['ALTO'] - Z['JUEGA']); pega(Z['ALTO'], Z['ALTO_J'], Z['DURA'] - Z['ALTO']); M = M[:N]
# voz
VZ = {'hook': 'encuesta-hook2', 'luz': 'bolita-nivel3', 'vaso': 'encuesta-va2-vaso', 'alto': 'bolita-alto', 'cual': 'encuesta-cual', 'vota': 'encuesta-vota', 'perfil': 'encuesta-perfil'}; v = np.zeros(N); fin = 0
for k, f in VZ.items():
    x = lee(os.path.join(RZ, 'voces', 'Achird', f + '.wav'))[:, 0]; x *= .2 / np.sqrt((x[abs(x) > .04] ** 2).mean()); i = int(Z['V'][k] * R); assert i >= fin, f'{k} se pisa'; fin = i + len(x); assert fin <= N, k; v[i:fin] += x; print(f'{k:7s}{i / R:6.2f} a {fin / R:5.2f}')
# efectos reales
FX = np.zeros((N, 2)); SO = os.path.join(RZ, 'out', 'sonidos'); os.makedirs(SO, exist_ok=True)
def fx(t, n, g, dura=None, vel=1., pan=0.):
    f = os.path.join(SO, n.replace('/', '_') + '.wav')
    if not os.path.exists(f): subprocess.run(['earshot', 'make', n, '-o', f], check=True, stdout=subprocess.DEVNULL)
    y = fil(lee(f)[:, 0], 60, 'high'); y = y[:int(dura * R)] if dura else y; y = sg.resample_poly(y, 1000, int(1000 * vel)) if vel != 1 else y.copy(); e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); y *= .2 * dB(g) / e.max(); t -= min(.12, np.argmax(e > e.max() * .35) / R); k = min(len(y) // 3, int(.05 * R)); y[-k:] *= np.linspace(1, 0, k); i = max(0, int(t * R)); y = y[:N - i]; FX[i:i + len(y)] += np.stack([y * np.sqrt(1 - pan), y * np.sqrt(1 + pan)], 1)
fx(Z['MARCA'], 'whoosh/soft', -4); fx(Z['V']['vaso'] + .12, 'pop/mouth', -7); fx(Z['VACIOS'] + .15, 'whoosh/soft', -3, vel=.85)
for q in (0, 1): fx(Z['NUMEROS'] + .08 * q + .08, 'pop/mouth', -6, vel=1 + .15 * q, pan=-.3 + .6 * q); fx(Z['V']['cual'] + (1.25 if q else .62) + .1, 'pop/soft', -9, vel=1 + .12 * q, pan=-.3 + .6 * q)
fx(Z['V']['vota'] + .15, 'pop/mouth', -6, vel=.9); fx(Z['V']['vota'] + .65, 'pop/mouth', -8); fx(Z['V']['perfil'] + .2, 'whoosh/soft', -8, vel=1.2)
# la voz manda: la musica baja lo justo en cada frase, medido en la banda del habla
ha = np.convolve(abs(v) > .02, np.ones(int(.16 * R)), 'same') > 0; H = np.clip(sg.sosfiltfilt(sg.butter(1, 3, fs=R, output='sos'), ha.astype(float)), 0, 1); banda = lambda x: fil(fil(x, 300, 'high'), 4000); M *= .2 * dB(-3.5) / np.sqrt((M[int(Z['JUEGA'] * R):int(Z['ALTO'] * R)] ** 2).mean()); G = np.ones(N)
for k, f in VZ.items():
    i = int(Z['V'][k] * R); j = min(N, i + len(lee(os.path.join(RZ, 'voces', 'Achird', f + '.wav')))); r = lambda x: 20 * np.log10(np.sqrt((banda(x)[i:j] ** 2).mean()) + 1e-9); d = r(v) - r((M + FX).mean(1)); falta = np.clip(12 - d, 0, 16); m = np.zeros(N); m[max(0, i - 2400):j + 2400] = 1; G *= dB(-falta * np.clip(sg.sosfiltfilt(sg.butter(1, 4, fs=R, output='sos'), m), 0, 1)); print(f'{k}: voz sobre musica {d:.1f} dB, baja {falta:.1f}')
X = np.stack([v, v], 1) + M * G[:, None] + FX * (1 - .35 * H)[:, None]; X = fil(X, 32, 'high'); X[-int(.18 * R):] *= np.linspace(1, 0, int(.18 * R))[:, None]; X *= .9 / abs(X).max()
t = sys.argv[1] + '.tmp.wav'; wf.write(t, R, (X * 32767).astype('i2')); I = float(subprocess.run(['ffmpeg', '-hide_banner', '-i', t, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.rsplit('I:', 1)[1].split()[0])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-af', f'volume={-13 - I:.2f}dB,alimiter=limit=0.80:attack=3:release=80:level=false', '-ar', str(R), '-c:a', 'pcm_s16le', sys.argv[1]], check=True); os.remove(t); print(f'{I:.1f} -> -13 LUFS, {N / R:.2f} s')
