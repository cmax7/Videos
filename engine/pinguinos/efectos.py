# Efectos de los pinguinos: se ejecuta dentro de audio.py. Todo sale del movimiento real (deslizar, saltar, caer) y del clima.
def nieve(d, a=700, b=6000): t = tt(d); return filt(noise(len(t)), [a, b], 'band')
def campa(m, d=1.0): t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t * 8) * np.sin(2 * np.pi * f * 3.5 * t)) + .3 * np.sin(4.02 * np.pi * f * t)) * np.exp(-t * 4.5) * np.minimum(t / .003, 1)
t = tt(T['duration']); ve_ = np.interp(t, *zip(*[(a, v) for a, v in T['vel']] + [(T['duration'], 22)])); put('fx', filt(noise(len(t)), [1600, 6500], 'band') * (ve_ / 43) ** 1.2 * (.8 + .2 * np.sin(2 * np.pi * .9 * t)), 0, .06)   # hielo bajo la panza
# bufanda: rafaga, tela que corre y chasquido; en la respuesta vuelve y se enrolla
def rafaga(d): t = tt(d); return nieve(d, 350, 2600) * np.sin(np.pi * t / d) ** 1.3 * (1 + .35 * np.sin(2 * np.pi * 13 * t))
def chas(): t = tt(.12); return nieve(.12, 700, 7000) * np.exp(-t * 45)
put('fx', rafaga(1.5), T['viento'], .5, .2); put('fx', sweep(.32, 900, 6500, True), T['tapa'] - .3, .35, .2); put('fx', chas(), T['tapa'], .7, .2)
put('fx', rafaga(.9), r['reveal'] - .1, .45); put('fx', chas(), r['reveal'] + .62, .6); put('fx', sweep(.6, 900, 5200), r['reveal'] + .62, .3); [put('fx', campa(m + KB, .7), r['reveal'] + 1.3 + k * .06, .12, .3 * (k - 1)) for k, m in enumerate((86, 90, 93))]
# saltos: despegue y caida de cada pinguino
for s_ in T['saltos']:
    put('fx', sweep(.42, 500, 3200), s_['a'] - .05, .17, s_['pan']); t = tt(.22); put('fx', np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 18) * .8 + filt(noise(len(t)), [900, 5000], 'band') * np.exp(-t * 20) * .5, s_['b'], .30, s_['pan'])
for q, x in enumerate(T['niveles']):
    for k, m in enumerate((74, 78, 81, 86)): put('fx', tone(hz(m + KB + 3 * q), .5, 9), x + .1 + k * .07, .26, .25 * (-1) ** k)
# ventisca: viento que aulla y rafagas de lado a lado
d_ = T['event'] - T['ventisca'] + .8; t = tt(d_); en_ = np.minimum(1, t / 1.2) * np.minimum(1, (d_ - t) / .9); x_ = np.zeros(len(t))
for f0, w0, g0 in ((430, .31, 1), (690, .43, .7), (980, .27, .45)):
    fr = f0 * (1 + .28 * np.sin(2 * np.pi * w0 * t + f0) + .1 * np.sin(2 * np.pi * w0 * 2.7 * t)); n_ = filt(noise(len(t)), 28) * 14; x_ += np.sin(2 * np.pi * np.cumsum(fr) / SR) * n_ * g0 * (.45 + .55 * np.sin(2 * np.pi * w0 * 1.3 * t + 1) ** 2)
put('fx', x_ * en_, T['ventisca'] - .2, .10); so_ = nieve(d_, 300, 3200) * en_ * (.55 + .45 * np.sin(2 * np.pi * .47 * t)); pn_ = .6 * np.sin(2 * np.pi * .23 * t); put('fx', np.stack([so_ * np.sqrt(1 - pn_), so_ * np.sqrt(1 + pn_)], 1), T['ventisca'] - .2, .17)
# avalancha: retumbe hondo que crece, crujidos, y se apaga cuando todos paran
d_ = r['stop'] - T['event'] + 2.2; t = tt(d_); en_ = np.minimum(1, t / 1.6) ** 1.2 * np.minimum(1, (d_ - t) / 2.0).clip(0) ** 1.4; x_ = filt(noise(len(t)), [28, 170], 'band') * 4 + filt(noise(len(t)), [170, 900], 'band') * .8; put('fx', x_ * en_ * (.85 + .15 * np.sin(2 * np.pi * 5 * t)), T['event'], .36)
for k in range(9): t = tt(.5); put('fx', filt(noise(len(t)), [90, 1400], 'band') * np.exp(-t * 11) * (1 + 6 * np.abs(filt(noise(len(t)), 40))), T['event'] + .9 + k * 1.03, .30, .6 * (-1) ** k)
# alto: frenan levantando nieve
t = tt(1.1); put('fx', nieve(1.1, 900, 7500) * np.minimum(t / .04, 1) * (1 - t / 1.1) ** 1.4, r['stop'] - .05, .55)
for k in range(8): put('fx', tone(880 * 2 ** (k / 12), .1, 26), r['stop'] + .97 + k * .05, .14, (k % 4 - 1.5) * .3)
