"""MIRADA AJENA: Gemini ve el video (por tramos, a la vez) sin saber quien lo hizo y lo critica con minuto y segundo. python3 herramientas/critica.py out/fortuna-muestra.mp4 [tramos=4]
Manda copias livianas de menos de 15 MB. Escribe la critica en out/critica.txt. Es una segunda opinion, no una orden: se revisa cada punto mirando el cuadro."""
import base64, json, os, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
v = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 4; d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]))
P = '''You are a demanding senior editor at a top YouTube documentary channel (think Kurzgesagt, Primer, Johnny Harris). This is one part (it starts at second %d of the full film, %d seconds long in total) of a 3D animated data story about money. Judge what you really see and hear. Answer IN SPANISH.
1. NOTAS de 1 a 10, cada una con una prueba (minuto:segundo del tramo): claridad de cada frase con su imagen, belleza y acabado, vida y movimiento, composicion y legibilidad de textos, ritmo, voz, musica y efectos.
2. DEFECTOS CONCRETOS: lista con minuto:segundo, que se ve mal y como arreglarlo (textos que se pisan o se cortan, objetos que se atraviesan, momentos muertos, imagen que no muestra lo que se dice, sonido molesto). No inventes: si no hay, dilo.
3. En que segundo te irias del video y por que.
4. Los 3 cambios que mas lo mejorarian.'''
def ve(i):
    a = d * i / n; f = f'/tmp/critica{i}.mp4'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(d / n), '-i', v, '-vf', 'scale=640:360', '-r', '10', '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', '600k', '-c:a', 'aac', '-b:a', '64k', f], check=True)
    b = {'contents': [{'role': 'user', 'parts': [{'inlineData': {'mimeType': 'video/mp4', 'data': base64.b64encode(open(f, 'rb').read()).decode()}}, {'text': P % (a, d)}]}]}; e = ''
    for m in ('gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-3.5-flash-lite'):
        try: r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', json.dumps(b).encode(), {'content-type': 'application/json'}), timeout=110)); return f'===== desde {int(a // 60)}:{int(a % 60):02d} [{m}]\n' + ''.join(q.get('text', '') for q in r['candidates'][0]['content']['parts'] if not q.get('thought'))
        except Exception as x: e += f'{m}: {x}; '
    return f'===== tramo {i} SIN RESPUESTA {e}'
with ThreadPoolExecutor(n) as p: s = '\n\n'.join(p.map(ve, range(n)))
open('out/critica.txt', 'w').write(s); print(s)
