"""Voz de un video largo: lee juegos/<juego>/texto.mjs (BASE y G), graba en pocas peticiones a la vez, separa frase por frase y escribe voz.mjs con los largos reales.
python3 herramientas/voz_largo.py fortuna [frases por peticion=14] [solo estas: h2,a5]   Lo ya grabado queda en .voz/ y no se vuelve a pedir. Cada peticion gasta cupo diario, que es uno solo para todas las sesiones."""
import json, os, re, subprocess, sys, numpy as np, scipy.io.wavfile as wf
from concurrent.futures import ThreadPoolExecutor
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); J = sys.argv[1]; K = int(sys.argv[2]) if len(sys.argv) > 2 else 14; os.environ['JUEGO'] = 'letras'; sys.path.insert(0, os.path.join(R, 'motor', 'comun', 'sonido')); import voz_google as v
src = open(os.path.join(R, 'herramientas', 'grabar_voz.py')).read(); exec(src[src.index('def guiado'):src.index('sr, P, corte')].replace('S[i][1] - 3', 'S[i][1] - 14').replace('S[j][0] + 7', 'S[j][0] + 14'))   # el mismo separador de los cortos
q = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import * as g from '{R}/juegos/{J}/texto.mjs'; console.log(JSON.stringify({{BASE: g.BASE, G: g.G, MUEVE: g.MUEVE ?? []}}))"])); G = q['G']; EST = {t: e for _, t, e, *_ in G}; v.estilo = lambda f: q['BASE'] + EST[f]
def recorta(x, sr, tope=.52):   # ninguna pausa dentro de una frase pasa de `tope`: se quita silencio del centro con un cruce corto. Nunca cambia la velocidad
    h = sr // 100; m = np.array([np.sqrt((x[k:k + h] ** 2).mean()) for k in range(0, len(x), h)]) > .008; k = np.flatnonzero(m); c = int(.02 * sr)
    for a, b in reversed([(a, b) for a, b in zip(k, k[1:]) if (b - a) * h > tope * sr]):
        i, j = int((a * h + tope * .55 * sr)), int(b * h - tope * .45 * sr); u = np.linspace(0, 1, c); x = np.concatenate([x[:i], x[i:i + c] * (1 - u) + x[j:j + c] * u, x[j + c:]])
    return x
TODO = G; G = [x for x in G if len(sys.argv) < 4 or x[0] in sys.argv[3].split(',')]; n = -(-len(G) // K); L = [G[len(G) * i // n:len(G) * (i + 1) // n] for i in range(n)]
with ThreadPoolExecutor(3) as p: A = list(p.map(lambda g: v.pedir('Achird', [x[1] for x in g]), L))
for g, f in zip(L, A):
    sr, P, corte, _ = guiado(f, [x[1] for x in g]); I = [x[0] for x in g]
    for de, a, lado in q['MUEVE']:   # un trozo que quedo en la frase vecina: se corta en la primera (ini) o ultima (fin) pausa larga y se pega donde corresponde
        if de not in I or a not in I: continue
        i, j = I.index(de), I.index(a); x = P[i]; h = sr // 100; m = np.flatnonzero(np.array([np.sqrt((x[k:k + h] ** 2).mean()) for k in range(0, len(x), h)]) > .008); c = [(u + w) // 2 * h for u, w in zip(m, m[1:]) if w - u > 40]; c = c[0] if lado == 'ini' else c[-1]
        if lado == 'ini': P[j], P[i] = np.concatenate([P[j], np.zeros(sr // 5, np.float32), x[:c]]), x[c:]
        else: P[j], P[i] = np.concatenate([x[c:], np.zeros(sr // 5, np.float32), P[j]]), x[:c]
        for k in (i, j): x = P[k]; m = np.flatnonzero(np.array([np.sqrt((x[k2:k2 + h] ** 2).mean()) for k2 in range(0, len(x), h)]) > .008); P[k] = x[max(0, m[0] - 14) * h:(m[-1] + 14) * h]
    print(f'--- {g[0][0]} a {g[-1][0]}: corte menor {corte:.2f} s')
    for (i, t, *_), x in zip(g, P):
        x = recorta(x, sr)
        m = np.array([np.sqrt((x[k:k + sr // 100] ** 2).mean()) for k in range(0, len(x), sr // 100)]) > .008; k = np.flatnonzero(m); hu = [f'{(b - a) * 10} en {a / 100:.1f}' for a, b in zip(k, k[1:]) if b - a > 45]
        wf.write(os.path.join(R, 'voces', 'Achird', f'{J}-{i}.wav'), sr, (x / max(1, abs(x).max() / .95) * 32767).astype('i2')); print(f'{i:4s}{len(x) / sr:6.2f} s {len(t.split()) / (len(x) / sr) * 60:4.0f} ppm', 'pausas ms: ' + ', '.join(hu) if hu else '')
D = {i: round(len(wf.read(os.path.join(R, 'voces', 'Achird', f'{J}-{i}.wav'))[1]) / 24000, 3) for i, *_ in TODO}
open(os.path.join(R, 'juegos', J, 'voz.mjs'), 'w').write('// Largo real de cada frase (segundos). Lo escribe herramientas/voz_largo.py\nexport const L = ' + json.dumps(D) + ';\n'); print('total', round(sum(D.values()), 1), 's')
