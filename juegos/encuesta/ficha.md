# encuesta: historia de Instagram "¿El 10 o el 11?" (para "La bolita salta")
Pedida el viernes 1 ("Ahora necesito una historia similar pero para los juegos"), con la dinámica ya aprobada en las historias 3D ("¿Era una señal?" y "¿Culpable o inocente?"). 15,3 s, sin cortes de imagen ajenos al juego.

**Qué tiene de distinto:** es el tramo REAL del nivel 3 del video, con los mismos vasos y números, cortado antes de la respuesta. Se puede jugar de verdad y la solución se comprueba en el video. No hay nada inventado: se dibuja con el plan de `juegos/bolita`.

| Segundo | Qué pasa | Voz (Achird) |
|---|---|---|
| 0 | La bolita ya salta, con flechas | "¿Tu mente puede seguir esta bolita?" |
| 1,9 | Nivel 3 a oscuras, el vaso señalado | "Nivel tres, sin luz. ¡Va en este vaso!" |
| 4,5 | Cinco segundos de juego real: dos saltos y un giro | (callado) |
| 9,4 | Se van los diez vasos vacíos y quedan dos | "¡Alto! ¿Está en el diez, o en el once?" |
| 12,1 | El recuadro late en verde | "¡Vota aquí abajo!" |
| 13 | Flecha hacia la cuenta | "Y mira la respuesta en el video de mi perfil" |

- **Recuadro:** x 120 a 960, y 1130 a 1540, fijo desde el primer cuadro. Lo llena el sticker de encuesta que pone la persona: "¿Dónde quedó la bolita?", "El 10" / "El 11". Respuesta: el 11 (no decirla en la historia).
- **Subirla DESPUÉS de que salga el video**, porque manda al perfil.
- Los dos vasos en duda se mueven y se iluminan igual: nada delata la respuesta.
- Música propia, la misma del video: no lleva crédito escrito.
- **Para otro video:** cambiar en `plan.mjs` el tramo y las opciones, y grabar las frases.
- Hacerla: `JUEGO=encuesta python3 motor/comun/sonido/neon.py out/encuesta-base.wav no`, `python3 juegos/encuesta/audio.py out/encuesta-01.wav`, `JUEGO=encuesta node motor/render.mjs trozos` y `bash herramientas/unir.sh encuesta-01 out/encuesta-01.wav`.

## Aprobaciones
- [ ] Versión 1: "me gusta, pero no me convence, creo que no es el tipo de historia que puedo subir aquí" (viernes 1). No se sube
