# Estado del proyecto

Actualizado: lunes 28 de diciembre de 2026, 23:00 (Chile). Aquí va solo lo vigente; el historial de cada video está en `juegos/<juego>/ficha.md`. Antes de afirmar algo sobre la programación, comprobarla con `vidiq_social_post_list` (gratis).

## Calendario
| Cuándo | Video | Carpeta | Estado |
|---|---|---|---|
| Mar 29, 13:00 | La N entre las M | `letras` | Programado en las tres |
| Mar 29, 21:00 | ¿Qué se robó? (mapache v2) | `mapache` | Programado en las tres |
| Mié 30, 13:00 | El expreso de medianoche | `expreso` | Programado en las tres |
| Mié 30, 21:00 | Dos autos a la vez (autos 09) | `autos` | Programado en las tres |
| Jue 31, 13:00 | Karting 2, Venecia | `karting2` | Programado en las tres |
| Sin fecha | El puente del templo, 46 s | `templo` | Aprobado, en reserva. Textos en pausa. Idea: viernes 1, 21:00 |
| Sin fecha | Karting 3, tres niveles, 64,5 s | `karting3` | Aprobado, en reserva. Textos en pausa. Idea: sábado 2, 21:00 |
| Sin fecha | Mapache v1, 43,5 s | commit `ac3269a` | En reserva. No borrar |

"Programado en las tres": en YouTube el video ya está subido y se hace público solo; para saber si ya es público: `curl "https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID"` da 200 si es público y 403 si sigue privado (gratis).

**Ya publicados:** auto rojo y auto amarillo (`autos`), vasos 1 (`vasos`), as de corazones (`cartas`), ritmo con los pies (`pies`), pingüino (`pinguinos`), dos tableros (`dobles`) karting neón (`pedales`, lunes 28, 13:00) y números del 1 al 25 (`cerebro`, lunes 28, 21:00; confirmado en las tres).
**Auto verde:** descartado. NUNCA publicar.
**Archivos finales:** Drive, "Videos Reto HD": "1 Publicados", "2 Programados" y "3 En reserva".

## Reglas nuevas a partir de la pelota roja (sin aprobar)
Desglose en `docs/REFERENCIAS.md`. El video hecho para probarlas se descartó y se borró completo a pedido de la persona (lunes 28): no volver a proponer esa idea. Las propuestas siguen sin ser reglas.

## Encargo de la noche del martes 29: tres juegos para entrenar la mente
La persona delegó la elección. Los tres están GRABADOS en calidad final y esperan que los vea; textos propuestos en cada ficha. Sin publicar, sin programar y sin subir a Drive.
| Juego | Tipo | Dura | Archivo |
|---|---|---|---|
| `colores`: di el color, no la palabra | Agilidad mental | 42 s | out/colores-01.mp4 |
| `gemas`: encuentra la distinta | Agilidad visual | 40 s | out/gemas-01.mp4 |
| `faroles`: repite el orden de las luces | Memoria | 46 s | out/faroles-01.mp4 |

Los tres comparten el sello de la serie (`motor/comun/nivel.mjs`: en qué nivel vas), la pregunta "¿hasta dónde llegaste?" y el cierre "repítelo: ahora sale mejor". Piezas nuevas reutilizables: `motor/comun/letras3d.mjs` (letras sólidas con la tipografía del canal) y `herramientas/pausas.py` (recorta pausas de la voz).

## En curso: la vuelta de la bolita (aprobado como próximo video, lunes 28)
Una sola bolita, con la estética de `vasos` tal cual, y una sola novedad. Eligió "la bolita salta" (`juegos/bolita`, copia de `vasos`): muestra 2 con voz y los cinco cambios que aceptó, martes 29, ya en 1080 y 60 cuadros; espera su aprobación. El viernes 1 en la mañana se miran juntos los resultados de la semana. Después, alternar uno de lo que ya funcionó y uno de un tipo nuevo. La votación en historias queda guardada hasta tener más formatos.

## Pendientes
1. **Auditoría:** hecha el lunes 28 en `docs/AUDITORIA.md`; cifras en el documento privado. Aprobó las cuatro propuestas (lista del gancho y estilo de textos ya en `CLAUDE.md`). La persona NO quiere usar vidIQ para esto.
2. **Todos los textos se rehacen después de la auditoría** (pedido de la persona, lunes 28), incluidos los del templo y el karting 3. NO programarlos.
3. **TikTok va muy por debajo de Instagram y YouTube con los mismos videos.** Consejo dado: no crear otra cuenta y comparar el martes 5 de enero. Prueba ofrecida, sin respuesta: que suba a mano desde la app el de la N entre las M, cancelando solo ese en TikTok. Sin su sí, sale como está programado.
4. **Historias de Instagram:** las maneja Claude por Metricool (sin probar), cada una con su sí. La persona descartó el adelanto recortado de un video (lunes 28): una historia tiene que dar algo por sí sola, no ser un aviso. Se le dieron opciones y falta que elija. Para el archivo hace falta un enlace público: su Drive es privado.
5. **Cuando salga cada video:** comprobarlo con `vidiq_social_post_status` (gratis; los postId están en el documento privado) y mover su archivo a "1 Publicados".
6. **Cuando se publique el templo:** comparar su retención con los anteriores.
7. **Ritmo con los pies está privado en YouTube A PROPÓSITO** (no rendía y la gente comentaba que no entendía). No hacerlo público. En YouTube los de pies necesitan otro gancho, que explique qué hacer sin leer.
8. **Prueba limpia aprobada:** rehacer solo el comienzo de `dobles` (flechas, bolitas grandes y cerca) y volver a publicarlo.

## Decisiones vigentes
- **Informe diario de números** a las 10:43 en el chat (tarea programada "Informe diario de Nejo Shorts", creada el lunes 28). Sin créditos; cifras solo en el documento privado.
- Instagram es la vara principal. Un video aprobado queda en reserva hasta que la persona pida programarlo.
- Historias: tener siempre una activa. Pregunta y respuesta se suben una seguida de la otra. Con encuesta (no cuestionario). Archivos en Drive, "Videos Reto HD" > "Historias".

## Ideas guardadas
- Juegos: barco vikingo, duelo samurái, volante, salar, rally, caja fuerte, baile de máscaras.
- Página web donde la gente juegue estos mismos juegos, cuando los videos demuestren que funcionan.
- Referencias: no son para copiar, sino para ver qué técnicas sirven en NUESTRO estilo. Del video de motion graphics: estela al entrar y salir, objetos con peso, letras 3D de materiales distintos y un cambio visual cada 1 o 2 segundos en los momentos sin juego.
