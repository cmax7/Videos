# Errores que ya cometimos y cómo no repetirlos

Cuando algo salga mal: anotarlo aquí con su causa y, si se puede medir, agregarlo a `herramientas/comprobar.mjs`. "Automático" quiere decir que el revisor lo avisa solo.

## Lo que la persona ha corregido más de una vez
| Qué pasó | Causa | Cómo se evita |
|---|---|---|
| "Se ve plano", "muy simple" (cartas, pingüinos, mapache, templo) | Se mostró el juego antes de tener un mundo | La plantilla ya trae cerca, medio, lejos y una luz que se ve. Repasar "Puesta en escena" antes de mostrar |
| Elementos apretados (autos, pingüinos, pies) | Piezas grandes sin aire | Regla de aire entre elementos |
| Parpadeos y glitches al ir rápido (karting 3) | Franjas y manchas finas de mucho contraste | Automático: titileo. Elementos grandes, degradados suaves y `acabado-velocidad.mjs` |
| "Le cambiaste muy poco" | Se retocó el detalle y no lo que molestaba | Buscar la razón del pedido y que el cambio se note a simple vista |
| Voz apagada, apurada o "por decirla" | El carácter general de siempre apaga la energía; tiempos ajustados a la fuerza | `"base"` enérgica en `frases.json`, 2 o 3 tomas, y ajustar los tiempos a la voz |
| Voz agresiva | Se pidió fuerza en toda la frase | Fuerza solo en "¡Sígueme!"; el resto, pícaro |
| Música fuerte, triste o que no acompaña | Volumen y canción inventados en cada video | `mezcla.py` trae el volumen aprobado y `fondo.py` la fórmula |
| Cierre lento, o muy apurado | Se alargó después de la respuesta | Automático: máximo cerca de 10 s |
| Narrador que interrumpe | Frases de relleno durante el juego | Hablar solo al comienzo, en el cambio y al final |
| Cámara tosca | Sacudidas que entran de golpe | `sacude()` ya viene suave |

