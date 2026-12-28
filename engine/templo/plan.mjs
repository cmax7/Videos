// El puente del templo perdido, version larga (guion de retencion pedido por la persona). La version anterior esta en el commit 2e9e37c.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'templo-01', titulo: '¿Tu memoria te salvaría la vida?' }, DUR = 46;
export const P1 = [0, 1, 1, 0, 1], N = 5, FZ = -1.7, FP = 2.95, FX = 1.42, fila = i => FZ - i * FP, lado = k => (k ? 1 : -1) * FX;   // puente 1: 0 izquierda, 1 derecha
export const P2 = [1, 0, 2, 2, 1, 0], N2 = 6, BX = 2.14, filaB = i => fila(4) - 3.45 - i * FP, ladoB = k => (k - 1) * BX;             // puente 2: 0 izquierda, 1 centro, 2 derecha
export const CENTROS = P2.filter(k => k === 1).length, NUM = [1, 2, 3], ALTAR = filaB(6) - 5.6;                                             // la ultima trampa: cuantas veces fue el centro
export const VOZ = [['gancho', .04], ['cruza', 10.02], ['giro', 16.92], ['cuidado', 27.24], ['casi', 30.90], ['centro', 33.85], ['comenta', 38.62], ['manda', 40.18], ['sigue', 42.92]];
export const PISA = .30, QUIEBRA = .42, FRENA = 1.62, VUELTA = 2.24;
export const PRENDE = i => 5.05 + i * .72, APAGA = 9.80, REV = i => [11.1, 12.23, 13.35, 14.43, 15.45][i], SALTO = [.18, .60];
// el cruce va un 30 % mas rapido de losa a losa (pedido de la persona)
export const DESP = 16.45, OJOS = 16.75, ABRE = 17.65, PRENDE2 = i => 20.05 + i * .46, APAGA2 = 23.63, REV2 = i => [24.98, 26.03, 27.03, 28.45, 29.40, 30.30][i], ROCA = 27.70, ROCAF = 3, ROCAK = 1;
export const TRAMPA = 32.15, PREG = 33.85, FIN = 37.7, IDOLO = 38.62, PEOR = 44.55, FLASH = 45.55;   // cierre acelerado (pedido de la persona): 15 s en vez de 20
// ultima pregunta: el corazon se acelera hasta la respuesta
export const LATIDOS = (() => { const L = []; let t = PREG - .05, d = .56; while (t < FIN - .30) { L.push(t); t += d; d = Math.max(.24, d * .925); } return L; })(), late1 = t => { let l = -9; for (const x of LATIDOS) if (x <= t) l = x; return Math.exp(-(t - l) * 7); };
export const tension = t => sm((t - TRAMPA) / 1.2) * (1 - sm((t - FIN) / .15));
export const caida = t => t < FRENA ? t : t < VUELTA ? FRENA * (1 - sm((t - FRENA - .06) / (VUELTA - FRENA - .06))) : -1;
export const peligro = t => { const q = caida(t); return q < 0 ? 0 : t < FRENA ? 1 : 1 - sm((t - FRENA - .3) / .3); };
export const brasa = t => sm((t - ABRE + .3) / 1.5);   // la noche turquesa pasa a fuego
const rev = r => r > 0 ? (sm(r / .06) + .7 * Math.exp(-r * 6)) * (1 - .6 * sm((r - .9) / .6)) : 0, mem = (e, t, ap) => e > 0 ? (sm(e / .08) + .55 * Math.exp(-e * 6)) * (1 - sm((t - ap) / .26)) : 0;
export function oro(i, k, t) { if (P1[i] !== k) return 0; return t < APAGA + .4 ? mem(t - PRENDE(i), t, APAGA) : rev(t - REV(i)); }
export function oro2(i, k, t) { if (i === 6) return k + 1 === CENTROS ? rev(t - FIN) : 0; if (P2[i] !== k) return 0; return t < APAGA2 + .4 ? mem(t - PRENDE2(i), t, APAGA2) : rev(t - REV2(i)); }
export const rojo = (i, k, t) => { const q = caida(t); return i === 2 && k === 0 && q > PISA - .02 && q < QUIEBRA + .06 ? sm((q - PISA + .02) / .06) * 1.3 : 0; };
const late = (t, a, b, w) => t > a && t < b ? sm((t - a) / .16) * (1 - sm((t - b + .07) / .07)) * (.62 + .38 * Math.sin((t - a) * w - 1.2)) : 0;
export const duda = (i, t) => late(t, i ? REV(i - 1) + SALTO[1] - .06 : 10.5, REV(i), 10), duda2 = (i, t) => i === 6 ? late(t, PREG - .1, FIN, 8) : late(t, i ? REV2(i - 1) + .54 : 24.03, REV2(i), 11);
export const caeB = (i, k) => i === 6 ? (k + 1 === CENTROS ? 1e9 : FIN) : k === P2[i] ? 1e9 : i === ROCAF && k === ROCAK ? ROCA : REV2(i);
export const sube = (i, t) => i === 6 ? 1 - sm((t - TRAMPA - .1) / .75) : 1 - sm((t - ABRE - .35 - i * .10) / .85);   // 1 = hundida en el abismo
export const golpes = [...[0, 1, 2, 3, 4].map(i => [REV(i), .5 + .05 * i]), [DESP, 1.0], [ABRE, 1.3], ...[0, 1, 2, 3, 4, 5].map(i => [REV2(i), .6 + .06 * i]), [ROCA, 1.5], [TRAMPA + .15, .9], [FIN, 1.2]];
export const tiembla = t => golpes.reduce((s, [g, f]) => t > g ? s + f * Math.exp(-(t - g) * 4) : s, 0) + .55 * sm((t - DESP) / .4) * (1 - sm((t - 19.33) / .6)) + (t > 24.13 && t < FIN ? .10 : 0) + .55 * sm((t - PREG - .4) / 3.2) * (t < FIN ? 1 : 0);
// camara: [x, y, z, inclinacion, giro, apertura, ladeo]
const mez = (a, b, u) => a.map((v, i) => lerp(v, b[i], u)), A = [0, 6.0, 8.4, -.255, 0, 60, 0], est = i => [i ? lado(P1[i - 1]) * .22 : 0, 4.5, fila(i) + 7.2, -.27, 0, 60, 0];
const A2 = [0, 6.7, filaB(0) + 10.6, -.265, 0, 62, 0], est2 = i => [i ? ladoB(P2[i - 1]) * .16 : 0, 5.2, filaB(i) + 8.5, -.285, 0, 62, 0];
function cae(q) {
  const u = cl(q / PISA), z2 = fila(2), c = mez([.75, 3.15, z2 + 6.4, -.16, .05, 74, -.10], [-.80, 2.15, z2 + 1.9, -.62, -.02, 74, .05], u); c[1] += .55 * Math.sin(Math.PI * u);
  if (q > PISA) { const e = q - PISA; c[1] -= .34 * Math.sin(Math.min(Math.PI / 2, e * 14)); c[3] -= .30 * sm(e / .14); }
  if (q > QUIEBRA) { const e = q - QUIEBRA, a = sm(e / .32); c[1] -= 16 * e * e; c[0] = lerp(c[0], .02 * Math.sin(e * 9), a); c[2] = lerp(c[2], z2 + 1.47, a); c[3] = lerp(c[3], -1.42, a); c[5] += 14 * sm(e / 1.1); c[6] = lerp(c[6], .9 * e, sm(e / .5)); c[4] += .10 * Math.sin(e * 5) * a; }
  const s = .05 * Math.exp(-Math.abs(q - PISA) * 5) * (q > PISA) + .035 * cl(q - QUIEBRA); c[0] += s * Math.sin(q * 71); c[1] += s * Math.sin(q * 83 + 1); return c;
}
const salta = (c, t, r, a, b, lad, al = .66) => { const u = cl((t - r - SALTO[0]) / (SALTO[1] - SALTO[0])); if (u <= 0) return null; c = mez(a, b, u * u * (3 - 2 * u)); const s = Math.sin(Math.PI * u); c[1] += al * s; c[3] -= .06 * s; c[5] += 5 * s; c[6] += lad * s; const e = t - r - SALTO[1]; if (e > 0) c[1] -= .26 * Math.exp(-e * 9) * Math.sin(Math.min(Math.PI, e * 18)); return c; };
export function camara(t) {
  let c; const q = caida(t); if (q >= 0) { c = cae(q); if (t > FRENA) c = mez(c, A, sm((t - VUELTA + .30) / .42)); } else c = t < VUELTA + .2 ? mez(cae(0), A, sm((t - VUELTA + .30) / .42)) : A.slice();
  if (t > 2.4 && t < 11) { c[2] -= .75 * sm((t - 2.4) / 7.4); c[1] -= .10 * sm((t - 2.4) / 7.4); }
  if (t > APAGA + .1) { const c0 = [0, 5.9, 7.65, -.255, 0, 60, 0]; c = mez(c0, est(0), sm((t - APAGA - .1) / .8));
    for (let i = 0; i < N; i++) c = salta(c, t, REV(i), est(i), i < N - 1 ? est(i + 1) : [lado(P1[4]) * .3, 4.3, fila(4) + 4.4, -.20, 0, 60, 0], P1[i] ? -.035 : .035) ?? c; }
  if (t > DESP) { const g = sm((t - DESP - .08) / .32) * (1 - sm((t - ABRE + .12) / .38)); c = mez(c, A2, sm((t - ABRE + .05) / 1.25)); c[4] += .50 * g; c[3] += .16 * g; c[5] -= 19 * g; }   // el guardian abre los ojos y el templo se abre
  if (t > 19.73) c[2] -= .6 * sm((t - 19.73) / 3.8);
  if (t > APAGA2 + .1) { const c0 = A2.slice(); c0[2] -= .6; c = mez(c0, est2(0), sm((t - APAGA2 - .1) / .65)); for (let i = 0; i < N2; i++) c = salta(c, t, REV2(i), est2(i), est2(i + 1), (1 - P2[i]) * .04) ?? c;
    { const u = sm((t - 30.95) / .55) * (1 - sm((t - TRAMPA + .02) / .45)); c = mez(c, [0, 4.7, filaB(6) + 4.4 - 1.0 * sm((t - 31.1) / 1.4), -.06, 0, 52, 0], u); }                      // cree que ya gano
    if (t > TRAMPA) { c[2] -= .5 * sm((t - TRAMPA - .8) / 4.6); c[5] -= 3 * sm((t - PREG) / 3.7) + .8 * tension(t) * late1(t); }
    if (t > FIN) { const a = est2(6); a[2] -= .5; a[5] -= 3; c = salta(c, t, FIN, a, [0, 4.6, filaB(6) + 3.0, -.10, 0, 60, 0], 0) ?? c; const u = cl((t - FIN - .66) / .95); if (u > 0) { const e = Math.max(0, t - IDOLO), a = .30 * Math.sin(e * .62) * sm(e / 1.5), r = 4.5 - .35 * sm(e / 7) - .8 * sm((t - PEOR) / .9), v = u * u * (3 - 2 * u);   // vuela hasta el idolo y lo rodea
      c = mez([0, 4.6, filaB(6) + 3.0, -.10, 0, 60, 0], [r * Math.sin(a), 3.80, ALTAR - .6 + r * Math.cos(a), .13 - .05 * sm((t - PEOR) / .9), a, 56, 0], v); c[1] += .6 * Math.sin(Math.PI * u); } } }
  if (q < 0) { c[0] += .035 * Math.sin(t * .9); c[1] += .03 * Math.sin(t * 1.23 + 1); c[4] += .004 * Math.sin(t * .7); const s = tiembla(t) * .055; c[0] += s * Math.sin(t * 61); c[1] += s * Math.sin(t * 73 + 1); c[3] += s * .12 * Math.sin(t * 67 + 2); } return c;
}
export const plan = () => ({ dur: DUR });
