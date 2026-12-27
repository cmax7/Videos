"""Invierno de Vivaldi (RV 297, 1er mov., dominio publico) en version electronica propia. Notas leidas de la partitura: compases 1-4 (el temblor),
12 (el viento) y 22-26 ("Correr, battendo i piedi ogni momento": correr golpeando los pies). Muestra: python3 engine/karting2/cancion.py salida.wav"""
import sys, json, functools, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR = 44100; BPM = 138; B = 60 / BPM; S = B / 4; rnd = np.random.default_rng(4); hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
filt = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=SR, output='sos'), x, axis=0)
TEMPO = [138] * 12 + [146] * 9 + [154] * 10; CB = np.concatenate([[0], np.cumsum([240 / b for b in TEMPO])]); COM = 30; N = int((CB[COM] + 2.2) * SR); bus = {k: np.zeros((N, 2)) for k in ('bat', 'bajo', 'cue', 'fx')}
def put(b, x, t, g=1., pan=0.):
    i = int(round(t * SR)); x = x[:max(0, N - i)]
    if x.ndim == 1: a = (pan + 1) * np.pi / 4; x = x[:, None] * np.array([np.cos(a), np.sin(a)]) * 1.414
    bus[b][i:i + len(x)] += g * x
def saw(f, n, ph=0.):   # sierra limpia (polyBLEP); f puede ser un arreglo
    dt = np.broadcast_to(np.asarray(f, float) / SR, n); p = (ph + np.cumsum(dt)) % 1; y = 2 * p - 1; a = p < dt; y[a] -= 2 * (p[a] / dt[a]) - (p[a] / dt[a]) ** 2 - 1; a = p > 1 - dt; q = (p[a] - 1) / dt[a]; y[a] -= q * q + 2 * q + 1; return y
@functools.lru_cache(None)
def cuerda(m, d, br, var=0):   # seccion de violines: 8 arcos desafinados, ataque de arco y caja de madera
    n = int((d + .09) * SR); t = np.arange(n) / SR; y = np.zeros((n, 2)); r = np.random.default_rng(m * 7 + var)
    for i in range(8):
        f = hz(m) * 2 ** ((r.uniform(-13, 13) / 1200)) * (1 + .003 * np.sin(2 * np.pi * r.uniform(5, 6.4) * t + r.uniform(0, 6)) * np.minimum(1, t / .25)); a = (i / 7) * np.pi / 2; y += saw(f, n, r.random())[:, None] * [np.cos(a), np.sin(a)]
    y /= 5; ar = filt(r.standard_normal(n), [1800, 7000], 'band') * np.exp(-t * 60); e = np.minimum(1, t / .005) * np.where(t < d, .62 + .38 * np.exp(-t * 16), .62 * np.exp(-(t - d) * 55)); y = filt(y, min(9000, br)) * e[:, None] + .35 * ar[:, None]
    return filt(y + .35 * filt(y, [420, 620], 'band') + .4 * filt(y, [2300, 3600], 'band'), 190, 'high')
def nota(m, t, d, g, br=6500, gb='cue'): put(gb, cuerda(m, round(d, 4), br, int(t / S) % 3), t, g)
@functools.lru_cache(None)
def golpe(k):
    if k == 'bombo': t = tt(.42); f = 47 + 150 * np.exp(-t * 42) + 420 * np.exp(-t * 260); return np.tanh(2.1 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5)) * np.minimum(1, (.42 - t) / .03) + .25 * filt(rnd.standard_normal(len(t)), 3500, 'high') * np.exp(-t * 330)
    if k == 'caja': t = tt(.34); w = rnd.standard_normal(len(t)); return np.tanh(1.7 * (.75 * np.sin(2 * np.pi * (185 * t + 9 * (1 - np.exp(-t * 60)) / 6)) * np.exp(-t * 21) + .75 * filt(w, [900, 9500], 'band') * (np.exp(-t * 15) + .5 * (np.exp(-((t - .012) * 300) ** 2) + np.exp(-((t - .024) * 300) ** 2)))))
    if k == 'cajon': t = tt(.7); w = rnd.standard_normal(len(t)); return np.tanh(2.3 * (np.sin(2 * np.pi * np.cumsum(165 + 130 * np.exp(-t * 45)) / SR) * np.exp(-t * 13) + .8 * filt(w, [600, 10500], 'band') * np.exp(-t * 9.5)))
    if k == 'hat': t = tt(.05); return filt(rnd.standard_normal(len(t)), 7500, 'high') * np.exp(-t * 95)
    if k == 'open': t = tt(.2); return filt(rnd.standard_normal(len(t)), 6800, 'high') * np.exp(-t * 17)
    if k == 'plato': t = tt(2.4); return np.stack([filt(rnd.standard_normal(len(t)), 3800, 'high') for _ in range(2)], 1) * (np.exp(-t * 2.1) * np.minimum(1, t / .002))[:, None]
    if k == 'boom': t = tt(1.9); return np.tanh(2.6 * np.sin(2 * np.pi * np.cumsum(33 + 75 * np.exp(-t * 7)) / SR) * np.exp(-t * 2.3)) + .5 * filt(rnd.standard_normal(len(t)), 900) * np.exp(-t * 7)
