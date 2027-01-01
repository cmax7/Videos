"""SONIDO de "¿Culpable o inocente?": una cancion ('Sneaky Adventure', Kevin MacLeod, CC BY 4.0: el credito va escrito en la imagen) que se corta en seco cuando cae la culpa y vuelve al preguntar. Misma mezcla aprobada en juegos/curvas.
Necesita out/voz/culpable.mp3 y out/musica/Sneaky_Adventure.mp3. python3 juegos/culpable/audio.py salida.wav"""
import os, sys, json, subprocess, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); R = 48000; E = json.load(open(os.path.join(AQ, 'eventos.json'))); D = E['dura']; N = int(D * R); dB = lambda x: 10 ** (x / 20); V0 = dB(-18)
lee = lambda f, can=1: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(can), '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float).reshape(-1, can)
fil = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=R, output='sos'), x, axis=0)
v = lee(os.path.join(RZ, 'out', 'voz', 'culpable.mp3'))[:, 0][:N]; v = np.pad(v, (0, N - len(v))); v = fil(v, 75, 'high'); v = v / np.sqrt((v[abs(v) > .02] ** 2).mean()) * V0
ha = sg.sosfiltfilt(sg.butter(1, 9, fs=R, output='sos'), abs(v)) > V0 * .16; W = int(.06 * R); ha = np.convolve(ha, np.ones(2 * W), 'same') > 0; H = np.clip(sg.sosfiltfilt(sg.butter(1, 2.2, fs=R, output='sos'), ha.astype(float)), 0, 1)
# cancion, cortada en el compas
x = lee(os.path.join(RZ, 'out', 'musica', 'Sneaky_Adventure.mp3'), 2); x = x / np.sqrt((x[R:60 * R] ** 2).mean()); BPM, FASE = 107., float(os.environ.get('FASE', .025)); M = np.zeros((N, 2))
def cancion(t0, t1, compas, fi=.006, fo=.03):
    p = int((FASE + compas * 240 / BPM) * R); n = int((t1 - t0) * R); y = x[p:p + n].copy(); a, b = int(fi * R), int(fo * R); y[:a] *= np.linspace(0, 1, a)[:, None]; y[-b:] *= np.linspace(1, 0, b)[:, None]; i = int(t0 * R); m = min(n, N - i); M[i:i + m] += y[:m]
cancion(0, E['culpa'] - .32, 0); cancion(E['pregunta'], E['aviso'] - .06, 8); cancion(E['aviso'] + .55, D, 12, .10, .45)
nv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, 1.2, fs=R, output='sos'), (M ** 2).mean(1)), 1e-6)); M *= (np.clip(1 / np.maximum(nv, .05), .25, 1.35) ** .6)[:, None]; M = fil(M, 45, 'high'); pres = sg.sosfilt(sg.butter(1, [900, 3800], 'band', fs=R, output='sos'), M, axis=0); M -= pres * (.38 * H)[:, None]; M *= V0 * dB(-20 * H - 12.5 * (1 - H))[:, None]
F = np.zeros((N, 2)); SA = np.zeros((N, 2)); SO = os.path.join(RZ, 'out', 'sonidos', 'inc'); os.makedirs(SO, exist_ok=True); CF = {}
def toma(n):
    if n not in CF:
        f = os.path.join(SO, n + '.wav')
        if not os.path.exists(f): subprocess.run(['earshot', 'make', n.replace('_', '/', 1), '-o', f], check=True, stdout=subprocess.DEVNULL)
        CF[n] = fil(lee(f)[:, 0], 55, 'high')
    return CF[n]
