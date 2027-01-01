// Historia de Instagram "¿Quién se distrae más: tú o tu mejor amigo?". Mundo de `frena` (los pies), pero con camara, ritmo y montaje propios: toma unica, pantalla dividida y el tiempo que se congela para votar.
// Cada pie es un jugador. A los dos les llega una notificacion, miran para el lado y fallan: quedan empatados y se congela justo antes de dos rojas.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const D = 60 / 158, CONGELA = 15.66 * D, DURA = 10, SEPARA = 2.6 * D;                      // pulso, instante en que se para el tiempo, largo, y cuando se divide la pantalla
export const AVISO = { '-1': [2.85, 4.5], 1: [7.35, 9] };                                            // en pulsos: llega la notificacion, y la roja en la que falla
export const V = { quien: .05, vota: CONGELA + .42, perfil: CONGELA + 1.5 };
export const VIDEO = { id: 'duelo-01', titulo: '¿Quién se distrae más?', fps: 60 };
export const pulso = (P, t) => t / D;
const IZ = { n: [.5, 1.5, 2.5, 3, 5.5, 6.5, 7.5, 8, 9, 10, 10.5, 11.5, 12, 13, 13.5, 14.5, 15.25, 18, 20, 22, 24, 26], f: [4.5], r: [16, 17, 19, 21, 23, 25] }, DE = { n: [1, 2, 3, 3.5, 4.5, 5.5, 6, 7, 10, 10.5, 11.5, 12.5, 13, 14, 14.5, 15.25, 17, 19, 21, 23, 25, 27], f: [9], r: [16, 18, 20, 22, 24, 26] };
export function build() {
  const seg = [-40, -30, -20, -10, 0].map(t => ({ n: 3, bpm: 158, c: 8, t, b: t / D, d: D })), notas = [];
  for (const [s, L] of [[-1, IZ], [1, DE]]) for (const k in L) for (const b of L[k]) notas.push({ s, b, d: 0, t: b * D, f: b * D, a: false, r: k !== 'n', falla: k === 'f', tc: -9, camb: 0 });
  notas.sort((a, b) => a.t - b.t); return { answer: 0, duration: DURA, seg, notas, pulsos: 92, evento: -9, final: -5, cierre: 99, bucleT: 99, cues: [], beats: [], cruces: [[-8, 1]] };
}
export const plan = build;
if (typeof process !== 'undefined' && process.argv[2] === 'tiempos') console.log(JSON.stringify({ D, CONGELA, DURA, SEPARA, AVISO, V, notas: build().notas }));
