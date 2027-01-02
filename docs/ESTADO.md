# Estado del proyecto

Actualizado: viernes 1 de enero de 2027, 12:10 (Chile). Aquí va solo lo vigente; el historial de cada video está en `juegos/<juego>/ficha.md`. Antes de afirmar algo sobre la programación, comprobarla con `vidiq_social_post_list` (gratis).

## Calendario
| Cuándo | Video | Carpeta | Estado |
|---|---|---|---|
| Vie 1, 21:00 | La bolita salta, tres niveles, 39 s | `bolita` | PUBLICADO en las tres |
| Sáb 2, 13:00 | **Largo 1:** 20 juegos mentales, 6:26, horizontal | `largo1` | Programado, solo YouTube |
| Sáb 2, 14:00 | **Autos 10, rojo y azul**, con la Marcha turca y el saludo de año nuevo, 54,3 s | `autos` (`VIDEO=autos-10`) | Programado en las tres |
| Dom 3, 21:00 | La bolita, cinco niveles (copia), 51 s | `cinco2` | Programado en las tres. Se evalúa el miércoles 6 a las 21:00 |
| Lun 4, 10:00 | El templo perdido, 46 s | `templo` | Programado en las tres. Comparar su retención |
| Lun 4, 14:00 | Karting 3, tres niveles, 64,5 s | `karting3` | Programado en las tres |
| Lun 4, 18:00 | ¿Qué vaso se llena primero?, 53,4 s | `agua` | Programado en las tres |
| Sin fecha | Mapache v1, 43,5 s | commit `ac3269a` | En reserva. No borrar |

**Programados el viernes 1 (04:10) con su sí, dicho en otra sesión y verificado:** los tres del lunes 4, en Instagram, TikTok y YouTube. Instagram y TikTok van SIN la pregunta del comienzo ni "Dime la verdad" (así lo pidió). Cuatro horas entre videos, a prueba unas semanas. A las 04:42 pidió cambiar el orden (templo primero, después karting). Cambiado en las tres (10 créditos de vidIQ, con su sí).

**Martes 5:** libre. Los pies que saben frenar se adelantó al viernes 1 a las 12:00, porque la persona pidió un video para hoy.

No programar nada más hasta que la persona lo pida.

"Programado en las tres": en YouTube el video ya está subido y se hace público solo; para saber si ya es público: `curl "https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID"` da 200 si es público y 403 si sigue privado (gratis).

Vistas exactas de YouTube, gratis: `curl "https://www.youtube.com/feeds/videos.xml?channel_id=<id del canal>"` (el id está en el documento privado); la página pública solo muestra cifras redondeadas.

**Ya publicados:** auto rojo y auto amarillo (`autos`), vasos 1 (`vasos`), as de corazones (`cartas`), ritmo con los pies (`pies`), pingüino (`pinguinos`), dos tableros (`dobles`) karting neón (`pedales`, lunes 28, 13:00) números del 1 al 25 (`cerebro`, lunes 28, 21:00; confirmado en las tres) y la N entre las M (`letras`, martes 29, 13:00; confirmado en las tres) ¿Qué se robó?, mapache v2 (`mapache`, martes 29, 21:00; confirmado en las tres) y el expreso de medianoche (`expreso`, miércoles 30, 13:00; confirmado en las tres) y dos autos a la vez (`autos`, miércoles 30, 21:00; Instagram y YouTube confirmados, TikTok figura entregado) y karting 2, Venecia (`karting2`, jueves 31, 13:00; Instagram y YouTube confirmados, TikTok figura entregado) y los pies que saben frenar (`frena`, viernes 1, 12:00; Instagram y YouTube confirmados, TikTok figura entregado).
**Auto verde:** descartado. NUNCA publicar.
**Archivos finales:** Drive, "Videos Reto HD", ordenada el viernes 1: cómo se usa, en `docs/PUBLICAR.md`.

