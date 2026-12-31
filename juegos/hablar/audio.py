"""Sonido de "Tenemos que hablar": climas por escena y efectos en su frase. python3 juegos/hablar/audio.py salida.wav   Necesita out/voz/hablar.wav (Drive, 'tenemos que hablar.mp3', sin 29,88 a 32,45 s y con 1 s de silencio en su lugar)"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'motor', 'historia'))
from musica import Historia
h = Historia(__file__); en, fx, cl = h.en, h.fx, h.clima; h.voz()
import json; E = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'eventos.json')))   # segundos exactos de lo que se ve: node herramientas/eventos-historia.mjs hablar
def en(f, *v, **o):                                                        # si la frase abre un plano, vale el corte (la imagen y la musica cambian juntas)
    t = h.en(f, *v, **o)
    if not o.get('fin') and not (len(v) > 1 and v[1]):
        for c in E['cortes']:
            if c - .05 <= t <= c + .65 and not any(c + .02 < p[0] < t - .01 for p in h.P): return c + .06
    return t
T = E['palabra0']; BIEN = E['cortes'][18]; QUE = en('De qué', 2); DES = E['fuera']
# ---------- musica
cl('misterio', 0, 2.1); cl('golpe', E['mensaje1']); cl('alerta', E['que'], 4.1)
cl('saltarin', en('Despiertas'), en('Ves tu celular') - .1); cl('noche', en('Ves tu celular'), en('Te sientes') - .1); cl('caida', E['culpa'])
cl('saltarin', en('Pero sigues'), en('La observas') - .1); cl('coqueto', en('La observas'), en('La observas') + .7); cl('romance', en('y te das cuenta'), E['ojos2'] - .02); cl('magia', E['ojos2'], en('Te mira y') + .1); cl('coqueto', en('Te mira y') + .1); cl('saltarin', en('Y se ríe'), E['chao'] + .6); cl('noche', E['casa'] - .1, en('Un mensaje') - .1)
[cl('golpe', a) for a in (T, E['palabra1'], E['palabra2'])]                       # antes y despues, silencio: que pese
cl('pesadilla', en('En ese momento'), en('La amígdala') - .1); cl('puntillas', en('La amígdala') - .02, E['mazo0'] - .15); cl('frenesi', E['mazo0'], en('No hay') - .08)
cl('golpe', E['leon']); cl('tension', en('son tres'), en('Pero sube') - .1); cl('frenesi', en('Pero sube'), en('se acelera') - .05); cl('alerta', en('se acelera'), en('Luego llega') - .1); cl('marcha', en('Luego llega'), en('Y lo peor') - .1); cl('misterio', en('Y lo peor'), en('En un experimento') - .1)
cl('escondidas', en('En un experimento'), en('estresaba') - .05); cl('frenesi', en('estresaba'), en('que saber')); cl('coqueto', en('que saber') + .1); cl('marcha', en('Tu cerebro prefiere'), en('Así que') - .1); cl('puntillas', en('Así que'), E['final']); cl('golpe', E['final'])
cl('escondidas', en('Descubrió'), en('Se va a') - .1); cl('pesadilla', en('Se va a'), en('Va a terminarme') - .1); cl('fracaso', en('Va a terminarme') + .05)
cl('frenesi', en('Y con tanto'), en('la que te ayuda') - .08); cl('romance', en('la que te ayuda'), en('funciona') - .06); cl('alerta', en('funciona'), en('La sola') - .1); cl('tension', en('La sola'), en('dolor') - .05); cl('caida', en('dolor')); cl('misterio', en('Por eso'), E['guante'] - .05)
cl('piano', E['respira'], E['envio']); cl('reloj', E['escribe'], DES - .02)      # al desconectarse, silencio total
# ---------- efectos: cada uno en el cuadro en que se ve
C = E['cortes']
fx(0, 'heart_beat', .20, 0, .9); fx(.45, 'rise_reverse', .07); fx(1.02, 'phone_vibrate', .14, 0, .5); fx(1.24, 'pop_soft', .10); a = E['mensaje1']; fx(a, 'impact_deep', .22, 0, 1.0); fx(a + .02, 'notify_motif', .10); a = E['que']; fx(a, 'gasp_breath', .16); fx(a + .02, 'jump_spring', .08); fx(a + .04, 'alarm_chip', .06, 0, .8)
a = C[3]; fx(a, 'rooster_crow', .08, 0, 1.0); fx(a + .10, 'cloth_rustle', .14); fx(a + .45, 'yawn_person', .10, .2, .8)
a = C[4]; [fx(a + .10 + .29 * i, 'step_concrete', .10) for i in range(4)]; fx(a, 'chirp_robin', .05, 0, 1.6, -.5); fx(a + .85, 'pop_mouth', .13)
a = E['choque']; fx(a - .16, 'whoosh_stick', .09); fx(a - .01, 'clap_hands', .20); fx(a, 'punch_body', .08); fx(a + .02, 'sparkle_burst', .07)
a = C[6]; fx(a + .20, 'hit_metal', .08, 0, .5, -.4); fx(a + .42, 'breath_pant', .13, 0, .6, -.4); fx(a + .56, 'pop_mouth', .07, 0, None, .4)
a = C[7]; [fx(a + .05 + .16 * i, 'step_wood', .08, 0, None, -.3 if i % 2 else .3) for i in range(4)]; fx(a, 'breath_pant', .13, .5, .7, -.4)
fx(C[8], 'cafe_busy', .05, 1, 4.0); fx(E['brindis'] - .01, 'glass_clink', .17)
a = E['charla']; [fx(a + .12 + .63 * i, 'pop_bubble', .10) for i in range(4)]
fx(C[10] + .1, 'cloth_rustle', .08); fx(C[11] + .10, 'error_fall', .10); fx(C[11] + .4, 'wind_open', .07, 1, 1.5)
a = C[12]; [fx(a + .4 * i, 'clock_mechanical', .11) for i in range(5)]; fx(E['ficha3'], 'pop_mouth', .12)
a = E['culpa']; fx(a - .44, 'fall_air', .10, 0, .44); fx(a, 'impact_slam', .24, 0, 1.2); fx(a + .01, 'hit_metal', .13); fx(a + .04, 'floor_creak', .10)
fx(C[14] + .1, 'laugh_person', .11, 0, 1.4, .2); a = E['paseo']; [fx(a + .10 + .525 * i, 'step_gravel', .08) for i in range(5)]; [fx(a + .10 + .525 * i, 'tick_metal', .06) for i in range(5)]; [fx(a + .28 + 1.05 * i, 'hit_metal', .025, 0, .3) for i in range(2)]; fx(a, 'wind_trees', .04, 0, 1.8)
fx(C[17] + .1, 'note_harp', .08, 0, 1.4); fx(C[17] + .42, 'whoosh_stick', .07); [(fx(a, 'leather_grab', .11, 0, .4), fx(a + .02, 'pop_mouth', .11), fx(a + .06, 'shine_air', .09)) for a in E['piernas']]; fx(E['brazo'] - .10, 'whoosh_stick', .07); fx(E['brazo'] + .10, 'leather_grab', .09, 0, .4)
fx(E['ojos1'] - .04, 'toggle_down', .20); fx(E['ojos2'] - .01, 'toggle_up', .20); fx(E['ojos2'] + .02, 'magic_cast', .11, 0, .9); fx(E['ojos2'] + .02, 'heart_beat', .13, 0, .8); fx(E['ojos2'] + .18, 'pop_bubble', .07, 0, None, -.4); fx(E['ojos2'] + .36, 'pop_bubble', .07, 0, None, .4)
fx(C[19] + .05, 'swipe_hand', .08); a = E['toc']; fx(a - .16, 'whoosh_stick', .06); fx(a - .01, 'knock_wood', .22); fx(a + .04, 'jump_spring', .08); fx(C[21] + .05, 'laugh_person', .13, 0, 1.0, .3)
a = E['chao']; [fx(a + .08 + .27 * i, 'step_gravel', .09 - .02 * i) for i in range(4)]; a = E['casa']; fx(a - .04, 'door_creak', .09, .5, .5); [fx(a + .30 + .27 * i, 'step_floorboard', .10) for i in range(5)]
fx(C[24] + .1, 'cloth_rustle', .09); a = E['aviso']; fx(a - .04, 'phone_vibrate', .16, 0, .55); fx(a, 'notify_pair', .10); fx(E['toque'], 'tap_glass', .12)
for a, g in ((E['palabra0'], .18), (E['palabra1'], .20), (E['palabra2'], .26)): fx(a, 'impact_deep', g, 0, 1.0); fx(a, 'tom_floor', g * .7)
a = C[29]; fx(a, 'riser_tension', .12, 1.5, 1.7); fx(a + .1, 'heart_beat', .18, 0, 1.4); fx(C[30], 'siren_pass', .06, 1.5, 1.4); fx(E['amenaza'], 'sting_reveal', .10)
a = E['mazo0']; fx(a - .16, 'whoosh_heavy', .12); fx(a, 'impact_slam', .25, 0, 1.0); fx(a + .03, 'alarm_chip', .07, 0, .8)
for a in E['mazos1'] + E['mazos2']: fx(a - .10, 'whoosh_stick', .05); fx(a, 'boom_door', .18, 0, .5, .4)
a = E['leon']; fx(a - .04, 'lion_roar', .20, 0, 1.0, .2); [fx(q, 'pop_mouth', .12) for q in E['tres']]; fx(C[34] + .3, 'teeth_chatter', .12, 0, .9)
a = E['adrenalina']; fx(a, 'rocket_launch', .10, .3, 1.4); fx(en('adrenalina'), 'pop_mouth', .10); a = E['corazon']; D = C[37] - a; q = 0.; n = -1; import math
while q < D:                                                               # el latido se acelera con el dibujo
    m = math.floor(q * (2.6 + 2.6 * q / D))
    if m > n: fx(a + q, 'thump_soft', .24); n = m
    q += .01
a = E['aprieta']; fx(a - .12, 'belt_buckle', .12, 0, .4); fx(a - .08, 'leather_grab', .18, 0, .6); fx(a - .04, 'floor_creak', .12, 0, .5); fx(a + .40, 'drain_gurgle', .12, 0, .6)
a = E['cortisol']; [fx(a + .08 + .34 * i, 'step_stone', .14) for i in range(4)]; fx(a + 1.36, 'step_stone', .08); fx(a + .42, 'pop_mouth', .10); fx(E['maleta'] - .01, 'bag_drop', .18)
[fx(a, 'knock_door', .20, 0, .45, .3) for a in E['puerta']]; fx(C[39] + .1, 'wind_window', .05, 1, 2.2)
a = C[40]; fx(a, 'power_up_synth', .08); fx(a, 'crackle_vinyl', .03, 0, 4); a = E['lab']; fx(a, 'switch_lamp', .16); [fx(a + .30 * i, 'click_double', .07) for i in range(9)]; fx(a + .2, 'teeth_chatter', .10, 0, 1.6); fx(C[43], 'heart_beat', .16, 0, .9)
fx(C[44], 'success_done', .09); fx(C[44] + .3, 'cup_set', .07); a = E['descarga']; fx(a, 'switch_lamp', .20); fx(a + .03, 'glitch_burst', .18); fx(a + .02, 'hit_metal', .05, 0, .3)
a = C[45]; [fx(a + .21 * i, 'knock_hollow', .05, 0, None, .4) for i in range(13)]; [fx(a + .68 + .24 * i, 'step_wood', .08) for i in range(2)]; fx(en('mala noticia') + .10, 'leather_grab', .07, 0, .4); fx(en('mala noticia') + .22, 'kiss_lips', .14); a = E['esaNo']; fx(a, 'error_double', .12)
[fx(q, 'tick_wood', .14) for q in E['tarjetas']]; fx(E['final'], 'stamp_press', .22); fx(E['final'] + .02, 'note_church_bell', .06, 0, .7)
a = C[47]; fx(a, 'swing_creak', .07, 0, 1.2); fx(a + .1, 'pop_mouth', .09); fx(E['lupa'] - .02, 'sting_reveal', .08); a = C[48]; fx(a, 'fire_large', .10, 0, 1.3); fx(a + .05, 'rumble_quake', .12, 0, 1.2); fx(a + .25, 'thunder_crack', .13, .2, .9)
a = C[49]; fx(a, 'rain_leaves', .08, 1, 1.5); fx(a + .3, 'note_church_bell', .11, 0, 1.2); fx(C[50], 'siren_pass', .05, 1.5, 2.4); fx(en('la corteza'), 'pop_mouth', .11)
fx(E['sorbo2'], 'sigh_person', .10, 0, .8); fx(C[51], 'chirp_robin', .05, 0, 1.4); a = E['error']; fx(a, 'power_down_synth', .13, 0, 1.0); fx(a + .1, 'glitch_data', .10); fx(a + .6, 'glitch_data', .08)
fx(en('rechazo'), 'pop_mouth', .11); a = E['dolor']; fx(a - .02, 'punch_body', .20); fx(a, 'hurt_thud', .10)
a = E['guante']; fx(a - .16, 'jump_spring', .13); fx(a - .10, 'whoosh_fast', .12); fx(a - .01, 'punch_body', .28); fx(a, 'impact_punch', .14); fx(a + .14, 'cough_person', .09, 0, .6)
fx(E['respira'] + .02, 'rise_breath', .14, 0, .42); fx(E['respira'] + .42, 'sigh_person', .06, 0, .25); [fx(q, 'type_light', .11) for q in E['teclas']]; fx(E['envio'] - .03, 'tap_glass', .10); fx(E['envio'], 'send_lift', .14)
a = E['escribe']; fx(a + .10, 'pop_soft', .11); [fx(a + .10 + .35 * i, 'tick_glass', .05) for i in range(9) if a + .1 + .35 * i < DES]; fx(E['suda'], 'heart_beat', .20, 0, 1.2); fx(DES, 'shutdown_fall', .12); fx(DES + .02, 'close_drop', .12); fx(h.D - .50, 'gasp_breath', .08, 0, .45)
h.escribe(sys.argv[1])
