"""Musica (drift phonk original), efectos y narrador, 100% sintetizados y alineados a la linea de tiempo."""
import json, subprocess, sys, os, functools
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
JUEGO = os.environ.get('JUEGO', 'autos'); AUTOS = JUEGO == 'autos'
T = json.loads(subprocess.check_output(['node', os.path.join(here, '' if AUTOS else JUEGO, 'timeline.mjs')]))
SR = 44100; N = int(T['duration'] * SR); rnd = np.random.default_rng(7); VOZ = sys.argv[2] if len(sys.argv) > 2 else 'st5'
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx', 'voz')}
hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
def put(b, x, t, g=1., pan=0.):
    i = int(round(t * SR))
    if i >= N or i < 0: return
    if x.ndim == 1: x = np.stack([x * np.sqrt(1 - pan), x * np.sqrt(1 + pan)], 1)
    x = x[:N - i]; bus[b][i:i + len(x)] += x * g
def filt(x, f, kind='low', o=2): return sg.sosfilt(sg.butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, .98), kind, output='sos'), x, axis=0)
def saw(f, t, ph=0.):
    p = (f * t + ph) % 1; d = f / SR; y = 2 * p - 1
    a = p < d; q = p[a] / d; y[a] -= 2 * q - q * q - 1
    a = p > 1 - d; q = (p[a] - 1) / d; y[a] -= q * q + 2 * q + 1
    return y
sqr = lambda f, t: (saw(f, t) - saw(f, t, .5)) * .7
noise = lambda n: rnd.normal(size=n)
def env(t, d, a=.003, r=.02): return np.minimum(t / a, 1) * np.minimum((d - t) / r, 1).clip(0)

def kick():
    t = tt(.3); f = 50 + 250 * np.exp(-t * 42); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)
    return np.tanh(3.4 * x) * .8 + .5 * filt(noise(len(t)), [1500, 6000], 'band') * np.exp(-t * 160)
def clap():
    t = tt(.3); n = filt(noise(len(t)), [800, 8000], 'band'); body = np.sin(2 * np.pi * 205 * t) * np.exp(-t * 32)
    return np.tanh(1.6 * n * (np.exp(-t * 15) + sum(np.exp(-np.abs(t - d) * 320) for d in (0, .011, .021)))) + .6 * body
def hat(d): t = tt(d * 4 + .03); return filt(noise(len(t)), 7000, 'high') * np.exp(-t / d)
K, C, H1, H2 = kick(), clap(), hat(.016), hat(.07)
@functools.cache
def bell(m): # cencerro tipo 808 afinado: el sonido del drift phonk
    t = tt(.42); f = hz(m); x = sqr(f, t) + .75 * sqr(f * 1.502, t) + .3 * sqr(f * 2.01, t)
    x = filt(x, [f * .8, min(9000, f * 7)], 'band'); return np.tanh(1.7 * x * (.75 * np.exp(-t * 9) + .5 * np.exp(-t * 60))) * env(t, .42)
@functools.cache
def bass(m, d, dr): # 808 distorsionado: los armonicos lo hacen audible en el celular
    t = tt(d); f = hz(m) * (1 + .5 * np.exp(-t * 55)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .35 * saw(hz(m), t)
    x = np.tanh(dr * x); g = filt(x, [170, 1500], 'band'); return (.55 * filt(x, 170) + 1.05 * g) * env(t, d, .003, .03)
@functools.cache
def stab(ch, d, cut):
    t = tt(d); L = np.zeros((len(t), 2))
    for m in ch:
        for k in range(5): y = saw(hz(m) * 2 ** ((k - 2) * .13 / 12), t, rnd.random()); w = .5 + (k - 2) * .16; L[:, 0] += y * (1 - w); L[:, 1] += y * w
    return np.tanh(filt(filt(L, cut), 220, 'high') / 4.2) * (env(t, d) * np.exp(-t * 3))[:, None]
def sweep(d, lo, hi, up=False):
    n = int(d * SR); x = noise(n); u = np.arange(n) / n; out = np.zeros(n); k = 20; e = u * (k - 1)
    for j in range(k):
        c = lo * (hi / lo) ** (j / (k - 1) if up else np.sin(np.pi * j / (k - 1))); a, b = max(0, int((j - 1) / (k - 1) * n)), min(n, int((j + 1) / (k - 1) * n) + 1)
        a0 = max(0, a - 400); out[a:b] += filt(x[a0:b], [c * .7, min(20000, c * 1.45)], 'band')[a - a0:] * np.clip(1 - np.abs(e[a:b] - j), 0, 1)
    return out * (u ** 2 if up else np.sin(np.pi * u) ** 2)
def tone(f, d, dec=8): t = tt(d); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * dec) * np.minimum(t / .003, 1)
def impact(): t = tt(1.5); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(42 + 130 * np.exp(-t * 12)) / SR) * np.exp(-t * 3.2)) + .5 * filt(noise(len(t)), [200, 6000], 'band') * np.exp(-t * 6)