## Reglas nuevas a partir de la pelota roja (sin aprobar)
Desglose en `docs/REFERENCIAS.md`. El video hecho para probarlas se descartó y se borró completo a pedido de la persona (lunes 28): no volver a proponer esa idea. Las propuestas siguen sin ser reglas.

## Rechazados el martes 29: colores, gemas y faroles
Hechos de noche por encargo (entrenar la mente). Los vio terminados y dijo "no me gustaron", sin explicar por qué. No se publican ni se ofrecen de nuevo. El código sigue en `juegos/` hasta que diga si se borra. Sirven por separado `motor/comun/nivel.mjs`, `motor/comun/letras3d.mjs` y `herramientas/pausas.py`.

## Cómo ganar dinero (conversación abierta, martes 29 en la noche)
- **Descartado por la persona:** vender videos-juego a marcas, chicas o grandes. Razones: pocos seguidores y la gente de acá desconfía de ese tipo de propuestas. No volver a proponerlo.
- **YouTube:** desde el 1 de febrero de 2027, quien entre al programa necesita 20 millones de vistas de Shorts en 90 días (hoy 10); el nivel de 500 suscriptores y 3 millones sigue igual y no paga anuncios. Los anuncios de Shorts pagan muy poco en Latinoamérica.
- **TikTok** no paga por vistas en Chile. **Facebook** es por invitación y Chile figura habilitado (sin confirmar en la fuente oficial).
- **Foco elegido:** juegos jugables en internet. Se conversa y trabaja en otra sesión; el plan está en `docs/JUEGO-WEB.md`. Para más adelante: versión en inglés.

## Lo que viene
**VIDEO LARGO APROBADO, versión 3** (`juegos/largo1`), miércoles 30. Sin efectos nuevos (así lo quiso). Rechazó la miniatura: la elegida es la primera "¿VES LA C?" (`letras`), sin "Desafío mental"; ya cambiada en YouTube; título APROBADO: "20 JUEGOS MENTALES que te dejarán pensando toda la noche". Paquete completo (ficha); PROGRAMADO para el sábado 2 a las 13:00, solo YouTube (textos en la ficha). La persona ya marcó en Studio "no es contenido para niños" (jueves 31). Sale SIN pantalla final: no la pudo añadir y dijo que por ahora es irrelevante; no insistir. La 1 le gustó, pero pidió pulir mucho la estética, que cada frase tenga su recurso visual y un cierre propio de video largo ("Suscríbete", sin mandarlo). En Drive, "Videos Reto HD", con su miniatura. Textos en `juegos/largo1/ficha.md`. No publicar sin su sí.
**Sesión aparte: videos del nicho de dinero** (pedida el miércoles 30, rama `claude/videos-dinero`, datos en `docs/NICHO-DINERO.md`). Aquí no se trabaja ese tema.
**Investigación de formatos largos** (pedida el miércoles 30): `docs/FORMATOS-LARGOS.md`. Recomendación sin aprobar: simulaciones reales con apuesta del espectador. La persona NO quiere ceñirse a nuestro estilo porque sí.
**Página de juegos** (informado por la sesión de juegos web el miércoles 30): publicada en https://juegos.nejoshorts.workers.dev, con ocho juegos; versión nueva desde el jueves 31 (nueve juegos, torres, ranking y puntaje mental, según esa sesión), que la persona mostrará a gente conocida para recibir comentarios. Enlace por video: `/?v=largo1`. NO ponerla en descripciones ni perfiles hasta que la persona la pruebe y lo pida.
**Historias animadas 3D (estilo aparte, para otras cuentas).** Desde el jueves 31 las lleva OTRA sesión ("Historias animadas 3D", rama `claude/historias-3d`): aquí no se tocan. "El incidente" v3 APROBADO el jueves 31 (`juegos/incidente`), sin publicar ni programar: falta que la persona diga cuenta, textos y fecha. El estilo quedó como sistema: orden `historia-animada`, motor en `motor/historia/`, plantilla `juegos/ninja` (probada de punta a punta: guion, voz, tiempos, sonido y video) y carpeta en Drive "Estilo historias 3D" (LÉEME, guía, catálogo, plantilla de guion, copia del motor y videos). Pendiente si lo pide: una voz propia por cuenta y más escenarios.

