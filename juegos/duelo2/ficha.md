# duelo2: historia "¿Quién pierde la bolita primero: tú o tu pareja?" (para "La bolita salta")
Pedida el viernes 1: "una historia similar a la de los pies con la de las bolitas". 7,75 s (3,75 de juego y 4 para votar; la de 10 se sintió larga y la de 7, muy rápida), mismo montaje que `juegos/duelo`, mundo de `bolita`.

- **Qué pasa:** dos tableros de seis vasos, uno por lado y cada uno con su color (noche y atardecer). Un aro sigue el vaso que cada persona cree correcto. A los 1,9 s falla TÚ y a los 2,2 s TU PAREJA: empatan. Se corta la luz, quedan dos vasos en duda por lado y a los 3,75 s se congela todo.
- **Nada delata** cuál es el correcto de los dos vasos finales: se tratan igual.
- **Voz:** "¿Quién pierde la bolita primero: tú o tu pareja?" "¡Vota ya!" "Y demuéstralo en el video de mi perfil."
- **Encuesta** sobre el recuadro: "¿Quién pierde la bolita primero?", "Yo 🙈" / "Mi pareja 😂". Subirla después de publicado el video.
- **Otro rival:** cambiar el cartel en `nombre()` y grabar la primera frase.
- **Hacerla:** `python3 juegos/duelo2/audio.py out/duelo2-01.wav` (necesita `out/encuesta-base.wav`), `JUEGO=duelo2 node motor/render.mjs trozos 4 117` y `bash herramientas/unir.sh duelo2-01 out/duelo2-01.wav`.

## Aprobaciones
- [ ] Versión 1
