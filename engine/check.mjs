// Verifica que ningun par de autos se solape y que la respuesta mostrada sea la real.
import { build, carAt, CAR } from './plan.mjs';
const p = build(); let bad = 0;
for (const r of p.rounds) {
  let moved = 0;
  for (let t = r.t0; t < r.t1; t += 1 / 60) {
    const P = r.numberOf.map((_, i) => carAt(r, i, t));
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++)
      if (Math.abs(P[i][0] - P[j][0]) < CAR.w && Math.abs(P[i][1] - P[j][1]) < CAR.l) bad++;
  }
  const e = carAt(r, r.target, r.t1), f = r.finals[r.answer - 1];
  if (Math.hypot(e[0] - f[0], e[1] - f[1]) > 1e-6) bad++;
  for (const s of r.steps) if (s.mv[r.target].a !== s.mv[r.target].b) moved++;
  console.log(r.name, 'autos', r.cars, 'pasos', r.steps.length, 'mueve objetivo', moved, 'respuesta', r.answer, 't', r.t0.toFixed(2), r.t1.toFixed(2));
}
console.log('duracion', p.duration, 'errores', bad); process.exit(bad ? 1 : 0);
