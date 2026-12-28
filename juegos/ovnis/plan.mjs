// Sigue a la vaca: un ovni la sube con su rayo, las cupulas se cierran y ocho ovnis iguales se mezclan sobre la granja hasta un agujero negro. (Muestra de estilo)
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const ESC = .9, N = 8, META = 6, BPM = 140, B = 60 / BPM, DUR = 32 * B, YA = 8 * B, EV = 20 * B, SUBE = 2.05, CIERRA = 2.75;
const RJ = [[-2.95, 3.0], [0, 3.35], [2.95, 3.0], [-1.55, .15], [1.55, .15], [-2.95, -2.75], [0, -3.1], [2.95, -2.75]], ANG = { 1: 90, 2: 45, 4: 0, 7: -45, 6: -90, 5: -135, 3: 180, 0: 135 }, AROS = [1, 2, 4, 7, 6, 5, 3, 0];
const VEC = [[0, 1], [1, 2], [5, 6], [6, 7], [3, 4], [0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [3, 6], [4, 6], [4, 7]], SAL = [7, 4, 2, 1, 0, 3, 6, 5]; // SAL: puesto con que parte cada ovni (el 6 es el de la vaca)
export const PASOS = (() => { let q = 323; const R = () => (q = q * 16807 % 2147483647) / 2147483647, S = [], pos = [...SAL]; R();
  const paso = (t, d, L, n) => { const u = new Set(), p = [], mio = pos[META], o = [...L].sort(() => R() - .5).sort((a, b) => b.includes(mio) - a.includes(mio)); for (const [a, b] of o) if (p.length < n && !u.has(a) && !u.has(b)) { p.push(R() < .5 ? [a, b] : [b, a]); u.add(a); u.add(b); } S.push({ t, d, p, de: [...pos] }); for (const [a, b] of p) { const i = pos.indexOf(a), j = pos.indexOf(b); pos[i] = b; pos[j] = a; } };
  for (let k = 0; k < 5; k++) paso((10.2 + 2 * k) * B, 1.75 * B, VEC, 3); for (let k = 0; k < 4; k++) paso((23 + 2.1 * k) * B, 1.8 * B, AROS.map((a, i) => [a, AROS[(i + 1) % 8]]), 3); S.fin = pos; return S; })();
const giro = t => { const u = Math.max(0, t - EV); return .30 * u * u / (1 + .28 * u); };
function ini(i, t) { if (i === META) return [.25 * Math.sin(t * 2.1), .95 + .12 * Math.sin(t * 3), 0]; const k = i > META ? i - 1 : i, a = (-32 + k * 244 / 6 + 7 * Math.sin(t * 1.7)) * Math.PI / 180; return [3.3 * Math.cos(a), .30 + 3.55 * Math.sin(a) + .2 * Math.sin(t * 2.4 + k * 2), -.8 + .8 * Math.sin(t * 1.3 + k)]; }
const grilla = (x, y, t, i) => [x + .22 * Math.sin(t * 1.5), y + .24 * Math.sin(t * 1.9 + .5) + .10 * Math.sin(t * 3.1 + i * 1.9), .25 * Math.sin(t * 2.3 + i)];
const aro = (a, r, t, i) => { const g = a + giro(t); return [3.0 * r * Math.cos(g), .15 + 4.0 * r * Math.sin(g), .25 * Math.sin(t * 2.3 + i)]; };
export function ovni(i, t) { // centro [x, y, z] de cada ovni
  let s = SAL[i], u = 0, a = s, b = s, sg = 0; for (const p of PASOS) if (t >= p.t) { s = p.de[i]; a = b = s; u = 0; sg = 0; const q = p.p.find(q => q.includes(s)); if (q) { u = sm((t - p.t) / p.d); a = s; b = q[0] === s ? q[1] : q[0]; sg = q[0] === s ? 1 : -1; } }
  const h = Math.sin(Math.PI * u), A = RJ[a], C = RJ[b], dx = C[0] - A[0], dy = C[1] - A[1], th = Math.PI * u, G = grilla(lerp(A[0], C[0], (1 - Math.cos(th)) / 2) - dy * .16 * h * sg * sg, lerp(A[1], C[1], (1 - Math.cos(th)) / 2) + dx * .16 * h * sg * sg, t, i); G[2] += 2.0 * h * sg;
  let g0 = ANG[a], g1 = ANG[b]; if (g1 - g0 > 180) g1 -= 360; if (g0 - g1 > 180) g1 += 360; const E = aro(lerp(g0, g1, u) * Math.PI / 180, 1 + h * (sg > 0 ? .07 : sg < 0 ? -.34 : 0), t, i); E[2] += 2.1 * h * sg;
  const I = ini(i, t), w = sm((t - YA - (i === META ? -.1 : .12)) / .85), v = sm((t - EV - .05) / 1.1), z = i === META ? 2.4 * Math.sin(Math.PI * w) : 0, P = [0, 1, 2].map(k => lerp(lerp(I[k], G[k], w), E[k], v)); P[2] += z; return P;
}
export const vel = t => 7 + 27 * sm((t - YA + .3) / .8) + 34 * sm((t - EV + .2) / 1.2), dist = (() => { const n = 2000, T = [0]; for (let i = 1; i <= n; i++) T.push(T[i - 1] + vel((i - .5) * DUR / n) * DUR / n); return t => { const x = cl(t / DUR) * n, i = Math.min(n - 1, Math.floor(x)); return T[i] + (T[i + 1] - T[i]) * (x - i); }; })();
const Y = '#ffd84a';
export const plan = () => ({ dur: +(process.env.DUR || DUR), duration: DUR, cues: [{ a: 0, b: 2.7, ve: [[['¿Puedes seguir a '], ['la vaca', Y]], [['hasta el final?']]], z: 82 }, { a: YA, b: YA + .75, ve: [[['¡YA!', '#5dff8f']]], z: 150 }, { a: EV, b: EV + 1.7, ve: [[['¡AGUJERO NEGRO!', '#ffb35c']]], z: 104 }], pasos: PASOS.map(p => p.t) });
