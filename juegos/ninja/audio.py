"""Sonido de la historia: climas de musica por escena y efectos en su frase. python3 juegos/ninja/audio.py salida.wav"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'motor', 'historia'))
from musica import Historia
h = Historia(__file__); en = h.en; h.voz()
h.clima('noche', 0, en('tienes hambre')); h.clima('puntillas', en('tienes hambre'), en('Bajas'))
h.clima('escondidas', en('Bajas'), en('enciende') - .1)          # se corta justo antes de la luz: el silencio es el chiste
h.clima('golpe', en('Hasta que') + .66); h.clima('pesadilla', en('Es tu mamá'), en('Y te hace')); h.clima('tension', en('Y te hace'), h.D - .4)
h.fx(0, 'night_crickets', .07, 1, 2.2); h.fx(.3, 'owl_hoot', .08, lado=-.4); h.fx(en('tienes hambre') + .15, 'bear_growl', .10, dura=1.0, vel=.8)
[h.fx(en('Bajas') + .35 * i, 'step_floorboard', .10) for i in range(5)]; h.fx(en('silencio'), 'floor_creak', .10)
h.fx(en('Hasta que') + .70, 'switch_lamp', .26); h.fx(en('Hasta que') + .72, 'gasp_breath', .18); h.fx(en('Es tu mamá'), 'sting_reveal', .16); h.fx(en('Es tu mamá') + .1, 'thunder_crack', .14, dura=1.2)
h.fx(en('Y tú qué haces'), 'heart_beat', .16, dura=2.4)
h.escribe(sys.argv[1])