kicks = []
def bombo(t, g=1.): put('bat', golpe('bombo'), t, g); kicks.append((t, g))
def subida(t, d, g=.3): x = tt(d); u = x / d; w = rnd.standard_normal(len(x)); y = sum(filt(w, [f, f * 1.7], 'band') * np.clip(1 - abs(u * 5 - i), 0, 1) for i, f in enumerate((400, 800, 1600, 3200, 6000, 9000))); put('fx', y * u ** 2 + .16 * saw(np.geomspace(90, 1400, len(x)), len(x)) * u ** 3, t, g)
@functools.lru_cache(None)
def bajo(m, d):   # redondo y con dientes: sub limpio mas dos sierras que se abren
    t = tt(d); n = len(t); f = hz(m); e = np.minimum(1, t / .004) * np.minimum(1, (d - t) / .012); y = .5 * saw(f * 2 * 1.006, n) + .5 * saw(f * 2 * .994, n, .3) + .6 * saw(f, n, .5); L, H = filt(y, 380), filt(y, 2100); k = np.exp(-t * 13); return e * (np.sin(2 * np.pi * f * t) * .8 + .62 * np.tanh(1.9 * (L * (1 - k) + H * k)))
@functools.lru_cache(None)
def grunido(m, d, vel, v0=0):   # el "drop": el bajo habla, con un filtro que abre y cierra al ritmo
    t = tt(d); n = len(t); f = hz(m); o = .5 - .5 * np.cos(2 * np.pi * vel * t / (4 * S) + v0); y = np.tanh(2.8 * (saw(f * 2, n) + .8 * saw(f * 2 * 1.008, n, .4) + .5 * np.sin(2 * np.pi * f * 4 * t + 3.2 * o * np.sin(2 * np.pi * f * 2 * t))))
    b = [filt(y, 260), filt(y, [260, 700], 'band') * 1.3, filt(y, [700, 1700], 'band') * 1.5, filt(y, [1700, 4200], 'band') * 1.5]; w = [1, np.clip(o * 2.2, 0, 1), np.clip(o * 2.2 - .5, 0, 1), np.clip(o * 2.2 - 1.1, 0, 1)]
    return np.minimum(1, t / .004) * np.minimum(1, (d - t) / .012) * (.85 * np.sin(2 * np.pi * f * t) + .62 * np.tanh(1.4 * sum(p * q for p, q in zip(b, w))))
# el tema: por compas, dos tiempos de vaiven (arriba, abajo) y dos de notas que corren. (violin 1, violin 2)
TEMA = [((80, 77), (72, 68), (77, 73), 68), ((79, 75), (73, 67), (75, 72), 67), ((77, 73), (72, 65), (73, 70), 65), ((76, 72), (70, 67), (79, 76), 64)]; RAIZ = [(29, 34), (27, 32), (37, 31), (36, 36)]
@functools.lru_cache(None)
def campana(m): t = tt(.55); f = hz(m); return (np.sin(2 * np.pi * f * t + 2.2 * np.exp(-t * 22) * np.sin(2 * np.pi * f * 3 * t)) + .4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 8) * np.minimum(1, t / .002)
def viento(t, sec, g=1., br=5200, paso=S / 2):
    for i, m in enumerate(sec): nota(m, t + i * paso, paso * .9, g * (.8 if i % 4 == 0 else .55), br)
ARP = [72, 84, 84, 79, 79, 75, 75, 72]; BAJA = [72, 84, 82, 80, 79, 77, 75, 74]; c0 = lambda c: float(CB[c]); pasos = []; pie = -1
# LA REGLA DE ESTA CANCION: todo lo fuerte cae en una pisada y en ninguna otra parte. Bombo, bajo y violin acentuado = pisar. Lo que suena entre medio va muy suave.
def ritmo(c):
    global B, S
    B = 60 / TEMPO[c]; S = B / 4
