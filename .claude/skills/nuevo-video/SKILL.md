---
name: nuevo-video
description: Convierte una idea de juego en un video completo de Nejo Shorts, sin aprobaciones intermedias, y registra los cambios de cada versión. Usar cuando la persona da una idea para un video, dice "nuevo video", pide "hazme un video de..." o pide cambios a uno que ya vio.
---

# De una idea a un video completo

Decisión de la persona (martes 29 de diciembre de 2026): **una idea entra y sale un video completo; recién ahí se itera.** No pedir aprobación de concepto, guion, imagen ni muestra. Las decisiones las toma Claude y las cuenta al entregar.

Preguntar antes solo si la idea no se entiende o contradice algo que ya rechazó. Si no hay idea ("busquemos una"), proponer tres en una línea cada una, con recomendación, y seguir con la que elija.

Al empezar, decir en una o dos líneas qué se entendió y cuánto va a tardar.

## 1. Investigación (sin gastar créditos)
Leer `docs/CAMBIOS.md` COMPLETO, los tipos de reto en `docs/AUDITORIA.md`, `docs/REFERENCIAS.md` y la ficha del video aprobado más parecido. Mirar los números del canal y, si hace falta, buscar en internet. Dejar en la ficha: qué funcionó parecido, qué molde se usa, **qué UNA cosa cambia**, qué puede salir mal.

## 2. Guion
`node herramientas/nuevo.mjs <nombre> "¿Pregunta?" --molde <molde>` (tabla de moldes en `docs/COMO-SE-HACE.md`). Escribir TODAS las frases, los momentos y también los textos de la publicación. La explicación dice QUÉ hacer y CUÁNDO en los primeros 5 segundos, mientras la imagen lo muestra (modelo: "Encoge los dedos cuando toque el botón"). Pasar cada frase por "Frases" de `docs/CAMBIOS.md`: ahí se cayeron la mayoría de las versiones.

## 3. Movimiento
Programar el juego y mirarlo en movimiento, a 60 cuadros y baja resolución, antes de decorar. Jugarlo como quien no lo conoce: ¿se entiende sin leer?, ¿se puede seguir?, ¿se adivina la respuesta sin jugar?, ¿algo se detiene? Si el juego no funciona, se cambia aquí, no después.

## 4. Sonido
Voz en una sola petición (2 tomas de las frases importantes), transcribirla, ajustar los tiempos a la voz, canción y efectos.

## 5. Armado y revisión propia
Mundo, `node herramientas/comprobar.mjs <nombre>` sin errores, y las cinco preguntas de la regla principal. Después, recorrer `docs/CAMBIOS.md` fila por fila: **¿la persona ya corrigió esto en otro video?** Lo que falle se arregla antes de mostrar.

## 6. Versión 1 completa
`bash herramientas/final.sh <nombre>` en segundo plano. Mirar la hoja y entregar en un solo mensaje: el video, los textos para publicar y, en pocas líneas, qué se decidió y por qué. Avisar al teléfono. Terminar con una sola pregunta: qué cambiaría.

## 7. Iterar
Con cada respuesta de la persona:
1. Anotar cada cambio en `docs/CAMBIOS.md` ANTES de tocar el video, con su causa de fondo.
2. Aplicar la causa a todo el video, no solo al punto nombrado.
3. Juntar todos los cambios en una sola versión nueva y completa.
Tras dos versiones seguidas rechazadas enteras, parar y proponer otra idea.

## 8. Cierre
Con su aprobación: a Drive "3 En reserva", ficha y `docs/ESTADO.md`. Programar o publicar SOLO cuando lo pida (`docs/PUBLICAR.md`). Consolidar: cada cambio marcado GRANDE pasa a `CLAUDE.md`, al molde o, si se puede medir, a `comprobar.mjs`. Anotar cuántas versiones tomó. A las 24 horas de publicado, sus números van al documento privado y la lección, sin cifras, a `docs/AUDITORIA.md`.
