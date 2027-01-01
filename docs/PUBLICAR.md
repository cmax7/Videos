# Publicar con vidIQ

Solo con un sí explícito de la persona sobre el video, el texto, la fecha y las redes. Publicar, programar y listar no gasta créditos; las estadísticas gastan 5 por consulta.

1. `vidiq_social_account_list`: cuentas conectadas de YouTube, Instagram y TikTok.
2. `vidiq_video_upload` (localFile), luego `bash herramientas/subir-vidiq.sh archivo 'URL'`, y volver a llamar con el `uploadId` hasta que diga `ready`.
3. `vidiq_social_post_draft_create` con las tres redes y la misma hora (`publishAt` con `-03:00`):
   - YouTube: `title`, `text`, `privacyStatus: public`, `containsSyntheticMedia: true`, `categoryId: 20`, `tags`.
   - Instagram: `isAiGenerated: true`.
   - TikTok: `text` propio, `privacyLevel: PUBLIC_TO_EVERYONE`, `allowComment: true`, `musicUsageConfirmed: true`, `isAiGenerated: true`. Son elecciones de la persona: todos, con comentarios y música aceptada. Volver a preguntar si cambian.
4. `vidiq_social_post_publish` y comprobar con `vidiq_social_post_status`.

## Detalles que confunden
- Las tarjetas de vidIQ en el chat (borrador y publicar) son muy invasivas para la persona (domingo 27) y su tamaño no se puede cambiar desde aquí. Usar las menos posibles: mostrar los textos en el chat, y recién con el sí crear UN borrador con las tres redes ya definitivo y publicarlo en una sola llamada. No crear borradores antes de que los textos estén aprobados.
- En YouTube `scheduledFor` aparece vacío y el estado dice `completed` aunque el video todavía esté programado: es normal.
- YouTube acepta 3 subidas al día por esta vía; se renueva cerca de las 05:00.
- Para cambiar algo programado: `draft_update` con `replaceScheduled: true` y TODOS los ajustes, y publicar de nuevo con el `publicationId` nuevo.
- Horarios: 13:00 y 21:00 (decisión del sábado 26; antes era 22:00).
- Mover la hora de un video ya subido a YouTube cuesta 5 créditos con `vidiq_update_video`. Sin créditos, la persona lo cambia en YouTube Studio; no usar `draft_update`, que lo vuelve a subir y deja un duplicado.
- Nunca publicar el auto verde.
- Las historias de Instagram no se pueden publicar por vidIQ. Con Metricool sí (sin probar): ver `docs/AUDITORIA.md`.
- **TikTok (vigente, jueves 31):** la persona decidió no tomarlo en consideración. No se mide ni se analiza.
- **TikTok (antes):** la persona decidió el viernes 25 esperar a tener más de 10 videos antes de juzgarlo, y el sábado 26 revisó y no había ningún aviso en la cuenta. No volver a pedírselo.

## Videos largos (solo YouTube)
- `subir-vidiq.sh` sube por partes de 64 MB (446 MB en menos de dos minutos).
- **Miniatura:** `vidiq_upload_image` con el enlace público de GitHub (`raw.githubusercontent.com/.../miniaturas/elegida.jpg`), porque la red no deja enviar archivos a `mcp.vidiq.com`. El `imageId` va en `thumbnailImageId`.
- **A mano en YouTube Studio:** público (no es para niños) y pantalla final. vidIQ no los permite.
- Cambiar la miniatura de un video ya subido: `vidiq_update_video_thumbnail` con el enlace público (5 créditos, pedir el sí). Gratis: la persona la cambia en Studio.

## Aviso en historias
Al programar un video, hacer su aviso: agregarlo a `juegos/avisos.json` (segundo del video, título en dos líneas, pregunta corta, color y fondo) y `node herramientas/aviso.mjs <clave>`. Tarda menos de un minuto. Mirarlo, subirlo a Drive, "4 Historias / 2 Avisos de video nuevo (imagenes)", y mandarlo. Nada importante arriba de y 220 ni que revele la respuesta.

## Carpeta de Drive "Videos Reto HD" (ordenada el viernes 1, pedido de la persona: "ordenada e intuitiva")
- **1 Publicados, 2 Programados, 3 En reserva:** un solo archivo por video, la versión que vale. Nombre: número de orden de publicación, qué es y cuándo sale: `18 - Dos autos, rojo y azul (sab 2 ene, 14h).mp4`. Al publicarse se mueve a 1 sin cambiar el nombre. En reserva no llevan número.
- **4 Historias:** `1 Videos con encuesta`, `2 Avisos de video nuevo (imagenes)` y `3 Ya subidas`. Cuando la persona suba una, moverla a 3.
- **En la raíz del Drive, una carpeta por canal:** "Videos Reto HD" (juegos de Nejo Shorts; el puente no deja renombrarla), "Historias 3D" y "Canal de dinero (Money Town)". "Archivos internos (no tocar)" (antes "Videos Reto") guarda los datos privados, el historial y la configuración.
- **Nunca dejar archivos sueltos ni versiones viejas:** al subir una versión nueva, la anterior va a la papelera en el mismo momento. Mover y renombrar: `herramientas/drive.mjs`.
