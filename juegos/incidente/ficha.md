# Ficha de incidente: "¿Qué pasa en tu cerebro al masturbarte?"

Prueba única pedida por la persona el miércoles 30: historia narrada con el estilo visual de la referencia del Sahara (`docs/REFERENCIAS.md`), con **su guion y su audio sin tocar** (`prima.mp3`, en la raíz de su Drive; hay otro, `prima 2.mp3`, no usado). No es un juego: no aplican las reglas de gancho, niveles ni llamados.

**Cómo está hecho:** 48 planos en 76,4 s, cada uno empieza con su palabra (`palabras.json`, segundo exacto de cada una). Dibujo 3D propio: contorno negro parejo, color en dos tonos, caras dibujadas a mano en un lienzo.
- El motor se mudó a `motor/historia/` (guía ahí). Aquí quedan `planos.mjs`, `audio.py` y los tiempos de la voz.
- **`herramientas/fallas-historia.mjs`: revisor de fallas.** Recorre los 60 cuadros por segundo sin dibujar y avisa si algo aparece, desaparece o salta a la vista dentro de un plano (25 s). Correrlo antes de grabar.
- Sirve para otras historias: cambiar `palabras.json`, `planos.mjs` y los colores del reparto.

**Decisiones:** los dos son adultos y se ve en pantalla (19 y 20 años). Lo íntimo nunca se muestra: se apaga la luz, aparece un mono contra la luna y entramos al cerebro. En pantalla la palabra va como "MAST*RBARTE" para que las redes no lo frenen. Ella no da ninguna señal: el chiste es solo de él.

**Gags:** la estatua con la paloma, "0 cm", "come cabritas: ¿señal?", el bostezo, la telaraña a los 30 minutos, la corteza prefrontal con megáfono, el mono que baja la palanca, la lista de temas a repasar.

**El final empalma con el comienzo:** termina en el ojo con que empieza.

**Efectos y voz:** se regeneran con earshot (`out/sonidos/inc`). La voz va en `out/voz/prima.mp3`.

## Textos de la publicación (jueves 31; los sube la persona a mano)
**ELEGIDO por la persona, el primero que se le dio para Instagram:** ¿Quieres ver Netflix? Tres palabras y tu cerebro ya armó la película completa. 🧠🍿 / Dime la verdad: ¿cuántas veces viste una señal donde no había nada? / Mándaselo a ese amigo que se pasa películas solo. / #reels #humor #animacion #cerebro #dopamina

Antes de volver a ese pidió textos que partieran con la pregunta del video, describieran lo que se ve y llevaran palabras clave. Quedan de reserva para YouTube y TikTok, sin aprobar:

**YouTube, título:** ¿Qué pasa en tu cerebro cuando te masturbas? 🧠 #short #shortvideo
**YouTube e Instagram:** ¿Qué pasa en tu cerebro cuando te masturbas? 🧠 / Ella te pregunta si quieres ver Netflix. Buscas una señal durante treinta minutos y no hay ninguna. Esa noche ocurre el incidente. / En esta animación 3D vas a ver, paso a paso, lo que hace tu cerebro: 1. Se apaga la corteza prefrontal, la que piensa de más. 2. Se libera dopamina y baja el estrés. 3. Llegan la oxitocina y las endorfinas: calma total. 4. Sube la prolactina, cae la dopamina y vuelve la lógica. / Y ahí quedas, mirando el techo y repasando tu vida. La famosa claridad post nuez. / #cerebro #dopamina #neurociencia #animacion (más #reels en Instagram)
**TikTok:** ¿Qué pasa en tu cerebro cuando te mast*rbas? 🧠 Se apaga la corteza prefrontal, se libera dopamina, llega la calma... y después sube la prolactina y vuelve la lógica. La claridad post nuez, explicada paso a paso en una animación 3D. #fyp #cerebro #dopamina #neurociencia #animacion
En Instagram y TikTok, la palabra con asterisco, como en pantalla: completa puede limitar el alcance (no comprobado). No es para niños. Etiqueta de contenido hecho con IA.
Palabras revisadas con `sugerencias.py`: "qué pasa en tu cerebro cuando", dopamina, prolactina, corteza prefrontal y "claridad post nuez" aparecen en los cuatro países.

## Lo que dice sobre el cerebro (revisado el miércoles 30)
Respaldado: la prolactina sube después del orgasmo y se cree que baja las ganas; la zona de la dopamina se activa. Simplificado: "apaga la corteza prefrontal" (los estudios se contradicen) y el orden exacto de oxitocina, endorfinas y dopamina. Sirve como humor; no presentarlo como dato médico.

## Guion de la versión 2 (aprobado el miércoles 30; la persona graba el audio completo de nuevo)
Todo igual hasta "dándote calma". Después: "Pero la calma dura poco. Sube la prolactina, la hormona que le avisa a tu cerebro que ya fue suficiente. Entonces la dopamina, la que te tenía con tantas ganas, cae de golpe. Y sin esas ganas, se vuelve a encender la corteza prefrontal, la misma que se había apagado. Vuelve la lógica... y quedas mirando el techo, repasando tu vida."
Al llegar el audio: transcribir palabra por palabra (`palabras.json`), recalzar TODOS los planos y separar en imagen los cuatro pasos (líquido con "YA, SUFICIENTE", caen las bolitas, palanca a ENCENDIDA, despierta con su lista).

## Versiones
| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | miércoles 30 | Primera completa. "Me encantó, está muy bueno" |
| 2 | miércoles 30 | Voz nueva (`prima 3.mp3`, 89 s) con la explicación del cerebro paso a paso, y pasada completa de fallas: jardín de verdad detrás de la puerta (antes un cartel: mamá, tía y prima se borraban), hojas del calendario que caen, brazo que rodea las cabezas, piedra que sube por el cuerpo, pies que calzan con los escalones y con el camino, escritorio de la cabina siempre presente, 18 s de cerebro en una sola toma. Además: fondo desenfocado, brillo suave, la prolactina y la dopamina como personajes, final en una sola toma |
| 3 | miércoles 30 | Música y efectos 30 % más bajos (voz a 19 dB sobre el resto). En la cama sujeta la sábana con los puños (las mangas atravesaban la tela) y la manta lo tapa entero al despertar. Las manos y el megáfono ya no se hunden en el escritorio de la cabina |

## Aprobaciones
- [x] Video, versión 3 (jueves 31: "está estupendo")
- [x] Texto de Instagram (jueves 31)
- [x] Publicado por la persona en su cuenta de historias
- [ ] Textos de YouTube y TikTok, si los sube ahí
