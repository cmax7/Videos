// Encuentra la letra y el numero escondidos: dos fases de 10 segundos en la pared de un templo de la selva. Cada reloj parte despues de su presentacion.
import { cierre } from '../frases.mjs';
export const VIDEO = { id: 'letras-01', titulo: '¿Puedes encontrar la N entre todas estas M?' };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 60 / 144, DUR = 108 * B, CO = 17, FI = 21, ESC = 10.6 / CO, BUCLE = 41.1, O1 = .062, O2 = .062, O3 = .042, CAMBIO = 19.5;
// INI a FIN: 10 segundos justos. nace/estalla: letra de oro que presenta la fase. mez: vuelta de las losas que recien entonces esconde la respuesta. vuelve: las losas pasan a lo que sigue
const fase = (ini, nace, vuelve, meta, si, no) => ({ INI: ini, FIN: ini + 10, nace, estalla: ini - 2.06, mez: ini - 1, reloj: ini - 1.72, sube: ini - .58, vuelve, meta, si, no });
export const FASES = [fase(12 * B, -.5, 17.3, [12, 5], 'N', 'M'), fase(54 * B, 17.95, 35.1, [5, 15], '6', '9')], [F1, F2] = FASES;
export const w = f => 2 * Math.PI * Math.round(f * DUR / (2 * Math.PI)) / DUR; // velocidad de vaiven que calza con el bucle
export const pos = (c, f) => [(c - (CO - 1) / 2) * ESC, ((FI - 1) / 2 - f) * ESC], az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const chueco = i => (az(i * 1.7 + 5) - .5) * .30; // cada signo va apenas inclinado, como tallado a mano
// momento en que empieza a girar cada losa en cada ola: 0 aparecen las letras, 1 se esconde la N, 2 las letras pasan a numeros, 3 se esconde el 6, 4 vuelven los soles
export const OLAS = [[0, 0, .05, O1], [0, 0, F1.mez, O3], [...pos(...F1.meta), F1.vuelve, O2], [0, 0, F2.mez, O3], [...pos(...F2.meta), F2.vuelve, O2]];
export const parte = (n, c, f) => { const [x0, y0, t, k] = OLAS[n], [x, y] = pos(c, f); return t + k * Math.hypot(x - x0, y - y0); }, medio = (n, c, f) => parte(n, c, f) + .21;
const gira = (n, c, f, t) => sm((t - parte(n, c, f)) / .42), VUELTAS = [1, 2, 2, 2, 1];
export const giro = (c, f, t) => Math.PI * (1 + VUELTAS.reduce((a, v, n) => a + v * gira(n, c, f, t), 0)); // multiplo de 2PI: signo a la vista; si no, el sol tallado
export const signo = (c, f, t) => { const k = t < medio(2, c, f) ? 0 : 1, F = FASES[k], [n, s] = k ? [3, 4] : [1, 2]; return c === F.meta[0] && f === F.meta[1] && t >= medio(n, c, f) && t < medio(s, c, f) ? F.si : F.no; };
const Y = '#ffd84a';
export function build() { const f = cierre(VIDEO.id), cu = (a, b, c, vis, y) => ({ a, b, di: c.di, ve: c.ve, z: c.z, vis, y }), aqui = [[['¡Aquí estaba!', '#5dff8f']]];
  return { answer: 'N6', duration: DUR, cues: [
    { a: 0, b: 3.14, di: '¿Puedes encontrar la ene entre todas estas emes?', ve: [[['¿Puedes encontrar la '], ['N', Y]], [['entre todas estas '], ['M', Y], ['?']]], z: 80 }, { a: F1.reloj - .08, b: F1.sube, ve: [[['Tienes '], ['10 segundos', Y]]], z: 92, y: 700 }, { a: F1.INI, b: F1.INI, di: 'Tienes diez segundos. ¡Ya!' },
    { a: F1.FIN + .05, b: 17.15, di: '¡Aquí estaba!', ve: aqui, z: 112 },
    { a: 17.65, b: 20.6, di: 'Ahora encuentra el seis entre todos los nueves.', ve: [[['Ahora encuentra el '], ['6', Y]], [['entre todos los '], ['9', Y]]], z: 80, y: 370 }, { a: F2.reloj - .08, b: F2.sube, ve: [[['Otros '], ['10 segundos', Y]]], z: 92, y: 700 }, { a: F2.INI, b: F2.INI, di: 'Otros diez segundos. ¡Ya!' },
    { a: F2.FIN + .05, b: 34.95, di: '¡Y aquí el seis!', ve: aqui, z: 112 },
    cu(35.4, 38.9, f.comenta, 'escribir', 350), cu(39, 41, f.sigue, 'seguir', 350), cu(BUCLE, 44.65, f.reta, 'compartir', 118)] };
}
