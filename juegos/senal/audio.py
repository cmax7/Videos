"""Sonido de la historia "¿Era una señal?". La voz (out/voz/senal.mp3) es una sola toma de Antonio (ElevenLabs, eleven_v4). python3 juegos/senal/audio.py salida.wav"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'motor', 'historia'))
from musica import Historia
h = Historia(__file__, dura=14.6); en = h.en; h.voz(); R = 2.90
h.clima('coqueto', .76, R - .02)                       # bajo y saxo, y se corta de golpe cuando queda como roca
h.clima('tension', 4.76, 5.72); h.clima('puntillas', 5.74, 6.88); h.clima('tension', 6.94, h.D - .35)
h.fx(1.46, 'swipe_hand', .07); h.fx(R + .02, 'record_scratch', .16, dura=.5); h.fx(R + .32, 'break_rock', .14); h.fx(R + .56, 'break_rock', .16, lado=-.2, vel=.85); h.fx(R + .76, 'break_rock', .18, lado=.2, vel=.75)
h.fx(R + .90, 'impact_slam', .24, dura=.9); h.fx(R + 1.0, 'wings_flap', .15, dura=.7, lado=.4)
h.fx(4.76, 'cloth_rustle', .07); h.fx(5.78, 'glitch_data', .10); h.fx(5.86, 'tick_switch', .14); h.fx(6.94, 'swipe_hand', .06); h.fx(7.63, 'pop_mouth', .06)
h.fx(8.90, 'whoosh_stick', .09); h.fx(en('Vota'), 'pop_mouth', .15); h.fx(en('Vota') + .55, 'pop_bubble', .09); h.fx(11.08, 'whoosh_stick', .08); h.fx(en('perfil'), 'pop_mouth', .12, vel=1.15); h.fx(13.45, 'pop_mouth', .06, vel=.8)
h.escribe(sys.argv[1])
