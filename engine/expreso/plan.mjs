// El expreso de medianoche: tiempos, recorrido, pasajeros y camara. Todo lo que pasa se decide aqui (tambien lo lee audio.py).
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 20.4, X0 = -.80, PASO = 75, S = [0, 75, 150, 225];          // parada de cada estacion, en metros
export const LLEGA = [1.9, 11.2, 16.9], SALE = [8.02, 13.75, 19.05], YA = 7.98; // hora en que el tren para y parte
export const VOZ = [['pregunta', .10], ['cuenta', 2.25], ['listo', 6.95]];
const V0 = 10.5;
export const D = t => { if (t < LLEGA[0]) { const u = 1 - t / LLEGA[0]; return -V0 * LLEGA[0] / 2 * u * u; } for (let k = 0; k < SALE.length; k++) { if (t < SALE[k]) return S[k]; const b = LLEGA[k + 1] ?? SALE[k] + 3.15; if (t < b) return lerp(S[k], S[k + 1], sm((t - SALE[k]) / (b - SALE[k]))); } return S.at(-1); };
export const vel = t => (D(t + .004) - D(t - .004)) / .008;
export const ZV = k => -9.75 - 8.9 * k, PU = 1.3;                               // centro de cada vagon; puertas: izquierda (+z) se sube, derecha (-z) se baja
export const puerta = t => Math.max(...LLEGA.map((a, k) => sm((t - a - .02) / .32) * (1 - sm((t - SALE[k] + .38) / .34))));
// ---- pasajeros: [estacion, sube/baja, hora en que cruza la puerta, de donde viene o adonde va, ropa] (z medida desde el centro del vagon de esa estacion)
export const VAG = [0, 1, 1];
export const ROPA = [
  { c: '#a58a5e', h: '#4a3a2a', mal: '#2a3358', k: '#14161d' }, { c: '#8a2438', m: 1, h: '#8a2438', p: '#e0b090', mal: '#7a4522' }, { c: '#2f4378', h: '#1a2038', mal: '#6a3a1e', k: '#d9a441', p: '#d8a582' },
  { c: '#1f6a5c', m: 1, h: '#1f6a5c', p: '#8a5a3c', s: '#d8c7a8', mal: '#3a2430' }, { c: '#b8863a', m: 1, h: '#5a2430', p: '#d8a07a', s: '#5a2430', mal: '#2a2f45' }, { c: '#4a4f5e', h: '#22242c', mal: '#8a5226', k: '#8c1526', p: '#a87350' }, { c: '#c9bfae', m: 1, h: '#8c1526', p: '#c08a66', s: '#8c1526', mal: '#8c1526' }, { c: '#5d6b3a', h: '#2f3522', mal: '#7a4522', k: '#d9a441', p: '#c99570' }];
export const GENTE = [
  [0, 1, 4.28, [[2.5, 6.6], [1.9, 3.4]], 0], [0, -1, 4.92, [[2.6, -1.9], [4.6, -4.2], [5.2, -9]], 1],
  [1, 1, 11.85, [[4.0, 1.65]], 2], [1, 1, 12.55, [[5.1, .35]], 3], [1, 1, 13.25, [[4.9, -1.4], [2.6, .1]], 5],
  [2, -1, 17.25, [[2.8, -1.4], [5.0, -2.6], [8.6, -4.4]], 4], [2, 1, 17.8, [[3.6, .1]], 6], [2, 1, 18.5, [[4.7, 1.35]], 7]];
export const VEL = 2.05;
export const ESPERA = [[0, 2.6, -17.5, -.9, 2], [0, 3.3, -18.3, 2.2, 6], [0, 2.4, -24, -1.2, 5]];   // quienes solo despiden, lejos del vagon
// ---- camara: [hora, ojo x y z, mira x y z, lente, w] con w = 1 quieta en la estacion, w = 0 viaja con el tren
const L0 = ZV(0), L1 = ZV(1);
export const CAM = [
  [-.6, 5.2, 1.0, 11.6, .95, 2.3, -1, 42, 1], [0, 4.75, 1.15, 11.0, .85, 2.42, -1, 41, 1], [1.05, 3.6, 1.6, 10.6, .3, 2.45, -.8, 39, 1], [1.9, 3.35, 1.85, 10.3, .2, 2.45, -.8, 38, 1], [2.45, 3.5, 1.95, 10.1, .3, 2.4, -.8, 38, 1],
  [3.1, 9.6, 3.9, 2.4, .1, 2.2, -6.2, 39, 1], [3.72, 13.4, 5.6, L0, -.3, 2.62, L0, 38, 1], [5.45, 12.7, 5.3, L0, -.3, 2.62, L0, 38, 1],
  [6.15, 7.4, 3.4, 4.6, 1.2, 2.3, 1.2, 39, 1], [6.85, 2.75, 2.5, 10.2, 1.70, 2.06, 4.7, 32, 1], [7.9, 2.55, 2.42, 9.6, 1.72, 2.06, 4.8, 31, 1],
  [8.25, 3.6, 2.3, 10.4, .5, 2.3, .5, 40, 1], [8.95, 6.4, 1.9, 8.2, -.6, 2.1, -1.2, 44, 0], [9.6, 7.0, 1.5, 4.2, -.8, 2.0, -2.6, 44, 0],
  [10.25, 10.6, 3.6, L1 + 1.5, -.6, 2.3, L1 + 1.2, 41, 1], [10.95, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [13.6, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1],
  [14.3, 10.2, 5.8, -4.5, -.8, 1.9, -8.5, 42, 0], [14.95, 7.4, 6.8, 11.0, -1.2, 1.4, -4.5, 44, 0], [15.4, 7.6, 6.0, 9.5, -1.2, 1.6, -5, 44, 0],
  [15.95, 10.6, 5.6, L1 + 1.8, -.6, 2.3, L1 + 1.2, 41, 1], [16.6, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [19.0, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1], [20.4, 12.8, 5.0, L1 + 3.5, -.3, 2.5, L1 + 5.5, 40, 0]];
export const ancla = t => t < SALE[0] + 1 ? 0 : t < SALE[1] + .6 ? 1 : t < SALE[2] ? 2 : 2;                  // estacion a la que esta atada la camara cuando w = 1
export function camara(t) { let i = 0; while (i < CAM.length - 2 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1], p = CAM[Math.max(0, i - 1)], n = CAM[Math.min(CAM.length - 1, i + 2)], h = b[0] - a[0], u = cl((t - a[0]) / h);
  return a.slice(1).map((v, j) => { j++; const pend = (q, r, s) => { const d1 = (r[j] - q[j]) / (r[0] - q[0] || 1), d2 = (s[j] - r[j]) / (s[0] - r[0] || 1); return d1 * d2 <= 0 ? 0 : 2 * d1 * d2 / (d1 + d2); }, m0 = pend(p, a, b), m1 = pend(a, b, n), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * h * m0 + (3 * u2 - 2 * u3) * b[j] + (u3 - u2) * h * m1; }); }   // sin rebotes entre puntos
export const plan = () => ({ dur: DUR });
