# Ficha: Les di el mismo dinero a 1.000 personas (`fortuna`)

Pedido por la persona el miércoles 30 de diciembre de 2026: idea 1 de tres, **en inglés y para un canal nuevo**. Horizontal, 1920x1080, 30 cuadros por segundo, 8 minutos. Primer video hecho con el proceso `video-largo`.

## En una frase
Mil personas parten con los mismos 10.000 dólares; 50 años después se ve quién es rico, y al repetir la vida de la ganadora mil veces se descubre cuánto fue suerte.

**Qué nos distingue** de los referentes (Simulated, dibujo de píxeles desde arriba; Zippi, tres tiendas en 3D): cinco personajes con rostro que se siguen durante 50 años, cuatro grupos con su color, y el giro final, mil vidas de la misma persona.

## Las reglas de la simulación (`sim.mjs`)
| Regla | Valor | De dónde sale |
|---|---|---|
| Monedas justas | 1.000 personas, 52 encuentros por año, se apuesta el 20 % de lo que tiene quien tiene menos | Modelo "yard sale": Chakraborti 2002, Boghosian en Scientific American |
| Partida, sueldo y gastos | 10.000, 50.000 y 40.000 dólares de hoy | Supuesto nuestro, igual para todos |
| Guardar | 0,5 % sobre la inflación | Supuesto prudente |
| Invertir | la bolsa entera: 6,5 % compuesto sobre la inflación, vaivén de 18 % | S&P 500 desde 1928: 6,64 % real compuesto |
| Pánico | en una caída de más de 20 %, 1 de 4 vende y vuelve a los 5 años | Supuesto nuestro |
| Negocio | cierra 13 % al año los primeros 5 y 7 % después (queda 34,7 % a los 10); crecimiento medio 9 %, muy disparejo; si cierra, se pierde todo | Oficina de Estadísticas Laborales de EE. UU.: 34,7 % de los nacidos en 2013 seguían abiertos en 2023. El resto, supuesto |
| Cuenta sorpresa | 1 de 10 por año, entre pocos miles y 100.000 | Supuesto nuestro |
| Deuda | 15 % real; sobre 100.000, bancarrota y se parte de cero | Supuesto simplificado |

**La vida que se cuenta no se eligió por bonita:** es la más cercana a la mediana entre 1.000 repeticiones (número 1415). La primera que probamos daba 17 millones a quien invierte; la mediana real es 3,5. `check.mjs` recalcula cada cifra del guion.
**Datos reales al final:** el 1 % más rico de Estados Unidos tiene cerca de 31 % de la riqueza y la mitad de abajo 2,5 % (Reserva Federal, 2025, series WFRBST01134 y WFRBSB50215).
**Límites que hay que reconocer:** quien construye cobra el mismo sueldo que los demás, nadie cambia de estrategia y no hay impuestos. Es un modelo, no un consejo; se dice en pantalla y en la descripción.

## Cómo está hecho (versión 2, estilo aprobado por la persona)
`texto.mjs` (frase, emoción e imagen) → `voz_largo.py` → `plan.mjs` (tiempos desde la voz) → `planos.mjs` (92 escenas: quién actúa, dónde, cámara y textos) → `estudio.mjs` (luz, lente, gentío de mil), `muneco.mjs` (personajes), `sitios.mjs` (20 lugares), `objetos.mjs`, `letras.mjs`. El sonido completo sale de `audio.py`.
**Personajes:** Ruth azul, Owen verde, Nora y Marcus naranja, Cole rosado; todos envejecen. Los movimientos son de actores reales (biblioteca Rocketbox de Microsoft, licencia MIT). Cielos y texturas de Poly Haven (CC0).
**Recursos:** no están en git; se bajan y convierten con `recursos_bajar/`.

## Textos para YouTube (propuestos)
**Título:** I Gave 1,000 People the Same Money. 50 Years Later...
*(Les di el mismo dinero a 1.000 personas. 50 años después...)*

**Descripción:**
One town. 1,000 people. Exactly $10,000 each. Then I let 50 years go by, 1,000 times.

Which color did you pick: blue, green, orange or pink? Be honest in the comments.

0:00 Same money for everyone
0:34 Round one: only luck
1:56 Round two: real life
3:08 Fifty years
5:20 Who got rich?
6:15 Round three: 1,000 lives
7:18 The real world
*(Un pueblo. 1.000 personas. Exactamente 10.000 dólares cada una. Después dejé pasar 50 años, 1.000 veces. ¿Qué color elegiste? Dilo con honestidad en los comentarios.)*

This is a simplified computer model, not financial advice. Everyone earns $50,000 and spends $40,000 a year in today's dollars. The run shown is the most typical of 1,000.

Sources: S&P 500 real returns since 1928 (Shiller data) · Business survival: U.S. Bureau of Labor Statistics · Wealth shares: Federal Reserve, Distributional Financial Accounts, 2025 · Yard sale model: Chakraborti (2002); Boghosian, Scientific American (2019)

Animation, simulation and music made with code. Narration made with AI.

**Etiqueta de contenido con IA:** sí. **Público:** no es para niños.


## Revisión del video final (versión 2)
- **Técnica:** 1920x1080, 30 cuadros, 8:02, 561 MB, sin cuadros negros ni congelados. Sonido medido (no escuchado): -14,6 LUFS, voz 16,6 dB sobre el resto. Las 4 frases regrabadas, transcritas: dicen lo escrito.
- **Cortes:** 92 mirados, antes y después. `cortes.py` avisa solo del primer instante (0:00,13), donde la imagen es continua: falsa alarma.
- **Corregido tras la primera grabación:** inversores y constructores con el color de su grupo, juez que sostiene el martillo, Marcus en la mesa del reparto, tabla más grande, textos dentro de su panel, "down 4 %" sin tapar el letrero, año quieto mientras se nombra la edad, cuatro Noras con posturas distintas, muñeca cerrada.
- **Mirada ajena (Gemini), antes y después:** claridad 5 a 9 → 9; acabado 5 a 7 → 7 a 8,5; vida 4 a 7,5 → 6 a 8; textos 5 a 8,5 → 9 a 9,5; ritmo 7 a 9 → 8 a 10; voz 8,5 a 9 → 9 a 10; sonido 6 a 8,5 → 8 a 9.
- **Bajo 8 todavía:** acabado y vida en la segunda mitad (materiales lisos, caminar algo rígido). Se entrega igual porque es parte del estilo aprobado y la persona espera el video; es lo primero que mejoraría una versión 3.
