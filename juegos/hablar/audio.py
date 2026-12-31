"""Sonido de "Tenemos que hablar": climas por escena y efectos en su frase. python3 juegos/hablar/audio.py salida.wav   Necesita out/voz/hablar.wav (Drive, 'tenemos que hablar.mp3', sin 29,88 a 32,45 s y con 1 s de silencio en su lugar)"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'motor', 'historia'))
from musica import Historia
h = Historia(__file__); en, fx, cl = h.en, h.fx, h.clima; h.voz()
T = en('Tenemos que hablar', 2); BIEN = en('bien', fin=True) + .30; QUE = en('De qué', 2); DES = en('se desconecta')
# ---------- musica
cl('misterio', 0, 1.6); cl('golpe', 2.05); cl('alerta', 3.04, 4.1)
cl('saltarin', en('Despiertas'), en('Ves tu celular') - .1); cl('noche', en('Ves tu celular'), en('Te sientes') - .1); cl('caida', en('Te sientes') + .46)
cl('saltarin', en('Pero sigues'), en('La observas') - .1); cl('coqueto', en('La observas')); cl('romance', en('y te das cuenta'), BIEN + .40); cl('magia', BIEN + .42, en('Te mira y') + .1); cl('coqueto', en('Te mira y') + .2); cl('saltarin', en('Y se ríe'), en('Al rato') + .5); cl('noche', en('Al rato') + .6, en('Un mensaje') - .1)
[cl('golpe', a) for a in (T, T + .42, en('hablar', 2))]                       # antes y despues, silencio: que pese
cl('pesadilla', en('En ese momento'), en('La amígdala') - .1); cl('puntillas', en('La amígdala') - .02, en('reacciona') + .1); cl('frenesi', en('reacciona') + .22, en('No hay') - .08)
cl('golpe', en('No hay')); cl('tension', en('son tres'), en('Pero sube') - .1); cl('frenesi', en('Pero sube'), en('se acelera') - .05); cl('alerta', en('se acelera'), en('Luego llega') - .1); cl('marcha', en('Luego llega'), en('Y lo peor') - .1); cl('misterio', en('Y lo peor'), en('En un experimento') - .1)
cl('escondidas', en('En un experimento'), en('estresaba') - .05); cl('frenesi', en('estresaba'), en('que saber')); cl('coqueto', en('que saber') + .1); cl('marcha', en('Tu cerebro prefiere'), en('Así que') - .1); cl('puntillas', en('Así que'), en('peor', 2)); cl('golpe', en('peor', 2) - .02)
cl('escondidas', en('Descubrió'), en('Se va a') - .1); cl('pesadilla', en('Se va a'), en('Va a terminarme') - .1); cl('fracaso', en('Va a terminarme') + .05)
cl('frenesi', en('Y con tanto'), en('la que te ayuda') - .08); cl('romance', en('la que te ayuda'), en('funciona') - .06); cl('alerta', en('funciona'), en('La sola') - .1); cl('tension', en('La sola'), en('dolor') - .05); cl('caida', en('dolor')); cl('misterio', en('Por eso'), en('Por eso') + .6)
cl('piano', en('Respiras'), QUE + .8); cl('reloj', en('Escribiendo') - .3, DES + .05)      # al desconectarse, silencio total
# ---------- efectos
fx(0, 'heart_beat', .20, 0, 1.0); fx(.55, 'rise_reverse', .07); fx(1.02, 'phone_vibrate', .14, 0, .55); fx(1.30, 'pop_soft', .10); fx(2.02, 'impact_deep', .22, 0, 1.0); fx(2.04, 'notify_motif', .10); fx(3.04, 'gasp_breath', .16); fx(3.06, 'jump_spring', .08); fx(3.08, 'alarm_chip', .06, 0, .9)
a = en('Despiertas'); fx(a, 'rooster_crow', .08, 0, 1.0); fx(a + .15, 'cloth_rustle', .12); fx(a + .55, 'yawn_person', .10, .2, .8)
a = en('quedaste en'); [fx(a + .26 * i, 'step_concrete', .10) for i in range(4)]; fx(a, 'chirp_robin', .05, 0, 1.6, -.5); fx(a + .85, 'pop_mouth', .13)
a = en('Se juntan'); fx(a + .10, 'whoosh_stick', .10); fx(a + .30, 'clap_hands', .20); fx(a + .32, 'sparkle_burst', .07)
a = en('van al gimnasio'); fx(a + .35, 'hit_metal', .08, 0, .5); fx(a + .55, 'breath_pant', .14, 0, .6, -.5)
a = en('charlan'); [fx(a + .17 * i, 'step_wood', .08) for i in range(4)]; fx(a, 'breath_pant', .13, .5, .7, -.4)
a = en('se toman un café'); fx(a + .36, 'glass_clink', .16); fx(a, 'cafe_busy', .05, 1, 4.0); fx(a + .8, 'cup_set', .10)
a = en('hablan como si'); [fx(a + .15 + .62 * i, 'pop_bubble', .10) for i in range(4)]
a = en('Ves tu celular'); fx(a + .1, 'cloth_rustle', .08); a = en('Ningún mensaje'); fx(a + .05, 'error_fall', .10); fx(a + .4, 'wind_open', .07, 1, 1.5)
a = en('Y ese día'); [fx(a + .4 * i, 'clock_mechanical', .11) for i in range(5)]; fx(a + .18, 'pop_mouth', .12)
a = en('Te sientes'); fx(a, 'fall_air', .10, 0, .5); fx(a + .46, 'impact_slam', .24, 0, 1.2); fx(a + .48, 'hit_metal', .13)
a = en('Pero sigues'); fx(a + .1, 'laugh_person', .11, 0, 1.4, .2); a = en('y acaban dando'); [fx(a + .44 * i, 'step_gravel', .08) for i in range(4)]; fx(a + .2, 'tick_metal', .05); fx(a + .9, 'tick_metal', .05); fx(a, 'wind_trees', .04, 0, 1.8)
fx(en('y te das cuenta') + .3, 'note_harp', .08, 0, 1.4); fx(en('ejercicio') + .1, 'shine_air', .11); fx(en('ejercicio') + .02, 'whoosh_stick', .07)
fx(BIEN + .16, 'toggle_down', .20); fx(BIEN + .43, 'toggle_up', .20); fx(BIEN + .46, 'magic_cast', .11, 0, .9); fx(BIEN + .46, 'heart_beat', .13, 0, .9); fx(BIEN + .62, 'pop_bubble', .07, 0, None, -.4); fx(BIEN + .80, 'pop_bubble', .07, 0, None, .4)
fx(en('Te mira y') + .1, 'swipe_hand', .08); a = en('Qué tonto') - .06 + .30; fx(a, 'knock_wood', .22); fx(a + .05, 'jump_spring', .08); fx(en('Y se ríe') + .05, 'laugh_person', .13, 0, 1.2, .3)
a = en('Al rato'); [fx(a + .30 * i, 'step_gravel', .09 - .02 * i) for i in range(4)]; a = en('y vuelves'); fx(a - .05, 'door_creak', .07, .6, .5); [fx(a + .27 * i, 'step_floorboard', .10) for i in range(5)]
fx(en('Miras tu') + .1, 'click_soft', .10); a = en('Un mensaje'); fx(a, 'phone_vibrate', .16, 0, .6); fx(a + .02, 'notify_pair', .10); fx(a + .84, 'tap_glass', .10)
for a, g in ((T, .18), (T + .42, .20), (en('hablar', 2), .26)): fx(a - .02, 'impact_deep', g, 0, 1.0); fx(a - .02, 'tom_floor', g * .7)
a = en('En ese momento'); fx(a, 'riser_tension', .12, 1.5, 1.7); fx(a + .1, 'heart_beat', .18, 0, 1.4); a = en('una alerta'); fx(a, 'siren_pass', .06, 1.5, 1.5); fx(a + .48, 'sting_reveal', .10)
a = en('La amígdala'); fx(a + .55, 'whoosh_heavy', .12); fx(en('reacciona') + .16, 'impact_slam', .25, 0, 1.0); fx(en('reacciona') + .20, 'alarm_chip', .07, 0, 1.0); a = en('antes de que') - .06; import math
for k in range(1, 40):                                                     # cada mazazo cae cuando el mazo toca el boton
    t = (k * 2 * math.pi + math.pi / 2) / 5.2
    if a < t < en('No hay') - .1 or en('Y con tanto') < t < en('la que te ayuda') - .1: fx(t, 'boom_door', .16, 0, .5, .4)
a = en('No hay'); fx(a - .02, 'lion_roar', .20, 0, 1.3, .2); a = en('son tres'); [fx(a + .10 + .24 * i, 'pop_mouth', .12) for i in range(3)]; fx(a + .3, 'teeth_chatter', .12, 0, .9)
a = en('Pero sube'); fx(a, 'rocket_launch', .10, .3, 1.5); fx(a + .30, 'pop_mouth', .10); a = en('se acelera') - .06; D = en('y se te aprieta') - en('se acelera'); q = 0.; n = -1
while q < D:                                                               # el latido se acelera con el dibujo
    m = math.floor(q * (2.6 + 2.6 * q / D))
    if m > n: fx(a + q, 'thump_soft', .24); n = m
    q += .01
a = en('y se te aprieta'); fx(a + .25, 'floor_creak', .16); fx(a + .3, 'leather_grab', .16); fx(a + .75, 'drain_gurgle', .12, 0, .7)
a = en('Luego llega'); [fx(a + .33 * i, 'step_stone', .14) for i in range(5)]; fx(a + .45, 'pop_mouth', .10); fx(a + 1.55, 'bag_drop', .14)
a = en('Y lo peor') - .06; [fx(a + .55 + .5 * i, 'knock_door', .20, 0, .5, .3) for i in range(3)]; fx(a + .1, 'wind_window', .05, 1, 2.2)
a = en('En un experimento'); fx(a, 'power_up_synth', .08); fx(a, 'crackle_vinyl', .03, 0, 4); a = en('un 50'); fx(a, 'switch_lamp', .16); [fx(a + .30 * i, 'click_double', .07) for i in range(9)]; fx(a + .2, 'teeth_chatter', .10, 0, 1.6); fx(en('estresaba'), 'heart_beat', .16, 0, .9)
a = en('que saber'); fx(a, 'success_done', .09); fx(a + .5, 'cup_set', .09); fx(en('sí o sí') + .36, 'glitch_burst', .20); fx(en('sí o sí') + .36, 'switch_lamp', .18)
a = en('Tu cerebro prefiere'); [fx(a + .5 + .15 * i, 'step_wood', .08) for i in range(4)]; fx(en('mala noticia'), 'kiss_lips', .14); fx(en('a una duda') + .02, 'error_double', .12); fx(a, 'knock_hollow', .08); fx(a + .3, 'knock_hollow', .08)
a = en('Así que') - .06; [fx(a + .35 + .2 * i, 'tick_wood', .13) for i in range(6)]; fx(en('peor', 2) - .1, 'stamp_press', .22)
a = en('Descubrió'); fx(a, 'swing_creak', .07, 0, 1.2); fx(a + .1, 'pop_mouth', .09); fx(a + .85, 'sting_reveal', .08); a = en('Se va a'); fx(a, 'fire_large', .10, 0, 1.4); fx(a + .05, 'rumble_quake', .12, 0, 1.2); fx(a + .3, 'thunder_crack', .13, .2, .9)
a = en('Va a terminarme'); fx(a - .05, 'rain_leaves', .08, 1, 1.5); fx(a + .3, 'note_church_bell', .11, 0, 1.2); fx(en('Y con tanto'), 'siren_pass', .05, 1.5, 2.4); fx(en('la corteza'), 'pop_mouth', .11)
a = en('la que te ayuda'); fx(a + .55, 'sigh_person', .10, 0, .8); fx(a, 'chirp_robin', .05, 0, 1.4); a = en('funciona'); fx(a, 'power_down_synth', .13, 0, 1.0); fx(a + .1, 'glitch_data', .10); fx(a + .5, 'glitch_data', .09)
fx(en('rechazo'), 'pop_mouth', .11); a = en('dolor'); fx(a - .05, 'punch_body', .20); fx(a, 'hurt_thud', .10)
a = en('Por eso') - .06; fx(a + .40, 'jump_spring', .13); fx(a + .50, 'whoosh_fast', .12); fx(a + .62, 'punch_body', .28); fx(a + .64, 'impact_punch', .14); fx(a + .72, 'cough_person', .10, 0, .7)
fx(en('Respiras'), 'rise_breath', .14, 0, .8); a = en('y escribes') - .06; [fx(a + .20 + .125 * i, 'type_light', .10) for i in range(8)]; fx(QUE + 1.02, 'send_lift', .14); fx(QUE + .98, 'tap_glass', .10)
a = en('Escribiendo'); fx(a - .25, 'pop_soft', .11); [fx(a + .35 * i, 'tick_glass', .05) for i in range(6)]; fx(en('escribiendo', 2), 'heart_beat', .20, 0, 1.0); fx(DES + .10, 'shutdown_fall', .12); fx(DES + .12, 'close_drop', .12); fx(h.D - .55, 'gasp_breath', .08, 0, .5)
h.escribe(sys.argv[1])
