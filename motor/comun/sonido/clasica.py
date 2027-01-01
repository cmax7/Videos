"""Motor de musica clasica en version electronica y orquestal, sacado de juegos/karting3/cancion.py (que se queda como esta). Lo usa juegos/<juego>/cancion.py:
    TEMPO = [bpm de cada compas de 4/4]; exec(open('motor/comun/sonido/clasica.py').read()); ...poner la cancion...; mezcla(salida, [(segundo, dB), ...])
Da: put, nota (cuerdas), guia (voz que canta la melodia), toca (orquesta grabada), pisa (el golpe de cada pisada), bombo, golpe, bajo, coro, bronce, timbal, campana, subida, ritmo(c), c0(c).
REGLA: todo lo fuerte cae en una pisada y en ninguna otra parte; la melodia completa se oye siempre."""
import sys, hashlib, json, functools, os, subprocess, tempfile, mido, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR = 44100; BPM = 138; B = 60 / BPM; S = B / 4; rnd = np.random.default_rng(4); hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
filt = lambda x, f, k='low', o=2: sg.sosfilt(sg.butter(o, f, k, fs=SR, output='sos'), x, axis=0)
CB = np.concatenate([[0], np.cumsum([240 / b for b in TEMPO])]); COM = len(TEMPO); N = int(round(CB[COM] * SR)); bus = {k: np.zeros((N, 2)) for k in ('bat', 'bajo', 'cue', 'fx', 'epi')}
ORQ = []   # lo que toca la orquesta grabada (MuseScore General, licencia MIT/CC0): instrumento, tiempo, duracion, nota, fuerza
def put(b, x, t, g=1., pan=0.):
    if isinstance(x, tuple): k, m, d = x; ORQ.append((k, t, d, m, g * (2.6 if k in ('coro', 'bronce') else 1.6))); x = {'coro': coro_s, 'bronce': bronce_s, 'timbal': lambda m, d: timbal_s(m)}[k](m, d); g *= .32
    i = int(round(t * SR)); x = x[:max(0, N - i)]
    if x.ndim == 1: a = (pan + 1) * np.pi / 4; x = x[:, None] * np.array([np.cos(a), np.sin(a)]) * 1.414
    bus[b][i:i + len(x)] += g * x
def saw(f, n, ph=0.):   # sierra limpia (polyBLEP); f puede ser un arreglo
    dt = np.broadcast_to(np.asarray(f, float) / SR, n); p = (ph + np.cumsum(dt)) % 1; y = 2 * p - 1; a = p < dt; y[a] -= 2 * (p[a] / dt[a]) - (p[a] / dt[a]) ** 2 - 1; a = p > 1 - dt; q = (p[a] - 1) / dt[a]; y[a] -= q * q + 2 * q + 1; return y
@functools.lru_cache(None)
def cuerda(m, d, br, var=0):   # seccion de violines: 8 arcos desafinados, ataque de arco y caja de madera
    n = int((d + .09) * SR); t = np.arange(n) / SR; y = np.zeros((n, 2)); r = np.random.default_rng(m * 7 + var)
    for i in range(8):
        f = hz(m) * 2 ** ((r.uniform(-13, 13) / 1200)) * (1 + .003 * np.sin(2 * np.pi * r.uniform(5, 6.4) * t + r.uniform(0, 6)) * np.minimum(1, t / .25)); a = (i / 7) * np.pi / 2; y += saw(f, n, r.random())[:, None] * [np.cos(a), np.sin(a)]
    y /= 5; ar = filt(r.standard_normal(n), [1800, 7000], 'band') * np.exp(-t * 60); e = np.minimum(1, t / .005) * np.where(t < d, .62 + .38 * np.exp(-t * 16), .62 * np.exp(-(t - d) * 55)); y = filt(y, min(9000, br)) * e[:, None] + .35 * ar[:, None]
    return filt(y + .35 * filt(y, [420, 620], 'band') + .4 * filt(y, [2300, 3600], 'band'), 190, 'high')
