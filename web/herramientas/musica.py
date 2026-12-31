"""Una cancion en bucle por mundo, con los instrumentos y la sala de los videos (motor/comun/sonido/mezcla.py).
python3 web/herramientas/musica.py [nombre...]   -> web/musica/<nombre>.mp3. Cada archivo trae un poco de mas a cada lado: la web repite un tramo de largo exacto y el corte no se oye.
Requiere: apt-get install fluidsynth musescore-general-soundfont, pip install numpy scipy mido."""
import os, sys, json, random, subprocess, re, numpy as np, scipy.io.wavfile as wf
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido')); from mezcla import Mezcla, R
SAL = os.path.join(A, '..', 'musica'); os.makedirs(SAL, exist_ok=True); ANTES = .5
NOTA = dict(c=0, d=2, e=4, f=5, g=7, a=9, b=11)
def mid(s): m = re.fullmatch(r'([a-g])([#b]?)(\d)', s); return NOTA[m[1]] + {'#': 1, 'b': -1, '': 0}[m[2]] + 12 * (int(m[3]) + 1)
def ac(n): m = re.fullmatch(r'([A-G])([#b]?)(m?)(7|M7)?', n); r = NOTA[m[1].lower()] + {'#': 1, 'b': -1, '': 0}[m[2]]; t = 3 if m[3] else 4; return r, [r, r + t, r + 7] + ([r + (11 if m[4] == 'M7' else 10)] if m[4] else [])
def voces(n, base=55): r, a = ac(n); return sorted(base + (x - base) % 12 for x in a)
# canal: 0 melodia, 1 segunda voz, 2 acordes, 3 bajo, 4 arpegio, 5 colchon, 9 percusion
def tema(d):
    P = 60 / d['ppm']; C = d['acordes'].split(); L = [c.strip() for c in d['melodia'].split('|')]; n_ = len(C) * d.get('pasadas', 2); D = n_ * 4 * P; az = random.Random(3); E = []; sw = d.get('swing', 0)
    def n(c, m, i, b, l, v):
        b2 = b + (sw if abs(b % 1 - .5) < .01 else 0)
        for k in (0, 1): E.append((max(0, (i * 4 + b2) * P + k * D + az.uniform(-.004, .005)), c, m, max(.05, l * P), int(max(1, min(120, v + az.uniform(-4, 4))))))
    for i in range(n_):
        k = i % len(C); ps = i // len(C); r, a = ac(C[k]); v = voces(C[k], d.get('alto', 55)); baj = 36 + r if r < 9 else 24 + r
        b = 0
        for t in L[k % len(L)].split():
            m, l = t.split('/'); l = float(l)
            if m != '-': x = mid(m); n(0, x, i, b, l * .92, 84); (ps % 2 and d.get('doble', 1)) and n(1, x + d.get('salto', 12), i, b, l * .8, 54)
            b += l
        for (bb, l, q) in d['bajo']: n(3, baj + q, i, bb, l, 86)
        for (bb, l, f) in d['comp']: [n(2, x, i, bb, l, f) for x in v]
        if 'arp' in d and (ps or d.get('arp_siempre')): [n(4, (v + [v[0] + 12, v[1] + 12])[x], i, e * d.get('arp_paso', .5), d.get('arp_paso', .5) * .8, 50 if e % 2 else 60) for e, x in enumerate(d['arp'])]
        if d.get('colchon'): [n(5, x, i, 0, 3.95, d['colchon']) for x in v]
        for m, golpes in d['bat'].items():
            for bb, f in golpes: n(9, m, i, bb, .1, f)
        if k == len(C) - 1: [n(9, m, i, 3 + j * .25, .1, 52 + 8 * j) for j, m in enumerate(d.get('redoble', (47, 47, 45, 43)))]
    return D, E
