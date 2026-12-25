# Efectos de la carrera del volcan: se ejecuta dentro de audio.py
e0 = T['event']; dur = r['stop'] - e0; be = next(s['beat'] for s in r['segs'] if s['evento'])
def boom(dec=2.2, g=1.): t = tt(2.6); return np.tanh(2.6 * np.sin(2 * np.pi * np.cumsum(34 + 90 * np.exp(-t * 9)) / SR) * np.exp(-t * dec) + 1.5 * g * filt(noise(len(t)), 420) * np.exp(-t * dec) + .7 * filt(noise(len(t)), [700, 5000], 'band') * np.exp(-t * 14))
t = tt(1.7); put('fx', filt(noise(len(t)), 130) * 5 * (t / 1.7) ** 2 * np.minimum((1.7 - t) / .05, 1), e0 - 1.7, .5)   # tiembla el suelo antes de explotar
put('fx', boom(1.5), e0 + .02, .95)
t = tt(dur + 2); fin = np.minimum(t / .3, 1) * np.minimum((t[-1] - t) / 1.6, 1); put('fx', (filt(noise(len(t)), 150) * 3.2 + filt(noise(len(t)), [250, 1300], 'band') * (.35 + .25 * np.sin(2 * np.pi * .7 * t))) * fin, e0, .2)   # rugido continuo
chis = np.zeros(len(t)); k_ = rnd.integers(0, len(t) - 600, int(len(t) / SR * 16)); g_ = np.exp(-np.arange(600) / 90)
for k in k_: chis[k:k + 600] += noise(600) * g_ * rnd.uniform(.3, 1)
put('fx', filt(chis, [1800, 9000], 'band') * fin, e0, .3)   # chisporroteo de las brasas
for k, x in enumerate(T['golpes']):   # cada bola de lava: silbido que cae y golpe
    d = .75; t = tt(d); u = t / d; p = -.55 if k % 2 else .55; f = 1500 - 950 * u ** 1.4; put('fx', (np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + filt(noise(len(t)), [500, 3500], 'band') * .55) * u ** 1.6, x - d, .5, p); put('fx', boom(3.4), x, .5, p)
for q, x in enumerate(T['niveles']):   # sube el nivel: arpegio de videojuego, mas alto cada vez
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .3, .25 * (-1) ** k)
