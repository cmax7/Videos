# Registro de cambios: lo que la persona corrigió y qué se hace distinto

Se lee COMPLETO antes de empezar un video y otra vez antes de mostrarlo. Cada cambio se anota apenas lo pide. **GRANDE**: sirve para otros videos, así que pasa a `CLAUDE.md`, al molde o a `comprobar.mjs`. **chico**: solo de ese video.

## Cuántas versiones tomó cada video
La meta es que baje. Si no baja, el proceso no está aprendiendo.
| Video | Versiones | Resultado |
|---|---|---|
| Idea descartada del lunes 28 | 7 | Descartada |
| colores, gemas, faroles | 1 cada uno | Rechazados, sin saber por qué |
| La bolita salta | 5 | Aprobada y programada |
| Los pies que saben frenar | 2 | Aprobado, en reserva. Primero con el proceso nuevo: solo cambió la música |
| ¿Qué vaso se llena primero? | 4 | Aprobado, en reserva. El juego gustó desde la 1; las otras fueron acabado, movimiento y tiempo para pensar, que ya son regla |
| La bolita, cinco niveles | 3 | Aprobada la copia con el comienzo original. La 1 tenía un nivel que no costaba; la 2 lo arregló; la copia cambió el comienzo y subió la voz del cierre |
| Video largo 1, 20 niveles | 3 | La 1 le gustó, pero pidió más acabado, un recurso visual por frase y cierre propio. La 2 mejoró, pero pidió subir otra vez el nivel de luz, fondos, detalles y animaciones. La 3 quedó APROBADA el miércoles 30. Miniatura elegida en la segunda ronda: "Desafío mental. ¿Ves la C?" |

