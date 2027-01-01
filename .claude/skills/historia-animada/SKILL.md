---
name: historia-animada
description: Convierte una idea, un guion o una voz lista en un video vertical de historia narrada con dibujo animado 3D, terminado y revisado, sin aprobaciones intermedias ni rondas de correcciones. Usar cuando la persona pegue un guion narrado o una idea de historia, diga que hay un audio o una voz lista en Drive, pida una "historia animada", "video estilo El incidente" o "como el de Tenemos que hablar", o pida cambios a una de estas historias. NO es para los juegos y retos de Nejo Shorts (esos usan nuevo-video).
---

# De una idea o un guion a una historia animada

Es un estilo aparte, para otras cuentas. Las reglas de los juegos (gancho en pregunta, niveles, "Comenta", "Sígueme") NO aplican. Sí aplican las de trato con la persona, honestidad, permisos y repositorio público de `CLAUDE.md`.

**La persona pidió no tener que iterar:** la versión 1 tiene que salir al nivel de "Tenemos que hablar" v4. No preguntar nada que se pueda decidir; anotar la decisión y contarla al entregar.

**Antes de empezar:** leer `docs/HISTORIAS-NIVEL.md` (la vara y lo que corrigió) y `motor/historia/GUIA.md`. Tener abierto `juegos/hablar/planos.mjs`: es el modelo de contactos, ritmo y chistes, y sus ayudas están en `motor/historia/ayudas.mjs`. Decir en una línea qué se entendió y cuánto tarda (medido: 96 s de video se graban y revisan en 45 a 55 minutos; armar los planos va aparte).

**En una sesión nueva:** antes de nada, seguir "Preparar una sesión nueva" de `docs/COMO-SE-HACE.md` (entorno **videos-reto**, dependencias y `puente.local.json`) y `bash herramientas/sonidos.sh`. Para cambiar un video ya entregado, bajar su `<id>-mudo.mp4` de Drive a `out/`.

**La cadena:** `nueva-historia.mjs` → `historia-completa.sh <nombre> preparar` → escribir planos y sonido → `historia-completa.sh <nombre> revisar` hasta que diga PASA → mirar las hojas y corregir → `historia-completa.sh <nombre> grabar` → mirar el video final → Drive, chat y aviso.

## 1. Qué trajo la persona
Si dice que dejó algo en Drive, está en "Historias 3D / 1 Entrada".
- **Un guion:** es suyo. No se reescribe. Si algo no se entiende o es falso, se dice y se propone SOLO ese pedazo.
- **Una idea:** escribir el guion (60 a 90 s, unas 200 palabras, segunda persona, frases cortas). Cada palabra difícil se explica al nombrarla y una cosa causa la siguiente. El humor sale de la propia historia, no de comparaciones ajenas. Terminar en un remate que devuelva al comienzo.
- **Un audio:** se usa tal cual (Drive → `out/voz/<nombre>.mp3`). Transcribirlo a `guion.txt`.
- **Sin audio:** la voz elegida es **Antonio de ElevenLabs** (`voice_id` y pasos en `docs/HISTORIAS-NIVEL.md`, "Voz con ElevenLabs"); guardarla en `out/voz/<nombre>.mp3`. Ya dio permiso para unos 700 créditos por historia (una toma); más que eso, preguntar. Sin el conector, hacer una provisoria con `voz-historia.py` para no detenerse, y avisar que puede reemplazarla: al cambiar el audio y repetir el paso 3, los planos se calzan solos.
- **Personajes:** si hay deseo, pareja o alcohol, son adultos y se ve en pantalla (ficha con la edad). Lo íntimo nunca se muestra: se corta a otra imagen que lo diga con humor.

## 2. Preparar
`node herramientas/nueva-historia.mjs <nombre> "Título"` y llenar `guion.txt` (un párrafo por línea) y la lista de planos de la ficha: cada frase con su imagen, su chiste y su cámara.

## 3. Voz y tiempos
`bash herramientas/historia-completa.sh <nombre> preparar`. Con audio de la persona, dejarlo antes en `out/voz/<nombre>.mp3`; sin audio, hace la voz desde el guion. Leer los MIRAR: una frase de más puede ser una indicación de escena leída por error; se corta entre dos silencios y se actúa en imagen.

