#!/usr/bin/env python3
"""Calza las palabras con el silencio REAL de la voz. El reconocedor pega el comienzo de una frase al final de la anterior: si se corta ahi, la imagen cambia con la voz todavia hablando.
python3 herramientas/afina.py <historia>     corrige juegos/<historia>/palabras.json y dice que movio (repetirlo no cambia nada mas)"""
import sys, os, json, subprocess
import numpy as np
RZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def silencios(x, sr=16000, piso=-42, largo=.14):
    r = 20 * np.log10(np.sqrt(np.convolve(x ** 2, np.ones(320) / 320, 'same')[::160]) + 1e-6) < piso; G = []; i = 0
    while i < len(r):
        j = i
        while j < len(r) and r[j] == r[i]: j += 1
        if r[i] and (j - i) / 100 >= largo: G.append((i / 100, j / 100))
        i = j
    return G
def afina(W, x):
    """W: [[ini, fin, palabra]]. Una palabra que parte justo antes de un silencio, o dentro, parte cuando el silencio termina; la que termina dentro de uno, termina cuando empieza."""
    dif = []; G = silencios(x); fin = lambda q: q[2][-1] in '.,?!:;'
    def parte(i, b): dif.append((W[i][2], W[i][0], b)); W[i][0] = round(b, 2)
    for a, b in G:
        for i, w in enumerate(W):
            if a <= w[0] < b: parte(i, b)                                                              # parte dentro del silencio
            elif w[0] < a and w[1] > b:                                                                # el silencio quedo dentro de la palabra
                if i and fin(W[i - 1]) and not (fin(w) and a - w[0] > .3): parte(i, b); W[i - 1][1] = round(a, 2)      # era la primera de la frase nueva
                elif fin(w) and i + 1 < len(W) and W[i + 1][0] > b: w[1] = round(a, 2); parte(i + 1, b)     # era la ultima, y lo que sigue ya es de la otra
            elif w[0] < a < w[1]: w[1] = round(a, 2)
            if i and w[0] == round(b, 2) and W[i - 1][0] < a: W[i - 1][1] = min(W[i - 1][1], round(a, 2))
    for i, w in enumerate(W):
        if i + 1 < len(W): w[1] = min(w[1], W[i + 1][0])
        w[1] = round(max(w[1], w[0] + .02), 2)
    return W, dif
if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    n = sys.argv[1]; f = next((q for e in ('wav', 'mp3', 'm4a') for q in [os.path.join(RZ, 'out', 'voz', f'{n}.{e}')] if os.path.exists(q)), None) or sys.exit(f'Falta out/voz/{n}')
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), 'f4'); p = os.path.join(RZ, 'juegos', n, 'palabras.json'); W, dif = afina(json.load(open(p)), x)
    for s, a, b in dif:
        if abs(a - b) > .03: print(f'{a:6.2f} -> {b:6.2f}  {s}')
    json.dump(W, open(p, 'w'), ensure_ascii=False); print(len(dif), 'palabras calzadas')
