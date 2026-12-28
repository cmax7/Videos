#!/bin/sh
# Descarga las voces a .voz/: Kokoro (Apache 2.0) y Supertonic 3 (modelo OpenRAIL-M)
set -e; cd "$(dirname "$0")/../../.."; T=$(mktemp -d); mkdir -p .voz
for i in 1 2 3 4; do curl -fL -C - -o "$T/k.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 && break; done
tar xjf "$T/k.tar.bz2" -C "$T"; for f in model.onnx voices.bin tokens.txt LICENSE; do cp "$T/kokoro-multi-lang-v1_0/$f" .voz/; done
for i in 1 2 3 4; do curl -fL -C - -o "$T/s.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 && break; done
tar xjf "$T/s.tar.bz2" -C "$T"; mkdir -p .voz/st3; cp "$T"/sherpa-onnx-supertonic-3-*/* .voz/st3/; rm -r "$T"
pip install onnxruntime sherpa-onnx espeakng-loader phonemizer-fork numpy scipy
