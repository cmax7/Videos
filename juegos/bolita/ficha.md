# Ficha de bolita: "la bolita salta"

## Concepto (elegido por la persona, martes 29 de diciembre)
La vuelta de `vasos`, el que mejor funcionó en YouTube, con **una sola novedad**: la bolita salta de un vaso a otro, a la vista. Se conserva todo el estilo (vasos azules con rayas, tablero sobre la pista, ciudad de bloques, 6 vasos que llegan a 12, giro y apagón). Copia de `juegos/vasos`; no parte de la plantilla porque el estilo no se toca.
- **Por qué:** se entiende sin explicación y despierta a la mitad, cuando la gente empieza a irse.
- **Más corto:** 40 s (el original, 53 s). La novedad se ve en el primer segundo.

## El juego (muestra 5, 39 s, con voz)
| Segundo | Qué pasa | Qué siente el narrador |
|---|---|---|
| 0 | "¿Aguantarás los tres niveles?"; la bolita, grande y con flechas, ya salta | Reto pícaro |
| 1,8 | "Sigue la bolita, que ahora salta" | Cómplice |
| 4 | "Listo... ¡ya!" y "¡Nivel uno!": 6 vasos | Explosión |
| 6,6 | Salto 1, el único avisado ("¡Salta!") | Sorpresa |
| 10,5 | "¡Nivel dos, más vasos!": 9 | Prisa |
| 12,4 y 14,4 | Saltos 2 y 3, con otra pareja que se levanta vacía | (callado) |
| 15,7 | "¡El tablero gira!"; salto 4 a los 17,7 | Vértigo |
| 19,3 | "¡Nivel tres, sin luz!": 12 vasos | Susto divertido |
| 20,5 y 21,2 | Saltos 5 y 6; después, 3,2 s más de mezcla y un giro | (callado) |
| 25 | "¡Alto!" "¿Dónde quedó? ¡Comenta tu número!" | Apuro |
| 29,6 | "¡Era el once!" | Triunfo |
| 30,7 | "¿Hasta qué nivel aguantaste? Comenta sin mentir" | Burlón |
| 33,2 | "Y mándaselo a un amigo, a ver si le va mejor" | Risa y cariño |
| 36 | "¡Sígueme si te atreves con uno más difícil!"; vuelve a su lugar y empalma | Fuerza, desafío |

El contador "SALTO 1" salió: competía con el anuncio de los niveles.

## Técnica
- Los saltos van en `salta` de cada fase de `plan.mjs`: [pulso, amagos, duración]. La bolita se pasa cuando dos vasos de la misma columna se cruzan: en ese momento quedan lado a lado y se ve. Nada se detiene. Los amagos son otras parejas que se levantan igual, vacías. En la presentación sí salta alto y a la vista.
- Voz: `voces/Achird/bolita-*.wav`; se separó a mano porque Google hizo pausas largas en "Listo". Sonido: `JUEGO=bolita python3 motor/comun/sonido/neon.py out/bolita-01.wav Achird`.
- Muestra: `JUEGO=bolita node motor/render.mjs muestra 0 38.51 60`.
- `check.mjs`: ningún vaso se levanta fuera de un salto, la bolita nunca atraviesa un vaso y el final empalma.

## Decisiones de la persona
| Fecha | Qué dijo | Qué se hizo |
|---|---|---|
| mar 29 | Eligió la opción 1, la bolita salta | Borrador del movimiento, sin voz |
| mar 29 | "Mándaselo a tu amigo que no parpadea no tiene sentido, no me gusta". Pide fijarse en cómo lo dicen las referencias y qué mejorar con todo lo aprendido | Se escucharon las referencias y se le propusieron cambios; aceptó los cinco: numerar los saltos y preguntar en cuál la perdió, adelantar el primer salto, bolita más grande al comienzo, avisar solo el primero y final más corto |
| mar 29 | No le gustó "ese amigo que dice que no se le escapa nada". Eligió "¿La perdiste? Mándaselo a un amigo, a ver si le va mejor" | Unida a la pregunta del salto para no repetir "¿la perdiste?" |
| mar 29 | Muestra 2: "está bien, pero la bolita se nota mucho cuando se cambia de vaso; no es tan ágil y se percibe muy fácil dónde queda al final" | Muestra 3: se pasa en pleno cruce, en 0,6 s, a ras del tablero, sin estela ni pausas; seis saltos en vez de cuatro, amagos vacíos y más mezcla después del último |
| mar 29 | "Incitar y desafiar al jugador diciendo aguantarás los 3 niveles" y anunciar cada cambio como nivel 1, 2 y 3 | Muestra 4: es el gancho, cada nivel se anuncia con voz y texto, y el cierre pregunta hasta qué nivel aguantó |
| mar 29 | "Lo de la próxima salta más, nada que ver. El punto es que sea desafiante y difícil, un reto mental" | Cierre: "¡Sígueme si te atreves con uno más difícil!" |

## Textos de la publicación (cambiados el viernes 1)
Título de YouTube: ¿En qué vaso terminó la bolita? #retovisual #juegosmentales (elegido el viernes 1; rechazó "¿Aguantarás los 3 niveles?")

**YouTube** (programado)
Sigue la bolita sin pausar, pero ojo: se cambia de vaso mientras todo se mueve. En el nivel 2 llegan más vasos y en el 3 se corta la luz.

Este ejercicio sirve para practicar tu atención: seguir una sola cosa aunque todo lo demás te distraiga.

Un reto visual y un juego mental. Si la pierdes, inténtalo de nuevo: cada vuelta la sigues un poco más lejos.

Mándaselo a un amigo, a ver si le va mejor.

#retovisual #juegosmentales #agilidadmental #short #shortvideo

**Instagram** (programado)
Sigue la bolita sin pausar: se cambia de vaso mientras todo se mueve. 🔴

Este ejercicio sirve para practicar tu atención: seguir una sola cosa aunque todo lo demás te distraiga.

Un reto visual y un juego mental. Mándaselo a un amigo, a ver si le va mejor.

#reels #retovisual #juegosmentales #agilidadmental #bolita

**TikTok** (programado)
Sigue la bolita sin pausar: se cambia de vaso mientras todo se mueve. 🔴 Sirve para practicar tu atención: seguir una sola cosa aunque todo lo demás te distraiga. #fyp #mindgame #retovisual #juegosmentales #testdeatencion

Análisis con vidIQ (martes 29, 30 créditos, pedido por la persona): el título saca 81 de 100. El puntaje no distingue: el de la primera bolita saca 82 y el de dos tableros, que rindió mucho menos, 81. "Dónde está la bolita" tiene unas 3.800 búsquedas al mes y poca competencia (21); parte puede ser de magia u otros temas. "Juegos de concentración" y parecidas, menos de 750.

## Aprobaciones
- [x] Concepto
- [x] Movimiento
- [x] Gancho: "¿Aguantarás los 3 niveles?" (lo pidió la persona)
- [x] Voz y video final, 39 s (martes 29, 11:32). En Drive, "2 Programados": "La bolita salta - 3 niveles.mp4"
- [x] Textos, fecha y redes: viernes 1 de enero, 21:00, en las tres
