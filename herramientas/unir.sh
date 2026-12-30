#!/bin/bash
# Une el render mudo con su audio y deja el archivo final para las tres redes. bash herramientas/unir.sh <id> <audio.wav>
# out/<id>-mudo.mp4 + audio -> out/<id>.mp4 (1080x1920, 60 fps, menos de 100 MB para Instagram)
cd "$(dirname "$0")/.."; o=out/$1.mp4
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$1-mudo.mp4); b=$(awk -v d=$d 'BEGIN{b=94*8000/d-260; print int(b>13000?13000:b)}'); [ "$(ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 out/$1-mudo.mp4)" = 1920 ] && b=9000   # horizontal: solo va a YouTube, sin limite de 100 MB. los videos largos bajan un poco para no pasar de 100 MB
ffmpeg -y -v error -i out/$1-mudo.mp4 -i "$2" -map 0:v -map 1:a -c:v libx264 -preset fast -b:v ${b}k -maxrate $((b*13/10))k -bufsize $((b*2))k -pix_fmt yuv420p -g 120 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af alimiter=limit=0.80:attack=2:release=60:level=false -c:a aac -b:a 256k -movflags +faststart $o && ls -la $o && ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 $o
