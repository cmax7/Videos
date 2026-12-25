# Efectos de los dos tableros: se ejecuta dentro de audio.py
def boing(f0, d=.22): t = tt(d); return np.sin(2 * np.pi * np.cumsum(f0 * (1 + .9 * np.exp(-t * 26))) / SR) * np.exp(-t * 17) * np.minimum(t / .002, 1) + .35 * filt(noise(len(t)), [900, 5000], 'band') * np.exp(-t * 150)
def toque(f0): t = tt(.12); return (np.sin(2 * np.pi * f0 * t) + .6 * np.sin(2 * np.pi * f0 * 2.76 * t)) * np.exp(-t * 55) + .8 * filt(noise(len(t)), [1200, 6500], 'band') * np.exp(-t * 170)
def encaje(): t = tt(.6); return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(58 + 150 * np.exp(-t * 30)) / SR) * np.exp(-t * 9)) + .7 * filt(noise(len(t)), [500, 4500], 'band') * np.exp(-t * 45)
def paso(d, f): t = tt(d); u = t / d; return filt(noise(len(t)), [180, 2600], 'band') * np.sin(np.pi * u) ** 1.6 + .5 * np.sin(2 * np.pi * np.cumsum(f * (1.25 - .5 * u)) / SR) * np.sin(np.pi * u) ** 2   # algo grande que pasa cerca
put('fx', sweep(.9, 400, 2400), 0, .22)
for x in T['botes']: put('fx', boing(300 if x > T['go'] else 330), x, .42 if x < T['go'] else .16, -.15)
for x in T['botes'][:5]: put('fx', boing(494), x + .012, .26, .25)
put('fx', sweep(.4, 2600, 500), T['tapa'] - .4, .35); put('fx', encaje(), T['tapa'], .95); put('fx', toque(420), T['tapa'], .8)
for k, (a, b, n, pan) in enumerate(T['toques']):   # deslizamiento y golpecito al llegar, siempre a compas
    ev_ = a >= T['event']; put('fx', sweep((b - a) * 1.05, 500, 3200 if ev_ else 2400), a, .13 + .018 * n, float(np.clip(pan, -.7, .7))); put('fx', toque(560 + 40 * (k % 3)), b - .02, .26 + .02 * n, float(np.clip(pan, -.7, .7)))
put('fx', toque(300), r['stop'] + .02, 1.); put('fx', encaje(), r['stop'], .8)
for k in range(18): put('fx', tone(660 * 2 ** (k / 12), .1, 26), r['stop'] + .5 + k * .03, .11, (k % 3 - 1) * .4)   # aparecen los numeros
for k in (0, 1):
    for q, m in enumerate((74, 81, 86) if k else (69, 74, 81)): put('fx', tone(hz(m + KB), .5, 8), r['reveal'] + .5 * k + .05 + q * .05, .3, .3 * (-1) ** (k + 1))   # una bolita y despues la otra
for q, x in enumerate(T['niveles']):
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .3, .25 * (-1) ** k)
for x, i, k in T['saltos']: put('fx', boing((330 if k == 0 else 415) * 2 ** (i * 3 / 12)), x, .45, .25 if k else -.15)

def tic(f, d=.05): t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 90) + .5 * filt(noise(len(t)), [2500, 8000], 'band') * np.exp(-t * 300)   # reloj
for k in range(1, int(r['stop']) + 1):   # un tic por segundo; en los ultimos cinco suena mas fuerte y doble
    x, u = r['stop'] - k, k <= 5; put('fx', tic(1900 if k % 2 else 1500), x, .5 if u else .16 if x < T['event'] else .24, .2)
    if u: put('fx', tone(hz(81 + KB), .12, 22), x, .3); put('fx', tic(1700), x + .5, .3, -.2)
put('fx', paso(1.1, 120), T['event'] - .75, .8); put('fx', encaje(), T['event'], 1.)   # salto de velocidad
