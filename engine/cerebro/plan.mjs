// Pon a prueba tu cerebro: 25 numeros que giran alrededor de un cerebro, se ordenan en un tablero y hay 25 segundos para encontrarlos del 1 al 25.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 12.4, ORDEN = [16, 3, 22, 11, 8, 5, 19, 1, 25, 14, 12, 24, 9, 6, 20, 2, 17, 13, 21, 4, 23, 7, 18, 10, 15];
export const VUELA = 2.75, RELOJ = 4.55, PASA = 7.6, K1 = .085, NIV = PASA + 25 * K1 + .15; // vuelo al tablero, muestra del reloj, encendido en orden, niveles
export const PASO = 1.76, BX = -.38, BY = -.15, casa = i => [BX + (i % 5 - 2) * PASO, BY + (2 - Math.floor(i / 5)) * PASO, 0];
