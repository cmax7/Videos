# Ficha de bolita: "la bolita salta"

## Concepto (elegido por la persona, martes 29 de diciembre)
La vuelta de `vasos`, el que mejor funcionó en YouTube, con **una sola novedad**: la bolita salta de un vaso a otro, a la vista. Se conserva todo el estilo (vasos azules con rayas, tablero sobre la pista, ciudad de bloques, 6 vasos que llegan a 12, giro y apagón). Copia de `juegos/vasos`; no parte de la plantilla porque el estilo no se toca.
- **Por qué:** se entiende sin explicación y despierta a la mitad, cuando la gente empieza a irse.
- **Más corto:** 40 s (el original, 53 s). La novedad se ve en el primer segundo.

## El juego (muestra 2, 38,5 s, con voz)
| Segundo | Qué pasa | Qué siente el narrador |
|---|---|---|
| 0 | "¿Qué tan rápidos son tus ojos?"; la bolita, más grande y con flechas, ya salta | Reto pícaro |
| 2 | "Sigue la bolita, que ahora salta" | Cómplice |
| 4,6 | "¡Ya!", 6 vasos | Explosión |
| 6,6 | Salto 1, corto, el único avisado ("¡Salta!") | Sorpresa |
| 10,5 | Llegan más vasos: 9 | Prisa |
| 13,9 | Salto 2, largo, sin aviso | (callado) |
| 15,7 | El tablero gira | Vértigo |
| 19 | Se corta la luz: 12 vasos | Susto divertido |
| 21,6 | Saltos 3 y 4, seguidos, con la bolita encendida, sin aviso | (callado) |
| 25 | "¡Alto!" "¿Dónde quedó? ¡Comenta tu número!" | Apuro |
| 29,6 | "¡Era el once!" | Triunfo |
| 30,7 | "¿La perdiste? Comenta en qué salto, sin mentir" | Burlón |
| 33,7 | "Y mándaselo a un amigo, a ver si le va mejor"; la bolita se les escapa a los amigos | Risa y cariño |
| 36,4 | "¡Sígueme, la próxima salta más!"; vuelve a su lugar y empalma | Fuerza |

El contador "SALTO 1" aparece cuando la bolita ya cayó, nunca antes.

## Técnica
- Los saltos van en `salta` de cada fase de `plan.mjs`: [pulso, tipo, duración]. Siempre de lado: hacia adelante o atrás la taparía el vaso levantado.
- Voz: `voces/Achird/bolita-*.wav`; se separó a mano porque Google hizo pausas largas en "Listo". Sonido: `JUEGO=bolita python3 motor/comun/sonido/neon.py out/bolita-01.wav Achird`.
- Muestra: `JUEGO=bolita node motor/render.mjs muestra 0 38.51 60`.
- `check.mjs`: ningún vaso se levanta fuera de un salto, la bolita nunca atraviesa un vaso y el final empalma.

## Decisiones de la persona
| Fecha | Qué dijo | Qué se hizo |
|---|---|---|
| mar 29 | Eligió la opción 1, la bolita salta | Borrador del movimiento, sin voz |
| mar 29 | "Mándaselo a tu amigo que no parpadea no tiene sentido, no me gusta". Pide fijarse en cómo lo dicen las referencias y qué mejorar con todo lo aprendido | Se escucharon las referencias y se le propusieron cambios; aceptó los cinco: numerar los saltos y preguntar en cuál la perdió, adelantar el primer salto, bolita más grande al comienzo, avisar solo el primero y final más corto |
| mar 29 | No le gustó "ese amigo que dice que no se le escapa nada". Eligió "¿La perdiste? Mándaselo a un amigo, a ver si le va mejor" | Unida a la pregunta del salto para no repetir "¿la perdiste?" |

## Aprobaciones
- [x] Concepto
- [x] Movimiento (borrador), con cambios
- [ ] Gancho: "¿Qué tan rápidos son tus ojos?" (propuesto, no lo ha comentado)
- [ ] Voz y muestra
- [ ] Video final
- [ ] Textos, fecha y redes
