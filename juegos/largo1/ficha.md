# Ficha del video largo 1: ¿Tu mente aguanta 20 niveles?

Pedido por la persona el martes 29 de diciembre en la noche ("Video largo"). La mezcla de juegos y cultura general la aprobó en la sesión de juegos web. Horizontal, 1920x1080, 30 cuadros por segundo, 6 min 26 s (versión 2). Solo para YouTube.

## Concepto
Cuatro mundos de cinco niveles: **museo al amanecer, fondo del mar, observatorio de noche y cumbre**. Diez juegos y diez preguntas, intercalados. Un punto por acierto; se pregunta cuántas llevas en los niveles 5, 10 y 15.
**Hilo:** la espada que desaparece en el nivel 1 es la respuesta del nivel 20, donde cae del cielo y se clava en la roca.

## Qué se cambió de la propuesta de la otra sesión
- Nivel 9: en vez de vasos con agua (bajo el mar no se entiende), tres cuerdas enredadas y un tesoro.
- Nivel 10: "¿cuál es el PEZ más grande?" en vez de "animal": la trampa es la ballena azul.
- Nivel 13: figura de estrellas que crece. Nivel 17: contar triángulos en vez de dos tareas a la vez (con dos objetivos rinde menos, `docs/REFERENCIAS.md`).
- Nivel 18: tres cubos del mismo tamaño en vez del símbolo Au: se ve y tiene trampa (el plomo).
- Dura 6 minutos y no 8: no se rellenó. Los que piden más tiempo dan 6, 7 o 10 segundos; el resto, 5.

## Respuestas y fuentes (revisadas el 29 y 30 de diciembre de 2026)
| Nivel | Respuesta | Dato que se dice | Fuentes |
|---|---|---|---|
| 2 | Egipto | más de 4.000 años | National Geographic, History.com |
| 4 | Ocho patas | con seis es insecto | Burke Museum, Te Papa |
| 6 | Pacífico | supera a todos los continentes juntos | NOAA (dos páginas), Wikipedia |
| 8 | Tres corazones | sangre azul | Smithsonian Magazine, Live Science |
| 10 | Tiburón ballena | la ballena azul no es un pez | Museo de Historia Natural de Londres, NOAA, AMNH |
| 12 | Júpiter | caben más de mil Tierras (1.321 por volumen) | Universe Today, NASA SVS habla de unas mil |
| 14 | Venus | cerca de 465 °C | NASA (464 °C), Live Science |
| 16 | Canberra | entre Sídney y Melbourne | Parlamento del ACT, National Capital Authority |
| 18 | Oro | 19,3 contra 11,3 del plomo: 1,7 veces | LBMA, HyperPhysics |
Los juegos (5, 7, 11, 13, 15 y 17) los vuelve a calcular `check.mjs` sin mirar el plan. Mapas: Natural Earth, dominio público.

## Versión 2 (miércoles 30, pedido de la persona)
- **Mundos rehechos:** cortinas, apliques y ciudad en el museo; rocas con algas, bosque marino y barcos hundidos; sierra, luna y enredaderas en el observatorio; atardecer, globos, baranda florida y mapa con relieve en la cumbre. Fondo con desenfoque de cámara en los cuatro.
- **Cada frase con su imagen** (`contexto.mjs`, dibujos en `motor/comun/recursos.mjs`): moneda "+1" que vuela al marcador en cada acierto; "+1" y "−1" en los peces y la cuenta completa al final; año que retrocede en Guiza; patas numeradas y hormiga de seis; barras del océano contra los continentes; sangre azul que recorre al pulpo; medidas del tiburón ballena y la ballena; Tierras que caen dentro de Júpiter; termómetros; kilos de cada cubo; foto del nivel 1 en el nivel 20. Entre mundos: el museo se inunda, la barra de la mitad y el camino a la cima.
- **Cierre propio:** puntaje, qué nivel te ganó y "Suscríbete". Los últimos 6 segundos quedan libres para la pantalla final de YouTube (botón de suscripción y otro video).
- Datos nuevos: Pacífico 163 millones de km² (NOAA) y continentes 149; gran pirámide, cerca de 2560 a. C.; ballena azul más de 30 m (33 la mayor) y tiburón ballena hasta 18; Mercurio 430 °C de día, Marte cerca de −60 °C de promedio (NASA); un cubo de 10 cm pesa 7,9 kg de hierro, 19,3 de oro y 11,3 de plomo.

## Cómo está hecho
`plan.mjs` arma los tiempos a partir del largo real de cada frase (`voz.mjs`, se rehace con `medir.py`). `motor/comun/largo.mjs`: formato horizontal, marcador, cuenta, barridos entre mundos. `kit.mjs`: materiales y placas. Un archivo por mundo: `museo.mjs`, `mar.mjs` (animales en `vivos.mjs`), `observatorio.mjs`, `cumbre.mjs`. Una canción por mundo.
**Para el próximo largo:** cambiar la lista `N` de `plan.mjs`, las frases y las estaciones.

## Textos para YouTube (propuestos)
**Título:** ¿Tu mente aguanta 20 niveles? | Juegos mentales y cultura general

**Descripción:**
20 niveles, unos segundos para pensar y un punto por cada acierto. Fíjate en todo: el nivel 20 te va a sorprender.

Dime la verdad: ¿cuántos puntos hiciste y qué nivel te ganó? Te leo en los comentarios.

0:00 ¿Aguantas?
0:14 Niveles 1 a 5: el museo
1:41 Niveles 6 a 10: el fondo del mar
3:06 Niveles 11 a 15: el observatorio
4:42 Niveles 16 a 20: la cumbre
6:10 ¿Cuántos puntos hiciste?

