// El expreso de medianoche: tiempos, recorrido, pasajeros y camara. Todo lo que pasa se decide aqui (tambien lo lee audio.py).
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u, az = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const DUR = 64.6, X0 = -.80, VUELTA = 600, LEJOS = 1.05;                // la via da la vuelta cada 600 m; LEJOS: la camara, un 5 % mas lejos (pedido)
export const S = [0, 75, 150, 225, 375, 450, 525, 600];                         // parada de cada estacion, en metros (la 7 es otra vez la primera)
export const LLEGA = [1.9, 11.2, 16.9, 22.2, 36.7, 42.3, 47.15], SALE = [8.02, 13.75, 19.05, 32.1, 39.6, 44.55, 57.4], CIERRA = [7.64, 13.37, 18.67, 24.72, 39.25, 44.2, 49.0], YA = 7.98; // el tren para, parte y cierra puertas
export const TUN = [262, 332], RAYOS = [35.2, 36.9, 41.0, 45.7, 47.3, 49.25, 53.75];                                      // tunel (metros) y relampagos
// preguntas: [reloj cae, empieza a contar, segundos, ventanas desde, cuantas, cada cuanto, numero grande]
export const PREG = [{ cae: 25.05, ini: 25.5, n: 4, ven: 29.62, cu: 5, cada: .30, num: 31.0 }, { cae: 49.3, ini: 49.75, n: 4, ven: 53.9, cu: 8, cada: .29, num: 56.15 }];
export const COMENTA = 57.5, MANDA = 59.75, SIGUE = 62.1;
export const VOZ = [['pregunta', .10], ['cuenta', 2.25], ['listo', 6.95], ['van', 25.0], ['cinco', 31.0], ['ahora', 33.95], ['quedaron', 49.25], ['ocho', 56.17], ['comenta', COMENTA], ['manda', MANDA], ['sigue', SIGUE]];
const V0 = 10.5, mod = (x, n) => ((x % n) + n) % n, T6 = DUR - SALE[6], ACE = 2 * (T6 - (VUELTA - V0 * LLEGA[0] / 2 - S[6]) / V0);
const D0 = t => { if (t < LLEGA[0]) { const u = 1 - t / LLEGA[0]; return -V0 * LLEGA[0] / 2 * u * u; } for (let k = 0; k < 6; k++) { if (t < SALE[k]) return S[k]; if (t < LLEGA[k + 1]) return lerp(S[k], S[k + 1], sm((t - SALE[k]) / (LLEGA[k + 1] - SALE[k]))); } const e = t - SALE[6]; return e < 0 ? S[6] : S[6] + (e < ACE ? V0 * (e ** 3 / ACE ** 2 - e ** 4 / 2 / ACE ** 3) : V0 * (e - ACE / 2)); };
export const D = t => D0(mod(t, DUR)) + VUELTA * Math.floor(t / DUR), vel = t => (D(t + .004) - D(t - .004)) / .008, rel = (q, d) => mod(q - d + VUELTA / 2, VUELTA) - VUELTA / 2;
export const AMAINA = 56.15, tormenta = t => t < 34 ? 0 : 1 - sm((t - AMAINA) / 1.3), aurora = t => sm((t - 56.2) / 1.1) * (1 - sm((t - 61) / 2.8)), rayo = t => RAYOS.reduce((a, r) => { const e = t - r; return e < 0 || e > .9 ? a : a + Math.exp(-e * 9) * (e < .07 || e > .13 ? 1 : .25); }, 0);
export const ciclo = f => Math.max(1, Math.round(f * DUR / 6.283185)) * 6.283185 / DUR;                                    // ritmo que calza justo con el bucle
export const ZV = k => -9.75 - 8.9 * k, PU = 1.3;                               // centro de cada vagon; puertas: izquierda (+z) se sube, derecha (-z) se baja
export const puerta = t => Math.max(...LLEGA.map((a, k) => sm((t - a - .02) / .32) * (1 - sm((t - CIERRA[k]) / .34))));
// ---- pasajeros: [estacion, sube/baja, hora en que cruza la puerta, de donde viene o adonde va, ropa] (z medida desde el centro del vagon de esa estacion)
export const VAG = [0, 1, 1, 1, 1, 1, 1, 0];
export const ROPA = [
  { c: '#a58a5e', h: '#4a3a2a', mal: '#2a3358', k: '#14161d' }, { c: '#8a2438', m: 1, h: '#8a2438', p: '#e0b090', mal: '#7a4522' }, { c: '#2f4378', h: '#1a2038', mal: '#6a3a1e', k: '#d9a441', p: '#d8a582' },
  { c: '#1f6a5c', m: 1, h: '#1f6a5c', p: '#8a5a3c', s: '#d8c7a8', mal: '#3a2430' }, { c: '#b8863a', m: 1, h: '#5a2430', p: '#d8a07a', s: '#5a2430', mal: '#2a2f45' }, { c: '#4a4f5e', h: '#22242c', mal: '#8a5226', k: '#8c1526', p: '#a87350' }, { c: '#c9bfae', m: 1, h: '#8c1526', p: '#c08a66', s: '#8c1526', mal: '#8c1526' }, { c: '#5d6b3a', h: '#2f3522', mal: '#7a4522', k: '#d9a441', p: '#c99570' },
  { c: '#6a3f6e', m: 1, h: '#3a2244', p: '#e0b090', s: '#d8c7e0', mal: '#2a2f45' }, { c: '#2a7a94', h: '#143a48', mal: '#8a5226', k: '#e8dfd2', p: '#8a5a3c' }, { c: '#a85a3a', h: '#4a2418', mal: '#22342c', k: '#14161d', p: '#d8a582' }, { c: '#8f9ab0', m: 1, h: '#2f4378', p: '#a87350', s: '#2f4378', mal: '#5a1626' },
  { c: '#23262f', h: '#0e0f14', mal: '#c08a3a', k: '#d9a441', p: '#c99570' }, { c: '#c26a7a', m: 1, h: '#6a2438', p: '#8a5a3c', s: '#f0e4d8', mal: '#3a2430' }, { c: '#7a6a2a', h: '#3a3214', mal: '#2a3358', k: '#8c1526', p: '#d8a07a' }, { c: '#3f8a5a', m: 1, h: '#d9a441', p: '#e0b090', s: '#d9a441', mal: '#6a3a1e' }, { c: '#d8cfc0', h: '#6a5a44', mal: '#5a1626', k: '#2f4378', p: '#a87350' }, { c: '#5a2f8a', m: 1, h: '#5a2f8a', p: '#c08a66', s: '#e8dfd2', mal: '#c08a3a' }];
