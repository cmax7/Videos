#!/bin/sh
# Descarga la voz Kokoro (Apache 2.0) a .voz/ (unos 350 MB)
set -e; cd "$(dirname "$0")/.."; T=$(mktemp -d); mkdir -p .voz
for i in 1 2 3 4; do curl -fL -C - -o "$T/k.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 && break; done
tar xjf "$T/k.tar.bz2" -C "$T"; for f in model.onnx voices.bin tokens.txt LICENSE; do cp "$T/kokoro-multi-lang-v1_0/$f" .voz/; done; rm -r "$T"
pip install onnxruntime espeakng-loader phonemizer-fork numpy scipy
