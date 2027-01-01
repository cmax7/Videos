"""SONIDO, version 2 (pedido de la persona): dos canciones de verdad en vez de 40 climas, volumen controlado, ambientes y efectos con menos ruido.
'Aces High' (tu energia) y 'Smooth Lovin' (cada vez que la mirada se va) y 'Fanfare for Space' (el futuro de la humanidad), de Kevin MacLeod, CC BY 4.0: hay que dar credito en la publicacion.
Necesita out/voz/curvas.wav (voces.py) y out/musica/*.mp3. python3 juegos/curvas/audio.py salida.wav"""
import os, sys, json, subprocess, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); R = 48000; E = json.load(open(os.path.join(AQ, 'eventos.json'))); CO = E['cortes']; D = E['dura']; N = int(D * R); dB = lambda x: 10 ** (x / 20)
def lee(f, can=1): return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(can), '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float).reshape(-1, can)
fil = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=R, output='sos'), x, axis=0); V0 = dB(-18)          # V0: nivel de la voz, todo lo demas se mide contra ella
# ---------- voz
v = lee(os.path.join(RZ, 'out', 'voz', 'curvas.wav'))[:, 0][:N]; v = np.pad(v, (0, N - len(v))); v = fil(v, 75, 'high'); v = v / np.sqrt((v[abs(v) > .02] ** 2).mean()) * V0
ha = sg.sosfiltfilt(sg.butter(1, 9, fs=R, output='sos'), abs(v)) > V0 * .16; W = int(.06 * R); ha = np.convolve(ha, np.ones(2 * W), 'same') > 0                                       # donde se habla, con 60 ms antes y despues
def sigue(x, su, ba):
    z = x[::48].astype(float); y = np.empty_like(z); a = z[0]; cs, cb = np.exp(-1 / (su * 1000)), np.exp(-1 / (ba * 1000))
    for i, q in enumerate(z): c = cs if q > a else cb; a = q + (a - q) * c; y[i] = a
    return np.interp(np.arange(len(x)), np.arange(len(y)) * 48, y)
H = sigue(ha, .05, .45)      # 1 cuando se habla, 0 en las pausas
# ---------- canciones, siempre cortadas en el compas
PISTA = {'aces': ('Aces_High', 102., .020), 'smooth': ('Smooth_Lovin', 75., .140), 'espacio': ('Fanfare_for_Space', None, 0)}; CACHE = {}; M = np.zeros((N, 2))
def pista(k):
    if k not in CACHE: x = lee(os.path.join(RZ, 'out', 'musica', PISTA[k][0] + '.mp3'), 2); CACHE[k] = x / np.sqrt((x[R:60 * R] ** 2).mean())
    return CACHE[k]
def cancion(k, t0, t1, ancla, compas, fi=.02, fo=.05, db=0., graves=None):
    """De t0 a t1. En el segundo `ancla` del video cae el primer tiempo del compas `compas` (en 'espacio', el segundo `compas` de la pista)."""
    x = pista(k); _, bpm, fa = PISTA[k]; p0 = (fa + compas * 240 / bpm if bpm else compas) + t0 - ancla; n = int((t1 - t0) * R); y = x[int(p0 * R):int(p0 * R) + n].copy(); n = len(y)
    if graves: y = fil(y, graves, 'low', 3) * 1.5
    a, b = int(fi * R), int(fo * R); y[:a] *= np.sin(np.linspace(0, np.pi / 2, a))[:, None]; y[n - b:] *= np.cos(np.linspace(0, np.pi / 2, b))[:, None]; i = int(t0 * R); m = min(n, N - i); M[i:i + m] += y[:m] * dB(db)
