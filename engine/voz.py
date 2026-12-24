"""Narrador local y gratuito: Supertonic 3 (st0..st9, modelo OpenRAIL-M) o Kokoro (alex, dora, santa). decir(texto, max_seg) -> audio mono a 44100 Hz."""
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

@functools.cache
def modelo_st():
    import sherpa_onnx as so
    d = os.path.join(D, 'st3', ''); f = lambda n: d + n
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=f('duration_predictor.int8.onnx'), text_encoder=f('text_encoder.int8.onnx'), vector_estimator=f('vector_estimator.int8.onnx'), vocoder=f('vocoder.int8.onnx'), tts_json=f('tts.json'), unicode_indexer=f('unicode_indexer.bin'), voice_style=f('voice.bin')), num_threads=4, provider='cpu')))
def _st(texto, sid, vel):
    import sherpa_onnx as so
    g = so.GenerationConfig(); g.sid = sid; g.num_steps = 20; g.speed = vel; g.extra['lang'] = 'es'; a = modelo_st().generate(texto, g); x = np.array(a.samples); assert a.sample_rate == 44100
    on = np.flatnonzero(np.abs(x) > .012); return x[max(0, on[0] - 700): on[-1] + 3500]

@functools.cache
def _google(voz):
    import voz_google as g
    F = g.frases(); sr, P, _, _ = g.cortar(g.pedir(voz, F), len(F)); assert sr == 24000; return dict(zip(F, P))

def decir(texto, tope, voz='st5', vel=1.12):
    if voz[0].isupper():  # voces de Google (Puck, Fenrir, Leda...)
        import librosa
        x = _google(voz)[texto].astype(float); r = len(x) / 24000 / tope
        if r > 1.3: raise SystemExit(f'La frase no cabe ({len(x)/24000:.2f}s > {tope:.2f}s): {texto}')
        if r > 1: x = librosa.effects.time_stretch(x, rate=r * 1.01)
        x = sg.resample_poly(x, 147, 80); B = lambda f, k, o=2: sg.butter(o, f, k, fs=44100, output='sos'); x = sg.sosfilt(B(80, 'high'), x); x = x + .25 * sg.sosfilt(B([2500, 7500], 'band'), x)
        e = np.sqrt(sg.sosfiltfilt(B(12, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .03) ** .45; f = 350; x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        return np.tanh(x / np.percentile(np.abs(x), 99.5) * .95) * .97
    if voz.startswith('st'):
        x = _st(texto, int(voz[2:]), vel)
        if len(x) / 44100 > tope: x = _st(texto, int(voz[2:]), min(1.5, vel * len(x) / 44100 / tope * 1.04))
        if len(x) / 44100 > tope + .12: raise SystemExit(f'La frase no cabe ({len(x)/44100:.2f}s > {tope:.2f}s): {texto}')
        B = lambda f, k, o=2: sg.butter(o, f, k, fs=44100, output='sos'); x = sg.sosfilt(B(85, 'high'), x); x = x + .3 * sg.sosfilt(B([2500, 7500], 'band'), x)
        e = np.sqrt(sg.sosfiltfilt(B(14, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .04) ** .4; return np.tanh(x / np.percentile(np.abs(x), 99.5) * .95) * .97
    x = _gen(texto, voz, vel)
    if len(x) / 24000 > tope: x = _gen(texto, voz, min(1.4, vel * len(x) / 24000 / tope * 1.03))
    if len(x) / 24000 > tope + .12: raise SystemExit(f'La frase no cabe ({len(x)/24000:.2f}s > {tope:.2f}s): {texto}')
    x = sg.resample_poly(x, 147, 80).astype(float); B = lambda f, k, o=2: sg.butter(o, f, k, fs=44100, output='sos')
    x = sg.sosfilt(B(105, 'high'), x); x = x + .55 * sg.sosfilt(B([2200, 6500], 'band'), x) + .25 * sg.sosfilt(B([140, 260], 'band'), x)
    e = np.sqrt(sg.sosfiltfilt(B(18, 'low', 1), x ** 2).clip(1e-9)); x = x / np.maximum(e, .035) ** .55  # voz siempre al frente
    return np.tanh(x / np.percentile(np.abs(x), 99.3) * 1.05) * .95
