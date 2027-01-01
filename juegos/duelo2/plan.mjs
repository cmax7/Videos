// Historia "¿Quien la pierde primero: tu o tu pareja?", con el montaje de `duelo` y el mundo de `bolita`. Dos tableros de seis vasos; en cada uno, un aro sigue el vaso que esa persona cree correcto.
// Los dos se confunden en un cruce, levantan un vaso vacio y quedan empatados. Se congela cuando se asoman los dos ultimos vasos, tratados igual: no se sabe quien acierta.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const D = 60 / 160, CONGELA = 16 * D, DURA = 10, SEPARA = 2.6 * D, S = 2.2, TAPA = 1.5;
export const FALLA = { '-1': 5.1, 1: 9.6 };                                 // pulso en que levantan el vaso equivocado
export const V = { quien: .05, vota: CONGELA + .42, perfil: CONGELA + 1.5 };
export const VIDEO = { id: 'duelo2-01', titulo: '¿Quién pierde la bolita primero?', fps: 60 };
export const casa = e => [(e % 2 - .5) * S, (Math.floor(e / 2) - 1) * S];
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const PARES = [[0, 1], [2, 3], [4, 5], [0, 2], [1, 3], [2, 4], [3, 5]], BOLA0 = 2;
const arco = (A, B, u, dir) => { const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h = [(A[0] - B[0]) / 2, (A[1] - B[1]) / 2], w = Math.PI * u; return [m[0] + h[0] * Math.cos(w) - dir * h[1] * .78 * Math.sin(w), m[1] + h[1] * Math.cos(w) + dir * h[0] * .78 * Math.sin(w)]; };
function arma(lado) {
  const R = rng(lado < 0 ? 12 : 41), F = FALLA[lado], pasos = []; let en = [0, 1, 2, 3, 4, 5], b = TAPA + .5, confunde = null, antes = '';   // en[lugar] = vaso
  while (b < 15.3) {
    if (b > F - .35 && b < F + 1.7) { b = F + 1.75; continue; }
    const d = b < 4 ? .62 : .52, ult = b + d > F - .35 && b < F; let ok = null;
    for (let q = 0; q < 400 && !ok; q++) { const P = PARES[Math.floor(R() * 7)], Q = PARES[Math.floor(R() * 7)], L = R() < .75 && !P.some(x => Q.includes(x)) ? [P, Q] : [P], lb = en.indexOf(BOLA0), mv = L.flatMap(([x, y]) => { const dir = R() < .5 ? 1 : -1; return [[en[x], x, y, dir], [en[y], y, x, dir]]; }), firma = L.map(String).sort().join('|'); if (firma === antes || (ult || R() < .8) && !L.some(p => p.includes(lb))) continue;
      let bien = true; for (let u = 0; u <= 1 && bien; u += .05) { const pos = [0, 1, 2, 3, 4, 5].map(l => { const m = mv.find(m => m[1] === l); return m ? arco(casa(m[1]), casa(m[2]), u, m[3]) : casa(l); }); for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (Math.hypot(pos[i][0] - pos[j][0], pos[i][1] - pos[j][1]) < 1.44) bien = false; } if (bien) ok = { mv, firma }; }
    antes = ok.firma; if (ult) { const m = ok.mv.find(m => m[0] === BOLA0); confunde = { b: b + d * .5, vaso: en[m[2]] }; }
    pasos.push({ a: b, b: b + d, mv: ok.mv }); const n = [...en]; for (const [v, , y] of ok.mv) n[y] = v; en = n; b += d; }
  const lb = en.indexOf(BOLA0), otro = en[lb % 2 ? lb - 1 : lb + 1]; return { lado, pasos, confunde, duda: [BOLA0, otro].sort(), fin: en };
}
export const LADO = { '-1': arma(-1), 1: arma(1) };
const fase = (s, b) => LADO[s].pasos;
export function vaso(s, i, b) { let l = i; for (const p of LADO[s].pasos) { if (b < p.a) break; const m = p.mv.find(m => m[0] === i); if (!m) continue; if (b < p.b) return arco(casa(m[1]), casa(m[2]), sm((b - p.a) / (p.b - p.a) * 1.06 - .03), m[3]); l = m[2]; } return casa(l); }
const sube = (b, a, c, d, e, h) => h * (b < a ? 0 : b < c ? 1 - (1 - cl((b - a) / (c - a))) ** 3 : b < d ? 1 : 1 - sm((b - d) / (e - d)));
export function alza(s, i, b) { const F = FALLA[s], L = LADO[s]; let y = 0; if (i === BOLA0) y = 2.3 * (1 - sm((b - TAPA + .45) / .45)) + sube(b, F + .42, F + .75, F + 1.2, F + 1.55, 2.1); if (i === L.confunde.vaso) y += sube(b, F, F + .32, F + 1.2, F + 1.55, 2.1); if (L.duda.includes(i)) y += .42 * sm((b - 15.45) / .55); return y; }
export const aro = (s, b) => { const L = LADO[s], F = FALLA[s]; const v = b > L.confunde.b && b < F + .9 ? L.confunde.vaso : BOLA0; if (b > 14.2) { const k = Math.floor((b - 14.2) / .3) % 2, A = vaso(s, L.duda[k], b); return A; } const A = vaso(s, BOLA0, b); if (v === BOLA0) { const u = sm((b - F - .9) / .3), C = vaso(s, L.confunde.vaso, b); return b > F && u < 1 ? [lerp(C[0], A[0], u), lerp(C[1], A[1], u)] : A; } return vaso(s, v, b); };
export const BOLA = BOLA0;
export function plan() { return { answer: 'duelo2', duration: DURA, cues: [], beats: [] }; }
if (typeof process !== 'undefined' && process.argv[2] === 'tiempos') console.log(JSON.stringify({ D, CONGELA, DURA, SEPARA, FALLA, V, pasos: [-1, 1].flatMap(s => LADO[s].pasos.map(p => [s, p.a * D, p.b * D])) }));