cancion('aces', 0, E['freno'] + .10, E['grande'], 4, .004, .03)
cancion('smooth', E['freno'] + .34, E['poste'], E['vecina'], 5, .10, .01, 1)
cancion('aces', E['uni'], E['barre'][3], E['uni'], 8, .01, .02)
cancion('smooth', E['clase'], E['pillado'], E['profe'], 12, .25, .01, 1)
cancion('smooth', E['loco'], E['reacciona'], E['profe'], 12, .25, .01, 1, 420)          # el sigue en trance: se oye como bajo el agua
cancion('smooth', E['profe2'] - .05, E['risas'], E['profe2'], 4, .30, .25, -4)
cancion('aces', E['dedo'], E['tacha2'], E['dedo'], 16, .006, .02)
cancion('espacio', E['cosmos'], E['silencio'] + .30, E['humanidad'], 39.91, .60, .45, -2.5)
cancion('smooth', E['lentes'], E['ahora'] + .75, E['bien'], 17, .50, .30, 0)
cancion('aces', E['fin'] + .02, D, D + E['grande'], 4, .01, .004)                        # queda en el mismo punto en que parte el video: el bucle no se nota
# volumen parejo: se mide cada medio segundo y se corrige lo que se dispara; bajo la voz, 20 dB menos que ella; en las pausas sube poco
nv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, 1.2, fs=R, output='sos'), (M ** 2).mean(1)), 1e-6)); M *= (np.clip(1 / np.maximum(nv, .05), .25, 1.35) ** .6)[:, None]
M = fil(M, 45, 'high'); pres = sg.sosfilt(sg.butter(1, [900, 3800], 'band', fs=R, output='sos'), M, axis=0); M -= pres * (.38 * H)[:, None]   # se abre un espacio en la zona donde vive la voz
M *= V0 * dB(-20 * H - 12.5 * (1 - H))[:, None]
# ---------- efectos: g en dB contra la voz (golpe -4, normal -11, detalle -17). Se alinea el ataque del sonido con el cuadro
F = np.zeros((N, 2)); SA = np.zeros((N, 2)); SO = os.path.join(RZ, 'out', 'sonidos', 'inc'); CF = {}
def toma(n):
    if n not in CF:
        f = os.path.join(SO, n + '.wav')
        if not os.path.exists(f): subprocess.run(['earshot', 'make', n.replace('_', '/', 1), '-o', f], check=True, stdout=subprocess.DEVNULL)
        CF[n] = fil(lee(f)[:, 0], 55, 'high')
    return CF[n]
