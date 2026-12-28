// Velocidad, distancia y cruce de carriles (lo usan el plan y la escena)
export const LARGO = 4080, VMIN = 100, VMAX = 330, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const pulso = (P, t) => { const C = P.comp; let k = 0; while (k < C.length - 2 && t >= C[k + 1]) k++; return k * 4 + (t - C[k]) / (C[k + 1] - C[k]) * 4; };
export const vel = (P, t) => t < P.cierre ? VMIN + (VMAX - VMIN) * P.golpes.reduce((a, x) => a + sm((t - x) / .75), 0) / P.golpes.length : lerp(VMAX, VMIN, sm((t - P.cierre - .1) / (P.duration - P.cierre - .7)));
export const camino = P => { const n = Math.round(P.duration * 480), h = P.duration / n, T = new Float64Array(n + 1); let v = vel(P, 0); for (let i = 1; i <= n; i++) { const w = vel(P, i * h); T[i] = T[i - 1] + (v + w) / 2; v = w; } const k = LARGO / T[n]; for (let i = 0; i <= n; i++) T[i] *= k;
  const d = t => { const V = Math.floor(t / P.duration), x = (t - V * P.duration) / h, i = Math.min(n - 1, Math.floor(x)); return V * LARGO + T[i] + (T[i + 1] - T[i]) * (x - i); }; d.k = k / h; return d; };
// carriles: 1 = rojo a la izquierda y azul a la derecha; -1 = cruzados. El color siempre dice el pie.
export const DUC = [.95, .72], carril = (P, t) => 1 - 2 * sm((t - P.cruces[0]) / DUC[0]) + 2 * sm((t - P.cruces[1]) / DUC[1]);
