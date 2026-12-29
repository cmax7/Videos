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

## El juego (versión 5, borrador del movimiento, 37,3 s)
Las lunas van en un anillo inclinado alrededor del planeta: abajo pasan cerca de la cámara y arriba, lejos. El anillo nunca se detiene. Motor del movimiento en `plan.mjs` (`FASES`, `arma`); la mezcla se elige con `elige.mjs` (semilla) y la vigila `check.mjs`.
- `par`: dos vecinas orbitan entre sí. `honda`: dos se lanzan alrededor del planeta. `salto`: una pasa por encima de dos.
| Segundo | Qué pasa | Viene de `vasos` |
|---|---|---|
| 0 | La roja enorme, con dos flechas, cambiándose de lugar | Bolita grande con flechas |
| 8,3 | Todas iguales, 6 lunas | 6 vasos |
| 12,4 | El planeta atrapa dos lunas que llegan de lejos: 8 | Llegan más vasos |
| 17,6 | Todo el sistema se inclina: lo lejano pasa a ser lo cercano | El tablero gira |
| 22,8 | Eclipse | Apagón |
| 26,1 | "¡Más rápido!", varias a la vez | Extremo |
| 31,1 | "¡Alto!", números del 1 al 8; era la 2 | Igual |
Falta, si se aprueba: voces de "llegan más lunas", "todo se inclina" y los números; el cierre (comenta con su barra, mándaselo, sígueme) y el empalme. "La próxima vez son seis" ya no sirve. La versión 4 está en git (commit 66c87fa).

## Decisiones de la persona
| Fecha | Qué dijo | Qué se hizo |
|---|---|---|
| lun 28 | "Me gusta la luna roja, prepara las imágenes" | Cuatro cuadros |
| lun 28 | Aprueba la estética y el gancho: "como es un video de prueba no le quiero dar tanto detalle, tanto diseño" | No sumar más diseño; pasar a la muestra |
| lun 28 | "Apruebo la muestra, graba el video final" | Final de 46,4 s en Drive, "3 En reserva" |
| lun 28 | Rechazó el final: "está pésimo... no tiene dificultad... ni siquiera se mezclan entre sí" | Versión 2: recorridos nuevos desde cero, más rápidos y con cruces de verdad. La versión 1 de Drive no se publica |
| lun 28 | Rechazó la versión 2: "le falta más dinamismo... siguen un patrón muy flojo... no digo más difícil, pero sí más espectacular"; voz con más energía desde "alto"; al decir comenta, un pop-up con la barra de texto y el comentario | Versión 3: coreografía de nueve figuras, mundo al revés, agujero negro, voz nueva y barra de comentario |
| lun 28 | Rechazó la versión 3: "las lunas deberían moverse como las bolitas porque representan el mismo juego... con variaciones, jugar con la gravedad"; "ahora al revés, cámbialo por otro formato"; gancho con flechitas y la roja más cerca | Versión 4: juego de los vasos con lunas, eclipse en vez de "al revés", comienzo pegado a la roja con dos flechas |

| lun 28 | Volvió a la sesión anterior: los cambios de la otra eran "horribles", "no me entendía". No se sabe si alcanzó a ver la versión 4 | Diagnóstico de abajo. No seguir puliendo la versión 4 sin su sí |

## Diagnóstico de la versión 4 frente a `vasos` (el que mejor funcionó de los de bolita)
- `vasos` parte con 6 piezas y termina con 12, hasta 6 cambios encadenados, llegan filas nuevas, el tablero gira entero y se corta la luz. Las piezas viajan por un mundo.
- La luna tiene 4 piezas fijas en un cuadrado plano: 19 % del tiempo nada se mueve y solo en el 26 % se mueven más de dos. La gravedad se nombra, pero no mezcla nada.
- Propuesta (la persona dijo "sí, haz el borrador", lunes 28): la gravedad es la que mezcla. 6 lunas en un disco inclinado alrededor del planeta, visto con profundidad; el planeta atrapa lunas nuevas que llegan de lejos (= la fila de vasos), el sistema entero se inclina (= el tablero que gira) y el eclipse es el apagón. Primero un borrador solo del movimiento.

## Técnica
La profundidad se calcula sola para que en cada cruce una pase por delante.
En la grabación Google juntó dos frases y partió otra: se separaron cortando los silencios. Si se regraba, escuchar la transcripción de `donde`, `comenta` y `era`.

## Aprobaciones
- [x] Concepto
- [x] Gancho
- [x] Imagen (estética)
- [ ] Muestra animada (versión 4)
- [ ] Video final
- [ ] Textos
- [ ] Fecha y redes
