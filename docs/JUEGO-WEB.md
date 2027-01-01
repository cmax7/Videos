# Juegos jugables en internet: punto de partida

Escrito el martes 29 de diciembre de 2026 en la noche. Se trabaja en su propia sesión, aparte de la de los videos. 

**Cómo responderle en esta sesión (jueves 31):** pidió respuestas más breves e intuitivas, con emojis. Pocas líneas, un emoji por tema y una sola pregunta al final.

## Estado (miércoles 30 de diciembre)
El código vive en `web/`. Partió de la web que otra sesión hizo el lunes 28 (artefacto privado "Nejo Shorts", el mismo enlace). 
- **Interfaz rehecha según la imagen de referencia de la persona:** oscura con relieves, naranja encendido, barra flotante con Inicio, Explorar, Retos, Progreso y Perfil, tablero de luces con los puntos y vías del logo al fondo.
- **Ocho juegos:** mapache, bufanda roja, bolita, letra N, baldosas, dos volantes, cartas y erupción. Los tres nuevos: `mapache.js`, `ene.js` y `baldosas.js`.
- Reto diario de tres pruebas y reto de la semana (cambia cada lunes). Todo se guarda solo en el teléfono.
- **De la referencia quedó fuera a propósito:** el sello PRO (no hay versión pagada), la liga con otras personas (requiere servidor) y "Ritmo y coordinación" (sin construir). Los porcentajes se cambiaron por el nivel alcanzado, que es un dato real.
- Objetos 3D: `node web/herramientas/objetos.mjs` (usa el mapache y los juguetes de `juegos/mapache`).
- Pruebas: `node web/herramientas/ver.mjs <carpeta>` y `ver2.mjs`. Con `NODE_PATH=$(npm root -g)`.
- **Falta:** la opinión de la persona en su teléfono, los vasos de agua.
- "Primer paso propuesto" y "nada construido", más abajo, quedaron superados.

## PUBLICADA el miércoles 30 de diciembre, con su sí
**https://juegos.nejoshorts.workers.dev** (Cloudflare, cuenta de la persona, plan gratis, 0 pesos). Vercel gratis no sirve: prohíbe el uso comercial.
- Programa `juegos`, base de datos `nejo` (tablas en `web/servidor/esquema.sql`). Cuenta visitas y partidas sin guardar datos personales.
- **Enlace por video:** `/?v=nombre#juego` (ejemplo `/?v=agua#mapache`): así se sabe qué video trae gente. `v=prueba` son pruebas nuestras: no contarlas.
- **Ver los números:** conector de Cloudflare, consulta a la base `nejo`: `SELECT dia, origen, n FROM llegadas` (personas por día) y `cuenta` (por juego). No copiarlos aquí.
- **Actualizar:** `node web/herramientas/armar.mjs juegos.nejoshorts.workers.dev`, `subir.mjs lista`, abrir la sesión de subida con el conector (`assets-upload-session`, manifiesto en `out/manifiesto.json`), `subir.mjs sube todo <cuenta>` con el permiso temporal en `JWT` y volver a subir `servidor/worker.js` con `_headers`. Después, comprobar la dirección real.
- Sin anuncios. Una dirección propia (tipo nejo.cl) se conecta después si la gente entra.

## Interfaz mezclada (miércoles 30, en vista previa, falta su sí para la página pública)
La persona pidió mezclar la primera interfaz (`nejo-shorts.zip` de su Drive, la del lunes 28: "la encuentro estupenda") con la oscura, **con más de la primera**. No volver a reemplazarla por la oscura.
- **De la primera:** color pleno por juego, mundos que se deslizan, camino de tres paradas, bola que rueda entre las cuatro pestañas, torres de bloques, letra Russo.
- **De la oscura:** mapache y juegos nuevos, luz y relieve, tablero de luces, buscador con todos los juegos, reto de la semana, personaje propio.
- **De la auditoría (`docs/AUDITORIA-WEB.md`):** confeti, chispas, sacudida, puntos que suben, medalla nueva, 3-2-1 y prisa final en la letra N, logo que se dibuja al cargar, entrada en cascada, teléfono acostado y textos vacíos. Efectos en `web/js/efectos.js`.
- **Acabado de los juegos (30 de diciembre, pedido "siguen verdes, un nivel mejor, sin llegar al de los videos"):** fondo 3D sobrio por mundo (`herramientas/mundos.mjs`, vertical y ancho), pingüinos, hoyos, autos, vallas, roca, baldosas y antorchas en 3D (`herramientas/bloques.mjs`), sombras de contacto y luz. El mapache se escurre entre los juguetes con una hoja de cuadros del modelo de los videos (`objetos.mjs hoja`): pasa por TODOS los juguetes para no delatar cuál se lleva, huye con el saco y al final se sorprende o guiña.
- Falta: música, estrellas por nivel, vasos de agua y comprobar la fluidez en un teléfono real.

## Pedidos del miércoles 30 en la noche (hechos, en vista previa)
- **Siempre se puede volver** de "Todos" al juego en grande: flecha arriba, y tocar una tarjeta abre ese mundo. "Jugar" va directo.
- **Cada juego dice qué es y qué ejercita** ("Juego de memoria", más dos habilidades). Campo `ejercita` en `lista.js`.
- **El foco son los retos y desafíos mentales para entrenar la mente:** memoria, atención, rapidez, coordinación y cálculo. En la web SÍ se dice (la regla de no decirlo en pantalla es solo de los videos). Sigue sin prometer salud ni inteligencia.

## Pasada de diseño (miércoles 30, noche; en vista previa)
Pedido: "la pestaña de hoy necesito que la mejores", el volcán "aún está verde", y en las baldosas "no se entiende que es un templo".
- **Causa de fondo:** los fondos eran telones, no lugares con sentido. Cada escena tiene que decir dónde se está y qué pasa, sin leer.
- **Hoy:** cielo con nubes, camino que SUBE por tres pruebas hasta un trofeo, barra de 300 puntos, pruebas que faltan con candado (sin descolorar) y reto de la semana debajo.
- **Volcán:** lava dibujada por cuadro, humo y ciudad; la roca sale del cráter, crece al caer y se parte o estalla.
- **Templo:** columnas, dintel, escalinata y un guardián de piedra cuyos ojos avisan: celeste mira, naranjo te toca, rojo error, verde bien.
- También: sol y grilla de los autos, iglú de los pingüinos, brillo de las cartas.
- Fondo e ídolo: `mundos.mjs hoy|idolo`. Camino: `bloques.mjs pista` (entrega las posiciones de las paradas para `LUGARES`).

## EL CARÁCTER: desafiante, no infantil (30 de diciembre, versión de prueba)
La persona: "la música suena un poco infantil, quiero que sea más seria, más desafiante" y "con esta temática que tenemos ahora, pero un poquito más serio; ahora tiene un tono infantil que no me gusta". Pidió una propuesta de qué significa desafiante. La definición que se probó:
1. **Se siente como una prueba:** un foco sobre el objeto, el resto en sombra, colores hondos (`fondo` en `lista.js`).
2. **Hay algo en juego:** la marca propia a la vista ("Tu marca: nivel 6" y "Superar el nivel 7").
3. **Trata de igual a igual:** botones sobrios con esquinas firmes, frases cortas, casi sin signos de exclamación, sin burbujas ni caritas en los objetos.
- **Ajuste del mismo día:** "ahora está un poquito demasiado apagado, disminúyelo un 30 %". Colores, viñetas y tonos de las escenas volvieron un 30 % hacia la versión anterior. Ese es el punto: hondo, pero con vida.
- **Luces** (pidió revisarlas): el haz lleva bordes blandos por todos lados (`conic-gradient` con máscara, nunca `clip-path`), aclara el suelo donde cae y la sombra va solo donde el objeto toca. Nada hace sombra en el aire.
- La interfaz va en `web/css/reto.css`, aparte, para ajustarla o quitarla sin tocar el resto. No es volver a la interfaz oscura de paneles que rechazó: cada mundo conserva su color y su objeto.
- Música: tono menor, registro grave, motivos cortos que insisten, piano, cuerdas y tambores hondos. Nada de xilófono, marimba, caja de música ni silbidos.

