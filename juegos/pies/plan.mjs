// Ritmo con los dedos de los pies. Todo se mide en pulsos: cada compas son 8 medios pulsos.
// I = pie izquierdo, D = derecho, A = ambos; en minuscula, nota larga (pulso y cuarto).
import { cierre } from '../../motor/comun/frases.mjs';
export const VIDEO = { id: 'pies-01', titulo: '¿Tus pies pueden seguir este ritmo?' };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
const PARTES = [
  { n: 1, bpm: 112, k: ['....I.D.', 'I...D...', 'I.D.A...', 'D...I...', 'D.I.A...', 'I.D.I.A.'] },
  { n: 2, bpm: 122, k: ['d...I.D.', 'i.D...A.', 'I.D.I.D.', 'a...D.I.', 'd.I.I.D.', 'A.I.D.A.'] },
  { n: 3, bpm: 134, k: ['A.I.DID.', 'a...I.D.', 'I.DID.A.', 'd.I.IDI.', 'A.A.I.D.'] },
  { n: 3, bpm: 146, final: true, k: ['A.IDI.D.', 'IDI.DID.', 'a...A.I.', 'DID.IDI.', 'i.D.d.I.', 'I.DID.A.', 'A.A.A.A.'] },
  { n: 3, bpm: 112, cierre: true, k: ['A.......', 'I...D...', 'I...D...', 'I...D...'] }];
export const pulso = (P, t) => { const s = P.seg.filter(q => t >= q.t).at(-1) || P.seg[0]; return s.b + (t - s.t) / s.d; };
export function build() {
  const seg = [], notas = []; let t = 0, b = 0;
  for (const q of PARTES) { const s = { n: q.n, bpm: q.bpm, c: q.k.length, final: !!q.final, cierre: !!q.cierre, t, b, d: 60 / q.bpm }; seg.push(s); q.k.forEach((k, i) => [...k].forEach((c, j) => { if (c === '.') return; const x = b + i * 4 + j / 2, d = c === c.toLowerCase() ? 1.25 : 0, C = c.toUpperCase(), T = u => s.t + (u - s.b) * s.d; for (const p of C === 'A' ? [-1, 1] : [C === 'I' ? -1 : 1]) notas.push({ s: p, b: x, d, t: T(x), f: T(x + d), a: C === 'A' }); })); t += q.k.length * 240 / q.bpm; b += q.k.length * 4; }
  const duration = t, F = seg[3], Z = seg[4], bucleT = Z.t + 3 * 4 * Z.d, f = cierre(VIDEO.id), Y = '#ffd84a', cu = (a, z, c, vis) => ({ a: Z.t + a, b: Z.t + z, di: c.di, ve: c.ve, z: c.z, vis });
  const cues = [{ a: 0, b: 2.05, di: '¿Tus pies pueden seguir este ritmo?', ve: [[['¿Tus pies pueden']], [['seguir ', '#fff'], ['este ritmo', Y], ['?']]], z: 72 }, { a: 2.25, b: 5.2, ve: [[['Encoge los dedos']], [['cuando '], ['toque el botón', Y]]], z: 64 }, { a: seg[1].t + .35, b: seg[1].t + 3.4, ve: [[['Barra larga: '], ['mantén', Y]]], z: 64 }, { a: seg[2].t + .3, b: seg[2].t + 3, ve: [[['¡Las pistas se '], ['cruzan', '#ff7a5c'], ['!']]], z: 64 }, { a: F.t + .25, b: F.t + 2.4, ve: [[['¡Más '], ['rápido', '#ff7a5c'], ['!']]], z: 84 },
    cu(.45, 2.62, f.nivel, 'escribir'), cu(2.7, 4.87, f.reta, 'compartir'), cu(4.95, 6.6, f.sigue, 'seguir'), { a: Z.t + 6.7, b: duration, di: f.bucle.di, ve: f.bucle.ve, z: f.bucle.z }];
  // las pistas se cruzan al llegar el nivel extremo y, en el final, se cruzan y descruzan en cada compas
  const cruces = [[seg[2].t, 1]]; for (let i = 0; i < F.c; i++) cruces.push([F.t + i * 4 * F.d, i % 2 ? 1 : 0]); if (cruces.at(-1)[1]) cruces.push([Z.t, 0]);
  return { answer: 0, duration, seg, notas, pulsos: b, evento: seg[2].t, final: F.t, cierre: Z.t, bucleT, cues, cruces };
}
