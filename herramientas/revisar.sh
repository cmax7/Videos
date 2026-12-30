#!/bin/bash
# Revision tecnica del video ya unido: formato, peso, cuadros negros o congelados, volumen, bucle y hoja con un cuadro por segundo. bash herramientas/revisar.sh out/video.mp4
v=$1; t=$(mktemp -d); di(){ [ "$1" = 1 ] && echo "OK    $2" || echo "MIRAR $2"; }
IFS=, read -r an al fps < <(ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$v"); mb=$(( $(stat -c %s "$v") / 1000000 )); du=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
mx=100; [ $an = 1920 ] && mx=600; di $([ "$an$al$fps" = 1080192060/1 ] || [ "$an$al$fps" = 1920108030/1 ] && echo 1 || echo 0) "formato ${an}x${al}, $fps cuadros, $du s"; di $([ $mb -lt $mx ] && echo 1 || echo 0) "pesa $mb MB (maximo $mx)"
ffmpeg -hide_banner -nostats -i "$v" -vf "scale=360:-1,blackdetect=d=0.05:pix_th=0.02,freezedetect=n=0.0003:d=0.4" -an -f null - 2>&1 | grep -oE "black_start:[0-9.]+|freeze_start: [0-9.]+" > $t/n &
ffmpeg -hide_banner -nostats -i "$v" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "^ +(I|Peak):" | tr -s ' ' | tr '\n' ' ' > $t/v &
ffmpeg -v error -y -i "$v" -vf "fps=1,scale=200:-1,tile=10x$(( (${du%.*} + 9) / 10 ))" -frames:v 1 "${v%.mp4}-hoja.jpg" & python3 "$(dirname "$0")/bucle.py" "$v" > $t/b & wait
di $([ -s $t/n ] && echo 0 || echo 1) "cuadros negros o congelados: $([ -s $t/n ] && tr '\n' ' ' < $t/n || echo ninguno)"; I=$(grep -oE "I: -?[0-9.]+" $t/v | grep -oE "\-?[0-9.]+"); di $(awk -v i=$I 'BEGIN{print (i>-16&&i<-10)?1:0}') "volumen$(cat $t/v)(lo normal: -11 a -15)"; cat $t/b; echo "hoja: ${v%.mp4}-hoja.jpg"; rm -rf $t
echo "oido (saturacion, chasquidos, cortes, zumbidos):"; python3 "$(dirname "$0")/oido.py" "$1"
