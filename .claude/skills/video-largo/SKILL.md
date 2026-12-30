---
name: video-largo
description: Convierte una idea en un video largo de YouTube terminado y pulido (investigación, simulación o datos, guion, voz, música, armado, revisión con nota y entrega). Usar cuando la persona da una idea para un video largo o del canal de dinero, o pide cambios a uno que ya vio.
---

# De una idea a un video largo excepcional

Pedido de la persona (miércoles 30 de diciembre de 2026): un proceso estructurado que parta de una idea y no entregue nada "deficiente y poco pulido, pudiendo haberlo hecho mucho mejor". **Cada etapa termina en una puerta. Si no pasa, se arregla ahí; no se sigue con la promesa de arreglarlo después.** Sin aprobaciones intermedias: la persona ve el video terminado.

Con la persona se habla siempre en español. El idioma del video es otra cosa: los textos en inglés se le entregan traducidos.

| Etapa | Qué queda hecho | Puerta para pasar |
|---|---|---|
| 1. Investigación | Dos o tres referentes vistos completos, datos con dos fuentes, qué nos distingue | Se puede decir en una frase por qué alguien lo miraría entero |
| 2. Verdad | La simulación o los datos corriendo, en `sim.mjs` | Las cifras salen de un archivo, no de la memoria; se repite muchas veces y se cuenta la repetición típica, no la más bonita |
| 3. Guion | Tabla frase por frase: qué se dice, qué se ve, qué suena, qué se siente | Ninguna frase sin imagen propia. `check.mjs` confirma cada cifra. Final adelantado en los primeros 10 s y una pregunta abierta siempre |
| 4. Voz y sonido | Voz grabada una vez, canción por actos, efectos calzados | Se transcribe y dice lo escrito. Voz al menos 6 dB sobre el resto. La música cambia con cada acto y calla antes de los golpes |
| 5. Mundo | El plano más importante, a tamaño completo, terminado | Nota de imagen de 9 o más en ESE plano antes de armar los demás |
| 6. Armado | Todo el video en borrador, mirado en movimiento | Las dos revisiones de abajo, con sus arreglos hechos |
| 7. Final | Grabación, miniatura, textos, capítulos | `revisar.sh` y `cortes.py` sin avisos y una última mirada al archivo final, no al borrador |

## Una historia viva (regla de la persona, miércoles 30)
El video se siente como una **historia viva, dinámica y dopamínica**, no como un concepto presentado por personajes quietos. Se decide en el guion, antes de dibujar, y vale para todas las escenas:
1. **Alguien quiere algo y le pasa algo.** Cada idea se cuenta con lo que le ocurre a un personaje (intenta, gana, pierde, reacciona), no con alguien parado mientras la voz explica.
2. **El escenario acompaña la explicación.** El lugar muestra lo que se dice: si se habla de deudas, se ve la casa con las cuentas; si se habla de quiebra, el juzgado. Si la frase pasa a otra idea, se cambia de habitación o de escenario. Si no hace falta, no se cambia por cambiar.
3. **Algo nuevo cada pocos segundos:** una acción, una reacción, un objeto que cambia, un giro o un plano distinto. Los cambios grandes, cada 20 a 40 s.
4. **Pregunta abierta siempre:** cada tramo deja una duda que el siguiente responde.
5. **Recursos y momentos con eficiencia:** cada escena, efecto y segundo tiene un trabajo. Lo espectacular se guarda para los golpes de la historia; lo que no aporta se corta, y dos escenas que dicen lo mismo se vuelven una.

En la ficha, cada frase lleva cuatro datos: **quién actúa, qué le pasa, dónde y qué cambia** respecto de la anterior. Una frase sin "qué le pasa" se reescribe.

## Revisión con nota (etapas 5 y 6)
Primero una **pasada propia**: un cuadro por frase, a tamaño completo, y tiras de movimiento en cada cambio. Después una **mirada ajena**: Gemini ve el borrador completo sin saber quién lo hizo y responde con minuto y segundo (`herramientas/critica.py`). Se anota en la ficha cada defecto y cómo se resolvió.

De 1 a 10, con un cuadro o un número como prueba. **Se entrega solo con 8 o más en todas.** Una nota sin prueba vale cero.
| Qué | 10 es | Baja a 5 o menos si |
|---|---|---|
| Primer segundo | Algo ya está pasando y se entiende sin sonido | Parte con un paisaje, un título o una explicación |
| Frase e imagen | Se podría ver sin voz y seguir la historia | Alguna frase "flota" sobre una imagen que no la muestra |
| Materiales y luz | Se nota de qué está hecho cada objeto; la luz cuenta la hora | Superficies lisas de un solo color, sombras que faltan |
| Vida | Siempre se mueve algo del mundo, no solo la cámara | Más de 4 s con la imagen casi quieta |
| Composición | Una sola cosa que mirar, con aire alrededor | Textos sobre textos, cosas cortadas, exceso de carteles |
| Color y lugar | El color de cada grupo y el lugar de cada persona se respetan en TODOS los planos: si la voz dice "los verdes", van de verde y fuera de la oficina de otro | Un vecino de otro color hace el papel de un grupo, un objeto actúa solo sin nadie que lo sostenga |
| Historia viva | En cada frase alguien hace o sufre algo, en un lugar que muestra lo que se dice | Un personaje parado mientras la voz explica, un escenario que no tiene que ver con la frase |
| Ritmo | Cada 20 a 40 s cambia algo grande | Un tramo se puede cortar y no se pierde nada |
| Sonido | Se sabe qué pasa con los ojos cerrados | Música igual de principio a fin |
| Cortes | `cortes.py` sin avisos y los dos cuadros de cada corte mirados: cambia el lugar, el tamaño o la persona | Un salto dentro del mismo plano, un cuadro suelto, un plano de menos de 0,6 s |
| Fallas dentro del plano | `python3 herramientas/fallas.py out/<id>.mp4 <juego>` y cada aviso mirado cuadro por cuadro | La luz cambia de golpe en un cuadro, el gentío se mueve a saltos, un objeto brinca |
| Pausas | Entre frases, 0,1 a 0,8 s. Hasta 1,5 s solo si en ese silencio pasa algo grande, y pocas veces | Más de 0,8 s de silencio en muchas frases: Money Town sumó 78 s de 8 minutos en 37 pausas y se sintió lento |
| Honestidad | Dice sus reglas y sus límites | Una cifra que no está en los datos |

**La prueba final:** ¿sé de algo que quedó simple y no lo arreglé? Si la respuesta es sí, no se entrega.

## Lo propio de los largos
- "Subscribe" o "Suscríbete", nunca "Sígueme", y sin pedir que lo manden. El cierre deja unos 12 s de imagen tranquila para la pantalla final.
- Más de 8 minutos solo si el tema los sostiene: no se rellena.
- La esquina de abajo a la derecha queda libre (ahí YouTube pone la duración).
- Dinero: nada de consejos ni promesas. Decir que es un modelo.
- Cada video, su propio mundo, pregunta y resultado: YouTube no paga los hechos con molde.

## Iterar y cerrar
Igual que en `nuevo-video`: cada cambio se anota en `docs/CAMBIOS.md` con su causa ANTES de tocar nada, se aplica a todo el video y sale una versión completa. Lo que sirva para otros videos pasa a esta tabla o a un programa. Publicar o programar, solo con su sí.