## EL ESTILO de la web (regla de la persona, 30 de diciembre)
"El volcán parece de Play 2. Si ya tenemos un estilo, ¿por qué hacemos cosas que no lo respetan?" El estilo es el de los íconos del menú (ahora con el carácter de arriba) y vale para TODO lo que se vea:
- Volúmenes lisos, redondos y brillantes, como de vinilo. Colores plenos y ricos, con un degradado suave.
- Prohibido: texturas rugosas, ruido, caras facetadas, piedra o madera realista y dibujos planos. La única excepción es el pelaje del mapache.
- Luz cálida desde arriba a la izquierda, contraluz de color y sombra suave.
- **Pero nada caricaturesco** (pedido de la persona, misma noche: "sí, son suaves, redondas y brillantes, pero no tan caricaturescas"): proporciones creíbles, laderas esculpidas, lava que corre por cauces y alumbra la roca, humo y nubes de vapor (no pelotas), tonos profundos y bruma a lo lejos. Nada de tubos pegados, bolitas de adorno ni dientes de dibujo animado.
- **Antes de mostrar una escena nueva:** ponerla al lado de su ícono del menú y de la pestaña Hoy. Si parecen de juegos distintos, no está lista.

## Revisión de detalles (30 de diciembre)
La persona: "si hay errores, como la ciudad y el volcán, donde no se percibe bien o hay glitches, analízalos y corrígelos". Se miró cada escena de cerca en teléfono y pantalla ancha. Corregido:
- **Autos no se podían manejar en la vista previa:** los botones medían 62 px y quedaban arriba. Las pruebas no lo veían porque apretaban por código. Ahora `ver2.mjs` mira qué hay bajo el dedo (autos, pingüinos, baldosas, letras y volcán).
- Edificios de los autos flotando (la imagen traía aire abajo; `sprite(..., recorta)` lo quita) y uno con el techo cortado.
- Volcán: humo cuadrado, puntas de la lava y del cráter, tiras de ventanas entre edificios, roca que parecía un cerebro y letrero que la tapaba al nacer.
- Pingüinos: el hoyo mostraba su fondo por debajo y cortaba al pingüino en línea recta (ahora el borde de adelante es su propia imagen, `hoyo-frente`); puerta del iglú.
- Guirnalda sobre el título, uniones en la repisa, cubo que se salía, planta y libros cortados, panel café de los vasos, "¡YA!" encima del tablero en pantalla ancha.

## Revisión de los ocho juegos (30 de diciembre)
La persona: los iconos de arriba en Retos "me gustaban como estaban antes" (círculos: NO cambiarlos) y "revisa qué necesita mejora de todos los juegos (...) quizás un 25 %, repasando errores y estética". Se jugaron en niveles 2, 3, 4 y 9, ganando y perdiendo.
- **Todos:** los aciertos seguidos se cuentan ("×3") y suben de tono; perder una vida se nota (borde rojo y la vida que salta); el final de derrota se apaga y el de victoria celebra con brasas y oro sin tapar el texto; efectos de sonido más graves.
- **Volcán:** al fallar, la roca cae, golpea la ciudad y deja fuego. Antes quedaba flotando.
- **Letras:** hay que encontrar el 60 % para pasar (antes bastaba una); se oye el tiempo al final.
- **Pingüinos:** dice por qué se pierde ("Se te fue uno", "Ese no era") y marca el hoyo; nieve lenta.
- **Autos:** avisa la estrella perdida; el premio sale sobre el auto y no bajo el dedo.
- **Baldosas:** cuenta los pasos ("3 de 5"). **Cartas:** "Carta 1 de 5". **Mapache:** tres robos desde el nivel 6 y repisa de 3 por 3 con nueve juguetes. **Vasos:** resultado más claro.

## Tonos y volumen (30 de diciembre)
La persona: "demasiado y la música" (se entendió: demasiado fuerte) y "es demasiado claro y brillante la pantalla de inicio, bájale las tonalidades un poco". Cielo de Hoy en azul noche, nubes lila oscuro; camino, meta y botón menos claros. La música bajó a la mitad (`NIVEL` .15). Regla: en los menús, nada blanco ni pastel en superficies grandes; lo más claro es el texto.

## Música y vida (30 de diciembre)
- Una canción por mundo y otra para los menús (`web/herramientas/musica.py`, instrumentos grabados y sala de los videos; `js/base/musica.js` la reproduce sin corte). Parte con el primer toque, baja en pausa y se apaga en Yo > Música. No se puede escuchar desde aquí: se midió volumen, empalme y cambios.
- El personaje saluda en Hoy según la hora, la racha y lo que falta. Nubes que pasan.
- **Lo que falta para que la gente vuelva (propuesto, sin aprobar):** 1) personajes que se desbloquean con puntos (hoy se regalan todos), 2) estrellas por nivel, 3) desafiar a un amigo con el mismo nivel y comparar puntajes, 4) vasos de agua y un juego nuevo cada cierto tiempo.

## Decisiones de la persona (miércoles 30 de diciembre)
1. **Primero, un video largo de YouTube** para probar el formato: juegos y también quiz de cultura general. Plan en `docs/VIDEO-LARGO.md`.
2. **Después, la página propia con nuestros juegos, ANTES de publicar en un portal conocido:** quiere darle la bienvenida a la gente en su propio espacio. Reemplaza el orden de "La idea".
3. Pocos anuncios al comienzo, para probar si funcionan.
4. **Para atraer gente:** videos de juegos con nuestro estilo que al final inviten a seguir jugando. No un video que solo anuncie que existe la página. La forma exacta se conversa.

## Por qué
La persona quiere **ganar dinero** con este contenido ("si no, sería tiempo perdido"). Vender videos a marcas quedó **descartado por la persona**: no volver a proponerlo. El foco es que el dinero venga de la gente que juega.

## La copa y la barra de Hoy (miércoles 30)
La persona: "hay un choque visual entre el trofeo y la barrita de progreso de arriba; debería haber algún tipo de separación o algún tipo de diseño ahí diferente". Causa: la barra era una línea suelta en el cielo, sin cuerpo propio, y la copa y su luz quedaban pegadas o la cruzaban. Ahora es un marcador: placa oscura, puntaje grande y un tramo por prueba, el que toca con borde naranja. La copa queda separada en todos los tamaños y su luz pasa por detrás. El globo del personaje tampoco la pisa en pantallas anchas. Regla: lo informativo va en su placa; los objetos del mundo no la tocan.

**La curva de Hoy (miércoles 30):** "perdió calidad la curva, se nota". Causas: imagen chica para pantallas nítidas, trazado con quiebres leves, costado plano y un filtro de CSS (tono y sombra) sobre algo que se mueve, que puede verse borroso en el teléfono. Ahora mide 1500 px, cada tramo entra y sale de su parada en la misma dirección, tiene canto redondeado, y el tono y la sombra van dentro de las imágenes (`bloques.mjs pista`). Error evitado: una sombra que sobresale de la pantalla ensancha la página y esconde el menú; al revisar, comprobar que `innerHeight` sea el alto real.

