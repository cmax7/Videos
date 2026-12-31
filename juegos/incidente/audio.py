"""Sonido de la historia. La voz es el audio de la persona, sin cambios (solo volumen parejo). La musica cambia con cada escena, como en una comedia, y se calla cuando el chiste necesita silencio.
python3 juegos/incidente/audio.py salida.wav   Necesita out/voz/prima3.mp3 (Drive, carpeta raiz, 'prima 3.mp3') y out/sonidos/inc/ (se crean solos con earshot)"""
import os, sys, subprocess, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); sys.path.insert(0, os.path.join(RZ, 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, R, T, pb
D = 90.6; Z = Mezcla(D); VOZ = os.path.join(RZ, 'out', 'voz', 'prima3.mp3'); SO = os.path.join(RZ, 'out', 'sonidos', 'inc')
def lee(f, dur=None):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float); return x if dur is None else x[:int(dur * R)]
# ---------- voz
v = lee(VOZ); v = sg.sosfiltfilt(sg.butter(2, 70, 'high', fs=R, output='sos'), v); v = v / np.sqrt((v[abs(v) > .02] ** 2).mean()) * .19; 
# dos chasquidos de la grabacion (los encontro oido.py): se reemplaza menos de 1 ms por una linea y se deja el resto intacto
for t in (2.6572, 12.2201):
    a = int((t - .006) * R); c = a + int(abs(np.diff(v[a:a + int(.012 * R)], 2)).argmax()) + 1; j = np.arange(c - 16, c + 17); q = np.interp(j, [j[0], j[-1]], [v[j[0]], v[j[-1]]]); p = np.hanning(len(j)) ** .4; v[j] = v[j] * (1 - p) + q * p
Z.pon(Z.L, v, 0)
# ---------- la musica y los efectos se compusieron para el primer audio: cada plano se corre a su lugar en la voz nueva
VI = [0, .98, 2.36, 3.6, 5.22, 6.76, 8.05, 9.28, 10.55, 11.78, 13.14, 15.72, 16.6, 17.82, 19.18, 20.66, 22.26, 23.82, 25.42, 26.72, 28.2, 29.72, 31.32, 33.02, 33.72, 34.68, 36.98, 38.9, 39.94, 40.72, 41.84, 42.7, 45.36, 46.86, 48.76, 50.36, 53.06, 55.36, 57.92, 59.6, 61.44]
NU = [0, .98, 2.46, 3.66, 5.26, 6.76, 8.38, 9.52, 10.82, 12.04, 14.02, 16.46, 17.24, 18.34, 19.32, 20.94, 22.64, 24.20, 26.08, 27.30, 29.08, 30.22, 31.96, 33.68, 34.40, 35.36, 37.50, 39.72, 40.82, 41.90, 43.42, 44.38, 47.70, 48.76, 50.50, 52.32, 54.60, 57.00, 59.70, 61.10, 62.98]
def m0(t):
    i = max(j for j, v in enumerate(VI) if v <= t + 1e-6); return NU[i] + t - VI[i] if t < 61.44 else t + 1.54
def m1(t):   # final de un tramo de musica: conserva la distancia al corte siguiente
    i = next((j for j, v in enumerate(VI) if v >= t - .05), None); return t + 1.54 if i is None else NU[i] - (VI[i] - t)
# ---------- efectos: (segundo, sonido, volumen, desde, dura, lado)
def fx(t, n, g, ini=0, dur=None, pan=0., vel=1.):
    f = os.path.join(SO, n + '.wav')
    if not os.path.exists(f): os.makedirs(SO, exist_ok=True); subprocess.run(['earshot', 'make', n.replace('_', '/', 1), '-o', f], check=True, stdout=subprocess.DEVNULL)
    x = lee(f)[int(ini * R):]; x = x[:int(dur * R)] if dur else x
    if vel != 1: x = sg.resample(x, int(len(x) / vel))
    k = min(len(x) // 3, int(.03 * R)); x = x.copy(); x[-k:] *= np.linspace(1, 0, k); kk = min(k, 480 if n in ('gasp_breath', 'jump_spring', 'rise_breath', 'yawn_person', 'snore_person') else 60); x[:kk] *= np.linspace(0, 1, kk); p = np.percentile(abs(x), 99.7) + 1e-6; Z.pon(Z.F, x / p, t, g * 1.3, pan)
E = [(.0, 'rise_breath', .10), (.55, 'whoosh_heavy', .16), (.98, 'impact_deep', .22), (1.02, 'sparkle_burst', .08), (2.34, 'swipe_hand', .10), (2.56, 'gasp_breath', .20), (2.56, 'jump_spring', .10), (2.80, 'pop_mouth', .14), (3.0, 'cloth_rustle', .10), (3.58, 'swipe_hand', .08),
     (5.30, 'step_floorboard', .16), (5.72, 'floor_creak', .10), (5.90, 'step_floorboard', .15), (6.45, 'step_floorboard', .16), (6.78, 'heart_beat', .20, 0, 1.3), (8.06, 'riser_tension', .13, 1.5, 2.4), (8.60, 'thunder_crack', .20, 0, 2.0), (9.28, 'door_creak', .16, .3, 1.1), (10.02, 'thunder_crack', .16, .2, .9),
     (10.55, 'win_fanfare', .10, 0, 1.2), (10.55, 'crowd_cheer', .06, .4, 1.3), (10.56, 'whoosh_stick', .10), (11.78, 'sparkle_magic', .10, 0, 1.6), (12.40, 'pop_mouth', .14), (13.14, 'swipe_hand', .08), (13.24, 'page_turn', .16), (13.74, 'page_turn', .16), (14.24, 'page_turn', .16), (14.74, 'page_turn', .16),
     (15.80, 'pop_mouth', .10), (16.14, 'pop_mouth', .10, 0, None, .4, 1.2), (16.75, 'laugh_person', .13, 0, 1.2, .3), (18.27, 'gem_sparkle', .16), (17.82, 'note_harp', .10, 0, 1.5), (19.2, 'magic_cast', .09), (19.36, 'pop_bubble', .12), (20.0, 'pop_bubble', .06, 0, None, -.5), (20.4, 'pop_bubble', .06, 0, None, .5),
     (20.75, 'step_heels', .12), (21.02, 'step_heels', .11), (21.28, 'step_heels', .10), (21.54, 'step_heels', .08), (21.99, 'door_shut', .26, 0, 1.0), (23.0, 'clock_mechanical', .10), (23.45, 'clock_mechanical', .10), (23.82, 'cloth_rustle', .07), (25.42, 'swipe_hand', .07),
     (26.72, 'record_scratch', .16, 0, .5), (27.12, 'impact_slam', .24, 0, 1.6), (27.14, 'break_rock', .20), (27.50, 'wings_flap', .15, 0, .9, .4), (28.20, 'fall_air', .06, .6, .35), (28.50, 'person_fall', .15, 0, .7), (28.52, 'boing', .10), (30.22, 'pop_mouth', .14), (29.72, 'swipe_hand', .07),
     (31.32, 'siren_pass', .06, 1.5, 1.7), (31.4, 'power_up_synth', .08), (33.02, 'tick_switch', .16), (33.32, 'whoosh_stick', .07), (33.76, 'glitch_data', .10), (34.14, 'glitch_data', .10), (34.80, 'yawn_person', .14, .2, 1.4, -.3), (35.6, 'cloth_rustle', .07), (37.8, 'bubble_rise', .06),
     (38.90, 'swipe_hand', .10), (39.94, 'swipe_hand', .10), (40.72, 'swipe_hand', .10), (41.84, 'hit_drum', .14, 0, 1.0), (41.96, 'whoosh_stick', .09), (42.18, 'whoosh_stick', .11), (42.70, 'siren_pass', .05, 1.5, 2.6),
     (45.36, 'phone_vibrate', .10, 0, .8), (45.38, 'car_horn_honk', .10, 0, .3, .6), (45.72, 'car_horn_honk', .10, 0, .35, .6), (46.12, 'cloth_rustle', .07), (46.90, 'door_opening', .10, 0, .8), (47.0, 'step_floorboard', .10), (47.4, 'step_floorboard', .10), (47.8, 'step_floorboard', .08), (48.44, 'door_shut', .28, 0, 1.2), (48.9, 'night_crickets', .07, 1, 1.5),
     (50.36, 'night_crickets', .07, 3, 2.7), (50.5, 'owl_hoot', .10, 0, None, -.5), (52.21, 'switch_lamp', .26), (53.06, 'monkey_screech', .16, 0, 2.2), (55.36, 'alarm_chip', .07, 0, 1.35), (56.7, 'whoosh_heavy', .12), (56.71, 'sting_reveal', .10),
     (58.46, 'whoosh_stick', .12), (58.60, 'impact_slam', .20, 0, 1.0), (58.62, 'power_down_fall', .16), (59.7, 'person_fall', .10, 0, .6), (60.0, 'snore_person', .12, 0, 1.45), (61.75, 'pop_mouth', .10)]
E = [(m0(e[0]), *e[1:]) for e in E if e[1:2] not in (('step_heels',), ('door_shut',), ('door_opening',), ('page_turn',)) and not (26.7 < e[0] < 28.0) and not (46.8 < e[0] < 48.5)]
E += [(14.12 + .47 * i, 'page_turn', .16) for i in range(4)] + [(14.30 + .47 * i, 'whoosh_stick', .05) for i in range(4)]
E += [(12.10 + .30 * i, 'step_heels', .05 + .012 * i) for i in range(4)] + [(13.26, 'pop_mouth', .14)]
E += [(20.98 + .24 * i, 'step_heels', .12 - .02 * i) for i in range(5)] + [(21.75, 'door_creak', .07, .6, .4), (22.12, 'door_shut', .26, 0, 1.0)]
E += [(27.32, 'record_scratch', .16, 0, .5), (27.62, 'break_rock', .14), (27.86, 'break_rock', .16, 0, None, -.2, .85), (28.06, 'break_rock', .18, 0, None, .2, .75), (28.20, 'impact_slam', .24, 0, 1.2), (28.30, 'wings_flap', .15, 0, .7, .4)]
E += [(49.55 + .27 * i, 'step_floorboard', .10 - .02 * i) for i in range(3)] + [(49.95, 'door_creak', .07, .6, .4), (50.22, 'door_shut', .28, 0, 1.2)]
# final nuevo
E += [(63.26, 'whoosh_heavy', .14), (63.32, 'magic_cast', .12), (63.4, 'pop_mouth', .10), (63.6, 'sparkle_magic', .07, 0, 6.6), (66.55, 'pop_mouth', .12), (67.40, 'pop_mouth', .12, 0, None, .3, 1.15), (70.15, 'boing', .06, 0, None, 0, .8), (70.2, 'underwater_deep', .10, 1, 2.0), (71.12, 'straw_bubbles', .12), (71.38, 'pop_mouth', .10),
      (72.30, 'splash_big', .13, 0, 1.0), (73.76, 'pop_mouth', .14), (73.78, 'whoosh_stick', .10), (74.3, 'alarm_chip', .05, 0, .5), (75.2, 'straw_bubbles', .07, 0, 1.0), (75.78, 'whoosh_spin', .07, 0, .7), (76.2, 'magic_cast', .10), (76.26, 'jump_spring', .08), (77.27, 'jump_spring', .06), (78.28, 'jump_spring', .06),
      (78.98, 'gasp_breath', .10), (79.04, 'impact_classic', .24, 0, 1.4), (79.08, 'power_down_synth', .15), (79.2, 'fall_air', .10, 0, .9), (80.05, 'pop_bubble', .05), (81.46, 'whoosh_stick', .12), (81.60, 'impact_slam', .14, 0, .6), (81.60, 'power_up_synth', .14, 0, 1.2), (81.68, 'gasp_breath', .12), (81.0, 'snore_person', .10, 0, .5),
      (83.30, 'cloth_rustle', .07), (83.62, 'gem_sparkle', .14), (84.80, 'paper_page', .18), (86.50, 'bed_creak', .08, 0, 1.0), (87.6, 'night_crickets', .035, 6, 2.8), (89.9, 'rise_breath', .06, 0, .7)]
for e in E: fx(*e)
for i in range(6): Z.pon(Z.F, Z.campana(98, .05, 90), 32.06 + i * .22, .03)
# ---------- musica
C = {'piano': (0, 0), 'pizz': (1, 45), 'cuerdas': (2, 48), 'fagot': (3, 70), 'clari': (4, 71), 'vibra': (5, 11), 'tremolo': (6, 44), 'arpa': (7, 46), 'bronce': (8, 61), 'coro': (10, 52), 'bajo': (11, 32), 'xilo': (12, 13), 'timbal': (13, 47), 'celesta': (5, 11), 'trombon': (15, 57), 'saxo': (14, 65)}
MAPA = [True]; N = []; n = lambda q, m, t, d, f: [N.append((max(0, m0(t) if MAPA[0] else t), C[q][0] if q != 'bat' else 9, k, d, int(f))) for k in (m if isinstance(m, (list, tuple)) else [m])]
def tramo(a, b, p, f):   # llama f(i, t) en cada pulso
    A, B = (m0(a), m1(b)) if MAPA[0] else (a, b); v = MAPA[0]; MAPA[0] = False; i = 0
    while A + i * p < B - .02: f(i, A + i * p); i += 1
    MAPA[0] = v
# gancho: misterio y golpe
for i, m in enumerate((50, 57, 62, 65, 69, 72)): n('vibra', m, .05 + i * .15, 1.2, 62 + 4 * i)
n('timbal', 38, .98, 1.2, 100); n('bronce', [50, 57, 62, 65], .98, .5, 82); tramo(1.25, 2.3, .13, lambda i, t: n('pizz', (62, 65, 69, 74, 69, 65)[i % 6], t, .1, 66))
# a escondidas: contrabajo, pizzicato y clarinete travieso
P = .267; B = (38, 0, 41, 0, 43, 44, 45, 0); M = {0: (69, 1.5), 3: (68, .8), 4: (69, .8), 6: (65, 1.6), 10: (67, .8), 11: (66, .8), 12: (65, 1), 14: (62, 2)}
def esc(i, t):
    b = B[i % 8]
    if b: n('bajo', b - 0, t, .2, 88); n('pizz', b + 24, t, .15, 58)
    if i % 2: n('bat', 42, t, .1, 38)
    if i % 16 in M: m, d = M[i % 16]; n('clari', m, t, d * P * .9, 74)
tramo(2.44, 8.0, P, esc)
# pesadilla
n('tremolo', [50, 51, 56, 57], 8.05, 2.4, 84); n('tremolo', [74, 75], 9.28, 1.2, 80); n('timbal', 38, 8.6, 1.6, 110); n('bronce', [38, 44, 50], 9.28, 1.2, 96); n('timbal', 38, 10.0, .5, 112)
# visitas
for t, a, d in ((10.55, [60, 64, 67, 72], .16), (10.73, [60, 64, 67, 72], .16), (10.91, [60, 65, 69, 77], .7)): n('bronce', a, t, d, 84); n('cuerdas', a, t, d, 80)
n('bat', 49, 10.91, .8, 70)
# aparece ella: vals de pelicula romantica
P2 = .40; AC = ([53, 57, 60, 64], [50, 57, 60, 65], [46, 53, 58, 62], [48, 55, 58, 64]); ML = (72, 0, 76, 77, 0, 81, 79, 77, 0, 74, 0, 76, 77, 0, 72, 0, 69, 0, 72, 74, 0, 77)
def rom(i, t):
    a = AC[(i // 4) % 4]
    if i % 4 == 0: n('cuerdas', a, t, P2 * 3.9, 66); n('bajo', a[0] - 12, t, P2 * 2, 70)
    n('arpa', a[i % 4] + 12, t, .8, 62); n('arpa', a[(i + 2) % 4] + 12, t + P2 / 2, .8, 50); m = ML[i % len(ML)]
    if m: n('celesta', m + 12, t, .7, 60); n('cuerdas', m, t, P2 * 1.3, 72)
tramo(11.80, 20.55, P2, rom)
# salen; quedan solos: se adelgaza hasta el tic tac
tramo(20.70, 22.0, .25, lambda i, t: n('pizz', (60, 64, 67, 64, 62, 59)[i % 6], t, .15, 70)); n('vibra', [53, 60], 22.4, 1.4, 58); n('vibra', [54, 61], 23.85, 1.4, 60)
# la pregunta: bajo y saxo coqueto (y se corta de golpe)
for i, (t, m) in enumerate(((25.42, 41), (25.72, 44), (25.98, 45), (26.24, 46), (26.48, 48))): n('bajo', m - 0, t, .24, 98); n('bat', 42, t + .13, .1, 46)
for t, m, d in ((25.50, 68, .2), (25.68, 72, .22), (25.90, 75, .25), (26.12, 74, .14), (26.26, 72, .4)): n('saxo', m - 12, t, d, 90)
n('timbal', 36, 27.12, 1.4, 118); n('vibra', [48, 49], 27.7, .8, 40)
# sofa: tension comica
P3 = .25; O = (50, 57, 53, 57, 50, 58, 53, 58)
def sof(i, t):
    n('pizz', O[i % 8], t, .14, 66 + 10 * (i % 4 == 0)); n('bat', 76 if i % 2 == 0 else 77, t, .1, 44)
    if i % 8 in (0, 5): n('bajo', 38 if i % 16 < 8 else 39, t, .3, 82)
    if i % 16 in (4, 6, 7): n('fagot', (50, 0, 53, 51)[i % 16 - 4], t, .2, 80)
tramo(28.52, 31.3, P3, sof)
tramo(31.34, 33.0, .11, lambda i, t: (n('xilo', 74 + (i * 5) % 12, t, .1, 66), n('tremolo', 62, t, .1, 40), i % 4 == 0 and n('timbal', 38 + (i // 4) % 3, t, .2, 74)))
tramo(33.06, 34.6, P3, lambda i, t: n('pizz', (62, 63)[i % 2], t, .1, 62)); n('tremolo', [62, 63], 33.72, .9, 54)
# el brazo sube de puntillas
for i, m in enumerate((50, 51, 53, 54, 56, 57, 59, 60)): n('fagot', m, 34.72 + i * .28, .16, 78); n('pizz', m + 12, 34.72 + i * .28, .14, 64)
n('tremolo', [71, 72], 36.98, 1.8, 58); n('vibra', 48, 37.6, 1.0, 50); n('vibra', 47, 38.2, .8, 50)
tramo(38.95, 41.8, .26, lambda i, t: (n('bat', 76 if i % 2 == 0 else 77, t, .1, 66), i % 4 == 0 and n('pizz', (62, 61, 60)[min(2, i // 4)], t, .2, 70)))
for t, m in ((39.0, 62), (40.0, 60), (40.76, 57)): n('clari', m, t, .55, 68)
n('trombon', 41, 41.92, .75, 86)
# el castigo
tramo(42.74, 45.3, .115, lambda i, t: (n('cuerdas', (62, 65, 68, 71, 74, 71, 68, 65)[i % 8], t, .1, 78), n('xilo', 86 - (i % 8), t, .08, 54), i % 4 == 0 and n('timbal', (38, 39)[(i // 4) % 2], t, .3, 88), i % 8 == 0 and n('bronce', [50, 56], t, .25, 74)))
# se va: trombon triste
n('vibra', [53, 57, 60], 45.4, 1.3, 50)
for t, m, d in ((46.95, 60, .34), (47.32, 59, .34), (47.70, 58, .34), (48.08, 57, .32)): n('trombon', m - 5, t, d, 78)
n('piano', [45, 52], 49.0, 1.3, 46)
# la noche y el mono
for i, m in enumerate((74, 77, 81, 80, 77, 74, 73)): n('celesta', m, 50.45 + i * .27, .8, 60)
n('cuerdas', [50, 57], 50.4, 1.8, 48)
tramo(53.08, 55.30, .155, lambda i, t: (n('bat', (41, 45, 41, 48, 41, 45, 47, 50)[i % 8], t, .15, 104 if i % 4 == 0 else 82), i % 2 == 0 and n('bat', 63 if i % 4 else 64, t, .1, 86), i % 4 == 0 and n('timbal', 38, t, .3, 104))); n('bronce', [50, 57], 53.08, .4, 84); n('bronce', [53, 60], 54.3, .4, 84)
# alerta y rescate
tramo(55.40, 57.85, .21, lambda i, t: (n('cuerdas', [50 + (i % 4 == 3), 57], t, .16, 82), i % 2 == 0 and n('timbal', 38, t, .25, 88)))
for t, a, d in ((56.71, [62, 65, 69], .18), (56.92, [62, 65, 69], .18), (57.13, [64, 67, 72], .7)): n('bronce', a, t, d, 88)
tramo(57.94, 58.55, .10, lambda i, t: n('cuerdas', 62 + i, t, .1, 82)); n('timbal', 36, 58.6, 1.2, 116); n('fagot', 38, 58.9, .7, 70); n('celesta', 69, 59.9, 1, 42); n('celesta', 65, 60.4, 1, 42); n('celesta', 62, 60.9, 1.2, 42)
# ---- final nuevo, ya en los tiempos de la voz nueva
MAPA[0] = False
AF = ([53, 57, 60, 65], [55, 58, 62, 67], [57, 60, 64, 69], [58, 62, 65, 70], [53, 57, 60, 65])
def glo(i, t):
    a = AF[(i // 8) % 5]
    if i % 8 == 0: n('coro', a, t, 1.55, 70); n('cuerdas', a, t, 1.55, 74); n('bajo', a[0] - 12, t, 1.2, 78)
    n('arpa', a[i % 4] + 12 * (1 + (i // 4) % 2), t, .9, 66)
tramo(63.28, 69.35, .19, glo)
# la calma dura poco
n('coro', [53, 57, 60], 69.4, .7, 56); n('coro', [53, 56, 59], 70.15, .9, 54); n('timbal', 38, 70.2, .9, 70); n('tremolo', [50, 51], 70.2, .9, 56)
# prolactina: marcha seria y graciosa de fagot
def ofi(i, t):
    n('bajo', (38, 45)[i % 2], t, .25, 84); n('pizz', (62, 65, 62, 68)[i % 4], t + .17, .12, 62)
    if i % 2 == 0: n('fagot', (50, 53, 51, 48, 50, 53)[(i // 2) % 6], t, .30, 80)
    n('bat', 38, t, .1, 40)
tramo(71.12, 75.1, .34, ofi); n('bronce', [50, 57, 62], 73.78, .22, 84); n('bronce', [50, 57, 62], 74.12, .4, 86)
# la dopamina enamorada: vals corto y saltarin
def ena(i, t):
    a = AC[(i // 3) % 4]
    if i % 3 == 0: n('bajo', a[0] - 12, t, .3, 80)
    else: n('pizz', a[1:], t, .12, 58)
    n('celesta', (77, 81, 84, 81, 79, 77, 74, 77, 81, 84, 86, 84)[i % 12], t, .3, 66); n('cuerdas', (65, 69, 72)[(i // 3) % 3], t, .3, 58)
tramo(75.8, 78.9, .253, ena)
# cae de golpe
n('timbal', 36, 79.04, 1.6, 120); n('bronce', [38, 45], 79.04, .7, 96)
for i, m in enumerate((74, 71, 67, 62, 58, 53)): n('xilo', m, 79.18 + i * .10, .1, 66)
n('piano', 50, 80.0, .8, 48); n('piano', 49, 80.45, .6, 44)
# vuelve a encenderse
tramo(81.0, 81.5, .10, lambda i, t: n('pizz', 62 + 2 * i, t, .1, 66)); [n('cuerdas', a, t, .22, 82) for t, a in ((81.6, [62, 66, 69]), (81.85, [62, 66, 69]))]; n('cuerdas', [64, 67, 71], 82.1, .5, 80)
for t, m in ((83.05, 62), (83.35, 65), (83.65, 69), (84.0, 68)): n('pizz', [m, m - 12], t, .15, 72)
n('pizz', [62, 69], 84.55, .2, 80); n('pizz', [62, 70], 84.80, .2, 76); n('fagot', 50, 85.3, .25, 72); n('fagot', 45, 85.65, .4, 72)
for t, m, d, f in ((86.55, 45, 2.2, 52), (86.60, 64, .7, 58), (87.15, 60, .6, 54), (87.65, 57, 1, 52), (88.3, 41, 2.2, 50), (88.35, 60, .6, 54), (88.85, 57, .6, 50), (89.4, 53, 1.2, 48)): n('piano', m, t, d, f)
y = Z.toca(N, {c: p for c, p in C.values()}, 70); nv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, .5, fs=R, output='sos'), (y ** 2).mean(1)), 1e-6)); y = y / np.maximum(nv, .02)[:, None] ** .45   # empareja escenas sin aplastarlas
y = y[:Z.N]; Z.M[:Z.N] += y / np.sqrt((y ** 2).mean()) * .072
MENOS = .70   # pedido de la persona (v2): musica y efectos 30 % mas bajos; la voz no cambia
Z.M *= MENOS; Z.F *= MENOS
Z.escribe(sys.argv[1])
