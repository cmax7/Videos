# Efectos del juego de los vasos: se ejecuta dentro de audio.py
def boing(f0, d=.22): t = tt(d); return np.sin(2 * np.pi * np.cumsum(f0 * (1 + .9 * np.exp(-t * 26))) / SR) * np.exp(-t * 17) * np.minimum(t / .002, 1) + .35 * filt(noise(len(t)), [900, 5000], 'band') * np.exp(-t * 150)
def toque(f0): t = tt(.12); return (np.sin(2 * np.pi * f0 * t) + .6 * np.sin(2 * np.pi * f0 * 2.76 * t)) * np.exp(-t * 55) + .8 * filt(noise(len(t)), [1200, 6500], 'band') * np.exp(-t * 170)
def encaje(): t = tt(.6); return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(58 + 150 * np.exp(-t * 30)) / SR) * np.exp(-t * 9)) + .7 * filt(noise(len(t)), [500, 4500], 'band') * np.exp(-t * 45)
for k, x in enumerate(T['botes']): put('fx', boing(300 if x > T['go'] else 330), x, .42 if x < T['go'] else .2)
put('fx', sweep(.4, 2600, 500), T['tapa'] - .4, .35); put('fx', toque(420), T['tapa'], .8)
for k, (a, b, n, pan) in enumerate(T['toques']):   # deslizamiento y golpecito al llegar, siempre a compas
    ev_ = a >= T['event']; put('fx', sweep((b - a) * 1.05, 500, 3200 if ev_ else 2400), a, .13 + .018 * n, float(np.clip(pan, -.7, .7))); put('fx', toque(560 + 40 * (k % 3)), b - .02, .26 + .02 * n, float(np.clip(pan, -.7, .7)))
for a, b, pan, H, demo in T['brincos']:   # la bolita salta: resorte al despegar, aire y golpe al caer
    if not demo: put('fx', boing(400, .2), a, .3, float(np.clip(pan, -.7, .7))); put('fx', toque(430), b, .3); continue   # en el juego apenas se oye: no delata el momento
    put('fx', boing(300 + 90 * H, .34), a, .62, float(np.clip(pan, -.7, .7))); put('fx', sweep(b - a, 900, 5200), a, .22); put('fx', boing(420, .2), b, .45, float(np.clip(pan, -.7, .7))); put('fx', toque(380), b + .08, .5)
for q in T['filas']: put('fx', sweep(q['b'] - q['a'], 200, 4200, True), q['a'], .42); put('fx', encaje(), q['b'] - .05, .95)
for a, b in T['giros']: put('fx', sweep(b - a, 180, 1700), a, .8); put('fx', sweep((b - a) * .9, 700, 5200), a + .05, .28, -.4); put('fx', encaje(), b - .06, .55)
if T['event'] < r['stop']:
    # apagon: la energia cae, zumbido electrico y chispas; al final vuelve la luz
    e0 = T['event']; t = tt(1.5); put('fx', np.tanh(2 * saw(1, np.cumsum(520 * np.exp(-t * 2.6) + 28) / SR * 1.0)) * np.exp(-t * 1.7), e0 + .02, .34)
    for d in (0, .07, .13, .24, .3): t = tt(.09); put('fx', filt(noise(len(t)), [1500, 9000], 'band') * np.exp(-t * 60), e0 + d, .9, float(rnd.uniform(-.5, .5)))
    dz = r['stop'] - e0; t = tt(dz); put('fx', np.tanh(3 * (np.sin(2 * np.pi * 100 * t) + .5 * np.sin(2 * np.pi * 200 * t) + .3 * saw(100, t))) * (.6 + .4 * np.sin(2 * np.pi * 8.3 * t)) * np.minimum(t / .5, 1) * np.minimum((dz - t) / .05, 1), e0, .045)
    be = next(s['beat'] for s in r['segs'] if s['evento'])
    for b in (5, 13):
        for d in (0, .05, .1): t = tt(.07); put('fx', filt(noise(len(t)), [2000, 9500], 'band') * np.exp(-t * 70), e0 + b * be + d, .5, float(rnd.uniform(-.7, .7)))
    t = tt(.5); put('fx', np.tanh(2 * saw(1, np.cumsum(60 + 900 * (t / .5) ** 2) / SR)) * (t / .5) * np.minimum((.5 - t) / .03, 1), r['stop'] - .42, .2); put('fx', toque(300), r['stop'] + .1, 1.)
if T['vac']:   # los dos vacios se levantan y se van
    for q in (0, .12): put('fx', boing(260 + 300 * q, .2), T['vac'] + q, .45, -.4 if q else .4); put('fx', sweep(.6, 700, 6000, True), T['vac'] + .7 + q, .4, -.4 if q else .4)
for k in range(4 if T['vac'] else 0): put('fx', tone(880 * 2 ** (k / 4), .1, 26), T['vac'] + 1.35 + k * .045, .12, (k % 3 - 1) * .4)   # aparecen los numeros
for q, x in enumerate(T['niveles']):   # sube el nivel: arpegio de videojuego, mas alto cada vez
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .3, .25 * (-1) ** k)
# vuelta: la bolita salta de vaso en vaso y las filas se van
for k, x in enumerate(T['saltos']): put('fx', boing(330 * 2 ** (min(k, len(T['saltos']) - 4) * 3 / 12) if k < len(T['saltos']) - 3 else 330), x, .5 if k < len(T['saltos']) - 3 else .42)
put('fx', sweep(1.1, 3600, 300), T['bucle'] + 1.35, .4); put('fx', toque(420), T['bucle'] + 1.4, .7)
