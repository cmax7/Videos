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

## Parte 2: datos (Instagram y TikTok ya cargan; falta el análisis)
- **Metricool conectado el lunes 28** (plan gratis, sin créditos) con las tres cuentas correctas: @nejoshorts en Instagram y TikTok, y el canal de YouTube. Tardó varias horas en cargar el historial. En Instagram la retención completa (IGRE27) llega vacía: usar 28 y 30.
- Herramientas: `getBrandSettings` (da el id de la marca), `getAnalyticsDataByMetrics`. Métricas útiles por video:
  - Instagram: IGRE02 fecha, 03 texto, 23 vistas, 11 alcance, 24 tiempo medio, 27 retención, 30 los que se van antes de 3 s, 28 los que siguen después de 3 s, 21 compartidos, 12 guardados, 10 me gusta, 07 comentarios. Historias: IGST02 a 13.
  - TikTok: TKPO02 fecha, 05 texto, 07 vistas, 11 alcance, 13 porcentaje que lo ve entero, 15 tiempo medio, 10 compartidos (puede que algunas solo lleguen con cuenta de empresa).
  - YouTube: YTVP02 fecha, 17 título, 06 vistas, 08 duración media, 09 me gusta, 11 comentarios, 12 compartidos. No trae la curva de retención.
- **Historias:** `createScheduledPost` acepta Instagram tipo STORY con video y etiqueta de IA, publicada sola; con encuesta, `autoPublish: False` avisa en la app de Metricool y la persona la termina. El video tiene que estar en un enlace público, o en Drive si la persona vincula su Drive en Metricool. Sin probar. Límite gratis: 20 publicaciones al mes, así que solo para historias. Siempre con un sí explícito antes.
- Con los datos, contrastar cada hipótesis de arriba: retención, envíos y guardados por video.
- **Pregunta de la persona para los datos (lunes 28):** ¿seguimos con este estilo de textos o hay que cambiarlo? Comparar los textos ya publicados entre sí. Límite: el texto no se puede separar del todo del video; mirar búsqueda (TikTok TKPO21), alcance y compartidos, y si hace falta probar un cambio por vez. Los textos del templo y del karting 3 esperan esto.
