# Cómo se hace un video, de principio a fin

Ocho pasos. No se pasa al siguiente sin cumplir la condición. Todo se corre desde la raíz del proyecto.

| Paso | Qué se hace | Condición para seguir |
|---|---|---|
| 1. Concepto | Dos o tres opciones escritas, con una recomendación | La persona elige juego y gancho |
| 2. Ficha | `node herramientas/nuevo.mjs glaciar "¿Pregunta?"` y llenar `juegos/glaciar/ficha.md` | Están las cinco preguntas y la tabla de momentos |
| 3. Imagen | `scene.mjs`: el mundo. Dos o tres cuadros en el chat | La persona aprueba la estética |
| 4. Voz | `frases.json`, 2 o 3 tomas de las importantes, y ajustar los tiempos de `plan.mjs` a lo grabado | Se transcribe y dice lo correcto |
| 5. Muestra | Movimiento, sonido y `comprobar` sin errores. Video corto en el chat | La persona aprueba la muestra |
| 6. Final | `bash herramientas/final.sh glaciar` en segundo plano | Todo OK y la hoja mirada completa |
| 7. Entrega | Copia al chat; con su sí, a Drive "3 En reserva" | Video aprobado |
| 8. Publicación | Textos y fecha en el chat; `docs/PUBLICAR.md` | Sí explícito a video, textos, fecha y redes |

## Qué hay en cada carpeta
- `motor/`: lo compartido por todos. `render.mjs` graba, `boceto.mjs` hace cuadros y muestras, `pagina.html` carga el juego.
  - `comun/escena.mjs`: el armazón (cámara, luz, textos, cierre, sacudida suave). `hud.mjs`: textos, logo y llamados. `acabado.mjs`: imagen final; `acabado-velocidad.mjs`: para juegos que avanzan rápido.
  - `comun/piedra.mjs` (piedra, halos, bloques), `formas.mjs` (mallas lisas y ruido), `reloj.mjs` (reloj de oro), `zapatilla.mjs` (pies), `frases.mjs` (cierres de los primeros videos).
  - `comun/sonido/mezcla.py`: canción, efectos y voz con los volúmenes aprobados. `fondo.py`: canción de fondo. `neon.py`: música de los primeros videos. `voz_google.py` y `calido.py`: voz.
- `juegos/`: un video por carpeta. `plantilla/` es el punto de partida y funciona entera.
- `herramientas/`: comandos sueltos. `docs/`: documentos. `voces/`: frases ya grabadas.

**Si una pieza de un juego sirve para otro, se muda a `motor/comun/`**: nunca importar desde la carpeta de otro juego. Los juegos anteriores al 28 de diciembre tienen su propia página y su propio armazón; se dejan así.

## Archivos de un juego
`ficha.md` (memoria y decisiones), `plan.mjs` (tiempos, voz, textos y reglas; sin dibujo), `scene.mjs` (solo dibujo), `frases.json` (voz), `audio.py` (canción y efectos), `check.mjs` (que el juego sea honesto).

## Comandos
    node herramientas/comprobar.mjs glaciar rapido            # guion y voz, un segundo
    node herramientas/comprobar.mjs glaciar                   # todo, cerca de un minuto
    bash herramientas/cuadros.sh glaciar 1.7 7.6 12.4         # cuadros sueltos -> out/hoja.jpg
    python3 herramientas/grabar_voz.py juegos/glaciar/frases.json
    python3 herramientas/transcribir.py voces/Achird/glaciar-sigue.wav
    python3 juegos/glaciar/audio.py out/glaciar.wav
    ESCALA=.66667 node motor/boceto.mjs glaciar               # muestra -> out/glaciar-muestra.mp4 (necesita el audio)
    bash herramientas/celular.sh out/glaciar-muestra.mp4      # copia para el chat
    bash herramientas/final.sh glaciar                        # final completo; si se corta, repetir

- Para corregir un momento de la muestra: `TRAMOS=11.2-14.2,18.9-20.6 node motor/boceto.mjs glaciar` (misma ESCALA y FPS).
- El cupo de voz es de unas 10 peticiones diarias y se renueva cerca de las 05:00. Una pausa larga dentro de una frase se recorta con un fundido corto.
- Juegos de pisar: partir de `juegos/karting3` (`cancion.py` escribe los pasos; copiarlos a `pasos.json`). `herramientas/anticipacion.mjs` mide cuánto antes se ve cada bloque.
- `herramientas/titileo.py` compara el parpadeo de dos videos y `herramientas/tono_voz.py` compara tomas de voz.
- Un solo render a la vez: comparten archivos en `out/`.

## Entregar
`node herramientas/subir.mjs out/x.mp4 "Nombre claro.mp4"` y moverlo con `node herramientas/drive.mjs mover ID deCarpeta aCarpeta` (el conector de Drive no puede mover lo que subió el puente). Actualizar la ficha y `docs/ESTADO.md`; commit y push.

## Preparar una sesión nueva
    npm ci
    export NODE_PATH=$(npm root -g)      # Playwright y Chromium ya vienen instalados
    apt-get install -y fluidsynth musescore-general-soundfont && pip install mido numpy scipy soundfile

- Entorno **videos-reto**: con otro no funcionan la voz ni la subida a Drive.
- `puente.local.json`: descargarlo de Drive ("Videos Reto", "puente.local.json (NO COMPARTIR)") a la raíz, sin mostrar su contenido.
- `out/` empieza vacío: los videos terminados están en Drive y todo lo demás se rehace con el código.

## Historias
**Adelanto de un video:** `node herramientas/adelanto.mjs <juego>` con `juegos/<juego>/historia.json` (ejemplo: `letras`). Muestra el reto, deja jugar unos segundos y corta antes de la respuesta, que queda en el perfil. Tarda medio minuto. La voz se graba con `herramientas/grabar_voz.py` usando la misma voz del video (`"voz": "Fenrir"` o la oficial).

`juegos/historia` (pregunta y respuesta en dos videos): `bash herramientas/historia.sh pregunta` y luego `respuesta`. `node juegos/historia/ver.mjs` comprueba los vasos. Dejar libre y≈1340 a 1650 para el sticker de encuesta.

## Marca
Azul marino #12152B, crema #F6F3EC, coral #FF5B35, índigo #5468FF. Logo animado en `motor/comun/hud.mjs`.
