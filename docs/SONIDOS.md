# Efectos de sonido reales
Pedido de la persona (miércoles 30): sumar efectos de sonido reales y sincronizados a los videos. Se instalan con `bash herramientas/sonidos.sh`.

**Orden para buscar un sonido:**
1. **Earshot** (`earshot make "a gold coin landing" -o out/sonidos/moneda.wav`): 922 sonidos reconstruidos desde grabaciones de dominio público. Se pide en inglés. Licencia MIT y uso libre. Skills `earshot` y `real-sound` en `.claude/skills/`.
2. **Real SFX** (skill `real-sfx`): elige, ajusta y pone cada sonido en su cuadro exacto, y saca la pista aparte. Sin biblioteca propia trae solo 936 sonidos de interfaz (CC0). Su repositorio no declara licencia para el código: se usa aquí, pero no se copia a este repositorio público.
3. **Openverse, la fuente principal cuando falta algo** (https://openverse.org): `python3 herramientas/openverse.py busca "crowd gasp"`. Por defecto solo CC0. Anota autor, licencia y origen. Confirmar la licencia en la página de origen antes de publicar.

**Reglas:** nada con licencia NC ni ND (el canal monetiza). Los tiempos salen de `plan.mjs`. Se mezcla con nuestro `audio.py` y el volumen aprobado no cambia: los efectos van bajo la voz. No podemos escuchar: se mide, se transcribe y se dice así.

**Cupo de Openverse:** sin registro da pocas consultas al día por conexión, y en la nube esa conexión se comparte. Si responde que se acabó, dice en cuántos minutos vuelve. Registrarse es gratis, pero pide un correo: solo con el sí de la persona. La red del entorno ya permite Openverse y Freesound.

## Oídos: qué puede y qué no (probado el miércoles 30)
La persona instaló esto para que se pudiera editar escuchando. Prueba: un tramo bueno y otro con un chasquido, un corte y un zumbido puestos a propósito.
- **`herramientas/oido.py` (propio): sí.** Encontró las tres fallas en su segundo y ninguna en los videos buenos. Corre solo al final de cada video (`revisar.sh`).
- **Earshot con modelos (`sonidos.sh --escucha`): sí, en sonidos sueltos.** `earshot match moneda.wav "gold coins falling"` da coincidencia fuerte, y con "a dog barking" dice que no. También avisó que la "antorcha" sonaba a barrido de aire. Con todo mezclado (voz, música y efectos) sus etiquetas no sirven.
- **Gemini: no para revisar.** Reconoció algún efecto, pero dijo "ninguna falla" en el tramo dañado. Queda solo para transcribir la voz.
- **Nadie de esto juzga gusto ni emoción:** si una canción aburre o si la voz suena apagada lo dice la persona.
**Uso:** cada efecto nuevo pasa por `earshot match` antes de entrar a la mezcla; el video final, por `oido.py`.
