#!/bin/bash
# Video final de punta a punta: sonido, reglas, grabacion por trozos, union, revision y copia para el chat. Si se corta, repetir el mismo comando: sigue donde iba.
# bash herramientas/final.sh <juego>      (en segundo plano: tarda entre 20 y 50 minutos)
set -o pipefail; cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g) JUEGO=$1; [ -f "juegos/$1/plan.mjs" ] || { echo "No existe juegos/$1"; exit 1; }
id=$(node --input-type=module -e "import {VIDEO} from '$PWD/juegos/$1/plan.mjs'; console.log(VIDEO.id)") && A=out/$id.wav; paso(){ echo; echo "### $(TZ=America/Santiago date +%H:%M) $*"; }
paso "1/6 sonido"; python3 juegos/$1/audio.py $A || exit 1
paso "2/6 reglas"; node herramientas/comprobar.mjs $1; r=$?; [ $r = 0 ] || [ "$2" = igual ] || { echo "Hay errores: corregirlos antes de grabar (o repetir con 'igual' si ya se decidio)"; exit 1; }
if grep -q "FISICA = 1" "juegos/$1/planos.mjs" 2>/dev/null; then paso "2b/6 control de calidad de la historia"; node herramientas/control-historia.mjs $1 sin-hojas || [ "$2" = igual ] || { echo "No pasa el control: no se graba. Arreglar, o anotar en permitidos.json lo que es a proposito"; exit 1; }; fi
D=out/trozos-$id; H=$(cat juegos/$1/*.mjs juegos/$1/palabras.json motor/comun/*.mjs motor/historia/*.mjs motor/render.mjs 2>/dev/null | md5sum | cut -c1-32)   # si cambio el dibujo, los trozos viejos no sirven
if [ -d $D ] && [ "$(cat $D/huella 2>/dev/null)" != "$H" ]; then paso "el dibujo cambio: se graba de nuevo"; rm -rf $D; fi; mkdir -p $D; echo $H > $D/huella
paso "3/6 grabacion"; node motor/render.mjs trozos || exit 1; paso "4/6 union"; bash herramientas/unir.sh $id $A || exit 1; paso "5/6 revision"; bash herramientas/revisar.sh out/$id.mp4; paso "6/6 copia para el chat"; bash herramientas/celular.sh out/$id.mp4
echo; echo "TERMINADO out/$id.mp4  Falta: mirar out/$id-hoja.jpg, mostrar la copia y, con su si, subirlo a Drive"
