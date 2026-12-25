// Ritmo con los dedos de los pies: tiempos por pulso. Nota = [compas, pulso, pie (I, D o A = ambos), duracion en pulsos]
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
const NIV = [{ n: 1, bpm: 112, c: 2 }, { n: 2, bpm: 122, c: 2 }, { n: 3, bpm: 132, c: 3 }];
const N = [[0, 2, 'I'], [0, 3, 'D'], [1, 0, 'I'], [1, 1, 'D'], [1, 2, 'I'], [1, 3, 'A'],
  [2, 0, 'D'], [2, 1, 'I'], [2, 2, 'D', 1.5], [2, 3, 'I'], [3, 0, 'I', 1.5], [3, 1, 'D'], [3, 2, 'A'], [3, 3, 'I'], [3, 3.5, 'D'],
  [4, 0, 'A'], [4, 1, 'I'], [4, 1.5, 'D'], [4, 2, 'I'], [4, 2.5, 'D'], [4, 3, 'I'], [5, 0, 'A', 1.5], [5, 2, 'D'], [5, 2.5, 'I'], [5, 3, 'D'], [5, 3.5, 'I'], [6, 0, 'D', 1.5], [6, .5, 'I'], [6, 1, 'I'], [6, 2, 'A'], [6, 3, 'A']];
export function plan() {
  const seg = []; let t = 0, b = 0; for (const q of NIV) { seg.push({ ...q, t, b, d: 60 / q.bpm }); t += q.c * 240 / q.bpm; b += q.c * 4; }
  const dur = t, tb = x => { const s = seg.filter(q => x >= q.b).at(-1) || seg[0]; return s.t + (x - s.b) * s.d; }, notas = [];
  for (const [c, p, pie, d = 0] of N) for (const k of pie === 'A' ? [-1, 1] : [pie === 'I' ? -1 : 1]) { const x = c * 4 + p; notas.push({ s: k, b: x, d, t: tb(x), f: tb(x + d), a: pie === 'A' }); }
  return { dur, seg, notas, pulsos: b, evento: seg[2].t };
}
export const pulso = (P, t) => { const s = P.seg.filter(q => t >= q.t).at(-1) || P.seg[0]; return s.b + (t - s.t) / s.d; };