**Segunda historia 3D: "Tenemos que hablar"** (`juegos/hablar`, rama `claude/historias-3d`): versión 4 APROBADA el jueves 31: "este es el nivel que quiero siempre". Sin publicar ni programar: falta que diga cuenta, textos y fecha. De ahí salió la cadena automática (`docs/HISTORIAS-NIVEL.md`, `historia-completa.sh`, `control-historia.mjs`). Un cambio puntual se graba por partes en unos 9 minutos (`por-partes.mjs`; el material está en Drive, carpeta 5). Pasado a la rama principal el jueves 31 con su sí, sin las órdenes `ig-*` de Instagram, que quedan solo en `claude/historias-3d`.

**La bolita, cinco niveles** (`juegos/cinco`), pedida el miércoles 30: versión 2 terminada (51 s, el giro ahora cuesta) y entregada, en Drive "La bolita - 5 niveles - v2.mp4": pidió dejarla tal cual. Además, una copia (`juegos/cinco2`) con el comienzo de la primera bolita y la voz del cierre más alta, en Drive "La bolita - 5 niveles - copia con comienzo original.mp4"; **la copia quedó APROBADA para publicar**, con sus textos, y programada para el domingo 3 a las 21:00 en las tres redes. Si a los 3 días (miércoles 6, 21:00) no rinde, se publica la primera, ofreciendo antes cambiarle la mezcla. Mismo juego y misma respuesta: no publicar las dos cerca. Después de ella no se produce nada hasta mirar juntos los resultados el viernes 1.
**Siguiente idea corta, sin elegir:** paraguas rojo entre cientos de paraguas blancos. Sugerencia según los diez canales (`docs/REFERENCIAS.md`): seguir UNA sola pieza de color entre una multitud de iguales. NO con faroles: ese mundo está rechazado.
**Video largo horizontal para YouTube** (juegos mezclados con cultura general): lo informó la sesión de juegos web la noche del martes 29 (fecha 30 en el plan). Plan en `docs/VIDEO-LARGO.md`, rama `claude/juegos-web`; la lista de 20 niveles es propuesta, no aprobada. La persona lo pidió aquí el martes 29.
**Pendiente técnico:** la sombra detrás de los textos (`textos()` en `escena.mjs`) aparece y desaparece de golpe; darle entrada y salida suaves en el próximo video.
La bolita que salta (`juegos/bolita`) quedó aprobada y programada el martes 29. El viernes 1 en la mañana se miran juntos los resultados de la semana. Proceso nuevo desde el martes 29: la persona da una idea y recibe un video completo (orden `nuevo-video`). La votación en historias queda guardada hasta tener más formatos.

