#!/bin/bash
# Una historia 3D de punta a punta, en el orden correcto y sin saltarse la revision. Se puede repetir: sigue desde donde quedo.
# bash herramientas/historia-completa.sh <nombre> preparar     voz (la de la persona, o hecha desde guion.txt) + tiempos de cada palabra calzados al silencio real
# bash herramientas/historia-completa.sh <nombre> revisar      eventos, control de calidad y hojas para mirar (1 a 2 minutos). Repetir hasta que diga PASA
# bash herramientas/historia-completa.sh <nombre> grabar       control + grabacion + union + revision tecnica + copia para el chat (en segundo plano)
set -o pipefail; cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g) PATH=$PATH:$HOME/.local/bin; n=$1; J=juegos/$n; [ -f "$J/planos.mjs" ] || { echo "No existe $J. Primero: node herramientas/nueva-historia.mjs $n \"Titulo\""; exit 1; }
voz=$(ls out/voz/$n.{wav,mp3,m4a} 2>/dev/null | head -1)
case $2 in
preparar) if [ -z "$voz" ]; then [ -s $J/guion.txt ] || { echo "Falta la voz (out/voz/$n.mp3) o el guion ($J/guion.txt)"; exit 1; }; echo "No hay audio: se hace la voz desde el guion"; python3 herramientas/voz-historia.py $n || exit 1; fi
  python3 herramientas/palabras.py $n || exit 1; echo; echo "Listo. Leer los MIRAR (la voz dice algo que no esta en el guion: puede ser una indicacion leida por error) y escribir $J/planos.mjs";;
revisar) grep -q "tienes hambre" $J/planos.mjs && [ $n != ninja ] && { echo "planos.mjs todavia es la plantilla"; exit 1; }; grep -q "FISICA = 1" $J/planos.mjs || { echo "Falta: export const FISICA = 1 en planos.mjs"; exit 1; }
  node herramientas/eventos-historia.mjs $n > out/eventos-$n.txt || { cat out/eventos-$n.txt; exit 1; }; node herramientas/control-historia.mjs $n;;
grabar) node herramientas/eventos-historia.mjs $n > /dev/null || exit 1; bash herramientas/final.sh $n;;
*) sed -n 2,6p "$0";; esac
