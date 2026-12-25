"""Musica de la muestra: drift phonk, cada placa es un golpe de cencerro y el motor sube con la velocidad."""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, functools, json, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(AQ, '..', 'audio.py')).read(); a = src.index('hz = lambda m'); b = src.index('KB = 0 if AUTOS')
P = json.load(open(os.path.join(AQ, '../../out/pedales-boceto.json'))); SR = 44100; D = P['dur']; N = int(D * SR); rnd = np.random.default_rng(5); bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'pad', 'fx')}; exec(src[a:b])
B = P['d']; S = B / 4; SC = [0, 2, 3, 5, 7, 8, 10]; nota = lambda g, o=0: 61 + 12 * (g // 7 + o) + SC[g % 7]; GR = [0, 0, -2, -1, -4, -1]; kicks = []; ocup = {round(n['b'] * 4) for n in P['notas']}
for k in range(P['compases']):
    t = k * 4 * B; g = GR[k]; root = nota(g, -2); I = [.55, .75, .85, .95, 1, 1.05][k]
    for q in range(16):
        x = t + q * S
        if q % 4 == 0 or (k > 0 and q in (6, 14)) or (k > 2 and q == 11): put('drum', K, x, .92 if q % 4 == 0 else .55); kicks.append(x)
        if q in (4, 12): put('drum', C, x, .62 * I)
        if q % 4 == 2: put('drum', H2, x, .28 * I, .15)
        put('drum', H1, x, (.22 if q % 2 == 0 else .13) * I, -.3 if q % 4 < 2 else .3)
        if k > 2 and q in (7, 15): put('drum', H1, x + S / 2, .18, .4)
    for q, d, o in [(0, 2, 0), (2, 1, 0), (3, 3, 12), (6, 2, 0), (8, 2, 0), (10, 1, 0), (11, 3, 12), (14, 2, 7)]: put('bass', bass(root + o, round(d * S * .94, 4), 2.2 + 2 * I), t + q * S, .56 * I)
    for q in (2, 6, 10, 14): put('pad', stab(tuple(nota(g + j) for j in (0, 2, 4)), round(S * 1.9, 4), int(2000 + 3000 * I)), t + q * S, .38 * I)
    put('fx', sweep(.7, 300, 5200), t + 2 * B - .35, .30)   # pasa el arco
MI = [4, 2, 4, 3]; MD = [7, 9, 8, 7]; ci = cd = 0
for n in P['notas']:
    izq = n['s'] < 0; g = GR[int(n['b'] // 4)] + (0 if izq and n['a'] else 7 if n['a'] else MI[ci % 4] if izq else MD[cd % 4]); ci += izq; cd += not izq; m = nota(g); p = .35 * n['s']; put('lead', bell(m), n['t'], .8, p); put('lead', bell(m + 12), n['t'], .34, p); put('fx', sweep(.28, 900, 5000), n['t'], .16, p)
    if n['d']: d = n['f'] - n['t']; x = tt(d); y = np.tanh(2 * filt(saw(hz(m), x) + saw(hz(m) * 1.007, x, .3), [350, 2600], 'band')) * env(x, d, .03, .06) * (.85 + .15 * np.sin(2 * np.pi * 6 * x)); put('lead', y, n['t'], .32, p)
ts = np.arange(N) / SR; v = np.full(N, 180.)
for x in sorted({n['t'] for n in P['notas']}): v += 10 * (1 - np.exp(-(ts - x).clip(0) * 6))
f = 46 + (v - 180) * .22 + 5 * np.sin(2 * np.pi * .4 * ts); ph = 2 * np.pi * np.cumsum(f) / SR; mot = np.tanh(1.6 * (np.sin(ph) + .7 * np.sin(2 * ph + .4) + .5 * np.sin(3 * ph) + .3 * np.sin(5 * ph))); mot = filt(mot, [90, 1100], 'band') + .10 * filt(noise(N), [500, 3500], 'band'); put('fx', mot, 0, .22); put('fx', impact(), 4 * B, .45)
du = np.ones(N); e = 1 - .6 * np.exp(-tt(.3) * 11)
for k in kicks: i = int(k * SR); q = e[:N - i]; du[i:i + len(q)] = np.minimum(du[i:i + len(q)], q)
mx = np.tanh((bus['drum'] * .74 + (bus['bass'] * .85 + bus['pad'] * .7) * du[:, None]) * .95 + bus['lead'] * .8) + bus['fx'] * .6; mx = np.tanh(filt(mx, 32, 'high') * .86); mx *= np.interp(ts, [0, .05, 1.6, 1.75, D - .25, D], [.5, .72, .8, 1, 1, 0])[:, None]; mx *= .6 / np.abs(mx).max(); wf.write(os.path.join(AQ, '../../out/pedales.wav'), SR, (mx * 32767).astype(np.int16)); print(round(D, 2))
