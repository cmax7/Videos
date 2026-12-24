"""Musica y efectos 100% sintetizados, alineados a la linea de tiempo del video."""
import json, subprocess, sys, os
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
here = os.path.dirname(os.path.abspath(__file__))
T = json.loads(subprocess.check_output(['node', os.path.join(here, 'timeline.mjs')]))
SR = 44100; B = T['beat']; BAR = T['bar']; N = int(T['duration'] * SR); rnd = np.random.default_rng(7)
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'syn', 'fx')}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR
def put(b, x, t, g=1., pan=0.):
    i = int(round(t * SR))
    if i >= N: return
    if x.ndim == 1: x = np.stack([x * np.sqrt((1 - pan) / 2), x * np.sqrt((1 + pan) / 2)], 1) * 1.414
    x = x[:N - i]; bus[b][i:i + len(x)] += x * g
def filt(x, f, kind='low', o=2): return sg.sosfilt(sg.butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, .98), kind, output='sos'), x, axis=0)
def saw(f, t, ph=0.): # PolyBLEP
    p = (f * t + ph) % 1; d = f / SR; y = 2 * p - 1
    a = p < d; q = p[a] / d; y[a] -= 2 * q - q * q - 1
    a = p > 1 - d; q = (p[a] - 1) / d; y[a] -= q * q + 2 * q + 1
    return y
def kick():
    t = tt(.34); f = 47 + 170 * np.exp(-t * 38); return np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)) + .25 * rnd.normal(size=len(t)) * np.exp(-t * 400)
def clap():
    t = tt(.28); n = filt(rnd.normal(size=len(t)), [900, 7000], 'band'); return n * (np.exp(-t * 17) + sum(np.exp(-np.abs(t - d) * 300) for d in (.0, .011, .022)))
def hat(d): t = tt(d * 4 + .03); return filt(rnd.normal(size=len(t)), 8000, 'high') * np.exp(-t / d)
K, C, H1, H2 = kick(), clap(), hat(.018), hat(.075)
CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]]; ROOT = [33, 29, 36, 31]
def stab(ch, d, cut):
    t = tt(d); L = np.zeros((len(t), 2))
    for m in ch:
        for k in range(5):
            f = hz(m + 12) * 2 ** ((k - 2) * .11 / 12); y = saw(f, t, rnd.random()); w = .5 + (k - 2) * .2; L[:, 0] += y * (1 - w); L[:, 1] += y * w
    L = filt(L, cut) / 7; return L * (np.minimum(t / .006, 1) * np.minimum((d - t) / .03, 1).clip(0))[:, None]
def pluck(m, d, cut):
    t = tt(d); y = saw(hz(m), t) + .6 * saw(hz(m) * 1.006, t, .3); return filt(y, cut) * np.exp(-t * 9) * np.minimum(t / .002, 1) * .4
def bassn(m, d):
    t = tt(d); y = .6 * saw(hz(m), t) + .55 * np.sin(2 * np.pi * hz(m) * t); y = filt(y, 750, o=4); return np.tanh(1.5 * y) * np.minimum(t / .004, 1) * np.minimum((d - t) / .02, 1).clip(0)
def whoosh(d, lo, hi, up=False):
    t = tt(d); n = rnd.normal(size=len(t)); u = t / d; out = np.zeros(len(t)); k = 24
    e = np.interp(np.arange(len(t)), np.linspace(0, len(t), k), np.arange(k))
    for j in range(k):
        c = lo * (hi / lo) ** (j / (k - 1) if up else np.sin(np.pi * j / (k - 1)))
        out += filt(n, [c * .7, c * 1.4], 'band') * np.clip(1 - np.abs(e - j), 0, 1)
    return out * (u ** 2 if up else np.sin(np.pi * u) ** 2)
def tone(f, d, dec=8): t = tt(d); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * dec) * np.minimum(t / .003, 1)
def impact(): t = tt(1.6); return np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t * 9)) / SR) * np.exp(-t * 3) + .35 * filt(rnd.normal(size=len(t)), 5000) * np.exp(-t * 5)

