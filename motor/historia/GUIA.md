# Motor de historias animadas
Dibujo 3D propio (contorno negro parejo, color en dos tonos, caras dibujadas a mano, fondo desenfocado). Referencia de estilo: `docs/REFERENCIAS.md`, "Historia animada". No copiar personajes ajenos.

## Piezas
| Archivo | Qué trae |
|---|---|
| `escena.mjs` | `monta(H)`: arma todo a partir de `planos.mjs` |
| `acto.mjs` | Poses, recorridos, luces y cámaras |
| `persona.mjs` | Esqueleto y `GENTE` (reparto) |
| `cara.mjs` | Expresiones |
| `sitios.mjs` | Escenarios |
| `objetos.mjs` | Objetos que se toman o caen |
| `letra.mjs` | Subtítulos, letreros, globos, corazones, brillos |
| `sitios2.mjs`, `objetos2.mjs` | Más escenarios y objetos. Los objetos se piden con `OBJETOS = add => objetos2(add)` |
| `chat.mjs` | Pantallas de celular: `chat()` y `bloqueo()` |
| `ayudas.mjs` | Lo que se repite en los planos: andar, tomar tazas, sofá, celular, cabina, risas |
| `toon.mjs` | Materiales, contornos, formas (`caja`, `cil`, `esf`, `molde`, `Tubo`) |
| `musica.py` | Voz, climas de música y efectos |

## Qué exporta `planos.mjs`
`PLANOS` (función que recibe `en` y devuelve la lista), `USA` (personajes que salen: carga más rápido), `REPARTO` (personajes nuevos), `SITIOS` (escenarios propios), `LUCES`, `OBJETOS`, `LETRA` (`clave`: palabras en amarillo; `tapa`: palabras que las redes limitan; `corrige`), `COLA` (segundos después de la última palabra).

Un plano: `[en('frase'), 'escenario', 'luz', ({ S, g, s, u, t, d, luz }) => { ...; return { p, l, f, tiembla }; }]`. `en('frase', { vez: 2, mas: .3, fin: true })`.

## Biblioteca
- **Personajes:** `el` (19), `prima` (20), `mama`, `tia`, `mono`, `pre` (la corteza prefrontal), `roca` (estatua). Uno nuevo: `REPARTO = { jefe: { ...GENTE.el, k: 9, ropa: '#2f3a5a', pelo: '#777', corte: 'calvo', capucha: false } }`. También `amiga` y `novia` (21), `leon`, `amigdala` y `cortisol`. Cortes: `coleta`, `melena`, `leon`, `almendra`, `despeinado`, `larga`, `mono`, `rizos`, `cerebro`, `simio`, `calvo`. Rasgos: `lentes`, `gafasPelo`, `collar`, `corbata`, `aros`, `vestido`, `barba`, `cola`, `capucha`, `ancho`, `s` (tamaño).
- **Escenarios:** `sala` (sofá, puerta que abre a un jardín de verdad, reloj que marca), `pieza` (dormitorio), `escalera`, `casa` (exterior de noche), `cerebro` (con caras y bolitas), `cabina` (dentro de la cabeza), `calendario`, `gimnasio` (con cintas), `cafe`, `parque` (`hora('dia' / 'tarde' / 'ocaso')`), `laboratorio` (letrero con `pon`), `tablero` (detective), `cuerpo` (corazón y estómago), `vena`, `pantalla` (celular en primer plano: `dib`, `pulgar`, `fondo`).
- **Luces:** `manana`, `dia`, `tarde`, `ocaso`, `noche`, `tele`, `susto`, `silueta`, `luna`, `mente`, `apagada`. `luz('noche', 'dia', k)` mezcla dos.
- **Objetos:** `control`, `fono`, `bol`, `mega`, `lista`, `tela`, `paloma`; en `objetos2`: `barra`, `manc`, `tazaA/B/C`, `culpa` con `cadena`, `lupa`, `casco`, `mala`, `duda`, `hueco`, `lapida`, `maleta`, `guante` con resorte, `boton`, `mazo`, `pizarra`, `telGrande`.
- **Climas de música:** misterio, escondidas, pesadilla, fanfarria, romance, coqueto, tension, frenesi, puntillas, reloj, fracaso, noche, selva, alerta, magia, marcha, saltarin, golpe, caida, piano.

## Pose
`g.el.pose(parado({ x, z, ry, mD: [x,y,z], mI, gD: 'abierta', f: {...} }), t)`. Mira hacia +z; su mano derecha (`mD`) queda en x negativo. Alturas: hombro 1,22; mentón 1,30; ojos 1,62. `sent()` sentado, `cama(inclina)` en cama, `ruta(puntos, distancia)` camina sin patinar, `escalon(q)` baja escaleras, `senda(puntos, u)` lleva una mano rodeando lo que tenga delante. Cara `f`: `abre` 0 a 1,25, `mira`, `ceja: [alto, inclina]` (inclina: + preocupación, - enojo), `boca: [tipo, cuánto]` (linea, sonrisa, media, risa, o, triste, onda, dientes, mastica), `habla`, `rubor`, `sudor`, `coraz`, `pupila`, `fijo` (sin parpadeo).
Cámaras listas: `CAMARA.cara / medio / cuerpo / general([x, z], u)`.

