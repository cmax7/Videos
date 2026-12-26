#!/bin/bash
# Revision tecnica: formato, cuadros negros o congelados, volumen, bucle y hoja con un cuadro por segundo. bash herramientas/revisar.sh out/video.mp4
v=$1; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 "$v"; ls -la "$v"
ffmpeg -hide_banner -nostats -i "$v" -vf "scale=360:-1,blackdetect=d=0.05:pix_th=0.02,freezedetect=n=0.0003:d=0.4" -an -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_end" &
ffmpeg -hide_banner -nostats -i "$v" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "^ +(I|Peak):" &
ffmpeg -v error -y -i "$v" -vf "fps=1,scale=200:-1,tile=10x5" -frames:v 1 "${v%.mp4}-hoja.jpg" & python3 "$(dirname "$0")/bucle.py" "$v" & wait; echo "${v%.mp4}-hoja.jpg"
