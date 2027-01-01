// Historia de Instagram con encuesta, para mandar a un video de juego ya publicado. Aqui: "La bolita salta" (juegos/bolita).
// Es el tramo REAL del nivel 3 (mismo plan, mismos vasos y mismos numeros), cortado antes de la respuesta: quien vota la comprueba en el video.
// Reloj: s es el segundo de la historia; enJuego(s) dice que segundo del video se dibuja.
export const MARCA = 1.8604651162790697, ESPERA = 2.625, DESDE = 20.08767694082544, ALTO_J = 24.96267694082544;     // primer corte, cuanto se espera con el vaso señalado, y de donde a donde va la partida
export const JUEGA = MARCA + ESPERA, ALTO = JUEGA + ALTO_J - DESDE, DURA = ALTO + 5.9;
export const OPCIONES = [5, 1], VACIOS = ALTO + .46, NUMEROS = ALTO + 1.0;                              // vasos que quedan en duda (numeros 10 y 11 del video)
export const enJuego = s => s < MARCA ? s : s < JUEGA ? DESDE : Math.min(DESDE + s - JUEGA, 29.4);
export const V = { hook: .06, luz: MARCA + .05, vaso: MARCA + 1.62, alto: ALTO + .03, cual: ALTO + .95, vota: ALTO + 2.78, perfil: ALTO + 3.66 };   // en que segundo parte cada frase
export const VIDEO = { id: 'encuesta-01', titulo: '¿El 10 o el 11?', fps: 60 };
if (typeof process !== 'undefined' && process.argv[2] === 'tiempos') console.log(JSON.stringify({ MARCA, ESPERA, DESDE, ALTO_J, JUEGA, ALTO, DURA, VACIOS, NUMEROS, V }));   // para audio.py
export function plan() { return { duration: DURA, answer: 'encuesta', cues: [], beats: [] }; }
