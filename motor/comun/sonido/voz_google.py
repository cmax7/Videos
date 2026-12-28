"""Narrador con Gemini TTS. Una sola peticion por voz (el nivel gratuito limita las peticiones por dia) y se recorta por frases.
La clave no esta en el codigo: la agrega el proxy del entorno. Uso: python3 motor/comun/sonido/voz_google.py Puck [Fenrir ...]"""
import base64, hashlib, warnings, json, os, subprocess, sys, urllib.request, urllib.error
import numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
warnings.filterwarnings('ignore', category=wf.WavFileWarning)
AQUI = os.path.dirname(os.path.abspath(__file__)); CACHE = os.path.join(AQUI, '..', '..', '..', '.voz', 'google'); BANCO = os.path.join(AQUI, '..', '..', '..', 'voces'); MODELO, LITE = 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'  # misma voz, cada uno con su cupo diario
JUEGO = os.environ.get('JUEGO', 'autos'); BASE = 'Español latino neutro. Joven, cercano, espontáneo, ritmo rápido, ' + ('comentarista de carreras. ' if JUEGO == 'autos' else 'presentador de un juego. ')
if JUEGO == 'letras': BASE = 'Español latino neutro. Narrador teatral y cercano, como un maestro de ceremonias que reta cara a cara a quien lo mira. '
ESTILOS = [('buena vista', 'Misterioso y desafiante, casi susurrando, mirando fijo a la persona.'), ('única ene', 'Teatral y ágil, lanzando el desafío con fuerza, sin pausas; énfasis en única.'), ('Solo tienes diez', 'Grave y tenso, dejando caer la noticia; énfasis en diez.'), ('Otros diez', 'Grave y tenso, más apremiante.'), ('Tres', 'Golpe seco, solemne, cuenta regresiva.'), ('Dos', 'Golpe seco, solemne, más tenso.'), ('¡Uno', 'Solemne y tenso, sosteniendo la palabra.'), ('¡Ya', 'Grito de partida, explosivo, alargando la a.'), ('lo fácil', 'Burlón y con picardía; la segunda frase, bajando la voz, amenazante y juguetona.'), ('en serio', 'Susurro grave, amenazante, muy lento.'), ('Un solo seis', 'Teatral, ágil y desafiante, subiendo la intensidad, sin pausas.'), ('La viste', 'Burlón y curioso, inclinándose hacia la persona.'), ('y aquí el seis', 'Revelación alegre y cálida, sin gritar.'), ('sin mentir', 'Cercano y juguetón; en sin mentir, tono cómplice y pícaro.'), ('vista de águila', 'Cercano y pícaro. El final queda en suspenso, con la entonación hacia arriba, porque enseguida viene una pregunta.'), ('encontrar el seis', 'Desafiante y con picardía, como retando a un amigo a jugar. Ágil, sin pausas.'), ('veinte segundos', 'Ágil y emocionado; el ¡Ya! es un grito de salida, explosivo.'), ('Quedan diez', 'Urgente y acelerado, muy intenso.'), ('Aquí estaba', 'Revelación alegre, triunfal.'), ('distraído', 'Retador, con una sonrisa pícara.'), ('costar más', 'Cercano y entusiasta, invitando con picardía.'), ('sin fallar un paso', 'Desafiante y con picardía, como retando a un amigo a jugar. Ágil, sin pausas.'), ('ganar esta carrera', 'Desafiante y con picardía, como retando a un amigo a correr.'), ('Último tramo', 'Urgente y emocionado, comentarista de carreras, muy intenso.'), ('acepta perder', 'Retador, con una sonrisa pícara.'), ('Quedan quince', 'Urgente y acelerado, muy intenso, sin pausas largas.'), ('Cambian de lugar', 'Sorpresa y alarma divertida, muy intenso.'), ('es fácil', 'Retador, con una sonrisa pícara.'), ('este ritmo', 'Desafiante y con picardía, como retando a un amigo a jugar.'), ('qué nivel', 'Curioso y retador; la segunda parte con apuro.'), ('engañó', 'Admirado y divertido, felicitando de corazón.'), ('familia', 'Retador, con una sonrisa pícara.'), ('y si no', 'Alegre y travieso. La frase queda en suspenso, con la entonacion hacia arriba, porque enseguida continua otra.'), ('Sígueme', 'Cercano y entusiasta, invitando.'), ('de nuevo', 'Travieso, invitando a jugar otra vez.'), ('as de corazones', 'Desafiante y con picardía, como retando a un amigo.'), ('más cartas', 'Sorpresa y emoción.'), ('ruleta', 'Advertencia urgente y divertida.'), ('gravedad', 'Muy sorprendido, intenso.'), ('muy pocos', 'Admirado y divertido, felicitando de corazón.'), ('Envíalo', 'Retador, con una sonrisa pícara.'), ('recién empieza', 'Cercano y entusiasta, invitando.'), ('Desde el principio', 'Travieso, dejando la frase en suspenso, como si continuara.'), ('rocas', 'Advertencia urgente.'), ('explotó', 'Susto y alarma, muy intenso.'), ('volcán', 'Asombro y emoción creciente.'), ('lo lograste', 'Admirado y divertido, felicitando de corazón.'), ('Quién más', 'Retador, con una sonrisa pícara.'), ('te lo pierdas', 'Cercano y entusiasta, invitando.'), ('Una más', 'Travieso, invitando a jugar otra vez.'), ('encontraste', 'Curioso y luego admirado, felicitando de corazón.'), ('Desafía', 'Retador, con una sonrisa pícara.'), ('más difícil', 'Cercano y entusiasta, con picardía.'), ('ronda', 'Travieso, invitando a jugar otra vez.'), ('Empezamos', 'Grito de salida, explosivo.'), ('Todos los vasos', 'Sorpresa divertida.'), ('No la pierdas', 'Cómplice, tenso, casi en voz baja.'), ('Llegan', 'Sorpresa y emoción.'), ('Tranqui', 'Relajado, cómplice, con una sonrisa.'), ('gira', 'Advertencia urgente y divertida.'), ('concéntrate', 'Tensión que sube.'), ('la luz!', 'Muy sorprendido, intenso.'), ('rindas', 'Animando con mucha urgencia.'),  # direccion por frase (la primera palabra clave que aparezca en la frase)
    ('Puedes', 'Desafiante y con picardía, como retando a un amigo.'), ('Arrancan', 'Grito de salida, explosivo.'), ('iguales', 'Sorpresa divertida.'),
    ('barrera', 'Advertencia urgente.'), ('túnel', 'Intriga y emoción creciente.'), ('pierdas', 'Cómplice, tenso, casi en voz baja.'), ('Salieron', 'Eufórico, acelerado.'),
    ('casi', 'Tensión que sube.'), ('Tormenta', 'Susto y alarma, muy intenso.'), ('sueltes', 'Animando con mucha urgencia.'), ('Alto', 'Clímax, casi gritando.'),
    ('Dónde', 'Suspenso y luego apuro.'), ('Era', 'Revelación alegre, triunfal.'), ('lograste', 'Sonriente, cálido, retador.'),
    ('acertaste', 'Admirado y divertido, felicitando de corazón.'), ('Reta a', 'Retador, con una sonrisa pícara.'), ('Síguenos', 'Cercano y entusiasta, invitando.'), ('otra vez', 'Travieso, dejando la frase en suspenso, como si continuara.')]
