# duelo: historia de Instagram "¿Quién se distrae más: tú o tu mejor amigo?"
Pedida el viernes 1, después de descartar "¿El 10 o el 11?". 10 s. No es un juego: es un anuncio corto y vistoso que se entiende de un vistazo y se vota por opinión.

**Pedido de la persona:** quién se distrae más; una muestra corta que no sea lo mismo del perfil; cámara dinámica, zooms rápidos, cambios de plano sin cortes; pantalla dividida, como en el juego de los pies; y al llegar la encuesta, el tiempo se para en seco con brillo, con flechas o remarque profesional.

| Segundo | Qué pasa | Voz (Achird) |
|---|---|---|
| 0 | Los dos pies ya jugando; la cámara se aleja | "¿Quién se distrae más: tú o tu mejor amigo?" |
| 1 | Un corte de luz divide la pantalla, sin cortar la toma | |
| 1,1 a 1,7 | A TÚ le llega un mensaje, mira para el lado y falla | |
| 2,8 | Se va el título: queda solo el juego, con cada tecla sonando | (callado) |
| 2,8 a 3,4 | A TU MEJOR AMIGO lo etiquetan y falla igual: van empatados | |
| 5,9 | Dos rojas a punto de llegar y el tiempo se congela: destello, chispas detenidas y la cámara sigue girando | |
| 6,4 | El recuadro se enciende con una luz que da la vuelta y flechas a los lados | "¡Vota ya!" |
| 7,4 | Flechas hacia arriba | "Y demuéstralo en el video de mi perfil" |

- **Recuadro:** x 120 a 960, y 1130 a 1540, fijo desde el primer cuadro (vidrio oscuro). Lo llena el sticker de encuesta: "¿Quién se distrae más?", "Yo 🙈" / "Mi mejor amigo".
- **Sirve para** "Los pies que saben frenar" (publicado el viernes 1, 12:00).
- **Técnica:** mundo de `juegos/frena` con dos cámaras (`camara(lado, s)`) y el mismo instante dibujado dos veces. Nada lleva la canción escrita.
- **Hacerla:** `python3 juegos/duelo/audio.py out/duelo-01.wav` (necesita `out/cancan.wav`), `JUEGO=duelo node motor/render.mjs trozos 4 150` y `bash herramientas/unir.sh duelo-01 out/duelo-01.wav`. Unos 11 minutos.

## Versiones
| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | vie 1 | 7,6 s. "Me gusta mucho cómo está planteado" |
| 2 | vie 1 | 10 s, cámara más lejos, el pie sube y cae sobre la tecla, que se hunde y suena. Letra inclinada con franja de color, porque la de siempre no gustó |
| 3 | vie 1 | Solo la letra: Montserrat Black plana con sombra, la misma de los avisos |
| 4 | vie 1 | Letra del canal: inclinada, con sombra azul noche del logo |

## Aprobaciones
- [x] Planteamiento (viernes 1)
- [x] Versión 2 (viernes 1: "Me gusta"; pidió cambiar la letra)
- [ ] Versión 3
