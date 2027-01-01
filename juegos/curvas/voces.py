"""Arma la pista de voces de la version 2: narrador (Antonio), profe (Mimi) y compañero (David), cada uno en su lugar. Escribe out/voz/curvas.wav y juegos/curvas/palabras.json.
Necesita out/voz/{curvas-narrador,profe,profe-pregunta,companero}.mp3 y palabras-narrador.json (los tiempos de la toma original). python3 juegos/curvas/voces.py"""
import os, json, subprocess, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); V = os.path.join(RZ, 'out', 'voz'); R = 48000
lee = lambda f: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(V, f), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float)
rms = lambda x: np.sqrt((x[abs(x) > .02] ** 2).mean()); N, P, Q, C = (lee(f + '.mp3') for f in ('curvas-narrador', 'profe', 'profe-pregunta', 'companero'))
# narrador: (desde, hasta, cuanto se corre). Se saltan las frases de la profe. "cinco, diez, quince minutos... y ya" va sin los silencios de la toma (version 3): todo lo que sigue se adelanta A1 (44 cuadros justos) y, desde "te dice", A2 (62 cuadros)
A1, A2 = 44 / 60, 62 / 60; TR = [(0, 24.38, 0), (24.38, 28.57, .40), (28.735, 29.40, .265), (29.735, 30.83, -.02), (31.285, 33.35, .40 - A1), (34.60, 38.20, .55 - A1), (40.12, 70.95, 1.50 - A2)]
# profe: (toma, desde, hasta, segundo en que empieza, dB, palabras). La pregunta es una toma nueva, dicha de corrido
PR = [(P, 0, 1.30, 33.93 - A1, 0, 'Can .08 .24|you .32 .48|hear .56 .8|me?! .88 1.17'), (Q, 0, 2.45, 38.86 - A1, 0, '¿Qué .03 .14|piensas .24 .77|que .78 .88|estás .88 1.28|tan 1.31 1.52|distraído? 1.53 2.38'), (P, 5.0, 6.05, 72.55 - A2, 1, 'Very 5.08 5.36|good. 5.44 5.82'), (P, 6.34, 6.95, 73.80 - A2, 1, 'Now... 6.41 6.76'), (P, 7.22, 8.40, 74.72 - A2, 4, 'in 7.29 7.44|English. 7.52 8.14')]
Y = np.zeros(int(78 * R)); W = []; ori = json.load(open(os.path.join(AQ, 'palabras-narrador.json'))); k = int(.012 * R); ve = np.concatenate([np.linspace(0, 1, k)])
def pon(x, t): x = x.copy(); x[:k] *= ve; x[-k:] *= ve[::-1]; i = int(t * R); Y[i:i + len(x)] += x
for a, b, d in TR: pon(N[int(a * R):int(b * R)], a + d); W += [[round(x + d, 3), round(y + d, 3), s] for x, y, s in ori if x >= a - .02 and x < b - .03]
for x0, a, b, t, db, w in PR: pon(x0[int(a * R):int(b * R)] * rms(N) / rms(x0) * 10 ** (db / 20), t); W += [[round(float(x) - a + t, 3), round(float(y) - a + t, 3), s] for s, x, y in (q.split() for q in w.split('|'))]
# compañero: un poco mas lejos, con el eco del pasillo
c = C[:int(1.0 * R)] * rms(N) / rms(C) * .70; h = np.random.default_rng(3).normal(size=int(.45 * R)) * np.exp(-np.arange(int(.45 * R)) / R * 11); h = sg.sosfilt(sg.butter(2, [250, 5000], 'band', fs=R, output='sos'), h); r = sg.fftconvolve(c, h); r *= .16 * abs(c).max() / abs(r).max(); r[:len(c)] += c; pon(r, 24.16)
wf.write(os.path.join(V, 'curvas.wav'), R, (np.clip(Y / max(1, abs(Y).max() / .95), -1, 1) * 32767).astype('i2')); W.sort(); json.dump(W, open(os.path.join(AQ, 'palabras.json'), 'w'), ensure_ascii=False); print(len(W), 'palabras', W[-1]); print(' '.join(f'{a}:{s}' for a, b, s in W if 27 < a < 43 or a > 69))
