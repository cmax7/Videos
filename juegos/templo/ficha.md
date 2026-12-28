# El puente del templo perdido (memoria)

46 s. APROBADO el lunes 28, SIN programar. Id de Drive en el documento privado.

- **Gancho final:** abre cayendo ("Acabas de morir en el segundo uno..."), sin pregunta: es una excepción solo para esta prueba de retención.
- **Así quedó:** puente de 5 filas de 2, el templo despierta a los 16,5 s, puente de 6 filas de 3, roca, falsa victoria, última trampa (¿cuántas veces pisaste el centro? 2) y cierre de 8 s.
- **Al publicarlo:** comparar su retención con los anteriores.
- **Lo que pidió y ya está:** música de videojuego muy baja con eco de sala (el volumen quedó como norma en `motor/comun/sonido/mezcla.py`), cierre más rápido, "¡Sígueme!" con fuerza y el resto pícaro, 30 % menos de espera entre losas.
- Lo de abajo es el historial: donde diga "espera aprobación", ya se aprobó.

## Textos de la publicación (propuesta, SIN aprobar: en pausa hasta ver los datos de Metricool)
Título de YouTube: ¿Tu memoria te salvaría la vida? #testdememoria #juegosmentales

**YouTube**
Test de memoria visual: memoriza las piedras que se iluminan y cruza el puente sin equivocarte, porque las demás se caen al abismo.

Primero hay dos caminos. Después el templo despierta, los caminos son tres y tienes menos tiempo. Y cuando crees que ya llegaste, falta una última pregunta.

Este juego mental pone a prueba tu memoria y tu concentración. Hazlo sin pausar el video.

Comenta en qué fila caíste, y mándaselo a ese amigo que se olvida hasta de tu cumpleaños.

En Nejo Shorts hacemos juegos mentales, retos visuales y test de memoria para desafiar tu mente. Sígueme y no te pierdas el próximo.

#testdememoria #juegosmentales #memoriavisual

**Instagram**
¿Tu memoria te salvaría la vida? 🗿

Mándaselo a ese amigo que se olvida hasta de tu cumpleaños, a ver si cruza el puente.

Memoriza las piedras que se iluminan, porque las demás se caen. Después el templo despierta y los caminos son tres.

Un test de memoria visual y juego mental de concentración: sin pausar el video.

Comenta en qué fila caíste y sígueme para el próximo.

#testdememoria #juegosmentales #memoriavisual #concentracion #retovisual

**TikTok**
Test de memoria 🗿 Memoriza las piedras que se iluminan y cruza el puente: las demás se caen. ¿En qué fila caíste? Mándaselo a ese amigo que se olvida hasta de tu cumpleaños.
#testdememoria #juegosmentales #memoriavisual #retovisual #concentracion

