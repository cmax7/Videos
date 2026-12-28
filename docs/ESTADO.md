# Estado del proyecto

Actualizado: lunes 28 de diciembre de 2026, 05:50 (Chile). Comprobar siempre la programación real con `vidiq_social_post_list` antes de afirmar algo.

## Videos

| Video | Código | Estado |
|---|---|---|
| Auto rojo | `engine/` (autos-07) | Publicado |
| Auto amarillo | `engine/` (autos-08) | Publicado |
| Vasos 1 | `engine/vasos` | Publicado |
| Sigue el as | `engine/cartas` | Publicado |
| Ritmo con los pies | `engine/pies` | Publicado: sábado 26, 22:00 |
| Sigue al pingüino | `engine/pinguinos` | Publicado: domingo 27, 13:00 en las tres redes (la persona confirmó que en YouTube está público) |
| Dos tableros de vasos | `engine/dobles` | Publicado: domingo 27, 21:00 (comprobado en Instagram y TikTok; en YouTube la persona puso la misma hora) |
| Karting neón | `engine/pedales` | Programado: lunes 28, 13:00 en las tres redes |
| Encuentra la N entre las M | `engine/letras` | Programado: martes 29, 13:00 en Instagram y TikTok. YouTube: subido el domingo 27 y programado a la misma hora |
| Números del 1 al 25 | `engine/cerebro` | Programado: lunes 28, 21:00 en Instagram y TikTok. YouTube: subido el domingo 27 y programado a la misma hora |
| ¿Qué se robó? (mapache), versión 1 de 43,5 s | commit `ac3269a` | En reserva, terminado. No borrar |
| ¿Qué se robó? (mapache), versión 2 de 56 s | `engine/mapache` | Terminado y revisado. Programado: martes 29, 21:00 en Instagram y TikTok. YouTube: subido el domingo 27 y programado a la misma hora |
| Auto verde | — | Descartado. NUNCA publicar (quedó privado en YouTube) |
| El expreso de medianoche (contar pasajeros), 57,6 s | `engine/expreso` | Terminado y revisado. Programado: miércoles 30, 13:00 en Instagram y TikTok. YouTube: subido el lunes 28 y programado a la misma hora |
| Karting 2, Venecia, 60,3 s | `engine/karting2` | Terminado y aprobado. Programado: jueves 31, 13:00 en Instagram y TikTok. YouTube: subido el lunes 28 y programado a la misma hora |
| Karting 3, la montaña del rey, 3 niveles, 64,5 s | `engine/karting3` | Versión 2 revisada el lunes 28: árboles que titilaban, sensación de fallas y poco cambio; además, 70 % menos de sacudida de cámara. Versión 3 TERMINADA (791 ms por cuadro, 51 min, 93 MB) y en "3 En reserva"; los primeros 19 s le gustaron, ESPERA APROBACIÓN del video completo. Textos propuestos en `docs/TEXTOS.md`, sin aprobar. Sin programar. La v1 y la v2 siguen ahí con el nombre "ANTIGUA": preguntar si van a la papelera |
| El puente del templo perdido (memoria), 46 s | `engine/templo` | TERMINADO con todos los cambios pedidos (música de videojuego, cierre rápido, "Sígueme" pícaro, cruce 30 % más rápido) y subido a "3 En reserva". APROBADO por la persona el lunes 28. La versión de 55 s está en la papelera de Drive. En reserva en Drive, SIN programar por pedido de la persona ("otro día lo vemos"). Formato de prueba: gancho sin pregunta ("Acabas de morir en el segundo uno..."), giro a los 18 s y última trampa. Faltan los textos |
| Rojo y amarillo a la vez (autos 09), 60,4 s | `engine/` (autos-09) | Terminado y aprobado. Programado: miércoles 30, 21:00 en Instagram y TikTok. YouTube: subido el lunes 28 y programado a la misma hora |

Desde el jueves 31 a las 21:00 no hay nada programado. Los archivos finales están en Drive, carpeta "Videos Reto HD": "1 Publicados", "2 Programados" y "3 En reserva".

