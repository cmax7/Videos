#!/bin/bash
# Historia de Instagram en dos partes (engine/historia). bash herramientas/historia.sh pregunta|respuesta
cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g) FPS=60 PARTE=$1; python3 engine/historia/audio.py out/historia.wav && node engine/boceto.mjs historia && mv out/historia-muestra.mp4 out/historia-01-$1.mp4 && ls -la out/historia-01-$1.mp4
