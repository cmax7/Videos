// Muestra corta: pinguinos de panza por un tobogan de hielo. El de la bufanda la pierde y quedan todos iguales.
export const RB = 8.2, SX = 4.25, AW = 2.5, AL = 3.0, LAR = 150, HZ = 120; // radio del tobogan, medio ancho util, separacion minima (ancho y largo), tramo que se repite
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
export const Z0 = -18.5, Z1 = -.9, N = 8;
export function plan() {
  const P = { dur: 11.5, tapa: 2.35, ya: 3.1, evento: 7.2, target: 1 }; let sem = 11; const R = () => (sem = sem * 16807 % 2147483647) / 2147483647; R();
  const vel = t => 17 + 5 * sm((t - P.ya) / .8) + 9 * sm((t - P.evento) / .9), f = t => t < P.ya - .3 ? .55 : t < P.evento ? 1.05 : 1.55;
  P.dist = [40]; for (let k = 1; k <= P.dur * HZ + 8; k++) P.dist.push(P.dist[k - 1] + vel(k / HZ) / HZ);
  const c = [...Array(N)].map((_, i) => ({ x: (i % 4 - 1.5) * 2.75, z: i < 4 ? -3.4 - (i % 2) * 1.7 : -9.8 - (i % 2) * 1.7, vx: 0, vz: 0, gx: 0, gz: 0, u: 0 })), T = c.map(() => []);
  const dt = 1 / HZ; for (let k = 0; k <= P.dur * HZ + 8; k++) { const t = k * dt, g = f(t);
    c.forEach((a, i) => { if (t >= a.u || Math.hypot(a.gx - a.x, a.gz - a.z) < .9) { let b = -1e9; for (let q = 0; q < 8; q++) { const z = Z0 + R() * (Z1 - Z0), x = (R() * 2 - 1) * SX; let h = 9; c.forEach(o => { if (o !== a) h = Math.min(h, Math.hypot(o.gx - x, (o.gz - z) * .7)); }); const n = Math.min(9, Math.abs(x - a.x) * 1.3 + Math.abs(z - a.z) * .5) + h * 1.6 + R(); if (n > b) { b = n; a.gx = x; a.gz = z; } } a.u = t + (.9 + R() * .8) / g; } });
    const F = c.map((a, i) => { let ax = (cl((a.gx - a.x) * 2, -6.2 * g, 6.2 * g) - a.vx) * 4.5, az = (cl((a.gz - a.z) * 1.6, -7.5 * g, 7.5 * g) - a.vz) * 3.6; c.forEach((b, j) => { if (j === i) return; for (const q of [0, .2, .4]) { const dx = (a.x - b.x + (a.vx - b.vx) * q) / AW, dz = (a.z - b.z + (a.vz - b.vz) * q) / AL, d = Math.hypot(dx, dz) || .01; if (d < 1.4) { const w = (1.4 - d) * 46 * g; ax += w * (Math.abs(dx) < .12 ? (i < j ? -1 : 1) * .5 : dx / d); az += w * dz / d; } } }); return [ax, az]; });
    c.forEach((a, i) => { a.vx += F[i][0] * dt; a.vz += F[i][1] * dt; }); const antes = c.map(a => [a.x, a.z]); c.forEach(a => { a.x += a.vx * dt; a.z += a.vz * dt; });
    for (let it = 0; it < 14; it++) { for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = c[i], b = c[j], dx = (a.x - b.x) / AW, dz = (a.z - b.z) / AL, d = Math.hypot(dx, dz) || .01; if (d < 1.03) { const e = (1.03 - d) / d * .5; a.x += dx * e * AW; b.x -= dx * e * AW; a.z += dz * e * AL; b.z -= dz * e * AL; } } c.forEach(a => { a.x = cl(a.x, -SX, SX); a.z = cl(a.z, Z0, Z1); }); }
    c.forEach((a, i) => { a.vx = (a.x - antes[i][0]) / dt; a.vz = (a.z - antes[i][1]) / dt; T[i].push([a.x, a.z]); }); }
  // suaviza el recorrido y confirma que nadie se toque
  const G = 9; P.T = T.map(A => A.map((_, k) => { let x = 0, z = 0, w = 0; for (let q = -G; q <= G; q++) { const p = A[cl(k + q, 0, A.length - 1)], e = Math.exp(-q * q / 30); x += p[0] * e; z += p[1] * e; w += e; } return [+(x / w).toFixed(4), +(z / w).toFixed(4)]; }));
  let m = 9; for (let k = 0; k < P.T[0].length; k++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) m = Math.min(m, Math.hypot((P.T[i][k][0] - P.T[j][k][0]) / AW, (P.T[i][k][1] - P.T[j][k][1]) / AL)); P.sep = m; return P;
}
const lee = (A, t) => { const u = cl(t * HZ, 0, A.length - 1.001), i = Math.floor(u); return [i, u - i]; };
export const distAt = (P, t) => { const [i, f] = lee(P.dist, t); return lerp(P.dist[i], P.dist[i + 1], f); }, pinAt = (P, n, t) => { const A = P.T[n], [i, f] = lee(A, t); return [lerp(A[i][0], A[i + 1][0], f), lerp(A[i][1], A[i + 1][1], f)]; };