## Pendientes
1. **Auditoría:** hecha el lunes 28 en `docs/AUDITORIA.md`; cifras en el documento privado. Aprobó las cuatro propuestas (lista del gancho y estilo de textos ya en `CLAUDE.md`). La persona NO quiere usar vidIQ para esto.
2. **Todos los textos se rehacen después de la auditoría** (pedido de la persona, lunes 28), incluidos los del templo y el karting 3. NO programarlos.
3. **TikTok ya no se toma en consideración** (decisión de la persona, jueves 31: "no está funcionando este contenido ahí"). No se mide, no entra en el informe diario ni en las conclusiones, y queda anulada la comparación del martes 5. Los tres ya programados (karting 2, la bolita salta y cinco2) SÍ salen ahí: lo confirmó el jueves 31.
4. **Historias de Instagram:** las maneja Claude por Metricool (sin probar), cada una con su sí. La persona descartó el adelanto recortado de un video (lunes 28): una historia tiene que dar algo por sí sola, no ser un aviso. Se le dieron opciones y falta que elija. Para el archivo hace falta un enlace público: su Drive es privado. **Jueves 31:** pidió una historia como "medio teaser" del video del viernes: hecha en dos partes (`juegos/previa`), que se juega sola y al final abre los tres niveles. En Drive "Historias / Historia 2". NO era lo que pedía: quiere una historia que INVITE a ver la publicación. Se está planeando con ella antes de producir; ofreció usar ElevenLabs.
   **Viernes 1:** pidió una historia como las de encuesta de las historias 3D, pero para los juegos. Hecha para La bolita salta (`juegos/encuesta`, 15,3 s), versión 1 NO convenció: no se sube. La reemplaza `juegos/duelo` ("¿Quién se distrae más: tú o tu mejor amigo?", 7,6 s, para Los pies que saben frenar), versión 1 por aprobar.
   **Viernes 1, lo que quiere de las historias:** simples, directas y frecuentes, para que se sepa que el canal está vivo. Dos formatos: aviso en imagen ("NUEVO VIDEO", `node herramientas/aviso.mjs`, textos en `juegos/avisos.json`) y video corto con encuesta (`juegos/duelo`). Hechos los avisos de los ocho videos ya programados, en Drive "4 Historias / 2 Avisos de video nuevo"; los sube la persona. ACEPTADOS.
   **Duelo de las bolitas** (`juegos/duelo2`, "tú o tu pareja", para La bolita salta): versión 4 (7,75 s, 20 % más lenta), SUBIDA por la persona el viernes 1, igual que la de los pies. **Duelo:** versión 4 (letra del canal), en Drive "Historias"; la sube la persona. **Letra del canal** decidida el viernes 1 (ver `CLAUDE.md`): rige para los videos nuevos.
5. **Cuando salga cada video:** comprobarlo con `vidiq_social_post_status` (gratis; los postId están en el documento privado) y mover su archivo a "1 Publicados".
6. **Cuando se publique el templo:** comparar su retención con los anteriores.
7. **Ritmo con los pies está privado en YouTube A PROPÓSITO** (no rendía y la gente comentaba que no entendía). No hacerlo público. En YouTube los de pies necesitan otro gancho, que explique qué hacer sin leer.
8. **Prueba limpia aprobada:** rehacer solo el comienzo de `dobles` (flechas, bolitas grandes y cerca) y volver a publicarlo.

## Decisiones vigentes
- **Informe diario de números** a las 10:43 en el chat (tarea programada "Informe diario de Nejo Shorts", creada el lunes 28). Sin créditos; cifras solo en el documento privado.
- Instagram es la vara principal. Un video aprobado queda en reserva hasta que la persona pida programarlo.
- Historias: tener siempre una activa. Pregunta y respuesta se suben una seguida de la otra. Con encuesta (no cuestionario). Archivos en Drive, "Videos Reto HD" > "Historias".

## Ideas guardadas
- Juegos: barco vikingo, duelo samurái, volante, salar, rally, caja fuerte, baile de máscaras.
- Página web donde la gente juegue estos mismos juegos, cuando los videos demuestren que funcionan.
- Referencias: no son para copiar, sino para ver qué técnicas sirven en NUESTRO estilo. Del video de motion graphics: estela al entrar y salir, objetos con peso, letras 3D de materiales distintos y un cambio visual cada 1 o 2 segundos en los momentos sin juego.

## Próximo video: los autos y la bocina (idea explicada el viernes 1, por confirmar)
- El límite semanal de la persona se renueva el martes 5: no producir antes. El informe diario sigue.
- **Regla:** "Sigue al auto rojo, pero si otro toca la bocina, ¡cámbiate a ese!" El que toca la bocina enciende las luces, para que se entienda sin sonido. ("Al de al lado" se descartó: no se sabe a cuál.)
- **Niveles:** 1, una bocina y colores a la vista; 2, todos iguales y dos bocinas; 3, trampa: con sirena NO se cambia.
- **Comienzo:** en el primer segundo alguien sigue al equivocado. **Música:** Guillermo Tell de Rossini, versión propia. **Final:** en qué número quedó.
- Antes, mirar el resultado de `autos-10` (sábado 2, 14:00).
