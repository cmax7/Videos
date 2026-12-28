# Motor de videos-reto

> Las reglas vigentes están en `CLAUDE.md` y el flujo actual en `docs/`. Este archivo describe cada juego; si algo no coincide, manda `CLAUDE.md`.

Videos verticales 1080x1920 hechos solo con código: 3D (three.js), coreografía verificada y música sintetizada.

- `juegos/autos/plan.mjs`: guion, niveles y coreografía (cambia `VIDEO` y las `seed` para un video nuevo)
- `juegos/autos/check.mjs`: comprueba que los autos no se solapan y que la respuesta es correcta
- `juegos/autos/scene.mjs`: mundos, autos y textos
- `motor/comun/sonido/neon.py`: música y efectos sincronizados al compás (phonk que acelera por tramos)
- `motor/comun/sonido/voz.py`: narrador local y gratuito, Supertonic 3 (OpenRAIL-M) o Kokoro (Apache 2.0) (instalar con `sh motor/comun/sonido/voz-instalar.sh`)
- `motor/render.mjs`: render cuadro por cuadro (necesita Playwright y ffmpeg)

```
npm ci
node juegos/autos/check.mjs
node motor/render.mjs still 0.6 9.5
node motor/render.mjs video 60 4
python3 motor/comun/sonido/neon.py out/audio.wav Fenrir   # voz de los primeros videos; la oficial ahora es Achird (herramientas/grabar_voz.py)
ffmpeg -i out/autos-07-mudo.mp4 -i out/audio.wav -c:v copy -c:a aac -aac_coder fast -b:a 256k -movflags +faststart out/autos-07.mp4
```

## Subir a Drive

`node herramientas/subir.mjs out/autos-07.mp4` sube archivos de cualquier tamaño a la carpeta "Videos Reto HD".
Necesita `puente.local.json` en la raíz (contiene la clave: no se sube a git). Hay una copia en Drive, en "Videos Reto".

## Simulacion (v3)
`juegos/autos/plan.mjs` simula la conduccion (sin casillas) y `juegos/autos/guion.mjs` guarda el resultado en `out/plan.json`. Antes de renderizar:

    node juegos/autos/check.mjs            # choques, barreras y respuesta
    node motor/render.mjs encuadre  # ningun auto fuera de pantalla

## Voz de Google

`python3 motor/comun/sonido/neon.py out/audio.wav Puck` (tambien Fenrir, Leda o cualquier voz de Gemini TTS). Pide en una sola generacion las frases que falten, las recorta y las guarda en `voces/<voz>/`, asi repetir no gasta cuota. La clave no va en el codigo: es un secreto de red del entorno `videos-reto` (encabezado `x-goog-api-key`).

## Juegos

Cada juego tiene su carpeta. La variable `JUEGO` elige cual usar (sin ella: autos).

- `engine/` autos; `juegos/vasos/` la bolita: `plan.mjs` (guion y coreografia), `check.mjs` (los vasos no se tocan ni se levantan, la respuesta es real y el bucle cierra), `scene.mjs`, `hud.mjs` (textos y logo animado), `efectos.py`.
- Vasos, estructura: arranca con los vasos y la bolita (a la vista) ya moviendose mientras suena la pregunta; se tapa antes del "¡YA!". Niveles normal (~10 s), dificil y extremo (apagon): solo en pantalla, sin voz (`nivel` en cada fase).

    node juegos/vasos/check.mjs
    JUEGO=vasos node motor/render.mjs encuadre
    JUEGO=vasos node motor/render.mjs video 60 4
    JUEGO=vasos python3 motor/comun/sonido/neon.py out/audio-v1.wav Fenrir

Los cierres (desafiar, seguir, repetir) estan en `motor/comun/frases.mjs`: cada video usa uno distinto y ninguna frase se repite. La voz nunca se comprime para que quepa, porque se oye doblada: si una frase no cabe, el programa avisa.

El narrador habla poco: unas 10 frases por video y, durante la mezcla, solo cuando pasa algo.

## Varios videos con el mismo juego

`VIDEO=autos-08` elige cual carrera usar (sin nada: `autos-07`). Cada una es un bloque en `juegos/autos/plan.mjs` (fases, niveles, color del auto, frases);
los escenarios nuevos estan en `juegos/autos/temas.mjs` y sus sonidos en `juegos/autos/efectos_volcan.py`.

    VIDEO=autos-08 node juegos/autos/check.mjs
    VIDEO=autos-08 node motor/render.mjs video 60 4
    VIDEO=autos-08 python3 motor/comun/sonido/neon.py out/audio-autos-08.wav Fenrir

## Cartas (sigue el as)

`juegos/cartas/`: mesa de poker que vuela por una ciudad. Seis cartas (normal), ocho cartas y la mesa que gira como ruleta (dificil), sin gravedad (extremo).
`check.mjs` comprueba 60 veces por segundo que cartas, fichas y mesa no se atraviesen, que la respuesta sea real y que el final empalme con el comienzo.

    node juegos/cartas/check.mjs
    JUEGO=cartas node motor/render.mjs encuadre
    JUEGO=cartas node motor/render.mjs video 60 4
    JUEGO=cartas python3 motor/comun/sonido/neon.py out/audio-cartas-01.wav Fenrir

La voz usa `gemini-3.8-flash-tts`; si se acaba su cupo diario sigue sola con `gemini-3.8-flash-lite-tts` (misma voz, otro cupo).

## Llamados a la accion (regla para todos los videos)

- Siempre "Sígueme" y "comenta" (nunca "Síguenos", "Únete" ni "escribe"). `motor/comun/frases.mjs` avisa si un cierre no lo cumple.
- Al preguntar: "¡Rápido, comenta tu número!" con la burbuja de tres puntos (`vis: 'escribir'`).
- El bucle dice siempre "Comenta si acertaste, y si no..." y se completa con la pregunta del comienzo ("¿Puedes seguir al pingüino de la bufanda roja hasta el final?"): el final y el inicio son una sola frase.
- Cierre corto: respuesta, retar, "Sígueme", bucle (sin felicitacion).
- El reto dice siempre a quien enviarlo y toca un vinculo (rivalidad, orgullo, carino): "Mándaselo a ese amigo con quien siempre compites". Ideas en `RETAS` de `motor/comun/frases.mjs`.
- Solo se pide comentar al final, nunca durante el reto.
