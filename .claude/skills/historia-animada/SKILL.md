---
name: historia-animada
description: Convierte una idea, un guion o un audio en un video vertical de historia narrada con dibujo animado 3D (el estilo de "El incidente"), completo y sin aprobaciones intermedias. Usar cuando la persona pida una "historia animada", "video estilo El incidente", "como el de la prima", traiga un guion narrado o un audio para animar, o pida cambios a una de estas historias. NO es para los juegos y retos de Nejo Shorts (esos usan nuevo-video).
---

# De una idea o un guion a una historia animada

Es un estilo aparte, para otras cuentas. Las reglas de los juegos (gancho en pregunta, niveles, "Comenta", "Sígueme") NO aplican. Sí aplican las de trato con la persona, honestidad, permisos y repositorio público de `CLAUDE.md`.

**Antes de empezar:** leer `motor/historia/GUIA.md` completa. Vale oro mirar `juegos/ninja` (corta, es la plantilla) y `juegos/incidente` (larga, aprobada). Decir en una línea qué se entendió y cuánto tarda (medido: una historia de 90 s se graba en 17 minutos; armar los planos toma más).

## 1. Qué trajo la persona
Si dice que dejó algo en Drive, está en "Estilo historias 3D / 1 Entrada".
- **Un guion:** es suyo. No se reescribe. Si algo no se entiende o es falso, se dice y se propone SOLO ese pedazo.
- **Una idea:** escribir el guion (60 a 90 s, unas 200 palabras, segunda persona, frases cortas). Cada palabra difícil se explica al nombrarla y una cosa causa la siguiente. El humor sale de la propia historia, no de comparaciones ajenas. Terminar en un remate que devuelva al comienzo.
- **Un audio:** se usa tal cual (Drive → `out/voz/<nombre>.mp3`). Transcribirlo a `guion.txt`.
- **Sin audio:** hacer la voz con `voz-historia.py` para no detenerse, y avisar que puede reemplazarla: al cambiar el audio y repetir el paso 3, los planos se calzan solos.
- **Personajes:** si hay deseo, pareja o alcohol, son adultos y se ve en pantalla (ficha con la edad). Lo íntimo nunca se muestra: se corta a otra imagen que lo diga con humor.

## 2. Preparar
`node herramientas/nueva-historia.mjs <nombre> "Título"` y llenar `guion.txt` (un párrafo por línea) y la lista de planos de la ficha: cada frase con su imagen, su chiste y su cámara.

## 3. Voz y tiempos
`python3 herramientas/voz-historia.py <nombre>` (solo si no hay audio) y `python3 herramientas/palabras.py <nombre>`. Mirar las diferencias entre voz y guion. Los tiempos se calzan solos con el silencio real de la voz (si el `palabras.json` es antiguo: `python3 herramientas/afina.py <nombre>`).

## 4. Planos
Empezar `planos.mjs` con `export const FISICA = 1` y usar las ayudas de contacto de la guía ("Física"): nada se pone a ojo cerca de una mano. Si hay una pausa entre dos frases, la pausa es del plano anterior, para que la acción termine.
Un plano por idea, de 1 a 3 s, que empieza en su palabra con `en('frase')`. Reutilizar escenarios, personajes y objetos de la biblioteca; crear lo que falte en `motor/historia/` si sirve para otras historias. Mirar cuadros sueltos mientras se arma: `JUEGO=<nombre> node motor/render.mjs still 3.2 5.1`.

## 5. Sonido
`node herramientas/eventos-historia.mjs <nombre>` y `audio.py`: un clima por escena, silencio antes del remate y efectos en su frase. Voz cerca de 19 dB sobre el resto (la persona pidió bajar el fondo; no subirlo).

## 6. Revisión propia (no saltarse nada: aquí se cayó la primera versión)
1. `node herramientas/fallas-historia.mjs <nombre>`: 0 "APARECE", "DESAPARECE" o "CRUZA EL MURO". Los "SALTA" se miran uno por uno.
2. `node herramientas/choques-historia.mjs <nombre>`: mirar cada aviso; solo quedan contactos buscados.
3. Borrador completo (`JUEGO=<nombre> ESCALA=.4 node motor/render.mjs video 12 4`) y mirarlo en tiras de 4 cuadros por segundo.
4. En cada contacto (cama, sofá, mesa, puerta, ropa, otra persona), mirar de cerca por dónde pasan brazos y piernas.
5. Nada tapa caras ni subtítulos. Los objetos siguen donde quedaron entre un plano y otro.
6. `node herramientas/comprobar.mjs <nombre>` sin errores.

## 7. Grabar y entregar
`bash herramientas/final.sh <nombre>` en segundo plano (si se corta, repetirlo sigue donde iba). Entregar en un solo mensaje el video, qué se decidió y el texto para publicar. Subirlo a Drive, carpeta "Videos Reto / Estilo historias 3D / 4 Videos" (identificadores en el documento privado). Avisar al teléfono. Terminar con una sola pregunta.

## 8. Cambios
**Un cambio puntual se graba por partes** (pedido de la persona, jueves 31): id nuevo en `plan.mjs`, `node herramientas/por-partes.mjs <nombre> <id anterior> <planos que cambiaron>` y `final.sh`. Decir cuántos pedazos se regraban y cuánto tarda.
**Corregir no es rediseñar.** Si a la persona le gustó el ritmo o el estilo, cortes, cámaras, chistes y subtítulos quedan congelados (`CORTES` en `juegos/hablar/planos.mjs`) y solo se toca el error. Antes de grabar, comparar lado a lado la versión anterior y la nueva en los mismos segundos.
Anotar en `docs/CAMBIOS.md` la causa de fondo, aplicarla a todo el video y regrabar solo lo que cambió: copiar a `out/trozos-<id nuevo>/` los pedazos que siguen iguales (288 cuadros cada uno) con su `huella`. Publicar o programar SOLO con un sí explícito, y preguntar siempre en qué cuenta.
