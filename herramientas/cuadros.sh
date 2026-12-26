#!/bin/bash
# Cuadros sueltos de una escena en boceto, en paralelo, y una hoja para revisarlos: out/hoja.jpg
# bash herramientas/cuadros.sh <juego> <segundo> <segundo> [...]   (dos o mas)
cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g); J=$1; shift; T=("$@"); n=${#T[@]}; [ $n -ge 2 ] || { echo "hacen falta dos segundos o mas"; exit 1; }; m=$(((n+1)/2))
node engine/boceto.mjs $J ${T[@]:0:$m} & node engine/boceto.mjs $J ${T[@]:$m} & wait
a=(); f=""; g=""; for i in ${!T[@]}; do a+=(-i out/${J}_${T[$i]}.jpg); f+="[$i]scale=600:-1[v$i];"; g+="[v$i]"; done; ffmpeg -v error -y "${a[@]}" -filter_complex "$f${g}hstack=$n" out/hoja.jpg && echo out/hoja.jpg
