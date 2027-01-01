# Ficha de hablar: "¿Qué pasa en tu cerebro cuando te llega un 'tenemos que hablar'?"

**Cuenta:** sin definir (historia 3D, no va en Nejo Shorts)
**Pedido (jueves 31):** usar su audio "tenemos que hablar.mp3" (raíz de su Drive) y cortar la frase que la voz leyó por error: "Broma a que la mira con otros ojos". Era una indicación de escena, así que se omite en la voz y se actúa en la imagen.
**Voz:** su audio sin cambios, salvo ese corte. Se quitó de 29,88 a 32,45 s (de silencio a silencio) y se dejó 1 s para que se vea el chiste. Se rehace con:
`ffmpeg -i out/voz/hablar_original.mp3 -filter_complex "[0]atrim=0:29.88,asetpts=N/SR/TB[a];[0]atrim=32.45,asetpts=N/SR/TB[b];anullsrc=r=44100:cl=mono,atrim=0:1.0[s];[a][s][b]concat=n=3:v=0:a=1" out/voz/hablar.wav`

## Decisiones
- Los tres son adultos y se ve en pantalla (21 años cada uno).
- Personajes nuevos: amiga, novia, león, amígdala (la alarma, con un mazo) y cortisol (oficinista con maleta que se queda).
- Escenarios nuevos: gimnasio, café, parque, laboratorio, tablero de detective, dentro del cuerpo, vena y celular en primer plano (`motor/historia/sitios2.mjs`, `objetos2.mjs` y `chat.mjs`).
- La culpa es una bola de 100 kilos que le cae encima y después arrastra con cadena durante el paseo.
- Cada término difícil lleva su explicación en pantalla: AMÍGDALA "tu alarma interna", ADRENALINA "modo emergencia", CORTISOL "la hormona del estrés".
- El final empalma con el comienzo: el mismo encuadre de su cara iluminada por el celular.

## Lo que dice sobre el cerebro
Respaldado: la incertidumbre estresó más que la descarga segura (de Berker y otros, 2016, con 50 % de probabilidad); el estrés empeora el trabajo de la corteza prefrontal. Simplificado: "la amígdala reacciona antes de que pienses" y "el rechazo activa zonas del dolor" (hay superposición, pero se discute cuánto). Sirve como humor; no presentarlo como dato médico.

## Textos para Instagram (APROBADO, viernes 1: "Lo doy aprobado"; lo sube la persona)
Rechazados: los cortos y los que llevan una pregunta ("no pega; eso pega para un comentario fijado").

**Texto:**
"Tenemos que hablar." Ella escribió tres palabras y tu cerebro ya escribió el final. 💀📱

Venías de un sábado perfecto con tu mejor amiga: gimnasio, café y paseo por la tarde. Llegas a tu casa, miras el celular y ahí está el mensaje de tu novia.

Y tu cerebro hace lo suyo: suena la alarma, sube la adrenalina, se te aprieta el estómago y empieza a rellenar los huecos con lo peor. Todo eso antes de que alcances a escribir "¿De qué?". 🧠🚨

Mándaselo a ese amigo que lee "tenemos que hablar" y ya está haciendo las maletas.

#reels #humor #animacion #cerebro #pareja

**Comentario fijado:** Dime la verdad: ¿qué fue lo primero que pensaste la última vez que te llegó un "tenemos que hablar"? 👀

## Versiones
| Versión | Fecha | Qué cambió y por qué |
|---|---|---|
| 1 | jueves 31 | Primera completa: 58 planos, 96 s. Antes de entregar se regrabaron tres planos (león, novia enojada y guante) porque las piernas atravesaban la mesa o el sofá. En Drive: "Tenemos que hablar - v1.mp4" |
| 2 | jueves 31 | "Me encantó, pero hay errores de físicas, elementos que no interactúan y cortes prematuros": los 61 planos repasados (la mayoría rehechos) sin tocar estilo, ritmo ni voz. Siete cortes caían con la voz aún hablando. Contactos reales (choque de puños, barra, brindis y sorbo, golpe en la frente, martillo, palanca, correa, guante, teclas), pies que no resbalan, pelo con inercia, gente sentada que se ve sentada, cejas al derecho y reloj a las 21:04. Avisos del revisor de choques: de 91 a 28, todos buscados o leves. En Drive: "Tenemos que hablar - v2.mp4" |
| 3 | jueves 31 | "La anterior tenía mejor ritmo; déjala tal cual, solo corrigiendo los errores visuales": cortes, cámaras, chistes y subtítulos de la versión 1 (`CORTES` en `planos.mjs`, no moverlos). Ocho cortes ajustados lo mínimo para que la voz termine. Se mantienen los arreglos de contacto, pies, pelo, cejas y correa de la 2; se sacaron la palanca, el sorbo de café y las cámaras nuevas. En Drive: "Tenemos que hablar - v3.mp4" |
| 4 | jueves 31 | Tres cambios sobre la 3: corazones con la punta abajo, él levanta los 80 kg y ella entrena con 3 kg, y la cámara baja a las piernas de ella cuando dice que el ejercicio le está sentando bien (anchas y de línea suave, sin músculo marcado: así lo pidió; "+1 PIERNAS"). Cortes y ritmo iguales. En Drive: "Tenemos que hablar - v4.mp4" |

## Aprobaciones
- [x] Video: versión 4, jueves 31 ("Me encantó. Este es el nivel que quiero siempre")
- [x] Texto de Instagram y comentario fijado (viernes 1)
- [ ] Publicación: la sube la persona a mano
