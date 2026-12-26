"""Pide a Gemini que transcriba un audio (comprobar que la voz dice lo correcto y se entiende). python3 herramientas/transcribir.py audio.wav ['pregunta']"""
import base64, json, sys, urllib.error, urllib.request
f = sys.argv[1]; q = sys.argv[2] if len(sys.argv) > 2 else 'Transcribe exactamente la voz de este audio en español. Di si se entiende con claridad sobre la música y si alguna palabra suena cortada.'
b = {'contents': [{'role': 'user', 'parts': [{'inlineData': {'mimeType': 'audio/wav' if f.endswith('wav') else 'audio/mp3', 'data': base64.b64encode(open(f, 'rb').read()).decode()}}, {'text': q}]}]}
for m in ('gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'):
    try: r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', json.dumps(b).encode(), {'content-type': 'application/json'}), timeout=45)); print(m + ':', r['candidates'][0]['content']['parts'][-1].get('text', '')); break
    except urllib.error.HTTPError as e: print(m, e.code)
    except Exception as e: print(m, e)
