"""REVISION DE CORTES: recorre TODO el video, cuadro a cuadro, y avisa de los cortes extranos. python3 herramientas/cortes.py out/video.mp4 fortuna
Compara cada cambio brusco con los cortes planeados (PLANOS en planos.mjs). Los destellos hechos a proposito van en GOLPES (segundos). Avisa: SALTO (cambio brusco donde no hay corte), SUELTO (un cuadro distinto entre dos iguales), CORTO (plano de menos de 0,6 s), IGUALES (dos planos seguidos casi con el mismo encuadre: se ve como un tropiezo), NEGRO, y PARADO (mas de 1,5 s sin movimiento).
Deja out/cortes.jpg con el ultimo cuadro antes y el primero despues de cada corte, para mirarlos a ojo."""
import json, os, subprocess, sys, numpy as np
from PIL import Image, ImageDraw
v, J = sys.argv[1], sys.argv[2]; R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); W, H = 96, 54
P = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import * as q from '{R}/juegos/{J}/planos.mjs'; console.log(JSON.stringify({{ p: q.PLANOS.map(p => [p.a, p.id ?? '']), g: q.GOLPES ?? [] }}))"])); GOL = P['g']; P = P['p']
fps = eval(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', v]).decode().strip().strip(','))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE).stdout; F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.float32) / 255; n = len(F)
d = np.abs(F[1:] - F[:-1]).mean((1, 2, 3)); C = [round(a * fps) for a, *_ in P if a > .02]; nom = {round(a * fps): i for a, i in P}; plan = set(); [plan.update(range(c - 1, c + 3)) for c in C]; [plan.update(range(round(x * fps) - 2, round(x * fps) + 5)) for x in GOL]; mal = []; t = lambda i: f'{int(i / fps // 60)}:{i / fps % 60:05.2f}'
for i in range(n - 1):
    if i + 1 in plan: continue
    ve = np.concatenate([d[max(0, i - 6):i], d[i + 1:i + 7]]); m = np.median(ve)
    if d[i] > .075 and d[i] > 3.2 * m + .02:
        if i + 2 < n and np.abs(F[i + 2] - F[i]).mean() < .35 * d[i]: mal.append((i + 1, 'SUELTO', f'{d[i]:.3f}'))
        elif not (mal and i + 1 - mal[-1][0] <= 2): mal.append((i + 1, 'SALTO', f'cambio {d[i]:.3f}, lo normal ahi {m:.3f}'))
B = [0] + C + [n]
for a, b in zip(B, B[1:]):
    if (b - a) / fps < .6: mal.append((a, 'CORTO', f'{(b - a) / fps:.2f} s'))
g = F.mean(3)
for c in C:
    if c < 2 or c >= n or any(abs(c / fps - x) < .12 for x in GOL): continue
    x, y = g[c - 2], g[min(n - 1, c + 1)]; z = lambda q: (q - q.mean()) / (q.std() + 1e-4); r = float((z(x) * z(y)).mean())
    if r > .80 and np.abs(F[c - 2] - F[min(n - 1, c + 1)]).mean() < .10: mal.append((c, 'IGUALES', f'parecido {r:.2f} ({nom.get(c, "")})'))
q = 0
for i in range(n - 1):
    q = q + 1 if d[i] < .0009 else 0
    if q == int(1.5 * fps): mal.append((i, 'PARADO', 'mas de 1,5 s'))
osc = F.mean((1, 2, 3)) < .02; [mal.append((i, 'NEGRO', '')) for i in range(1, n) if osc[i] and not osc[i - 1] and i < n - fps]
f = [max(0, c - 1) for c in C]; k = [x for c in C for x in (max(0, c - 1), min(n - 1, c + 1))]; cw, ch, col = 240, 135, 8
os.makedirs('/tmp/cortes', exist_ok=True); [os.remove('/tmp/cortes/' + x) for x in os.listdir('/tmp/cortes')]; sel = '+'.join(f'eq(n,{x})' for x in sorted(set(k))); open('/tmp/cortes.txt', 'w').write(f"select='{sel}',scale={cw}:{ch}")
subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-filter_script:v', '/tmp/cortes.txt', '-fps_mode', 'passthrough', '/tmp/cortes/%04d.png'], check=True); im = {x: Image.open(f'/tmp/cortes/{i + 1:04d}.png') for i, x in enumerate(sorted(set(k)))}
S = Image.new('RGB', (col * cw + 24, -(-len(k) // col) * (ch + 6)), '#c00')
for i, x in enumerate(k): X = i % col * cw + i % col // 2 * 8; Y = i // col * (ch + 6); S.paste(im[x], (X, Y)); ImageDraw.Draw(S).text((X + 3, Y + 2), f'{nom.get(C[i // 2], "")} {t(x)}' if i % 2 == 0 else '', fill='yellow', stroke_width=2, stroke_fill='black')
S.save('out/cortes.jpg', quality=88); print(f'{len(C)} cortes planeados, {n} cuadros'); [print('MIRAR', t(i), k, x) for i, k, x in sorted(mal)]; print('CORTES OK' if not mal else f'{len(mal)} avisos'); sys.exit(1 if mal else 0)
