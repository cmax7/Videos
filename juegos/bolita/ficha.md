# Ficha de bolita: "la bolita salta"

## Concepto (elegido por la persona, martes 29 de diciembre)
La vuelta de `vasos`, el que mejor funcionó en YouTube, con **una sola novedad**: la bolita salta de un vaso a otro, a la vista. Se conserva todo el estilo (vasos azules con rayas, tablero sobre la pista, ciudad de bloques, 6 vasos que llegan a 12, giro y apagón). Copia de `juegos/vasos`; no parte de la plantilla porque el estilo no se toca.
- **Por qué:** se entiende sin explicación y despierta a la mitad, cuando la gente empieza a irse.
- **Más corto:** 40 s (el original, 53 s). La novedad se ve en el primer segundo.

## El juego
| Segundo | Qué pasa |
|---|---|
| 0 | La bolita destapada, con flechas, y ya salta al vaso de al lado; vuelve en el 1,8 |
| 3,6 | "¡Ya!", tapada, 6 vasos |
| 8 | Primer salto, corto |
| 11 | Llegan más vasos: 9 |
| 14,9 | Salto largo, por encima de un vaso |
| 16,6 | El tablero gira |
| 19,9 | Apagón, llegan más: 12 |
| 22,5 | Salto doble con la bolita encendida |
| 25,9 | "¡Alto!"; respuesta a los 30,5; era el 11 |

## Técnica
- Los saltos van en `salta` de cada fase de `plan.mjs`: [pulso, tipo, duración]. Siempre de lado: hacia adelante o atrás la taparía el vaso levantado.
- `check.mjs`: ningún vaso se levanta fuera de un salto, la bolita nunca atraviesa un vaso y el final empalma.

## Decisiones de la persona
| Fecha | Qué dijo | Qué se hizo |
|---|---|---|
| mar 29 | Eligió la opción 1, la bolita salta | Borrador del movimiento, sin voz |
| mar 29 | "Mándaselo a tu amigo que no parpadea no tiene sentido, no me gusta". Pide fijarse en cómo lo dicen las referencias y qué mejorar con todo lo aprendido | Se escucharon las referencias y se le propusieron cambios; falta su respuesta |

## Aprobaciones
- [x] Concepto
- [ ] Movimiento (borrador)
- [ ] Gancho: "¿Qué tan rápidos son tus ojos?" (propuesto)
- [ ] Voz y muestra
- [ ] Video final
- [ ] Textos, fecha y redes
