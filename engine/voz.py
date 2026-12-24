"""Narrador local y gratuito (Kokoro). decir(texto, max_seg) -> audio mono a 44100 Hz."""
import os, functools
import numpy as np, scipy.signal as sg, onnxruntime as ort, espeakng_loader as el
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer import phonemize
EspeakWrapper.set_library(el.get_library_path()); EspeakWrapper.set_data_path(el.get_data_path())
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '.voz'); VOCES = {'dora': 28, 'alex': 29, 'santa': 53}

@functools.cache
def modelo():
    s = ort.InferenceSession(os.path.join(D, 'model.onnx'))
    tok = {l.rstrip('\n').rsplit(' ', 1)[0]: int(l.rsplit(' ', 1)[1]) for l in open(os.path.join(D, 'tokens.txt'), encoding='utf8') if l.strip()}
    return s, tok, np.fromfile(os.path.join(D, 'voices.bin'), np.float32).reshape(-1, 510, 1, 256)

def _gen(texto, voz, vel):
    s, tok, vs = modelo()
    p = phonemize(texto, language='es-419', backend='espeak', preserve_punctuation=True, with_stress=True).strip().replace('¡', '').replace('¿', '')
    ids = [tok[c] for c in p if c in tok]
    x = s.run(None, {'tokens': np.array([[0, *ids, 0]], np.int64), 'style': vs[VOCES[voz]][len(ids)], 'speed': np.array([vel], np.float32)})[0].squeeze()
    on = np.flatnonzero(np.abs(x) > .015); return x[max(0, on[0] - 480): on[-1] + 1900]

def decir(texto, tope, voz='alex', vel=1.08):
    x = _gen(texto, voz, vel)
    if len(x) / 24000 > tope: x = _gen(texto, voz, min(1.4, vel * len(x) / 24000 / tope * 1.03))
    if len(x) / 24000 > tope + .12: raise SystemExit(f'La frase no cabe ({len(x)/24000:.2f}s > {tope:.2f}s): {texto}')
    x = sg.resample_poly(x, 147, 80).astype(float); B = lambda f, k, o=2: sg.butter(o, f, k, fs=44100, output='sos')
    x = sg.sosfilt(B(105, 'high'), x); x = x + .55 * sg.sosfilt(B([2200, 6500], 'band'), x) + .25 * sg.sosfilt(B([140, 260], 'band'), x)
    e = np.sqrt(sg.sosfiltfilt(B(18, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .035) ** .55  # voz siempre al frente
    return np.tanh(x / np.percentile(np.abs(x), 99.3) * 1.05) * .95