## La barra de arriba (miércoles 30)
La persona: "que el título Nejo tuviera la N del logo con la pelotita y ejo escrito al lado; una pestaña que separe la racha, el mapache y el título con el resto; y un poquito más eficiente en tamaño". El nombre es ahora un solo dibujo (`#nejo` en `index.html`): la N de rayas con su pelotita y "ejo" con el mismo trazo; se usa también dentro de los juegos. La única pelotita naranja es la de la N. Barra oscura igual a la del menú de abajo, pegada al borde, de 46 px (antes la franja ocupaba 60), con racha y personaje separados por una línea. El globo del personaje habla dentro de la barra.

**Mismo día, segunda vuelta:** "dale una estética como a los botones de los juegos, esos que me gustaban como estaban antes". Se entendió: los círculos del selector de Retos. La barra pasó de placa oscura a vidrio claro (16 % de blanco) con puntas redondas; la racha en su cápsula de vidrio y el personaje completo en un círculo blanco, como el juego elegido. El globo, blanco. Regla: ese círculo es la forma aprobada para los botones de arriba.

## Revisión de cosas cortadas (miércoles 30)
La persona: "el logo de las cartas en el juego de las cartas está cortado; revisar todo me tomaría mucho tiempo, quiero que revises tú los errores de ese estilo y otros que aparezcan". Se miró todo: 8 juegos por inicio, juego y final, en teléfono normal, chico, acostado y computador, más todas las pestañas y ventanas.
- **Cortado:** N del reverso de las cartas, boca de la máscara del templo, cola del mapache al correr, mapache y pingüino en Tu personaje, título del final con el teléfono acostado, fuego del volcán.
- **Tapado:** el panel de inicio y el del final tapaban cartas, baldosas y la bolita. Ahora su alto real se mide (`--pie` y `--pie-f`) y cada escena se acomoda en lo que queda libre.
- **Mal apoyado:** juguetes bajo el borde de la repisa (tabla `BASE`), hoyos de pingüinos sobre las montañas, valla dibujada detrás del auto que ya la pasó.
- **Desalineado:** nombres del resultado del día, ícono de sonido, letra del signo menos (Russo no trae "−": se usa "–").
Regla: ninguna pieza dentro de un círculo o marco puede tocar su borde, y lo que se muestra detrás de un panel tiene que caber sobre él. Tras tocar una escena, mirar inicio, juego y final en esos cuatro tamaños.

## Que el juego enseñe (miércoles 30)
La persona: "a algunos les falta guiar al jugador con efectos, con palabras remarcadas, con contadores, con efectos de sonido, que sea más didáctico; tiene que sentirse también inmersivo". Hay una sola capa de guía para los ocho (en `kitDe`, `juego.js`):
- `turno('mira' | 'tuya', palabra)`: placa azul con ojo o verde con mano, con su sonido y un borde de luz.
- `decir('texto con *clave*')`: las palabras entre asteriscos van en dorado. Sirve también en las instrucciones.
- `tiempo(ms)`: segundos dentro de la bolita de la barra; los tres últimos laten y suenan. `pasos(total, hechos)`: puntos.
- `apunta`/`senal`: flecha con palabra. `pista(ms, fn)`: ayuda si la persona se queda detenida. Ambas solo en niveles 1 y 2 (`aprende`), salvo al mostrar la respuesta.
- Aciertos con palabra (¡Bien!, ¡Eso!, ¡Genial!) y errores que explican: la cuenta resuelta, la carta, la letra, la bufanda.
- `ambiente(id)` en `sonido.js`: viento, lava, motor, gotas, tictac. Siempre por debajo de la música (medido con la música a .15).
- `truco` por juego: una estrategia al perder, sin prometer resultados.
Regla: un juego nuevo usa estas piezas desde el principio y responde siempre qué hago, cuándo, cuánto falta y cómo lo hice. La flecha nunca puede delatar la respuesta sin querer.

**Segunda vuelta (miércoles 30):** "ahora estamos empezando a parecer realmente juegos; necesito que lo añadas mejor, lo pusiste pero está muy verde" (se entendió: poco integrado y sin terminar; además había mucho color verde). Cambios:
- **El inicio se juega solo:** cada juego tiene `demo()`, que se repite en bucle; una mano 3D (`mano.webp`, `bloques.mjs mano`) toca y `kit.paso(i)` ilumina la instrucción que está pasando. Con "Menos movimiento" queda la foto fija.
- **Colores por mundo:** `--m` (oscuro) y `--a` (acento) según `#juego[data-id]`; los usan la placa, las palabras clave, los carteles, la franja de turno y el borde de luz. Fichas de avance con objetos del mundo (losas, naipes).
- **Franja de turno** que cruza la pantalla, título que entra con rebote, una luz que viaja del acierto al marcador.
- **Sonido con cuerpo:** todo pasa por `mesa()` (sala y compresor) y hay golpes de material: naipe, piedra, roca, madera, nieve.
- **Error grave que se escapó:** en `#como` cada `li` es una grilla y las palabras con `<mark>` caían una por línea. Va todo dentro de un `<span>`. Regla: después de cualquier cambio de texto, mirar también el INICIO de los ocho juegos, no solo la partida.

## Cómo hablan los textos (miércoles 30)
La persona: "hay cosas que pueden decirse de otras maneras, como los botones de superar el nivel 1. ¿Por qué? Jugar el nivel 1, que sea más normal"; y le causa duda el nombre "Bufanda roja". Regla: palabras de todos los días. Se dice **jugar**, **ganar**, **vidas**, **récord**, **juego** (cada uno de los ocho) y **reto** solo para el de hoy y el de la semana. No se dice superar, enfrentar, marca, prueba, fallos, impactos ni aflojar. Botones: "Jugar nivel 3", "Siguiente nivel", "Jugar otra vez". Nombres aprobados por la persona: El mapache ladrón, Atrapa al pingüino, ¿Dónde está la bolita?, La letra intrusa, El camino del templo, Dos autos a la vez, Cartas ocultas y Volcán de números. La pestaña "Retos" ahora es "Juegos" (la dirección sigue siendo `#retos`; `#juegos` también sirve).

## Auditoría completa (jueves 31)
Pidió: "¿Estás segura que solamente son esos o queda más por hacer? Haz una auditoría completa". Lighthouse en teléfono simulado: rendimiento 95, accesibilidad, buenas prácticas y buscadores 100. Sin textos que se salgan en 320, 360, 390, acostado y computador; ocho juegos ganados en nivel 25; dos vueltas de entrar, pausar, girar y salir sin errores ni memoria acumulada; "Menos movimiento" respeta la guía sin animación.
Corregido: mensaje de compartir con doble puntuación, imagen de compartir con el logo antiguo (`compartir.jpg`), botón Jugar del catálogo con poco contraste, avisos que quedaban abiertos al salir, mapache de 175 KB cargado para un círculo de 38 px (ahora `mapache-m.webp`), descripciones que olvidaban rapidez o cálculo.
Falta y solo se puede ver con personas: fluidez y sonido en un teléfono real, y si la dificultad es justa.

