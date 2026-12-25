# Efectos del juego de cartas: se ejecuta dentro de audio.py
def toc_(): t = tt(.12); return np.sin(2 * np.pi * np.cumsum(130 + 260 * np.exp(-t * 70)) / SR) * np.exp(-t * 40) + .55 * filt(noise(len(t)), [1500, 7000], 'band') * np.exp(-t * 90)   # carta que se apoya en el pano
def vuela(d, up=1.): t = tt(d); u = t / d; return filt(noise(len(t)), [900, 5200 * up], 'band') * np.sin(np.pi * u) ** 1.6
def voltea(): t = tt(.22); return filt(noise(len(t)), [1400, 8000], 'band') * np.exp(-((t - .05) / .035) ** 2) + .6 * filt(noise(len(t)), [900, 5000], 'band') * np.exp(-((t - .16) / .03) ** 2)
def cristal(m, d=1.1): t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t + 1.4 * np.exp(-t * 7) * np.sin(2 * np.pi * f * 3.5 * t)) + .3 * np.sin(4.02 * np.pi * f * t)) * np.exp(-t * 4.5) * np.minimum(t / .003, 1)
for c in T['cambios']:
    aire = T['event'] <= c['t'] < r['stop']; pn = float(np.clip(c['pan'], -.7, .7)); put('fx', vuela(c['d'], 1.3 if aire else 1.), c['t'], .3, pn)
    if aire: put('fx', cristal(86 + (c['k'] * 5) % 12, .4), c['t'] + c['d'] - .03, .14, -pn)
    else: put('fx', toc_(), c['t'] + c['d'] - .04, .62 if c['par'] == 0 else .4, pn)
put('fx', voltea(), T['tapa'] + .1, .8); put('fx', toc_(), T['tapa'] + .47, .7); put('fx', cristal(74, .8), T['tapa'] + .45, .2)
# llegan dos cartas mas
put('fx', sweep(1.0, 300, 3600), T['abre'] + .1, .55); [put('fx', toc_(), T['abre'] + .98, .75, s_) for s_ in (-.6, .6)]
for q, x in enumerate(T['niveles']):
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .28, .25 * (-1) ** k)
# ruleta: la bolita suena cada vez mas lento, sobre un giro grave
ra, rb = T['ruleta']; put('fx', sweep(rb - ra, 160, 1500), ra, .5); x_ = ra + .1; paso_ = .05
while x_ < rb:
    t = tt(.05); put('fx', (np.sin(2 * np.pi * 2300 * t) + .5 * filt(noise(len(t)), [2500, 9000], 'band')) * np.exp(-t * 110), x_, .11, float(.6 * np.sin(x_ * 5))); x_ += paso_; paso_ = .06 + .2 * max(0, (x_ - ra) / (rb - ra) - .45)
put('fx', toc_(), rb, .7)
# sin gravedad: golpe hondo que se estira y viento suspendido
t = tt(2.6); put('fx', np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(30 + 120 * np.exp(-t * 6)) / SR)) * np.exp(-t * 1.7), T['event'], .7); t = tt(1.5); put('fx', np.sin(2 * np.pi * np.cumsum(180 + 700 * (t / 1.5) ** 1.6) / SR) * np.sin(np.pi * t / 1.5) ** 1.2, T['event'] + .15, .16)
L_ = r['stop'] + .7 - T['event']; t = tt(L_); put('fx', filt(noise(len(t)), [180, 1100], 'band') * (.6 + .4 * np.sin(2 * np.pi * 1.1 * t)) * np.minimum(t / .5, 1) * np.minimum((L_ - t) / .7, 1), T['event'], .2)
put('fx', sweep(.85, 2600, 260), r['stop'] - .02, .5); [put('fx', toc_(), r['stop'] + .78 + k * .02, .4, (-.5, .5)[k % 2]) for k in range(4)]
for k in range(8): put('fx', tone(880 * 2 ** (k / 12), .1, 26), r['stop'] + .87 + k * .05, .14, (k % 3 - 1) * .4)
# respuesta: se da vuelta el as y despues las demas; en el regreso se tapan y vuelven a su lugar
put('fx', voltea(), r['reveal'] + .1, .9); [put('fx', voltea(), r['reveal'] + .95 + k * .07, .3, (k % 3 - 1) * .4) for k in range(8)]; [put('fx', voltea(), T['bucle'] + .16 + k * .05, .3, (k % 3 - 1) * .4) for k in range(8)]
put('fx', sweep(.8, 3400, 300), T['cierra'], .4); put('fx', toc_(), T['cierra'] + 1.05, .6)
