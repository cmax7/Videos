// GUION. Aqui van los tiempos, lo que se dice, lo que se lee y las reglas del juego. Nada de dibujo: eso va en scene.mjs.
// Este ejemplo funciona entero: tres piedras, una esconde la luz, se mezclan y hay que decir donde quedo. Cambiarlo por el juego nuevo.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'plantilla-01', titulo: '¿Tu vista es más rápida que esta piedra?' }, DUR = 30;
const Y = '#ffd27a', R = '#ff7a5c';
// 1) MOMENTOS, en orden. La voz manda: primero grabar, despues ajustar estos tiempos con lo que diga `comprobar`
export const T = { explica: 2.6, listo: 5.6, ya: 6.7, giro: 12.6, pregunta: 17.6, respuesta: 20.4, comenta: 21.4, manda: 23.4, sigue: 26.2, bucle: 28.7 };
// 2) VOZ: [archivo, segundo, texto exacto]. Se graba con frases.json (mismos textos) y queda en voces/Achird/<prefijo>-<archivo>.wav
export const PREFIJO = 'plantilla', VOZ = [
  ['pregunta', .04, '¿Tu vista es más rápida que esta piedra?'], ['explica', T.explica, 'Sigue la que esconde la luz, sin perderla.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'],
  ['giro', T.giro, '¡Más rápido!'], ['cual', T.pregunta, '¿Dónde quedó?'],
  ['comenta', T.comenta, '¡Comenta en qué número quedó!'], ['manda', T.manda, '¡Mándaselo a ese amigo que parpadea demasiado!'], ['sigue', T.sigue, '¡Sígueme, que la próxima tiene cinco!'], ['bucle', T.bucle, 'Y ahora dime...']];
// 3) JUEGO: cambios [segundo, dura, lugar, lugar]. La piedra con luz empieza en el lugar 1 (el centro)
const lento = [[1, 2], [0, 1], [1, 2], [0, 2]], rapido = [[0, 1], [1, 2], [0, 2], [0, 1], [1, 2], [0, 1]];
export const CAMBIOS = [...lento.map((c, i) => [T.ya + .5 + i * 1.3, .95, ...c]), ...rapido.map((c, i) => [T.giro + 1.0 + i * .62, .5, ...c])];
export const LUZ0 = 1, lugares = (() => { const L = [[0, 1, 2]]; for (const [, , a, b] of CAMBIOS) L.push(L.at(-1).map(p => p === a ? b : p === b ? a : p)); return L; })();   // lugar de cada piedra tras cada cambio
export const RESPUESTA = lugares.at(-1)[LUZ0] + 1;
export function piedra(i, t) { // [x, z] de cada piedra: se cruzan una por delante y otra por detras. Al final vuelven a su lugar para empalmar con el comienzo
  let p = i, z = 0, x = (p - 1) * 2.15; CAMBIOS.forEach(([a, d, m, n], k) => { if (t < a) return; const de = lugares[k][i], ha = lugares[k + 1][i], u = sm((t - a) / d); x = (lerp(de, ha, u) - 1) * 2.15; z = de === ha ? 0 : Math.sin(Math.PI * u) * (ha > de ? 2.5 : -2.5); });
  const v = sm((t - T.sigue) / 1.6); x = lerp(x, (i - 1) * 2.15, v); z += Math.sin(Math.PI * v) * (i - 1) * 1.6; return [x, z];
}
// 4) TEXTOS en pantalla (ver motor/comun/escena.mjs). Centrados, cortos y nunca encima del juego
export const cues = [
  { a: 0, b: 2.5, ve: [[['¿Tu vista es '], ['más rápida', Y]], [['que esta piedra?']]], z: 78 }, { a: T.explica, b: 5.5, ve: [[['Sigue la que']], [['esconde la luz', Y]]], z: 88 },
  { a: T.listo, b: T.ya - .04, ve: [[['Listo...']]], z: 104 }, { a: T.ya, b: T.ya + .7, ve: [[['¡YA!', Y]]], z: 150 }, { a: T.giro, b: T.giro + 1.1, ve: [[['¡Más '], ['rápido', R], ['!']]], z: 116 },
  { a: T.pregunta, b: T.respuesta - .04, ve: [[['¿Dónde '], ['quedó', Y], ['?']]], z: 104 }, { a: T.respuesta, b: T.comenta - .04, ve: [[['¡En la '], [String(RESPUESTA), Y], ['!']]], z: 130 },
  { a: T.comenta, b: T.manda - .04, ve: [[['Comenta', Y], [' en qué']], [['número quedó']]], z: 84, vis: 'escribir', texto: 'En la ' + RESPUESTA, k: 1.7 }, { a: T.manda, b: T.sigue - .04, ve: [[['Mándaselo a '], ['ese amigo', Y]], [['que parpadea demasiado']]], z: 66, vis: 'compartir', k: 1.3 },
  { a: T.sigue, b: T.bucle - .04, ve: [[['Sígueme', Y], [', que la próxima']], [['tiene '], ['cinco', R]]], z: 72, vis: 'seguir', k: 1.1 }, { a: T.bucle, b: DUR, ve: [[['Y ahora '], ['dime', Y], ['...']]], z: 92 }];
export const luz = t => Math.max(1 - sm((t - T.listo - .3) / .5), sm((t - T.respuesta) / .25));   // 1 = se ve quien la esconde
export const fuego = t => sm((t - T.giro + .3) / 1.0) * (1 - sm((t - T.sigue) / 1.6));          // el cambio de mitad transforma el escenario
export const GOLPES = [[T.ya, .5], [T.giro, .9], [T.respuesta, .7]];
export const plan = () => ({ duration: DUR, dur: DUR, answer: RESPUESTA, cues, voces: VOZ, prefijo: PREFIJO, momentos: T });
