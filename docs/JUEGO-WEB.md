# Juegos jugables en internet: punto de partida

Escrito el martes 29 de diciembre de 2026 en la noche. Se trabaja en su propia sesión, aparte de la de los videos. Nada de esto está construido todavía.

## OJO: ya existe una web (encontrada el miércoles 30)
La hizo otra sesión el lunes 28 ("Comencemos a programar el sitio web..."). Vista previa privada de la persona, artefacto "Nejo Shorts". Tiene cinco retos jugables (bolita, cartas, autos, pingüino y volcán), reto diario, racha, medallas y niveles. Según esa sesión, pasó partidas automáticas y falta probarla en un teléfono real. El código no está en este repositorio: carpeta `nejo-shorts` de esa sesión, un zip entregado en ese chat y los archivos del artefacto. **No partir de cero:** lo nuevo, como los vasos de agua, se suma ahí. Falta la opinión de la persona.
"Primer paso propuesto" y "nada construido", más abajo, quedaron superados por esto.

## Decisiones de la persona (miércoles 30 de diciembre)
1. **Primero, un video largo de YouTube** para probar el formato: juegos y también quiz de cultura general. Plan en `docs/VIDEO-LARGO.md`.
2. **Después, la página propia con nuestros juegos, ANTES de publicar en un portal conocido:** quiere darle la bienvenida a la gente en su propio espacio. Reemplaza el orden de "La idea".
3. Pocos anuncios al comienzo, para probar si funcionan.
4. **Para atraer gente:** videos de juegos con nuestro estilo que al final inviten a seguir jugando. No un video que solo anuncie que existe la página. La forma exacta se conversa.

## Por qué
La persona quiere **ganar dinero** con este contenido ("si no, sería tiempo perdido"). Vender videos a marcas quedó **descartado por la persona**: no volver a proponerlo. El foco es que el dinero venga de la gente que juega.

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
