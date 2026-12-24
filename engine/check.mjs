// Verifica: sin choques entre autos ni con barreras, movimiento suave y respuesta real.
import { plan } from './guion.mjs'; import { carAt, distAt, CAR, BAR_W } from './plan.mjs';
const p = plan(); let bad = 0, salto = 0, quieto = 0, tot = 0, prev;
for (let t = 0; t < p.duration; t += 1 / 60) {
  const P = p.T.map((_, i) => carAt(p, i, t)), D = distAt(p, t);
  P.forEach((a, i) => { for (let j = i + 1; j < P.length; j++) if (Math.abs(a[0] - P[j][0]) < CAR.w && Math.abs(a[1] - P[j][1]) < CAR.l) bad++; for (const o of p.obs) if (Math.abs(a[0] - o.x) < (CAR.w + BAR_W) / 2 && Math.abs(a[1] - (-13 + D - o.D)) < 2.3) bad++; if (prev) { const v = Math.hypot(a[0] - prev[i][0], a[1] - prev[i][1]) * 60; salto = Math.max(salto, v); if (t > p.drain && t < p.stopT) { tot++; if (v < 1.2) quieto++; } } }); prev = P;
}
const e = carAt(p, p.target, p.duration), f = p.finals[p.answer - 1]; if (Math.hypot(e[0] - f[0], e[1] - f[1]) > .02) bad++;
console.log(`duracion ${p.duration.toFixed(1)}s | persecucion ${(p.eventT - p.drain).toFixed(1)}s + tormenta ${(p.stopT - p.eventT).toFixed(1)}s | respuesta ${p.answer} | cruces ${p.resumen.cruces} (objetivo ${p.resumen.mios}, en tormenta ${p.resumen.miosEvento}) | aire al vecino ${p.resumen.aire.toFixed(2)} m | autos quietos ${(100 * quieto / tot).toFixed(0)}% | formacion estancada ${p.resumen.muertos.toFixed(1)}s (racha max ${p.resumen.pausa.toFixed(1)}s) | vel. relativa max ${salto.toFixed(1)} m/s | errores ${bad}`);
process.exit(bad ? 1 : 0);
