#!/bin/bash
# Une los tramos ya grabados en las dos historias: bash juegos/previa/armar.sh   -> out/historia-2-reto.mp4 y out/historia-2-respuesta.mp4
# Tramos (60 cuadros por segundo): PARTE=reto 0-440, 440-880, 880-1320 y PARTE=manana 393-1059. El corte del reto es la revelacion (cuadro 1098).
cd "$(dirname "$0")/../.."; R=1098; A=$(awk "BEGIN{print $R/60}"); V="-c:v libx264 -preset slow -crf 16 -maxrate 16M -bufsize 24M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart"
T="[0:v][1:v][2:v]concat=n=3:v=1[v]"
ffmpeg -v error -y -i out/tramo_0.mp4 -i out/tramo_440.mp4 -i out/tramo_880.mp4 -i out/previa-reto.wav -filter_complex "$T;[v]trim=end_frame=$R,setpts=PTS-STARTPTS[o];[3:a]atrim=0:$A,afade=t=out:st=$(awk "BEGIN{print $A-.12}"):d=0.12,alimiter=limit=0.80:attack=2:release=60:level=false[a]" -map "[o]" -map "[a]" -r 60 $V out/historia-2-reto.mp4
# respuesta: revelacion y calentamiento (hasta el cuadro 1320) y despues los tres niveles, con el cambio sobre el golpe
ffmpeg -v error -y -i out/tramo_880.mp4 -i out/tramo_393.mp4 -i out/previa-reto.wav -i out/previa-manana.wav -filter_complex "[0:v]trim=start_frame=$((R-880)),setpts=PTS-STARTPTS,fade=t=out:st=3.55:d=0.15:color=white[x];[1:v]setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.3:color=white[y];[x][y]concat=n=2:v=1[o];[2:a]atrim=$A:22.03,asetpts=PTS-STARTPTS[p];[3:a]atrim=6.52:17.65,asetpts=PTS-STARTPTS[q];[p][q]acrossfade=d=0.06:c1=tri:c2=tri,afade=t=in:d=0.01,afade=t=out:st=14.35:d=0.45,alimiter=limit=0.80:attack=2:release=60:level=false[a]" -map "[o]" -map "[a]" -r 60 $V out/historia-2-respuesta.mp4
ls -la out/historia-2-*.mp4