KB = 0 if AUTOS else 2   # cada juego tiene su tono y su melodia
SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 62 + KB + 12 * (g // 7 + o) + SC[g % 7]   # menor
GR = [0, 0, -2, -1]                                                                     # Rem Rem Sib Do
RIFF = [[0, None, 0, 7, None, 6, None, 4, None, 4, 5, 4, None, 3, 2, None], [0, None, 0, 7, None, 6, None, 4, 8, None, 7, None, 6, 4, 5, 6]]
if AUTOS and T.get('musica') == 1: KB = -2; GR = [0, -2, -4, -1]; RIFF = [[7, None, 4, 7, None, 4, 8, None, 7, None, 4, None, 5, 4, None, 2], [7, None, 4, 7, None, 4, 9, None, 8, None, 7, 6, None, 4, 5, None]]   # segunda carrera: mas saltarina
MARCHA = AUTOS and T.get('marcha'); EFEC = AUTOS and T.get('efectos')
if not AUTOS: GR = [0, -1, -2, -1]; RIFF = [[0, None, 4, None, 7, None, 4, 6, None, 5, None, 4, 2, None, 4, None], [0, None, 4, None, 7, None, 9, 8, None, 7, None, 6, 4, None, 2, 4]]
if JUEGO == 'cartas':   # electronica nocturna: arpegio de sintetizador en vez de cencerro
    KB = 0; GR = [0, -2, 2, -1]; RIFF = [[0, 4, 7, 4, 9, 7, 4, 7, 0, 4, 7, 4, 11, 9, 7, 4], [0, 4, 7, 4, 9, 7, 4, 7, 14, None, 11, 9, 11, 9, 7, 4]]
    @functools.cache
    def bell(m): t = tt(.36); f = hz(m); x = saw(f, t) * .6 + saw(f * 1.004, t, .3) * .6 + .5 * sqr(f / 2, t); return np.tanh(1.3 * (filt(x, [300, 2600], "band") * 1.1 + filt(x, [700, 6000], "band") * np.exp(-t * 16))) * np.exp(-t * 7) * env(t, .36) * 1.25
if JUEGO == 'dobles': KB = 0; GR = [0, 0, -3, -2, 0, 0, -4, -1]; RIFF = [[7, None, 7, None, 9, 7, None, 4, None, 7, None, 6, 4, None, 2, None], [7, None, 7, None, 11, 9, None, 7, None, 9, None, 8, 7, 6, 4, 2]]   # phonk mas pesado, con respuesta grave-aguda para los dos tableros
if JUEGO == 'pinguinos': KB = 3; GR = [0, 0, -2, -1, 0, -2, -4, -1]; RIFF = [[7, None, 7, 9, None, 7, None, 4, 6, None, 5, 4, None, 2, None, 4], [7, None, 7, 9, None, 11, None, 9, 8, None, 7, None, 6, 4, 5, 6]]   # phonk de los autos, con melodia propia
kicks = []; UPS = [0, 2, 3]
for b0 in [b for b in T['beats'] if b['b'] == 0]:
    t, B, fase, bar = b0['t'], b0['d'], b0['fase'], b0['bar']; r = T['rounds'][b0['r']]; lv = r['i']; mixes = [s for s in r['segs'] if s['fase'] == 'mix']
    bucle = fase == 'bucle'
    if bucle: fase = 'reveal' if bar == 0 else 'intro'   # el ultimo compas ya suena como el comienzo
    k = next((i for i, s in enumerate(mixes) if abs(s['t'] - t) < 1e-6 or s['t'] < t < s['t'] + s['d'] - 1e-6), -1) if fase == 'mix' else -1
    I = {'intro': 0, 'show': .5, 'mix': .7 + .12 * max(k, 0), 'stop': 0, 'guess': 0, 'reveal': .6}[fase]     # intensidad
    ev = b0['evento']; pre = fase == 'mix' and not ev and k == len(mixes) - 2 and bar == b0['bars'] - 1; up = UPS[lv] + 3 * (T['event'] - 1e-6 <= t < T['bucle'] - 1e-6); gd = GR[bar % len(GR)]; root = nota(gd, -2) + up; ch = tuple(nota(gd + q) + up for q in (0, 2, 4)); ult = fase == 'mix' and bar == b0['bars'] - 1
    s16 = B / 4
    if fase in ('show', 'mix', 'reveal'):
        hueco = 12 if pre else 14 if ult else 99                       # silencio justo antes de cada subida
        for q in range(16):
            if q >= hueco: continue
            x = t + q * s16
            if q % 4 == 0 or (I > .6 and q in (6, 14)) or (I > .85 and q == 11): put('drum', K, x, .9 if q % 4 == 0 else .6); kicks.append(x)
            if q in (4, 12) and not (fase == 'show' and b0['seg'] == 0 and lv == 0 and bar == 0): put('drum', C, x, .62)
            if q % 4 == 2: put('drum', H2, x, .3, .15)
            if I > .5: put('drum', H1, x, (.26 if q % 2 == 0 else .16), -.3 if q % 4 < 2 else .3)
            if I > .8 and q in (7, 15): put('drum', H1, x + s16 / 2, .2, .4)
        dr = 2.2 + 2.6 * I
        for q, d, o in ([(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)] if I < .8 else [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]):
            if q < hueco: put('bass', bass(root + o, round(d * s16 * .94, 4), round(dr, 2)), t + q * s16, .62)
        riff = RIFF[bar % 2]
        for q in range(16):
            g = riff[q]
            if g is None or q >= hueco or (fase == 'show' and I < .4 and q % 2 and lv == 0): continue
            m = nota(g + gd) + up; put('lead', bell(m), t + q * s16, .5, .12 * (-1) ** q)
            if I > .6: put('lead', bell(m + 12), t + q * s16, .2, -.25 * (-1) ** q)
            put('lead', bell(m), t + (q + 3) * s16, .11, .5 * (-1) ** q)
        if I > .5:
            for q in ([2, 6, 10, 14] if I < .8 else [0, 3, 6, 10, 12, 14]):
                if q < hueco: put('pad', stab(ch, round(s16 * 1.9, 4), int(2200 + 3800 * I)), t + q * s16, .34 + .16 * I)
        if ult:
            for q in range(8, 14): put('drum', C, t + q * s16, .2 + .05 * (q - 8)); put('drum', C, t + (q + .5) * s16, .12 + .04 * (q - 8))
    if fase == 'intro' and AUTOS and T.get('portal'):   # comienzo con ritmo propio desde el primer cuadro; crece por compas y calla justo antes del "ya"
        n = 1 if bucle else bar; fin = bar == b0['bars'] - 1 and not bucle; corte = 14 if fin else 99
        for q in range(16):
            if q >= corte: continue
            x = t + q * s16
            if q % 4 == 0 or q == 14 or (n >= 2 and q == 6): put('drum', K, x, .85 if q % 4 == 0 else .5); kicks.append(x)
            if q in (4, 12): put('drum', C, x, .5)
            if q % 4 == 2: put('drum', H2, x, .3, .15)
            put('drum', H1, x, (.24 if q % 2 == 0 else .14), -.3 if q % 4 < 2 else .3)
        for q, d, o in [(0, 3, 0), (3, 3, 0), (6, 2, 12), (8, 3, 0), (11, 3, 0), (14, 2, 7)]:
            if q < corte: put('bass', bass(root + o, round(d * s16 * .94, 4), 3.), t + q * s16, .55)
        for q, g in enumerate(RIFF[bar % 2]):
            if g is not None and q < corte: put('lead', bell(nota(g + gd) + up), t + q * s16, .36, .12 * (-1) ** q); put('lead', bell(nota(g + gd) + up), t + (q + 3) * s16, .08, .5 * (-1) ** q)
        for q in (2, 6, 10, 14):
            if q < corte: put('pad', stab(ch, round(s16 * 1.9, 4), 3200), t + q * s16, .3)
        if fin:
            for q in range(8, 14): put('drum', C, t + q * s16, .12 + .05 * (q - 8))
    elif fase == 'intro':   # salida: latido, bajo lejano y melodia apenas insinuada
        for q in range(4): put('drum', K, t + q * B, .55); put('drum', K, t + (q + .3) * B, .3)
        for q, g in enumerate(RIFF[bar % 2]):
            if g is not None: put('lead', bell(nota(g + gd) + up), t + q * s16, .3)
        d = 4 * B; x = tt(d); put('pad', np.tanh(1.6 * filt(saw(hz(38 + KB + up), x) + saw(hz(38 + KB + up) * 1.006, x) + .6 * saw(hz(45 + KB + up), x), 700)) * env(x, d, .05, .05), t, .4)
        if bar == b0['bars'] - 1 and not bucle:
            for q in range(8, 16): put('drum', C, t + q * s16, .1 + .05 * (q - 8))
    if fase == 'guess':
        for q in range(4): put('drum', K, t + q * B, .5); put('drum', K, t + (q + .3) * B, .3)
        for q in range(8): put('fx', tone(1900 if q % 2 else 2500, .05, 60), t + q * B / 2, .12)
        d = 4 * B; x = tt(d); dron = np.tanh(2 * filt(saw(hz(38 + KB + up), x) + saw(hz(38 + KB + up) * 1.007, x) + .7 * saw(hz(45 + KB + up), x), 500 + 500 * bar)) * env(x, d, .05, .05); put('pad', dron, t, .3)

for r in T['rounds']:
    lv = r['i']; mixes = [s for s in r['segs'] if s['fase'] == 'mix']
    go = T['go']
    if AUTOS and not MARCHA:
     for k in (1, 2, 3): put('fx', tone(740, .32, 7), go - 4 + k, .26); put('fx', tone(1480, .2, 12), go - 4 + k, .08)      # luces rojas
    put('fx', tone(1480, .9, 3.2), go, .3); put('fx', tone(2220, .7, 4), go, .18); put('fx', impact(), go, .5); put('fx', sweep(1.6, 300, 9000, True), go - 1.6, .45)
    if AUTOS and not MARCHA:
     t = tt(go + .05); rev = 62 + sum(95 * np.exp(-((t - c) / .2) ** 2) for c in (.55, 1.5, 2.5)) + 150 / (1 + np.exp(-(t - go + .55) * 9)); ph = np.cumsum(rev) / SR   # acelerones en la parrilla
     mot = np.tanh(2 * ((ph % 1 * 2 - 1) + .7 * ((ph * .5) % 1 * 2 - 1))) * (.35 + .65 * (rev - 62) / 150).clip(.35, 1); put('fx', filt(mot, [90, 1500], 'band') * np.minimum(t / .1, 1), 0, .11)
    for s in mixes:
        if s['evento']: put('fx', impact(), s['t'] + .02, .6)
        put('fx', impact(), s['t'], .85); d = min(4 * s['beat'], 2.); put('fx', sweep(d, 300, 9000, True), s['t'] - d, .5)
    if AUTOS and T.get('portal'):
        g0 = T['portal']; put('fx', sweep(1.5, 200, 7000, True), g0 - 1.5, .7); put('fx', impact(), g0 + .05, .9); t = tt(1.1); put('fx', sum(np.sin(2 * np.pi * np.cumsum(fr * (1 - .55 * t / 1.1)) / SR) for fr in (1320, 1760, 2640)) * np.exp(-t * 4) * .2, g0 + .05, .9)
        for k in range(8): put('fx', tone(1500 + 130 * k, .16, 26), g0 + .06 * k, .2, (-1) ** k * .5)
    if AUTOS and T.get('portal'):   # mundos nuevos: ballena bajo el mar, corte de luz, olas contra el paseo y la luz que vuelve
        def canto(d, a, b, v): t = tt(d); u = t / d; f = a + (b - a) * u + 9 * np.sin(2 * np.pi * 4.2 * t) * u; ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .5 * np.sin(2 * ph) + .28 * np.sin(3 * ph) + .12 * filt(noise(len(t)), [f.min(), f.max() * 3], 'band')) * np.sin(np.pi * u) ** .8 * v
        b0_ = T['tunel'][0] + 2.3
        for dt, d, a, b, v, p in ((0, 1.5, 210, 330, .5, .5), (1.35, 1.9, 340, 190, .5, 0), (3.3, 1.2, 250, 420, .32, -.5)):
            for e_, g in ((0, 1), (.32, .4), (.66, .2)): put('fx', canto(d, a, b, v), b0_ + dt + e_, g * .55, p)
        for k in range(26): t = tt(.09); put('fx', np.sin(2 * np.pi * np.cumsum(rnd.uniform(420, 900) * (1 + 2.2 * t / .09)) / SR) * np.exp(-t * 34), T['tunel'][0] + .3 + rnd.uniform(0, 6.2), .1, rnd.uniform(-.7, .7))
        t = tt(1.5); put('fx', np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(420 * np.exp(-t * 3.4) + 28) / SR)) * np.exp(-t * 1.6), T['event'] + .12, .34)
        for g_ in T['golpes']: t = tt(1.7); put('fx', filt(noise(len(t)), [220, 5200], 'band') * np.minimum(t / .06, 1) * np.exp(-t * 2.3) + .5 * filt(noise(len(t)), 260) * 3 * np.exp(-t * 3), g_ - .03, .34, .45)
        t = tt(.9); put('fx', np.sin(2 * np.pi * np.cumsum(90 + 520 * (t / .9) ** 2) / SR) * np.minimum(t / .05, 1) * (1 - t / .9), r['reveal'] + .45, .16)
    for t, d, n, pan in r['passes']: put('fx', sweep(max(d * 1.05, .3), 380, 2400 + 400 * lv), t, .26 + .05 * n, float(np.clip(pan, -.8, .8)))
    if not AUTOS: exec(open(os.path.join(here, JUEGO, 'efectos.py')).read())
    # barreras: zumbido que pasa con efecto doppler
    for to, pan in T['obs']:
        t = tt(.7); u = t / .7; f = 520 - 260 / (1 + np.exp(-(u - .55) * 22)); w = np.exp(-((u - .55) / .16) ** 2); put('fx', (np.sin(2 * np.pi * np.cumsum(f) / SR) * .35 + filt(noise(len(t)), [500, 3800], 'band') * .9) * w, to - .385, .55, float(np.clip(pan, -.8, .8)))
        for q in range(3): put('fx', tone(1480, .09, 22), to - 1.5 + q * .17, .2)
    # tormenta: sirena, truenos, viento y lluvia
    if EFEC: exec(open(os.path.join(here, EFEC + '.py')).read())
    if AUTOS and not EFEC:
     e0 = T['event']; dur = r['stop'] - e0; t = tt(dur + 3); ll = filt(noise(len(t)), [900, 9000], 'band') * .5 + filt(noise(len(t)), [180, 700], 'band') * (.6 + .4 * np.sin(2 * np.pi * .23 * t)); put('fx', ll * np.minimum(t / .2, 1) * np.minimum((t[-1] - t) / 2, 1), e0, .17)
     t = tt(2.4); put('fx', np.tanh(2 * np.sin(2 * np.pi * np.cumsum(620 + 230 * np.sign(np.sin(2 * np.pi * 2.73 * t))) / SR)) * np.exp(-t * .9), e0 + .02, .17)
     bt_ = 60 / 164
     for b in (0, 4, 9.5, 14, 17, 21.5, 26):
         t = tt(1.9); tr = filt(noise(len(t)), 240) * 5 * np.exp(-t * 2.2) * (1 + .6 * filt(noise(len(t)), 14) * 12) + filt(noise(len(t)), [900, 7000], 'band') * np.exp(-t * 26) * 1.6; put('fx', np.tanh(tr), e0 + b * bt_, .8 if b == 0 else .42, float(rnd.uniform(-.5, .5)))
    # motor: sube de revoluciones y cambia de marcha cada 2 compases
    if AUTOS:
     f = np.zeros(int((r['stop'] - r['t0']) * SR)); tm = np.arange(len(f)) / SR + r['t0']
     for s in r['segs']:
        if s['fase'] in ('show', 'mix') or MARCHA and s['fase'] == 'intro':
            a = (tm >= s['t']) & (tm < s['t'] + s['d']); u = ((tm[a] - s['t']) / (8 * s['beat'])) % 1; f[a] = (78 + .35 * s['bpm']) * (.72 + .5 * u ** .7)
     f = sg.sosfiltfilt(sg.butter(1, 9, fs=SR, output='sos'), f); ph = np.cumsum(f) / SR; x = (ph % 1 * 2 - 1) + .7 * ((ph * .5) % 1 * 2 - 1) + .5 * ((ph * 1.5) % 1 * 2 - 1)
     x = np.tanh(1.8 * x) * (1 + .25 * filt(noise(len(x)), 60)); put('fx', filt(x, [160, 1300], 'band') * np.minimum((tm[-1] - tm) / .1, 1) * (np.interp(tm, [0, T['go'], T['go'] + .6], [.55, .7, 1]) if MARCHA else 1), r['t0'], .085)
    # frenada
     t = tt(r['stopD'] * .8); u = t / t[-1]; sq = sum(np.sin(2 * np.pi * np.cumsum(fr * (1 - .28 * u) + 30 * np.sin(2 * np.pi * v * t)) / SR) for fr, v in ((1080, 31), (1370, 27))) * .22 + filt(noise(len(t)), [700, 3000], 'band') * .7
     put('fx', sq * np.minimum(t / .02, 1) * (1 - u) ** 1.1, r['stop'], .42)
    put('fx', impact(), r['stop'], .5)
    D = r['reveal'] - r['guess']
    for q, fr in ((3, 880), (2, 988), (1, 1175)): put('fx', tone(fr, .35, 9), r['reveal'] - q, .42)
    put('fx', sweep(2., 300, 10000, True), r['reveal'] - 2, .55); put('fx', impact(), r['reveal'], .9)
    for k, m in enumerate([74, 78, 81, 86, 90]): put('fx', tone(hz(m + KB + UPS[lv] + 3), 1.1, 4), r['reveal'] + k * .11, .26, (k - 2) * .25)

    # llamados a la accion: burbuja al aparecer, clic y campanita al seguir
    for c in r['cues']:
        if c.get('vis'):
            t = tt(.16); put('fx', np.sin(2 * np.pi * np.cumsum(380 + 900 * t / .16) / SR) * np.exp(-t * 14) * np.minimum(t / .004, 1), c['a'] + .12, .45)
        if c.get('vis') == 'compartir': put('fx', sweep(.5, 700, 5200), c['a'] + .3, .3, .3)
        if c.get('vis') == 'seguir':
            t = tt(.05); put('fx', filt(noise(len(t)), [1800, 7000], 'band') * np.exp(-t * 130), c['a'] + .86, .9)
            for k, m in enumerate((86, 90, 93)): put('fx', tone(hz(m), .8, 5), c['a'] + .92 + k * .07, .2, .2 * (k - 1))
    # bucle: arrancan otra vez, corren y frenan en la parrilla
    b = T['bucle']; d = T['duration'] - b; put('fx', impact(), b + .1, .5); put('fx', sweep(1.5, 300, 7000), b + .1, .5); put('fx', sweep(1.6, 300, 8000, True), b - 1.5, .35)
    if AUTOS:
     t = tt(d); s = lambda u: np.clip(u, 0, 1) ** 2 * (3 - 2 * np.clip(u, 0, 1)); vel = s((t - .1) / 1.4) * s((d - .12 - t) / 1.35); vel = s((t - .1) / 1.4) * (.5 + .5 * s((d - t) / 1.35)) if MARCHA else vel; rev = 62 + 105 * vel * (.75 + .35 * ((t * 1.1) % 1)); ph = np.cumsum(rev) / SR
     x = np.tanh(2 * ((ph % 1 * 2 - 1) + .7 * ((ph * .5) % 1 * 2 - 1))) * (.35 + .65 * vel); put('fx', filt(x, [90, 1500], 'band') * np.minimum(t / .1, 1), b, .11)
     if not MARCHA: t = tt(1.05); u = t / t[-1]; put('fx', (np.sin(2 * np.pi * np.cumsum(1080 * (1 - .28 * u) + 30 * np.sin(2 * np.pi * 31 * t)) / SR) * .2 + filt(noise(len(t)), [700, 3000], 'band') * .7) * np.minimum(t / .05, 1) * (1 - u) ** 1.1, T['duration'] - 1.5, .2)

