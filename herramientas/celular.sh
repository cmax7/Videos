#!/bin/bash
# Copia liviana para verla en el chat, a 60 cuadros: a 30 y muy comprimida, lo que pasa rapido parece titilar. bash herramientas/celular.sh out/video.mp4 -> out/video-celular.mp4
T="scale=720:1280 -r 60"; B=7M; [ "$(ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 "$1")" = 1920 ] && T="scale=1280:720" && B=3500k   # horizontal: conserva sus cuadros por segundo
ffmpeg -v error -y -i "$1" -vf $T -c:v libx264 -preset fast -b:v $B -maxrate 10M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "${1%.mp4}-celular.mp4" && echo "${1%.mp4}-celular.mp4"
