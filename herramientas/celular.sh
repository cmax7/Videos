#!/bin/bash
# Copia liviana para verla en el chat. bash herramientas/celular.sh out/video.mp4 -> out/video-celular.mp4
ffmpeg -v error -y -i "$1" -vf scale=720:1280,fps=30 -c:v libx264 -preset fast -b:v 4M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "${1%.mp4}-celular.mp4" && echo "${1%.mp4}-celular.mp4"
