# El nivel de las historias 3D

La persona aprobó "Tenemos que hablar" v4 el jueves 31: **"Me encantó. Este es el nivel que quiero siempre."** Pidió que no haya que iterar para llegar ahí: pega una idea, un guion o avisa que hay una voz lista, y el video sale completo, ya revisado.

Este documento es la vara. Leerlo entero antes de escribir un plano. Modelos: `juegos/hablar` (v4) y `juegos/incidente` (v3).

## De la versión 1 a la 4
| Versión | Qué dijo | Qué cambió | Quién lo asegura ahora |
|---|---|---|---|
| 1 | "Me encantó, pero hay errores de físicas, elementos que no interactúan y cortes prematuros. El estilo y el ritmo me encantan" | Cortes que esperan a que la voz calle, manos que agarran, pies que pisan, pelo con movimiento, cejas al derecho | ⚙️ control |
| 2 | "La anterior tenía mejor ritmo; lo hiciste más lento y cambiaste escenas. Déjalo tal cual, corrigiendo los errores visuales" | Se volvió al ritmo, las cámaras y los chistes de la 1, con los arreglos de la 2 | ⚙️ ritmo; regla "corregir no es rediseñar" |
| 3 | "Me gusta, pero 3 cambios": corazones al revés, él levanta más peso que ella, enfocar las piernas | Corazones derechos, 80 kg él y 3 kg ella, la cámara baja a lo que se nombra | Motor (corazones); lo demás, lista de abajo |
| 4, antes de verla | "No musculosas: anchas, que sean atractivas" | Piernas de línea suave, sin músculo marcado | Lista de abajo |
| 4 | "Me encantó. Este es el nivel que quiero siempre" | APROBADA | |

## Lo que revisa el programa (⚙️ `control-historia.mjs`; sin PASAR no se graba)
1. Ningún corte cae con la voz terminando la frase anterior.
2. Un plano cada 2 s o menos (las aprobadas van cerca de 1,6) y ninguno de más de 5,2 s.
3. Ningún subtítulo cruza un corte.
4. Nada atraviesa cabezas, cuerpos, muebles ni objetos; brazos hasta 130 %; pies que no resbalan ni se hunden.
5. Nadie queda con la cabeza cortada por el borde.
6. Nada aparece ni desaparece a la vista.
7. Ningún cuadro depende del orden en que se graba.

Lo que es a propósito se anota en `permitidos.json` con su razón. Nunca para tapar una falla.

Probado: a la versión 1 le encuentra más de 50 fallas; la 4 pasa.

## Lo que se mira con ojos (en las hojas `out/control-*.jpg`, plano por plano)
- **¿Se ve lo que dice la voz?** Si nombra algo, la cámara lo enfoca. Si destaca una parte, se acerca a esa parte.
- **¿Es creíble?** El chiste exagera algo cierto; no lo contradice. El hombre levanta más peso que la mujer.
- **¿Las manos hacen algo con sentido?** Toman, apoyan, señalan. Nada flota cerca de una mano.
- **¿Todo está al derecho?** Corazones, letras, relojes con la hora de la historia, cejas según la emoción.
- **¿Se entiende la postura?** Que quien está sentado se vea sentado.
- **¿Hay sombras o letreros que ensucian una cara?**
- **¿Los objetos siguen donde estaban** en el plano anterior (tazas, puerta, planta)?
- **¿Los personajes atractivos lo son sin exagerar?** Formas suaves, con ropa y sin poses sensuales. Siempre adultos, con la edad en pantalla.
- **¿Se siente rápido?** Una idea por plano, subtítulos de 1 a 3 palabras, una reacción en cada plano, nada quieto esperando.

## El ritmo aprobado, en números
96 s, 61 planos, uno cada 1,58 s. Los chistes encadenados ("se juntan, van al gimnasio, charlan, se toman un café") van cerca de 1 s cada uno; las frases con peso, 2 a 2,8 s. La acción del plano empieza en el primer décimo de segundo y su golpe cae antes de la mitad.

## Cuando pide un cambio
- Corregir no es rediseñar: cortes, cámaras y chistes quedan congelados.
- Se regraba solo lo que cambia, como en un editor de video: `herramientas/por-partes.mjs`. Probado cambiando solo el final: 9 minutos en vez de 50, y los primeros 95 s quedaron idénticos cuadro por cuadro.
- Funciona también en otra sesión: al entregar un video se sube `out/<id>-mudo.mp4` a Drive, "Estilo historias 3D / 5 Para editar por partes". De ahí se recuperan los pedazos.
- Lo que sí obliga a grabar más: cambiar el audio o la duración (se corre todo lo que viene después) o a un personaje que sale en muchos planos.
- El cambio se anota en `CAMBIOS.md` y, si sirve para otras historias, entra al control o a la lista de aquí. Así no se pide dos veces.

## Textos de las publicaciones (jueves 31)
**Regla nueva (viernes 1, manda sobre lo de abajo):** la descripción NO lleva pregunta ("no pega"); la pregunta va aparte, como **comentario fijado**. Y no muy corta: frase del video con su remate, dos párrafos breves que cuentan la situación con el mismo humor, y "Mándaselo a...".

