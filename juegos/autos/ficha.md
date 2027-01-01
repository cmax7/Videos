# Autos 07 (rojo), 08 (amarillo), 09 (dos a la vez) y 10 (rojo y azul, los colores mienten)

## Autos 10 (jueves 31, noche)
**Versión 2 (54,3 s):** el cierre saluda, con la frase de la persona: "Y si llegaste hasta acá... ¡feliz año nuevo! Gracias por jugar. Y sígueme, porque mañana habrá más retos." Con "2027" dorado y fuegos. La versión 1 (50,4 s, sin saludo) está en Drive: sirve si más adelante se quiere una sin fecha. Dice "mañana": conviene que al día siguiente salga algo.

### Versión 1
Pedido: otro de seguir los autos, mejorando el 09, que funcionó muy bien. 50,4 s. `VIDEO=autos-10`.
- **El juego:** rojo y azul a la vez. Nivel 1 (ciudad y túnel): cruzan la pantalla "SIN COLOR" y los ocho quedan blancos. Nivel 2 (costa): otros dos autos se pintan al cruzar "COLORES FALSOS". Nivel 3 (tormenta): un rayo cambia los falsos. Respuesta: rojo 6, azul 8.
- **Color exacto:** cada carrocería cambia justo donde la corta la pantalla (`corte` en `pro.mjs`). En el 09 la pantalla subía mientras pasaban y por eso se veía desfasado.
- **Cámara estabilizada:** se calcula entera y se suaviza antes de grabar (`estabiliza()` en `scene.mjs`). Tirón máximo: de 2,076 a 0,001.
- **Ciudad nueva:** `ciudad.mjs`, torres limpias con aristas de luz, cian a un lado y magenta al otro.
- **Voz:** Antonio (ElevenLabs, `eleven_v4`), dos tomas, 1.834 créditos. Frases en `voces/Achird/autos10-*.wav`.
- **Música:** `cancion10.py`, Marcha turca de Mozart (dominio público) en versión propia, al estilo del karting. Antes se rechazaron una épica y una de banda. Mezcla y efectos de Earshot en `audio10.py`.
- **Grabar:** `VIDEO=autos-10 python3 juegos/autos/audio.py out/autos-10.wav`, `VIDEO=autos-10 JUEGO=autos node motor/render.mjs trozos` y `bash herramientas/unir.sh autos-10 out/autos-10.wav`.

### Textos propuestos (sin aprobar)
**YouTube, título:** ¿Tus ojos pueden con dos autos a la vez? #retovisual #juegosmentales

Dime la verdad: ¿en qué nivel te engañaron los colores?

Sigue al auto rojo y al azul. Cuando cruzan la pantalla pierden su color, y después aparecen dos autos falsos para confundirte. En el último nivel llega la tormenta.

Un reto visual y juego mental de atención, concentración y memoria visual. Hazlo sin pausar y sin usar el dedo.

Comenta tus dos números y mándaselo a tu prima, a ver si falla.

En Nejo Shorts hacemos juegos mentales y retos visuales para entrenar la mente. Sígueme si aguantas el próximo.

#retovisual #juegosmentales #agilidadmental

**Instagram**
¿Tus ojos pueden con dos autos a la vez? 🚗

Dime la verdad: ¿en qué nivel te engañaron?

Sigue al rojo y al azul. Pierden su color, aparecen dos falsos y llega la tormenta. Sin pausar y sin usar el dedo.

Comenta tus dos números y mándaselo a tu prima, a ver si falla.

#reels #retovisual #juegosmentales #agilidadmental #autos

**TikTok**
¿Tus ojos pueden con dos autos a la vez? 🚗 Dime la verdad: ¿en qué nivel te engañaron los colores? #fyp #mindgame #retovisual #juegosmentales #testdeatencion

07 y 08 publicados. 09 (60,4 s): APROBADO y programado para el miércoles 30, 21:00. Elegir con `VIDEO=autos-07|08|09`.

## Textos de la publicación (aprobados)
Título de YouTube: ¿Puedes seguir dos autos a la vez? #retovisual #juegosmentales

**YouTube**
Reto visual de atención y agilidad mental: sigue al auto rojo y al amarillo al mismo tiempo, incluso cuando pierden su color.

Al principio es fácil. Después los ocho autos quedan iguales, se cruzan sin parar bajo el mar, por la costa y en plena tormenta, y tú tienes que saber dónde va cada uno.

Este juego mental pone a prueba tu concentración y tu memoria visual. Hazlo sin pausar el video y sin seguirlos con el dedo.

Comenta en qué números quedaron el rojo y el amarillo, y mándaselo a quien dice que puede hacer dos cosas a la vez.

En Nejo Shorts hacemos juegos mentales, retos visuales y test de memoria para desafiar tu mente. Sígueme y no te pierdas el próximo.

#retovisual #juegosmentales #agilidadmental

**Instagram**
¿Puedes seguir dos autos a la vez? 🚗

Mándaselo a quien dice que puede hacer dos cosas a la vez, a ver si es verdad.

Sigue al rojo y al amarillo. De pronto pierden su color, los ocho autos quedan iguales y llega la tormenta.

Un reto visual y juego mental de atención, concentración y memoria visual: sin pausar y sin usar el dedo.

Comenta tus dos números y sígueme para el próximo.

#retovisual #juegosmentales #agilidadmental #concentracion #autos

**TikTok**
Reto visual 🚗 Sigue al auto rojo y al amarillo a la vez, aunque pierdan su color. ¿En qué números quedaron? Pon a prueba tu agilidad mental y mándaselo a quien dice que puede hacer dos cosas a la vez.
#retovisual #juegosmentales #agilidadmental #concentracion #autos

## Historial
- **Seguir DOS autos (rojo y amarillo a la vez).** Misma estética de neón de autos 07 y 08, mejorada. Estética y gancho APROBADOS el domingo 27. Muestra 1 rechazada; muestra 2 enviada el mismo día, ESPERA APROBACIÓN. Pedido de la persona, a mantener en todo el video: difuminado de los bordes casi nulo, flechas a los dos autos durante la pregunta, poco reflejo en el suelo, 20% menos de brillo de neón y 20% más de claridad, con los autos resaltando por contraste y no por brillo. Muestra 3: música con ritmo desde el primer segundo (pedido de la persona).
- Código: `juegos/autos/plan.mjs` (A9, `duo`), `juegos/autos/pro.mjs` (autos, avenida, asfalto, portal "SIN COLOR", sello). Voz: `juegos/autos/autos-09.json`.
- Muestra: `VIDEO=autos-09 python3 motor/comun/sonido/neon.py out/autos-09.wav Achird` y luego `VIDEO=autos-09 ESCALA=.66667 node motor/render.mjs muestra 0 13.2`. Midió 146 ms por cuadro.
- Vista previa completa APROBADA el domingo 27 con cambios, ya aplicados: "¡Llegó la tormenta!" en vez del apagón, sin ballena (solo en este video) y entorno más simple, con todo fijo en el mundo. Mundos: ciudad, túnel de vidrio bajo el mar, costa, tormenta con faro y revelación (rojo 3, amarillo 5); `juegos/autos/litoral.mjs`. Versión final TERMINADA el domingo 27 (`VIDEO=autos-09 node motor/render.mjs trozos`, 20 min, 333 ms por cuadro), revisada, APROBADA y en Drive, "2 Programados". Textos en docs/TEXTOS.md. Sale el miércoles 30 a las 21:00.