## Decisiones de programación
- Decidido el sábado 26: dos de reserva para el lunes 28 (karting y números). Cuando esté el mapache versión 2, programar los otros dos (letras y mapache versión 2), aprobados para el martes 29.
- Instagram es la vara principal para medir; TikTok sigue igual. Revisar TikTok cerca del jueves 31.

## El puente del templo perdido (memoria, domingo 27)
- Más simple que el mapache. Espacio libre: jueves 31, 21:00. Concepto APROBADO: el puente del templo perdido (código en `engine/templo`). Gancho APROBADO: "¿Tu memoria te salvaría la vida? Memoriza las piedras que se iluminan, porque las demás se caen. Listo... ¡ya!" Estética APROBADA el domingo 27. Noche de luna turquesa y fuego; logo tallado en cada piedra (sello); antorchas fijas en columnas.
- Guion propuesto (cerca de 60 s): vuelo por un túnel hasta el puente; en "las demás se caen" se desploma una columna con su fuego, y en "caes al vacío" la cámara se asoma. Parte 1: 5 filas de 2. Los ojos de los guardianes se encienden, el templo se derrumba y aparece la parte 2: 6 filas de 3, con luz de fuego. Final en el ídolo; la puerta lleva de vuelta al túnel (bucle).
- Voces por grabar cuando se apruebe: "¡El templo se derrumba! Ahora son tres caminos." / "Comenta si llegaste al ídolo, o en qué piedra te caíste." / "Sígueme, que el próximo templo es peor." / "Mándaselo a ese amigo que se olvida hasta de tu cumpleaños, y pregúntale..." (empalma con la pregunta del comienzo).
- Cada lado tiene su nota (izquierda re, derecha la), al memorizar y al cruzar.
- **Versión final: 55,2 s, 90 MB, grabada en 19 min (351 ms por cuadro).** Revisada: sin cuadros negros ni congelados, -14,2 LUFS; el final termina en un destello de oro y empalma con el salto del comienzo. Comandos: `node engine/templo/check.mjs`, `python3 engine/templo/audio.py out/templo-01.wav`, `JUEGO=templo node engine/render.mjs trozos`, `unir.sh templo-01`. Al publicarlo, comparar la retención con los videos anteriores.
- **Música de fondo (pedido de la persona, domingo 27):** v1 fuerte y rápida; v3 y v4 (piano lento) bien de fondo y con eco de sala, pero tristes. Versión 5 en `engine/templo/cancion.py`: desafiante y dinámica, 104 pulsos por minuto, ritmo de piano medio, cuerdas cortas y tambor de mano, 24 compases que se repiten sin corte, y otro 15 % más baja. Muestra enviada, ESPERA APROBACIÓN; si gusta, reemplazar el archivo de Drive por `out/templo-01-cancion.mp4` (se rehace uniendo `audio.py` con el video, sin volver a grabar). La palabra "memorizas" del gancho está dicha rápido en la grabación: se ofreció regrabarla (sin respuesta).
- **Cierre acelerado (pedido de la persona, domingo 27):** música versión 5 aceptada ("ok"). Desde "Casi lo logras" el cierre baja de 20 a 15 s y el video queda en 50 s; las cinco frases finales se regrabaron enérgicas y desafiantes. Ya está grabado en calidad final (`out/templo-01.mp4`, 82 MB, revisado). Después pidió "Sígueme..." más enérgica (regrabada, casi a gritos y terminando arriba) y un toque enérgico en la música (sonajero, tambores y cuerdas rápidas; crece en el cierre). Le gustó; pidió dos ajustes, ya aplicados: el resto de "Sígueme..." pícaro y desafiante en vez de agresivo (se conserva el "¡Sígueme!" que aprobó), y 30 % menos de espera entre losa y losa: el video queda en **46 s**. ESPERA APROBACIÓN para reemplazar el archivo de Drive (el de Drive todavía es el de 55 s, sin música constante).
- **Prueba de 48 s (domingo 27 en la noche):** la muestra 2 no le convenció del todo; pidió SOLO PROBAR un guion de retención que pegó, con el video entero. LE CONVENCE y quiere probar el formato en publicación; pidió cambios (aplicados en la muestra de 55 s, APROBADA el domingo 27; pidió NO programarlo todavía: se guarda en reserva y otro día se ve): cruce un 17 % más rápido, "Casi lo logras... pero una última pregunta" con más tensión (luz roja, latidos, cuenta atrás) y cierre con calma con Comenta, Mándaselo y Sígueme. Abre "Acabas de morir en el segundo uno... y si no memorizas estas cinco piedras, vas a volver a caer" (es una excepción a la regla de la pregunta solo para esta prueba), giro a los 20 s (guardianes, el templo se abre), puente 2 de tres caminos, roca que rompe una piedra a los 33,9 s, falsa victoria y última trampa ("¿cuántas veces pisaste el centro?" con piedras 1, 2 y 3; respuesta 2 a los 45,0 s), ídolo y "Comenta en qué fila caíste". Código actual de `engine/templo`; la versión anterior está en el commit 2e9e37c. Voz: `python3 engine/templo/voz.py 48`.
- Muestra 1: gustó, pero lenta y con apertura plana. Muestra 2 (20 s, ESPERA APROBACIÓN): abre cayendo al vacío con la pregunta, el tiempo retrocede, sale "Un error, y caes al vacío" (ya se ve) y el primer puente es más rápido fila a fila. Con ese ritmo el video completo queda cerca de 48 s. Desenfoque propio en `engine/templo/post.mjs`.
- Muestra 1, de 28,4 s: `python3 engine/templo/audio.py out/templo.wav` y `ESCALA=.66667 node engine/boceto.mjs templo`. ESPERA APROBACIÓN. Aligerada de 3,5 a 1,2 s por cuadro suelto (profundidad previa, manchas por vértice, reflejos solo en el metal).

