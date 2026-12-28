// Encuentra la letra y el numero escondidos: el templo abre un ojo y reta a quien mira. Dos fases de 10 segundos; cada reloj parte despues de su espectaculo (golpe del reloj, cuenta 3-2-1 en las losas y "¡Ya!").
import { cierre } from '../../motor/comun/frases.mjs';
export const VIDEO = { id: 'letras-01', titulo: '¿Puedes encontrar la N entre todas estas M?' };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 60 / 144, DUR = 136 * B, CO = 17, FI = 21, ESC = 10.6 / CO, BUCLE = DUR - 3.95;
// INI a FIN: 10 segundos justos. nace: el signo de oro cae contra el muro. choca: las losas pasan a letras o numeros. reloj: cae el cronometro y las losas vuelven a soles para la cuenta. mez: estalla la cuenta y recien ahi se esconde la respuesta
const fase = (ini, nace, vuelve, meta, si, no) => ({ INI: ini, FIN: ini + 10, nace, choca: nace + .35, reloj: ini - 4.6, estalla: ini - 4.68, sube: ini - 3.5, cuenta: [ini - 7 * B, ini - 5 * B, ini - 3 * B], mez: ini - .70, ya: ini - B, vuelve, meta, si, no });
export const FASES = [fase(26 * B, 2.05, 23.15, [12, 5], 'N', 'M'), fase(82 * B, 26.8, 46.45, [5, 15], '6', '9')], [F1, F2] = FASES;
export const OSCURO = 24.35, OJO2 = 25.05, LUZ = 26.7, CAMBIO = 24.9; // se apagan las antorchas, el ojo se abre en rojo, vuelve el fuego
export const w = f => 2 * Math.PI * Math.round(f * DUR / (2 * Math.PI)) / DUR; // velocidad de vaiven que calza con el bucle
export const pos = (c, f) => [(c - (CO - 1) / 2) * ESC, ((FI - 1) / 2 - f) * ESC], az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const chueco = i => (az(i * 1.7 + 5) - .5) * .30; // cada signo va apenas inclinado, como tallado a mano
// olas de media vuelta: [centro x, y, cuando, retraso por distancia]
export const OLAS = FASES.flatMap(F => [[0, 0, F.choca, .055], [0, 0, F.reloj + .15, .045], [0, 0, F.mez, .03], [...pos(...F.meta), F.vuelve, .062]]);
export const parte = (n, c, f) => { const [x0, y0, t, k] = OLAS[n], [x, y] = pos(c, f); return t + k * Math.hypot(x - x0, y - y0); };
export const giro = (c, f, t) => Math.PI * (1 + OLAS.reduce((a, _, n) => a + sm((t - parte(n, c, f)) / .42), 0)); // multiplo de 2PI: signo a la vista; si no, el sol tallado
export const signo = (c, f, t) => { const k = t < parte(4, c, f) ? 0 : 1, F = FASES[k]; return c === F.meta[0] && f === F.meta[1] && t >= parte(4 * k + 2, c, f) && t < parte(4 * k + 3, c, f) + .3 ? F.si : F.no; };
const Y = '#ffd84a', V = '#5dff8f', R = '#ff6a4a';
export function build() { const f = cierre(VIDEO.id), cu = (a, b, c, vis, y) => ({ a, b, di: c.di, ve: c.ve, z: c.z, vis, y }), aqui = [[['¡Aquí estaba!', V]]], cuenta = F => [...F.cuenta.map((a, i) => ({ a, b: a, di: ['¡Tres!', '¡Dos!', '¡Uno...!'][i], golpe: 1 })), { a: F.ya, b: F.ya, di: '¡Yaaa!', golpe: 1 }];
  return { answer: 'N6', duration: DUR, cues: [
    { a: 0, b: 1.88, di: '¿Crees que tienes buena vista?', ve: [[['¿Crees que tienes']], [['buena vista', Y], ['?']]], z: 88, y: 200 },
    { a: 1.9, b: 6.05, di: 'Encuentra la única ene entre cientos de emes.', ve: [[['Encuentra la '], ['única N', Y]], [['entre cientos de '], ['M', Y]]], z: 82, y: 440 },
    { a: F1.reloj + .1, b: F1.sube + .1, di: 'Solo tienes diez segundos.', ve: [[['Solo tienes']], [['10 segundos', Y]]], z: 104, y: 430 }, ...cuenta(F1),
    { a: F1.FIN + .05, b: 22.3, di: '¡Aquí estaba!', ve: aqui, z: 112, y: 205 },
    { a: 22.3, b: 22.3, di: '¿La viste?' }, { a: 23.3, b: 23.3, di: 'Eso era lo fácil.' }, { a: 22.35, b: 24.4, ve: [[['¿La viste?']], [['Eso era '], ['lo fácil', Y]]], z: 92, y: 410 },
    { a: OJO2 + .1, b: 26.65, di: 'Ahora va en serio.', ve: [[['Ahora va '], ['en serio', R]]], z: 100, y: 370 },
    { a: 26.68, b: 29.5, di: 'Un solo seis entre cientos de nueves.', ve: [[['Un solo '], ['6', Y]], [['entre cientos de '], ['9', Y]]], z: 88, y: 440 },
    { a: F2.reloj + .1, b: F2.sube + .1, di: 'Otros diez segundos.', ve: [[['Otros']], [['10 segundos', Y]]], z: 104, y: 430 }, ...cuenta(F2),
    { a: F2.FIN + .05, b: 46.25, di: '¡Y aquí el seis!', ve: [[['¡Y aquí el 6!', V]]], z: 112, y: 205 },
    cu(46.75, 50.45, f.comenta, 'escribir', 350), cu(DUR - 6.1, DUR - 4.05, f.sigue, 'seguir', 350), cu(BUCLE, DUR - .4, f.reta, 'compartir', 118)] };
}