## Etapa 1: estrellas y premios (jueves 31)
La persona aprobó completar la página en cuatro etapas: (1) estrellas por nivel, personajes que se ganan y nivel especial cada cinco; (2) desafiar a alguien con el mismo nivel; (3) más juegos; (4) bienvenida y pocos anuncios. "Sí, parte con las estrellas y premios".
Hecho:
- **Estrellas** (`brillo()` en `juego.js`): en pingüinos, letras, autos y volcán, 3 sin perder vidas y una menos por cada vida; en los de memoria y vasos, según el promedio de respuesta (`ritmo: [para 3, para 2]` en segundos, en `lista.js`; son un cálculo mío, falta probarlos con personas). No se cuentan en el reto de hoy ni en el de la semana. Un nivel ganado antes de existir las estrellas vale una.
- **Personajes con puntos** (`PERSONAJES` en `lista.js`): 0, 100, 250, 450, 700, 1000, 1500 y 2500. Cada estrella extra vale 10 puntos y cada nivel especial suma 30 más.
- **Nivel especial cada cinco** (`preparar(n, azar, especial)`): doble robo, pingüino dorado, a oscuras, dos intrusas, tres caminos, lluvia de estrellas, baraja loca y roca gigante.
- Tres medallas nuevas: Brillante, Ocho dorados y Cielo lleno.

**La barra de Hoy (jueves 31):** "está mal planteada: si fallo uno sale una barra media, si juego otro más adelante sale completa". Causa: tres tramos separados, uno por juego, mezclaban avance con puntaje. Ahora es una sola barra continua de 0 a 300 que siempre crece, con una estrella en 100, otra en 200 y el trofeo en 300; lo de cada juego ya lo muestra el camino. Placa de vidrio como la barra de arriba. Regla: una barra muestra una sola cosa y nunca deja huecos a medias.
**Segunda vuelta:** "no me gustó, tampoco se entiende; las estrellas, el progreso, está raro". Se sacó la barra: repetía lo que ya mostraba el camino. Ahora el camino mismo se ilumina en dorado (`pista-oro.webp`, recortada hasta la parada que toca), la Meta muestra el total y una frase dice cuántos juegos quedan. Regla: antes de mejorar un indicador, preguntar si hace falta.

## Etapa 2: desafiar a alguien (jueves 31)
"Sí, sigue con la etapa 2". Enlace `#desafio-<juego>-<nivel>-<semilla>-<resultado>-<personaje>`: sin nombres ni servidor. Toda partida libre nace de una semilla (`act.semilla`), así que se puede repetir igual; comprobado en los ocho. En pingüinos los colores y tiempos son iguales, pero el hoyo puede cambiar según cuáles estén libres.
- Resultado de 0 a 1000 (`resultado()`): ganar vale 600 y el resto sale de vidas y rapidez (`medio` por juego en `lista.js`). En autos solo cuentan las vidas, así que puede haber empates.
- El botón aparece solo si se ganó. Ganar un desafío da 50 puntos una vez; se puede devolver. No suma niveles ni estrellas.
- En la vista previa de claude.ai el enlace no le sirve a otra persona: ahí el botón abre el desafío como lo vería quien lo recibe (en local, `?vista`).
- Medallas nuevas: Desafiante, Invencible y Nivel 20.

## Etapa 3 y más: seis mejoras (jueves 31)
La persona, sobre la lista de siete ideas: "añade todos esos cambios, los 7 puntos que me propusiste, excepto el 3". Son: (1) bienvenida para quien llega por primera vez; (2) ranking semanal con apodo; (4) juego nuevo "¿Qué vaso se llena primero?"; (5) tu evolución; (6) gorros, colores y fondos que se ganan con puntos; (7) bufandas que se distinguen sin depender del color. Queda fuera "El juego del video".
Hecho (en la vista previa, falta publicar):
- **¿Qué vaso se llena primero?** (`agua.js`, `agua-logica.js`): redes hechas al azar que nunca se atraviesan sin querer; el agua se calcula de verdad y el ganador siempre llega con ventaja clara. Tapones desde el nivel 1, vasos con salida desde el 4 y cañerías que se cruzan desde el 6. Nivel especial: elegir el primero y el segundo. Suma la habilidad **Lógica** al reto de hoy. Al fallar se dice por qué.
- **Bienvenida** (`bienvenida.js`): solo en la primera visita a Hoy; quien llega por un enlace a un juego o desafío entra directo. Se juega antes de leer. Se puede ver otra vez desde Yo o en `#bienvenida`.
- **Ranking semanal** (`ranking.js`, `worker.js`, tabla `ranking`): suma los puntos del reto de cada día, porque es igual para todo el mundo. Voluntario. El apodo se arma con dos palabras de una lista y un número: nadie puede escribir insultos ni datos personales. Tope de puntos por día, freno a robots, salir borra al instante. En la vista previa muestra un ejemplo y lo dice. Se prueba con `herramientas/ver-ranking.mjs`. **Al publicar hay que correr antes `servidor/esquema.sql`** en la base.
- **Tu evolución** (`evolucion.js`): esta semana contra la anterior, solo con datos del teléfono (se guardan ocho semanas).
- **Gorros y fondos** (`figura.js`): se ganan con puntos, no se gastan. Aparecen en el círculo, los desafíos y el ranking. El orden de las listas no se cambia: su posición viaja en los enlaces.
- **Bufandas:** roja lisa, azul de puntos, amarilla a rayas.

## Ranking en su pestaña y puntos con valor (jueves 31)
La persona: "quiero que el ranking sea una pestaña aparte; que se les dé valor a los puntos en los logros; más fotos de perfil de cosas más serias, no tan infantiles, ¿recuerdas?; más recompensas; y una segunda pulida a la nueva pestaña del ranking, sigue siendo muy simple". Causa de fondo: los puntos eran un número sin consecuencia y el armario repetía el tono de juguetería que ya había pedido evitar.
Hecho (vista previa, falta publicar):
- **Ranking** es la tercera pestaña de cinco. Tarjeta propia (lugar, cuánto subió o bajó, a quién se alcanza y puntos de cada día), podio en 3D, semana pasada y premios. Quedar entre los diez primeros da de 50 a 300 puntos, que se cobran una sola vez al volver.
- **Rangos** (`RANGOS`): Bronce, Plata, Oro, Platino, Diamante, Maestría y Leyenda. Cada uno trae su marco. En Logros: rango, cuánto falta, tira de premios que se usan ahí mismo y cómo se ganan los puntos. Las medallas ahora dan puntos (`vale` en `progreso.js`).
- **Ocho personajes sobrios** (`s-*`): lobo, piloto, ajedrez, astronauta, planeta, espartano, samurái y diamante. No llevan gorro. Fondos carbono, acero, rubí y neón.
- Son 36 premios. Las posiciones viajan en base 36 en los enlaces de desafío: agregar siempre al final de cada lista. Si se agranda una lista, subir también el tope en `worker.js`.

## Fotos de perfil esculpidas de nuevo (jueves 31)
La persona: "está muy poco pulido el diseño de los nuevos aspectos del perfil. Las fotos de perfiles están con errores, tienen formas mal hechas, están muy verdes todavía". Causa de fondo: estaban armadas juntando esferas, placas y tubos sueltos; se veían las uniones y no se parecían al objeto real.
La persona pidió después no usar otro programa: "simplemente una segunda vuelta, dándoles una subida de calidad, igual que hiciste con los pingüinos y el mapache". Se hizo con la misma escena, luces y materiales de siempre.
Hecho (vista previa, falta publicar):
- `herramientas/serios.js`: los ocho personajes sobrios, cada uno modelado como una sola superficie (sin partes pegadas) y con pelo en el lobo, la cresta y el bigote. `bloques.mjs s-lobo` los retrata.
- Insignias de rango con escudo de doble canto, alas de plumas, gema, laurel y corona; gorro de lana tejido.
- Marcos con brillo y sombra; lo bloqueado se ve apagado, no como mancha negra; ficha del personaje con nombre, rango, puntos y premios.
- Para la próxima: mirar cada objeto en grande y también a 76 px antes de mostrarlo; si se notan las piezas, no está listo.

