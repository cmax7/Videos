"""Narrador con Gemini TTS. Una sola peticion por voz (el nivel gratuito limita las peticiones por dia) y se recorta por frases.
La clave no esta en el codigo: la agrega el proxy del entorno. Uso: python3 engine/voz_google.py Puck [Fenrir ...]"""
import base64, hashlib, warnings, json, os, subprocess, sys, urllib.request, urllib.error
import numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
warnings.filterwarnings('ignore', category=wf.WavFileWarning)
AQUI = os.path.dirname(os.path.abspath(__file__)); CACHE = os.path.join(AQUI, '..', '.voz', 'google'); MODELO = 'gemini-3.8-flash-tts'
BASE = 'Español latino neutro. Joven, cercano, espontáneo, ritmo rápido, comentarista de carreras. '
ESTILOS = [  # direccion por frase (la primera palabra clave que aparezca en la frase)
    ('Puedes', 'Desafiante y con picardía, como retando a un amigo.'), ('Arrancan', 'Grito de salida, explosivo.'), ('iguales', 'Sorpresa divertida.'),
    ('barrera', 'Advertencia urgente.'), ('túnel', 'Intriga y emoción creciente.'), ('pierdas', 'Cómplice, tenso, casi en voz baja.'), ('Salieron', 'Eufórico, acelerado.'),
    ('casi', 'Tensión que sube.'), ('Tormenta', 'Susto y alarma, muy intenso.'), ('sueltes', 'Animando con mucha urgencia.'), ('Alto', 'Clímax, casi gritando.'),
    ('Dónde', 'Suspenso y luego apuro.'), ('Era', 'Revelación alegre, triunfal.'), ('lograste', 'Sonriente, cálido, retador.')]
estilo = lambda f: BASE + next((e for k, e in ESTILOS if k in f), 'Enérgico.')

def frases():
    T = json.loads(subprocess.check_output(['node', os.path.join(AQUI, 'timeline.mjs')])); return [c['di'] for r in T['rounds'] for c in r['cues']]

def pedir(voz, F):
    partes = [{'text': f + (' <long pause>' if i < len(F) - 1 else ''), 'speechMetadata': {'style': estilo(f)}} for i, f in enumerate(F)]; txt = json.dumps(partes, ensure_ascii=False); f = os.path.join(CACHE, f"{voz}-{hashlib.md5((MODELO + txt).encode()).hexdigest()[:8]}.wav")
    if os.path.exists(f): return f
    cuerpo = {'contents': [{'role': 'user', 'parts': partes}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voz}}}}}
    q = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent', json.dumps(cuerpo).encode(), {'content-type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(q, timeout=100))
    except urllib.error.HTTPError as e: raise SystemExit(f'Google respondio {e.code}: {e.read().decode()[:600]}')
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
    c = sorted(sorted(hue, reverse=True)[:n - 1], key=lambda q: q[1]); menor = min(q[0] for q in c) / 100; otro = sorted(hue, reverse=True)[n - 1][0] / 100 if len(hue) >= n else 0
    ini = [a] + [q[2] for q in c]; fin = [q[1] for q in c] + [b + 1]
    return sr, [x[max(0, i - 3) * h:(j + 7) * h] for i, j in zip(ini, fin)], menor, otro

if __name__ == '__main__':
    F = frases()
    for v in sys.argv[1:]:
        f = pedir(v, F); sr, P, m, o = cortar(f, len(F)); print(v, f, sr, 'Hz, silencio menor usado %.2fs, siguiente %.2fs' % (m, o)); print('  ', [round(len(p) / sr, 2) for p in P])