## Física (`export const FISICA = 1` en planos.mjs: usarla en TODA historia nueva; ejemplo en `juegos/hablar`)
- **Qué enciende:** piernas rectas al estar de pie, pelo, cola y cordones con inercia, sonrisas corregidas y subtítulos que nunca cruzan un corte. "El incidente" no la usa y queda igual.
- **`toca(P, pose, t, { 0: { w, largo } })`:** la punta de la mano llega exacta al lugar `w` del mundo. `largo`: puño .062, palma .03, dedo .155. Mano 0 derecha, 1 izquierda.
- **`deCara(P, BOCA)`** y `FRENTE`, `OJO_D` o `[x, y, z]`: lugar de su cabeza en el mundo. Primero `P.pose({ ...o, ensayo: 1 }, t)`.
- **`pega(P, mano, objeto, d, r)`:** objeto que gira con la mano. **`mazazo`** y **`golpes(s, [segundos])`:** martillo a dos manos con subida, caída y rebote.
- **`planta(P, A, B, pose, q)`:** pasa de una postura a otra en dos pasos, sin patinar. Usarla al girar, al frenar y al moverse de lado.
- **`pr(lugar)`** da el punto en pantalla: letreros, brillos y vapor se anclan al objeto, no a un número fijo.
- **Sentados:** cámara de tres cuartos y desde arriba (`SOFA` en `juegos/hablar`). De frente parecen de pie.
- **`EVENTOS`:** segundos de cada golpe. `node herramientas/eventos-historia.mjs <nombre>` los guarda y `audio.py` los lee: sonido e imagen caen en el mismo cuadro.
- **Revisar:** `bash herramientas/historia-completa.sh <nombre> revisar`. Junta todos los revisores y da PASA o NO PASA. `choques-historia.mjs <nombre> <plano> <plano>` sirve para mirar uno solo.
- **Ayudas listas** (`ayudas.mjs`): `anda` (pasos que calzan), `conTaza`, `vapor`, `enSofa`, `SOFA`, `EMPALME`, `TEL`, `cabina`, `martillea`, `JAS` (risas), `reloj`, `luzTel`, `color`, y las caras `susto`, `feliz` y `malvada`.

## Estilo
- **Ritmo:** un plano por idea, 1 a 3 s, el corte cae en la palabra. Abrir con algo enorme y cercano; el final empalma con el comienzo.
- **Humor:** el protagonista se lo toma en serio y casi no cambia la cara; el mundo exagera. Cada frase tiene un gag visual que no repite lo que se dice.
- **Cámara:** siempre se mueve un poco. Acercamiento lento en caras, general lejano para la soledad, sacudida corta en los golpes.
- **Luz:** cada parte de la historia tiene su color.
- **Escenario vivo:** lo que se nombra se ve, las cosas tienen peso y reaccionan, y lo que pasó antes sigue ahí (el bol vacío, la telaraña).

## Errores que ya nos pasaron
- Un personaje se va por un lugar REAL y solo se oculta tapado o fuera de cuadro.
- Brazos y ropa no atraviesan sábanas, marcos, cabezas ni mesas. Con manta: puños en el borde (`ACOSTADO`) y `tapa(S, k)` para subirla o bajarla.
- Entre planos, muebles y objetos quedan donde estaban.
- Lo que cambia, cambia en el tiempo (`tr`, `mix`), no de un cuadro a otro.
- Un dibujo 2D pegado a un objeto 3D se ve a través de las paredes: hacerlo en 3D.
- Todo depende solo de `t`: nunca `Math.random` ni la hora; para azar, `az(i)`.
- Dos personas en un plano vertical: a 5 m de cámara caben entre x -0,9 y 0,9. Más separadas, se cortan.
- `en('frase')` busca la PRIMERA vez que se dice: "de qué" también calza con "antes de que". Si se repite, usar `{ vez: 2 }`.
- Los efectos de earshot tardan cerca de 10 s cada uno la primera vez: hacerlos de a tres en paralelo antes de `audio.py`.
- Revisar rápido: `node herramientas/hoja-historia.mjs <nombre> out/h.jpg .3 planos:0:11` junta inicio, medio y final de cada plano en una imagen (25 s).
- En `sala`, la mesa ocupa x -0,58 a 0,58 y z -0,13 a 0,37, y el sofá llega hasta z -0,65. Quien esté de pie va en z 0,75 o más, o entre los dos (z -0,40). El revisor de fallas no ve piernas contra muebles.
