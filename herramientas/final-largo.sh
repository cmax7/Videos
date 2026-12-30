#!/bin/bash
# Final de un video LARGO de punta a punta: sonido, revisor de cifras, grabacion por trozos, union y revision. Si se corta, repetir: sigue donde iba. bash herramientas/final-largo.sh <juego>   (en segundo plano)
set -o pipefail; cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g) JUEGO=$1; id=$(node --input-type=module -e "import {VIDEO} from '$PWD/juegos/$1/plan.mjs'; console.log(VIDEO.id)") && A=out/$id.wav || exit 1; paso(){ echo; echo "### $(TZ=America/Santiago date +%H:%M) $*"; }
paso "1/5 cifras y reglas"; node juegos/$1/check.mjs | grep -v "^OK" ; [ ${PIPESTATUS[0]} = 0 ] || exit 1
paso "2/5 sonido"; python3 juegos/$1/audio.py $A | tail -2 || exit 1
D=out/trozos-$id; H=$(cat juegos/$1/*.mjs juegos/$1/*.json motor/render.mjs | md5sum | cut -c1-32); if [ -d $D ] && [ "$(cat $D/huella 2>/dev/null)" != "$H" ]; then paso "el dibujo cambio: se graba de nuevo"; rm -rf $D; fi; mkdir -p $D; echo $H > $D/huella
paso "3/5 grabacion"; node motor/render.mjs trozos ${OBREROS:-4} || exit 1; paso "4/5 union"; bash herramientas/unir.sh $id $A || exit 1; paso "5/5 revision"; bash herramientas/revisar.sh out/$id.mp4; bash herramientas/celular.sh out/$id.mp4; echo; echo "TERMINADO out/$id.mp4"
