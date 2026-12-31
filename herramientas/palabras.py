#!/usr/bin/env python3
"""Segundo exacto de cada palabra de una voz, para que planos, subtitulos y musica se calcen solos.
python3 herramientas/palabras.py <historia>      lee out/voz/<historia>.mp3 y, si existe, juegos/<historia>/guion.txt (asi las palabras quedan escritas como en el guion). Escribe juegos/<historia>/palabras.json
La primera vez instala el reconocedor (whisper, 1 a 2 minutos) en .whisper/. Corre en esta maquina, sin cupo ni claves."""
import sys, os, json, re, subprocess, difflib, unicodedata
RZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); V = os.path.join(RZ, '.whisper'); PY = os.path.join(V, 'bin', 'python')
if len(sys.argv) < 2: sys.exit(__doc__)
if sys.prefix != V:
    if not os.path.exists(PY): print('instalando el reconocedor de voz...', flush=True); subprocess.run([sys.executable, '-m', 'venv', V], check=True); subprocess.run([PY, '-m', 'pip', '-q', 'install', 'faster-whisper'], check=True)
    os.environ['HF_HUB_DISABLE_XET'] = '1'; os.execv(PY, [PY, os.path.abspath(__file__)] + sys.argv[1:])
import numpy as np
from faster_whisper import WhisperModel
n = sys.argv[1]; f = next((q for e in ('mp3', 'wav', 'm4a') for q in [os.path.join(RZ, 'out', 'voz', f'{n}.{e}')] if os.path.exists(q)), None)
if not f: sys.exit(f'Falta la voz: out/voz/{n}.mp3')
x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), 'f4')
seg, _ = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4).transcribe(x, language=os.environ.get('IDIOMA', 'es'), word_timestamps=True)
W = [[round(w.start, 2), round(w.end, 2), w.word.strip()] for s in seg for w in s.words]
g = os.path.join(RZ, 'juegos', n, 'guion.txt'); lim = lambda s: re.sub(r'[^a-z0-9ñ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn'))
if os.path.exists(g):
    G = [w for w in open(g).read().replace('"', '').replace('“', '').replace('”', '').split() if lim(w)]; a, b = [lim(w[2]) for w in W], [lim(w) for w in G]; S = difflib.SequenceMatcher(None, a, b, autojunk=False); O = []; dif = []
    for op, i, j, k, l in S.get_opcodes():
        if op == 'equal': O += [[W[i + q][0], W[i + q][1], G[k + q]] for q in range(j - i)]
        elif op == 'replace' and l - k <= 3 * (j - i): t0, t1 = W[i][0], W[j - 1][1]; m = l - k; O += [[round(t0 + (t1 - t0) * q / m, 2), round(t0 + (t1 - t0) * (q + 1) / m, 2), G[k + q]] for q in range(m)]; dif.append((W[i][0], ' '.join(w[2] for w in W[i:j]), ' '.join(G[k:l])))
        elif op == 'delete': O += W[i:j]; dif.append((W[i][0], ' '.join(w[2] for w in W[i:j]), '(no esta en el guion)'))
        else: dif.append((O[-1][1] if O else 0, '(la voz no lo dice)', ' '.join(G[k:l])))
    for t, u, v in dif: print(f'MIRAR {t:6.2f} s  voz: {u}  |  guion: {v}')
    W = O; print(f'{"OK   " if not dif else "MIRAR"} voz y guion: {len(dif)} diferencias')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from afina import afina; W, mov = afina(W, x); W, m2 = afina(W, x); print(len(mov) + len(m2), 'palabras calzadas con el silencio de la voz')
json.dump(W, open(os.path.join(RZ, 'juegos', n, 'palabras.json'), 'w'), ensure_ascii=False); print(len(W), 'palabras,', W[-1][1], 's'); print(' '.join(f'{a}:{w}' for a, b, w in W))