## Cambios
| Fecha | Video y versión | Qué dijo | Tipo | Causa de fondo | Qué se hace desde ahora |
|---|---|---|---|---|---|
| lun 28 | idea descartada, v5 | "Muy lento, siento que desperdicio mi tiempo" | Ritmo, GRANDE | La pieza que se sigue descansaba | La pieza casi nunca se detiene; el juego parte cerca de los 4 s |
| lun 28 | idea descartada, v6 | "Demasiado acelerado al final" | Ritmo, GRANDE | Velocidad sin techo | De 7 a 9 veces el tamaño de la pieza por segundo, con seis piezas |
| lun 28 | karting | "Es el mismo juego con otro estilo, y el anterior servía" | Mundo, GRANDE | Se cambió el estilo que había funcionado | Al repetir un juego, conservar su estilo y cambiar una sola cosa |
| mar 29 | bolita, v1 | "Mándaselo a tu amigo que no parpadea no tiene sentido" | Guion, GRANDE | Rasgo inventado, que nadie dice de un amigo | "A un amigo, a ver si...", o alguien que presume de esa habilidad |
| mar 29 | bolita, v2 | "Es muy obvio dónde está el final porque se nota dónde se cambia" | Juego, GRANDE | Todo se detenía en la novedad y quien la perdía la recuperaba gratis | La novedad pasa dentro de la acción, sin pausa ni foco; después el juego sigue un buen rato |
| mar 29 | bolita, v3 | "Incitar y desafiar diciendo aguantarás los 3 niveles" y anunciar nivel 1, 2 y 3 | Guion, GRANDE | El comienzo no retaba y los niveles no se notaban | Desafío por niveles en el comienzo, los cambios y el final |
| mar 29 | bolita, v4 | "La próxima salta más, nada que ver. El punto es que sea desafiante y difícil" | Guion, GRANDE | La frase contaba un detalle del juego en vez de retar | Cada frase reta a la persona; el "Sígueme" invita a algo más difícil |
| mar 29 | proceso | "Que a través de una idea me des un resultado completo, y recién iterar" | Proceso, GRANDE | Las aprobaciones intermedias la hacían trabajar de más | Proceso de `.claude/skills/nuevo-video` |
| mar 29 | todos | "El ritmo de los pies invita y explica lo que hay que hacer... le da contexto a la persona en los primeros segundos" | Guion, GRANDE | Varias explicaciones decían qué mirar, pero no qué hacer ni con qué señal | Primeros 5 s: acción concreta + señal que se ve, y la imagen lo muestra a la vez |
| mar 29 | frena, v1 | "Me gusta, pero le cambiaría el ritmo. Música famosa, clásica, conocida y con ritmo, como en el karting; quiero adaptar ese estilo a estos videos" | Sonido, GRANDE | La canción era propia y nadie la reconoce: no da ganas de seguirla ni se anticipa el golpe | En los de ritmo, una pieza clásica famosa de dominio público en versión electrónica y orquestal propia, con los pasos calzados a su melodía |
| mar 29 | frena, v2 | "Yo pude hacerlo sin fallar, así que me gustó, lo apruebo" | Juego, GRANDE | La persona, que ya conocía el juego, lo completó a la primera: el nivel 3 (2,5 toques por segundo, cambios de color con 0,57 s de aviso) se puede lograr | Esa es la medida de "difícil pero posible" en los de ritmo. El siguiente puede subir un poco |
| mar 29 | agua, v1 | "Me gustó, pero se le puede dar una segunda vuelta de pulir su estética... corregir errores y elementos que pueden estar mejor. No que cambies el diseño, está bien, pero que lo hagan mejor" | Mundo, GRANDE | La v1 se entregó cuando el juego funcionaba y no tenía errores de reglas, sin una pasada de acabado a tamaño completo: materiales planos, contactos y detalles sin terminar | Antes de entregar, una pasada de acabado: mirar cuadros a tamaño completo, zona por zona, hacer la lista de defectos y arreglarlos |
| mar 29 | agua, v2 | "Me falta un poquito más de dinamismo: movimientos de cámara, agitaciones, pequeños zooms in o zooms out, para darle más dopamina. Sin exagerar" | Imagen, GRANDE | La cámara apenas se movía mientras se juega, así que los golpes del juego no se sentían | Cámara con pulso en todos: acercamiento lento mientras se piensa, golpe corto en cada momento clave (cuenta atrás, partida, respuesta, llamados) y sacudida suave. `acerca()` y `empuja()` en `escena.mjs`; nunca más de 10 % |
| mar 29 | agua, v3 | "Añade también pequeñas animaciones a los elementos del video, detalles así que hagan el video más dopamínico" | Imagen, GRANDE | Los objetos solo reaccionaban en la respuesta; el resto del tiempo se veían quietos | Todo elemento reacciona a lo que le pasa: entra con rebote, tiembla o late con la cuenta atrás, recibe el golpe del agua y celebra al ganar. En la parte de pensar, todos se mueven por igual para no soplar la respuesta |
| mar 29 | agua, v3 | "Debes dar 5 segundos. Que en cada nivel haya 5 segundos de espera, no 3" | Juego, GRANDE | La cuenta partía en 3 y parte del tiempo de pensar se iba en leer el anuncio del nivel | En los de pensar y elegir, 5 segundos limpios por nivel, después de que se va el texto, con la cuenta 5, 4, 3, 2, 1 en pantalla. `check.mjs` lo mide |

## Frases
**Explicaciones por tipo de juego** (qué hacer + cuándo; adaptarlas, no copiarlas)
| Tipo | Ejemplo |
|---|---|
| Ritmo | "Encoge los dedos cuando toque el botón" (la original) |
| Seguir algo | "No le quites los ojos a la bolita cada vez que dos vasos se crucen" |
| Memoria | "Mira qué piedras se encienden y crúzalas en el mismo orden" |
| Búsqueda | "Encuentra la N y tócala antes de que llegue a cero" |
| Cuenta mental | "Suma uno cada vez que alguien suba y resta cuando baje" |

La mayoría de las versiones de la bolita fueron por palabras, no por imagen. Prueba para cada frase: **¿reta, incita o acompaña a quien juega?** Si solo describe el video, se cambia.

**Le gustaron**
- "¿Aguantarás los 3 niveles?" · "¿Tu memoria te salvaría la vida?" · "¿Tu mente puede hacer dos cosas a la vez?" · "¿Quién manda, tu mente o tu dedo?"
- "¿Hasta qué nivel aguantaste? Comenta sin mentir" · "Dime la verdad: ¿en qué nivel lo perdiste?"
- "Mándaselo a un amigo, a ver si le va mejor"
- "¡Sígueme si te atreves con uno más difícil!" · "¡Sígueme si crees que puedes con el próximo!"
- "¿Tus pies le hacen caso a tu mente?" · "Encoge los dedos cuando toque el botón, pero si viene rojo, ¡ni te muevas!" · "Son tres niveles, a ver si aguantas"
- "Comenta en qué nivel te traicionaron los pies" · "Mándaselo a ese amigo que cree que controla todo"
- "¿Tu mente es más rápida que el agua?" · "Elige el vaso que se llena primero antes de que caiga el agua" · "Comenta cuántos niveles acertaste, y sin trampa"
- "Mándaselo a ese amigo que siempre dice que ya lo sabía" · "¡Sígueme, que el próximo te va a costar más!"

