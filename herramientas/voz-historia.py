#!/usr/bin/env python3
"""Voz para una historia a partir de su guion (cuando la persona no trae su propio audio). python3 herramientas/voz-historia.py <historia> [Voz] ["como habla"]
Lee juegos/<historia>/guion.txt (un parrafo por linea) y escribe out/voz/<historia>.mp3. Voces de Gemini: Achird (la de Nejo Shorts), Puck, Fenrir, Charon, Kore, Aoede... Cupo diario pequeno: una sola peticion por historia, y si nada cambio usa la copia guardada."""
import os, sys, subprocess, numpy as np, scipy.io.wavfile as wf
RZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
if len(sys.argv) < 2: sys.exit(__doc__)
n = sys.argv[1]; voz = sys.argv[2] if len(sys.argv) > 2 else 'Achird'; os.environ['JUEGO'] = 'letras'; sys.path.insert(0, os.path.join(RZ, 'motor', 'comun', 'sonido')); import voz_google as v
base = sys.argv[3] if len(sys.argv) > 3 else 'Español latinoamericano neutro. Narrador de historias cómicas, cercano y natural, como contándole algo que le pasó a un amigo: serio por fuera y con la risa por dentro. Frases de corrido, ritmo ágil, sin exagerar.'
F = [l.strip() for l in open(os.path.join(RZ, 'juegos', n, 'guion.txt')) if l.strip()]; v.estilo = lambda f: base
sr, x = wf.read(v.pedir(voz, F)); x = x.astype(float) / 32768; x = x if x.ndim == 1 else x.mean(1); h = sr // 100; e = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x) - h, h)]); on = np.flatnonzero(e > max(.006, np.percentile(e, 95) * .035)); T = []; a = on[0]
for i, j in zip(on, list(on[1:]) + [None]):   # las pausas largas quedan en 0,42 s: dejan respirar sin enfriar el ritmo
    if j is None or j - i > 42: T += [x[max(0, a - 4) * h:(i + 9) * h], np.zeros(int(.32 * sr))]; a = j
y = np.concatenate(T[:-1]); t = os.path.join(RZ, 'out', 'voz', n + '.wav'); os.makedirs(os.path.dirname(t), exist_ok=True); wf.write(t, sr, (np.clip(y / abs(y).max() * .85, -1, 1) * 32767).astype('i2')); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-b:a', '192k', t[:-3] + 'mp3'], check=True); os.replace(t, os.path.join(RZ, 'out', 'voz', n + '-original.wav')); print(f'listo out/voz/{n}.mp3, {len(y) / sr:.1f} s, voz {voz}')