## Historial
- Más simple que el mapache. Espacio libre: jueves 31, 21:00. Concepto APROBADO: el puente del templo perdido (código en `juegos/templo`). Gancho APROBADO: "¿Tu memoria te salvaría la vida? Memoriza las piedras que se iluminan, porque las demás se caen. Listo... ¡ya!" Estética APROBADA el domingo 27. Noche de luna turquesa y fuego; logo tallado en cada piedra (sello); antorchas fijas en columnas.
- Guion propuesto (cerca de 60 s): vuelo por un túnel hasta el puente; en "las demás se caen" se desploma una columna con su fuego, y en "caes al vacío" la cámara se asoma. Parte 1: 5 filas de 2. Los ojos de los guardianes se encienden, el templo se derrumba y aparece la parte 2: 6 filas de 3, con luz de fuego. Final en el ídolo; la puerta lleva de vuelta al túnel (bucle).
- Voces por grabar cuando se apruebe: "¡El templo se derrumba! Ahora son tres caminos." / "Comenta si llegaste al ídolo, o en qué piedra te caíste." / "Sígueme, que el próximo templo es peor." / "Mándaselo a ese amigo que se olvida hasta de tu cumpleaños, y pregúntale..." (empalma con la pregunta del comienzo).
- Cada lado tiene su nota (izquierda re, derecha la), al memorizar y al cruzar.
- **Versión final: 55,2 s, 90 MB, grabada en 19 min (351 ms por cuadro).** Revisada: sin cuadros negros ni congelados, -14,2 LUFS; el final termina en un destello de oro y empalma con el salto del comienzo. Comandos: `node juegos/templo/check.mjs`, `python3 juegos/templo/audio.py out/templo-01.wav`, `JUEGO=templo node motor/render.mjs trozos`, `unir.sh templo-01`. Al publicarlo, comparar la retención con los videos anteriores.
- **Música de fondo (pedido de la persona, domingo 27):** v1 fuerte y rápida; v3 y v4 (piano lento) bien de fondo y con eco de sala, pero tristes. Versión 5 en `juegos/templo/cancion.py`: desafiante y dinámica, 104 pulsos por minuto, ritmo de piano medio, cuerdas cortas y tambor de mano, 24 compases que se repiten sin corte, y otro 15 % más baja. Muestra enviada, ESPERA APROBACIÓN; si gusta, reemplazar el archivo de Drive por `out/templo-01-cancion.mp4` (se rehace uniendo `audio.py` con el video, sin volver a grabar). La palabra "memorizas" del gancho está dicha rápido en la grabación: se ofreció regrabarla (sin respuesta).
- **Cierre acelerado (pedido de la persona, domingo 27):** música versión 5 aceptada ("ok"). Desde "Casi lo logras" el cierre baja de 20 a 15 s y el video queda en 50 s; las cinco frases finales se regrabaron enérgicas y desafiantes. Ya está grabado en calidad final (`out/templo-01.mp4`, 82 MB, revisado). Después pidió "Sígueme..." más enérgica (regrabada, casi a gritos y terminando arriba) y un toque enérgico en la música (sonajero, tambores y cuerdas rápidas; crece en el cierre). Le gustó; pidió dos ajustes, ya aplicados: el resto de "Sígueme..." pícaro y desafiante en vez de agresivo (se conserva el "¡Sígueme!" que aprobó), y 30 % menos de espera entre losa y losa: el video queda en **46 s**. ESPERA APROBACIÓN para reemplazar el archivo de Drive (el de Drive todavía es el de 55 s, sin música constante).
- **Prueba de 48 s (domingo 27 en la noche):** la muestra 2 no le convenció del todo; pidió SOLO PROBAR un guion de retención que pegó, con el video entero. LE CONVENCE y quiere probar el formato en publicación; pidió cambios (aplicados en la muestra de 55 s, APROBADA el domingo 27; pidió NO programarlo todavía: se guarda en reserva y otro día se ve): cruce un 17 % más rápido, "Casi lo logras... pero una última pregunta" con más tensión (luz roja, latidos, cuenta atrás) y cierre con calma con Comenta, Mándaselo y Sígueme. Abre "Acabas de morir en el segundo uno... y si no memorizas estas cinco piedras, vas a volver a caer" (es una excepción a la regla de la pregunta solo para esta prueba), giro a los 20 s (guardianes, el templo se abre), puente 2 de tres caminos, roca que rompe una piedra a los 33,9 s, falsa victoria y última trampa ("¿cuántas veces pisaste el centro?" con piedras 1, 2 y 3; respuesta 2 a los 45,0 s), ídolo y "Comenta en qué fila caíste". Código actual de `juegos/templo`; la versión anterior está en el commit 2e9e37c. Voz: `python3 juegos/templo/voz.py 48`.
- Muestra 1: gustó, pero lenta y con apertura plana. Muestra 2 (20 s, ESPERA APROBACIÓN): abre cayendo al vacío con la pregunta, el tiempo retrocede, sale "Un error, y caes al vacío" (ya se ve) y el primer puente es más rápido fila a fila. Con ese ritmo el video completo queda cerca de 48 s. Desenfoque propio en `juegos/templo/post.mjs`.
- Muestra 1, de 28,4 s: `python3 juegos/templo/audio.py out/templo.wav` y `ESCALA=.66667 node motor/boceto.mjs templo`. ESPERA APROBACIÓN. Aligerada de 3,5 a 1,2 s por cuadro suelto (profundidad previa, manchas por vértice, reflejos solo en el metal).
