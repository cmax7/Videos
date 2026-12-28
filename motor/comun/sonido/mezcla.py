"""Mezcla comun de los videos: cancion de fondo, efectos y voz con los volumenes que la persona aprobo en el templo. Lo usa juegos/<juego>/audio.py.
Capas: M orquesta o golpes con peso, F efectos, C cancion de fondo, L voz. Al hablar, todo baja solo; la cancion baja pero no desaparece.
La cancion y la orquesta suenan con instrumentos grabados de verdad (fluidsynth + MuseScore General)."""
import os, subprocess, json, warnings, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
R = 48000; RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); T = lambda d: np.arange(int(d * R)) / R; P = lambda m: 440 * 2 ** ((m - 69) / 12)
FONDO, VOZ = .0274, .19   # volumen aprobado de la cancion de fondo (28 de diciembre de 2026) y de la voz. No cambiar sin que lo pida
SF = next((f for f in ('/usr/share/sounds/sf3/MuseScore_General_Full.sf3', '/usr/share/sounds/sf3/MuseScore_General.sf3') if os.path.exists(f)), None)
pb = lambda x, f, k='low', o=1: sg.sosfilt(sg.butter(o, f, k, fs=R, output='sos'), x, axis=0)
def lee_plan(juego):
    """El guion de plan.mjs como diccionario: duration, cues, voces, prefijo, momentos y lo que agregue el juego."""
    f = os.path.join(RAIZ, 'juegos', juego, 'plan.mjs'); return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import * as p from {json.dumps(f)}; const s = {{}}; for (const [k, v] of Object.entries(p)) if (typeof v !== 'function') s[k] = v; console.log(JSON.stringify({{ ...s, ...p.plan() }}))"]))
