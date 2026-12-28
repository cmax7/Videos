# Karting 3, la montaña del rey

64,5 s, tres niveles. Versión 3 APROBADA el lunes 28, SIN programar. El extremo "está bien, apenas lo pude seguir": es el techo de velocidad.

## Textos de la publicación (propuesta, SIN aprobar: en pausa hasta ver los datos de Metricool)
Título de YouTube: ¿Hasta qué nivel llega tu coordinación? #retovisual #juegosmentales

**YouTube**
Reto visual de coordinación en tres niveles: normal, difícil y extremo. Usa tus pies como pedales y pisa cada bloque justo cuando llegue al aro.

Son 142 golpes al ritmo de En la gruta del rey de la montaña, de Grieg. Partes en un fiordo nevado, entras a una caverna de cristales y llegas al salón de oro del rey. Cada nivel es más rápido, y el extremo es pura velocidad.

Este juego mental pone a prueba tu concentración, tus reflejos y tu ritmo. Hazlo sin pausar el video.

Comenta en qué nivel caíste, y mándaselo a ese amigo que jura que tiene ritmo.

En Nejo Shorts hacemos juegos mentales, retos visuales y test de memoria para desafiar tu mente. Sígueme y no te pierdas el próximo.

#retovisual #juegosmentales #agilidadmental

**Instagram**
¿Hasta qué nivel llega tu coordinación? 👟

Mándaselo a ese amigo que jura que tiene ritmo, a ver si pasa del nivel difícil.

Usa tus pies como pedales y pisa cada bloque cuando llegue al aro. Son tres niveles, cada uno más rápido que el anterior.

Un reto visual y juego mental de coordinación y ritmo.

Comenta en qué nivel caíste y sígueme para el próximo.

#retovisual #juegosmentales #agilidadmental #coordinacion #concentracion

**TikTok**
Reto visual de tres niveles: ¿hasta cuál llega tu coordinación? Usa tus pies como pedales y sigue el ritmo 👟 #retovisual #juegosmentales #agilidadmental #coordinacion #concentracion

## Historial
- Pedido: karting nuevo con un desafío de 3 niveles (normal, difícil, extremo), retar a quien mira, poca interrupción del narrador y una canción conocida con ritmo parecido a la del karting 2. La persona dio aprobación adelantada para elegir y producir; NO para publicar.
- Decidido: *En la gruta del rey de la montaña* (Grieg, 1875, dominio público), 138, 150 y 164 pulsos por minuto; la melodía es la nota más fuerte más del 92 % del tiempo en los tres niveles. 142 golpes: 2,1, 3,0 y 3,9 por segundo. Pasos en `juegos/karting3/pasos.json` (los escribe `cancion.py`).
- Mundo: fiordo de noche con aurora, entrada de piedra con runas, caverna de cristales y salón de oro del rey sobre un río fundido; meta con corona; salida al fiordo con fuegos artificiales. Guiño: la espada en la piedra, en la caverna.
- **Versión 2 (lunes 28):** cruzar los pies NO le gustó: descartado. El extremo ahora son ráfagas que siguen la melodía nota por nota (142 golpes; 3,9 por segundo) y el narrador dice solo "¡Nivel difícil!" y "¡Extremo!". Entorno rehecho (`juegos/karting3/materia.mjs`): relieve de montaña erosionado, piedra del templo, pinos de ramas, cristales de amatista que nacen de la roca, salón con columnas, arcos, lámparas de cadena y cascadas de oro; todo alumbrado por las luces que se ven. Los pedazos que saltan ya no tapan el bloque siguiente. Abre ya jugando, con cuatro golpes de muestra.
- **Versión 3 (lunes 28):** el nivel normal pasa a ser una mañana luminosa (sol, cielo azul, agua turquesa, estandartes con la N); pinos sin franjas, menos elementos y más grandes, cristales y columnas más espaciados, sin pedacitos ni fuegos artificiales; desenfoque nuevo que no corta los postes; cámara con 70 % menos de golpe (`SUA` en `scene.mjs`). Titileo medido: menos que la v2 en las tres zonas y parecido al karting 2.
- Comandos: `python3 juegos/karting3/cancion.py out/montana.wav` (copiar `out/montana.json` a `pasos.json`), `python3 juegos/karting3/audio.py out/karting-03.wav`, `node juegos/karting3/check.mjs`, `JUEGO=karting3 node motor/render.mjs trozos`, `unir.sh karting-03 out/karting-03.wav`. Dura 64,5 s.
