#!/bin/bash
# Sube un archivo al enlace que entrega vidiq_video_upload (localFile). bash herramientas/subir-vidiq.sh archivo.mp4 'URL'
# Por partes de 64 MB: los archivos grandes (videos largos) se cortaban en una sola subida.
F="$1"; U=$(printf '%b' "$2"); N=$(stat -c %s "$F"); P=$((64*1024*1024)); T=$(mktemp)
X=$(curl -sS -m 60 -o /dev/null -D - -X POST -H "x-goog-resumable: start" -H "x-upload-content-type: video/mp4" -H "x-upload-content-length: $N" -H "Content-Length: 0" "$U" | tr -d '\r' | sed -n 's/^[Ll]ocation: *//p' | tail -1)
[ -n "$X" ] || { echo "sin enlace de subida"; exit 1; }; O=0; I=0
while [ "$O" -lt "$N" ]; do
  L=$((N-O < P ? N-O : P)); tail -c +$((O+1)) "$F" | head -c "$L" > "$T"
  C=$(curl -sS -m 280 -o /dev/null -D "$T.h" -w '%{http_code}' -X PUT -H "Content-Range: bytes $O-$((O+L-1))/$N" --data-binary @"$T" -H "Content-Type: video/mp4" "$X")
  case "$C" in
    200|201) O=$N ;;
    308) R=$(tr -d '\r' < "$T.h" | sed -n 's/^[Rr]ange: *bytes=0-//p' | tail -1); O2=$(( ${R:--1} + 1 )); [ "$O2" -gt "$O" ] && I=0 || I=$((I+1)); O=$O2 ;;
    *) I=$((I+1)); echo "reintento ($C)"; sleep 3 ;;
  esac
  echo "$C $((O/1000000)) de $((N/1000000)) MB"; [ "$I" -gt 4 ] && { rm -f "$T" "$T.h"; echo "no avanza"; exit 1; }
done; rm -f "$T" "$T.h"; echo LISTO