dicho = []
if VOZ != 'no':
    from voz import decir
    for r in T['rounds']:
        for i, c in enumerate(r['cues']):
            sig = r['cues'][i + 1]['a'] if i + 1 < len(r['cues']) else r['t1']
            golpes = [r['reveal'], r['stop']] + [T['go']] + [m['t'] for m in r['segs'] if m['fase'] == 'mix'] + ([r['t0']] if r['i'] else [])
            ini = .24 if min(abs(c['a'] - g) for g in golpes) < .01 else .06
            if abs(c['a'] - T['event']) < .01: ini = .6  # deja pasar el trueno
            if abs(c['a'] - T['go']) < .01 or abs(c['a'] - r['stop']) < .01: ini = .42
            if c.get('w'):  # grabacion puesta en su segundo exacto
                sr_, x = wf.read(os.path.join(here, '..', 'voces', 'Achird', 'autos09-' + c['w'] + '.wav')); x = sg.resample_poly(x / 32768., 147, 80); ini = c['va'] - c['a']
            else: x = decir(c['di'], sig - c['a'] - ini - .06, VOZ)
            x = x * min(1.6, .27 / np.sqrt((x[np.abs(x) > .05] ** 2).mean())); dicho.append((int((c['a'] + ini) * SR), int((c['a'] + ini) * SR) + len(x))); put('voz', x, c['a'] + ini, 1.0 if c['a'] > T['go'] or c.get('w') else .72); print(f"{c['a']:6.2f}s {len(x)/SR:4.2f}s  {c['di']}")
    for (_, j), (i, _) in zip(dicho, dicho[1:]): assert j <= i, 'dos frases se pisan'