## Errores técnicos
| Qué pasó | Cómo se evita |
|---|---|
| Letras o flechas invertidas (autos, N de los estandartes) | Mirar los dos lados de la pista en la hoja |
| Voz doblada por estirarla o acortarla | Nunca cambiar la velocidad: acortar la frase |
| Textos que se pisan, descentrados o en la franja de abajo | Automático |
| El final no empalma con el comienzo | Automático (el destello del templo es a propósito) |
| Video de más de 100 MB | Automático en `unir.sh` y `revisar.sh` |
| Se cortó la grabación y se perdió | `final.sh` graba por trozos y sigue donde iba. Si cambia el dibujo, los rehace solos |
| Trozos viejos mezclados con dibujo nuevo | Automático: `final.sh` compara la huella del código |
| Grabación de casi dos horas | Automático: estima los minutos antes de grabar |
| Se gastó cupo de voz sin querer | El audio de la primera época (`neon.py`) pide a Google las frases que falten: usar la voz con que se grabó (Fenrir), no Achird |
| Pedidos de cambio que no quedaron anotados | Anotar en el momento: aquí, en `CLAUDE.md` o en la ficha |
| Volver a preguntar algo ya respondido | Leer el historial de pedidos en Drive antes de preguntar |
| Cuadros sueltos bonitos, video malo | Probar siempre en movimiento, a 60 cuadros |
| "Hizo pura wea, no me entendía" (sesión nueva, lunes 28) | Leyó las reglas, pero corregía la frase literal de cada queja y no comparaba con lo que ya le había gustado | Antes de cambiar algo, abrir el video aprobado más parecido y anotar qué tiene que al nuevo le falta. Tras dos rechazos seguidos, parar y proponer otra idea: siete versiones de una misma terminaron descartadas |
| "Muy lento, siento que pierdo el tiempo" y después "demasiado acelerado al final" (juego de seguir una pieza) | Se midieron todas las piezas en vez de la que se sigue, y luego se subió la velocidad sin techo | Medir la pieza que se sigue: casi sin descanso, cerca de 7 a 9 veces su tamaño por segundo con seis piezas. El juego parte cerca de los 4 s |
| Tres videos terminados de noche y los tres rechazados (martes 29) | Tres tipos de juego nuevos a la vez, sin partir de un molde que ya hubiera funcionado; no dijo qué falló | Un video a la vez, desde un molde, cambiando una sola cosa |
| "La bolita se nota mucho cuando se cambia de vaso; es muy obvio dónde queda" (bolita, muestra 2) | El tablero entero se detenía casi un segundo en cada salto, solo se levantaban esos dos vasos y la bolita volaba con estela. Quien la perdía la recuperaba gratis | La novedad pasa DENTRO de la mezcla, sin pausas ni foco encima, con otros vasos haciendo lo mismo, y se sigue mezclando un buen rato después |
- **Pico de sonido sobre 0 dBFS en el mp4** (miércoles 30, `cinco` v2): la mezcla estaba bien (−1,1), pero el codificador rápido de AAC la subía a +1,7. `unir.sh` ahora usa el codificador normal y un limitador en 0,80. En el informe de `revisar.sh`, el "Peak" tiene que ser menor que 0. Al rehacer solo el sonido, no usar `-shortest`: recorta los últimos cuadros y rompe el empalme.
- **Personajes que se borran a la vista** (incidente, v1): se ocultaban en un segundo fijo. Un personaje solo se oculta fuera de cuadro o tapado, y tiene que haber un lugar adonde ir (exterior real, no un cartel pintado). Lo mide `herramientas/fallas-historia.mjs`.
- **Giros que saltan media vuelta:** `atan2` pasa de +180 a -180 grados. Llevar el ángulo a 0-360 antes de mezclarlo.
- **Dibujos 2D pegados a un objeto 3D** (los ojos de las siluetas) se ven a través de lo que tengan delante: hacerlos en 3D.
- **Cortes prematuros en las historias** (hablar, v1): el reconocedor pega el comienzo de una frase al final de la anterior y la imagen cambiaba con la voz todavía hablando (hasta 0,6 s antes). `palabras.py` ahora calza cada palabra con el silencio real (`herramientas/afina.py`).
- **Manos que "toman" sin tocar, martillo dentro de la cabeza, brazos al 160 %** (hablar, v1): las posiciones se ponían a ojo. Con `FISICA = 1` se usan `toca`, `pega`, `mazazo` y `planta`, y `herramientas/choques-historia.mjs` mide lo que se atraviesa.
- **Zapatos que faltaban** (hablar, v1): `c3` mezclaba listas de distinto largo y daba un número roto, así que el zapato no se dibujaba. Corregido, y el revisor lo avisa.
- **Cejas al revés:** en `ceja: [alto, inclina]`, `+` es preocupación y `-` es enojo.
- **Un cuadro que depende del cuadro anterior** (relojes, puertas, sombras): el plano que use un objeto movible fija su estado completo, porque el video se graba por trozos y en desorden.
- **Cámara que daba saltos en las curvas** (autos 09): temblor de 6 veces por segundo y zoom brusco en cada tiempo de la música. Ahora la trayectoria se promedia antes de grabar; `window.tirones` mide el antes y el después.
- **Color desfasado de la pantalla** (autos 09): el marco subía mientras los autos pasaban. El marco queda fijo y el corte se calcula en la carrocería.
- **Chasquido dentro de una palabra de ElevenLabs** (autos 10): lo encontró `oido.py`. Se usó la otra toma: conviene pedir siempre dos.
- **Cámara libre en un mundo pensado para cámara fija** (duelo, viernes 1): al mover la cámara por los lados, un parlante del escenario pasó por delante como una mancha gris de pocos cuadros. Ocultar lo que queda entre la cámara y el juego, y mirar la tira completa a 3 cuadros por segundo antes de entregar.
