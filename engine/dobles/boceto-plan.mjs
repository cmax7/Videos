// Muestra: dos bolitas a la vez. Opcion 1: un solo tablero. Opcion 2: dos tableros, una bolita en cada uno.
export const S = 2.2, VASO = { r: .7, h: 1.5 }, BOLA = .46, ALTO = 2.45, L = 180, DUO = 9;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const TAPA = 1.9, MEZ = 2.7, PASO = .46, NP = 10, FIN = MEZ + PASO * NP, REV = FIN + .35;
export const OP = [{ filas: 3, cel: (c, k) => [(c - 1) * S, (k - 1) * S], zonas: [[0, 2, 3]], metas: [[0, 1], [2, 1]], sem: 5 }, { filas: 4, cel: (c, k) => [(c - 1) * S, (k - 1.5) * S + (k < 2 ? -.6 : .6)], zonas: [[0, 1, 1], [2, 3, 1]], metas: [[1, 0], [1, 3]], sem: 3 }];
export function plan() {
  const o = OP.map(O => { for (let s = 0; s < 400; s++) { const r = armar(O, O.sem * 1000 + s); if (r) return r; } throw new Error('sin coreografia'); }); return { dur: DUO * 2, o };
}
function armar(O, sem) {
  const R = rng(sem), n = O.filas * 3, at = [...Array(n)].map((_, i) => i), metas = O.metas.map(([c, k]) => k * 3 + c), pasos = []; let antes = '', toc = [0, 0];
  for (let p = 0; p < NP; p++) { let ok = null;
    for (let q = 0; q < 200 && !ok; q++) { const us = new Set(), mv = []; for (const [k0, k1, m] of O.zonas) for (let j = 0, z = 0; j < 30 && z < m; j++) { const h = R() < .6, c = Math.floor(R() * (h ? 2 : 3)), k = k0 + Math.floor(R() * (k1 - k0 + (h ? 1 : 0))), a = k * 3 + c, b = h ? a + 1 : a + 3; if (us.has(a) || us.has(b)) continue; us.add(a); us.add(b); mv.push([a, b, R() < .5 ? 1 : -1]); z++; }
      const f = mv.map(m => m[0] + '-' + m[1]).sort().join(); if (f === antes) continue; const M = metas.map(v => at.indexOf(v)); if (!M.some(c => us.has(c)) || (p % 2 && !M.every(c => us.has(c)))) continue;
      let bien = true; for (let u = .1; u < 1 && bien; u += .1) { const P = pos(O, at, mv, u); for (let i = 0; i < n && bien; i++) for (let j = 0; j < i; j++) if (Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 1.46) bien = false; } if (bien) ok = [mv, f, M.map(c => us.has(c))]; }
    if (!ok) return null; antes = ok[1]; ok[2].forEach((x, i) => toc[i] += x); pasos.push({ at: [...at], mv: ok[0] }); for (const [a, b] of ok[0]) [at[a], at[b]] = [at[b], at[a]]; }
  if (Math.min(...toc) < 7 || metas.some(v => at.indexOf(v) === v)) return null; return { metas, pasos, at, toc };
}
export function pos(O, at, mv, u) { const P = []; at.forEach((v, c) => P[v] = O.cel(c % 3, Math.floor(c / 3))); for (const [a, b, d] of mv) { const A = O.cel(a % 3, Math.floor(a / 3)), B = O.cel(b % 3, Math.floor(b / 3)), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h = [(A[0] - B[0]) / 2, (A[1] - B[1]) / 2], w = Math.PI * u; for (const [v, s] of [[at[a], 1], [at[b], -1]]) P[v] = [m[0] + s * (h[0] * Math.cos(w) - d * h[1] * .78 * Math.sin(w)), m[1] + s * (h[1] * Math.cos(w) + d * h[0] * .78 * Math.sin(w))]; } return P; }
export function posAt(p, k, t) { const O = OP[k], q = p.o[k], i = Math.floor((t - MEZ) / PASO); if (i < 0) return pos(O, q.pasos[0].at, [], 0); if (i >= NP) return pos(O, q.at, [], 0); return pos(O, q.pasos[i].at, q.pasos[i].mv, sm(((t - MEZ) / PASO - i) * 1.06 - .03)); }