## Perfiles: diseño limpio, no realista (jueves 31)
La persona: "aún no, siguen muy verdes. No quiero que sean más realistas, sí más coherentes: un lobo no tiene esa cara. Un diseño atractivo y coherente, sin fallos. Si quieres, busca referencias 2D de todos". Causa de fondo: se confundió calidad con realismo; faltaba partir de la silueta y las proporciones que hacen reconocible a cada uno.
Hecho (vista previa, falta publicar):
- `herramientas/perfiles.mjs`: los ocho sobrios (`s-*`) y los seis de siempre (`a-*`: oso, pato, hongo, robot, cohete y corona) dibujados con un solo estilo, simétricos y con el volumen suave del pingüino. Reemplaza a `serios.js`, que se borró. Los `j-*` siguen siendo los objetos del juego del mapache.
- Las referencias (colecciones de iconos con licencia libre) sirvieron para mirar proporciones; los dibujos son propios.
- Regla: en un personaje primero la silueta y las proporciones, con una referencia al lado; el detalle al final. Realista no es lo mismo que bien hecho.

## Perfiles: 3D con cantos firmes (jueves 31)
La persona: "mejoraron, sobre todo el casco de gladiador, pero quedó un estilo muy redondeado, muy infantil, como que le bajó la calidad. Mezcla las referencias que viste con el estilo anterior: tiene que ser en 3D, pero antes había fallos de coherencia". Causa de fondo: la silueta correcta venía de las referencias y la calidad del 3D; hacían falta las dos a la vez, y planos con aristas en vez de bordes inflados.
Hecho (vista previa, falta publicar): los 14 personajes (todos menos mapache y pingüino) en `herramientas/serios.js`, se retratan con `bloques.mjs s-lobo a-oso`. El lobo y el oso son caras de planos con canto recto (`placa` sobre una forma); el pato pasó a ser un ánade real. `perfiles.mjs` (los dibujos 2D) se borró. Regla: silueta de referencia + 3D + aristas firmes + mirada seria; evitar lo inflado.

## Errores de forma en el hongo y el pato (jueves 31)
La persona: "ahora están mucho mejor. Siguen habiendo errores, como en el hongo y el pato con el pico". Causa: eran piezas pegadas. El hongo tenía puntos como tuercas, láminas que sobresalían y un anillo como ala de sombrero; el pico era una pieza aparte, quebrada y con la punta cortada. Ahora cada uno es una sola superficie (`une`) y los colores se pintan encima. También: nariz y frente del lobo, crin del caballo y anillo del planeta, que se cortaba.
Regla: lo que en la realidad nace del cuerpo (pico, manchas, orejas) se funde con él; nunca se apoya encima. Mirar cada uno a 800 px antes de entregarlo.

## Misma revisión al resto de los personajes (jueves 31)
La persona: "ese tipo de errores y el cambio que les aplicaste, quiero que se los apliques al resto". Se miraron los nueve que faltaban en grande y se corrigió lo que se veía pegado o suelto: oso (boca, mejillas y pupilas), casco de moto (parche del mentón), astronauta (mangueras conectadas y focos con aro), robot (ojos de una sola forma), gladiador (entrecejo y nariz), cohete (aletas que nacen del cuerpo), samurái (máscara con hueco para los ojos y bigote labrado), corona (gemas engastadas) y diamante (sin líneas dobles).

## Casco de moto deportivo (jueves 31)
La persona pidió el casco "más puntiagudo, más dinámico, pero dame solamente una muestra" y mandó dos capturas de cascos deportivos reales como referencia perfecta: cúpula alta, visor grande con perilla, toma de aire arriba, mentón en punta y alerón atrás. Se modeló en `S.piloto` (`serios.js`) con colores propios y la N de Nejo, sin marcas ajenas. Segunda muestra: "el mentón es muy largo, más corto; el alerón de atrás, más pequeño" (hecho). Aprobado: "sí, pon este casco en el perfil". Ya está en la vista previa; falta publicar.

## Bloqueados, marcos, deslizar y vista previa (jueves 31)
La persona: (1) bloqueados, de más caro a más barato: casco de moto, gladiador, planeta, diamante, corona, robot, astronauta y samurái (primero dijo "el robot no", pero después lo puso en la lista: "esos serán los bloqueados"); el resto queda libre. (2) Que encajen mejor en la foto: cerca de 15 % más chicos y con una sombra pequeña. (3) Pestañas que se deslizan con el dedo hacia el lado y hacia arriba, como en Clash Royale; donde ya no hay más, un pequeño estirón que vuelve. (4) Segunda pasada a los marcos y más marcos, espectaculares, en tonos serios. (5) Lo bloqueado se puede probar: ver cómo quedaría en el perfil antes de ganarlo.
Hecho (vista previa, falta publicar):
- Precios: samurái 300, astronauta 800, robot 1400, corona 2200, diamante 3200, planeta 4200, gladiador 5800 y casco de piloto 7500. Los otros ocho, libres.
- `herramientas/marcos.js`: los siete marcos de rango rehechos en 3D y ocho nuevos (`m-*`: carbono, titanio, circuito, hierro, obsidiana, real, dragón y eclipse). En el círculo de arriba se usa un anillo de color (`--ma`), porque ahí no cabe el detalle. El servidor acepta marcos hasta la posición 15.
- `bloques.mjs` deja los retratos (`s-*`, `a-*`) con aire alrededor y sombra dentro de la imagen. Mapache y pingüino tienen su copia `a-*`.
- `js/deslizar.js`: la página sigue al dedo; en Juegos primero se pasan los juegos y recién en el primero o el último se cambia de pestaña. Las tiras que se deslizan solas (premios, filtros) no cambian de pestaña. Con "menos movimiento" cambia sin animar.
- Tocar algo bloqueado lo prueba en "Tu personaje", en una fila del ranking y en el círculo. No se guarda.

## Fluidez al deslizar (jueves 31)
La persona: el robot queda bloqueado. "Optimiza un poco más la interfaz: al deslizar hay momentos en que se ven saltos de frames, y en las pelotitas de los iconos de los juegos se cambia y parpadea la luz del anterior. Y otros posibles fallos de la pulida".
Medido con el procesador 4 veces más lento (peor cuadro, antes → ahora): Hoy a Juegos 200 → 33 a 100 ms; entre juegos 133-150 → 50 a 100 ms; la luz de los iconos cambiaba hasta 10 veces por gesto y ahora 1. En reposo, 60 recálculos por segundo → 0 en Hoy, Juegos, Ranking y Yo. Hecho (vista previa, falta publicar):
- Un solo disco de luz que se desliza bajo los iconos. Los fondos de los juegos son dos capas que se funden.
- `--fondo` no se hereda (`@property`): cambiarlo recalculaba más de 2.000 elementos. No poner `--tinta` si ya es blanco.
- Las pestañas vecinas se pintan en un rato libre y quedan fuera de la pantalla con sus animaciones en pausa (`alistar`). Se repintan solo si algo cambió (`sello`).
- Las animaciones que no paran se hacen con `transform` u `opacity`, nunca con `left`.
- Error cometido: una regla nueva para `.ver` tapó los botones del juego de autos. Las reglas nuevas van con el nombre de su sección delante (`#selector .ver`), y `ver2.mjs` se corre siempre antes de entregar.

