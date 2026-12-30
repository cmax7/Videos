"""Mide las frases grabadas y escribe voz.mjs: los tiempos del video salen de la voz, nunca al reves."""
import glob, json, os, scipy.io.wavfile as wf
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); d = {}
for f in sorted(glob.glob(os.path.join(R, 'voces', 'Achird', 'largo1-*.wav'))): sr, x = wf.read(f); d[os.path.basename(f)[7:-4]] = round(len(x) / sr, 3)
open(os.path.join(R, 'juegos', 'largo1', 'voz.mjs'), 'w').write('// Largo real de cada frase grabada (segundos). Se rehace con: python3 juegos/largo1/medir.py\nexport const L = ' + json.dumps(d) + ';\n')
