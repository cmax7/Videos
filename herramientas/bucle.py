# El cambio entre el ultimo cuadro y el primero debe parecerse al de dos cuadros vecinos. Si dice MIRAR, revisar a ojo: puede ser un salto (objetos o giros) o solo luces y texto. python3 herramientas/bucle.py out/video.mp4
import subprocess as S, sys
v = sys.argv[1]; d = float(S.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', v]).strip()); T = 180 * 320 * 3
leer = lambda *a: (lambda b: [b[i:i + T] for i in range(0, len(b), T)])(S.check_output(['ffmpeg', '-v', 'error', *a, '-an', '-vf', 'scale=180:320,format=rgb24', '-f', 'rawvideo', '-']))
A, B = leer('-ss', f'{d - .12:.3f}', '-i', v)[-5:], leer('-t', '0.08', '-i', v)
# los textos aparecen de golpe al comenzar: se compara desde el cuarto superior hacia abajo
c = T // 4 // 540 * 540; dif = lambda a, b: sum(abs(x - y) for x, y in zip(a[c:], b[c:])) / (T - c)
ve = [dif(a, b) for L in (A, B) for a, b in zip(L, L[1:])]; e = dif(A[-1], B[0]); m = max(ve)
print(f"{'OK   ' if e <= m * 1.35 + .5 else 'MIRAR'} bucle: empalme {e:.1f}, entre cuadros vecinos hasta {m:.1f}")
