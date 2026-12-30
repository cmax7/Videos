# Efectos de sonido reales
Pedido de la persona (miércoles 30): sumar efectos de sonido reales y sincronizados a los videos. Se instalan con `bash herramientas/sonidos.sh`.

**Orden para buscar un sonido:**
1. **Earshot** (`earshot make "a gold coin landing" -o out/sonidos/moneda.wav`): 922 sonidos reconstruidos desde grabaciones de dominio público. Se pide en inglés. Licencia MIT y uso libre. Skills `earshot` y `real-sound` en `.claude/skills/`.
2. **Real SFX** (skill `real-sfx`): elige, ajusta y pone cada sonido en su cuadro exacto, y saca la pista aparte. Sin biblioteca propia trae solo 936 sonidos de interfaz (CC0). Su repositorio no declara licencia para el código: se usa aquí, pero no se copia a este repositorio público.
3. **Openverse, la fuente principal cuando falta algo** (https://openverse.org): `python3 herramientas/openverse.py busca "crowd gasp"`. Por defecto solo CC0. Anota autor, licencia y origen. Confirmar la licencia en la página de origen antes de publicar.

**Reglas:** nada con licencia NC ni ND (el canal monetiza). Los tiempos salen de `plan.mjs`. Se mezcla con nuestro `audio.py` y el volumen aprobado no cambia: los efectos van bajo la voz. No podemos escuchar: se mide, se transcribe y se dice así.

**Cupo de Openverse:** sin registro da pocas consultas al día por conexión, y en la nube esa conexión se comparte. Si responde que se acabó, dice en cuántos minutos vuelve. Registrarse es gratis, pero pide un correo: solo con el sí de la persona. La red del entorno ya permite Openverse y Freesound.
