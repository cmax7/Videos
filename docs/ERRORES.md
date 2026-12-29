# Errores que ya cometimos y cómo no repetirlos

Cuando algo salga mal: anotarlo aquí con su causa y, si se puede medir, agregarlo a `herramientas/comprobar.mjs`. "Automático" quiere decir que el revisor lo avisa solo.

## Lo que la persona ha corregido más de una vez
| Qué pasó | Causa | Cómo se evita |
|---|---|---|
| "Se ve plano", "muy simple" (cartas, pingüinos, mapache, templo) | Se mostró el juego antes de tener un mundo | La plantilla ya trae cerca, medio, lejos y una luz que se ve. Repasar "Puesta en escena" antes de mostrar |
| "Está pésimo, no tiene dificultad, ni siquiera se mezclan" (luna, versión 1) | Se exigió que las lunas nunca se acercaran y terminaron girando en fila, lentas (3 a 6 veces su tamaño por segundo; la referencia, 15 a 18). Se vio que la roja casi no se cruzaba y se mostró igual | En los de seguir: medir cruces de la pieza y velocidad contra la referencia, y que el `check.mjs` del juego lo exija (ver `juegos/luna`). Que sea justo no basta: tiene que costar |
| "Siguen un patrón muy flojo" (luna, versión 2) | Movimiento al azar siempre igual: rápido, pero sin momentos | Coreografía por actos: una figura distinta cada compás o dos, con carga y golpe, calzada con la música. Más espectáculo no es más dificultad |
| "Deberían moverse como las bolitas, representan el mismo juego" (luna, versión 3) | Se buscó espectáculo con figuras sueltas y se perdió el juego: no había lugares ni cambios que seguir | En los de seguir: lugares fijos y cambios de lugar visibles. El espectáculo va en CÓMO se cambian, no en vez del juego |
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
| "En la otra sesión no me entendía" (luna, lunes 28) | Sesión nueva: leyó las reglas, pero corregía la frase literal de cada queja y no comparaba con lo que ya le había gustado | Antes de cambiar algo, abrir el video aprobado más parecido y anotar qué tiene que al nuevo le falta. Tras dos rechazos seguidos, parar y replantear la idea, no hacer otra versión |
| "Muy lento, siento que pierdo el tiempo, no me desafía" (luna, versión 5) | Se midió cuántas lunas se movían, no la que hay que seguir: la roja pasaba casi la mitad del tiempo quieta. Más piezas no es más desafío | Medir la pieza que se sigue contra la referencia (9 a 15 diámetros por segundo, casi sin descanso), empezar el juego cerca de los 4 s y un suceso cada 2 a 4 s |
| "Demasiado acelerado al final, debe seguir pudiéndose entender" (luna, versión 6) | El tramo final subió a 12,6 diámetros por segundo con seis piezas lanzadas cada tercio de segundo | Con seis piezas el techo es cerca de 9; la aceleración se siente con la música, el color y el aviso, no solo con velocidad |