Suscríbete: el próximo será más difícil.

#juegosmentales #culturageneral #quiz

**Etiqueta de contenido con IA:** sí. **Público:** no es para niños (igual que los demás).

## Versión 3 (miércoles 30)
Pedido: "Sé que podemos hacerlo mejor. Rehazlo con un mejor nivel en todo lo anteriormente mencionado" (luz, fondos, detalles y animaciones). Voz, música y tiempos iguales: el audio está aprobado.
- **Fondos:** ciudad completa al amanecer (museo), cordillera nevada de noche (observatorio) y al atardecer (cumbre), con erosión, sombras y bruma.
- **Luz:** cada mundo se refleja en su oro y sus metales, rayos de sol, antorchas y faroles con fuego vivo.
- **Detalle:** columnas con estrías y capitel, telón con flecos, placas talladas con marco, gemas que refractan, pulpo con brazos continuos y ventosas, tiburones y ballena con piel pintada, balanzas con aguja, cerezos con flores y tesoros rehechos.
- **Animación:** la placa correcta gira y se vuelve de oro, la lupa agranda de verdad, el pulpo pestañea, golpe de luz en cada respuesta y olas con relieve entre mundos.
- **Miniatura:** `node herramientas/miniatura-largo.mjs 75 174 199 368 20,88,50,50` (el cristal va apagado para no soplar la respuesta).

## Empaque (miércoles 30, video APROBADO en su versión 3)
La miniatura de los cuatro mundos se rechazó. Tres nuevas (`miniaturas/`): **A pulpo** (recomendada, "¿Cuántos corazones? 1, 2, 3", nivel 8), **B** "¿Cuál pesa más? Oro o plomo" (nivel 18) y **C** "¿Ves la C?" (nivel 3, con la C en otro lugar).
Título recomendado: "¿Cuántos aciertas de 20? Test de memoria, atención y cultura general". Otros: "20 niveles para poner a prueba tu mente | Cultura general y juegos mentales", "¿Llegas al nivel 20? Preguntas y retos de memoria y atención".

**Segunda ronda (miércoles 30):** pidió que la miniatura sea general, que venda el desafío mental y tenga gancho; le gustó la C (letra). Nuevas: **1** "¿Tu mente aguanta? 20 niveles" (cerebro con rayos, recomendada: es la misma frase con que abre el video), **2** "¿Qué nivel eres? 1, 10, 20" (tres cerebros, el último en llamas) y **3** "Desafío mental. ¿Ves la C?" (la que le gustó, ahora general). Las del pulpo y el oro quedan de repuesto. El cerebro 3D está en `miniaturas/cerebro.mjs`.

**ELEGIDA (miércoles 30): la 3, "Desafío mental. ¿Ves la C?"** (`letras2`, `out/mini-letras2.jpg`, Drive "Largo 01 - miniatura 3 desafio mental.jpg"). Pidió confirmar que el título sea general.

**Idea de la persona (miércoles 30, con captura):** título "número + JUEGOS MENTALES + promesa" y miniatura blanca con "JUEGOS MENTALES" enorme. Hecha como `blanca`. Pares propuestos, sin repetir entre título y miniatura:
- Miniatura de la C + "20 JUEGOS MENTALES que pondrán a prueba tu mente" (recomendado).
- Miniatura blanca + "¿Cuántos aciertas? Retos de memoria, atención y cultura general".

**Aclaración de la persona (miércoles 30):** el modelo que le gusta es el TÍTULO de "15 Acertijos que pueden mantenerte despierto toda la noche" (GENIAL, miniatura "¿Quién lleva más peso?"): miniatura con una pregunta jugable y título general con número y promesa exagerada. Propuesto con la miniatura de la C: "20 JUEGOS MENTALES que te dejarán pensando toda la noche". Falta su sí.

**PAQUETE APROBADO (miércoles 30, 15:4x):** video versión 3 + miniatura de la C (`letras2`) + título "20 JUEGOS MENTALES que te dejarán pensando toda la noche". Descripción con capítulos: la de esta ficha. En reserva: falta que diga cuándo publicarlo.

**Subida (pidió sábado 2 de enero, 13:00; textos aprobados y programado el miércoles 30):** solo YouTube, público, comentarios abiertos, categoría Juegos, etiqueta de IA, miniatura `letras2`.

20 juegos mentales de memoria, atención, lógica y cultura general. Tienes unos segundos para pensar y ganas un punto por cada acierto. Fíjate en todo: el nivel 20 te va a sorprender.

Dime la verdad: ¿cuántos puntos hiciste y qué nivel te ganó? Te leo en los comentarios.

0:00 ¿Tu mente aguanta?
0:14 Niveles 1 a 5: el museo
1:41 Niveles 6 a 10: el fondo del mar
3:06 Niveles 11 a 15: el observatorio
4:42 Niveles 16 a 20: la cumbre
6:10 ¿Cuántos puntos hiciste?

Suscríbete: el próximo será más difícil.

#juegosmentales #culturageneral #testdememoria

**Etiquetas:** juegos mentales, juegos mentales para adultos, juegos mentales difíciles, test de memoria, test de atención, juegos de memoria, cultura general, preguntas de cultura general, test de cultura general, quiz de cultura general, acertijos con respuestas, encuentra la letra diferente, desafío mental, Nejo Shorts

**CORRECCIÓN DE MINIATURA (miércoles 30):** la elegida es la PRIMERA versión, `letras` (solo "¿VES LA C?"), no `letras2`. El video se subió con `letras2`: hay que cambiarla en YouTube.