corch = lambda f1, f2: [(e / 2, f1 if e % 2 == 0 else f2) for e in range(8)]
# EL CARACTER (pedido de la persona: "suena un poco infantil, quiero que sea mas seria, mas desafiante"): tono menor, registro grave, motivos cortos que insisten y tambores
# hondos. Nada de xilofono, marimba, caja de musica, silbidos ni melodias saltarinas. Tensa y decidida, nunca triste ni apurada.
hondo = lambda f=84: {41: [(0, f), (1.5, f - 26), (3, f - 16)], 36: [(0, f - 4), (2.5, f - 18)]}
T = {
 'menu': dict(ppm=96, prog={0: 60, 1: 48, 2: 48, 3: 32, 4: 0, 5: 48}, alto=48, salto=0, acordes='Am F C G Am F Dm E', colchon=26, arp=[0, 2, 3, 2, 1, 2, 3, 2], arp_siempre=1,
   melodia='a3/1.5 e4/.5 f4/1 e4/1 | c4/1.5 d4/.5 e4/2 | g4/1.5 e4/.5 d4/1 c4/1 | d4/2 b3/1 g3/1 | a3/1 c4/.5 e4/.5 a4/1 g4/1 | f4/1.5 e4/.5 c4/2 | d4/1 f4/.5 e4/.5 d4/1 c4/1 | b3/1.5 c4/.5 b3/1 g#3/1',
   bajo=[(0, 1.4, 0), (1.5, .9, 0), (2.5, 1.3, 7)], comp=[(0, .3, 44), (1.5, .3, 40), (2.5, .3, 42)], bat={**hondo(80), 42: corch(26, 34)}, redoble=(41, 41, 43, 45)),
 'mapache': dict(ppm=100, prog={0: 26, 1: 42, 2: 45, 3: 32, 4: 45, 5: 44}, alto=48, salto=-12, acordes='Dm Dm Bb A7 Gm Dm A7 Dm', colchon=22, arp=[0, 2, 1, 2, 3, 2, 1, 2], arp_siempre=1,
   melodia='d4/.75 e4/.25 f4/1 -/.5 e4/.5 c#4/1 | d4/1.5 -/.5 a3/2 | bb3/.75 d4/.25 f4/1 -/.5 e4/.5 d4/1 | c#4/2 a3/1 -/1 | g3/.75 a3/.25 bb3/1 d4/1 g4/1 | f4/1.5 e4/.5 d4/2 | c#4/.75 d4/.25 e4/1 g4/1 e4/1 | d4/2 a3/1 -/1',
   bajo=[(0, .8, 0), (1.5, .4, 0), (2, .8, 7), (3.5, .4, 0)], comp=[(1, .2, 46), (2.5, .2, 42)], bat={36: [(0, 66), (2.5, 50)], 37: [(1, 42), (3, 46)], 42: corch(24, 36), 41: [(3.5, 50)]}, redoble=(37, 37, 41, 41)),
 'pinguinos': dict(ppm=120, prog={0: 0, 1: 48, 2: 48, 3: 32, 4: 45, 5: 44}, alto=52, salto=0, acordes='Em C Am B7 Em G Am B7', colchon=26, arp=[0, 2, 3, 2, 0, 2, 3, 2], arp_siempre=1,
   melodia='e4/.5 -/.5 g4/.5 b4/.5 -/1 a4/.5 g4/.5 | e4/.5 -/.5 g4/.5 c5/.5 b4/2 | a4/.5 -/.5 c5/.5 e5/.5 -/1 d5/.5 c5/.5 | b4/1 f#4/1 d#4/1 f#4/1 | e4/.5 b4/.5 e5/1 d5/1 b4/1 | d5/.5 b4/.5 g4/1 b4/2 | c5/.5 a4/.5 e4/1 a4/1 c5/1 | b4/1.5 a4/.5 f#4/1 d#4/1',
   bajo=[(e / 2, .35, 0) for e in range(8)], comp=[(0, .25, 50), (1.5, .25, 46), (3, .25, 48)], bat={36: [(0, 80), (1.5, 58), (2, 70)], 41: [(3, 66), (3.5, 58)], 42: corch(36, 28), 37: [(1, 40), (3, 44)]}, redoble=(43, 43, 41, 41)),
 'bolita': dict(ppm=112, prog={0: 4, 1: 48, 2: 48, 3: 38, 4: 0, 5: 89}, alto=50, salto=0, acordes='Am Am F F Dm Dm E E7', colchon=30, arp=[0, 3, 2, 3, 1, 3, 2, 3], arp_siempre=1,
   melodia='a4/1.5 -/.5 e4/1 g4/1 | a4/2 -/1 c5/1 | c5/1.5 -/.5 a4/1 f4/1 | a4/2 -/2 | d5/1.5 -/.5 a4/1 c5/1 | d5/1 f5/1 e5/1 d5/1 | b4/1.5 -/.5 g#4/1 b4/1 | e5/2 d5/1 b4/1',
   bajo=[(0, .6, 0), (.75, .2, 0), (1.5, .4, 0), (2, .6, 0), (2.75, .2, 0), (3.5, .4, 7)], comp=[(2.5, .4, 34)], bat={36: [(b, 78) for b in range(4)], 42: corch(26, 40), 37: [(1, 42), (3, 46)], 41: [(3.5, 54)]}, redoble=(41, 41, 43, 43)),
 'ene': dict(ppm=92, prog={0: 0, 1: 42, 2: 4, 3: 32, 4: 45, 5: 89}, alto=50, salto=-12, acordes='Cm Cm Ab Bb Cm Fm Ab G7', colchon=34, arp=[0, 2, 3, 2, 4, 2, 3, 2],
   melodia='g4/2 eb4/1 f4/1 | g4/1.5 c5/.5 bb4/2 | c5/1.5 bb4/.5 ab4/1 g4/1 | f4/2 d4/2 | eb4/1 g4/1 c5/1 d5/1 | c5/1.5 ab4/.5 f4/2 | eb4/1 ab4/1 c5/1 bb4/1 | b4/2 g4/1 f4/1',
   bajo=[(0, 1.4, 0), (2, 1.4, 7)], comp=[(0, 1.3, 40), (2.5, 1.2, 36)], bat={36: [(0, 58), (2.5, 46)], 37: [(1, 30), (3, 34)], 42: corch(30, 24)}, redoble=(41, 41, 41, 41)),
 'baldosas': dict(ppm=92, prog={0: 77, 1: 52, 2: 43, 3: 43, 4: 45, 5: 52}, alto=48, salto=-12, acordes='Em Em C D Em Am B B7', colchon=36, arp=[0, 2, 3, 2, 0, 2, 3, 4],
   melodia='e4/2 g4/1 f#4/1 | e4/1.5 d4/.5 b3/2 | c4/1 e4/1 g4/1.5 f#4/.5 | d4/2 f#4/1 a4/1 | b4/2 g4/1 e4/1 | a4/1.5 g4/.5 e4/2 | d#4/1 f#4/1 b4/1.5 a4/.5 | f#4/2 d#4/2',
   bajo=[(0, 1.9, 0), (2.5, 1.3, 0)], comp=[(0, .3, 50), (1.5, .3, 44), (3, .3, 46)], bat={41: [(0, 96), (1.5, 66), (2, 74), (3, 84), (3.5, 60)], 36: [(0, 84), (3, 60)], 45: [(2.5, 52)], 37: [(1, 30)]}, redoble=(45, 43, 41, 41)),
 'autos': dict(ppm=122, prog={0: 81, 1: 48, 2: 89, 3: 38, 4: 81, 5: 89}, alto=45, salto=0, acordes='Am Am F G Am C Dm E', colchon=42, arp=[0, 0, 3, 0, 2, 0, 3, 2, 0, 0, 3, 0, 2, 3, 2, 0], arp_paso=.25, arp_siempre=1,
   melodia='a4/2.5 g4/.5 e4/1 | a4/1.5 c5/.5 b4/1 g4/1 | f4/2.5 e4/.5 c4/1 | d4/1.5 e4/.5 g4/2 | a4/2 e5/1 d5/1 | c5/1.5 b4/.5 g4/2 | f4/1 a4/1 d5/1 c5/1 | b4/2 g#4/1 e4/1',
   bajo=[(e / 2, .4, 0) for e in range(8)], comp=[(0, 1.9, 30), (2.5, 1.2, 30)], bat={36: [(b, 98) for b in range(4)], 40: [(1, 74), (3, 80)], 42: [(e / 4, 24 if e % 2 else 38) for e in range(16)], 41: [(2.75, 60), (3.5, 66)]}, redoble=(45, 43, 41, 41)),
 'cartas': dict(ppm=96, prog={0: 0, 1: 42, 2: 4, 3: 32, 4: 26, 5: 48}, alto=50, salto=-12, acordes='Gm Eb Cm D7 Gm Bb Cm D7', colchon=22, arp=[0, 2, 3, 2, 1, 2, 3, 2], swing=.1,
   melodia='g4/1.5 bb4/.5 a4/1 g4/1 | eb4/1.5 g4/.5 bb4/2 | c5/1 bb4/.5 g4/.5 eb4/1 g4/1 | f#4/2 a4/1 c5/1 | bb4/1.5 a4/.5 g4/1 d4/1 | f4/1.5 d4/.5 bb3/2 | c4/1 eb4/1 g4/1 a4/1 | f#4/1.5 d4/.5 a3/1 c4/1',
   bajo=[(0, .9, 0), (1, .9, 7), (2, .9, 12), (3, .9, 7)], comp=[(.5, .4, 40), (2.5, .5, 42)], bat={51: [(0, 40), (1, 36), (1.5, 26), (2, 40), (3, 36), (3.5, 26)], 37: [(1, 32), (3, 36)], 36: [(0, 52), (2.5, 42)], 42: [(1, 34), (3, 34)]}, redoble=(41, 41, 41, 41)),
 'agua': dict(ppm=104, prog={0: 11, 1: 48, 2: 4, 3: 32, 4: 46, 5: 89}, alto=50, salto=-12, acordes='Bm G D A Bm G Em F#7', colchon=30, arp=[0, 2, 3, 4, 3, 2, 1, 2], arp_siempre=1,
   melodia='b3/1.5 d4/.5 f#4/2 | g4/1 f#4/.5 e4/.5 d4/2 | f#4/1.5 a4/.5 d5/1 a4/1 | e4/2 c#4/1 e4/1 | f#4/1 b4/1 d5/1.5 c#5/.5 | b4/1.5 a4/.5 g4/2 | e4/1 g4/1 b4/1 g4/1 | f#4/2 a#3/1 c#4/1',
   bajo=[(0, 1.2, 0), (1.5, .4, 0), (2, 1.2, 7), (3.5, .4, 0)], comp=[(.5, .4, 34), (2.5, .4, 36)], bat={36: [(0, 66), (2, 52)], 37: [(1, 32), (3, 38)], 42: corch(28, 22), 41: [(3.5, 48)]}, redoble=(41, 41, 43, 43)),
 'volcan': dict(ppm=122, prog={0: 57, 1: 48, 2: 48, 3: 38, 4: 48, 5: 48}, alto=48, salto=0, acordes='Dm Dm Bb C Dm Gm A A7', arp=[0, 0, 2, 0, 3, 0, 2, 0, 0, 0, 2, 0, 3, 2, 1, 0], arp_paso=.25, arp_siempre=1, colchon=30,
   melodia='d3/1.5 d3/.5 f3/1 e3/1 | d3/1.5 a3/.5 a3/2 | bb3/1.5 a3/.5 f3/1 d3/1 | e3/2 g3/1 c4/1 | d4/1.5 c4/.5 a3/1 f3/1 | g3/1.5 bb3/.5 d4/2 | c#4/1.5 b3/.5 a3/1 e3/1 | g3/1 e3/1 c#3/1 a3/1',
   bajo=[(e / 2, .35, 0) for e in range(8)], comp=[(0, .25, 54), (.75, .2, 46), (1.5, .25, 52), (2.5, .25, 50)], bat={41: [(0, 98), (.75, 64), (1.5, 82), (2.5, 84), (3, 66), (3.5, 74)], 36: [(0, 92), (1.5, 70), (2.5, 74)], 42: corch(30, 36)}, redoble=(45, 43, 41, 41)),
}
for k in (sys.argv[1:] or T):
    d = T[k]; D, E = tema(d); M = Mezcla(D); M.cancion(E, d['prog'], nivel=.12); C = M.C; C *= min(1, .84 / np.abs(C).max()); q = int(ANTES * R); X = np.concatenate([C[-q:], C, C[:q]]); w = f'/tmp/musica-{k}.wav'; wf.write(w, R, (X * 32767).astype(np.int16)); s = os.path.join(SAL, k + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', '-joint_stereo', '1', s], check=True); os.remove(w); rms = np.sqrt((C ** 2).mean()); emp = np.abs(C[0] - C[-1]).max()
    print(f'{k:10} {D:.4f} s  {os.path.getsize(s) // 1024} KB  volumen {20 * np.log10(rms):.1f} dB  pico {np.abs(C).max():.2f}  salto del empalme {emp:.4f}')
json.dump({k: round(tema(d)[0], 6) for k, d in T.items()}, open('/tmp/duras.json', 'w')); print(open('/tmp/duras.json').read())
