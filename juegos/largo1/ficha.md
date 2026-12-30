# Ficha del video largo 1: ¿Tu mente aguanta 20 niveles?

Pedido por la persona el martes 29 de diciembre en la noche ("Video largo"). La mezcla de juegos y cultura general la aprobó en la sesión de juegos web. Horizontal, 1920x1080, 30 cuadros por segundo, 6 min 3 s. Solo para YouTube.

## Concepto
Cuatro mundos de cinco niveles: **museo al amanecer, fondo del mar, observatorio de noche y cumbre**. Diez juegos y diez preguntas, intercalados. Un punto por acierto; se pregunta cuántas llevas en los niveles 5, 10 y 15.
**Hilo:** la espada que desaparece en el nivel 1 es la respuesta del nivel 20, donde cae del cielo y se clava en la roca.

## Qué se cambió de la propuesta de la otra sesión
- Nivel 9: en vez de vasos con agua (bajo el mar no se entiende), tres cuerdas enredadas y un tesoro.
- Nivel 10: "¿cuál es el PEZ más grande?" en vez de "animal": la trampa es la ballena azul.
- Nivel 13: figura de estrellas que crece. Nivel 17: contar triángulos en vez de dos tareas a la vez (con dos objetivos rinde menos, `docs/REFERENCIAS.md`).
- Nivel 18: tres cubos del mismo tamaño en vez del símbolo Au: se ve y tiene trampa (el plomo).
- Dura 6 minutos y no 8: no se rellenó. Los que piden más tiempo dan 6, 7 o 10 segundos; el resto, 5.

## Respuestas y fuentes (revisadas el 29 y 30 de diciembre de 2026)
| Nivel | Respuesta | Dato que se dice | Fuentes |
|---|---|---|---|
| 2 | Egipto | más de 4.000 años | National Geographic, History.com |
| 4 | Ocho patas | con seis es insecto | Burke Museum, Te Papa |
| 6 | Pacífico | supera a todos los continentes juntos | NOAA (dos páginas), Wikipedia |
| 8 | Tres corazones | sangre azul | Smithsonian Magazine, Live Science |
| 10 | Tiburón ballena | la ballena azul no es un pez | Museo de Historia Natural de Londres, NOAA, AMNH |
| 12 | Júpiter | caben más de mil Tierras (1.321 por volumen) | Universe Today, NASA SVS habla de unas mil |
| 14 | Venus | cerca de 465 °C | NASA (464 °C), Live Science |
| 16 | Canberra | entre Sídney y Melbourne | Parlamento del ACT, National Capital Authority |
| 18 | Oro | 19,3 contra 11,3 del plomo: 1,7 veces | LBMA, HyperPhysics |
Los juegos (5, 7, 11, 13, 15 y 17) los vuelve a calcular `check.mjs` sin mirar el plan. Mapas: Natural Earth, dominio público.

## Cómo está hecho
`plan.mjs` arma los tiempos a partir del largo real de cada frase (`voz.mjs`, se rehace con `medir.py`). `motor/comun/largo.mjs`: formato horizontal, marcador, cuenta, barridos entre mundos. `kit.mjs`: materiales y placas. Un archivo por mundo: `museo.mjs`, `mar.mjs` (animales en `vivos.mjs`), `observatorio.mjs`, `cumbre.mjs`. Una canción por mundo.
**Para el próximo largo:** cambiar la lista `N` de `plan.mjs`, las frases y las estaciones.

## Textos para YouTube (propuestos)
**Título:** ¿Tu mente aguanta 20 niveles? | Juegos mentales y cultura general

**Descripción:**
20 niveles, 5 segundos para pensar y un punto por cada acierto. Fíjate en todo: el nivel 20 te va a sorprender.

Dime la verdad: ¿cuántos puntos hiciste? Comenta tu número y mándaselo a ese amigo que cree que lo sabe todo.

0:00 ¿Aguantas?
0:14 Niveles 1 a 5: el museo
1:36 Niveles 6 a 10: el fondo del mar
2:56 Niveles 11 a 15: el observatorio
4:27 Niveles 16 a 20: la cumbre
5:50 ¿Cuántos puntos hiciste?

Sígueme si te atreves con uno más difícil.

#juegosmentales #culturageneral #quiz

**Etiqueta de contenido con IA:** sí. **Público:** no es para niños (igual que los demás).
