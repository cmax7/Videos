# Ficha de senal: historia de Instagram "¿Era una señal?" (para "El incidente")

**Para qué:** el video pasó las 10.000 vistas y sigue subiendo. La historia hace votar y lleva al video. La planeó la persona (jueves 31): un pedazo de la escena, la voz que invita a contestar y un recuadro para la encuesta.

**Cómo está hecha:** 14,6 s, siete planos. Los tres primeros son los mismos de "El incidente" (se importan de `juegos/incidente/planos.mjs`), con la cámara más atrás y subidos para dejar libre el recuadro. Los otros cuatro son nuevos.
- **Recuadro:** x 120 a 960, y 1130 a 1540, fijo desde el primer cuadro porque el sticker de Instagram no se puede hacer aparecer a mitad. Late cuando la voz dice "Vota".
- **"Prima" se dice y se ve** en la primera frase, porque la persona lo pidió (v2). La palabra que limita el alcance sigue sin aparecer.
- **Voz (v2):** una sola toma de Antonio (ElevenLabs `eleven_v4`, 92 créditos), guardada en `out/voz/senal.mp3`: "Tu prima te dice algo. ¿Quieres ver Netflix? Quedas como roca. ¿Tú qué crees? ¿Era una señal? ¿O solo quería ver Netflix? Vota aquí abajo, y mira cómo terminó en el video de mi perfil."
- **El gesto dice adónde ir:** apunta al recuadro en "vota aquí abajo" y hacia arriba, donde Instagram muestra la cuenta, en "mi perfil".

**Lo que pone la persona en Instagram:** el sticker de encuesta sobre el recuadro ("¿Era una señal?": "Es una señal 👀" / "Solo quiere ver Netflix 🍿") y el enlace al reel.

| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | jueves 31 | Primera completa. En `unir.sh` se le subió 1,3 dB al sonido |
| 2 | jueves 31 | "Tu prima te dice algo" en vez de "Ella", y el final dice dónde está el video. Voz en una sola toma, planos recalzados y gesto hacia el perfil |

## Aprobaciones
- [x] Versión 2: la subió la persona a Instagram el jueves 31. Falta saber cómo votaron.