## Karting 2 (concepto en curso desde el domingo 27)
- Pedido de la persona: otro de los pies como el karting (`engine/pedales`), con MÁS NIVEL y diciéndolo en el video, y con música clásica de Vivaldi adaptada a electrónica con bajo fuerte.
- Gancho APROBADO: "¿Qué tan buena es tu coordinación? Si llegas a la meta sin fallar, eres nivel experto. Pisa cada bloque con el pie de su color, aunque esté cruzado. Listo... ¡ya!"
- Propuesto: cerca de 90 pisadas (el 1 tiene 58), de 200 a 400 km/h, dos seguidas con el mismo pie y pies cruzados (el color dice el pie; el bloque puede estar en cualquier lado). En la mitad se corta la música, la pista cae en picada y vuelve el bajo.
- Confirmado por la persona: **Invierno** de Vivaldi combinado con electrónica, y **Venecia minimalista**. La partitura (IMSLP, dominio público) dice en el tema principal "Correr, battendo i piedi ogni momento" (correr golpeando los pies): es justo el juego; usar ese tema.
- Canción: `python3 engine/karting2/cancion.py out/invierno.wav` (también escribe `out/invierno.json` con las pisadas). Muestra 1 (140 bpm) RECHAZADA: no se intuía cuándo pisar o se sentía demasiado rápido. Muestra 2 (124 bpm): se siente cuándo pisar, pero la encontró muy lenta y muy aguda. Muestra 3 (138-146-154 bpm): le gustó, pero pidió empezar antes, llevar a las pisadas el ritmo acelerado de la parte famosa y agregar pisadas que se mantienen. Muestra 4: perdió la epicidad de la 3 y era siempre izquierda-derecha. Muestra 5: convenció y los PASOS quedaron APROBADOS (100 pisadas, no cambiarlos), pero pidió una auditoría porque podría ser mejor. Muestra 6: orquesta grabada de verdad (MuseScore General, licencia MIT/CC0) detrás de la electrónica, contracanto de trompas que sube mientras el tema baja, instrumentos nuevos en cada parte, cortes que conservan el pulso y final grande. Necesita `apt-get install fluidsynth musescore-general-soundfont` y `pip install mido`. Prueba para pisar: `python3 engine/karting2/prueba.py`. Le gustó el cambio, pero quería en cada pisada el tono electrónico de la 5 y unas 5 pisadas más en el primer tramo. **Muestra 7 APROBADA** (105 pisadas): canción y pasos cerrados, no cambiarlos.
- Pedidos para el guion (domingo 27): al comienzo dejar claro que es la **dificultad normal**; al final, primero "Mándaselo a..." y después preguntar si fue muy fácil y pedir que comenten si quieren que el próximo sea más difícil. Por eso ya no va "nivel experto" en el gancho, y los pies cruzados quedan para el próximo, más difícil.
- Escena hecha en `engine/karting2` (`scene.mjs`, `camino.mjs`, `plan.mjs`, `pasos.json` sale de la canción; reutiliza la zapatilla del karting 1): viaducto de piedra nevado sobre el Gran Canal, dos alfombras (roja y azul), palacios con pocas ventanas encendidas, puentes con el logo como clave, faroles rosados, postes de amarre rojos a la izquierda y azules a la derecha, sol detrás de la cúpula y el campanario, kart negro y dorado. Etiqueta "DIFICULTAD NORMAL" en el comienzo. Cuadro suelto: `node engine/boceto.mjs karting2 18.2`. Imagen y guion APROBADOS el domingo 27; la persona pidió saltarse la muestra e ir directo al video completo.
- Video completo de 60,3 s: atardecer, anochece en la parte 2, noche con luna en la 3, fuegos artificiales en la meta y vuelve el atardecer para el bucle. Semáforo de partida; el "¡ya!" cae en la primera pisada. Agregué la voz "¡Ahora más rápido!" y "¡Último tramo!" y dos ayudas en pantalla (bloque largo y dos juntos): contárselo. Revisión: `node engine/karting2/check.mjs`. Audio: `python3 engine/karting2/audio.py out/karting-02.wav`. Video final: `JUEGO=karting2 node engine/render.mjs trozos` y luego `unir.sh karting-02 out/karting-02.wav`. TERMINADO el domingo 27. Versión 1: la persona encontró "Mándaselo..." sin emoción y apurado. Versión 2: esa frase, "¿Fue muy fácil?..." y "Sígueme" regrabadas con emoción (empieza con una risa) y un compás más de cierre; grabada en 25 min (411 ms por cuadro), revisada y en Drive, "3 En reserva" (la 1 quedó en la papelera). Video APROBADO y fecha aprobada: jueves 31, 13:00. Post de vidIQ 36e91626-3c36-4cdb-85b6-9f14dbee2442: TikTok e Instagram programados; YouTube se sube el lunes 28 a las 05:20. En Drive, "2 Programados". El tren y los dos autos quedaron corregidos igual (título solo con la pregunta).

