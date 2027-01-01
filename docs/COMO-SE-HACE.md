# Cómo se hace un video, de principio a fin

**Una idea entra y sale un video completo; recién ahí se itera** (decisión de la persona, martes 29). El proceso paso a paso está en `.claude/skills/nuevo-video/SKILL.md` (orden `/nuevo-video`). Todo se corre desde la raíz del proyecto.

| Paso | Qué se hace | Condición propia para seguir |
|---|---|---|
| 1. Idea | La da la persona, o elige una de tres | Se entiende y no repite algo rechazado |
| 2. Investigación | Cambios anteriores, números, referencias | En la ficha: molde, qué UNA cosa cambia y qué puede salir mal |
| 3. Guion | Todas las frases, momentos y textos de la publicación | Cada frase reta, incita o acompaña, y la explicación dice qué hacer y cuándo |
| 4. Movimiento | El juego sin decorar, mirado a 60 cuadros | Se entiende sin leer, se puede seguir y no se adivina |
| 5. Sonido | Voz, canción y efectos | Se transcribe y dice lo correcto |
| 6. Armado | Mundo y `comprobar` | 0 errores y `docs/CAMBIOS.md` repasado fila por fila |
| 7. Versión 1 | `final.sh`, video y textos en un solo mensaje | **La persona lo ve completo** |
| 8. Iterar | Todos los cambios juntos en la versión siguiente | Cada cambio anotado en `docs/CAMBIOS.md` |
| 9. Cierre | Drive, reserva; programar cuando lo pida; medir a las 24 h | Los cambios grandes ya son regla, molde o revisión automática |

## Moldes por tipo de juego
`node herramientas/nuevo.mjs <nombre> "¿Pregunta?" --molde <molde>` copia el juego entero con el nombre nuevo; después se cambia UNA cosa.
| Tipo | Molde | Ojo con |
|---|---|---|
| Seguir algo con la vista | `bolita` | Los tiempos salen de `fases`; el sonido, de `neon.py` y `efectos.py` |
| Seguir algo, por niveles | `cinco` | La bolita sin saltos y 5 niveles, cada uno con su mundo. Cuadros: `JUEGO=cinco node motor/render.mjs still 5 12`. Grabó en 12 min |
| Ritmo con los pies | `frena` (estilo del que mejor funcionó) o `karting3` | En `frena` los pasos son letras en `PARTES`, sobre la melodía de `cancion.py`; en `karting3` los escribe `cancion.py` |
| Memoria | `mapache` (qué falta) o `templo` (camino) | Un poco más simple que el mapache versión 2 |
| Cuenta mental | `expreso` | Falta el título en `plan.mjs`: agregarlo |
| Búsqueda visual | `letras`, o la plantilla | `letras` es antiguo: pide su cierre en `motor/comun/frases.mjs` |
| Deducción (pensar y elegir) | `agua` | Las redes están en `NIVELES` de `plan.mjs` y el agua se calcula sola; `check.mjs` la vuelve a simular. Es el molde con cámara con pulso y piezas que reaccionan |
| Tipo nuevo | sin `--molde` (plantilla) | Mundo nuevo: es lo que más tarda |

Probados el martes 29 con otro nombre (dibujan y pasan el revisor): bolita, mapache, templo, expreso, karting3 y agua.

## Qué hay en cada carpeta
- `motor/`: lo compartido por todos. `render.mjs` graba, `boceto.mjs` hace cuadros y muestras, `pagina.html` carga el juego.
  - `comun/escena.mjs`: el armazón (cámara, luz, textos, cierre, sacudida suave). `hud.mjs`: textos, logo y llamados. `acabado.mjs`: imagen final; `acabado-velocidad.mjs`: para juegos que avanzan rápido.
  - `comun/piedra.mjs` (piedra, halos, bloques), `formas.mjs` (mallas lisas y ruido), `reloj.mjs` (reloj de oro), `zapatilla.mjs` (pies), `frases.mjs` (cierres de los primeros videos).
  - `comun/sonido/mezcla.py`: canción, efectos y voz con los volúmenes aprobados. `fondo.py`: canción de fondo. `neon.py`: música de los primeros videos. `clasica.py`: piezas clásicas famosas para los juegos de ritmo (ejemplo, `juegos/frena/cancion.py`). `voz_google.py` y `calido.py`: voz.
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
- `python3 herramientas/pausas.py <prefijo>` recorta las pausas largas dentro de las frases ya grabadas.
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
- `puente.local.json`: descargarlo de Drive ("Archivos internos (no tocar)", antes "Videos Reto", "puente.local.json (NO COMPARTIR)") a la raíz, sin mostrar su contenido.
- `out/` empieza vacío: los videos terminados están en Drive y todo lo demás se rehace con el código.