## Tu progreso con vida (jueves 31)
La persona: "todavía salta un poquito, pero solo un poco. Ahora enfócate en Tu progreso: me gusta el diseño y cómo se presenta, pero es solo información; no tiene atractivo visual ni interactividad".
Hecho en `js/progreso-vivo.js` (vista previa, falta publicar), con el mismo diseño:
- **Torres:** se recorren con el dedo; la elegida crece, muestra el bloque que falta y abre su ficha con los niveles, sus estrellas, la próxima meta y el botón de jugar ese nivel. Tocarla de nuevo la hace sonar bloque por bloque. Al llegar a la pestaña, una ola las recorre.
- **Rueda de habilidades:** hexágono que se gira desde los iconos; la que queda arriba se explica y lleva a las torres que la entrenan. La lista de barras sigue y está unida a la rueda.
- **Evolución:** gráfico de ocho semanas que se recorre con el dedo; se cambia tocando días, partidas, puntos o un juego. Si no hay datos, no aparece.
- Lo que se mueve hacia el lado dentro de la página lleva `data-propio`, para que no cambie de pestaña. Los iconos de la rueda no mueven la página (`touch-action:none`); el centro sí.
- Deslizar: las pestañas vecinas esperan justo al lado y ya dibujadas, no lejos de la pantalla.

## Gorros con pose, diseños y puntaje mental (jueves 31)
La persona: "me encanta, me sorprendes cada vez más". Lo que falta: (1) más gorros, y que los personajes tengan una pose, no exagerada, al ponérselos ("que no solamente sea un gorro y ya"); (2) los que no pueden usar gorro (corona, diamante, etc.) necesitan otro accesorio o diseño propio; (3) en Tu evolución, un medidor de cuánto hemos mejorado: "ese es mi punto referente para crear esta aplicación: entrenar la mente y darle un puntaje a qué tanto puedes llegar a entrenar tu mente, cómo va aumentando tu nivel".
Hecho (vista previa, falta publicar):
- **Gorros con pose** (`herramientas/gorros.js`, retratos `h-<personaje>-<gorro>`): 10 gorros para mapache, pingüino, oso, lobo, pato, hongo, caballo y robot. El gorro está puesto en la escena 3D y cada uno trae una actitud (`POSE`): saluda con la gorra de capitán, guiña con el de vaquero, se inclina con el de copa. Nuevos: detective, vaquero, capitán, birrete y pirata.
- **Diseños** (`d-<personaje>-<diseño>`): 10 acabados para los que no llevan gorro (cohete, corona, casco de piloto, astronauta, planeta, gladiador, samurái y diamante): cromo, cobre, esmeralda, oro, galaxia, carbono, hielo, rubí, neón y lava. Ocupan el mismo lugar y precio que los gorros (`DISENOS` va en el mismo orden que `GORROS`): un premio sirve para todos, y en el enlace o el ranking sigue viajando un solo número. El servidor acepta hasta el 10.
- **Puntaje mental** (`js/base/mente.js`), de 0 a 1000: promedio de las seis habilidades. Cada juego vale 100: 60 por nivel, 20 por estrellas, 10 por aciertos y 10 por rapidez frente a la primera semana. Ocho etapas, de Primeros pasos a Leyenda. Muestra cuánto subió desde el primer día medido y en la semana, qué juego conviene ahora, y al terminar una partida cuánto subió. Se guarda uno por semana (`datos.mente`). Dice siempre que mide el avance en estos juegos y que no es un test de inteligencia.
- Error repetido dos veces: un comentario `//` metido en medio de una línea larga anula el resto. En estos archivos, los comentarios van en su propia línea.

### Pisos con premio y Juegos sin saltos (pedido de la persona)
"¿Cuál es la finalidad de los bloques? Me gusta cómo se ven y es algo atractivo, pero ¿cuál es su finalidad?" Se le propuso: cada 5 bloques, un piso y un cofre con puntos; la torre cambia de material; premio mayor si todas llegan al mismo piso. "Perfecto. Aplica esos cambios. Además, al momento de deslizar en el apartado de juegos, se sigue viendo un poco los saltos de frames."
Hecho (vista previa, falta publicar):
- **Torres:** un nivel es una placa; cinco placas miden lo mismo que un piso (`piso-*`), así la torre nunca se achica. Piedra, bronce, plata, oro y cristal (del 5 en adelante). Se dibujan hasta 5 pisos: los de arriba.
- **Cofres** (`cofre-*`): uno por piso (40, 60, 80, 100 y 150 puntos) y el real cuando todas las torres llegan al mismo piso (300, 400, 500, 600 y 800). Los puntos se suman al abrirlo. Se guarda en `datos.cofres` hasta qué piso se abrió; lo ya ganado antes también tiene su cofre. Aviso con número en la pestaña Yo y al terminar la partida.
- **Saltos en Juegos, causa:** `--d` cambiaba en cada cuadro y obligaba a recalcular dos mundos enteros; el rayo de luz (degradado con máscara) y los dibujos girados se pintaban de nuevo cada vez; y al pasar la mitad se creaban capas y se descargaba el juego. **Arreglo:** todo va en capas propias atadas al deslizamiento por el navegador (`view-timeline` y `ScrollTimeline`), con respaldo a mano solo con `transform`; el rayo es una imagen (`img/haz.webp`); lo demás espera a que se quede quieto (`posar`). En el simulador, con el procesador 4 veces más lento, 10 pasadas: de 58 cuadros de más de 34 ms a 2. Falta confirmarlo en su teléfono.
- **Regla:** nada que se mueva con el dedo cambia variables de CSS ni clases por cuadro.

## La idea
Hoy el video se mira y se acaba. Que se pueda **jugar en el teléfono**, con niveles que no terminan:
1. **Portales de juegos** (CrazyGames, Poki y parecidos): ya tienen público, ponen los anuncios y pagan una parte.
2. **Página propia**, enlazada desde el perfil. El final del video puede invitar: "¿Quieres el nivel 4? Está en mi perfil".
3. **Si la gente vuelve:** anuncios propios o versión pagada.

## Primer paso propuesto (falta que la persona lo confirme)
Versión jugable de "¿Qué vaso se llena primero?" para probarla en su teléfono. Si engancha, se prepara para un portal; si no, se cambia de juego.

## Qué ya existe y sirve (`juegos/agua/`)
- `plan.mjs`: las redes de cañerías (`NIVELES`) y el cálculo del agua: a qué hora llega a cada tubo y qué vaso gana. No depende del video.
- `check.mjs`: simula el agua por separado y confirma la respuesta. Sirve para validar niveles generados solos.
- `scene.mjs` y `materiales.mjs`: el mundo en three.js (vidrio, bronce, agua, cal).

## Qué falta
- Tocar para elegir, puntaje, vidas o racha, reintentar y guardar el récord.
- Generador de niveles con dificultad creciente y una sola respuesta clara.
- Aligerar la escena: en el video cada cuadro tarda cerca de un segundo sin tarjeta gráfica; en un teléfono tiene que moverse fluido.
- Sonido en vivo y que cargue rápido.

## Datos por confirmar en la fuente oficial antes de decidir
- Condiciones y reparto actuales de cada portal. En guías de terceros: Poki, 50 % de lo que trae el portal y 100 % de lo que traemos nosotros, y prefiere exclusividad; CrazyGames paga cada mes desde 100 euros de saldo. La mayoría de los juegos gana poco (50 a 1.500 dólares al mes, casi siempre cerca del mínimo).
- Si un portal exige exclusividad, eso choca con tener el mismo juego en la página propia: resolverlo antes de publicar.
- Requisitos de los anuncios de Google para una página de juegos.

