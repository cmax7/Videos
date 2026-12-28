// Verifica: sin choques entre autos ni con barreras, movimiento suave y respuesta real.
import { plan } from './guion.mjs'; import { carAt, distAt, CAR, BAR_W } from './plan.mjs';
const p = plan(); let bad = 0, salto = 0, quieto = 0, tot = 0, prev;
for (let t = 0; t < p.duration; t += 1 / 60) {
  const P = p.T.map((_, i) => carAt(p, i, t)), D = distAt(p, t);
  P.forEach((a, i) => { for (let j = i + 1; j < P.length; j++) if (Math.abs(a[0] - P[j][0]) < CAR.w && Math.abs(a[1] - P[j][1]) < CAR.l) bad++; for (const o of p.obs) if (Math.abs(a[0] - o.x) < (CAR.w + BAR_W) / 2 && Math.abs(a[1] - (-13 + D - o.D)) < 2.3) bad++; if (prev) { const v = Math.hypot(a[0] - prev[i][0], a[1] - prev[i][1]) * 60; salto = Math.max(salto, v); if (t > p.drain && t < p.stopT) { tot++; if (v < 1.2) quieto++; } } }); prev = P;
}
(p.par || [p.target]).forEach((c, n) => { const e = carAt(p, c, p.revealEnd - .02), f = p.finals[(p.dos ? p.dos[n] : p.answer) - 1]; if (Math.hypot(e[0] - f[0], e[1] - f[1]) > .02) bad++; });
{ const A = p.T.map((_, i) => carAt(p, i, 0)), B = p.T.map((_, i) => carAt(p, i, p.duration)), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); const e1 = Math.max(...(p.par || [p.target]).map(c => d(A[c], B[c]))), e2 = Math.max(...A.map(a => Math.min(...B.map(b => d(a, b))))); if (e1 > .01 || e2 > .01) bad++; console.log(`bucle: el rojo vuelve a ${e1.toFixed(3)} m de su salida, los demas a ${e2.toFixed(3)} m`); }
console.log(`duracion ${p.duration.toFixed(1)}s | persecucion ${(p.eventT - p.drain).toFixed(1)}s + tormenta ${(p.stopT - p.eventT).toFixed(1)}s | respuesta ${p.answer} | cruces ${p.resumen.cruces} (objetivo ${p.resumen.mios}, en tormenta ${p.resumen.miosEvento}) | aire al vecino ${p.resumen.aire.toFixed(2)} m | autos quietos ${(100 * quieto / tot).toFixed(0)}% | formacion estancada ${p.resumen.muertos.toFixed(1)}s (racha max ${p.resumen.pausa.toFixed(1)}s) | vel. relativa max ${salto.toFixed(1)} m/s | errores ${bad}`);
process.exit(bad ? 1 : 0);
