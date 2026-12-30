"""FALLAS DENTRO DE LOS PLANOS: lo que cortes.py no ve. python3 herramientas/fallas.py out/<id>.mp4 <juego>
PAUSA: silencio de la voz de mas de 0,8 s entre frases, o mas de 3 s sin que nada se mueva. BRINCO: una zona chica de la imagen salta de golpe en un solo cuadro (mano, pie, objeto o texto que aparece). Son avisos: cada uno se mira cuadro por cuadro."""
import json, subprocess, sys
import numpy as np
v, j = sys.argv[1:3]; W, H, F = 320, 180, 30
P = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{CUES,DUR}} from './juegos/{j}/plan.mjs';import {{PLANOS,GOLPES}} from './juegos/{j}/planos.mjs';console.log(JSON.stringify({{c:CUES,p:PLANOS.map(p=>[p.a,p.id]),g:GOLPES,d:DUR}}))"]))
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); a = None; Z = []
while len(b := p.stdout.read(W * H)) == W * H:
    f = np.frombuffer(b, np.uint8).astype(np.int16).reshape(H, W)
    if a is not None: Z.append(np.abs(f - a).reshape(9, 20, 16, 20).mean((1, 3)))
    a = f
Z = np.array(Z); mm = lambda t: f'{int(t // 60)}:{t % 60:05.2f}'; cor = [q[0] for q in P['p']] + P['g']; quien = lambda t: [q[1] for q in P['p'] if q[0] <= t + .01][-1]
c = P['c']; n = {'PAUSA': 0, 'QUIETO': 0, 'BRINCO': 0}
def di(k, t, m): n[k] += 1; print(k, mm(t), quien(t), m)
for x, y in zip(c, c[1:]):
    e = x.get('v')
    if e is None: sys.exit('CUES sin final: ' + str(list(x)))
    if y['a'] - e > .8: di('PAUSA', e, f"{y['a'] - e:.2f} s sin voz")
m = Z.mean((1, 2)); s = 0
for i in range(len(m) + 1):
    if i == len(m) or m[i] > .35:
        if i - s > 3 * F: di('QUIETO', s / F, f'{(i - s) / F:.1f} s casi sin movimiento')
        s = i + 1
u = -9; MIRA = np.ones((9, 16), bool); MIRA[:2, :3] = MIRA[:3, 11:] = False   # el reloj y la tabla de arriba cambian de numero a proposito
for i in range(3, len(Z) - 3):
    t = (i + 1) / F
    if t - u < .5 or any(-.12 < t - q < .5 for q in cor): continue
    ve = np.maximum(Z[i - 3:i].max(0), Z[i + 1:i + 4].max(0)); k = (Z[i] > 9) & MIRA & (Z[i] > 4 * ve + 2)
    if k.any(): u = t; r, q = np.argwhere(k)[0]; di('BRINCO', t, f'{k.sum()} zonas, cerca de x={q * 120 + 60} y={r * 120 + 60}')
print(n)
