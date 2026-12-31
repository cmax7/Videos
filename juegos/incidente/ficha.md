# Ficha de incidente: "¿Qué pasa en tu cerebro al masturbarte?"

Prueba única pedida por la persona el miércoles 30: historia narrada con el estilo visual de la referencia del Sahara (`docs/REFERENCIAS.md`), con **su guion y su audio sin tocar** (`prima.mp3`, en la raíz de su Drive; hay otro, `prima 2.mp3`, no usado). No es un juego: no aplican las reglas de gancho, niveles ni llamados.

**Cómo está hecho:** 48 planos en 76,4 s, cada uno empieza con su palabra (`palabras.json`, segundo exacto de cada una). Dibujo 3D propio: contorno negro parejo, color en dos tonos, caras dibujadas a mano en un lienzo.
- `toon.mjs` motor de dibujo · `cara.mjs` expresiones · `persona.mjs` esqueleto y reparto (él, prima, mamá, tía, estatua, corteza prefrontal, mono) · `sitios.mjs` escenarios · `planos.mjs` actuación y cámaras · `letra.mjs` subtítulos y dibujos encima · `audio.py` música por escenas y efectos.
- Sirve para otras historias: cambiar `palabras.json`, `planos.mjs` y los colores del reparto.

**Decisiones:** los dos son adultos y se ve en pantalla (19 y 20 años). Lo íntimo nunca se muestra: se apaga la luz, aparece un mono contra la luna y entramos al cerebro. En pantalla la palabra va como "MAST*RBARTE" para que las redes no lo frenen. Ella no da ninguna señal: el chiste es solo de él.

**Gags:** la estatua con la paloma, "0 cm", "come cabritas: ¿señal?", el bostezo, la telaraña a los 30 minutos, la corteza prefrontal con megáfono, el mono que baja la palanca, la lista de temas a repasar.

**El final empalma con el comienzo:** termina en el ojo con que empieza.

**Efectos y voz:** se regeneran con earshot (`out/sonidos/inc`). La voz va en `out/voz/prima.mp3`.

## Versiones
| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | miércoles 30 | Primera completa |

## Aprobaciones
- [ ] Video
- [ ] Textos, fecha, redes y canal
