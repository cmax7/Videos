# Miniaturas y títulos de videos largos
Investigación pedida por la persona el miércoles 30 de diciembre de 2026 ("si no tiene un buen packaging, el video no puede funcionar mucho").

## Qué se miró
- Las 24 miniaturas más vistas del último año entre 345 videos encontrados con 18 búsquedas de juegos mentales y cultura general (español e inglés).
- En ocho canales del nicho, las seis más vistas contra las seis menos vistas de sus últimos 30 videos.
- Estudios publicados (solo por lo que muestra el buscador; sus páginas están bloqueadas para nosotros). Coinciden en texto corto y buen contraste en el teléfono. **No** coinciden en que una cara dé más vistas.
**Límite:** esto muestra coincidencias, no causas. El mismo estilo aparece también en videos que rindieron poco: el tema y la fecha pesan. La prueba real es nuestra propia tasa de clics.

## Lo que hacen las que funcionan
1. **La miniatura ya es el juego.** Se lee la pregunta y la mente empieza a contestar antes de entrar ("¿Cuál pesa más?", "Encuentra el diferente", "99 + 1 ="). Es la coincidencia más fuerte.
2. **Una sola idea.** Una pregunta y una imagen. Nunca un resumen del video ni varios mundos juntos (ese fue el error de la primera).
3. **De dos a cinco palabras,** enormes, blancas y con una palabra en amarillo.
4. **Uno o dos objetos gigantes,** o una cuadrícula de iguales con uno distinto.
5. **Las opciones a la vista** (A/B, 1/2/3) y nunca la respuesta.
6. **Una pregunta con trampa:** la persona cree que sabe la respuesta y quiere comprobarla.
7. Se entiende a 168 píxeles de ancho. La esquina de abajo a la derecha queda libre: ahí va la duración.
**En un video con juegos mezclados** (pedido de la persona): la miniatura vende el desafío mental completo, no un solo nivel. Un pulpo o dos metales hacen creer que el video es de eso.
**Lo nuestro:** casi todas usan dibujos planos sobre rojo y azul. Nuestros mundos 3D con luz de película se distinguen en la lista: conservarlos.

## El título no repite la miniatura
La miniatura hace la pregunta; el título dice qué es, cuánto dura el desafío y las palabras que la gente busca. Forma que le gusta a la persona: **número + JUEGOS MENTALES + promesa** (modelo que eligió: "15 Acertijos que pueden mantenerte despierto toda la noche"; el nuestro: "20 JUEGOS MENTALES que te dejarán pensando toda la noche"; con palabras propias, sin copiar). Fondo blanco: resalta mucho en la pantalla oscura del teléfono (`blanca`, con piezas recortadas: `"recorte": true`). Sin porcentajes inventados ("solo el 1 %").

## Cómo se hace
1. `node herramientas/foto.mjs <juego> <fotos.json>`: foto limpia del mundo con cámara propia (código opcional para mover piezas o agregar luz).
2. `node herramientas/miniatura.mjs <capas.json>`: texto, opciones y sombras sobre la foto. Sale en `out/mini-<nombre>.jpg`.
3. Probarla en chico y mezclada con miniaturas reales del nicho.
Ejemplo completo: `juegos/largo1/miniaturas/`. Entregar siempre tres ideas distintas con una recomendada: YouTube permite comparar hasta tres en videos largos, si el canal tiene la función.

## Palabras para el título (revisado el miércoles 30, gratis)
**"Juegos mentales" sirve** para un video con juegos mezclados: lo describe, YouTube la sugiere al escribir y hay un título muy visto con esa forma. De 20 resultados del último año, solo 8 la llevan en el título. En contra: también trae programas de TV, videos para niños y psicología. "Acertijos" mueve más, pero promete otra cosa (el nuestro tiene pocos de lógica). "Retos mentales" y "desafío mental" no aparecen como sugerencias. Muestra chica (20 videos por palabra): orienta, no prueba. Son palabras de búsqueda: van en el título, nunca en la voz.
