"""Comprueba que cada frase grabada diga lo escrito, con un transcriptor LOCAL (Whisper en ingles, sin cupo ni internet). python3 herramientas/voz_verifica.py fortuna [id ...]
Preparar una vez por sesion: pip install sherpa-onnx; pip install --no-deps num2words; bajar y abrir en .voz/whisper https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.en.tar.bz2"""
import difflib, glob, json, os, re, subprocess, sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg, sherpa_onnx as so
from concurrent.futures import ThreadPoolExecutor
from num2words import num2words
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); J = sys.argv[1]; G = [g for g in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{G}} from '{R}/juegos/{J}/texto.mjs'; console.log(JSON.stringify(G))"])) if len(sys.argv) < 3 or g[0] in sys.argv[2:]]
D = glob.glob(os.path.join(R, '.voz', 'whisper', '*'))[0] + '/small.en-'; rec = so.OfflineRecognizer.from_whisper(encoder=D + 'encoder.int8.onnx', decoder=D + 'decoder.int8.onnx', tokens=D + 'tokens.txt', num_threads=4)
def oye(g):
    r, x = wf.read(os.path.join(R, 'voces', 'Achird', f'{J}-{g[0]}.wav')); x = np.concatenate([np.zeros(8000), sg.resample_poly(x / 32768., 2, 3), np.zeros(8000)]).astype('f4'); s = rec.create_stream(); s.accept_waveform(16000, x); rec.decode_stream(s); return s.result.text.strip()
num = lambda s: re.sub(r'\d+(\.\d+)?', lambda m: ' ' + num2words(float(m[0]) if '.' in m[0] else int(m[0])) + ' ', re.sub(r'\$([\d.,]*\d)( million)?', r'\1\2 dollars', s.replace('%', ' percent').replace('50-50', 'fifty fifty')).replace(',', ''))
lim = lambda s: re.sub(r'[^a-z ]', '', num(s).lower().replace('-', ' ').replace(' and ', ' ')).split(); ok = 0
for g in G:
    s = oye(g); k = difflib.SequenceMatcher(None, lim(g[1]), lim(s)).ratio(); ok += k > .96
    if k <= .96: print(f'MIRAR {g[0]} {k:.2f}', s)
print(ok, 'de', len(G), 'frases dicen lo escrito')