**Rechazó** (no usarlas ni parecidas)
- "Mándaselo a ese amigo que nunca parpadea" · "...que dice que no se le escapa nada"
- "¡Sígueme, la próxima salta más!"
- "Síguenos", "escribe", "compártelo", frases de felicitación y "por cada seguidor pasa X"
| mié 30 | largo 1, v1 | "Me gustó, pero le falta pulir más su estética. Ahora mismo es muy simple y tú lo sabes" | Mundo, GRANDE | Se entregó con materiales lisos y escenas con poca luz propia: el acabado de los videos cortos no se aplicó al largo | La pasada de acabado también es obligatoria en los largos, mundo por mundo, ANTES de mostrar la versión 1 |
| mié 30 | largo 1, v1 | "Necesito efectos y recursos visuales que le den contexto a lo que se dice, como el suma 1. Deben entenderse más o usarse a la par con referencias visuales" | Guion, GRANDE | La voz decía cosas que la imagen no mostraba | Cada frase tiene su imagen, en el momento exacto en que se dice (puntaje que suma, dato que se ve, ojo que mira). Se hace una tabla frase por frase antes de grabar |
| mié 30 | largo 1, v1 | "Usa el mismo guion que un short. No debe decir síguenos, debe decir suscríbete. Y lo de mandarlo no sé si incluirlo: ahora es un contenido largo" | Guion, GRANDE | Se copió el cierre de los cortos | Cierre propio de los largos: cuántos puntos hiciste, qué nivel te ganó, "Suscríbete" con desafío y unos segundos libres al final para la pantalla final de YouTube. Sin "Sígueme" ni "Mándaselo" |
| mié 30 | largo 1, v2 | "Tiene mejor luz, mejores fondos, mejores detalles. Me gustan las animaciones nuevas. Pero sé que podemos hacerlo mejor. Rehazlo con un mejor nivel en todo lo anteriormente mencionado" (audio aprobado) | Mundo, GRANDE | Se sumaron cosas, pero las piezas base siguieron simples: montañas estiradas, llamas de cono, árboles de bloques, oro sin reflejos, piel lisa, campana mal resuelta | Subir el nivel es rehacer cada pieza base (material, forma y luz), no agregar más cosas. Mirar cada pieza sola, de cerca, y preguntar "¿parece de verdad?" |
| mié 30 | largo 1, miniatura | "La miniatura no me gusta. Investiga cómo debe ser una buena miniatura y la información que debe dar, porque si no tiene un buen packaging, el video no puede funcionar mucho" | Publicación, GRANDE | Era un resumen de cuatro mundos con el nombre del video: no había una sola idea ni una pregunta que obligara a entrar | Miniatura y título se piensan juntos, con investigación, ANTES de entregar un video largo. Ver `docs/MINIATURAS.md` |
| mié 30 | largo 1, miniaturas 2 | "La miniatura debe ser general, hablando bien de que será un desafío mental, y debe ser un gancho atractivo. Igual pueden servir. Me gustó la 3" (la letra C) | Publicación, GRANDE | Cada una mostraba un solo nivel: parecía un video de pulpos o de metales, no un desafío de 20 niveles | En un video con juegos mezclados, la miniatura promete el desafío completo ("¿tu mente aguanta?") con una imagen que atrapa. Puede apoyarse en un juego que se vea al instante, como la letra distinta |
| mié 30 | largo 1, título | Mandó una captura de búsqueda ("4 JUEGOS MENTALES que no podrás quitarte de la cabeza" y una miniatura blanca con el cerebro): "a mí se me ocurrió algo así" | Publicación | El título propuesto era una pregunta; los que ve arriba parten con número y "juegos mentales" y prometen algo | En los largos, probar primero el título "número + JUEGOS MENTALES + promesa" |
| mié 30 | largo 1, miniatura | "Esa no era la miniatura, era la primera versión de la C" | Proceso, GRANDE | Había dos versiones de la C con el mismo apodo ("la de la C") y no se confirmó cuál | Si hay dos versiones parecidas, mandar la imagen exacta que se va a subir junto con los textos, antes de pedir el sí |
| mié 30 | próximos largos | "Me gustaría una segunda pasada en la que el narrador interactúe más, incitando a la continua prestada de atención o que sigan viendo, sin ser invasivo. Dejémoslo para los próximos" | Guion, GRANDE | Entre nivel y nivel solo se dice la pregunta y la respuesta: nada da una razón para quedarse hasta el final | Frases de enganche cortas en los cambios de mundo y entre niveles (qué viene, cuánto falta, la sorpresa del final), nunca durante los segundos para pensar. Los 6 segundos vacíos del final están bien: son para la pantalla final |
| mié 30 | todos | "Te hice instalar esas cosas para que tuvieras oídos y pudieras editar escuchando" | Sonido | Se entendió como pedido de agregar efectos | Usar las herramientas de escucha para revisar cada mezcla antes de entregar, y decir hasta dónde llegan |
| mié 30 | cinco, v1 | "Donde el tablero gira no aporta ninguna dificultad, el giro es irrelevante" (llegó al nivel 5) | Juego, GRANDE | Mientras la mesa giraba los vasos no se cruzaban: todo se movía en bloque y la vista descansaba. Era un cambio de imagen presentado como dificultad | Cada nivel tiene que costar más DE VERDAD: su novedad actúa sobre lo que se sigue y a la vez que se sigue (la mesa gira mientras los vasos se cruzan). Si se puede ignorar, no es un nivel. `check.mjs` cuenta los cruces durante el giro |
| mié 30 | cinco, v2 | "Esta dejémosla tal cual. Una copia de esta misma versión, pero que el inicio sea ¿puedes seguir la bolita hasta el final?, y recién después la explicación de los niveles" | Guion | Se cambió el gancho del video que funcionó: además de los niveles, eran dos cosas nuevas a la vez | Al repetir un juego que funcionó, conservar también su primera frase. Lo nuevo (los niveles) se explica después |
| mié 30 | cinco2 | "Súbele el volumen a la voz un poco al final, porque queda muy mezclado con el sonido de la música" | Sonido, GRANDE | El cierre iba 11 dB sobre la música, casi igual que los avisos del juego, y ahí es donde se le pide algo a la persona | En el cierre, la voz a 17 dB sobre la música y la canción más baja (`cierre` en `timeline.mjs`, lo lee `neon.py`). Usarlo en todos los nuevos |
| mié 30 | incidente (prueba única) | "No debes adaptarlo, es un guion que pensé yo. Le puede pasar a un cabro de 19 años. Utiliza mi audio prima 1" | Guion, GRANDE | Se reescribió su guion sin que lo pidiera; lo que faltaba era solo la edad | El guion y el audio de la persona van sin tocar. La edad se muestra en pantalla ("TÚ, 19 AÑOS" y "TU PRIMA, 20 AÑOS") y nada íntimo se ve |
| mié 30 | incidente, v1 | "Hasta que sube la prolactina, de golpe cae la dopamina, vuelve la lógica: es muy rápido, no tiene contexto que te haga entenderlo" (antes rechazó un dato curioso, comparaciones y el repaso del día) | Guion, GRANDE | Tres términos nuevos en 8 segundos sin decir qué hace cada uno | Cada palabra difícil se explica al nombrarla (qué es o qué hace) y una cosa causa la siguiente. Sin ejemplos ajenos a la historia. Su guion se toca solo donde lo pide |
| mié 30 | incidente, v1 | "Está muy bueno, me encantó, pero la madre y la tía yéndose simplemente se cortan del plano. No quiero cortes ni glitches de ese estilo. Revisa cuáles más hay y qué se puede mejorar" | Imagen, GRANDE | Los personajes desaparecían en un segundo fijo aunque siguieran a la vista: la salida estaba cronometrada, no actuada | Nadie aparece ni desaparece a la vista: sale por una puerta, un borde o detrás de algo. Antes de entregar, mirar cada plano cuadro a cuadro (inicio, final y todo cambio de visibilidad) |
