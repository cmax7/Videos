# Ficha de luna

## Concepto
Video de PRUEBA de las propuestas de `docs/REFERENCIAS.md` (pedido de la persona, lunes 28: probarlas antes de volverlas reglas).
- **Gancho:** "¿Cuánto aguanta tu atención sin perderse?" (recomendado; la persona no lo comentó)
- **Qué hace quien mira:** sigue la luna roja entre cuatro que giran alrededor de un planeta y que quedan iguales.
- **Cómo se gana:** decir si quedó en 1, 2, 3 o 4. El puesto final (3) es provisorio.
- **Dificultad:** sube de forma pareja, con barra. Las lunas saltan por toda la pantalla, siempre delante del planeta; la roja se cruza entre 1 y 2,5 veces por segundo, en cruces cortos.
- **Se diferencia de lo anterior:** espacio, escenario simple y quieto, sin cambio de mundo.
- **Cómo se mide (Instagram):** pasar de 64 % que siguen después de 3 s y de 23 s de tiempo medio, contra los seis de seguir.

## Mundo
- **Luz:** un sol visible arriba a la izquierda, que alumbra todo desde ese lado.
- **Cerca / medio / lejos:** suelo helado con cráteres y rocas / planeta y lunas / nebulosa y estrellas.
- **Cambio:** las cuatro lunas cambian juntas de material (hielo, lava, oro, cristal, jade); el fondo solo se entibia.
- **Sello:** logo abajo a la izquierda. **Guiño:** losa negra perfecta en el horizonte (2001).

## Momentos (46,4 s; tiempos en `plan.mjs`)
| Segundo | Pantalla | Voz y cómo se dice |
|---|---|---|
| 0 | La roja ya gira, con aro y flecha | Gancho: provocador |
| 2,5 | Igual: se practica sin saberlo | "Sigue la luna roja. Parece fácil, pero no lo es." Pícaro |
| 6,9 | Se va la marca, aparece la barra | "¡Ya!" Explosión |
| 8,5 | Las cuatro iguales; cambian juntas de material, cada vez más seguido | "¡Ahora todas son iguales!" Travieso |
| 16,7 | Frenan, una onda y parten en sentido contrario; el fondo se entibia | "¡Y ahora, al revés!" |
| 24,2 | Más velocidad | "¡Más rápido, aguanta!" Ánimo |
| 30,8 | Frenan y bajan a 1, 2, 3 y 4 | "¡Alto!" |
| 32 | Cada número se enciende al nombrarlo | "¿Dónde está? ¿La uno, la dos...?" |
| 35,5 | Cuenta 3, 2, 1 sobre el planeta | "¡Comenta antes de verla!" |
| 39,4 | La 2 vuelve a ser roja, con onda y chispas | "¡Era la dos!" |
| 40,7 a 46,4 | El amigo sale con casco de astronauta; las lunas vuelven a girar y empalma | "Mándaselo a ese amigo que vive en la luna" y "Sígueme" |

## Decisiones de la persona
| Fecha | Qué dijo | Qué se hizo |
|---|---|---|
| lun 28 | "Me gusta la luna roja, prepara las imágenes" | Cuatro cuadros |
| lun 28 | Aprueba la estética y el gancho: "como es un video de prueba no le quiero dar tanto detalle, tanto diseño" | No sumar más diseño; pasar a la muestra |
| lun 28 | "Apruebo la muestra, graba el video final" | Final de 46,4 s en Drive, "3 En reserva" |
| lun 28 | Rechazó el final: "está pésimo... no tiene dificultad... ni siquiera se mezclan entre sí" | Versión 2: recorridos nuevos desde cero, más rápidos y con cruces de verdad. La versión 1 de Drive no se publica |

## Técnica
Recorridos: `trayecto-busca.mjs <semilla>` (cuatro a la vez, semillas 0 a 3), luego `elige.mjs` escribe `trayecto.mjs`. Repetir si cambian los tiempos o las velocidades de `plan.mjs`. La profundidad se calcula sola para que en cada cruce una pase por delante.
En la grabación Google juntó dos frases y partió otra: se separaron cortando los silencios. Si se regraba, escuchar la transcripción de `donde`, `comenta` y `era`.

## Aprobaciones
- [x] Concepto
- [x] Gancho
- [x] Imagen (estética)
- [ ] Muestra animada (versión 2)
- [ ] Video final
- [ ] Textos
- [ ] Fecha y redes