duck = np.ones(N); e = 1 - .62 * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
for k in kicks: i = int(k * SR); q = e[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
va = np.abs(bus['voz']).max(1); va = sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), (va > .03).astype(float)).clip(0, 1); vd = (1 - .62 * va)[:, None]
ir = noise((int(1.2 * SR) * 2)).reshape(-1, 2) * np.exp(-tt(1.2) * 5)[:, None]; ir = filt(filt(ir, 7000), 400, 'high'); ir /= np.sqrt((ir ** 2).sum(0))
tun = np.zeros((N, 1)) if not AUTOS else np.interp(np.arange(N) / SR, [T['tunel'][0] - .1, T['tunel'][0] + .5, T['tunel'][1] - .1, T['tunel'][1] + .4], [0, 1, 1, 0])[:, None]  # eco dentro del tunel
wet = sg.oaconvolve(bus['lead'] + .8 * bus['pad'] + .5 * bus['fx'], ir, axes=0)[:N]
mus = bus['drum'] * .82 + (bus['bass'] * .95 + bus['lead'] * 1.0 + bus['pad'] * .8 + wet * (.2 + .55 * tun)) * duck[:, None]
# la musica empieza baja y apagada, y se abre poco a poco
seg = {(s['fase'], i): s for i, s in enumerate(T['rounds'][0]['segs'])}; mz = [s for s in T['rounds'][0]['segs'] if s['fase'] == 'mix']; ts = np.arange(N) / SR
px = [0, T['go'] - .3, T['go'], mz[0]['t'], mz[1]['t'], mz[2]['t'], mz[3]['t'], T['rounds'][0]['reveal'] + 1.2, next((c['a'] for c in T['rounds'][0]['cues'] if c['a'] > T['rounds'][0]['reveal'] + .1), T['bucle'] - 1), T['bucle'], T['bucle'] + .3, T['bucle'] + 1.9, T['duration'] - .1]
nivel = np.interp(ts, px, [.62, .66, .66,] + [.66, .74, .8, .92, .92, .5, .5, .62, .62, .62] if T.get('portal') else [.13, .24, .42, .54, .72, .8, .92, .92, .5, .5, .62, .45, .13]) * (.62 if JUEGO == 'dobles' else 1); brillo = np.interp(ts, px, [.70, .78, .80, .80, .92, 1, 1, 1, .8, .8, .85, .75, .70] if T.get('portal') else [0, .06, .22, .5, .92, 1, 1, 1, .8, .8, .85, .4, 0])[:, None]
mus = (filt(mus, 420, o=2) * (1 - brillo) * 1.15 + mus * brillo) * nivel[:, None]
mus = np.tanh(mus * 1.05) + bus['fx'] * .62 * (1 - .8 * va)[:, None]
def sobre(m):  # dB de la voz sobre la musica, en la banda donde se entiende el habla
    b = lambda x: filt(filt(x, 300, 'high'), 4000); V, M = b(bus['voz']).mean(1), b(m).mean(1); r = []
    for i, j in dicho: r.append(20 * np.log10(np.sqrt((V[i:j] ** 2).mean()) / np.sqrt((M[i:j] ** 2).mean())))
    return r
