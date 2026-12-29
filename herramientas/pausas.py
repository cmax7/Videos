"""Recorta las pausas largas dentro de las frases ya grabadas (regla: de corrido). python3 herramientas/pausas.py <prefijo> [segundos que deja: .13]
Toca solo pausas de mas de .17 s; une con un fundido corto. Se puede repetir sin danar."""
import glob, os, sys, warnings, numpy as np, scipy.io.wavfile as wf; warnings.filterwarnings('ignore')
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); deja = float(sys.argv[2]) if len(sys.argv) > 2 else .13
for f in sorted(glob.glob(os.path.join(R, 'voces', 'Achird', sys.argv[1] + '-*.wav'))):
    sr, x = wf.read(f); y = x.astype(float) / 32768; h = sr // 100; e = np.array([np.sqrt((y[i:i + h] ** 2).mean()) for i in range(0, len(y), h)]); k = np.flatnonzero(e > .008); cortes = [(i, j) for i, j in zip(k, k[1:]) if (j - i) > 17]; o = []; p = max(0, k[0] - 2) * h; fd = int(.012 * sr)
    for i, j in cortes:
        a = y[p:(i + 1) * h + fd].copy(); a[-fd:] *= np.linspace(1, 0, fd); o += [a, np.zeros(max(0, int(deja * sr) - 2 * fd))]; p = j * h - fd; y[p:p + fd] *= np.linspace(0, 1, fd)
    o.append(y[p:min(len(y), (k[-1] + 4) * h)]); z = np.concatenate(o); wf.write(f, sr, (np.clip(z, -1, 1) * 32767).astype('i2')); print(f"{os.path.basename(f)[:-4]:22s} {len(x)/sr:.2f} -> {len(z)/sr:.2f}", f'{len(cortes)} pausas' if cortes else '')
