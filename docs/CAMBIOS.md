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
| Video largo 1, 20 niveles | 1 | Entregado el miércoles 30, falta su opinión |
| Money Town (`fortuna`), 8 minutos en inglés, canal de dinero | 2 | APROBADO con reparos (fallas y pausas de más). En reserva: no iterar más, primero ver si el formato rinde |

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
| mié 30 | nicho de dinero | "Hagamos la 1... un canal nuevo y en inglés, para que me rinda bien el dinero" | Proceso, GRANDE | El país de quien mira pesa tanto como el tema | Los videos de dinero van en un canal nuevo y hechos en inglés (voz, textos, título); con la persona se sigue hablando en español |
| mié 30 | nicho de dinero | "Debes generar un proceso estructurado: de una idea a investigación, guion, sonido, armado, revisión, con criterios de calidad excepcional. Que no pase como el video largo anterior, deficiente y poco pulido, pudiendo haberlo hecho pulido y mucho mejor" | Proceso, GRANDE | La revisión anterior miraba errores, no calidad: nada impedía entregar algo correcto pero simple | Orden `video-largo` (`.claude/skills/video-largo`): siete etapas, cada una con una puerta que se tiene que pasar, y una nota de calidad con evidencia. Bajo la nota mínima no se muestra |
| mié 30 | sesión de dinero | "Tú no me hables en inglés" | Trato, GRANDE | Al hacer un video en inglés, parte de lo que la persona veía salía en inglés | Todo lo que ve la persona va en español: respuestas, avances y descripciones de tareas. El inglés queda solo dentro del video y en sus textos, que se entregan con su traducción |
| mié 30 | Money Town, v1 | "Le falta, se siente muy artificial, es como si fuera un mundo de plastilina o una maqueta, no me gusta. Que hayan escenas, que hayan personajes, que hayan rostros, que haya vida prácticamente, y la estética, los detalles, las animaciones, los elementos deben mejorar mucho" | Mundo, GRANDE | La historia se contó con casas vistas desde lejos: las personas eran muñecos sin rostro, el desenfoque imitaba una maqueta y casi todo el video era el mismo plano aéreo. La revisión ajena ya avisaba (acabado 7, personas que no reaccionan) y se entregó igual | La historia la llevan PERSONAS con rostro que actúan (cara, cuerpo, manos) en escenas con lugar propio; el dato acompaña. Nada de desenfoque de maqueta ni planos aéreos repetidos. Una nota bajo 8 en acabado o vida impide entregar, sin excepción |
| mié 30 | Money Town, v2 en trabajo | "No puedes darle esta estética y no una como de Play 2 que me diste arriba" (manda de referencia un Reel: personajes redondeados de ojos grandes con polerón de colores, casa moderna blanca con madera y vidrio, cielo azul, letras gruesas con borde) | Mundo, GRANDE | Se leyó "rostros y vida" como "personas realistas"; lo realista hecho en tiempo real se ve como juego antiguo | En el canal de dinero: animación 3D estilizada, limpia y luminosa. Personajes redondeados con ojos grandes y expresivos, casas modernas, materiales reales y colores vivos. Nunca personas realistas. Inspirado en la referencia, con diseño propio. Reemplaza para este canal la regla de "nada infantil" |
| mié 30 | Money Town, muestra de estilo | "Quiero que me hagas una muestra viva de 15 seg. Con todo lo que tendrá el video, me mostrarás efectos especiales, animaciones, zooms y todo" | Proceso | Una muestra quieta y sin sonido no deja imaginar el video | Al estrenar un estilo se muestra un adelanto corto con voz, música, efectos, cámara y letras, no cuadros sueltos |
| jue 31 | Money Town, adelanto | "Me gustó mucho el estilo" | Mundo, APROBADO | Personajes redondeados de ojos grandes, casas modernas, letras gruesas con borde, zooms con estela | Es el estilo del canal de dinero |
| jue 31 | Money Town | "Necesito que en la revisión añadas una revisión de cortes, por si hay cortes extraños a lo largo del video" | Proceso, GRANDE | Nadie revisaba el paso de un plano a otro: solo cuadros sueltos | `herramientas/cortes.py` recorre todo el video y es puerta obligatoria: saltos dentro de un plano, planos de menos de 0,6 s, dos planos seguidos casi iguales y cuadros sueltos. Además se miran a ojo los dos cuadros de cada corte |
| mié 30 | Money Town, v2, revisión propia | (No lo pidió: lo encontró la revisión del video terminado) | Coherencia, GRANDE | Se eligió a los secundarios por variedad de ropa y no por el color de su grupo: los "inversores verdes" iban de morado y en la oficina de Marcus, los "constructores" sin naranja; el martillo flotaba; textos salidos de su panel | Mismo vecino con el color de su barrio (`leoV`, `leoN`), juez que sostiene el martillo (`toma`), tabla más grande, textos medidos. Regla nueva "Color y lugar" en `video-largo` |
| mié 30 | Money Town, v2 | "Lo voy a dejar aprobado, pero sigue teniendo varios errores, glitches, momentos en los que se sienten pausas innecesarias. Cuando te nombro los errores, no son solamente esos, hay más, te doy esos como ejemplo. Pero lo voy a dejar así para no iterar tanto en un video que probablemente no resulte. ¿Para qué buscar la perfección desde inmediato, cierto?" | Ritmo y acabado, GRANDE | La revisión miraba cuadros sueltos y cortes, no el movimiento dentro del plano, y aceptaba silencios de hasta 4 s. Medido después: 37 pausas de 0,8 a 4 s (78 s en total), luz que cambia en un solo cuadro (1:54 y 7:28) y gentío que se mueve a saltos (4:39) porque solo tiene 8 poses | `herramientas/fallas.py` y dos filas nuevas en la tabla de `video-largo`. Lo que nombra es un ejemplo: buscar todos los casos iguales. En un canal sin resultados, publicar y medir antes de pulir |
| jue 31 | Proceso | "Esto es un proceso y me tienes que dar un resultado, que es el video" | Proceso, GRANDE | Se entregaron muestras y preguntas en vez del video | Con el estilo aprobado no se vuelve a preguntar: se entrega el video completo |