## Karting 3 (pedido la noche del domingo 27, hecho de madrugada sin supervisión)
- Pedido: karting nuevo con un desafío de 3 niveles (normal, difícil, extremo), retar a quien mira, poca interrupción del narrador y una canción conocida con ritmo parecido a la del karting 2. La persona dio aprobación adelantada para elegir y producir; NO para publicar.
- Decidido: *En la gruta del rey de la montaña* (Grieg, 1875, dominio público), 138, 150 y 164 pulsos por minuto; la melodía es la nota más fuerte más del 92 % del tiempo en los tres niveles. 142 golpes: 2,1, 3,0 y 3,9 por segundo. Pasos en `engine/karting3/pasos.json` (los escribe `cancion.py`).
- Mundo: fiordo de noche con aurora, entrada de piedra con runas, caverna de cristales y salón de oro del rey sobre un río fundido; meta con corona; salida al fiordo con fuegos artificiales. Guiño: la espada en la piedra, en la caverna.
- **Versión 2 (lunes 28):** cruzar los pies NO le gustó: descartado. El extremo ahora son ráfagas que siguen la melodía nota por nota (142 golpes; 3,9 por segundo) y el narrador dice solo "¡Nivel difícil!" y "¡Extremo!". Entorno rehecho (`engine/karting3/materia.mjs`): relieve de montaña erosionado, piedra del templo, pinos de ramas, cristales de amatista que nacen de la roca, salón con columnas, arcos, lámparas de cadena y cascadas de oro; todo alumbrado por las luces que se ven. Los pedazos que saltan ya no tapan el bloque siguiente. Abre ya jugando, con cuatro golpes de muestra.
- **Versión 3 (lunes 28):** el nivel normal pasa a ser una mañana luminosa (sol, cielo azul, agua turquesa, estandartes con la N); pinos sin franjas, menos elementos y más grandes, cristales y columnas más espaciados, sin pedacitos ni fuegos artificiales; desenfoque nuevo que no corta los postes; cámara con 70 % menos de golpe (`SUA` en `scene.mjs`). Titileo medido: menos que la v2 en las tres zonas y parecido al karting 2.
- Comandos: `python3 engine/karting3/cancion.py out/montana.wav` (copiar `out/montana.json` a `pasos.json`), `python3 engine/karting3/audio.py out/karting-03.wav`, `node engine/karting3/check.mjs`, `JUEGO=karting3 node engine/render.mjs trozos`, `unir.sh karting-03 out/karting-03.wav`. Dura 64,5 s.