def pisa(t, voces, raiz, hasta, nivel, ambos=False, fin=0, otro=False):   # la melodia va en violas y chelos (una octava bajo la partitura); el violin original solo la perfila. fin: hasta cuando se mantiene
    global pie
    for p in ((-1, 1) if ambos else (pie,)): pasos.append({'t': round(t, 4), 's': p, 'a': ambos, 'f': round(fin or t, 4)})
    bombo(t, .8 if otro else 1.12); put('bat', golpe('caja'), t, (.34, .42, .5)[nivel - 1]); put('fx', campana(max(voces) - 12), t, .30, .3 * pie)
    for m in voces:
        nota(m - 12, t, S * 1.7, 1.12, 5200); nota(m, t, S * 1.2, .34, 3600)
        if fin: nota(m - 12, t + S * 1.5, fin - t - S * 1.5, .62, 3400)   # se mantiene: el arco no se levanta
    d = round(min(hasta - t, 2 * B) * .94, 4)
    if not otro: put('bajo', grunido(raiz, round(fin - t, 4), 4 if nivel < 3 else 6, 0) if fin else bajo(raiz, round(min(d, B * .8), 4)) if nivel == 1 or d < B * .8 else grunido(raiz, d, 4, 0), t, .98)
    if fin: put('fx', sweep_(.12), fin - .06, .22)
    if not (ambos or otro): pie = -pie