class Mezcla:
    def __init__(s, D, semilla=11): s.D, s.N, s.az = D, int(D * R), np.random.default_rng(semilla); s.M, s.F, s.L = (np.zeros((s.N + 4 * R, 2)) for _ in range(3)); s.C = np.zeros((s.N, 2)); s.dicho = []; s.falta = []
    # ---- poner algo en un segundo. pan: -1 izquierda, 1 derecha
    def pon(s, capa, x, t, g=1., pan=0.): i = int(max(0, t) * R); p = max(-.9, min(.9, pan)); x = np.stack([x * np.sqrt(1 - p), x * np.sqrt(1 + p)], 1) if x.ndim == 1 else x; x = x[:max(0, len(capa) - i)]; capa[i:i + len(x)] += x * g
    # ---- materiales para efectos
    def ruido(s, d, a, b): x = sg.sosfilt(sg.butter(2, [a, b], 'band', fs=R, output='sos'), s.az.normal(size=int(d * R))); return x / abs(x).max()
    def aire(s, d, a=300, b=3000): return s.ruido(d, a, b) * np.sin(np.pi * np.linspace(0, 1, int(d * R))) ** 2
    def bum(s, f=50, d=.9, k=5): t = T(d); return np.sin(2 * np.pi * (f * t + f * .03 * (1 - np.exp(-t * 16)))) * np.exp(-t * k)
    def campana(s, m, d=1.6, k=3): t = T(d); f = P(m); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 4) + .16 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9)) * np.exp(-t * k) * np.minimum(1, t * 400) * np.minimum(1, (d - t) * 20)
    def piedra(s, d=.12, f=170): t = T(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 45) + .8 * s.ruido(d, 300, 2600) * np.exp(-t * 50)
    def eco(s, x, d=2.2, g=.35): r = s.ruido(d, 150, 3500) * np.exp(-T(d) * 3.0); y = sg.fftconvolve(x, r)[:len(x) + len(r)]; y = y / abs(y).max() * abs(x).max() * g; y[:len(x)] += x; return y
    # ---- instrumentos de verdad. notas: [(segundo, canal, tono, dura, fuerza)], programas: {canal: instrumento General MIDI}
    def toca(s, notas, programas, sala=90, desde=0.):
        import mido
        if not SF: raise SystemExit('Falta la orquesta: apt-get install -y fluidsynth musescore-general-soundfont && pip install mido')
        ev = sorted(e for t, c, m, d, v in notas for e in ((t, 1, c, m, v), (t + d, 0, c, m, 0))); mf = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=500000)); u = 0; base = f'/tmp/mezcla-{os.getpid()}'
        for c, p in programas.items(): tr.append(mido.Message('program_change', channel=c, program=p)); tr.append(mido.Message('control_change', channel=c, control=91, value=sala))
        for t, on, c, m, v in ev: w = int(max(0, t) * 960); tr.append(mido.Message('note_on' if on else 'note_off', channel=c, note=int(m), velocity=int(max(0, min(127, v))), time=max(0, w - u))); u = max(u, w)
        mf.save(base + '.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.6', '-r', str(R), '-F', base + '.wav', SF, base + '.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); o = wf.read(base + '.wav')[1].astype(float) / 32768; [os.remove(base + e) for e in ('.mid', '.wav')]
        o = o[int(desde * R):][:len(s.M)]; y = np.zeros_like(s.M); y[:len(o)] = o; return y
    def orquesta(s, notas, programas, nivel=.062): y = s.toca(notas, programas); s.M += y / (np.sqrt((y[:s.N] ** 2).mean()) + 1e-9) * nivel
    def cancion(s, notas, programas, sube_desde=None, nivel=FONDO):
        """Musica de fondo pareja y con eco de sala. `notas` trae la cancion DOS veces seguidas: se usa la segunda, asi el comienzo ya trae la resonancia del final y el bucle no se nota."""
        C = s.toca(notas, programas, 110, s.D); C = pb(pb(C, 80, 'high', 2), 3200); nv = np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1, .6, fs=R, output='sos'), (C ** 2).mean(1)), 1e-4)); C = (C / np.maximum(nv, .2)[:, None] ** .7)[:s.N]; C /= np.sqrt((C ** 2).mean())
        h = np.zeros((s.N, 2)); d = 1.9; n = int(d * R); r = np.random.default_rng(5).normal(size=(n, 2)) * np.exp(-T(d) * 3.4)[:, None]; r = sg.sosfilt(sg.butter(1, [250, 2600], 'band', fs=R, output='sos'), r, axis=0); i0 = int(.04 * R); h[i0:i0 + n] = (r / np.sqrt((r ** 2).sum(0)) * .50)[:s.N - i0]
        for k, (i, g) in enumerate(((.24, .34), (.48, .17), (.72, .08))): h[int(i * R), k % 2] += g; h[int((i + .013) * R), 1 - k % 2] += g * .7
        C = C + np.fft.irfft(np.fft.rfft(C, axis=0) * np.fft.rfft(h, axis=0), s.N, axis=0); C *= nivel / np.sqrt((C ** 2).mean()); u = np.arange(s.N) / R
        if sube_desde is not None: C *= (1 + .22 * np.clip((u - sube_desde) / .6, 0, 1) * np.clip((s.D - u) / .4, 0, 1))[:, None]   # el cierre va un poco mas arriba
        s.C += C
    # ---- voz oficial, ya grabada con herramientas/grabar_voz.py
    def voz(s, prefijo, voces, mas={}):
        for n, t, *_ in voces:
            f = os.path.join(RAIZ, 'voces', 'Achird', f'{prefijo}-{n}.wav')
            if not os.path.exists(f): s.falta.append(n); continue
            r, x = wf.read(f); x = sg.resample_poly(x.astype(float) / 32768, R // r, 1); x = x / np.sqrt((x[abs(x) > .02] ** 2).mean()) * VOZ; k = int(.012 * R); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); s.pon(s.L, np.tanh(x * 1.15), t, mas.get(n, 1)); s.dicho.append((n, t, t + len(x) / R)); print(f'{n:10s} {t:6.2f} a {t + len(x) / R:6.2f}')
        if s.falta: print('FALTA GRABAR:', ', '.join(s.falta))
    def llamados(s, cues):
        """Sonidos de los dibujos del cierre (escribir, compartir, seguir), calzados con la animacion."""
        for c in cues:
            k = c.get('k', 1.2); a = c['a']; q = lambda u: a + u / k
            if c.get('vis') == 'escribir': [s.pon(s.F, s.campana(98, .04, 90), q(.45 + .1 * i), .05, .1) for i in range(9)]; s.pon(s.F, s.campana(88, .5, 8), q(1.84), .10)
            if c.get('vis') == 'compartir': s.pon(s.F, s.aire(.4, 700, 6000), q(.62), .13); [s.pon(s.F, s.campana(m, .5, 9), q(1.22 + .06 * i), .08) for i, m in enumerate((86, 90, 93))]
            if c.get('vis') == 'seguir': s.pon(s.F, s.campana(84, .15, 26), q(.86), .12); s.pon(s.F, s.campana(91, .6, 8), q(.93), .10)
    def escribe(s, salida, pistas=None):
        N, k = s.N, int(.05 * R); M, F, L = s.M[:N].copy(), s.F[:N].copy(), s.L[:N]; [x.__setitem__(slice(-k, None), x[-k:] * np.linspace(1, 0, k)[:, None]) for x in (M, F)]
        e = sg.sosfiltfilt(sg.butter(1, 6, fs=R, output='sos'), abs(L[:, 0])); h = np.clip(e / .05, 0, 1)[:, None]; C = s.C * (1 - .35 * h); b = M * (1 - .68 * h) + F * .78 * (1 - .63 * h) + C; rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); v = e > .05
        if v.any(): d = rms(L[v]) - rms(b[v]); print(f"{'OK   ' if d > 6 else 'MIRAR'} voz sobre el resto: {d:.1f} dB")
        x = np.tanh((b + L) * 1.15); g = .84 / max(abs(x).max(), 1e-6) if s.dicho else 1.; x *= g; wf.write(salida, R, (x * 32767).astype('i2'))
        if pistas: [wf.write(f'{pistas}-{n}.wav', R, (np.clip(y * g * 1.15, -1, 1) * 32767).astype('i2')) for n, y in (('cancion', C), ('resto', b - C + L))]
        print('listo', salida, round(s.D, 2), 's')
