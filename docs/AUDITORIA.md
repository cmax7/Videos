# Auditoría de los videos publicados (en curso, lunes 28 de diciembre de 2026)

Pedido de la persona: auditoría completa de los canales, sobre todo Instagram, comparando los videos entre sí, sin depender de vidIQ, y poder subir historias.

## Parte 1: mirando los 8 videos (hecha, sin datos: son hipótesis)
Hojas de cuadros en `out/audit/` (se rehacen desde los finales).
- **Mismo juego repetido:** 6 de los 8 son "sigue el objeto" (autos 07 y 08, vasos 1 y 2, cartas, pingüinos) y los 6 abren con "¿Puedes seguir...?". La pregunta describe el juego, no reta una capacidad.
- **Cierre largo:** en esos 6, cerca de 15 s de unos 53 son respuesta, "Mándaselo", "Sígueme" y "Comenta", ya sin jugar.
- **Comienzo:** en autos 07 los autos están quietos en la partida casi 4 s; en los demás ya hay movimiento, pero nada en juego.
- **Lo que hay que seguir se ve chico:** pingüinos y autos. (Ojo: la persona pidió achicarlos para que no quedaran apretados; es un equilibrio, no un error.) En vasos 2 son 18 vasos que llenan la pantalla.
- **Poco cambio:** cartas y karting 1 mantienen casi la misma imagen todo el video.
- **Infantil:** los pies con cara.
- Los programados y nuevos (letras, mapache, expreso, karting 2 y 3, templo) ya corrigen buena parte: juegos distintos, mundo propio, giro a mitad.

## Parte 2: con datos (lunes 28 de diciembre, 21:40; sin cifras aquí, están en el documento privado de Drive)
Objetivo de la persona: descubrir los puntos débiles de las publicaciones (videos, ganchos, textos). Su intuición: el gancho, porque la primera bolita (vasos) tiene flechas y se ve de cerca, y la segunda (dos tableros) no.

**Lo que se vio, comparando los primeros 3 segundos (`out/aud`, se rehace desde el código):**
1. **Vasos 1 contra dos tableros:** el primero abre con una bolita grande, sola, con dos flechas y 6 vasos. El segundo, con dos bolitas más chicas, sin flechas, medio tapadas y 18 vasos. El segundo es el peor en todo: se van antes y lo ven la mitad del tiempo. Apoya la intuición, pero cambian tres cosas a la vez (flechas, tamaño y cantidad).
2. **Auto rojo contra auto amarillo:** mismo juego y misma marca (aro y flecha). El rojo está quieto en la partida 4 s; el amarillo ya corre. El amarillo retiene bastante más a los 3 s. Es la comparación más limpia: el movimiento desde el primer cuadro importa.
3. **Los que mejor retienen al comienzo** (karting, auto amarillo y pies) abren con la acción ya en marcha y con lo que hay que hacer grande y evidente.
4. **Textos:** los dos primeros (auto rojo y amarillo) hablan a la persona ("Dime la verdad: ¿en qué nivel lo perdiste?") y juntan casi todos los comentarios. Desde vasos se pasó a "Reto visual de atención y concentración..." y casi no hay.
5. **Nadie en promedio llega a la respuesta:** el tiempo medio es menos de la mitad del video.
6. **Ritmo con los pies** es el más visto en Instagram, pero en YouTube no rindió y la gente comentó que no entendía: la persona lo dejó privado a propósito. En YouTube el gancho tiene que explicar qué hacer.

**Límites:** son 8 videos, con horas de publicación y antigüedad distintas; YouTube puede disparar uno por azar. Son pistas, no pruebas. TikTok no entrega retención. Las vistas de YouTube se leen gratis en la página pública del canal.

**Aprobado por la persona (lunes 28):** lista del gancho (una sola cosa que seguir, grande, con flechas, ya en movimiento y con texto desde el primer cuadro); volver a textos que le hablan a la persona; repetir dos tableros cambiando solo el gancho, como prueba limpia.

- Métricas útiles. Instagram: IGRE02 fecha, 03 texto, 23 vistas, 24 tiempo medio, 28 siguen después de 3 s, 21 compartidos, 12 guardados, 10 me gusta, 07 comentarios (la 27, retención, llega vacía). TikTok: TKPO02, 05, 07, 10. YouTube llega sin cifras.
- **Historias:** `createScheduledPost` acepta Instagram tipo STORY con video y etiqueta de IA, publicada sola; con encuesta, `autoPublish: False` avisa en la app de Metricool y la persona la termina. El video tiene que estar en un enlace público, o en Drive si la persona vincula su Drive en Metricool. Sin probar. Límite gratis: 20 publicaciones al mes, así que solo para historias. Siempre con un sí explícito antes.