estilo = lambda f: BASE + next((e for k, e in ESTILOS if k in f), 'Enérgico.')

def frases():
    T = json.loads(subprocess.check_output(['node', os.path.join(AQUI, '..', '..', '..', 'juegos', JUEGO, 'timeline.mjs')])); return [c['di'] for r in T['rounds'] for c in r['cues']]

def pedir(voz, F):
    global MODELO
    partes = [{'text': f + (' <long pause>' if i < len(F) - 1 else ''), 'speechMetadata': {'style': estilo(f)}} for i, f in enumerate(F)]; txt = json.dumps(partes, ensure_ascii=False); f = os.path.join(CACHE, f"{voz}-{hashlib.md5((MODELO + txt).encode()).hexdigest()[:8]}.wav")
    if os.path.exists(f): return f
    cuerpo = {'contents': [{'role': 'user', 'parts': partes}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voz}}}}}
    q = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent', json.dumps(cuerpo).encode(), {'content-type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(q, timeout=100))
    except urllib.error.HTTPError as e:
        if e.code == 429 and MODELO != LITE: print('cupo diario agotado en', MODELO, '- sigo con', LITE); MODELO = LITE; return pedir(voz, F)
        raise SystemExit(f'Google respondio {e.code}: {e.read().decode()[:600]}')
    p = d['candidates'][0]['content']['parts'][0]['inlineData']; b = base64.b64decode(p['data']); os.makedirs(CACHE, exist_ok=True)
    if b[:4] == b'RIFF': open(f, 'wb').write(b)
    else: wf.write(f, int(p['mimeType'].split('rate=')[1].split(';')[0]) if 'rate=' in p['mimeType'] else 24000, np.frombuffer(b, np.int16))
    return f

