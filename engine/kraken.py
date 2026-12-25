# Efectos de la carrera del kraken: se ejecuta dentro de audio.py
e0 = T['event']; dur = r['stop'] - e0
def ola(dec=2.2, g=1.): t = tt(2.4); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(38 + 80 * np.exp(-t * 10)) / SR) * np.exp(-t * dec * 1.3) + 1.6 * g * filt(noise(len(t)), [300, 6500], 'band') * np.minimum(t / .02, 1) * np.exp(-t * dec) + .8 * filt(noise(len(t)), 500) * np.exp(-t * dec))
def rugido(d, f0): t = tt(d); u = t / d; f = f0 * (1 + .5 * np.sin(np.pi * u) - .25 * u) * (1 + .03 * np.sin(2 * np.pi * 23 * t)); ph = np.cumsum(f) / SR; x = (ph % 1 * 2 - 1) + .7 * ((ph * 1.503) % 1 * 2 - 1) + .8 * filt(noise(len(t)), 900); return np.tanh(2.4 * filt(x, [90, 1700], 'band') * (.75 + .25 * np.sin(2 * np.pi * 31 * t))) * np.minimum(t / .12, 1) * np.minimum((d - t) / .5, 1)
t = tt(1.7); put('fx', filt(noise(len(t)), 130) * 5 * (t / 1.7) ** 2 * np.minimum((1.7 - t) / .05, 1), e0 - 1.7, .5)   # el agua tiembla antes de que salga
put('fx', ola(1.3), e0 + .02, .9); put('fx', rugido(2.2, 66), e0 + .75, .5)
t = tt(dur + 2); fin = np.minimum(t / .3, 1) * np.minimum((t[-1] - t) / 1.6, 1); put('fx', (filt(noise(len(t)), [900, 9000], 'band') * .5 + filt(noise(len(t)), [150, 800], 'band') * (.6 + .4 * np.sin(2 * np.pi * .3 * t))) * fin, e0, .16)   # lluvia y mar bravo
for k, x in enumerate(T['golpes']):   # cada brazo: zumbido que cae y golpe en el agua
    d = .5; t = tt(d); u = t / d; p = -.55 if k % 2 else .55; put('fx', filt(noise(len(t)), [180, 1500], 'band') * 1.3 * u ** 2, x - d, .5, p); put('fx', ola(2.6), x, .55, p)
a, b = T['tunel']; t = tt(b - a); fin = np.minimum(t / .5, 1) * np.minimum((t[-1] - t) / .5, 1); put('fx', filt(noise(len(t)), 260) * 2.2 * fin, a, .12)   # rumor bajo el agua
for x in np.arange(a + .4, b - .4, .42):   # burbujas
    x += rnd.uniform(-.12, .12); f0 = rnd.uniform(420, 900); t = tt(.13); put('fx', np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.4 * t / .13)) / SR) * np.sin(np.pi * t / .13), x, .10, float(rnd.uniform(-.6, .6)))
for q, x in enumerate(T['niveles']):   # sube el nivel: arpegio de videojuego, mas alto cada vez
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .3, .25 * (-1) ** k)