## Tipos de reto (pedido de la persona, lunes 28). Contar cada video nuevo aquí
| Tipo | Publicados | Programados | En reserva | Total |
|---|---|---|---|---|
| Seguir algo con la vista | auto rojo, auto amarillo, bolita, as de corazones, pingüino, dos tableros | dos autos a la vez, la bolita salta |  | 8 |
| Coordinación y ritmo (pies) | ritmo con los pies, karting neón | karting Venecia | karting 3, los pies que saben frenar | 5 |
| Búsqueda visual | números del 1 al 25, la N entre las M | | gemas (rechazado) | 3 |
| Memoria | | mapache | templo, faroles (rechazado) | 3 |
| Cuenta mental | | expreso | | 1 |
| Deducción | | | ¿Qué vaso se llena primero? | 1 |
| Freno mental | | | colores (rechazado) | 1 |

El mapache versión 1 es otra copia del mismo reto y no se cuenta. Sin ningún video: reflejos, encontrar diferencias, trampa visual y oído.

## Qué tenían los que funcionaron y sus repeticiones no (lunes 28; hipótesis, sin aislar una causa)
- **Ritmo con los pies contra karting neón:** mismo juego. El primero tiene pies descalzos con cara (raros y graciosos), fondo oscuro y simple, y se juega encogiendo los dedos, incluso acostado. El karting suma volante, ciudad, velocímetro y combo: más bonito, pero con más cosas que mirar. Ojo: los pies con cara chocan con la regla "nada infantil".
- **La explicación del ritmo con los pies** (observación de la persona, martes 29): "Encoge los dedos cuando toque el botón" dice qué hacer y cuándo. El karting usó "pisa cada bloque cuando llegue al aro" solo en las versiones 2 y 3. Ojo: la primera bolita no explicaba nada y funcionó, porque su pregunta ya era la instrucción.
- **Bolita contra dos tableros:** misma estética. El primero tiene 6 vasos, una bolita y flechas; el segundo, 18 vasos y dos bolitas.
- **Hay interés por la bolita** (observación de la persona, miércoles 30): "pudo haber sido suerte, pero se nota que hay interés por este tema". A favor: los dos autos, también de seguir UNA cosa, son los que más vieron después de ella. En contra: el as de corazones es del mismo tipo y quedó muy abajo, así que el tema solo no basta. Prueba: "La bolita salta" (viernes 1) y, si va bien, una bolita con la misma mesa y una sola cosa nueva.
- **En común:** los que funcionaron se entienden de un vistazo y piden una sola cosa.

## Lección del viernes 1 de enero (sin cifras)
- **Dos autos a la vez** es, por mucho, el mejor video del canal en Instagram; en YouTube rinde parecido a los demás. Dato. Por qué: suposición, porque `dobles` también pedía seguir dos cosas y no funcionó. Autos 10 (sábado 2) repite el juego y servirá para comprobarlo.
- **Karting 2** parte mejor que el karting neón a la misma edad en las dos redes.
- Que la gente se quede después de los 3 segundos no basta: el expreso retiene más que los dos autos y se vio mucho menos.

## TikTok contra Instagram (viernes 1 de enero, 16 videos; sin cifras aquí)
- `frena` es el único que despegó en TikTok, y en Instagram es el que menos gente pierde en los primeros 3 segundos y el que se mira en mayor proporción.
- Los cuatro juegos de pies están entre los seis que menos gente pierden al comienzo en Instagram. Pero los otros tres no despegaron en TikTok: pies más explicación no bastan.
- El segundo de TikTok, muy lejos, es el tren: también da una regla completa (suma los que suben, resta los que bajan).
- Hipótesis por probar: regla completa (qué y cuándo) + trampa + error visible en el primer segundo. TikTok no entrega retención, así que ahí no se puede comprobar la causa.

### Análisis a fondo (viernes 1, pedido de la persona: 15 videos, sin contar la bolita recién publicada)
- **Lo que más acompaña a las vistas de Instagram es no perder gente en los primeros 3 segundos** (relación clara). Me gusta y compartidos por vista casi no se relacionan; comentarios, al revés.
- **Jugar antes del segundo 3.** Los cuatro más vistos (frena, dos autos, pies, karting 2) explican qué hacer y ya se está jugando mientras se explica. Los que pasan de "¿Puedes seguir...?" a "¡YA!" pierden cerca de la mitad; excepción, el auto amarillo. Los de pensar (letras, números, mapache) explican, pero no despegaron.
- **Movimiento en pantalla no es lo mismo que gancho:** los pies casi no se mueven al abrir y retienen más que nadie. Importa que la persona pueda hacer algo.
- **Música famosa, dos parejas del mismo juego:** pies contra frena (can-can) y karting 1 contra karting 2 (Vivaldi). En las dos, la famosa tuvo unas cuatro veces más vistas y unos 5 a 6 segundos más de mirada. También cambiaron otras cosas. Dos autos despegó sin canción famosa: ayuda, no es requisito.
- **Dos tipos de éxito:** pies llega a mucha gente que casi no reacciona y su primer video se apagó en un día; dos autos crece más lento, sigue subiendo y junta muchos más me gusta, guardados y comentarios.
- **YouTube va por otro lado:** ahí manda la primera bolita, simple y sin explicación. Lo que funciona en una red no predice la otra.
