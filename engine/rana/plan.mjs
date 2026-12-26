// Del 1 al 20 sobre hojas de nenufar: la rana salta en orden y quien mira tiene que ir por delante.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 9.2, CO = 4, FI = 5;
export const ORDEN = [14, 5, 18, 9, 2, 11, 16, 7, 20, 3, 12, 1, 6, 15, 8, 19, 10, 17, 4, 13]; // de arriba a la izquierda a abajo a la derecha
export const HOJAS = ORDEN.map((n, i) => { const c = i % CO, f = Math.floor(i / CO); return { n, x: (c - 1.5) * 2.42 + (f % 2 ? .30 : -.30) + (az(i) - .5) * .28, z: (f - 2) * 2.62 + (az(i + 40) - .5) * .34, r: 1.02 + .08 * az(i + 9), g: az(i + 70) * 6.28, c: az(i + 21) }; }), DE = n => HOJAS.find(h => h.n === n);
const T0 = 2.35; export const SALTOS = [...Array(8)].map((_, i) => ({ n: i + 1, a: T0 + i * .80, b: T0 + i * .80 + .46 })), SALE = [1.0, 8.15];
