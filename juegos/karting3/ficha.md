# Karting 3, la montaña del rey

64,5 s, tres niveles. Versión 3 APROBADA el lunes 28, SIN programar. El extremo "está bien, apenas lo pude seguir": es el techo de velocidad.

## Textos de la publicación (rehechos el viernes 1 con el modelo aprobado; SIN aprobar)
**YouTube, título:** ¿Hasta qué nivel llega tu coordinación? #retovisual #juegosmentales

**YouTube**
Dime la verdad: ¿en qué nivel te ganaron los pies?

Usa tus pies como pedales y pisa cada bloque justo cuando llegue al aro, al ritmo de En la gruta del rey de la montaña. Son tres niveles, y el extremo es pura velocidad.

Un reto visual y un juego mental de coordinación. Hazlo sin pausar, y si te caíste, inténtalo de nuevo.

Mándaselo a ese amigo que jura que tiene ritmo.

#retovisual #juegosmentales #agilidadmental #short #shortvideo

**Instagram**
¿Hasta qué nivel llega tu coordinación? 👟

Usa tus pies como pedales y pisa cada bloque cuando llegue al aro. Dime la verdad: ¿en qué nivel te ganaron?
Un reto visual y un juego mental de coordinación, en tres niveles.

Mándaselo a ese amigo que jura que tiene ritmo.

#reels #retovisual #juegosmentales #agilidadmental #coordinacion

**TikTok**
¿Hasta qué nivel llega tu coordinación? 👟 Usa tus pies como pedales y pisa cada bloque cuando llegue al aro. ¿En qué nivel te ganaron? #fyp #mindgame #retovisual #juegosmentales #coordinacion

## Historial
- Pedido: karting nuevo con un desafío de 3 niveles (normal, difícil, extremo), retar a quien mira, poca interrupción del narrador y una canción conocida con ritmo parecido a la del karting 2. La persona dio aprobación adelantada para elegir y producir; NO para publicar.
- Decidido: *En la gruta del rey de la montaña* (Grieg, 1875, dominio público), 138, 150 y 164 pulsos por minuto; la melodía es la nota más fuerte más del 92 % del tiempo en los tres niveles. 142 golpes: 2,1, 3,0 y 3,9 por segundo. Pasos en `juegos/karting3/pasos.json` (los escribe `cancion.py`).
- Mundo: fiordo de noche con aurora, entrada de piedra con runas, caverna de cristales y salón de oro del rey sobre un río fundido; meta con corona; salida al fiordo con fuegos artificiales. Guiño: la espada en la piedra, en la caverna.
- **Versión 2 (lunes 28):** cruzar los pies NO le gustó: descartado. El extremo ahora son ráfagas que siguen la melodía nota por nota (142 golpes; 3,9 por segundo) y el narrador dice solo "¡Nivel difícil!" y "¡Extremo!". Entorno rehecho (`juegos/karting3/materia.mjs`): relieve de montaña erosionado, piedra del templo, pinos de ramas, cristales de amatista que nacen de la roca, salón con columnas, arcos, lámparas de cadena y cascadas de oro; todo alumbrado por las luces que se ven. Los pedazos que saltan ya no tapan el bloque siguiente. Abre ya jugando, con cuatro golpes de muestra.
- **Versión 3 (lunes 28):** el nivel normal pasa a ser una mañana luminosa (sol, cielo azul, agua turquesa, estandartes con la N); pinos sin franjas, menos elementos y más grandes, cristales y columnas más espaciados, sin pedacitos ni fuegos artificiales; desenfoque nuevo que no corta los postes; cámara con 70 % menos de golpe (`SUA` en `scene.mjs`). Titileo medido: menos que la v2 en las tres zonas y parecido al karting 2.
- Comandos: `python3 juegos/karting3/cancion.py out/montana.wav` (copiar `out/montana.json` a `pasos.json`), `python3 juegos/karting3/audio.py out/karting-03.wav`, `node juegos/karting3/check.mjs`, `JUEGO=karting3 node motor/render.mjs trozos`, `unir.sh karting-03 out/karting-03.wav`. Dura 64,5 s.
