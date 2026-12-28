// Karting de ritmo con los pies. Cada compas son 8 medios pulsos: I izquierdo, D derecho, A ambos; minuscula = mantener.
// Un solo nivel (normal). Cada pisada empuja el kart: parte a 100 km/h y cruza la meta a 300; el pulso sube apenas (116 a 134) y la pista pasa el triple de rapido.
import { cierre } from '../../motor/comun/frases.mjs';
export const VIDEO = { id: 'pedales-01', titulo: '¿Puedes llegar a la meta sin fallar un paso?' };
export const LARGO = 2640, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
const PARTES = [
  { bpm: 116, k: ['....I.D.', 'I...D...', 'I.D.I...', 'D...I.D.'] },
  { bpm: 121, k: ['i...D...', 'd...I.D.', 'I.D.A...', 'D...I.A.'] },
  { bpm: 127, k: ['i...D.I.', 'A...D.I.', 'd...I.A.', 'I.D.I...'] },
  { bpm: 134, rapido: true, k: ['D...I.D.', 'I.D.A...', 'd...I.D.', 'A...I.D.', 'i...D.I.', 'D.I.A...'] },
  { bpm: 116, cierre: true, k: ['A.......', 'I...D...', 'I...D...', 'I...D...'] }];
export const pulso = (P, t) => { const s = P.seg.filter(q => t >= q.t).at(-1) || P.seg[0]; return s.b + (t - s.t) / s.d; };
export function build() {
  const seg = [], notas = []; let t = 0, b = 0;
  for (const q of PARTES) { const s = { bpm: q.bpm, c: q.k.length, rapido: !!q.rapido, cierre: !!q.cierre, t, b, d: 60 / q.bpm }; seg.push(s); q.k.forEach((k, i) => [...k].forEach((c, j) => { if (c === '.') return; const x = b + i * 4 + j / 2, d = c === c.toLowerCase() ? 1.25 : 0, C = c.toUpperCase(), T = u => s.t + (u - s.b) * s.d; for (const p of C === 'A' ? [-1, 1] : [C === 'I' ? -1 : 1]) notas.push({ s: p, b: x, d, t: T(x), f: T(x + d), a: C === 'A' }); })); t += q.k.length * 240 / q.bpm; b += q.k.length * 4; }
  const duration = t, F = seg.find(q => q.rapido), Z = seg.find(q => q.cierre), tb = x => { const s = seg.filter(q => x >= q.b).at(-1); return s.t + (x - s.b) * s.d; }, bucleT = Z.t + 2.5 * 4 * Z.d, f = cierre(VIDEO.id), Y = '#ffd84a', cu = (a, z, c, vis) => ({ a: Z.t + a, b: Z.t + z, di: c.di, ve: c.ve, z: c.z, vis });
  const cues = [{ a: 0, b: 2.55, di: '¿Puedes llegar a la meta sin fallar un paso?', ve: [[['¿Puedes llegar a la meta']], [['sin fallar', Y], [' un paso?']]], z: 70 }, { a: 2.75, b: 5.5, ve: [[['Pisa cada bloque']], [['justo '], ['en el aro', Y]]], z: 70 }, { a: tb(13), b: tb(17.6), ve: [[['Bloque largo:']], [['mantén ', Y], ['el pedal']]], z: 74 }, { a: tb(22.4), b: tb(26.8), ve: [[['Dos juntos:']], [['pisa ', '#fff'], ['con los dos', Y]]], z: 74 }, { a: F.t + .05, b: F.t + 2.5, di: '¡Último tramo, más rápido!', ve: [[['¡Último tramo,']], [['más rápido', '#ff7a5c'], ['!']]], z: 82 },
    cu(.3, 2.62, f.reta, 'compartir'), cu(2.7, 4.85, f.sigue, 'seguir'), { a: bucleT, b: duration, di: f.bucle.di, ve: f.bucle.ve, z: f.bucle.z }];
  return { answer: 0, duration, seg, notas, pulsos: b, rapido: F.t, cierre: Z.t, bucleT, cues, golpes: [...new Set(notas.filter(n => n.t < Z.t).map(n => n.t))] };
}
export const vel = (P, t) => t < P.cierre ? 100 + 200 * P.golpes.reduce((a, x) => a + sm((t - x) / .75), 0) / P.golpes.length : lerp(300, 100, sm((t - P.cierre - .1) / (P.duration - P.cierre - .7)));
// distancia recorrida: la suma de la velocidad, ajustada para que la vuelta mida justo LARGO
export const camino = P => { const n = Math.round(P.duration * 480), h = P.duration / n, T = new Float64Array(n + 1); let v = vel(P, 0); for (let i = 1; i <= n; i++) { const w = vel(P, i * h); T[i] = T[i - 1] + (v + w) / 2; v = w; } const k = LARGO / T[n]; for (let i = 0; i <= n; i++) T[i] *= k;
  const d = t => { const V = Math.floor(t / P.duration), x = (t - V * P.duration) / h, i = Math.min(n - 1, Math.floor(x)); return V * LARGO + T[i] + (T[i + 1] - T[i]) * (x - i); }; d.k = k / h; d.cuando = s => { let a = 0, b = n; while (b - a > 1) { const m = (a + b) >> 1; T[m] < s ? a = m : b = m; } return a * h; }; return d; };