def cortar(f, n):
    """Separa el audio en n frases usando los n-1 silencios mas largos."""
    sr, x = wf.read(f); x = x.astype(np.float32) / 32768; x = x if x.ndim == 1 else x.mean(1)
    h = int(sr * .01); e = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)]); on = e > max(.006, np.percentile(e, 95) * .035)
    idx = np.flatnonzero(on); a, b = idx[0], idx[-1]; hue = []; k = a
    while k <= b:
        if not on[k]:
            j = k
            while not on[j]: j += 1
            hue.append((j - k, k, j)); k = j
        else: k += 1
    c = sorted(sorted(hue, reverse=True)[:n - 1], key=lambda q: q[1]); menor = min((q[0] for q in c), default=0) / 100; otro = sorted(hue, reverse=True)[n - 1][0] / 100 if len(hue) >= n else 0
    ini = [a] + [q[2] for q in c]; fin = [q[1] for q in c] + [b + 1]
    return sr, [x[max(0, i - 3) * h:(j + 7) * h] for i, j in zip(ini, fin)], menor, otro

def banco(voz, F):
    """Frases ya grabadas en voces/<voz>/ (se guardan en el repositorio); solo pide a Google las que falten."""
    d = os.path.join(BANCO, voz); ruta = lambda f: os.path.join(d, hashlib.md5(f.encode()).hexdigest()[:10] + '.wav'); faltan = [f for f in dict.fromkeys(F) if not os.path.exists(ruta(f))]
    if faltan: guardar(voz, faltan, pedir(voz, faltan))
    return {f: wf.read(ruta(f))[1].astype(np.float32) / 32768 for f in F}
def guardar(voz, F, archivo):
    d = os.path.join(BANCO, voz); os.makedirs(d, exist_ok=True); sr, P, m, o = cortar(archivo, len(F)); assert sr == 24000; ind = os.path.join(d, 'indice.json'); I = json.load(open(ind)) if os.path.exists(ind) else {}
    for f, p in zip(F, P): n = hashlib.md5(f.encode()).hexdigest()[:10] + '.wav'; wf.write(os.path.join(d, n), sr, (p * 32767).clip(-32768, 32767).astype(np.int16)); I[n] = f
    json.dump(I, open(ind, 'w'), ensure_ascii=False, indent=1); print('silencio menor usado %.2fs, siguiente %.2fs' % (m, o))

if __name__ == '__main__':
    F = frases()
    for v in sys.argv[1:]: print(v, {f: round(len(x) / 24000, 2) for f, x in banco(v, F).items()})
