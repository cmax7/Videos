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
T = {
 'menu': dict(ppm=108, prog={0: 12, 1: 9, 2: 45, 3: 32, 4: 46, 5: 48}, acordes='C Am F G C Am F G F G Em Am F G C C', pasadas=1, colchon=30, arp=[0, 1, 2, 3, 2, 1, 2, 3], arp_siempre=1,
   melodia='g4/.5 c5/.5 e5/1 d5/.5 c5/.5 g4/1 | a4/.5 c5/.5 e5/1 d5/.5 c5/.5 a4/1 | f4/.5 a4/.5 c5/1 d5/.5 c5/.5 a4/1 | g4/.5 b4/.5 d5/1 e5/.5 d5/.5 b4/1 | e5/.5 g5/.5 e5/1 d5/.5 c5/.5 g4/1 | a4/.5 c5/.5 e5/1 g5/.5 e5/.5 c5/1 | a4/.5 c5/.5 f5/1 e5/.5 d5/.5 c5/1 | d5/1 b4/1 g4/2 | a5/.75 g5/.25 f5/1 c5/1 f5/1 | b4/.5 d5/.5 g5/1 f5/.5 d5/.5 b4/1 | g5/.75 f5/.25 e5/1 b4/1 e5/1 | c5/.5 e5/.5 a5/1 g5/.5 e5/.5 c5/1 | f5/.5 e5/.5 d5/.5 c5/.5 a4/1 c5/1 | d5/.5 c5/.5 b4/.5 a4/.5 g4/1 b4/1 | c5/1 e5/1 g5/1 e5/1 | c5/1.5 -/.5 g4/.5 a4/.5 b4/1',
   bajo=[(0, .9, 0), (1.5, .4, 0), (2, .9, 7), (3, .9, 0)], comp=[(.5, .3, 50), (1.5, .3, 54), (2.5, .3, 50), (3.5, .3, 54)], bat={36: [(0, 78), (2, 72)], 39: [(1, 48), (3, 52)], 70: corch(34, 46), 76: [(1.5, 40), (3.5, 44)]}),
 'mapache': dict(ppm=104, prog={0: 70, 1: 71, 2: 45, 3: 32, 4: 45}, salto=12, acordes='Dm Dm A7 Dm Gm Dm A7 Dm', arp=[0, 2, 1, 2, 3, 2, 1, 2], swing=.12,
   melodia='d3/.5 -/.5 f3/.5 -/.5 a3/.5 g#3/.5 a3/.5 -/.5 | d4/.5 -/.5 c#4/.5 d4/.5 a3/1 -/1 | g3/.5 -/.5 e3/.5 -/.5 c#3/.5 e3/.5 g3/.5 -/.5 | f3/.5 e3/.5 d3/1 -/2 | g3/.5 a3/.5 bb3/.5 -/.5 d4/.5 bb3/.5 g3/.5 -/.5 | f3/.5 g3/.5 a3/.5 -/.5 d4/1 a3/1 | c#4/.5 bb3/.5 a3/.5 g3/.5 e3/.5 g3/.5 c#3/1 | d3/1 a3/.5 -/.5 d3/1 -/1',
   bajo=[(0, .5, 0), (1, .4, 7), (2, .5, 0), (3, .4, 7)], comp=[(1, .2, 58), (3, .2, 58), (3.5, .2, 44)], bat={36: [(0, 60)], 37: [(1, 50), (3, 54)], 42: corch(30, 44), 76: [(2.5, 42)], 77: [(3.5, 40)]}, redoble=(76, 76, 77, 77)),
 'pinguinos': dict(ppm=116, prog={0: 8, 1: 73, 2: 45, 3: 32, 4: 46, 5: 48}, acordes='G C D G Em C D D7', colchon=26, arp=[0, 1, 2, 3, 4, 3, 2, 1], salto=0,
   melodia='d5/.5 g5/.5 b5/.5 g5/.5 d5/1 b4/1 | e5/.5 g5/.5 c6/.5 g5/.5 e5/1 c5/1 | f#5/.5 a5/.5 d6/.5 a5/.5 f#5/1 d5/1 | b5/.5 a5/.5 g5/.5 d5/.5 g5/2 | e5/.5 g5/.5 b5/1 a5/.5 g5/.5 e5/1 | c6/.5 b5/.5 a5/.5 g5/.5 e5/1 g5/1 | a5/.5 f#5/.5 d5/.5 f#5/.5 a5/1 c6/1 | b5/.5 a5/.5 f#5/.5 a5/.5 d5/2',
   bajo=[(0, .5, 0), (1, .4, 7), (2, .5, 0), (3, .4, 7)], comp=[(.5, .25, 50), (1.5, .25, 50), (2.5, .25, 50), (3.5, .25, 50)], bat={36: [(0, 70), (2, 66)], 38: [(1, 36), (3, 40)], 83: corch(46, 34), 81: [(0, 30)]}),
 'bolita': dict(ppm=110, prog={0: 12, 1: 11, 2: 4, 3: 33, 4: 12}, acordes='Am F G Am Dm F E7 E7', arp=[0, 2, 3, 2, 4, 2, 3, 2], salto=12,
   melodia='a4/.5 -/.25 c5/.25 e5/.5 d5/.5 c5/.5 a4/.5 -/1 | f4/.5 -/.25 a4/.25 c5/.5 d5/.5 c5/1 a4/1 | g4/.5 -/.25 b4/.25 d5/.5 e5/.5 d5/.5 b4/.5 g4/1 | a4/.5 c5/.5 e5/.5 a5/.5 g5/.5 e5/.5 c5/1 | f5/.5 -/.25 d5/.25 a4/.5 d5/.5 f5/1 e5/1 | c5/.5 -/.25 a4/.25 f4/.5 a4/.5 c5/1 d5/1 | e5/.5 d5/.5 b4/.5 g#4/.5 b4/1 d5/1 | e5/.5 b4/.5 g#4/.5 e4/.5 g#4/.5 b4/.5 d5/1',
   bajo=[(0, .6, 0), (.75, .2, 0), (1.5, .4, 12), (2, .6, 0), (3, .3, 7), (3.5, .3, 10)], comp=[(1, .3, 48), (2.5, .4, 52)], bat={36: [(0, 84), (1.75, 60), (2.5, 74)], 38: [(1, 62), (3, 66)], 42: corch(44, 36), 70: [(e / 4, 26 if e % 2 else 36) for e in range(16)]}),
 'ene': dict(ppm=96, prog={0: 11, 1: 73, 2: 4, 3: 32, 4: 46, 5: 89}, acordes='FM7 Dm7 BbM7 C7 Am7 Dm7 Gm7 C7', colchon=34, arp=[0, 2, 3, 4, 3, 2, 3, 2], salto=0,
   melodia='c5/1 a4/.5 c5/.5 e5/1 d5/1 | c5/1 a4/.5 f4/.5 a4/2 | d5/1 bb4/.5 d5/.5 f5/1 e5/1 | d5/.5 c5/.5 g4/1 e4/1 g4/1 | e5/1 c5/.5 e5/.5 g5/1 e5/1 | f5/.5 e5/.5 d5/1 a4/2 | bb4/.5 d5/.5 f5/1 d5/.5 bb4/.5 g4/1 | c5/1 bb4/.5 g4/.5 e4/1 c4/1',
   bajo=[(0, 1.4, 0), (2, .9, 7), (3, .9, 12)], comp=[(0, 1.3, 46), (1.5, .4, 40), (2.5, 1.2, 44)], bat={36: [(0, 54), (2.5, 46)], 37: [(1, 34), (3, 38)], 42: corch(28, 38), 70: corch(26, 34)}, redoble=(70, 70, 70, 70)),
 'baldosas': dict(ppm=98, prog={0: 75, 1: 108, 2: 108, 3: 43, 4: 12, 5: 91}, acordes='Em Em C D Em G D Em', colchon=30, arp=[0, 2, 3, 4, 3, 2, 4, 3], salto=0,
   melodia='e5/1.5 g5/.5 a5/1 g5/1 | b5/1 a5/.5 g5/.5 e5/2 | g5/1 e5/.5 d5/.5 c5/1 e5/1 | d5/1.5 e5/.5 f#5/1 a5/1 | b5/1.5 a5/.5 g5/1 e5/1 | d5/.5 g5/.5 b5/1 d6/1 b5/1 | a5/1 f#5/.5 d5/.5 f#5/1 a5/1 | e5/3 -/1',
   bajo=[(0, 1.4, 0), (1.5, .4, 0), (2.5, 1.2, 7)], comp=[(0, .4, 54), (.75, .3, 44), (1.5, .3, 50), (2.5, .3, 50), (3, .4, 44)], bat={41: [(0, 84), (1.5, 58), (2.5, 72)], 64: [(.75, 58), (2, 54), (3.5, 62)], 63: [(1, 46), (3, 52)], 70: corch(34, 44), 77: [(3, 40)]}, redoble=(64, 64, 63, 41)),
 'autos': dict(ppm=118, prog={0: 81, 1: 90, 2: 90, 3: 38, 4: 80, 5: 89}, acordes='Am F C G Am F G E7', colchon=40, arp=[0, 2, 3, 4, 3, 2, 3, 4, 0, 2, 3, 4, 3, 4, 3, 2], arp_paso=.25, arp_siempre=1, salto=12,
   melodia='e5/1.5 c5/.5 a4/1 c5/1 | f5/1.5 e5/.5 c5/2 | g5/1.5 e5/.5 c5/1 e5/1 | d5/1.5 b4/.5 g4/2 | a5/1 g5/.5 e5/.5 c5/1 e5/1 | f5/1 a5/.5 g5/.5 f5/1 c5/1 | g5/1 b5/.5 a5/.5 g5/1 d5/1 | g#5/1 e5/1 b4/1 e5/1',
   bajo=[(e / 2, .4, 0 if e % 2 == 0 else 12) for e in range(8)], comp=[(0, .9, 34), (1.5, .4, 40), (2.5, 1.2, 36)], bat={36: [(b, 96) for b in range(4)], 40: [(1, 82), (3, 86)], 42: [(e / 4, 30 if e % 2 else 44) for e in range(16)], 46: [(.5, 44), (1.5, 44), (2.5, 44), (3.5, 48)]}, redoble=(48, 47, 45, 41)),
 'cartas': dict(ppm=100, prog={0: 11, 1: 24, 2: 4, 3: 32, 4: 24}, acordes='BbM7 Gm7 Cm7 F7 BbM7 Gm7 Cm7 F7', arp=[0, 2, 3, 2, 1, 2, 3, 2], salto=0, swing=.14,
   melodia='d5/.5 f5/.5 a5/1 g5/.5 f5/.5 d5/1 | bb4/.5 d5/.5 f5/1 d5/2 | eb5/.5 g5/.5 bb5/1 a5/.5 g5/.5 eb5/1 | c5/.5 eb5/.5 f5/1 a4/1 c5/1 | f5/1 d5/.5 f5/.5 a5/1 bb5/1 | g5/.5 f5/.5 d5/1 bb4/1 d5/1 | c5/.5 d5/.5 eb5/.5 g5/.5 bb5/1 g5/1 | f5/.5 eb5/.5 c5/1 a4/1 f4/1',
   bajo=[(0, .9, 0), (1, .9, 4), (2, .9, 7), (3, .9, 9)], comp=[(.5, .4, 48), (2, .3, 42), (2.5, .5, 50)], bat={51: [(0, 50), (1, 46), (1.5, 34), (2, 50), (3, 46), (3.5, 34)], 37: [(1, 34), (3, 38)], 36: [(0, 44), (2.5, 36)], 42: [(1, 40), (3, 40)]}, redoble=(37, 37, 37, 37)),
 'volcan': dict(ppm=118, prog={0: 56, 1: 48, 2: 48, 3: 43, 4: 12, 5: 48}, acordes='Dm Bb C Dm Gm Bb A7 A7', arp=[0, 2, 3, 2, 4, 2, 3, 2, 0, 2, 3, 2, 4, 3, 2, 1], arp_paso=.25, arp_siempre=1, salto=0, colchon=28,
   melodia='d4/.75 d4/.25 f4/.5 a4/.5 d5/1 a4/1 | bb4/.75 a4/.25 g4/.5 f4/.5 d4/1 f4/1 | e4/.75 e4/.25 g4/.5 c5/.5 e5/1 c5/1 | d5/.5 c5/.5 a4/.5 f4/.5 a4/2 | g4/.75 g4/.25 bb4/.5 d5/.5 g5/1 d5/1 | f5/.75 d5/.25 bb4/.5 d5/.5 f5/1 d5/1 | e5/.5 c#5/.5 a4/.5 c#5/.5 e5/1 g5/1 | a5/1 e5/1 c#5/1 a4/1',
   bajo=[(e / 2, .35, 0) for e in range(8)], comp=[(0, .25, 58), (.75, .2, 50), (1.5, .25, 56), (2.5, .25, 54), (3, .2, 46)], bat={41: [(0, 92), (.75, 60), (1.5, 80), (2.5, 80), (3, 62)], 38: [(1, 46), (3, 52)], 42: corch(36, 44), 49: [(0, 20)]}),
}
for k in (sys.argv[1:] or T):
    d = T[k]; D, E = tema(d); M = Mezcla(D); M.cancion(E, d['prog'], nivel=.12); C = M.C; C *= min(1, .84 / np.abs(C).max()); q = int(ANTES * R); X = np.concatenate([C[-q:], C, C[:q]]); w = f'/tmp/musica-{k}.wav'; wf.write(w, R, (X * 32767).astype(np.int16)); s = os.path.join(SAL, k + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', '-joint_stereo', '1', s], check=True); os.remove(w); rms = np.sqrt((C ** 2).mean()); emp = np.abs(C[0] - C[-1]).max()
    print(f'{k:10} {D:.4f} s  {os.path.getsize(s) // 1024} KB  volumen {20 * np.log10(rms):.1f} dB  pico {np.abs(C).max():.2f}  salto del empalme {emp:.4f}')
json.dump({k: round(tema(d)[0], 6) for k, d in T.items()}, open('/tmp/duras.json', 'w')); print(open('/tmp/duras.json').read())
