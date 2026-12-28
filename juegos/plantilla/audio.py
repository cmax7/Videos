"""SONIDO. python3 juegos/plantilla/audio.py out/plantilla.wav   La cancion, los volumenes y la voz ya vienen resueltos: aqui solo lo propio de este juego."""
import os, sys; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, '..', '..', 'motor', 'comun', 'sonido'))
from mezcla import Mezcla, lee_plan; from fondo import fondo, INSTRUMENTOS, SUBE, RETA
q = lee_plan(os.path.basename(A)); D, m = q['duration'], q['momentos']; Z = Mezcla(D)
# cancion propia: compases que llenen justo la duracion; calma donde se habla o se explica
Z.cancion(fondo(D, ['Dm', 'Dm', 'C', 'G', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'C', 'G', 'Dm', 'C'], motivos={3: SUBE, 5: RETA, 7: SUBE, 10: RETA}, calma={0, 1, 2, 7}, empuje=8), INSTRUMENTOS, sube_desde=m['respuesta'])
# efectos: cada cosa que se mueve suena donde esta
for i, (a, d, x, y) in enumerate(q['CAMBIOS']): p = (x + y - 2) * .4; Z.pon(Z.F, Z.ruido(d, 90, 900) * abs(__import__('numpy').sin(__import__('numpy').linspace(0, 3.14159, int(d * 48000)))), a, .16, p); Z.pon(Z.F, Z.piedra(.16, 95), a + d - .04, .30, p)
Z.pon(Z.F, Z.campana(74, 1.6, 3), .05, .12); Z.pon(Z.F, Z.bum(46, .8, 6), m['ya'], .7); Z.pon(Z.F, Z.bum(36, 1.6, 2.5), m['giro'], .9); Z.pon(Z.F, Z.aire(.8, 200, 2400), m['giro'] - .4, .35); [Z.pon(Z.F, Z.campana(k, 1.8, 2.2), m['respuesta'] + .07 * i, .13, (-1) ** i * .4) for i, k in enumerate((74, 78, 81, 86))]; Z.pon(Z.F, Z.bum(44, .9, 5), m['respuesta'], .7)
Z.voz(q['prefijo'], q['voces'], {'ya': 1.2}); Z.llamados(q['cues']); Z.escribe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