## Autos 09 (terminado el domingo 27)
- **Seguir DOS autos (rojo y amarillo a la vez).** Misma estética de neón de autos 07 y 08, mejorada. Estética y gancho APROBADOS el domingo 27. Muestra 1 rechazada; muestra 2 enviada el mismo día, ESPERA APROBACIÓN. Pedido de la persona, a mantener en todo el video: difuminado de los bordes casi nulo, flechas a los dos autos durante la pregunta, poco reflejo en el suelo, 20% menos de brillo de neón y 20% más de claridad, con los autos resaltando por contraste y no por brillo. Muestra 3: música con ritmo desde el primer segundo (pedido de la persona).
- Código: `engine/plan.mjs` (A9, `duo`), `engine/pro.mjs` (autos, avenida, asfalto, portal "SIN COLOR", sello). Voz: `engine/autos-09.json`.
- Muestra: `VIDEO=autos-09 python3 engine/audio.py out/autos-09.wav Achird` y luego `VIDEO=autos-09 ESCALA=.66667 node engine/render.mjs muestra 0 13.2`. Midió 146 ms por cuadro.
- Vista previa completa APROBADA el domingo 27 con cambios, ya aplicados: "¡Llegó la tormenta!" en vez del apagón, sin ballena (solo en este video) y entorno más simple, con todo fijo en el mundo. Mundos: ciudad, túnel de vidrio bajo el mar, costa, tormenta con faro y revelación (rojo 3, amarillo 5); `engine/litoral.mjs`. Versión final TERMINADA el domingo 27 (`VIDEO=autos-09 node engine/render.mjs trozos`, 20 min, 333 ms por cuadro), revisada, APROBADA y en Drive, "2 Programados". Textos en docs/TEXTOS.md. Sale el miércoles 30 a las 21:00.

