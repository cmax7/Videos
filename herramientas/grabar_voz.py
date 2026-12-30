"""Graba con la voz oficial (Achird) una lista de frases en una sola peticion, las separa, avisa de pausas internas y las guarda con el timbre calido.
python3 herramientas/grabar_voz.py frases.json   con   {"prefijo": "mapache", "frases": [["hook", "Texto exacto.", "Como decirlo, de corrido."], ...]}
Resultado: voces/Achird/<prefijo>-<id>.wav (24 kHz). Cada peticion gasta cupo diario ("base" opcional: el caracter general; la de siempre es calida y conversada, y APAGA las frases que piden energia); si nada cambio, usa la copia de .voz/."""
import itertools, json, os, sys, numpy as np, scipy.io.wavfile as wf
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); os.environ['JUEGO'] = 'letras'; sys.path.insert(0, os.path.join(R, 'motor', 'comun', 'sonido')); import voz_google as v, calido
v.BASE = 'Español latinoamericano neutro. Hombre adulto, voz cálida y cercana, narrador grabado muy cerca del micrófono. Habla como en una conversación real: palabras enlazadas, frases fluidas de principio a fin, sin pausas dentro de la frase, velocidad natural, ni lento ni apurado, con energía. '
q = json.load(open(sys.argv[1])); VO = q.get('voz', 'Achird'); F = q['frases']; v.BASE = q.get('base', v.BASE); it = itertools.cycle([e for _, _, e in F]); v.estilo = lambda f: v.BASE + next(it)   # cada toma con su propio estilo, aunque el texto se repita
def guiado(f, T):   # separa por silencios, pero eligiendo los que calzan con el largo esperado de cada frase: las pausas dentro de una frase ya no confunden
    sr, x = wf.read(f); x = x.astype(np.float32) / 32768; x = x if x.ndim == 1 else x.mean(1); h = sr // 100; e = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x) - h, h)]); on = np.flatnonzero(e > max(.006, np.percentile(e, 95) * .035)); S = [(on[0], on[0])] + [(i, j) for i, j in zip(on, on[1:]) if j - i > 18] + [(on[-1], on[-1])]
    n, m = len(T), len(S); c = np.array([len(t) + 5 * sum(t.count(q) for q in ',.?!:') for t in T], float); hab = sum(S[k + 1][0] - S[k][1] for k in range(m - 1)); esp = c / c.sum() * hab * 1.12; D = np.full((n + 1, m), 1e9); D[0, 0] = 0; B = np.zeros((n + 1, m), int)
    for a in range(1, n + 1):
        for j in range(a, m):
            for i in range(a - 1, j):
                q = D[a - 1, i] + (np.log((S[j][0] - S[i][1] + 12) / (esp[a - 1] + 12)) * 3.2) ** 2 - (min(S[j][1] - S[j][0], 130) / 55 if j < m - 1 else 0)
                if q < D[a, j]: D[a, j], B[a, j] = q, i
    k, C = m - 1, []; 
    for a in range(n, 0, -1): C.append((B[a, k], k)); k = B[a, k]
    return sr, [x[max(0, S[i][1] - 3) * h:(S[j][0] + 7) * h] for i, j in C[::-1]], min((S[j][1] - S[j][0] for _, j in C[1:]), default=0) / 100, 0
sr, P, corte, otro = guiado(v.pedir(VO, [t for _, t, _ in F]), [t for _, t, _ in F]); print(f'corte menor {corte:.2f} s, siguiente {otro:.2f} s', '' if corte > otro + .1 else '<- REVISAR: las frases pueden estar mal separadas')
d = calido.curva(np.concatenate(P), sr); h = sr // 100
for (n, _, _), x in zip(F, P):
    k = np.flatnonzero(np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x), h)]) > .008); hue = [f'{(j - i) * 10} ms en {i / 100:.2f}' for i, j in zip(k, k[1:]) if j - i > 11]
    y = calido.aplica(x, sr, d); y *= .8 / max(.8, abs(y).max()); wf.write(os.path.join(R, 'voces', VO, f"{q['prefijo']}-{n}.wav"), sr, (y * 32767).astype('i2')); print(f'{n}: {len(x) / sr:.2f} s', ('pausas: ' + ', '.join(hue)) if hue else '')
