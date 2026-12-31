# Ficha de senal: historia de Instagram "¿Era una señal?" (para "El incidente")

**Para qué:** el video pasó las 10.000 vistas y sigue subiendo. La historia hace votar y lleva al video. La planeó la persona (jueves 31): un pedazo de la escena, la voz que invita a contestar y un recuadro para la encuesta.

**Cómo está hecha:** 13,8 s, siete planos. Los tres primeros son los mismos de "El incidente" (se importan de `juegos/incidente/planos.mjs`), con la cámara más atrás y subidos para dejar libre el recuadro. Los otros cuatro son nuevos.
- **Recuadro:** x 120 a 960, y 1130 a 1540, fijo desde el primer cuadro porque el sticker de Instagram no se puede hacer aparecer a mitad. Late cuando la voz dice "Vota".
- **Sin la palabra ni el parentesco:** no se ve ni se dice "prima".
- **Voz:** 24,64 a 28,80 s de `prima 3.mp3` sin cambios, más la frase nueva de Antonio (ElevenLabs `eleven_v4`): "¿Tú qué crees? ¿Era una señal? ¿O solo quería ver Netflix? Vota aquí abajo, y mira cómo terminó." Se graba en `out/voz/senal.wav`.

**Lo que pone la persona en Instagram:** el sticker de encuesta sobre el recuadro ("¿Era una señal?": "Es una señal 👀" / "Solo quiere ver Netflix 🍿") y el enlace al reel.

| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | jueves 31 | Primera completa. En `unir.sh` se le subió 1,3 dB al sonido |