## Límites
- No prometer ingresos. No sabemos cuánta gente pasa del video al juego: hay que medirlo.
- Publicar en internet, crear cuentas, aceptar condiciones o gastar dinero requiere un sí explícito en el chat. Las cuentas y los cobros los maneja la persona.
- Sin promesas de salud ni de coeficiente intelectual. El repositorio es público: ni claves ni estadísticas.

### Ranking, segunda vuelta (pedido de la persona)
Los saltos en Juegos quedaron confirmados como resueltos en su teléfono ("Ahora muy bien, ya no salta"). "Otro cambio que quiero hacerle es a la pestaña de ranking. Necesita mejorar. Ahora mismo está bien, pero yo la considero que está verde."
Hecho (vista previa, falta publicar):
- **Diagnóstico:** lo primero era un formulario, el podio quedaba escondido, los premios casi no se veían y la lista no reaccionaba.
- **Podio arriba**, con los cofres de cada lugar (+300, +200, +100). Si falta gente, "Lugar libre": así serán los primeros días.
- **Tu carrera:** lugar, cuánto se subió, quién va justo delante y quién viene detrás en una pista, y hasta qué lugar alcanza lo que queda por ganar hoy (si los demás no suman). El servidor ahora entrega `detras`.
- **Barra fija** con el lugar propio cuando la tarjeta queda arriba. **Lista:** zona de premio (4 a 10), flechas frente a la última visita de un día anterior (`datos.rkFoto`, solo en el teléfono) y ficha para compararse al tocar a alguien.
- **Sin participar:** dice en qué lugar se entraría con los puntos ya ganados. **El premio semanal** espera en un cofre y se cobra al abrirlo.
- `.sube` y `.baja` son nombres viejos con fondo verde: las flechas usan `mv-s` y `mv-b`.

### Publicación (la persona, después del ranking)
"Publica esta versión por el momento. Me gusta, le vamos a seguir cambiando cosas, pero después." Quiere mostrarla a gente que conoce para recibir comentarios.
Hecho el jueves 31: publicada con su sí en juegos.nejoshorts.workers.dev. Los 355 archivos comprobados uno por uno, ranking probado y sin filas de prueba. **Para la próxima:** `MARCA=algo-nuevo` delante de `subir.mjs`; `corta` da la lista breve y su suma, y del otro lado cada código es sha256(MARCA + ruta). Enlace para conocidos: `/?v=amigos` (se cuenta aparte). Falta: reunir los comentarios y ordenarlos.

### Comentarios de conocidos
- Una amiga: los personajes tienen "mucha apariencia de IA". Lectura nuestra (sin más detalle de ella): mezclan estilos (pelo, caras planas, liso brillante), todo brilla igual, sin rasgos propios, temas muy vistos y demasiados adornos. La persona pidió una **muestra con mapache, lobo y pato en un solo estilo propio** antes de tocar el resto. No cambiar la página todavía.
Muestra hecha (`herramientas/estilo.js`, retratos `n-*`; `SALIDA=carpeta` en `bloques.mjs` para no dejarlos en la web). Reglas del estilo: planchas mate con canto recto, contorno marino, el mismo ojo con párpado grueso, crema + marino + naranja y un color por personaje, tres líneas del logo con la pelotita en el cuello, y un rasgo propio (mapache: ceja alzada y llave de aro; lobo: oreja mordida, cicatriz y colmillo; pato: párpados caídos y copete). Falta su opinión antes de aplicarlo al resto.
- Sobre la muestra: "Me interesa el concepto, me gusta la verdad, pero el diseño está muy verde, ¿no? Tienen mucho por mejorar." → segunda vuelta a los mismos tres antes de tocar el resto.
Segunda vuelta (`estilo.js` rehecho): de planchas en relieve a **cabezas esculpidas en planos firmes** (`talla`: muchos planos que se cortan), con la cara **dibujada en un lienzo y proyectada** de frente, y contorno de tinta (el mismo volumen agrandado, visto por dentro). Ropa propia de cada uno y la chapa con la N de verdad en todos. Las tres líneas en la ropa se sacaron: recuerdan a una marca deportiva. Mapache con polerón y la llave entre los dientes; lobo con chaqueta de chiporro, cicatriz, oreja mordida y colmillo; pato con chaqueta y corbatín.
- Sobre la segunda vuelta: "creo que es para peor. Antes, como calcomanías, estaban bien. Bastaba con darles un poco de profundidad. (...) mi problema es la anatomía, la forma, el diseño. Es como si fueran piezas pegadas. No es un diseño correcto ni audaz, ni se identifica fácilmente como un mapache o un lobo. El pato sí." → volver a las planchas, con poca profundidad, y rehacer el DIBUJO: animal entero, anatomía real, primero en plano.
Tercera vuelta: el dibujo manda. `dibujos.js` tiene cada animal en plano (una sola silueta; manchas que siguen la anatomía: el blanco del mapache une ceja, mejilla y hocico, y el antifaz nace en el tabique; en el lobo la frente y el tabique son una punta hasta la nariz, y la melena abre hacia atrás). `estilo.js` lo vuelve planchas mate con poco relieve. Prueba antes del 3D: que se reconozca solo por la silueta y a 45 px. La segunda vuelta (cabezas esculpidas) quedó en el historial de git.
- Sobre la tercera vuelta: "No, aún no." Mandó dos capturas de referencia (emblemas de cabeza de mapache y de lobo, de bancos de imágenes): "son la referencia visual de cómo quiero la apariencia. Obviamente no calcado, adaptado al estilo de la calcomanía en 3D de la primera muestra. Y la del pato quiero que la rehagas con la base de las referencias." Lectura: solo la cabeza, masa oscura dominante, mechones curvos y afilados en el borde, marcas en negativo, ojos angostos y fieros. Dibujo propio: las imágenes tienen derechos.
Cuarta vuelta (`dibujos.js`): emblemas propios con ese lenguaje. Herramientas: `T` hace un mechón (convexo por fuera, cóncavo por dentro), `pelo` un zarpazo, `dentro` + `margen` recortan las manchas dejando el borde oscuro. Falta su opinión.
- Sobre la cuarta vuelta: "Casi. Están muy achatados. Y demasiado agresivos. No quiero que sean tan redondos. Deben tener perfiles más definidos." → proporción más alta, más volumen en planos, líneas rectas con esquinas, boca cerrada y mirada segura.
Quinta vuelta: todo con rectas y esquinas vivas (`estilo.js` usa los vértices exactos si el trazo no tiene curvas), relieve en planos, boca cerrada. Ojo: el mapache se reconoce por lo ancho de las mejillas; al alargarlo parecía oso.
- Sobre la quinta vuelta: "Siguen habiendo cosas que están mal. La dirección de los ojos, las proporciones, las caras tienen muchos fallos." Medido contra sus referencias: ojos el doble de grandes y muy separados, nariz del lobo grande, pico más ancho que la cabeza, pupilas hacia afuera y brillo en espejo. → redibujar por medidas.
Sexta vuelta, por medidas: ojo 10 a 13 % del ancho y a 0,3 del centro, nariz 15 a 18 %, pico 62 % de la cabeza; iris de color que llena el ojo (los animales casi no muestran blanco), pupilas centradas, brillo del mismo lado en los dos ojos, boca corta pegada a la nariz y mandíbula angosta; cámara casi de frente para no deformar. Guardado como regla en `dibujos.js`.
- Sobre la sexta vuelta: "Ahora están mucho mejor, solamente que los ojos los sigo viendo raros. ¿Serán muy humanos?" → comparar formas de ojo antes de elegir.
Se compararon tres ojos: A almendrado (humano: dos esquinas, pliegue de párpado e iris a ambos lados), B liso como las referencias y C de animal (párpado recto, pupila redonda grande). `OJO=liso|pupila` en `bloques.mjs`. Recomendada: C. Falta que elija.
- Ojos: "Me gustan más los de la B (lisos), pero aún le falta un pulido más, como que sean más naturales." → liso, con lagrimal, párpado arqueado con grosor y sombra, tono en dos partes y forma propia de cada animal.
Ojos pulidos (`ojo` en `dibujos.js`): liso, más redondo y corto, con punta solo hacia la nariz (las dos puntas lo hacen humano); cuenca oscura, sombra del párpado arriba, borde húmedo abajo y párpado con grosor. En el ave, casi un círculo. Falta su opinión.
- **ESTILO APROBADO** (ojos pulidos): "Mucho mejor. Listo. Perfecto. Eso era la que buscábamos." Es el de `dibujos.js` + `estilo.js`. Siguen oso, pingüino y caballo como muestra, sin tocar la página.
Hechos oso, pingüino y caballo en el estilo aprobado (`MIRADA` y `AVE` son los ojos reutilizables; `corre` los ubica). Falta su opinión. Después: objetos y cascos, gorros o variantes de color, y recién ahí la página.
- Mezcla aprobada ("Sí, haz la mezcla que me propones"): hongo, cohete, corona, diamante y planeta se cambian por zorro, búho, león, tigre y puma; robot, astronauta, samurái, gladiador y casco de moto pasan al estilo. Primero como muestra.
Hechos los 16. Aprendizajes: las aletas arriba de un casco se leen como orejas y una pieza clara en el mentón, como boca; los cascos llevan los mismos ojos adentro para ser de la familia; el samurái es media máscara de armadura, no una cara con bigote. Falta su opinión y pasarlos a la página (con gorros → variantes de color por definir).
- Sobre los 16: "El de la moto no me convence mucho, ni el gladiador. El astronauta debería ser más redondeado y no tener ojos. El robot, unos ojos tecnológicos. El de la moto, el de antes, la misma silueta, con una capa de este estilo arriba. El gladiador podría ser lo mismo, pero le falta ser más agresivo, puntiagudo."
Rehechos: casco de moto calcado de su retrato anterior (`calco`), gladiador con alas, mechones y puntas, astronauta redondo sin ojos (la Tierra reflejada en el visor) y robot con ojos de pantalla. Falta su opinión.
- **Los 16 aprobados:** "Me gustan. No hay que ajustar nada más." → pasarlos a la vista previa con 10 variantes de color en vez de gorros, sin que nadie pierda lo desbloqueado. La pública no se toca hasta "Publica esta versión".
Hecho: los 16 en la página (`n-<arte>.webp` y `n-<arte>-<color>.webp`, 176 retratos). **Nadie pierde nada:** `PERSONAJES` y `COLORES` conservan el texto que quedó guardado en los teléfonos y el orden; solo cambia el dibujo (hongo → zorro, cohete → búho, corona → león, diamante → tigre, planeta → puma; cada gorro → un color, mismo precio). Los colores salen de `VARIANTES` en `estilo.js`: una rampa según la luz de cada plancha, con el contorno igual y ojos propios. El fondo de partida ahora es el color de cada personaje. Se borraron los retratos y el código de los personajes, gorros y diseños anteriores (siguen en el historial).
Para rehacer uno: `node web/herramientas/bloques.mjs n-lobo n-lobo-oro ...`