// quien baja siempre es alguien que subio antes: el tren lleva una cuenta de verdad
export const GENTE = [
  [0, 1, 3.90, [[2.5, 6.6], [1.9, 3.4]], 0, 2.65], [0, -1, 5.26, [[2.8, -2.6], [4.6, -5.2], [5.2, -9]], 0, 2.65],
  [1, 1, 12.08, [[4.0, 1.65]], 2], [1, 1, 12.67, [[5.1, .35]], 3], [1, 1, 13.25, [[4.9, -1.4], [2.6, .1]], 5],
  [2, -1, 17.25, [[2.8, -1.4], [5.0, -2.6], [8.6, -4.4]], 3], [2, 1, 17.8, [[3.6, .1]], 6], [2, 1, 18.5, [[4.7, 1.35]], 7],
  [3, 1, 23.12, [[3.8, 1.7]], 1], [3, -1, 23.15, [[2.7, -1.6], [5.0, -3.0], [8.8, -4.6]], 2], [3, 1, 23.75, [[4.7, .5]], 4], [3, -1, 24.0, [[2.7, -1.4], [5.2, -2.2], [8.8, -4.2]], 7], [3, 1, 24.45, [[5.5, -1.3], [2.8, .2]], 8],
  [4, 1, 37.6, [[3.6, 1.7]], 9], [4, -1, 37.5, [[2.7, -1.6], [5.0, -3.0], [8.8, -4.6]], 6], [4, 1, 38.1, [[4.5, .6]], 10], [4, -1, 38.3, [[2.7, -1.3], [5.2, -2.0], [8.8, -4.2]], 4], [4, 1, 38.6, [[5.5, 1.8], [3.0, 1.1]], 11], [4, 1, 39.08, [[6.2, .2], [3.0, .5]], 12],
  [5, -1, 42.5, [[2.7, -1.6], [5.0, -3.0], [8.8, -4.6]], 5], [5, 1, 43.18, [[3.7, 1.5]], 13], [5, -1, 43.05, [[2.7, -1.3], [5.2, -2.0], [8.8, -4.2]], 9], [5, 1, 43.75, [[4.9, .4]], 14], [5, -1, 43.6, [[2.8, -1.6], [4.8, -3.1], [8.8, -4.8]], 11],
  [6, 1, 48.05, [[3.7, 1.7]], 15], [6, -1, 47.9, [[2.7, -1.5], [5.0, -2.6], [8.8, -4.6]], 13], [6, 1, 48.5, [[4.7, .4]], 16], [6, 1, 48.97, [[5.6, -1.2], [2.9, .2]], 17]];