def nota(m, t, d, g, br=6500, gb='cue', sint=.8): ORQ.append(('violin' if m > 71 else 'viola' if m > 57 else 'chelo', t, d, m, g)); put(gb, cuerda(m, round(d, 4), br, int(t / S) % 3), t, g * sint)
@functools.lru_cache(None)
def golpe(k):
    if k == 'bombo': t = tt(.42); f = 47 + 150 * np.exp(-t * 42) + 420 * np.exp(-t * 260); return np.tanh(2.1 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5)) * np.minimum(1, (.42 - t) / .03) + .25 * filt(rnd.standard_normal(len(t)), 3500, 'high') * np.exp(-t * 330)
    if k == 'caja': t = tt(.34); w = rnd.standard_normal(len(t)); return np.tanh(1.7 * (.75 * np.sin(2 * np.pi * (185 * t + 9 * (1 - np.exp(-t * 60)) / 6)) * np.exp(-t * 21) + .75 * filt(w, [900, 9500], 'band') * (np.exp(-t * 15) + .5 * (np.exp(-((t - .012) * 300) ** 2) + np.exp(-((t - .024) * 300) ** 2)))))
    if k == 'cajon': t = tt(.7); w = rnd.standard_normal(len(t)); return np.tanh(2.3 * (np.sin(2 * np.pi * np.cumsum(165 + 130 * np.exp(-t * 45)) / SR) * np.exp(-t * 13) + .8 * filt(w, [600, 10500], 'band') * np.exp(-t * 9.5)))
    if k == 'hat': t = tt(.05); return filt(rnd.standard_normal(len(t)), 7500, 'high') * np.exp(-t * 95)
    if k == 'open': t = tt(.2); return filt(rnd.standard_normal(len(t)), 6800, 'high') * np.exp(-t * 17)
    if k == 'plato': t = tt(2.4); return np.stack([filt(rnd.standard_normal(len(t)), 3800, 'high') for _ in range(2)], 1) * (np.exp(-t * 2.1) * np.minimum(1, t / .002))[:, None]
    if k == 'boom': t = tt(1.9); return np.tanh(2.6 * np.sin(2 * np.pi * np.cumsum(33 + 75 * np.exp(-t * 7)) / SR) * np.exp(-t * 2.3)) + .5 * filt(rnd.standard_normal(len(t)), 900) * np.exp(-t * 7)
kicks = []
def bombo(t, g=1.): put('bat', golpe('bombo'), t, g); kicks.append((t, g))
def subida(t, d, g=.3): x = tt(d); u = x / d; w = rnd.standard_normal(len(x)); y = sum(filt(w, [f, f * 1.7], 'band') * np.clip(1 - abs(u * 5 - i), 0, 1) for i, f in enumerate((400, 800, 1600, 3200, 6000, 9000))); put('fx', y * u ** 2 + .16 * saw(np.geomspace(90, 1400, len(x)), len(x)) * u ** 3, t, g)
@functools.lru_cache(None)
def bajo(m, d):   # redondo y con dientes: sub limpio mas dos sierras que se abren
    t = tt(d); n = len(t); f = hz(m); e = np.minimum(1, t / .004) * np.minimum(1, (d - t) / .012); y = .5 * saw(f * 2 * 1.006, n) + .5 * saw(f * 2 * .994, n, .3) + .6 * saw(f, n, .5); L, H = filt(y, 380), filt(y, 2100); k = np.exp(-t * 13); return e * (np.sin(2 * np.pi * f * t) * .8 + .62 * np.tanh(1.9 * (L * (1 - k) + H * k)))
@functools.lru_cache(None)
def grunido(m, d, vel, v0=0):   # el "drop": el bajo habla, con un filtro que abre y cierra al ritmo
    t = tt(d); n = len(t); f = hz(m); o = .5 - .5 * np.cos(2 * np.pi * vel * t / (4 * S) + v0); y = np.tanh(2.8 * (saw(f * 2, n) + .8 * saw(f * 2 * 1.008, n, .4) + .5 * np.sin(2 * np.pi * f * 4 * t + 3.2 * o * np.sin(2 * np.pi * f * 2 * t))))
    b = [filt(y, 260), filt(y, [260, 700], 'band') * 1.3, filt(y, [700, 1700], 'band') * 1.5, filt(y, [1700, 4200], 'band') * 1.5]; w = [1, np.clip(o * 2.2, 0, 1), np.clip(o * 2.2 - .5, 0, 1), np.clip(o * 2.2 - 1.1, 0, 1)]
    return np.minimum(1, t / .004) * np.minimum(1, (d - t) / .012) * (.85 * np.sin(2 * np.pi * f * t) + .62 * np.tanh(1.4 * sum(p * q for p, q in zip(b, w))))