En "El incidente" la persona pidió varias rondas y al final **se quedó con el primero de Instagram**: abre con una frase del video, la remata con humor, hace una pregunta para comentar y termina con "Mándaselo a...". Partir de ese modelo. Además, ofrecer una versión que empiece con la pregunta del video, cuente los pasos y lleve palabras clave (`herramientas/sugerencias.py`): la pidió, pero no la eligió. Rechazado: frases sueltas ingeniosas sin contexto.

## Música y voces de los personajes (pedido y aprobado por la persona, viernes 1: "te quedó estupenda, una calidad excepcional"; es la vara de sonido para todas las historias)
- **Una historia lleva canciones de verdad, no un clima por escena.** Dos como máximo (la energía de la historia y su contraste) más un remate. Se cortan en el compás y vuelven, para que haya una melodía que recordar.
- **Volumen parejo:** música unos 20 dB bajo la voz mientras se habla y cerca de 12 a 16 dB en las pausas. Silencio antes del remate.
- **De dónde:** Kevin MacLeod (`incompetech.com`, catálogo en `/music/royalty-free/pieces.json`), CC BY 4.0: gratis, pero el crédito va SIEMPRE en el texto de la publicación. Nunca escrito en la imagen (pedido de la persona, viernes 1): en las historias de Instagram, que no tienen descripción, usar música propia o CC0.
- **Cada personaje que habla tiene su voz.** Las voces de fondo son pocas, parte del chiste y nunca sobre el narrador. Modelo: `juegos/curvas/voces.py` y `juegos/curvas/audio.py`. Profe: Mimi (`MuDhontTl93EHNzv4cKD`), David (`qRUgOhnxGASxirG4fKjv`) para un compañero.

## Voz con ElevenLabs (conectado y probado, jueves 31)
Con el conector: `creative_generate_speech` (modelo `eleven_v4`, voz de `creative_list_voices`), esperar con `creative_get_flow_run_status` y bajar el `content_url` con curl (el entorno ya permite `elevenlabsusercontent.com`). **Antes de generar, pedir SIEMPRE el costo con `estimate_only: true`**: las frases cortas del jueves 31 costaron medio crédito por letra, pero la voz completa de `curvas` (viernes 1, 1.220 letras) costó 1.214, un crédito por letra. Si pasa de lo autorizado, preguntar antes. Entrega el segundo de cada palabra. **Permiso dado por la persona (jueves 31): gastar unos 700 créditos por cada historia que pase, sin preguntar cada vez.** Cubre solo la voz de esa historia, una toma más una frase de prueba. Más tomas, historias mucho más largas u otros usos de ElevenLabs necesitan otro sí. Decir al final cuánto se gastó. 

**Voz ELEGIDA por la persona para las historias: Antonio, "Antonio - Confident, Gentle and Clear"**, `voice_id` `htFfPSZGJwjBv1CL0aMD` (latina, joven). Es la que usó en "El incidente" y "Tenemos que hablar". Hay más voces llamadas Antonio: usar siempre ese `voice_id`. **Modelo: `eleven_v4`**, sin ajustes. Medido contra `prima 3.mp3`: el tono (143 contra 139 Hz) y el timbre quedan dentro de lo que varía esa misma voz; con `eleven_multilingual_v2` sale más grave (120 Hz) y no calza. Las indicaciones de escena no van en el texto que se envía: la voz las lee.

## Historias de Instagram a partir de un video (jueves 31)
Modelo: `juegos/senal`. Se importan los planos del video y se agregan los que invitan a votar. El recuadro de la encuesta va fijo desde el primer cuadro, bajo los subtítulos (y 1130 a 1540), y las caras quedan bajo la cabecera de Instagram (desde y 250). Primero se planea con la persona y después se produce.

## La esencia (explicada por la persona, jueves 31): leer antes de proponer ganchos o guiones
Es un video **cómico**. (1) El gancho junta un **dato científico** con una **situación atractiva o prohibida** que cualquiera quiere saber ("¿qué pasa en tu cerebro cuando te masturbas?"). (2) Después entra una **historia inventada por la persona** que choca con ese gancho (aparece la prima) y que se puede leer de varias maneras: la comedia de fondo, el contraste, y más. La ciencia vuelve en medio de la historia, contada en serio.
Pidió variantes de "¿Qué pasa en tu cerebro?" para no repetirlo siempre. Rechazado ("completamente mal"): ganchos solo cotidianos o incómodos, sin ciencia ni tema prohibido (el hígado que habla, el manual, el juicio, la vergüenza de hace diez años). Las historias las escribe la persona: proponer ganchos y, como mucho, una chispa del choque.

## La mirada va en la cámara (pedido de la persona, viernes 1)
Cuando la historia trata de alguien que mira algo, se alterna su cara con **lo que ve desde sus ojos**: párpados que enmarcan, la mirada que sube o baja, barridos rápidos si mira a todos lados. Modelo: `parpados`, `tapaDur`, `barrido` y los planos POV de `juegos/curvas`. Si lo que mira es el cuerpo de alguien, sin primeros planos ni detalle anatómico: un objeto gracioso tapa justo ahí, y alguien lo pilla mirando.
Cuidado con el color de piel cuando la historia ordena personas (evolución, antes y después): que no parezca un mensaje.
