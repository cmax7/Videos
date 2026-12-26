// Pon a prueba tu cerebro: 25 numeros nacen dentro de un cerebro, salen, lo rodean y arman un tablero; hay 25 segundos para encontrarlos del 1 al 25.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 16.2, ORDEN = [16, 3, 22, 11, 8, 5, 19, 1, 25, 14, 12, 24, 9, 6, 20, 2, 17, 13, 21, 4, 23, 7, 18, 10, 15];
export const SALE = 1.25, VUELA = 5.4, MARCO = 5.4, RELOJ = 8.2, PASA = 11.2, K1 = .085, NIV = PASA + 25 * K1 + .2;
export const PASO = 1.66, BX = -.38, BY = -.35, MED = 4.52, PISO = -7.35, casa = i => [BX + (i % 5 - 2) * PASO, BY + (2 - Math.floor(i / 5)) * PASO, 0];
// orden de llegada: del centro hacia afuera
const O = ORDEN.map((_, i) => i).sort((a, b) => { const d = i => Math.hypot(i % 5 - 2, Math.floor(i / 5) - 2) + .13 * az(i + 3); return d(a) - d(b); }); export const TURNO = ORDEN.map((_, i) => O.indexOf(i)), VUE = .74;
export const parte = i => VUELA - .05 + TURNO[i] * .066, golpe = i => parte(i) + VUE, FINT = VUELA - .05 + 24 * .066 + VUE; // sale de la orbita, golpea en su casa, tablero completo
