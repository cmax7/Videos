"""Invierno de Vivaldi (RV 297, 1er mov., dominio publico) en version electronica propia. Notas leidas de la partitura: compases 1-4 (el temblor),
12 (el viento) y 22-26 ("Correr, battendo i piedi ogni momento": correr golpeando los pies). Muestra: python3 engine/karting2/cancion.py salida.wav"""
import sys, functools, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR = 44100; BPM = 140; B = 60 / BPM; S = B / 4; rnd = np.random.default_rng(4); hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
filt = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=SR, output='sos'), x, axis=0)
COM = 23; N = int((COM * 4 * B + 2.2) * SR); bus = {k: np.zeros((N, 2)) for k in ('bat', 'bajo', 'cue', 'fx')}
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
CORRE = [(0, 2)] + [(2 + i, 1) for i in range(6)] + [(8 + 2 * i, 2) for i in range(4)]   # en fusas: corchea corta, seis rapidas y cuatro iguales
def tema(c, k, g=1., oct=0, br=6500, fin=False):
    t = c * 4 * B; hi, lo, co, pi = TEMA[k]
    for q in range(8):
        for m in (lo if q % 2 else hi): nota(m + oct, t + q * S, S * .8, g * (.5 if q % 2 else .72) * (1.18 if q % 4 == 0 else 1), br)
    if fin: return
    nota(pi + oct, t + 2 * B, S * .9, g * .6, br)
    for a, l in CORRE:
        for m in co: nota(m + oct, t + 2 * B + a * S / 2, l * S / 2 * .82, g * (.74 if a in (0, 8, 12) else .56), br)
def viento(t, sec, g=1., br=5200):
    for i, m in enumerate(sec): nota(m, t + i * S / 2, S / 2 * .9, g * (.8 if i % 8 == 0 else .55), br)
ARP = [72, 84, 84, 79, 79, 75, 75, 72]; BAJA = [72, 84, 82, 80, 79, 77, 75, 74]
c0 = lambda c: c * 4 * B
# 0-3: el temblor. Entran una por una las cuatro voces, con pulso suave desde el primer segundo
VOZ4 = [41, 55, 61, 70]
for c in range(4):
    for q in range(8):
        for m in VOZ4[:c + 1]: nota(m + (12 if m < 50 else 0), c0(c) + q * B / 2, B * .3, (.42 + .1 * c) * (1.15 if q % 2 == 0 else .85), 1500 + 900 * c)
        put('bajo', bajo(29, round(B * .42, 4)), c0(c) + q * B / 2, .3 + .06 * c)
    for q in range(4): bombo(c0(c) + q * B, .6 + .08 * c)
    for q in range(16): put('bat', golpe('hat'), c0(c) + q * S, (.05 + .03 * c) * (1.6 if q % 4 == 2 else 1), .3 * (-1) ** q)
