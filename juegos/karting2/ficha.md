# Karting 2, Venecia

60,3 s. APROBADO. Programado: jueves 31, 13:00.

## Textos de la publicación (aprobados)
Título de YouTube: ¿Qué tan buena es tu coordinación? #retovisual #juegosmentales

**YouTube**
Reto visual de coordinación y agilidad mental: usa tus pies como pedales y pisa cada bloque justo cuando llegue al aro, al ritmo del Invierno de Vivaldi.

Son 105 pisadas entre los canales de Venecia. Partes a 100 km/h, cae la noche, la música se acelera y cruzas la meta a 300. Hay bloques que se mantienen y otros que se pisan con los dos pies a la vez.

Este juego mental pone a prueba tu concentración, tus reflejos y tu ritmo. Esta es la dificultad normal: hazlo sin pausar el video.

Comenta si quieres que el próximo sea más difícil, y mándaselo a ese amigo que tiene dos pies izquierdos.

En Nejo Shorts hacemos juegos mentales, retos visuales y test de memoria para desafiar tu mente. Sígueme y no te pierdas el próximo.

#retovisual #juegosmentales #agilidadmental

**Instagram**
¿Qué tan buena es tu coordinación? 👟

Mándaselo a ese amigo que tiene dos pies izquierdos, a ver si llega a la meta.

Usa tus pies como pedales y pisa cada bloque cuando llegue al aro, al ritmo del Invierno de Vivaldi. Son 105 pisadas y cada vez va más rápido.

Un reto visual y juego mental de coordinación y ritmo.

¿Fue muy fácil? Comenta si quieres que el próximo sea más difícil y sígueme para no perdértelo.

#retovisual #juegosmentales #agilidadmental #coordinacion #vivaldi

**TikTok**
Reto visual 👟 Usa tus pies como pedales y sigue el ritmo del Invierno de Vivaldi. ¿Llegaste a la meta sin fallar? Pon a prueba tu agilidad mental y mándaselo a ese amigo que tiene dos pies izquierdos.
#retovisual #juegosmentales #agilidadmental #coordinacion #vivaldi

## Historial
- Pedido de la persona: otro de los pies como el karting (`juegos/pedales`), con MÁS NIVEL y diciéndolo en el video, y con música clásica de Vivaldi adaptada a electrónica con bajo fuerte.
- Gancho APROBADO: "¿Qué tan buena es tu coordinación? Si llegas a la meta sin fallar, eres nivel experto. Pisa cada bloque con el pie de su color, aunque esté cruzado. Listo... ¡ya!"
- Propuesto: cerca de 90 pisadas (el 1 tiene 58), de 200 a 400 km/h, dos seguidas con el mismo pie y pies cruzados (el color dice el pie; el bloque puede estar en cualquier lado). En la mitad se corta la música, la pista cae en picada y vuelve el bajo.
- Confirmado por la persona: **Invierno** de Vivaldi combinado con electrónica, y **Venecia minimalista**. La partitura (IMSLP, dominio público) dice en el tema principal "Correr, battendo i piedi ogni momento" (correr golpeando los pies): es justo el juego; usar ese tema.
- Canción: `python3 juegos/karting2/cancion.py out/invierno.wav` (también escribe `out/invierno.json` con las pisadas). Muestra 1 (140 bpm) RECHAZADA: no se intuía cuándo pisar o se sentía demasiado rápido. Muestra 2 (124 bpm): se siente cuándo pisar, pero la encontró muy lenta y muy aguda. Muestra 3 (138-146-154 bpm): le gustó, pero pidió empezar antes, llevar a las pisadas el ritmo acelerado de la parte famosa y agregar pisadas que se mantienen. Muestra 4: perdió la epicidad de la 3 y era siempre izquierda-derecha. Muestra 5: convenció y los PASOS quedaron APROBADOS (100 pisadas, no cambiarlos), pero pidió una auditoría porque podría ser mejor. Muestra 6: orquesta grabada de verdad (MuseScore General, licencia MIT/CC0) detrás de la electrónica, contracanto de trompas que sube mientras el tema baja, instrumentos nuevos en cada parte, cortes que conservan el pulso y final grande. Necesita `apt-get install fluidsynth musescore-general-soundfont` y `pip install mido`. Prueba para pisar: `python3 juegos/karting2/prueba.py`. Le gustó el cambio, pero quería en cada pisada el tono electrónico de la 5 y unas 5 pisadas más en el primer tramo. **Muestra 7 APROBADA** (105 pisadas): canción y pasos cerrados, no cambiarlos.
- Pedidos para el guion (domingo 27): al comienzo dejar claro que es la **dificultad normal**; al final, primero "Mándaselo a..." y después preguntar si fue muy fácil y pedir que comenten si quieren que el próximo sea más difícil. Por eso ya no va "nivel experto" en el gancho, y los pies cruzados quedan para el próximo, más difícil.
- Escena hecha en `juegos/karting2` (`scene.mjs`, `camino.mjs`, `plan.mjs`, `pasos.json` sale de la canción; reutiliza la zapatilla del karting 1): viaducto de piedra nevado sobre el Gran Canal, dos alfombras (roja y azul), palacios con pocas ventanas encendidas, puentes con el logo como clave, faroles rosados, postes de amarre rojos a la izquierda y azules a la derecha, sol detrás de la cúpula y el campanario, kart negro y dorado. Etiqueta "DIFICULTAD NORMAL" en el comienzo. Cuadro suelto: `node motor/boceto.mjs karting2 18.2`. Imagen y guion APROBADOS el domingo 27; la persona pidió saltarse la muestra e ir directo al video completo.
- Video completo de 60,3 s: atardecer, anochece en la parte 2, noche con luna en la 3, fuegos artificiales en la meta y vuelve el atardecer para el bucle. Semáforo de partida; el "¡ya!" cae en la primera pisada. Agregué la voz "¡Ahora más rápido!" y "¡Último tramo!" y dos ayudas en pantalla (bloque largo y dos juntos): contárselo. Revisión: `node juegos/karting2/check.mjs`. Audio: `python3 juegos/karting2/audio.py out/karting-02.wav`. Video final: `JUEGO=karting2 node motor/render.mjs trozos` y luego `unir.sh karting-02 out/karting-02.wav`. TERMINADO el domingo 27. Versión 1: la persona encontró "Mándaselo..." sin emoción y apurado. Versión 2: esa frase, "¿Fue muy fácil?..." y "Sígueme" regrabadas con emoción (empieza con una risa) y un compás más de cierre; grabada en 25 min (411 ms por cuadro), revisada y en Drive, "3 En reserva" (la 1 quedó en la papelera). Video APROBADO y fecha aprobada: jueves 31, 13:00. Post de vidIQ 36e91626-3c36-4cdb-85b6-9f14dbee2442: TikTok e Instagram programados; YouTube se sube el lunes 28 a las 05:20. En Drive, "2 Programados". El tren y los dos autos quedaron corregidos igual (título solo con la pregunta).
