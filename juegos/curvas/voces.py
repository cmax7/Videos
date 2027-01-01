"""Arma la pista de voces de la version 2: narrador (Antonio), profe (Mimi) y compañero (David), cada uno en su lugar. Escribe out/voz/curvas.wav y juegos/curvas/palabras.json.
Necesita out/voz/{curvas-narrador,profe,companero}.mp3 y palabras-narrador.json (los tiempos de la toma original). python3 juegos/curvas/voces.py"""
import os, json, subprocess, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); V = os.path.join(RZ, 'out', 'voz'); R = 48000
lee = lambda f: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(V, f), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float)
rms = lambda x: np.sqrt((x[abs(x) > .02] ** 2).mean()); N, P, C = (lee(f + '.mp3') for f in ('curvas-narrador', 'profe', 'companero'))
# narrador: (desde, hasta, cuanto se corre). Se saltan las frases de la profe
TR = [(0, 24.38, 0), (24.38, 33.35, .40), (34.60, 38.20, .55), (40.12, 70.95, 1.50)]
# profe: (desde, hasta, segundo en que empieza, dB, palabras)
PR = [(0, 1.30, 33.93, 0, 'Can .08 .24|you .32 .48|hear .56 .8|me?! .88 1.17'), (1.74, 4.60, 38.82, 0, '¿Qué 1.81 1.92|piensas, 2 2.5|que 2.8 2.88|estás 3 3.36|tan 3.48 3.6|distraído? 3.72 4.37'), (5.0, 6.05, 72.55, 1, 'Very 5.08 5.36|good. 5.44 5.82'), (6.34, 6.95, 73.80, 1, 'Now... 6.41 6.76'), (7.22, 8.40, 74.72, 4, 'in 7.29 7.44|English. 7.52 8.14')]
Y = np.zeros(int(78 * R)); W = []; ori = json.load(open(os.path.join(AQ, 'palabras-narrador.json'))); k = int(.012 * R); ve = np.concatenate([np.linspace(0, 1, k)])
def pon(x, t): x = x.copy(); x[:k] *= ve; x[-k:] *= ve[::-1]; i = int(t * R); Y[i:i + len(x)] += x
for a, b, d in TR: pon(N[int(a * R):int(b * R)], a + d); W += [[round(x + d, 3), round(y + d, 3), s] for x, y, s in ori if x >= a - .02 and x < b - .03]
g = rms(N) / rms(P)
for a, b, t, db, w in PR: pon(P[int(a * R):int(b * R)] * g * 10 ** (db / 20), t); W += [[round(float(x) - a + t, 3), round(float(y) - a + t, 3), s] for s, x, y in (q.split() for q in w.split('|'))]
# compañero: un poco mas lejos, con el eco del pasillo
c = C[:int(1.0 * R)] * rms(N) / rms(C) * .70; h = np.random.default_rng(3).normal(size=int(.45 * R)) * np.exp(-np.arange(int(.45 * R)) / R * 11); h = sg.sosfilt(sg.butter(2, [250, 5000], 'band', fs=R, output='sos'), h); r = sg.fftconvolve(c, h); r *= .16 * abs(c).max() / abs(r).max(); r[:len(c)] += c; pon(r, 24.16)
wf.write(os.path.join(V, 'curvas.wav'), R, (np.clip(Y / max(1, abs(Y).max() / .95), -1, 1) * 32767).astype('i2')); W.sort(); json.dump(W, open(os.path.join(AQ, 'palabras.json'), 'w'), ensure_ascii=False); print(len(W), 'palabras', W[-1]); print(' '.join(f'{a}:{s}' for a, b, s in W if 23 < a < 26 or 32 < a < 43 or a > 69))