def fx(t, n, g=-11, ini=0, dura=None, lado=0., vel=1., sala=.15, ataca=True, sub=0., baja=.05):
    x = toma(n)[int(ini * R):]; x = x[:int(dura * R)] if dura else x; x = (sg.resample_poly(x, 1000, int(1000 * vel)) if vel != 1 else x).copy(); e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); pk = np.sqrt(np.convolve(x ** 2, np.ones(2400) / 2400, 'same')).max() + 1e-9
    if ataca: t -= min(.12, np.argmax(e > e.max() * .35) / R)
    k = min(len(x) // 2, int(baja * R)); x[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)); s = max(48, int(sub * R)); x[:s] *= np.linspace(0, 1, s); x *= V0 * dB(g) / pk; i = int(max(0, t) * R); x = x[:max(0, N - i)]; y = np.stack([x * np.sqrt((1 - lado) / 1), x * np.sqrt(1 + lado)], 1); F[i:i + len(x)] += y; SA[i:i + len(x)] += y * sala
def ambiente(n, a, b, g, fi=.25, fo=.25): x = toma(n); m = int((b - a) * R); x = np.tile(x, m // len(x) + 1)[:m].copy(); x *= V0 * dB(g) / (np.sqrt((x ** 2).mean()) + 1e-9); p, q = int(fi * R), int(fo * R); x[:p] *= np.linspace(0, 1, p); x[-q:] *= np.linspace(1, 0, q); i = int(a * R); x = x[:N - i]; F[i:i + len(x)] += np.stack([x, np.roll(x, 900)], 1)
ambiente('room_tone_quiet', C0 := CO[3], E['ducha'], -36); ambiente('rain_window', E['ducha'], E['puerta'], -25, .03, .05); ambiente('forest_morning', E['puerta'], E['uni'], -30, .05, .05); ambiente('cafe_busy', E['uni'], E['clase'], -29, .1, .15)
ambiente('room_tone_quiet', E['clase'], E['marcha'], -35); ambiente('wind_open', E['antes'], E['chancho'], -30, .1, .1); ambiente('room_tone_quiet', E['osea'], E['tacha2'], -35); ambiente('room_tone_quiet', E['silencio'], E['fin'], -33)
big, med, chi = -4, -11, -17
fx(.05, 'heart_beat', -12, 0, .75); a = E['durazno']; fx(a + .05, 'pop_soft', med); fx(a + .2, 'sparkle_magic', -19, 0, 1.0, baja=.3); a = E['grande']; fx(a, 'impact_deep', -7, 0, .9, baja=.4); fx(a, 'jump_spring', -13); fx(E['baba'] + .05, 'pop_bubble', -14)
fx(CO[3] + .12, 'yawn_person', -14, .25, .75, baja=.2); fx(CO[3] + .05, 'cloth_rustle', chi); a = E['alarma']; [fx(a + .04 + .36 * i, 'alarm_chip', -15, 0, .24) for i in range(4)]; a = E['susto1']; fx(a + .02, 'gasp_breath', -9); fx(a, 'bed_creak', -15, 0, .4); a = E['horario']; fx(a + .40, 'click_soft', -12); fx(a + .05, 'whoosh_soft', -15)
a = E['ducha']; fx(a + .10, 'toy_squeak', -15); a = E['crono']; [fx(a + .05 + .25 * i, 'stopwatch_tick', -14) for i in range(6)]; [fx(a + .50 + .26 * i, 'drain_gurgle', -13, .2, .24, 0, 1.3) for i in range(3)]; fx(a + 1.50, 'bell_desk', -14, 0, .45, baja=.2)
a = E['puerta']; fx(a + .03, 'door_opening', -7, 0, .6); [fx(a + .30 + .24 * i, 'step_concrete', -14, 0, None, .1 * (-1) ** i, 1 + .05 * (i % 2)) for i in range(4)]; a = E['freno']; fx(a + .06, 'record_scratch', -8); fx(a + .36, 'heart_beat', -12, 0, .75)
a = E['vecina']; fx(a + .30, 'sparkle_magic', -19, 0, .9, baja=.3); fx(a + .25, 'whoosh_soft', -16); a = E['pov1']; fx(a + .26, 'camera_shutter', -17); fx(a + .36, 'whoosh_soft', -14); fx(a + .62, 'pop_mouth', -8, sala=.05); a = E['hipno']; fx(a + .1, 'whoosh_spin', -17, 0, 1.0, baja=.3)
a = E['poste']; fx(a, 'hit_metal', -1, sala=.35); fx(a, 'hit_drop', -6); fx(a + .10, 'sparkle_burst', -15)
a = E['uni']; [fx(a + .22 + .45 * i, 'step_floorboard', -17, 0, None, .1 * (-1) ** i) for i in range(4)]; a = E['pasillo']; fx(a + .30, 'whoosh_spin', -12, 0, .55, baja=.2); a = E['ojos']; [fx(a + .04 + .19 * i, 'whoosh_fast', -14, 0, None, .5 * (-1) ** i, 1.15) for i in range(3)]
for i, b in enumerate(E['barre'][:3]): fx(b + .06, 'whoosh_airy', -8, 0, None, .5 * (-1) ** i); fx(b + .16, 'pop_mouth', -10, 0, None, .2 * (-1) ** i, 1 + .07 * i, .05)
a = E['barre'][3]; fx(a + .04, 'record_scratch', -9); fx(a + .14, 'hit_drop', -9); a = E['clase']; fx(a + .58, 'pop_soft', -14); fx(a + .10, 'pencil_write', chi, 0, .9, -.3, baja=.2)
a = E['profe']; [fx(a + .06 + .20 * i, 'step_heels', -11, 0, None, .1 * i) for i in range(2)]; fx(a + .30, 'sparkle_magic', -18, 0, 1.0, baja=.3); a = E['min0']; fx(a + .30, 'whoosh_soft', -14); fx(a + .48, 'pop_mouth', -9, sala=.05); a = E['min1']; fx(a + .02, 'bell_desk', -17, 0, .5, baja=.2); fx(a + .15, 'heart_beat', -14, 0, .8); a = E['min2']; fx(a + .04, 'whoosh_deep', -14, 0, 1.2, baja=.3)
a = E['pillado']; fx(a + .02, 'record_scratch', -7); a = E['techo']; fx(a + .05, 'whoosh_airy', -8); fx(a + .20, 'whistle_person', -16, 0, .30, 0, .95); a = E['reacciona']; fx(a, 'glass_break', -8, 0, .8, baja=.3); fx(a + .05, 'gasp_breath', -9)
a = E['frente']; fx(a + .10, 'hit_wood', -15); fx(a + .67, 'drain_gurgle', -9, .2, .26, 0, 1.3); a = E['pregunta']; [fx(a + .08 + .12 * i, 'pop_pluck', -15, 0, None, .35 * (-1) ** i, 1 + .06 * i) for i in range(6)]; a = E['profe2']; [fx(a + .30 + .5 * i, 'tick_wood', -20) for i in range(5)]; fx(E['risas'] + .02, 'laugh_crowd', -14, 0, .95, baja=.3, sala=.9, sub=.06)
a = E['parate']; fx(a + .08, 'chair_roll', -13, 0, .4); fx(a + .58, 'cough_person', -11, 0, .42); a = E['dedo']; fx(a, 'pop_pluck', -9); fx(E['angel'] + .04, 'note_harp', -14, 0, .95, baja=.3); a = E['marcha']; [fx(a + .05 + .26 * i, 'step_grass', -15, 0, None, .3 * (-1) ** i) for i in range(4)]; fx(a + .28, 'whoosh_soft', -14)
fx(E['curvas'] + .05, 'tyres_screech', -13, 0, .7, baja=.25); a = E['enciende']; fx(a, 'switch_industrial', -8, 0, .5, baja=.2); fx(a + .05, 'power_up_synth', -17, 0, .8, baja=.2); a = E['premio']; [fx(a + .25 + .16 * i, 'bell_desk', -13, 0, .3, 0, 1 + .12 * i) for i in range(3)]; fx(a + .62, 'coins_handful', -10, 0, .8, baja=.25); fx(a + .15, 'crowd_cheer', -20, .3, 1.2, baja=.4)
fx(E['lab'] + .10, 'bubble_rise', -19, 0, .9); a = E['tacha']; fx(a, 'hit_drop', -7); fx(a + .02, 'error_double', -15, 0, .5); [fx(E['pizarra'] + .18 + .45 * i, 'tick_wood', -13) for i in range(3)]; fx(E['pizarra'] + .10, 'marker_whiteboard', -19, 0, 1.1, baja=.2); a = E['antes']; fx(a, 'rise_reverse', -13, .9, .6, ataca=False); [fx(E['cava'] + .12 + .42 * i, 'step_grass', -15) for i in range(4)]; a = E['crac']; fx(a, 'knuckles_crack', -3, sala=.05); fx(a + .06, 'twigs_snap', -9, 0, .4); fx(a + .12, 'hurt_thud', -14)
[fx(E['chancho'] + .12 + .22 * i, 'coin_cup', -16, 0, .4, 0, 1 + .05 * i) for i in range(5)]; [fx(E['bebe'] + .48 + .36 * i, 'drain_gurgle', -14, .2, .22, 0, 1.5) for i in range(3)]; a = E['tacha2']; fx(a, 'hit_drop', -6); fx(a + .02, 'error_double', -14, 0, .5)
fx(E['humanidad'], 'impact_blast', -15, 0, 1.9, baja=.9, sub=.03); a = E['silencio']; fx(a + .45, 'night_crickets', -17, 1, 1.15, .25, baja=.3, sub=.1); fx(a + 1.25, 'cough_person', -21, 0, .4, .6, sala=.5); a = E['lentes']; fx(a + .33, 'tick_glass', -13); fx(a + .62, 'whoosh_cloth', -16); fx(E['fijo'] + .02, 'impact_deep', -11, 0, .65, baja=.3); a = E['gota']; fx(a, 'drain_gurgle', -10, .2, .26, 0, 1.3); fx(a - .2, 'heart_beat', -13, 0, .9)
fx(E['bien'] + .05, 'sparkle_magic', -19, 0, .9, baja=.3); fx(E['ingles'] + .95, 'tick_glass', -15, vel=1.3); a = E['fin']; fx(a + .12, 'gasp_breath', -10); fx(a + .30, 'heart_beat', -12, 0, .65)
h = np.random.default_rng(5).normal(size=(int(.7 * R), 2)) * np.exp(-np.arange(int(.7 * R)) / R * 9)[:, None]; h = fil(h, [220, 5200], 'band'); h /= np.sqrt((h ** 2).sum(0)); SA = np.stack([sg.fftconvolve(SA[:, c], h[:, c])[:N] for c in (0, 1)], 1); F = (F + SA) * dB(-4.5 * H)[:, None]
# ---------- mezcla: nada pasa por encima de la voz
L = np.stack([v, v], 1); k = int(.004 * R); X = L + M + F; to = V0 * 3.4; X = to * np.tanh(X / to); act = ha; r = lambda x, q: 20 * np.log10(np.sqrt((x[q] ** 2).mean()) + 1e-9)
print(f"voz sobre la musica al hablar: {r(L, act) - r(M, act):.1f} dB | musica en las pausas: {r(M, ~act) - r(L, act):.1f} dB contra la voz | voz sobre todo lo demas: {r(L, act) - r(M + F, act):.1f} dB")
b = int(.4 * R); q = [20 * np.log10(np.sqrt((M[i:i + b] ** 2).mean()) / V0 + 1e-6) for i in range(0, N - b, b // 2)]; print(f'musica, momento mas fuerte: {max(q):.1f} dB contra la voz'); wf.write(sys.argv[1] + '.tmp.wav', R, (np.clip(X, -1, 1) * 32767).astype('i2'))
if len(sys.argv) > 2: [wf.write(f'{sys.argv[2]}-{n}.wav', R, (np.clip(y, -1, 1) * 32767).astype('i2')) for n, y in (('voz', L), ('musica', M), ('efectos', F))]
I = float(subprocess.run(['ffmpeg', '-hide_banner', '-i', sys.argv[1] + '.tmp.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.rsplit('I:', 1)[1].split()[0]); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1] + '.tmp.wav', '-af', f'volume={-14 - I:.2f}dB,alimiter=limit=0.80:attack=3:release=80:level=false', '-ar', str(R), '-c:a', 'pcm_s16le', sys.argv[1]], check=True); os.remove(sys.argv[1] + '.tmp.wav'); print(f'volumen general: {I:.1f} -> -14 LUFS | listo {sys.argv[1]} {D:.2f} s')