## El expreso de medianoche (terminado el domingo 27)
- Juego de concentración: contar pasajeros de un tren; suman los que suben y restan los que bajan. Estética y sello APROBADOS por la persona con una imagen el sábado 26 (`engine/expreso/estudio.mjs`). Muestra de 20 s APROBADA el domingo 27, con un pedido: la cámara un 5 % más lejos (`LEJOS` en `plan.mjs`, ya aplicado). Video completo de 57,6 s armado: 6 estaciones (cuenta 3, 4, 5, 7, 6, **8**), túnel, tormenta, ventanas que revelan a los pasajeros, cierre y bucle. La persona pidió quitar la pausa de la mitad (reloj, "¿Cuántos van?" y "Van 5"): hay una sola pregunta, al final. Muestra completa y cierre APROBADOS el domingo 27 ("Comenta si contaste ocho o te perdiste" / "Mándaselo a ese amigo que se distrae con todo" / "Sígueme, que el próximo tren ya viene"). Video final: `JUEGO=expreso node engine/render.mjs trozos` (si se corta, repetir y sigue donde iba), luego `unir.sh expreso-01`. Textos APROBADOS (en docs/TEXTOS.md) y fecha aprobada: miércoles 30, 13:00 en las tres redes. Video final revisado y en Drive (grabado en 34 min, 586 ms por cuadro, 12 partes).
- Código: `plan.mjs` (tiempos, cámara y pasajeros), `tren.mjs`, `gente.mjs`, `mundo.mjs`, `scene.mjs`, `audio.py`. Muestra: `ESCALA=.66667 node engine/boceto.mjs expreso` (3 min). Video final estimado: menos de 45 min.
- Guiños: "Andén 9 ¾" en la estación 1 y "221 B" en la estación 2.
- Mundo: misterio de los años 20, locomotora negra y dorada, noche nevada, pasajeros con abrigo, sombrero y maleta, inspector con los ojos bajo la gorra.
- Sello del canal: logo en la placa de la locomotora y en la gorra; contador = reloj de bolsillo con las tres líneas del logo y la bolita coral marcando el tiempo (el mismo en todos los videos desde ahora); bolita coral escondida; mismo "Listo... ¡ya!"; misma tipografía y cierre.
- Comienzo: "¿Qué tan buena es tu concentración? Cuenta los pasajeros del tren: suma los que suben y resta los que bajan, sin equivocarte. Listo... ¡ya!"
- Primera parte: 3 estaciones (+3; +2 -1; +3 -2), revelación en 5. Túnel. Segunda parte, tormenta y más rápido, suben y bajan a la vez (+4 -2; +2 -3; +3 -1), final 8. Los números se pueden ajustar.
- Descartado: tren con animales de juguete, papel, plastilina, gatos en un templo (sin movimiento).

## El mapache, versión 2 (pedida el sábado 26 en la noche)
- La persona pidió una versión nueva sin borrar la anterior. Primero muestra; NO hacer el video final, publicar ni programar hasta que la apruebe.
- Robo 1: 9 juguetes (3 x 3), 6 s; apagón; 8 juguetes, 5 s para responder; el mapache muestra el trompo enseguida.
- Nivel 2: el techo despega y baja con una repisa nueva ya puesta (tren, hongo y cubo) y el cactus llega en paracaídas al espacio libre. Los 8 no se mueven. Un segundo para mirar y suena la alarma.
- Robo 2: 12 juguetes (3 x 4), 7 s; apagón; 11 juguetes, 7 s; se revela solo la corona. Cierre igual.
- Inicio: el mapache entra caminando en cuatro patas, mira, parpadea y muestra la bolsa al decir "se robó este mapache". Marcador "Robo 1 de 2" y "Robo 2 de 2". El cronómetro grande cae arriba y no tapa la repisa. En la alarma el rojo queda en el cielo, no en los juguetes.
- Segunda muestra (cambios pedidos): zoom al mapache, que muestra la bolsa, se mueve y guiña un ojo; en "memoria fotográfica" dispara una cámara y la repisa queda dentro de una foto; al pasar al nivel 2 todo tiembla, el mapache se asusta, el techo sale disparado, golpea un "Nivel 2" gigante y la repisa cae con peso; voz nueva con emoción y latido en los últimos 3 segundos.
- Muestra aprobada ("me gustaron los cambios"). Textos aprobados. Video final en Drive, "2 Programados".
- Aprendizaje: la persona lo encontró difícil. El PRÓXIMO video de memoria debe ser un poco más simple (menos juguetes o más tiempo). Este no se cambia.

