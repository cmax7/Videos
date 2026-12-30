#!/usr/bin/env python3
"""Busca fallas de sonido que se oyen y las dice con su segundo: saturacion, chasquidos, cortes, zumbidos. No juzga gusto.
python3 herramientas/oido.py out/video.wav|video.mp4          (probado con fallas puestas a proposito: --prueba)
"""
import subprocess, sys
import numpy as np
R = 48000
def lee(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vn', '-ac', '2', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float).reshape(-1, 2)   # los dos canales por separado: unirlos con ffmpeg sube el volumen e inventa saturacion
def junta(T, d=.25):
    o = []
    for a, b in sorted(T):
        if o and a - o[-1][1] <= d: o[-1][1] = max(b, o[-1][1])
        else: o.append([a, b])
    return o
def revisa(y):
    F = []; x = y.mean(1); n = len(x)
    s = np.flatnonzero(np.abs(y).max(1) >= .999)   # saturacion: tres muestras seguidas al tope
    if len(s): c = s[np.r_[False, np.diff(s) == 1]]; F += [('saturacion', a, b) for a, b in junta([(i / R, i / R) for i in c])]
    # chasquido: salto de una muestra a otra muy por encima de lo normal alrededor, seguido o precedido de nada parecido
    d = np.abs(np.diff(x, 2)); w = 480; m = len(d) // w; E = d[:m * w].reshape(m, w); pk = E.max(1); med = np.array([np.median(pk[max(0, i - 12):i + 13]) for i in range(m)]); anc = (E > pk[:, None] * .35).sum(1); c = np.flatnonzero((pk > .22) & (pk > med * 9) & (anc <= 8)); F += [('chasquido', a, b) for a, b in junta([(i * w / R, i * w / R) for i in c], .05)]
    # corte: silencio digital de 60 ms a 1,5 s con sonido a los dos lados
    w = 480; e = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same'))[::w]; z = e < 10 ** (-75 / 20); i = 0
    while i < len(z):
        if z[i]:
            j = i
            while j < len(z) and z[j]: j += 1
            if 6 <= j - i <= 150 and i > 5 and j < len(z) - 5 and e[max(0, i - 6):i - 1].max() > .01 and e[j + 1:j + 7].max() > .01: F.append(('corte', i * w / R, j * w / R))
            i = j
        i += 1
    # zumbido: una nota angosta que se queda pegada mas de 2,5 s y domina
    N = 16384; H = 4800; win = np.hanning(N); fr = np.fft.rfftfreq(N, 1 / R); ok = (fr > 40) & (fr < 6000); P = []; f2 = fr[ok]
    for k in range(0, n - N, H):
        S = np.abs(np.fft.rfft(x[k:k + N] * win))[ok] ** 2; q = int(S.argmax()); t = S.sum(); P.append((f2[q], S[max(0, q - 4):q + 5].sum() / t if t > 1e-3 else 0))
    i = 0
    while i < len(P):
        j = i
        while j < len(P) and P[j][1] > .55 and abs(P[j][0] - P[i][0]) < 4: j += 1
        if (j - i) * H / R > 2.5: F.append((f'zumbido de {P[i][0]:.0f} Hz', i * H / R, j * H / R))
        i = max(j, i + 1)
    return sorted(F, key=lambda q: q[1])
if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    x = lee([q for q in a if q != '--prueba'][0])
    if '--prueba' in a:
        x = x[:28 * R].copy(); t = np.arange(len(x)) / R; z = (t > 16) & (t < 24); x[z] += .30 * np.sin(2 * np.pi * 220 * t[z])[:, None]; x[int(6 * R):int(6 * R) + 120] = .98; x[int(10.5 * R):int(10.9 * R)] = 0; print('puestas: chasquido 6,0 s; corte 10,5 a 10,9 s; zumbido 16 a 24 s')
    F = revisa(x); print(f'{len(x) / R:.1f} s revisados. ' + (f'{len(F)} fallas' if F else 'Sin fallas')); [print(f'  {k}: {p:.2f} a {q:.2f} s') for k, p, q in F]