## 4. Planos
Empezar `planos.mjs` con `export const FISICA = 1` y usar las ayudas de contacto de la guía ("Física"): nada se pone a ojo cerca de una mano. Si hay una pausa entre dos frases, la pausa es del plano anterior, para que la acción termine.
Un plano por idea, de 1 a 3 s, que empieza en su palabra con `en('frase')`. Reutilizar escenarios, personajes y objetos de la biblioteca; crear lo que falte en `motor/historia/` si sirve para otras historias. Mirar cuadros sueltos mientras se arma: `JUEGO=<nombre> node motor/render.mjs still 3.2 5.1`.

## 5. Sonido
Leer "Música y voces de los personajes" en `docs/HISTORIAS-NIVEL.md`. Modelo aprobado: `juegos/curvas/audio.py` y `juegos/curvas/voces.py` (copiarlos y cambiar canciones, tramos y efectos).
`node herramientas/eventos-historia.mjs <nombre>` y `audio.py`: dos canciones de verdad que vuelven y se cortan en el compás (NO un clima por escena), volumen parejo, silencio antes del remate y efectos en su frase. Voz cerca de 19 dB sobre la música (la persona pidió bajar el fondo; no subirlo). Cada personaje que habla, con su propia voz. Buscar golpes de volumen con una segunda escucha y suavizarlos antes de entregar. Si la música es CC BY, el crédito va en el texto de la publicación.

## 6. Revisión automática y con ojos (dos vueltas como mínimo, antes de grabar)
1. `bash herramientas/historia-completa.sh <nombre> revisar`. Arreglar todo hasta que diga PASA. En `permitidos.json` va solo lo que es a propósito, con su razón.
2. Mirar TODAS las hojas `out/control-<nombre>-*.jpg` (inicio, medio y final de cada plano) con la lista "Lo que se mira con ojos" de `HISTORIAS-NIVEL.md`, plano por plano y por escrito. En los contactos, mirar de cerca con `hoja-historia.mjs` a escala .42.
3. Arreglar y repetir el paso 1. Los "SALTA" de `fallas-historia.mjs` se miran uno por uno.
4. `node herramientas/comprobar.mjs <nombre>` sin errores (`final.sh` lo repite, junto con el control, y no graba si falla).

## 7. Grabar y entregar
`bash herramientas/historia-completa.sh <nombre> grabar` en segundo plano (si se corta, repetirlo sigue donde iba). Después, mirar el video completo en tiras de 4 cuadros por segundo: si algo quedó mal, regrabar ese pedazo ANTES de entregar. Entregar en un solo mensaje el **enlace de Drive** del video (pedido de la persona, viernes 1: nada de la copia liviana en el chat), qué se decidió y el texto para publicar. Subirlo a Drive, carpeta "Historias 3D / 4 Videos" (identificadores en el documento privado). Avisar al teléfono. Terminar con una sola pregunta.
Subir a Drive el video a "4 Videos / 2 Aprobados, sin publicar" cuando lo apruebe (antes, suelto en "4 Videos"; al publicarse, "1 Publicados"; las de Instagram, "3 Historias de Instagram con encuesta") y `out/<id>-mudo.mp4` a "5 Para editar por partes (no tocar)": sin ese archivo, otra sesión tendría que grabar todo para cambiar un detalle.

## 8. Cambios
**Un cambio puntual se graba por partes** (pedido de la persona, jueves 31): id nuevo en `plan.mjs`, `node herramientas/por-partes.mjs <nombre> <id anterior> <planos que cambiaron>` y `final.sh`. Decir cuántos pedazos se regraban y cuánto tarda.
**Corregir no es rediseñar.** Si a la persona le gustó el ritmo o el estilo, cortes, cámaras, chistes y subtítulos quedan congelados (`CORTES` en `juegos/hablar/planos.mjs`) y solo se toca el error. Antes de grabar, comparar lado a lado la versión anterior y la nueva en los mismos segundos.
Anotar en `docs/CAMBIOS.md` la causa de fondo, aplicarla a todo el video y regrabar solo lo que cambió: copiar a `out/trozos-<id nuevo>/` los pedazos que siguen iguales (288 cuadros cada uno) con su `huella`. Publicar o programar SOLO con un sí explícito, y preguntar siempre en qué cuenta.