export const VEL = 2.05;
// quienes van a bordo al final de cada mitad, calculado desde GENTE (nunca a mano)
export const abordo = k => { const L = []; for (const [e, tp, , , r] of [...GENTE].sort((a, b) => a[2] - b[2])) if (e <= k) tp > 0 ? L.push(r) : L.splice(L.indexOf(r), 1); return L; };
export const VENT = [3.5, 2.45, 0, -2.45, -3.5];                                                                     // ventanas de un vagon, de izquierda a derecha
export const ESPERA = [[0, 2.6, -17.5, -.9, 2], [0, 3.3, -18.3, 2.2, 6], [0, 2.4, -24, -1.2, 5]];   // quienes solo despiden, lejos del vagon
// ---- camara: [hora, ojo x y z, mira x y z, lente, w] con w = 1 quieta en la estacion, w = 0 viaja con el tren
const L0 = ZV(0), L1 = ZV(1);
export const CAM = [
  [-.6, 5.2, 1.0, 11.6, .95, 2.3, -1, 42, 1], [0, 4.75, 1.15, 11.0, .85, 2.42, -1, 41, 1], [1.05, 3.6, 1.6, 10.6, .3, 2.45, -.8, 39, 1], [1.9, 3.35, 1.85, 10.3, .2, 2.45, -.8, 38, 1], [2.45, 3.5, 1.95, 10.1, .3, 2.4, -.8, 38, 1],
  [3.1, 9.6, 3.9, 2.4, .1, 2.2, -6.2, 39, 1], [3.72, 13.4, 5.6, L0, -.3, 2.62, L0, 38, 1], [5.68, 12.7, 5.3, L0, -.3, 2.62, L0, 38, 1],
  [6.30, 7.4, 3.4, 4.6, 1.2, 2.3, 1.2, 39, 1], [6.85, 2.75, 2.5, 10.2, 1.70, 2.06, 4.7, 32, 1], [7.9, 2.55, 2.42, 9.6, 1.72, 2.06, 4.8, 31, 1],
  [8.25, 3.6, 2.3, 10.4, .5, 2.3, .5, 40, 1], [8.95, 6.4, 1.9, 8.2, -.6, 2.1, -1.2, 44, 0], [9.6, 7.0, 1.5, 4.2, -.8, 2.0, -2.6, 44, 0],
  [10.25, 10.6, 3.6, L1 + 1.5, -.6, 2.3, L1 + 1.2, 41, 1], [10.95, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [13.6, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1],
  [14.3, 10.2, 5.8, -4.5, -.8, 1.9, -8.5, 42, 0], [14.95, 7.4, 6.8, 11.0, -1.2, 1.4, -4.5, 44, 0], [15.4, 7.6, 6.0, 9.5, -1.2, 1.6, -5, 44, 0],
  [15.95, 10.6, 5.6, L1 + 1.8, -.6, 2.3, L1 + 1.2, 41, 1], [16.6, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [19.0, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1], [19.65, 7.0, 2.4, -7.5, -.5, 1.6, -6.5, 42, 0], [20.15, 4.9, 1.35, -1.2, -.4, 1.25, -2.9, 46, 0], [20.6, 5.2, 1.4, -.6, -.4, 1.35, -2.6, 46, 0],
  [21.25, 10.6, 4.2, L1 + 1.8, -.6, 2.3, L1 + 1.2, 41, 1], [21.95, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [25.0, 12.7, 5.3, L1, -.3, 2.62, L1, 38, 1], [29.3, 11.7, 4.9, L1, -.3, 2.7, L1, 38, 1], [29.95, 20.6, 6.8, L1, -.3, 3.75, L1, 38, 1], [31.7, 19.6, 6.5, L1, -.3, 3.75, L1, 38, 1],
  [32.75, 7.6, 3.6, 9.0, -.7, 2.3, -.5, 42, 0], [33.2, 2.0, 2.5, 12.6, -.8, 2.35, 0, 44, 0], [34.8, 1.5, 2.9, 11.4, -.8, 2.35, 0, 44, 0], [35.15, 2.2, 3.3, 12.4, -.8, 2.5, -1, 44, 0],
  [35.75, 10.6, 5.0, L1 + 1.8, -.6, 2.3, L1 + 1.2, 41, 1], [36.4, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [39.3, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1],
  [40.15, 7.2, 1.7, 1.5, -.8, 2.0, -4, 44, 0], [40.6, 5.2, 1.0, 9.6, -.8, 2.5, -.6, 46, 0], [41.05, 6.2, 1.5, 8.6, -.8, 2.5, -.8, 45, 0], [41.65, 10.8, 5.0, L1 + 1.6, -.6, 2.3, L1 + 1.0, 41, 1], [42.2, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [44.25, 12.6, 5.3, L1, -.3, 2.62, L1, 38, 1],
  [45.15, 4.6, 7.4, -17, -.8, 2.8, 2, 44, 0], [45.6, 3.2, 7.2, -14.5, -.8, 2.8, 6, 44, 0], [46.4, 10.8, 5.6, L1 + 1.6, -.6, 2.4, L1 + 1.0, 41, 1], [47.0, 13.5, 5.7, L1, -.3, 2.62, L1, 38, 1], [49.2, 12.7, 5.3, L1, -.3, 2.62, L1, 38, 1], [53.4, 11.5, 4.8, L1, -.3, 2.7, L1, 38, 1],
  [53.95, 15.6, 5.4, L1 + 1.6, -.3, 3.3, L1 + 1.6, 38, 1], [55.75, 15.6, 5.4, L1 - 6.4, -.3, 3.3, L1 - 6.4, 38, 1], [56.35, 31.0, 8.6, L1 - 2.7, -.3, 5.6, L1 - 2.7, 42, 1], [57.3, 29.8, 8.2, L1 - 2.7, -.3, 5.4, L1 - 2.7, 42, 1],
  [58.7, 7.8, 3.2, 9.5, -.7, 2.9, -1, 42, 0], [59.6, 3.8, 2.0, 12.2, -.6, 3.1, 0, 42, 0], [61.2, 5.0, 1.7, 11.4, -.6, 3.0, -.5, 42, 0], [DUR - .6, 5.2, 1.0, 11.6, .95, 2.3, -1, 42, 1], [DUR, 4.75, 1.15, 11.0, .85, 2.42, -1, 41, 1], [DUR + 1.05, 3.6, 1.6, 10.6, .3, 2.45, -.8, 39, 1]];
export const ancla = t => [9.02, 14.35, 19.7, 32.9, 40.2, 45.2, 60].findIndex(x => t < x) + 8 * (t >= 60) ;                  // estacion a la que esta atada la camara cuando w = 1 (cambia solo cuando w = 0)
export function camara(t) { let i = 0; while (i < CAM.length - 2 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1], p = CAM[Math.max(0, i - 1)], n = CAM[Math.min(CAM.length - 1, i + 2)], h = b[0] - a[0], u = cl((t - a[0]) / h);
  return a.slice(1).map((v, j) => { j++; const pend = (q, r, s) => { const d1 = (r[j] - q[j]) / (r[0] - q[0] || 1), d2 = (s[j] - r[j]) / (s[0] - r[0] || 1); return d1 * d2 <= 0 ? 0 : 2 * d1 * d2 / (d1 + d2); }, m0 = pend(p, a, b), m1 = pend(a, b, n), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * h * m0 + (3 * u2 - 2 * u3) * b[j] + (u3 - u2) * h * m1; }); }   // sin rebotes entre puntos
export const plan = () => ({ dur: DUR });