## El mapache, versión 1 (terminado el sábado 26)
- Descartado: el hueco vacío que delataba la casilla (quedaba plano y muy fácil). También: tres niveles, desastre con objetos por el suelo y respuesta al día siguiente.
- Ronda normal: repisa de 3 x 4 con 12 juguetes, 6 s para memorizar con barra. Apagón: el mapache roba 1 y los otros 11 cambian de lugar. Vuelve la luz sin hueco (las filas no tienen divisiones y se reparten) y hay unos 4 s para pensar.
- Ronda alarma: luz roja, se abre la persiana de la fila de arriba y quedan 15 (3 x 5), 5 s para memorizar. Mismo robo, más rápido.
- Final: el mapache abre el saco; salta el trompo (ronda 1) y la corona (ronda 2), que le cae en la cabeza. Al cerrar, todo vuelve a su lugar y empalma con el comienzo.
- El mapache es pequeño, corre en cuatro patas, salta a la repisa y escapa.
- Gancho aprobado: "¿Qué tan buena es tu memoria? Si descubres qué se robó este mapache, tienes memoria fotográfica."
- Cierre aprobado con la muestra: "Comenta si descubriste uno, los dos o ninguno." / "Mándaselo a ese amigo que siempre pierde las llaves." / "Sígueme, que este mapache va a volver."
- Puesta en escena (la primera versión se rechazó por plana): carrusel sobre las nubes con luna, globos y faroles; torbellinos de juguetes, reloj de oro que cae, persiana que estalla, un 15 de oro, cielo rojo en la alarma y luz de oro al abrir el saco.
- Hecho: muestra completa de 43,5 s con voz Achird, música y efectos; `check.mjs` comprueba el juego y el bucle.
- Muestra APROBADA y video final hecho (43,5 s), en Drive "3 En reserva". Falta: aprobar los textos (`docs/TEXTOS.md`) y el permiso para programar.

## Historias de Instagram
- Objetivo: tener siempre una activa, para que quien visite el perfil vea vida. Las sube la persona desde el teléfono (vidIQ no puede, y los stickers se ponen a mano).
- Publicada el sábado 26 cerca de las 16:30: Reel del as de corazones con encuesta. Vence el domingo a esa hora; pedir antes una captura de los resultados.
- Decisión: pregunta y respuesta se suben UNA SEGUIDA DE LA OTRA, el mismo día, para que quien ve la primera sepa la respuesta al tiro.
- Domingo 27, cerca de las 16:00: vasos, parte 1 (pregunta), con sticker ENCUESTA (no cuestionario) y opciones 1, 2, 3 y 4. Enseguida, parte 2 (respuesta: es el 4), con voz, logo y botón de seguir.
- Los videos van en Drive, en "Videos Reto HD" > "Historias", con una carpeta por historia ("Historia 1", "Historia 2"...).

## Pendientes
1. Mover los videos en Drive de "2 Programados" a "1 Publicados" cuando salgan, y comprobar que salieron en las tres redes.
2. Los créditos de vidIQ se renuevan el lunes 28 cerca de las 17:20: revisar estadísticas (5 créditos por consulta).
3. Expreso: solo falta YouTube (lunes 28, 05:20). Próximo juego: autos 09 (dos autos).

## Ideas a futuro
- Página web donde la gente juegue estos mismos juegos, con botones. Cuando los videos demuestren que funcionan.

## Referencias vistas el domingo 27
- Captura "5 frases para Claude" (acción, profundidad, material, cámara, luz): ya está como regla en `CLAUDE.md`.
- Las referencias no son para copiar: son para ver qué técnicas podemos usar en NUESTRO estilo (aclarado por la persona).
- Video de motion graphics hecho con Claude (79 s). Lo aprovechable: estela de movimiento (motion blur) al entrar y salir, objetos con peso (caen, rebotan, salpican), letras 3D de materiales distintos, un cambio visual cada 1 o 2 segundos en los momentos sin juego, y un personaje que une todas las escenas. No copiar su mascota ni su estética.
- Nombra 6 skills. Ideas por probar, con permiso y revisándolas antes: LottieFiles/motion-design-skill (tiempos y frenadas) y CloudAI-X/threejs-skills. Remotion, GSAP y HyperFrames hacen lo que ya hace nuestro motor.
