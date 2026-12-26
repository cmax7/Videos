// La boveda: un teclado de acero con los numeros del 1 al 25; se abre si quien mira los encuentra en orden.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 9.6, ORDEN = [16, 3, 22, 11, 8, 5, 19, 1, 25, 14, 12, 24, 9, 6, 20, 2, 17, 13, 21, 4, 23, 7, 18, 10, 15], RELOJ = 2.5, PASA = 4.7, K1 = .092, ABRE = PASA + 25 * K1 + .25;
