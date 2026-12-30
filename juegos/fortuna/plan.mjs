// TIEMPOS: salen del largo real de cada frase (voz.mjs). Cada frase tiene su tramo [a, b): empieza la voz en `a`, termina en `v`, y el tramo dura hasta la frase siguiente.
import { G } from './texto.mjs'; import { L } from './voz.mjs';
export const VIDEO = { id: 'money-town', ancho: true, fps: 30 }; export const answer = 'money-town';
// segundos extra despues de una frase, donde manda la imagen (el tiempo corre, algo crece o cae)
export const EXTRA = { h3: .3, h6: .6, a2: .5, a5: 2, a6: 1.6, a7: 2.2, a8: 3.05, a12: 1.8, b1: 1.2, b11: 2.6, c2: 1.6, c3: 1.2, c6: 1.2, c7: 1.6, c10: 1.6, c11: 2, c12: 3, c13: 1.4, c14: 1.2, c15: 1.2, c16: 1.8, c17: 2.6, d1: .8, d2: .8, d3: .9, d4: 1, d5: 2.2, d6: 1.2, e1: 1.6, e3: 3.4, e4: 1.2, e5: 2.4, e6: 1, e7: .8, e8: 1, e9: 1.2, e10: .6, e11: 1.4, f3: 13.6 };
export const C = {}; export const CUES = []; { let t = .15; for (const [id, di, como, ve, p] of G) { const c = { id, di, ve, a: +t.toFixed(3), v: +(t + L[id]).toFixed(3) }; t += L[id] + p + (EXTRA[id] ?? 0); c.b = +t.toFixed(3); C[id] = c; CUES.push(c); } }
export const DUR = CUES.at(-1).b;
export const ACTOS = { hook: 0, monedas: C.a1.a, vida: C.b1.a, anos: C.b11.a, final: C.c17.a, nora: C.e1.a, cierre: C.e10.a, fin: C.f3.v };
// EL ANO en cada momento, por mundo: [segundo, ano]. Entre puntos avanza parejo.
const q = (id, u = 0) => C[id].a + (C[id].b - C[id].a) * u;
export const ANOS = {
  monedas: [[q('a5'), 0], [q('a5', .12), 0], [q('a5', .85), 1], [q('a6'), 1], [q('a6', .3), 5], [q('a7'), 5], [q('a7', .35), 20], [q('a7', .8), 21], [q('a8', .75), 50]],
  vida: [[q('b11', .45), 0], [q('b11', 1), 1], [q('c1', .12), 2], [q('c2', .15), 2], [q('c2', .9), 9], [q('c3', .1), 10], [q('c5', .9), 10], [q('c6', .1), 15], [q('c6', .85), 15], [q('c7', .12), 20], [q('c7', .7), 20], [q('c8', .1), 23], [q('c8', .75), 23], [q('c9', .1), 30], [q('c9', 1), 30], [q('c10', .4), 31], [q('c11', .02), 36], [q('c11', .16), 38], [q('c11', .4), 38], [q('c11', .6), 40], [q('c11', .85), 40], [q('c12', .35), 45], [q('c12', .7), 46], [q('c13', 0), 46], [q('c13', .1), 46.05], [q('c13', .65), 46.98], [q('c14', .66), 47], [q('c14', .95), 49], [q('c15', 0), 49], [q('c15', .1), 47], [q('c16', 1), 47], [q('c17', .02), 47.5], [q('c17', .18), 50]] };
export const interp = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (t - K[i - 1][0]) / Math.max(1e-6, K[i][0] - K[i - 1][0]); return K.at(-1)[1]; };
export function plan() { return { dur: DUR, duration: DUR, answer, cues: CUES, voces: CUES.map(c => [c.id, c.a]), prefijo: 'fortuna' }; }
if (globalThis.process?.argv?.[1]?.endsWith('fortuna/plan.mjs')) { console.log(CUES.map(c => `${c.id} ${c.a.toFixed(1)}`).join('  ')); console.log('dura', DUR, `${Math.floor(DUR / 60)}:${(DUR % 60).toFixed(0)}`); }
