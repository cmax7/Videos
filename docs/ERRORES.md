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
| La persona "Ruth" del guion no tenía la plata que la frase decía (dinero, miércoles 30) | Se eligió por número, sin mirar su vida | Automático: `check.mjs` del juego recalcula cada cifra y cada personaje |
| La primera corrida de la simulación daba 17 millones; lo normal son 3,5 | Se iba a contar la primera semilla | Repetir 1.000 veces y contar la corrida más cercana a la mediana, y decirlo |
| El separador de voz dejó pedazos de una frase en la vecina | Pausas internas más largas que las de separación | `voz_verifica.py` siempre, y `MUEVE` en `texto.mjs` para reubicar el trozo |
| Gemini mezcla o inventa al transcribir varios clips juntos | Un modelo liviano con muchos audios | Transcribir con Whisper local, de a una frase |
