// El puente del templo perdido. Muestra: gancho, explicacion y primer puente completo. Los tiempos salen de la voz.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const P1 = [0, 1, 1, 0, 1], N = 5, FZ = -1.7, FP = 2.95, FX = 1.42, fila = i => FZ - i * FP, lado = k => (k ? 1 : -1) * FX;   // camino: 0 izquierda, 1 derecha
export const DUR = 28.4;
// voz: [archivo, segundo]
export const VOZ = [['pregunta', .06], ['explica', 1.98], ['error', 5.30], ['listo', 7.30], ['cruza', 13.42]];
export const BRILLAN = 2.75, SECAEN = 4.42, VACIO = 6.0, YA = 8.02;
export const PRENDE = i => 8.45 + i * .74, APAGA = 13.0, REV = i => 15.65 + i * 2.25, SALTO = [.38, .95], LLEGA = REV(4) + 1.45, OJOS = LLEGA + .85;
// luz de oro de la piedra k de la fila i
export function oro(i, k, t) {
  if (t < 8) { const e = t - BRILLAN - i * .09; return e > 0 ? sm(e / .12) * (1 - sm((e - .55) / .5)) : 0; }   // todas a la vez: solo muestra que se iluminan
  if (P1[i] !== k) return 0; const e = t - PRENDE(i); if (t < APAGA + .4) return e > 0 ? (sm(e / .10) + .55 * Math.exp(-e * 5)) * (1 - sm((t - APAGA) / .32)) : 0;
  const r = t - REV(i); return r > 0 ? (sm(r / .08) + .7 * Math.exp(-r * 5)) * (1 - .6 * sm((r - 1.2) / .8)) : 0;
}
// fila que toca decidir, y cuanto lleva
export const turno = t => { for (let i = 0; i < N; i++) if (t < REV(i)) return i; return N; };
export const duda = (i, t) => { const a = i ? REV(i - 1) + SALTO[1] : 14.0; return t > a && t < REV(i) ? sm((t - a) / .25) * (1 - sm((t - REV(i) + .08) / .08)) * (.55 + .45 * Math.sin((t - a) * 7.5 - 1.2)) : 0; };
export const golpes = [[SECAEN, 1], ...[0, 1, 2, 3, 4].map(i => [REV(i), .55]), [OJOS, 1.1]];
export const tiembla = t => golpes.reduce((s, [g, f]) => t > g ? s + f * Math.exp(-(t - g) * 3.4) : s, 0) + (t > OJOS ? .5 * sm((t - OJOS) / .6) : 0);
// camara: [x, y, z, inclinacion, giro, apertura]
const A = [0, 6.0, 8.4, -.255, 0, 60], est = i => [i ? lado(P1[i - 1]) * .22 : 0, 4.5, fila(i) + 7.2, -.27, 0, 60], mez = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
export function camara(t) {
  let c; if (t < 1.75) { const u = 1 - (1 - cl(t / 1.75)) ** 3; c = mez([0, 6.25, 17.3, -.20, 0, 66], A, u); }
  else c = A.slice();
  { const u = sm((t - SECAEN - .1) / .5) * (1 - sm((t - VACIO + .55) / .5)); c[4] += .075 * u; c[3] -= .07 * u; }   // mira caer la columna
  { const u = sm((t - VACIO + .32) / .75) * (1 - sm((t - 7.18) / .62)); c = mez(c, [0, 5.6, 1.7, -1.13, 0, 74], u); }   // se asoma al vacio
  c[2] -= .5 * sm((t - PRENDE(0)) / 5) * (t < 20); // avance minimo mientras memoriza
  if (t > 13.3) { c = mez(c, est(0), sm((t - 13.3) / 1.0)); for (let i = 0; i < N; i++) { const u = cl((t - REV(i) - SALTO[0]) / (SALTO[1] - SALTO[0])); if (u <= 0) break; const b = i < N - 1 ? est(i + 1) : [lado(P1[4]) * .3, 4.3, fila(4) + 4.4, -.20, 0, 60]; c = mez(est(i), b, u * u * (3 - 2 * u)); c[1] += .62 * Math.sin(Math.PI * u); c[3] += -.05 * Math.sin(Math.PI * u); const e = t - REV(i) - SALTO[1]; if (e > 0) c[1] -= .22 * Math.exp(-e * 7) * Math.sin(Math.min(Math.PI, e * 14)); }
    const u = cl((t - LLEGA + .55) / .75); if (u > 0) { c = mez(c, [0, 4.1, fila(4) - .1, -.02, 0, 62], u * u * (3 - 2 * u)); c[1] += .7 * Math.sin(Math.PI * u); } { const g = sm((t - LLEGA - .22) / .62), v = sm((t - OJOS) / 1.4); c[4] += .70 * g; c[3] += .06 * g + .02 * v; c[5] -= 9 * v; } }
  c[0] += .035 * Math.sin(t * .9); c[1] += .03 * Math.sin(t * 1.23 + 1); c[4] += .004 * Math.sin(t * .7);
  const s = tiembla(t) * .055; c[0] += s * Math.sin(t * 61); c[1] += s * Math.sin(t * 73 + 1); c[3] += s * .12 * Math.sin(t * 67 + 2); return c;
}
export const plan = () => ({ dur: DUR });