### Premios y personalización (pedido de la persona)
"La sección de tus premios está mal. Esa donde aparecen todas las recompensas está (...) muy mal ejecutada. Y debería ser de más fácil acceso entrar a la personalización del avatar. Arriba, en la pelotita del personaje, debería enviarte a la sección de personalización."
"Además, los premios están malos. (...) pueden ser mejores. Quizás con detalles, como partículas en la imagen o neones pequeños a los lados o fondos 3D. Eso sí son premios buenos. (...) Y tienes que mejorar también el sistema de obtención de recompensas para que sea más intuitivo, más eficiente."
Plan: fondos 3D, efectos (partículas y neones), camino de premios con rareza y reclamar, página propia para personalizar desde la pelotita, medallas arregladas (estaban rotas: `.ficha` se usaba para dos cosas distintas).
Hecho (vista previa, falta publicar):
- **Fondos 3D** (`fondos.js`, `f-*`): 11 escenas en planchas con el centro tranquilo. Conservan identificador, precio y lugar.
- **Efectos** (`EFECTOS`, `particulas.mjs`, `img/ef/`): 9 de partículas y 3 neones. Mitad pasa por detrás y mitad por delante, siempre a los lados para no tapar la cara. Solo se mueven en la foto grande (`viva`); con "menos movimiento" quedan quietos. Viajan en el enlace como una letra más al final y al servidor como `e`.
- **Camino de premios** (`premios.js`, página `#premios`): 54 premios en orden, por rango, con rareza (común, raro, épico, legendario), filtros y "Estás aquí". Lo ganado se reclama de a uno o todo junto, también al final de la partida (`datos.premios` guarda lo ya visto). En Logros: lo que hay por reclamar, el próximo en grande y qué jugar para llegar.
- **Personalizar** es su propia página (`#personaje`), desde la pelotita, desde Yo y desde los premios. La foto queda fija arriba.
- **Medallas:** estaban rotas porque `.ficha` se usaba para dos cosas. Ahora muestran cuánto falta. **Regla:** antes de crear una clase o un identificador, buscarlo en todo `web/` (ya pasó con `.sube`, `.ver`, `.ficha` y `#camino`).
- **Al publicar, primero en la base:** `ALTER TABLE ranking ADD COLUMN e INTEGER DEFAULT 0;`

### Accesorios que encajen y lista que se desliza sola (pedido de la persona, con captura)
"Mira (...) lo que ocurre al momento de mezclar los accesorios y los efectos en los personajes. ¿Ves cómo no cuadra y no se ve bien tampoco? (...) debes hacer que puedan encajar y quedar dentro del cuadro y bien posicionados. Además, (...) cuando estás seleccionando los personajes, es incómodo que se deslice al mismo tiempo que la página entera. Debería haber como un pequeño marco donde se deslice solamente los personajes. Obviamente no un marco visible, pero sí un marco deslizable exclusivo."
Causa: el hueco de todos los marcos mide 65 % de su imagen (79 % del recuadro), pero personaje, fondo y efecto ocupaban el 100 %: el marco tapaba un 10 % por lado. Y las partículas de adelante caían todas a la izquierda y se cortaban en el borde.
Hecho (vista previa, falta publicar):
- **Todo dentro del cuadro:** `figura()` ahora tiene un **vano** (`.vano`) con fondo, personaje y efecto; con marco, el vano mide justo su hueco. `CALCE` centra y empareja el porte de cada personaje (medido sobre su retrato). Si se rehace un retrato o se agrega un personaje, medirlo y actualizar `CALCE`.
- **Efectos repartidos** a los dos lados, separados y enteros: aparecen y se van con transparencia antes de tocar el borde.
- **Lista que se desliza sola** (`#pj-rollo`): la foto y las pestañas quedan quietas, la página no se mueve y la lista parte mostrando lo que está en uso. El precio va debajo de cada pieza, ya no encima.
- Revisado: los 15 marcos, los 12 efectos y los 16 personajes combinados, en 390x740, 360x600 y computador. No visto en un teléfono real.