## Historias
`juegos/historia` (pregunta y respuesta en dos videos): `bash herramientas/historia.sh pregunta` y luego `respuesta`. `node juegos/historia/ver.mjs` comprueba los vasos. Dejar libre y≈1340 a 1650 para el sticker de encuesta.

## Marca
Azul marino #12152B, crema #F6F3EC, coral #FF5B35, índigo #5468FF. Logo animado en `motor/comun/hud.mjs`.

## Videos largos (YouTube, horizontal)
Modelo: `juegos/largo1`. `VIDEO = { id, ancho: true, fps: 30 }` activa el formato 1920x1080. Los tiempos salen del largo de cada frase; los niveles son una lista (`N` en `plan.mjs`) y cada mundo es un archivo con cinco estaciones.
1. Lista de niveles, respuestas confirmadas en dos fuentes y voz en 4 peticiones (`grabar_voz.py`; `medir.py` escribe los largos).
2. Cuadros sueltos: `ESCALA=.5 node motor/boceto.mjs largo1 50 119`. Borrador: `FPS=15 ESCALA=.33333334 node motor/boceto.mjs largo1` (15 minutos; necesita `out/largo1.wav`).
3. `node juegos/largo1/check.mjs`, `bash herramientas/final.sh largo1` (cerca de 1 h 20 min por cada 6 minutos de video) y la miniatura (`docs/MINIATURAS.md`).
**Lo que la persona pidió en la versión 1 y ya es norma en los largos** (miércoles 30):
- **Tabla frase por frase** antes de armar: qué dice la voz, qué se ve y en qué instante. Los dibujos están en `motor/comun/recursos.mjs` (moneda +1, etiquetas con línea, flechas, termómetro, barras, lupa, ojos, casillas de puntos, foto de recuerdo, botón de suscripción) y se cuelgan de cada frase en `contexto.mjs`. Nunca mientras se piensa la respuesta ni dando pistas.
- **Acabado por mundo:** fondo con profundidad de cámara (`foco` en `mundo()`), luz con una fuente clara y poca luz pareja, materiales con textura propia, tres distancias llenas y algo vivo al fondo. Piezas listas en `kit.mjs`: `sierra` (montañas), `enredadera`, `atmosfera` (planetas) y `parte` (no dibuja lo que queda fuera de cámara).
- **Piezas de realce** (versión 3, sirven para cualquier juego): `motor/comun/realce.mjs`. `reflejos()` retrata el propio mundo y lo usa como luz de ambiente (el oro refleja la sala; `tope` limita los destellos o se quema todo), `gema()` con `brillante()` o `cuarzo()` refracta de verdad, `fuego()`, `cerezo()`, `cruza()` (brillo que recorre una placa) y `paisaje()`. En `mundo()`, `haz` agrega rayos de sol.
- **Paisajes de fondo:** `herramientas/paisajes/` (`sierra.c`, `ciudad.c`) genera una vez cordilleras con erosión y ciudades enteras; quedan como imagen `.webp` en el juego. Otra semilla da otro paisaje.
- **Prueba de cada pieza:** mirarla sola, de cerca y a tamaño completo. Si se confunde con el fondo, cambiarle el color; si algo cuelga o termina cortado, corregir la forma.
- **Cierre de largo:** puntaje, qué nivel te ganó, "Suscríbete" y 6 segundos libres para la pantalla final. Sin "Sígueme" ni "Mándaselo".
**Mientras se graba el final no tocar ningún `.mjs` de `juegos/largo1` ni de `motor/`:** si se corta, cambiaría la huella y partiría de cero.