# 4: el viento sube y todo se corta un tiempo
viento(c0(4), ARP * 2 + BAJA, .85); subida(c0(3), 7 * B, .34)
for i, q in enumerate([0, 2, 4, 6, 8, 9, 10, 11]): put('bat', golpe('caja'), c0(4) + q * S, .22 + .05 * i)
# 5-12: el tema con bombo en cada tiempo
for c in range(5, 13):
    k = (c - 5) % 4; t = c0(c); seg = c >= 9; tema(c, k, 1.); [nota(m - 12, t + j * 2 * B, B * 1.8, .34, 2400) for j, p in enumerate((TEMA[k][0], TEMA[k][2])) for m in p]
    for q in range(4): bombo(t + q * B); put('bat', golpe('open'), t + (q + .5) * B, .3, .2)
    for q in (1, 3): put('bat', golpe('caja'), t + q * B, .72)
    for q in range(16): put('bat', golpe('hat'), t + q * S, .2 if q % 2 == 0 else .13, .35 * (-1) ** (q // 2))
    for q in range(16):
        r = RAIZ[k][q // 8]
        if q % 4: put('bajo', bajo(r + (12 if seg and q % 4 == 3 else 0), round(S * .92, 4)), t + q * S, .78)
    if c == 12: [put('bat', golpe('caja'), t + (8 + i) * S, .2 + .07 * i) for i in range(8)]
put('fx', golpe('plato'), c0(5), .34); put('fx', golpe('boom'), c0(5), .5); put('fx', golpe('plato'), c0(9), .26)
# 13-14: se apaga todo; queda el violin solo, el corazon y el silencio antes del golpe
put('fx', golpe('boom'), c0(13), .8); viento(c0(13), ARP * 2 + BAJA * 2, .95, 3200); viento(c0(14), ARP + BAJA + [72, 84] * 4, 1.1, 6500); subida(c0(13), 7 * B, .42)
for q in range(4): bombo(c0(13) + q * B, .5)
for i in range(12): put('bat', golpe('caja'), c0(14) + i * S, .1 + .045 * i)
# 15-22: el golpe grande. Medio tiempo, bajo que grune y violines una octava arriba
VEL = [(2, 4), (3, 6), (4, 2), (6, 8)]
for c in range(15, 23):
    k = (c - 15) % 4; t = c0(c); tema(c, k, 1.0, 12 if c >= 19 else 0, 8500); tema(c, k, .5, 0 if c >= 19 else -12, 4000)
    for q in ([0, 3, 10] if k % 2 == 0 else [0, 6, 11]): bombo(t + q * S, 1.08)
    if c >= 19: [bombo(t + q * S, .8) for q in (4, 12, 14)]
    put('bat', golpe('cajon'), t + 2 * B, 1.0); put('bat', golpe('caja'), t + 2 * B, .4)
    for q in range(16): put('bat', golpe('hat'), t + q * S, .24 if q % 4 == 2 else .12, .4 * (-1) ** q)
    for j in (0, 1): put('bajo', grunido(RAIZ[k][j], round(2 * B * .97, 4), VEL[k][j]), t + j * 2 * B, .95)
    if k == 3: [put('bat', golpe('caja'), t + (12 + i) * S, .3 + .12 * i) for i in range(4)]
put('fx', golpe('boom'), c0(15), 1.); put('fx', golpe('plato'), c0(15), .5); put('fx', golpe('plato'), c0(19), .4)
# final: el acorde de fa menor
F = c0(23); put('fx', golpe('boom'), F, .9); put('fx', golpe('plato'), F, .4); bombo(F, 1.1); [nota(m, F, .5, .7, 6500) for m in (53, 65, 72, 77, 80)]; put('bajo', bajo(29, .6), F, .9)
duck = np.ones(N); e = lambda g: 1 - .68 * min(1, g) * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for t, g in kicks: i = int(t * SR); q = e(g)[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
def sala(d, k, hp): ir = rnd.standard_normal((int(d * SR), 2)) * np.exp(-tt(d) * k)[:, None]; ir = filt(filt(ir, 6500), hp, 'high'); return ir / np.sqrt((ir ** 2).sum(0))
wet = sg.oaconvolve(bus['cue'] + .35 * bus['fx'], sala(2.0, 3.2, 350), axes=0)[:N]; wb = sg.oaconvolve(bus['bat'], sala(.6, 9, 500), axes=0)[:N]; D = duck[:, None]
mx = bus['bat'] * .60 + wb * .08 + bus['bajo'] * .46 * D + (bus['cue'] * 1.38 + wet * .30) * (.35 + .65 * D) + bus['fx'] * .5
mx = filt(mx, 30, 'high'); mx = np.tanh(mx * .85); f = int(.4 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .80 / np.abs(mx).max(); wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16))
r = lambda x, a, b: 20 * np.log10(np.sqrt((x[int(c0(a) * SR):int(c0(b) * SR)] ** 2).mean()) + 1e-9)
for n, a, b in (('temblor', 0, 4), ('viento', 4, 5), ('tema', 5, 13), ('corte', 13, 15), ('golpe', 15, 23)): print(n, f'{c0(a):.1f}s', 'mezcla %.1f | bat %.1f bajo %.1f cue %.1f' % (r(mx, a, b), r(bus['bat'] * .60, a, b), r(bus['bajo'] * .46 * D, a, b), r(bus['cue'], a, b)))
print('dura', round(N / SR, 2))
