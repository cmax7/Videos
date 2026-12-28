// El puente del templo perdido. Abre con una caida: la piedra equivocada se rompe, caes, y el tiempo retrocede. Los tiempos salen de la voz.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const P1 = [0, 1, 1, 0, 1], N = 5, FZ = -1.7, FP = 2.95, FX = 1.42, fila = i => FZ - i * FP, lado = k => (k ? 1 : -1) * FX;   // camino: 0 izquierda, 1 derecha
export const DUR = 20.4;
// voz: [archivo, segundo]
export const VOZ = [['pregunta', .05], ['explica', 2.46], ['listo', 5.66], ['cruza', 10.12]];
export const PISA = .30, QUIEBRA = .44, FRENA = 1.80, VUELTA = 2.46;   // caida del comienzo y retroceso
export const BRILLAN = 3.15, SECAEN = 4.98, YA = 6.39;
const RV = [11.45, 13.0, 14.45, 15.8, 17.05]; export const PRENDE = i => 6.72 + i * .55, APAGA = 9.88, REV = i => RV[i], SALTO = [.22, .66], LLEGA = RV[4] + 1.1, OJOS = LLEGA + .62;
// segundo de la caida: avanza, se detiene y corre hacia atras
export const caida = t => t < FRENA ? t : t < VUELTA ? FRENA * (1 - sm((t - FRENA - .06) / (VUELTA - FRENA - .06))) : -1;
export const peligro = t => { const q = caida(t); return q < 0 ? 0 : t < FRENA ? 1 : 1 - sm((t - FRENA - .3) / .3); };
// luz de oro de la piedra k de la fila i
export function oro(i, k, t) {
  if (t < YA) { const e = t - BRILLAN - i * .08; return e > 0 ? sm(e / .10) * (1 - sm((e - .55) / .45)) : 0; }   // todas a la vez: solo muestra que se iluminan
  if (P1[i] !== k) return 0; const e = t - PRENDE(i); if (t < APAGA + .4) return e > 0 ? (sm(e / .08) + .55 * Math.exp(-e * 6)) * (1 - sm((t - APAGA) / .26)) : 0;
  const r = t - REV(i); return r > 0 ? (sm(r / .06) + .7 * Math.exp(-r * 6)) * (1 - .6 * sm((r - .9) / .6)) : 0;
}
export const rojo = (i, k, t) => { const q = caida(t); return i === 2 && k === 0 && q > PISA - .02 && q < QUIEBRA + .06 ? sm((q - PISA + .02) / .06) * 1.3 : 0; };
export const turno = t => { for (let i = 0; i < N; i++) if (t < REV(i)) return i; return N; };
export const duda = (i, t) => { const a = i ? REV(i - 1) + SALTO[1] - .06 : 10.62; return t > a && t < REV(i) ? sm((t - a) / .16) * (1 - sm((t - REV(i) + .07) / .07)) * (.62 + .38 * Math.sin((t - a) * 11 - 1.2)) : 0; };
export const golpes = [[SECAEN, 1], ...RV.map((r, i) => [r, .6 + .05 * i]), [OJOS, 1.1]];
export const tiembla = t => golpes.reduce((s, [g, f]) => t > g ? s + f * Math.exp(-(t - g) * 4) : s, 0) + (t > OJOS ? .5 * sm((t - OJOS) / .5) : 0);
// camara: [x, y, z, inclinacion, giro, apertura, ladeo]
const A = [0, 6.0, 8.4, -.255, 0, 60, 0], est = i => [i ? lado(P1[i - 1]) * .22 : 0, 4.5, fila(i) + 7.2, -.27, 0, 60, 0], mez = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
function cae(q) {   // salto, pisada en falso y caida libre entre las columnas
  const u = cl(q / PISA), z2 = fila(2), c = mez([.75, 3.15, z2 + 6.4, -.16, .05, 74, -.10], [-.80, 2.15, z2 + 1.9, -.62, -.02, 74, .05], u); c[1] += .55 * Math.sin(Math.PI * u);
  if (q > PISA) { const e = q - PISA; c[1] -= .34 * Math.sin(Math.min(Math.PI / 2, e * 14)); c[3] -= .30 * sm(e / .14); }
  if (q > QUIEBRA) { const e = q - QUIEBRA, a = sm(e / .34); c[1] -= 12.6 * e * e; c[0] = lerp(c[0], .02 * Math.sin(e * 9), a); c[2] = lerp(c[2], z2 + 1.47, a); c[3] = lerp(c[3], -1.42, a); c[5] += 14 * sm(e / 1.2); c[6] = lerp(c[6], .85 * e, sm(e / .5)); c[4] += .10 * Math.sin(e * 5) * a; }
  const s = .05 * Math.exp(-Math.abs(q - PISA) * 5) * (q > PISA) + .035 * cl(q - QUIEBRA); c[0] += s * Math.sin(q * 71); c[1] += s * Math.sin(q * 83 + 1); return c;
}
export function camara(t) {
  let c; const q = caida(t); if (q >= 0) { c = cae(q); if (t > FRENA) c = mez(c, A, sm((t - VUELTA + .30) / .42)); }
  else c = t < VUELTA + .2 ? mez(cae(0), A, sm((t - VUELTA + .30) / .42)) : A.slice();
  { const u = sm((t - SECAEN - .06) / .4) * (1 - sm((t - 5.75) / .45)); c[4] += .085 * u; c[3] -= .07 * u; }   // mira caer la columna
  if (t > 6 && t < 10.5) c[2] -= .5 * sm((t - PRENDE(0)) / 3.4);
  if (t > APAGA + .1) { c = mez(c, est(0), sm((t - APAGA - .1) / .7)); for (let i = 0; i < N; i++) { const u = cl((t - REV(i) - SALTO[0]) / (SALTO[1] - SALTO[0])); if (u <= 0) break; const b = i < N - 1 ? est(i + 1) : [lado(P1[4]) * .3, 4.3, fila(4) + 4.4, -.20, 0, 60, 0]; c = mez(est(i), b, u * u * (3 - 2 * u)); c[1] += .66 * Math.sin(Math.PI * u); c[3] += -.06 * Math.sin(Math.PI * u); c[5] += 5 * Math.sin(Math.PI * u); c[6] += (P1[i] ? -.035 : .035) * Math.sin(Math.PI * u); const e = t - REV(i) - SALTO[1]; if (e > 0) c[1] -= .26 * Math.exp(-e * 9) * Math.sin(Math.min(Math.PI, e * 18)); }
    const u = cl((t - LLEGA + .42) / .58); if (u > 0) { c = mez(c, [0, 4.1, fila(4) - .1, -.02, 0, 62, 0], u * u * (3 - 2 * u)); c[1] += .7 * Math.sin(Math.PI * u); } { const g = sm((t - LLEGA - .12) / .48), v = sm((t - OJOS) / 1.3); c[4] += .70 * g; c[3] += .06 * g + .02 * v; c[5] -= 10 * v; } }
  if (q < 0) { c[0] += .035 * Math.sin(t * .9); c[1] += .03 * Math.sin(t * 1.23 + 1); c[4] += .004 * Math.sin(t * .7); const s = tiembla(t) * .055; c[0] += s * Math.sin(t * 61); c[1] += s * Math.sin(t * 73 + 1); c[3] += s * .12 * Math.sin(t * 67 + 2); } return c;
}
export const plan = () => ({ dur: DUR });