@functools.lru_cache(None)
def campana(m): t = tt(.55); f = hz(m); return (np.sin(2 * np.pi * f * t + 2.2 * np.exp(-t * 22) * np.sin(2 * np.pi * f * 3 * t)) + .4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 8) * np.minimum(1, t / .002)
c0 = lambda c: float(CB[c]); pasos = []; pie = -1
# LA REGLA DE ESTAS CANCIONES: todo lo fuerte cae en una pisada y en ninguna otra parte. Bombo, bajo y nota acentuada = pisar. Lo que suena entre medio va muy suave.
def ritmo(c):
    global B, S
    B = 60 / TEMPO[c]; S = B / 4
def sweep_(d): x = tt(d); return filt(rnd.standard_normal(len(x)), [1500, 6000], 'band') * np.sin(np.pi * x / d)
@functools.lru_cache(None)
def coro_s(m, d):   # voces "aaah" lejanas: es lo que da la grandeza
    n = int((d + .35) * SR); t = np.arange(n) / SR; r = np.random.default_rng(m); y = np.zeros((n, 2))
    for i in range(6): a = i / 5 * np.pi / 2; y += saw(hz(m) * 2 ** (r.uniform(-16, 16) / 1200) * (1 + .006 * np.sin(2 * np.pi * r.uniform(4.6, 5.8) * t + r.uniform(0, 6))), n, r.random())[:, None] * [np.cos(a), np.sin(a)]
    y = filt(y, [560, 820], 'band', 1) + .7 * filt(y, [980, 1300], 'band', 1) + .22 * filt(y, [2400, 3000], 'band', 1) + .25 * filt(y, 400); return y * (np.minimum(1, t / .09) * np.clip((d + .35 - t) / .35, 0, 1) ** 2)[:, None]
@functools.lru_cache(None)
def bronce_s(m, d):   # trompas y trombones: abren de golpe y se cierran
    n = int((d + .2) * SR); t = np.arange(n) / SR; y = np.zeros((n, 2))
    for i, c in enumerate((-9, -3, 4, 10)): y += saw(hz(m) * 2 ** (c / 1200), n, i * .23)[:, None] * [1 - i * .2, .4 + i * .2]
    L, H = filt(y, 420), filt(y, 1900); k = (np.minimum(1, t / .05) * (.35 + .65 * np.exp(-t * 3.2)))[:, None]; return np.tanh(.9 * (L * (1 - k) + H * k)) * (np.minimum(1, t / .012) * np.clip((d + .2 - t) / .2, 0, 1))[:, None]
@functools.lru_cache(None)
def timbal_s(m): t = tt(1.3); f = hz(m) * (1 + .12 * np.exp(-t * 30)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * np.exp(-t * 3) + .3 * np.sin(2 * np.pi * np.cumsum(f * 1.98) / SR) * np.exp(-t * 5) + .3 * filt(rnd.standard_normal(len(t)), 700) * np.exp(-t * 40)) * np.exp(-t * 3.4)
coro = lambda m, d: ('coro', m, d); bronce = lambda m, d: ('bronce', m, d); timbal = lambda m: ('timbal', m, .9); toca = lambda k, m, t, d, g: ORQ.append((k, t, d, m, g))
def pisa(t, pies, voces, raiz, hasta, nivel, fin=0, otro=False):   # pies: (-1,), (1,) o los dos. fin: hasta cuando se mantiene
    for p in pies: pasos.append({'t': round(t, 4), 's': p, 'a': len(pies) > 1, 'f': round(fin or t, 4)})
    dos = len(pies) > 1; pan = 0 if dos else .3 * pies[0]; bombo(t, .85 if otro else 1.12); put('bat', golpe('caja'), t, (.32, .42, .5)[nivel - 1] * (1.3 if dos else 1)); put('fx', campana(max(voces) - 12), t, .36, pan)
    if dos: put('bat', golpe('cajon'), t, .42 + .12 * nivel); put('fx', timbal(raiz + 12), t, .5)
    for j, m in enumerate(voces):   # la primera voz es la melodia y manda; la segunda solo acompana
        w = (1, .42, .42)[j]; nota(m - 12, t, S * 1.7, 1.18 * w, 5200, sint=1.5); nota(m, t, S * 1.3, (.30, .40, .55)[nivel - 1] * w, 4200, sint=1.5)
        if fin: nota(m - 12, t + S * 1.5, fin - t - S * 1.5, .5, 3400, sint=1.3)   # se mantiene: el arco no se levanta
    d = round(min(hasta - t, 2 * B) * .94, 4); otro or [toca('bajos', raiz + o, t, min(d, B * .9) if not fin else fin - t, .9 if o else .8) for o in (0, 12)]
    if nivel > 2 or dos: toca('taiko', 48, t, .5, .8 if dos else .5)
    if not otro: put('bajo', grunido(raiz, round((fin or t + d) - t, 4), 4 if nivel < 3 else 6, 0) if fin or (nivel > 1 and d > B * .8) else bajo(raiz, round(min(d, B * .8), 4)), t, 1.)
    if fin: put('fx', sweep_(.12), fin - .06, .22); [put('epi', bronce(raiz + o, round(fin - t, 4)), t, (.20, .27, .34)[nivel - 1]) for o in (12, 19, 24)]; put('fx', timbal(raiz + 12), t, .45)
