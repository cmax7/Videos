// Verifica: los vasos nunca se atraviesan, la bolita va siempre con su vaso, la respuesta es real y el bucle cierra.
import { plan } from './guion.mjs'; import { vasoAt, alzaAt, bolaAt, celda, VASO, BOLA, HOME, homeCup, brinco, dueno } from './plan.mjs';
const p = plan(); let bad = 0, vmax = 0, prev, asoma = 0, cruza = 0, minD = 9;
const err = (m, t) => { bad++; if (bad < 12) console.log('ERROR', t.toFixed(2), m); };
for (let t = 0; t < p.duration; t += 1 / 120) {
  const P = p.T.map((_, i) => vasoAt(p, i, t)), Z = p.T.map((_, i) => alzaAt(p, i, t));
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (P[i][2] > -.01 && P[j][2] > -.01) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); minD = Math.min(minD, d); if (d < 2 * VASO.r) err(`vasos ${i} y ${j} se tocan (${d.toFixed(2)})`, t); }
  if (t > p.goT && t < p.revealT && !brinco(p, t) && Math.max(...Z) > .001) { asoma++; err('un vaso se levanta durante la mezcla', t); }
  if (prev && t < p.stopT) P.forEach((a, i) => { if (a[2] === 0 && prev[i][2] === 0) { const v = Math.hypot(a[0] - prev[i][0], a[1] - prev[i][1]) * 120; vmax = Math.max(vmax, v); if (v > 40) err('salto de posicion', t); } });
  const b = bolaAt(p, t), h = p.homeCup ?? homeCup(p); // la bolita nunca atraviesa un vaso
  P.forEach((v, i) => { if (v[2] < -.5) return; const dx = Math.hypot(b[0] - v[0], b[2] - v[1]), y0 = v[2] + Z[i], cy = b[1] + BOLA; if (dx < VASO.r + BOLA - .12 && !(dx < .12 && cy + BOLA < y0 + VASO.h - .05 ) && cy + BOLA * .8 > y0 && cy - BOLA * .8 < y0 + VASO.h) { cruza++; if (cruza < 8) err(`bolita toca vaso ${i} (dx ${dx.toFixed(2)}, y ${cy.toFixed(2)}, base ${y0.toFixed(2)})`, t); } }); prev = P;
}
const e = vasoAt(p, p.target, p.revealEnd - .02), f = celda((p.answer - 1) % 3, Math.floor((p.answer - 1) / 3)); if (Math.hypot(e[0] - f[0], e[1] - f[1]) > .01) err('respuesta', p.revealT);
{ const D = p.duration, vis = t => p.T.map((_, i) => [...vasoAt(p, i, t), alzaAt(p, i, t)]).filter(v => v[2] > -3), A = vis(0), B = vis(D), m = Math.max(...A.map(a => Math.min(...B.map(b => Math.hypot(...a.map((x, q) => x - b[q]))))));  const b0 = bolaAt(p, 0), b1 = bolaAt(p, D), db = Math.hypot(...b0.map((x, q) => x - b1[q])); if (A.length !== B.length || m > .01 || db > .02) err(`bucle: vasos ${A.length}/${B.length} dif ${m.toFixed(3)} bolita ${db.toFixed(3)}`, D); console.log(`bucle: vasos ${A.length}=${B.length}, diferencia ${m.toFixed(4)}, bolita ${db.toFixed(4)}`); }
console.log(`duracion ${p.duration.toFixed(1)}s | mezcla ${(p.stopT - p.goT).toFixed(1)}s (apagon ${(p.stopT - p.eventT).toFixed(1)}s) | respuesta ${p.answer} | pasos ${p.resumen.total}, mueven la bolita ${p.resumen.mios} (en apagon ${p.resumen.miosEv}), casillas ${p.resumen.visitas}, quieta max ${p.resumen.peor} pasos | distancia minima ${minD.toFixed(2)} | vel max ${vmax.toFixed(1)} | saltos de regreso ${p.salto.ruta.length - 1} | vueltas ${p.vueltas} | errores ${bad}`);
for (const g of p.giros) { const q = p.pasos.filter(x => x.tipo === 'mezcla' && x.a < g.b && x.b > g.a), m = q.filter(x => x.mio).length; if (q.length < 8 || m < 6) { bad++; console.log('ERROR', g.a.toFixed(2), 'la mesa gira y casi no hay cruces'); } console.log(`OK giro de ${g.a.toFixed(1)} a ${g.b.toFixed(1)} s: ${q.length} cruces a la vez, ${m} mueven la bolita`); }
process.exit(bad ? 1 : 0);