def fx(t, n, g=-11, ini=0, dura=None, lado=0., vel=1., sala=.15, baja=.05):
    y = toma(n)[int(ini * R):]; y = y[:int(dura * R)] if dura else y; y = (sg.resample_poly(y, 1000, int(1000 * vel)) if vel != 1 else y).copy(); e = np.sqrt(np.convolve(y ** 2, np.ones(480) / 480, 'same')); pk = np.sqrt(np.convolve(y ** 2, np.ones(2400) / 2400, 'same')).max() + 1e-9; t -= min(.12, np.argmax(e > e.max() * .35) / R)
    k = min(len(y) // 2, int(baja * R)); y[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)); y[:48] *= np.linspace(0, 1, 48); y *= V0 * dB(g) / pk; i = int(max(0, t) * R); y = y[:max(0, N - i)]; z = np.stack([y * np.sqrt(1 - lado), y * np.sqrt(1 + lado)], 1); F[i:i + len(y)] += z; SA[i:i + len(y)] += z * sala
def ambiente(n, a, b, g, fi=.05, fo=.05): y = toma(n); m = int((b - a) * R); y = np.tile(y, m // len(y) + 1)[:m].copy(); y *= V0 * dB(g) / (np.sqrt((y ** 2).mean()) + 1e-9); p, q = int(fi * R), int(fo * R); y[:p] *= np.linspace(0, 1, p); y[-q:] *= np.linspace(1, 0, q); i = int(a * R); y = y[:N - i]; F[i:i + len(y)] += np.stack([y, np.roll(y, 900)], 1)
ambiente('forest_morning', 0, E['brindis'] - .26, -30); ambiente('cafe_busy', E['brindis'] - .26, E['ficha1'] - .23, -28); ambiente('forest_morning', E['ficha1'] - .23, E['ficha2'] - .12, -30); ambiente('room_tone_quiet', E['ficha2'] - .12, E['perdon'], -34); ambiente('forest_morning', E['perdon'], E['aviso'] - .4, -31)
fx(E['choque'], 'hit_wood', -9); fx(E['brindis'], 'tick_glass', -11); fx(E['ficha1'], 'pop_soft', -14); fx(E['ficha2'], 'pop_soft', -14, vel=.85); a = E['ficha2'] - .12; [fx(a + .20 + .30 * i, 'tick_wood', -19) for i in range(3)]
fx(E['perdon'] + .12, 'pop_soft', -15, vel=.8); a = E['culpa']; fx(a - .30, 'whistle_person', -17, 0, .28, 0, .8); fx(a, 'hit_metal', -5, sala=.35); fx(a, 'impact_deep', -7, 0, .7, baja=.35); fx(a + .10, 'gasp_breath', -14)
fx(E['pregunta'] + .10, 'cloth_rustle', -17); a = E['culpable']; fx(a + .02, 'hit_drop', -9); fx(a + .04, 'error_double', -14, 0, .5); a = E['inocente']; fx(a + .04, 'note_harp', -12, 0, 1.0, baja=.35); fx(a + .10, 'sparkle_magic', -18, 0, .9, baja=.3)
a = E['vota']; fx(a + .05, 'whoosh_soft', -13); fx(a + .28, 'pop_mouth', -10); fx(a + .78, 'pop_mouth', -12, vel=1.12); a = E['aviso']; fx(a, 'bell_desk', -8, 0, .7, baja=.3); fx(a + .12, 'heart_beat', -12, 0, .75)
a = E['perfil']; fx(a + .20, 'whoosh_soft', -14); fx(a + .36, 'pop_mouth', -12, vel=1.15); fx(a + 1.85, 'drain_gurgle', -10, .2, .26, 0, 1.3); fx(a + 2.25, 'heart_beat', -12, 0, .75)
h = np.random.default_rng(5).normal(size=(int(.7 * R), 2)) * np.exp(-np.arange(int(.7 * R)) / R * 9)[:, None]; h = fil(h, [220, 5200], 'band'); h /= np.sqrt((h ** 2).sum(0)); SA = np.stack([sg.fftconvolve(SA[:, c], h[:, c])[:N] for c in (0, 1)], 1); F = (F + SA) * dB(-4.5 * H)[:, None]
L = np.stack([v, v], 1); X = L + M + F; to = V0 * 3.4; X = to * np.tanh(X / to); k = int(.25 * R); X[-k:] *= np.linspace(1, 0, k)[:, None]; r = lambda y, q: 20 * np.log10(np.sqrt((y[q] ** 2).mean()) + 1e-9); print(f'voz sobre la musica: {r(L, ha) - r(M, ha):.1f} dB | musica en pausas: {r(M, ~ha) - r(L, ha):.1f} dB | voz sobre todo: {r(L, ha) - r(M + F, ha):.1f} dB')
t = sys.argv[1] + '.tmp.wav'; wf.write(t, R, (np.clip(X, -1, 1) * 32767).astype('i2')); I = float(subprocess.run(['ffmpeg', '-hide_banner', '-i', t, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.rsplit('I:', 1)[1].split()[0]); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-af', f'volume={-14 - I:.2f}dB,alimiter=limit=0.80:attack=3:release=80:level=false', '-ar', str(R), '-c:a', 'pcm_s16le', sys.argv[1]], check=True); os.remove(t); print(f'{I:.1f} -> -14 LUFS, {D:.2f} s')