if VOZ != 'no':  # cada frase baja la musica lo justo para entenderse; en el cierre, mas
    C = [c for r in T['rounds'] for c in r['cues']]; antes = sobre(mus * vd)
    for k, (c, d) in enumerate(zip(C, antes)):
        falta = min(13 if c.get('w') else 9, max(0, (11 if c['a'] > T['rounds'][0]['reveal'] + .5 else 9 if c.get('w') else 6) - d)); i, j = dicho[k]; m = np.zeros(N); m[max(0, i - int(.05 * SR)):j + int(.05 * SR)] = 1
        vd = vd * (10 ** (-falta * sg.sosfiltfilt(sg.butter(1, 5, fs=SR, output='sos'), m).clip(0, 1) / 20))[:, None]
    print('antes de ajustar:', ' '.join(f'{d:.1f}' for d in antes)); print('voz sobre musica (dB):', ' '.join(f"{c['di'][:12]}={d:.1f}" for c, d in zip([c for r in T['rounds'] for c in r['cues']], sobre(mus * vd))))
mx = filt(mus * vd + bus['voz'] * 1.0, 32, 'high'); mx = np.tanh(mx * .82)
f = int(.012 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .87 / np.abs(mx).max()
wf.write(sys.argv[1], SR, (mx * 32767).astype(np.int16))
