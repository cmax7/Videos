# Cómo se hace un video

## Preparar la sesión
    npm ci
    export NODE_PATH=$(npm root -g)      # Playwright y Chromium ya vienen instalados
Para subir a Drive falta `puente.local.json`. Hay una copia en Drive, carpeta "Videos Reto", llamada "puente.local.json (NO COMPARTIR)": descargarla con el conector de Drive a la raíz del proyecto, sin mostrar su contenido.
La clave de la voz ya está en el entorno `videos-reto` (la agrega el proxy). Con otro entorno, la voz no funciona.
Para las canciones con orquesta (karting 2 y 3): `apt-get install -y fluidsynth musescore-general-soundfont` y `pip install mido numpy scipy soundfile`. El setup del entorno solo instala lo de Node.
Los videos terminados no están en `out/` en una sesión nueva: bajarlos de Drive solo si hacen falta. Todo lo demás se rehace con el código.

Medidas útiles: `herramientas/titileo.py` (parpadeo en movimiento), `herramientas/anticipacion.mjs` (cuánto antes se ve cada bloque) y `herramientas/tono_voz.py` (comparar tomas de voz).

## 1. Muestra
Primero la puesta en escena (reglas en `CLAUDE.md`). Piezas reutilizables: `motor/comun/reloj.mjs` (reloj de oro que cae, con barra) y `juegos/mapache/efectos.mjs` (chispas, estelas, haces, rayos, confeti y número de oro).

Carpeta `engine/<juego>/` con `plan.mjs` (tiempos y reglas), `scene.mjs`, `boceto.html` y `boceto-plan.mjs` (exporta `plan()` → `{ dur }`). Ejemplo a imitar: `juegos/mapache`.

    bash herramientas/cuadros.sh mapache 1.7 7.6 12.4        # cuadros sueltos -> out/hoja.jpg
    python3 juegos/mapache/audio.py out/mapache.wav          # el boceto necesita out/<juego>.wav
    node motor/boceto.mjs mapache                           # out/mapache-muestra.mp4 (en segundo plano; FPS=60 opcional)
    bash herramientas/celular.sh out/mapache-muestra.mp4     # copia liviana para el chat

Con `ESCALA=.66667` delante (720x1280) la muestra sale en la mitad del tiempo; para cuadros sueltos, `ESCALA=.5`. La escena tiene que leer `?e=` como la del mapache. Para corregir solo un momento, `TRAMOS=11.2-14.2,18.9-20.6` vuelve a grabar esos segundos y los empalma en la muestra que ya existe (misma ESCALA y FPS).

## 2. Voz
Frases en un JSON (el formato está dentro del programa) y una sola petición para todas:

    python3 herramientas/grabar_voz.py frases.json     # voces/Achird/<prefijo>-<id>.wav
    python3 herramientas/transcribir.py out/audio.wav  # comprobar que se entiende

El cupo es de unas 10 peticiones diarias por modelo y se renueva cerca de las 05:00. Si aparece una pausa larga dentro de una frase, recortarla con un fundido corto.

## 3. Video completo
Además de lo anterior, `guion.mjs`, `timeline.mjs`, `index.html`, `check.mjs` (respuesta real, nada se atraviesa, el bucle cierra) y `audio.py`. Ejemplo reciente: `juegos/cerebro`. Los cierres van en `motor/comun/frases.mjs`, que avisa si se repiten o no cumplen las reglas.

    node juegos/cerebro/check.mjs
    JUEGO=cerebro node motor/render.mjs trozos              # en segundo plano, por partes que se guardan -> out/cerebro-01-mudo.mp4 (si se corta, repetir y sigue)
    bash herramientas/unir.sh cerebro-01 out/cerebro-01.wav  # out/cerebro-01.mp4
    bash herramientas/revisar.sh out/cerebro-01.mp4          # formato, negros o congelados, volumen, bucle y hoja

Mirar la hoja completa antes de entregar, y con más cuadros por segundo los momentos de cambio.

## 4. Entregar
1. Copia liviana al chat.
2. `node herramientas/subir.mjs out/x.mp4 "Nombre claro.mp4"` y moverlo a "3 En reserva" con `node herramientas/drive.mjs mover ID deCarpeta aCarpeta`.
   El conector de Drive no puede mover ni renombrar lo que subió el puente: usar siempre `drive.mjs`.
3. Actualizar `docs/ESTADO.md` y `docs/TEXTOS.md`, commit y push.

## Historias
`juegos/historia` (pregunta y respuesta en dos videos, que se suben uno seguido del otro): `bash herramientas/historia.sh pregunta` y luego `respuesta`.
Los vasos se comprueban con `node juegos/historia/ver.mjs`. Dejar libre y≈1340 a 1650 para el sticker de encuesta.

## Piezas compartidas
- `motor/comun/hud.mjs`: textos, logo animado y llamados (`seguir`, `escribir`, `compartir`).
- `motor/comun/acabado.mjs`: acabado de imagen. `motor/comun/formas.mjs`: esculpir formas.
- `motor/comun/sonido/calido.py` y `voces/calido.json`: timbre cálido de la voz.
- Marca: azul marino #12152B, crema #F6F3EC, coral #FF5B35, índigo #5468FF.
