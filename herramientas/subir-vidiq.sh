#!/bin/bash
# Sube un archivo al enlace que entrega vidiq_video_upload (localFile). bash herramientas/subir-vidiq.sh archivo.mp4 'URL'
U=$(printf '%b' "$2"); X=$(curl -sS -m 60 -o /dev/null -D - -X POST -H "x-goog-resumable: start" -H "x-upload-content-type: video/mp4" -H "x-upload-content-length: $(stat -c %s "$1")" -H "Content-Length: 0" "$U" | tr -d '\r' | sed -n 's/^[Ll]ocation: *//p' | tail -1)
[ -n "$X" ] || { echo "sin enlace de subida"; exit 1; }; curl -sS -m 280 -o /dev/null -w "%{http_code} %{size_upload}\n" -X PUT -T "$1" "$X"
