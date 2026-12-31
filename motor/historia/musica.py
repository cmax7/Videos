"""SONIDO de una historia narrada: la voz manda; la musica cambia con cada escena como en una comedia; los efectos son grabaciones reales (earshot).
from musica import Historia; h = Historia(__file__); h.voz(); h.clima('escondidas', 0, h.en('visitas')); h.fx(h.en('visitas'), 'door_shut', .2); h.escribe(sys.argv[1])
Los segundos se piden con h.en('frase que dice la voz'): si la voz se graba de nuevo, todo se vuelve a calzar solo."""
import os, sys, json, re, subprocess, unicodedata, numpy as np, scipy.signal as sg
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.abspath(os.path.join(AQ, '..', '..')); sys.path[:0] = [os.path.join(RZ, 'motor', 'comun', 'sonido'), os.path.join(RZ, 'herramientas')]
from mezcla import Mezcla, R
import oido
FONDO = .70   # aprobado en "El incidente" v3: voz cerca de 19 dB sobre musica y efectos. No subirlo sin que lo pidan
INST = {'piano': (0, 0), 'pizz': (1, 45), 'cuerdas': (2, 48), 'fagot': (3, 70), 'clari': (4, 71), 'vibra': (5, 11), 'tremolo': (6, 44), 'arpa': (7, 46), 'bronce': (8, 61), 'coro': (10, 52), 'bajo': (11, 32), 'xilo': (12, 13), 'timbal': (13, 47), 'saxo': (14, 65), 'trombon': (15, 57)}
limpia = lambda s: re.sub(r'[^a-z0-9ñ ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')).strip()
def lee(f): return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-']), 'f4').astype(float).copy()
class Historia:
    def __init__(s, archivo, cola=1.3, dura=None):
        s.dir = os.path.dirname(os.path.abspath(archivo)); s.nombre = os.path.basename(s.dir); s.P = json.load(open(os.path.join(s.dir, 'palabras.json'))); s.D = dura or round((s.P[-1][1] + cola) * 60) / 60; s.Z = Mezcla(s.D); s.N = []; s.so = os.path.join(RZ, 'out', 'sonidos', 'inc'); os.makedirs(s.so, exist_ok=True)
    def en(s, frase, vez=1, fin=False, mas=0.):
        f = limpia(frase).split(); w = [limpia(p[2]) for p in s.P]; n = 0
        for i in range(len(w) - len(f) + 1):
            if w[i:i + len(f)] == f:
                n += 1
                if n == vez: return (s.P[i + len(f) - 1][1] if fin else s.P[i][0]) + mas
        raise SystemExit(f'La voz no dice "{frase}"')
    def voz(s, f=None):
        f = f or next((q for e in ('mp3', 'wav', 'm4a') for q in [os.path.join(RZ, 'out', 'voz', f'{s.nombre}.{e}')] if os.path.exists(q)), None)
        if not f: raise SystemExit(f'Falta la voz: out/voz/{s.nombre}.mp3')
        v = lee(f); v = sg.sosfiltfilt(sg.butter(2, 70, 'high', fs=R, output='sos'), v); v = v / np.sqrt((v[abs(v) > .02] ** 2).mean()) * .19
        for _, a, _ in [q for q in oido.revisa(np.stack([v, v], 1)) if q[0] == 'chasquido']:   # chasquidos de la grabacion: se reemplaza menos de 1 ms y el resto queda intacto
            i = int(max(0, a - .002) * R); c = i + int(abs(np.diff(v[i:i + int(.014 * R)], 2)).argmax()) + 1; j = np.arange(max(0, c - 16), min(len(v), c + 17)); p = np.hanning(len(j)) ** .4; v[j] = v[j] * (1 - p) + np.interp(j, [j[0], j[-1]], [v[j[0]], v[j[-1]]]) * p; print('chasquido de la voz reparado en', round(c / R, 2))
        s.Z.pon(s.Z.L, v, 0)
    def fx(s, t, n, g=.12, ini=0, dura=None, lado=0., vel=1.):
        """n: nombre del catalogo de earshot con guion bajo (door_shut, page_turn, monkey_screech...). `earshot sounds` muestra los 922. g: .05 casi nada, .12 normal, .25 golpe fuerte"""
        f = os.path.join(s.so, n + '.wav')
        if not os.path.exists(f): subprocess.run(['earshot', 'make', n.replace('_', '/', 1), '-o', f], check=True, stdout=subprocess.DEVNULL)
        x = lee(f)[int(ini * R):]; x = x[:int(dura * R)] if dura else x; x = sg.resample(x, int(len(x) / vel)) if vel != 1 else x; k = min(len(x) // 3, int(.03 * R)); x[-k:] *= np.linspace(1, 0, k); x[:min(k, 120)] *= np.linspace(0, 1, min(k, 120)); s.Z.pon(s.Z.F, x / (np.percentile(abs(x), 99.7) + 1e-6), t, g * 1.3, lado)
    def n(s, q, m, t, d, f): [s.N.append((max(0, t), INST[q][0] if q != 'bat' else 9, k, d, int(f))) for k in (m if isinstance(m, (list, tuple)) else [m])]
    def tramo(s, a, b, p, f):
        i = 0
        while a + i * p < b - .02: f(i, a + i * p); i += 1
    # ---------- CLIMAS: s.clima(nombre, desde, hasta). Entre uno y otro se puede dejar silencio: el chiste a veces lo necesita
    def clima(s, q, a, b=None):
        n, tr = s.n, s.tramo; b = b if b is not None else a + 1.2; AC = ([53, 57, 60, 64], [50, 57, 60, 65], [46, 53, 58, 62], [48, 55, 58, 64])
        def escondidas():   # caminar a escondidas, travesura
            B = (38, 0, 41, 0, 43, 44, 45, 0); M = {0: (69, 1.5), 3: (68, .8), 4: (69, .8), 6: (65, 1.6), 10: (67, .8), 11: (66, .8), 12: (65, 1), 14: (62, 2)}
            def f(i, t):
                if B[i % 8]: n('bajo', B[i % 8], t, .2, 88); n('pizz', B[i % 8] + 24, t, .15, 58)
                if i % 2: n('bat', 42, t, .1, 38)
                if i % 16 in M: m, d = M[i % 16]; n('clari', m, t, d * .24, 74)
            tr(a, b, .267, f)
        def misterio(): [n('vibra', m, a + i * .15, 1.2, 62 + 4 * i) for i, m in enumerate((50, 57, 62, 65, 69, 72)) if a + i * .15 < b]; n('cuerdas', [50, 57], a, b - a, 50)
        def pesadilla(): n('tremolo', [50, 51, 56, 57], a, b - a, 84); n('timbal', 38, a + .5, 1.6, 110); n('bronce', [38, 44, 50], (a + b) / 2, 1.2, 96)
        def fanfarria(): [(n('bronce', c, a + t, d, 84), n('cuerdas', c, a + t, d, 80)) for t, c, d in ((0, [60, 64, 67, 72], .16), (.18, [60, 64, 67, 72], .16), (.36, [60, 65, 69, 77], .7))]; n('bat', 49, a + .36, .8, 70)
        def romance():
            ML = (72, 0, 76, 77, 0, 81, 79, 77, 0, 74, 0, 76, 77, 0, 72, 0, 69, 0, 72, 74, 0, 77)
            def f(i, t):
                c = AC[(i // 4) % 4]
                if i % 4 == 0: n('cuerdas', c, t, 1.56, 66); n('bajo', c[0] - 12, t, .8, 70)
                n('arpa', c[i % 4] + 12, t, .8, 62); n('arpa', c[(i + 2) % 4] + 12, t + .2, .8, 50); m = ML[i % len(ML)]
                if m: n('vibra', m + 12, t, .7, 60); n('cuerdas', m, t, .52, 72)
            tr(a, b, .40, f)
        def coqueto(): [(n('bajo', m, a + t, .24, 98), n('bat', 42, a + t + .13, .1, 46)) for t, m in ((0, 41), (.3, 44), (.56, 45), (.82, 46), (1.06, 48)) if a + t < b]; [n('saxo', m - 12, a + t, d, 90) for t, m, d in ((.08, 68, .2), (.26, 72, .22), (.48, 75, .25), (.7, 74, .14), (.84, 72, .4)) if a + t < b]
        def tension():   # incomodidad comica
            O = (50, 57, 53, 57, 50, 58, 53, 58)
            def f(i, t):
                n('pizz', O[i % 8], t, .14, 66 + 10 * (i % 4 == 0)); n('bat', 76 if i % 2 == 0 else 77, t, .1, 44)
                if i % 8 in (0, 5): n('bajo', 38 if i % 16 < 8 else 39, t, .3, 82)
                if i % 16 in (4, 6, 7): n('fagot', (50, 0, 53, 51)[i % 16 - 4], t, .2, 80)
            tr(a, b, .25, f)
        def frenesi(): tr(a, b, .115, lambda i, t: (n('cuerdas', (62, 65, 68, 71, 74, 71, 68, 65)[i % 8], t, .1, 78), n('xilo', 86 - i % 8, t, .08, 54), i % 4 == 0 and n('timbal', (38, 39)[(i // 4) % 2], t, .3, 88), i % 8 == 0 and n('bronce', [50, 56], t, .25, 74)))
        def puntillas(): [(n('fagot', m, a + i * .28, .16, 78), n('pizz', m + 12, a + i * .28, .14, 64)) for i, m in enumerate((50, 51, 53, 54, 56, 57, 59, 60)) if a + i * .28 < b]
        def reloj(): tr(a, b, .26, lambda i, t: n('bat', 76 if i % 2 == 0 else 77, t, .1, 66))   # pasa el tiempo
        def fracaso(): [n('trombon', m - 5, a + i * .37, .34, 78) for i, m in enumerate((60, 59, 58, 57))]
        def noche(): [n('vibra', m, a + i * .27, .8, 60) for i, m in enumerate((74, 77, 81, 80, 77, 74, 73)) if a + i * .27 < b]; n('cuerdas', [50, 57], a, b - a, 48)
        def selva(): tr(a, b, .155, lambda i, t: (n('bat', (41, 45, 41, 48, 41, 45, 47, 50)[i % 8], t, .15, 104 if i % 4 == 0 else 82), i % 2 == 0 and n('bat', 63 if i % 4 else 64, t, .1, 86), i % 4 == 0 and n('timbal', 38, t, .3, 104)))
        def alerta(): tr(a, b, .21, lambda i, t: (n('cuerdas', [50 + (i % 4 == 3), 57], t, .16, 82), i % 2 == 0 and n('timbal', 38, t, .25, 88)))
        def magia():
            AF = ([53, 57, 60, 65], [55, 58, 62, 67], [57, 60, 64, 69], [58, 62, 65, 70], [53, 57, 60, 65])
            def f(i, t):
                c = AF[(i // 8) % 5]
                if i % 8 == 0: n('coro', c, t, 1.55, 70); n('cuerdas', c, t, 1.55, 74); n('bajo', c[0] - 12, t, 1.2, 78)
                n('arpa', c[i % 4] + 12 * (1 + (i // 4) % 2), t, .9, 66)
            tr(a, b, .19, f)
        def marcha():   # alguien serio que resulta gracioso
            def f(i, t):
                n('bajo', (38, 45)[i % 2], t, .25, 84); n('pizz', (62, 65, 62, 68)[i % 4], t + .17, .12, 62); n('bat', 38, t, .1, 40)
                if i % 2 == 0: n('fagot', (50, 53, 51, 48, 50, 53)[(i // 2) % 6], t, .30, 80)
            tr(a, b, .34, f)
        def saltarin():
            def f(i, t):
                c = AC[(i // 3) % 4]; n('bajo', c[0] - 12, t, .3, 80) if i % 3 == 0 else n('pizz', c[1:], t, .12, 58); n('vibra', (77, 81, 84, 81, 79, 77, 74, 77, 81, 84, 86, 84)[i % 12], t, .3, 66); n('cuerdas', (65, 69, 72)[(i // 3) % 3], t, .3, 58)
            tr(a, b, .253, f)
        def golpe(): n('timbal', 36, a, 1.6, 120); n('bronce', [38, 45], a, .7, 96)
        def caida(): golpe(); [n('xilo', m, a + .14 + i * .10, .1, 66) for i, m in enumerate((74, 71, 67, 62, 58, 53))]
        def piano(): [n('piano', m, a + t, d, f) for k in range(int((b - a) // 3.6) + 1) for t, m, d, f in ((k * 3.6, 45, 2.2, 52), (k * 3.6 + .05, 64, .7, 58), (k * 3.6 + .6, 60, .6, 54), (k * 3.6 + 1.1, 57, 1, 52), (k * 3.6 + 1.75, 41, 2.2, 50), (k * 3.6 + 1.8, 60, .6, 54), (k * 3.6 + 2.3, 57, .6, 50), (k * 3.6 + 2.85, 53, 1.2, 48)) if a + t < b - .2]
        F = {k: v for k, v in locals().items() if callable(v) and k not in ('n', 'tr', 's')}
        if q not in F: raise SystemExit(f'No existe el clima "{q}". Hay: ' + ', '.join(F))
        F[q]()
    def escribe(s, salida, fondo=FONDO):
        if s.N:
            y = s.Z.toca(s.N, {c: p for c, p in INST.values()}, 70); nv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, .5, fs=R, output='sos'), (y ** 2).mean(1)), 1e-6)); y = (y / np.maximum(nv, .02)[:, None] ** .45)[:s.Z.N]; s.Z.M[:s.Z.N] += y / np.sqrt((y ** 2).mean()) * .072
        s.Z.M *= fondo; s.Z.F *= fondo; s.Z.escribe(salida)