PIE = {'I': (-1,), 'D': (1,), 'A': (-1, 1)}; SUELTA = 2.4   # corcheas que se mantiene un bloque largo
@functools.lru_cache(None)
def guia(m, d, br):   # voz electronica que canta la melodia completa: pulso hueco con ataque claro
    t = tt(d); n = len(t); f = hz(m); y = .5 * saw(f, n) - .5 * saw(f, n, .42) + .35 * saw(f * 2 * 1.003, n, .2); y = filt(y, [220, br], 'band', 1) + .5 * np.sin(2 * np.pi * f * t); return y * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .02) * (.45 + .55 * np.exp(-t * 9))
def pareja(m, ac): b = [x + o for x in ac for o in (-12, 0, 12) if 2 < m - (x + o) < 10]; return (m + 12, (max(b) if b else m - 12) + 12)

CALLA = []   # segundos en que TODO se corta un instante: el hueco de una nota que no hay que pisar
def mezcla(salida, volumen):
    duck = np.ones(N); hueco = np.ones(N); e = lambda g: 1 - .68 * min(1, g) * np.exp(-tt(.3) * 11) * np.minimum(1, (.3 - tt(.3)) / .05)
    for t, g in kicks: i = int(t * SR); q = e(g)[:N - i]; duck[i:i + len(q)] = np.minimum(duck[i:i + len(q)], q)
    def sala(d, k, hp): ir = rnd.standard_normal((int(d * SR), 2)) * np.exp(-tt(d) * k)[:, None]; ir = filt(filt(ir, 6500), hp, 'high'); return ir / np.sqrt((ir ** 2).sum(0))
    for t in {p['t'] for p in pasos}:   # el coro y los bronces se apartan en cada pisada y vuelven a crecer: respiran con los pies
        x = tt(.36); q = 1 - .92 * np.exp(-(x / .19) ** 4); i = int(max(0, t - .015) * SR); q = q[:N - i]; hueco[i:i + len(q)] = np.minimum(hueco[i:i + len(q)], q)
    SF = '/usr/share/sounds/sf3/MuseScore_General.sf3'   # apt-get install fluidsynth musescore-general-soundfont; pip install mido
    # banco, programa, adelanto (s) para que el ataque caiga justo, volumen, paneo, se aparta en las pisadas
    INS = {'violin': (20, 48, .07, 2.4, -.35, 0), 'viola': (30, 48, .08, 1.35, .1, 0), 'chelo': (40, 48, .08, 2.0, .35, 0), 'bajos': (50, 48, .03, .55, .2, 0), 'vuelo': (25, 48, .07, 3.4, .5, 1), 'coro': (0, 52, .06, .52, 0, 1), 'trompa': (0, 60, .03, .50, -.4, 1), 'trompeta': (0, 56, .02, .75, .3, 1), 'bronce': (0, 57, .02, .36, .25, 1), 'timbal': (0, 47, .0, 1.5, -.1, 0), 'taiko': (0, 116, .0, 1.2, 0, 0), 'campanas': (0, 14, .0, 1.5, .4, 1), 'pizz': (0, 45, .0, 2.6, -.1, 0), 'fagot': (0, 70, .03, 1.1, .15, 0), 'picolo': (0, 72, .03, 1.5, .35, 0), 'glock': (0, 9, .0, 1.3, -.4, 0)}; INS.update(globals().get('EXTRA', {}))   # EXTRA: instrumentos propios de una cancion; banco 128 = bateria
    def orquesta(k):
        ev = []; b, p, ad, *_ = INS[k]; r = np.random.default_rng(len(k) * 31)
        for q, t, d, m, g in ORQ:
            if q == k: v = int(np.clip(127 * np.sqrt(min(1, g / 1.15)) * r.uniform(.94, 1.03), 1, 127)); t = max(0, t - ad + (r.normal(0, .004) if g < .7 else 0)); ev += [(t, 1, m, v), (t + max(.04, d - .012), 0, m, 0)]
        if not ev: return np.zeros((N, 2))
        f = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); f.tracks.append(tr); kit = b == 128; ch = 9 if kit else 0; tr += [mido.MetaMessage('set_tempo', tempo=500000)] + ([] if kit else [mido.Message('control_change', control=0, value=b)]) + [mido.Message('program_change', program=p, channel=ch)]; y = 0
        for t, on, m, v in sorted(ev): T = round(t * 1920); tr.append(mido.Message('note_on' if on else 'note_off', note=int(m), velocity=v, time=T - y, channel=ch)); y = T
        h = os.path.join(tempfile.gettempdir(), 'orq-' + hashlib.md5(repr((b, p, sorted(ev), N)).encode()).hexdigest() + '.npy')
        if os.path.exists(h): return np.load(h).astype(float)
        with tempfile.TemporaryDirectory() as dd:
            f.save(dd + '/a.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-r', str(SR), '-g', '1', '-R', '0', '-C', '0', '-o', 'synth.polyphony=512', '-F', dd + '/a.wav', SF, dd + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); x = wf.read(dd + '/a.wav')[1] / 32768.
        y = np.zeros((N, 2)); x = x[:N]; y[:len(x)] = x; np.save(h, y.astype('f4')); return y
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as ex: OR = dict(zip(INS, ex.map(orquesta, INS)))
    def paneo(x, p): m = x.mean(1, keepdims=True); a = (p + 1) * np.pi / 4; return .55 * x + .8 * m * np.array([np.cos(a), np.sin(a)])
    H = hueco[:, None]; D = duck[:, None]; orq = np.zeros((N, 2)); GO = float(os.environ.get('ORQ', 1.85))
    for k, (b, p, ad, g, pn, ap) in INS.items(): orq += paneo(OR[k], pn) * g * (H if ap else .5 + .5 * D)
    if os.environ.get('PISTAS'): print({k: round(20 * np.log10(np.sqrt((OR[k] ** 2).mean()) * INS[k][3] * GO + 1e-6), 1) for k in INS if OR[k].any()}, {k: round(20 * np.log10(np.sqrt((v ** 2).mean()) + 1e-6), 1) for k, v in bus.items()})
    orq = filt(orq, 45, 'high') * GO; orq = orq - .45 * filt(orq, [170, 420], 'band', 1) + .45 * filt(orq, 2600, 'high', 1)   # menos barro, mas brillo
    wet = sg.oaconvolve(bus['cue'] + .5 * bus['epi'] + .35 * bus['fx'], sala(2.0, 3.2, 350), axes=0)[:N]; wb = sg.oaconvolve(bus['bat'], sala(.6, 9, 500), axes=0)[:N]; salon = sg.oaconvolve(orq, sala(3.4, 2.0, 220), axes=0)[:N]
    D2 = D; bj = filt(bus['bajo'], 38, 'high') * D2
    golpe_ = bus['bat'] + .5 * filt(bus['bat'], [1800, 6000], 'band', 1) + .35 * filt(bus['bat'], [70, 130], 'band', 1)
    mx = golpe_ * .64 + wb * .08 + bj * .50 + (bus['cue'] * 1.0 + wet * .20) * (.35 + .65 * D) + bus['fx'] * .42 + bus['epi'] * .5 * H + orq + salon * .15
    for t in CALLA: x = tt(.30); q = 1 - .80 * np.minimum(1, x / .012) * np.clip((.30 - x) / .12, 0, 1); i = int(max(0, t - .012) * SR); q = q[:N - i]; mx[i:i + len(q)] *= q[:, None]
    tm = np.arange(N) / SR; vol = 10 ** (np.interp(tm, *zip(*volumen)) / 20)[:, None]; mx = filt(mx, 30, 'high'); mx = np.tanh((mx + .08 * filt(mx, 5000, 'high', 1)) * .72) * vol; f = int(.01 * SR); mx[-f:] *= np.linspace(1, 0, f)[:, None]; mx *= .66 / np.abs(mx).max(); wf.write(salida, SR, (mx * 32767).astype(np.int16)); return mx