def sweep_(d): x = tt(d); return filt(rnd.standard_normal(len(x)), [1500, 6000], 'band') * np.sin(np.pi * x / d)
def frase(c, k, A, Z, nivel, toque=False):   # dos compases por acorde. A: el vaiven. Z: la frase famosa, "taaa (corre, corre) ta-ta-ta-ta": la larga se MANTIENE y despues vienen las cuatro
    ritmo(c); hi, lo, co, pi = TEMA[k]; t = c0(c); u = c0(c + 1); fin = u + 1.72 * B; L = [(t + b * B, hi, RAIZ[k][0], 0, False) for b in A] + [(u, co, RAIZ[k][1], fin, False)] + ([(u + B, co, RAIZ[k][1], 0, True)] if toque else []) + [(u + b * B, co, RAIZ[k][1], 0, False) for b in Z]; en = lambda x: any(abs(x - y[0]) < .01 for y in L)
    for n, (x, v, r, f, o) in enumerate(L): pisa(x, v, r, L[n + 1][0] if n + 1 < len(L) else c0(c + 2), nivel, False, f, o)
    for q in range(16):   # el vaiven a la velocidad original de Vivaldi, por debajo de las pisadas
        x = t + q * S
        if not en(x): [nota(m - 12, x, S * .85, (.30 if q % 2 == 0 else .22) + .025 * nivel, 3600) for m in (lo if q % 2 else hi)]
    for q in range(6): [nota(m - 12, u + B / 2 + q * S, S * .8, .34 + .07 * q, 2600 + 600 * q) for m in co]   # la carrera, mientras se mantiene
    for b in (2.5, 3.5):
        if not en(u + b * B): [nota(m - 12, u + b * B, S * 1.2, .34, 3000) for m in co]
    for q in range(32):   # movimiento suave por debajo: maraca en semicorcheas y contratiempo que rebota
        x = t + q * S; put('bat', golpe('hat'), x, (.05, .11, .08, .11)[q % 4] * (.8 + .25 * nivel), .4 * (-1) ** q)
        if q % 4 == 2: put('bat', golpe('open'), x, .05 + .035 * nivel, .2); en(x) or u <= x < fin or put('bajo', bajo(RAIZ[k][q // 16] + 12, round(S * 1.1, 4)), x, .26)
    put('fx', golpe('plato'), t, .16 + .05 * nivel)
    if k in (1, 3): subida(u, 3.9 * B, .10)
# 0-1: la frase famosa suena entera desde el primer segundo (encima va la voz). 2: cuenta
for c, (v, w, r) in enumerate((((80, 77), (72, 68), 29), ((73, 77), None, 34))):
    ritmo(c); t = c0(c)
    if w: [nota(m - 12, t + q * S, S * .85, (.95 if q % 4 == 0 else .6 if q % 2 == 0 else .42), 4600) for q in range(16) for m in (w if q % 2 else v)]
    else:
        for a, l in [(0, 2)] + [(2 + i, 1) for i in range(6)] + [(8 + 2 * i, 2) for i in range(4)]: [nota(m - 12, t + a * S, l * S * .82, .95 if a in (0, 8, 10, 12, 14) else .5 + .05 * a, 4600) for m in v]
    for q in range(4):
        bombo(t + q * B, .85); put('bajo', bajo(r, round(B * .42, 4)), t + q * B, .6); put('bajo', bajo(r + 12, round(B * .3, 4)), t + (q + .5) * B, .34); put('bat', golpe('open'), t + (q + .5) * B, .12)
        for i in range(4): put('bat', golpe('hat'), t + q * B + i * S, .08, .3 * (-1) ** i)
ritmo(2); put('fx', golpe('boom'), c0(2), .6); subida(c0(2), 4 * B, .16)
for q in range(4): put('bat', golpe('caja'), c0(2) + q * B, .5 + .12 * q); put('fx', campana(77 if q == 3 else 65), c0(2) + q * B, .55)
R = (0, 1, 2, 3); D2 = (2, 3); D4 = (2, 2.5, 3, 3.5)
put('fx', golpe('boom'), c0(3), .5)
for k in range(4): frase(3 + 2 * k, k, R, D2 if k < 2 else D4, 1)            # parte 1 (138)
ritmo(11); put('fx', golpe('boom'), c0(11), .8); [nota(m - 12, c0(11) + i * S, S * .9, .95, 4200) for i, m in enumerate(ARP)]; subida(c0(11), 4 * B, .3)
for q in (2, 3): put('bat', golpe('caja'), c0(11) + q * B, .8); put('fx', campana(65 + 12 * (q - 2)), c0(11) + q * B, .5)
put('fx', golpe('boom'), c0(12), .9)
for k in range(4): frase(12 + 2 * k, k, (0, 1, 2, 2.5, 3), D4, 2)            # parte 2 (146)
ritmo(20); put('fx', golpe('boom'), c0(20), 1.); viento(c0(20), [m - 12 for m in BAJA], 1.05, 5200, S); subida(c0(20), 4 * B, .36)
for q in (2, 2.5, 3): put('bat', golpe('caja'), c0(20) + q * B, .6 + .25 * (q - 2)); put('fx', campana(65 + 12 * (q == 3)), c0(20) + q * B, .5)
put('fx', golpe('boom'), c0(21), 1.1)
for k in range(4): frase(21 + 2 * k, k, (0, .5, 1, 2, 2.5, 3) if k % 2 else (0, 1, 1.5, 2, 3), D4 if k < 3 else (2, 2.5, 3), 3, k % 2 == 1)   # parte 3 (154): ademas, mantener con un pie y pisar con el otro
F = c0(29); ritmo(29); put('fx', golpe('plato'), F, .4); put('fx', golpe('boom'), F, .9); pisa(F, (77, 80, 84), 29, F + 1.2, 1, True)
json.dump({'tempo': TEMPO, 'compases': CB.tolist(), 'dura': N / SR, 'pasos': pasos, 'cuentas': [[c0(2) + i * 60 / 138 for i in range(4)]], 'partes': [c0(3), c0(12), c0(21), F]}, open(sys.argv[1].replace('.wav', '.json'), 'w'))
duck = np.ones(N); e = lambda g: 1 - .68 * min(1, g) * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for t, g in kicks: i = int(t * SR); q = e(g)[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
def sala(d, k, hp): ir = rnd.standard_normal((int(d * SR), 2)) * np.exp(-tt(d) * k)[:, None]; ir = filt(filt(ir, 6500), hp, 'high'); return ir / np.sqrt((ir ** 2).sum(0))
wet = sg.oaconvolve(bus['cue'] + .35 * bus['fx'], sala(2.0, 3.2, 350), axes=0)[:N]; wb = sg.oaconvolve(bus['bat'], sala(.6, 9, 500), axes=0)[:N]; D = duck[:, None]
mx = bus['bat'] * .60 + wb * .08 + bus['bajo'] * .46 * D + (bus['cue'] * 1.38 + wet * .30) * (.35 + .65 * D) + bus['fx'] * .5
mx = filt(mx, 30, 'high'); mx = np.tanh(mx * .85); f = int(.4 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .80 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16))
r = lambda x, a, b: 20 * np.log10(np.sqrt((x[int(c0(a) * SR):int(c0(b) * SR)] ** 2).mean()) + 1e-9)
for n, a, b in (('comienzo', 0, 2), ('parte 1', 3, 11), ('parte 2', 12, 20), ('parte 3', 21, 29)): print(n, f'{c0(a):.1f}s', 'mezcla %.1f | bat %.1f bajo %.1f cue %.1f' % (r(mx, a, b), r(bus['bat'] * .60, a, b), r(bus['bajo'] * .46 * D, a, b), r(bus['cue'] * 1.38, a, b)))
print('dura', round(N / SR, 2))