kicks = []; MEL = [0, 7, 12, 15, 12, 7, 10, 12, 0, 7, 12, 19, 15, 12, 10, 7]
for r in T['rounds']:
    lv, up = r['i'], r['i'] * 2   # cada nivel sube un tono y anade capas
    bars = round((r['t1'] - r['t0']) / BAR)
    for b in range(bars):
        t = r['t0'] + b * BAR; ch = [m + up for m in CH[b % 4]]; rt = ROOT[b % 4] + up; e = 1e-6
        run, hot = t < r['stop'] - e, r['drain'] - e <= t < r['stop'] - e; think = r['guess'] - e <= t < r['reveal'] - e; rev = t >= r['reveal'] - e
        cut = 1400 + 1300 * lv + 2200 * min(1, max(0, (t - r['t0']) / (r['stop'] - r['t0'])))
        if run or rev:
            for q in range(4): put('drum', K, t + q * B, .95); kicks.append(t + q * B)
            for q in (1, 3): put('drum', C, t + q * B, .5)
            for q in range(4): put('drum', H2, t + (q + .5) * B, .24, .15)
            if hot or rev:
                for q in range(16): put('drum', H1, t + q * B / 4, .17 if q % 2 else .1, -.3 if q % 4 < 2 else .3)
            pat = [.5, 1.5, 2.5, 3.5] if lv == 0 else [q / 4 for q in range(16) if q % 4]
            for q in pat: put('bass', bassn(rt + (12 if lv and q % 1 == .5 else 0), B * (.42 if lv == 0 else .22)), t + q * B, .5)
            for q in ([0, .75, 1.5, 2.5, 3.25] if hot or rev else [0, 1.5, 3]): put('syn', stab(ch, B * .42, cut + 1200), t + q * B, .42)
        if run or rev:
            for q in range(16):
                if hot or rev or q % 2 == 0:
                    m = ch[0] + 12 + MEL[(q + b * 3) % 16]; m = min((c + 12 * o for c in ch for o in (1, 2)), key=lambda c: abs(c - m))
                    for k, g in ((0, .34), (3, .14), (6, .06)): put('syn', pluck(m, .4, cut + 1800), t + (q + k) * B / 4, g, .5 * np.sin(q * 1.9 + k))
        if lv == 2 and hot and (t - r['drain']) / BAR >= 4 - e: # redoble final
            for q in range(16): put('drum', C, t + q * B / 4, .1 + .2 * q / 16)
        if think or (not run and not rev):
            put('syn', filt(stab([m - 12 for m in ch], BAR, 700), 900), t, .5)
    for t, d, n, pan in r['passes']: put('fx', whoosh(d * 1.05, 350, 2300 + 500 * lv), t, .30 + .05 * n, float(np.clip(pan, -.8, .8)))
    put('fx', impact(), r['t0'], .55); put('fx', impact(), r['drain'], .75)
    rise = min(BAR, r['drain'] - r['t0']); put('fx', whoosh(rise, 300, 8000, True), r['drain'] - rise, .4)
    # frenada
    t = tt(BAR * .8); u = t / t[-1]; f = 1050 - 330 * u + 25 * np.sin(2 * np.pi * 31 * t); sq = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + filt(rnd.normal(size=len(t)), [700, 2600], 'band') * .7
    put('fx', sq * np.minimum(t / .02, 1) * (1 - u) ** 1.2, r['stop'], .34)
    n = round((r['reveal'] - r['guess']) / B)
    for q in range(n):
        last = n - q <= 3; put('fx', tone(1320 if last else 880, .22, 16), r['guess'] + q * B, .34 if last else .2)
        for h in (0, .5): put('drum', K, r['guess'] + (q + h * .4) * B, .32)
    put('fx', whoosh(BAR, 300, 9000, True), r['reveal'] - BAR, .42)
    put('fx', impact(), r['reveal'], .7)
    for k, m in enumerate([72, 76, 79, 84, 88]): put('fx', tone(hz(m + up), 1.1, 4), r['reveal'] + k * B / 4, .2, (k - 2) * .3)

# compresion lateral con el bombo
duck = np.ones(N); env = 1 - .72 * np.exp(-tt(.36) * 9) * np.minimum(1, (0.36 - tt(.36)) / .05)
for k in kicks: i = int(k * SR); e = env[:N - i]; duck[i:i + len(e)] = np.minimum(duck[i:i + len(e)], e)
ir = rnd.normal(size=(int(1.5 * SR), 2)) * np.exp(-tt(1.5) * 4.2)[:, None]; ir = filt(filt(ir, 6500), 300, 'high'); ir /= np.sqrt((ir ** 2).sum(0))
wet = sg.oaconvolve(bus['syn'] + .6 * bus['fx'], ir, axes=0)[:N]
mx = bus['drum'] * .8 + (bus['bass'] * .95 + bus['syn'] * .75 + wet * .22) * duck[:, None] + bus['fx'] * .8
mx = filt(mx, 28, 'high'); mx = np.tanh(mx / np.percentile(np.abs(mx), 99.5) * .95)
f = int(.012 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]
wf.write(sys.argv[1], SR, (mx * .89 * 32767).astype(np.int16))
