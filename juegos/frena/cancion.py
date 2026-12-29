"""El can-can (Galop infernal de Orfeo en los infiernos, Jacques Offenbach, 1858, dominio publico) en version electronica y orquestal propia, para los pies que saben frenar.
Como todos se saben la melodia, el pie quiere pisar solo: en las notas rojas la nota DESAPARECE y todo se corta un instante. python3 juegos/frena/cancion.py out/cancan.wav"""
import json, os, subprocess, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '..', '..')
P = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{ build }} from '{AQ}/plan.mjs'; console.log(JSON.stringify(build()))"]))
TEMPO = [s['bpm'] for s in P['seg'] for _ in range(s['c'])]; exec(open(os.path.join(RZ, 'motor', 'comun', 'sonido', 'clasica.py')).read())
# la melodia en re mayor, por compas de 4/4 (dos del original): (corchea, nota, largo en corcheas)
C1 = ((0, 62, 4), (4, 64, 1), (5, 67, 1), (6, 66, 1), (7, 64, 1)); C2 = ((0, 69, 2), (2, 69, 2), (4, 69, 1), (5, 71, 1), (6, 66, 1), (7, 67, 1)); C3 = ((0, 64, 2), (2, 64, 2), (4, 64, 1), (5, 67, 1), (6, 66, 1), (7, 64, 1))
C4 = ((0, 62, 1), (1, 74, 1), (2, 73, 1), (3, 71, 1), (4, 69, 1), (5, 67, 1), (6, 66, 1), (7, 64, 1)); C8 = ((0, 62, 1), (1, 69, 1), (2, 64, 1), (3, 66, 1), (4, 62, 2))
Re, La = (38, (62, 66, 69)), (33, (61, 64, 67)); FR = {'C1': (C1, (Re, La)), 'C2': (C2, (Re, Re)), 'C3': (C3, (La, La)), 'C4': (C4, (Re, La)), 'C8': (C8, (Re, Re))}
SI, NO = {}, {}   # por compas: corchea -> pies que pisan; corcheas en que nadie pisa porque la nota es roja
for n in P['notas']: c = int(n['b'] // 4); i = round((n['b'] % 4) * 2); (NO if n['r'] else SI).setdefault(c, {}).setdefault(i, []).append(n['s'])
mudo = lambda c, q: q in NO.get(c, {}) and q not in SI.get(c, {})
def frase(c, k, nivel, tr):
    ritmo(c); t = c0(c); u = c0(c + 1); E = B / 2; mel = [(q, m + tr, l) for q, m, l in FR[k][0]]; H = [(r + tr, tuple(m + tr for m in ac)) for r, ac in FR[k][1]]; cual = lambda i: next(m for q, m, l in reversed(mel) if q <= i); si = sorted(SI.get(c, {}).items())
    for q in NO.get(c, {}):
        if mudo(c, q): CALLA.append(t + q * E)
    for n, (i, pies) in enumerate(si): pisa(t + i * E, tuple(pies), pareja(cual(i), H[i // 4][1]), H[i // 4][0], t + si[n + 1][0] * E if n + 1 < len(si) else u, nivel, 0, i % 2 == 1)
    for q, m, l in mel:   # la melodia entera se oye siempre, menos donde la nota es roja
        x = t + q * E
        if mudo(c, q): continue
        en = q in SI.get(c, {}); put('fx', guia(m, round(l * E * .82, 4), 2300 + 700 * nivel), x, (.62, .74, .86)[nivel - 1] * (1.35 if en else .80)); toca('picolo', m + 12, x, l * E * .8, (.55, .75, .95)[nivel - 1]); toca('glock', m + 12, x, .3, .45)
        nivel > 1 and put('fx', guia(m + 12, round(l * E * .6, 4), 3600), x, (.16, .24)[nivel - 2])
        if not en: nota(m, x, l * E * .7, .38 + .05 * nivel, 3800); toca('pizz', m, x, .2, .6)
        if nivel > 1: toca('vuelo', m + 12, x, l * E * .8, (.28, .42)[nivel - 2])
    for q in range(4):   # el "um-pa" del can-can: bajo en el tiempo y acorde a contratiempo, siempre mas suave que las pisadas
        x = t + q * B; r, ac = H[q // 2]; toca('pizz', r + (12 if q % 2 == 0 else 19), x, .3, .6); toca('fagot', r + (12 if q % 2 == 0 else 19), x, E * .6, .55); [toca('pizz', m, x + E, .2, .24 + .05 * nivel) for m in ac]; [toca('trompa', m - 12, x + E, E * .45, .22 + .08 * nivel) for m in ac[:2]]
        put('bat', golpe('open'), x + E, .06 + .035 * nivel, .2)
    for q in range(16): put('bat', golpe('hat'), t + q * S, (.05, .10, .08, .10)[q % 4] * (.6 + .3 * nivel), .4 * (-1) ** q)
    if nivel > 2:
        for j in (0, 1): r, ac = H[j]; x = t + 2 * B * j; [put('epi', coro(m, round(1.9 * B, 4)), x, .15) for m in ac]; [toca('trompeta', m, x + o * B, B * .3, .5) for m in ac[1:] for o in (0, 1)]
    if k == 'C1': put('fx', golpe('plato'), t, .16 + .08 * nivel); put('fx', timbal(H[0][0] + 12), t, .3 + .1 * nivel)
def redoble(c, d, g):   # dos ultimos tiempos del compas: el redoble empuja al nivel siguiente
    ritmo(c); T0 = c0(c + 1) - d * B; subida(T0, d * B * .98, g)
    for i in range(int(d * 4)): u = i / (d * 4); put('bat', golpe('caja'), T0 + i * S, .10 + .34 * u); toca('timbal', 45, T0 + i * S, .1, .2 + .5 * u)
def puntillas(c, k, g):   # la melodia en puntas de pie: fagot, cuerdas pellizcadas y campanitas, para que encima vaya la voz
    ritmo(c); t = c0(c); mel, H = FR[k]
    for q in NO.get(c, {}):
        if mudo(c, q): CALLA.append(t + q * B / 2)
    for q, m, l in mel:
        if mudo(c, q): continue
        en = q in SI.get(c, {}); x = t + q * B / 2; nota(m, x, l * B / 2 * .55, (.75 if en else .5) * g, 2600, sint=.7); put('fx', guia(m, round(l * B / 2 * .7, 4), 2200), x, (.52 if en else .36) * g); toca('pizz', m, x, .25, 1. * g); toca('glock', m + 12, x, .3, .8 * g); toca('fagot', m - 12, x, l * B / 2 * .55, .8 * g)
        if en: bombo(x, .9 * g); put('fx', campana(m), x, .4 * g)
    for q in range(4): r, ac = H[q // 2]; bombo(t + q * B, .5 * g); put('bajo', bajo(r, round(B * .40, 4)), t + q * B, .5 * g); [toca('pizz', m, t + (q + .5) * B, .2, .42 * g) for m in ac]; [put('bat', golpe('hat'), t + q * B + i * S, .06, .3 * (-1) ** i) for i in range(4)]
for c, k in enumerate(('C1', 'C2', 'C3', 'C4')): puntillas(c, k, 1.)
redoble(3, 1, .22); put('fx', golpe('boom'), c0(4), .7)
for v, (c, nivel, tr, ult) in enumerate(((4, 1, 0, 'C8'), (8, 2, 2, 'C8'), (12, 3, 4, 'C4'), (16, 3, 5, 'C8'))):
    for i, k in enumerate(('C1', 'C2', 'C3', ult)): frase(c + i, k, nivel, tr)
    if v < 2: redoble(c + 3, 1, .2 + .06 * v)
    if v: put('fx', golpe('boom'), c0(c), .8 + .12 * v)
F = c0(20); ritmo(20)   # la nota que faltaba llega aqui: el gran final en sol
put('fx', golpe('plato'), F, .55); put('fx', golpe('boom'), F, 1.4); put('bat', golpe('cajon'), F, 1.); bombo(F, 1.1); put('bajo', bajo(31, 1.6), F, .7); [put('epi', coro(m, 1.5), F, .34) for m in (62, 67, 71, 74)]; [put('epi', bronce(m, 1.2), F, .30) for m in (43, 50, 55, 59)]
[toca(k, m, F, 1.3, 1.) for k, m in (('bajos', 31), ('bajos', 43), ('chelo', 55), ('viola', 59), ('violin', 74), ('violin', 79), ('trompa', 55), ('trompa', 62), ('trompeta', 67), ('trompeta', 71), ('picolo', 91), ('glock', 91))]
for c, k in zip((21, 22, 23), ('C2', 'C3', 'C4')): puntillas(c, k, .72)
mezcla(sys.argv[1], [(0, -5), (c0(3), -4), (c0(4) - .02, -3), (c0(4), -2.2), (c0(8), -1.6), (c0(12), -.7), (c0(16), 0), (F + .22, 0), (F + .8, -7), (c0(21), -6), (c0(24), -5)]); print('cancion', round(N / SR, 2))
