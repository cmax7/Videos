// Poker cyberpunk: coreografia y poses. Lo usan la escena y la revision de choques (boceto-check.mjs).
export const AS = 1, ANILLO = [0, 1, 2, 4, 7, 6, 5, 3], CW = 2, CL = 2.8, CG = .18, RF = .5, GF = .14; // ancho, largo y grosor de carta; ficha
export const col = [-1, 0, 1, -1, 1, -1, 0, 1], fil = [-1, -1, -1, 0, 0, 1, 1, 1], INI = [0, 1, 2, 5, 6, 7, 3, 4];
export const FELT = [4.3, 6.0, 2.6], BORDE = .8; // medio ancho, medio largo y radio del pano; ancho del borde
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
export function plan() {
  let s = 41; const R = () => (s = s * 16807 % 2147483647) / 2147483647, mezcla = A => { const q = [...A]; for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } return q; };
  const C = [], at = [0, 1, 2, 6, 7, 3, 4, 5], seis = [0, 1, 2, 5, 6, 7], ocho = [0, 1, 2, 3, 4, 5, 6, 7], lejos = (a, b) => { const d = Math.abs(ANILLO.indexOf(a) - ANILLO.indexOf(b)); return Math.min(d, 8 - d); }; let prev = [];
  const tramo = (t, fin, d, g, n, pm, L0, max) => { while (t + d <= fin + 1e-6) { let L; const quiero = R() < pm; for (let k = 0; k < 900; k++) { const q = mezcla(L0); L = []; for (let i = 0; i < n; i++) L.push([q[2 * i], q[2 * i + 1]].sort((x, y) => x - y)); if (L.some(e => lejos(...e) > max) || L.some(e => prev.includes(e + ''))) continue; if (quiero && !L.some(e => e.some(i => at[i] === AS))) continue; break; }
    L.forEach(([a, b], par) => C.push({ t, d, a, b, ca: at[a], cb: at[b], par, mio: at[a] === AS || at[b] === AS })); L.forEach(([a, b]) => { [at[a], at[b]] = [at[b], at[a]]; }); prev = L.map(String); t += d + g; } };
  tramo(.2, 3.05, .66, .12, 1, 1, seis, 4); tramo(4.25, 6.9, .5, .11, 1, .75, seis, 4); tramo(8.1, 10.75, .38, .08, 1, .7, ocho, 3); tramo(12.35, 15.95, .5, .1, 2, .85, ocho, 3);
  return { dur: 21.6, C, tapa: 3.2, ya: 3.95, niveles: [[0, 1], [7, 2], [10.95, 3]], abre: 7, evento: 10.95, alto: 16.0, pregunta: 17, respuesta: 19.2, num: at.indexOf(AS) + 1 };
}
export const vuelo = (P, t) => sm((t - P.evento - .4) / .9) * (1 - sm((t - P.alto) / .85));
const giro = (P, t) => { const u = cl((t - P.evento - .85) / (P.alto + .12 - P.evento - .85)); return 2 * Math.PI * (u < .12 ? u * u / .24 : u > .88 ? .88 - (1 - u) * (1 - u) / .24 : u - .06) / .88; };
export function lugar(P, i, t) { // centro de la carta en reposo en el lugar i
  const e = sm((t - P.abre) / .6), p = [col[i] * 2.55, CG / 2 + .01, fil[i] * lerp(1.6, 3.15, e)]; if (i === 3 || i === 4) { const u = sm((t - P.abre - .15) / .85); p[0] += col[i] * 9 * (1 - u); p[1] += 3 * Math.sqrt(1 - u); }
  const k = vuelo(P, t); if (k > 0) { const a = -Math.PI * .75 + ANILLO.indexOf(i) * Math.PI / 4 + giro(P, t), q = [Math.cos(a) * 3.95, 1.75 + .12 * Math.sin(a * 2 + t * 1.5), Math.sin(a) * 4.95], kh = k; for (let j = 0; j < 3; j++) p[j] = lerp(p[j], q[j], kh); if (ANILLO.indexOf(i) % 2) p[1] += .8 * Math.sin(Math.PI * k); } return p; }
export function pose(P, i, t) { // { p, flip (0 cara arriba, 1 tapada), ix, iz (inclinacion) }
  let p = lugar(P, INI[i], t), ix = 0, iz = 0;
  for (const c of P.C) { const soy = c.ca === i ? 0 : c.cb === i ? 1 : -1; if (soy < 0 || t < c.t) continue; const A = lugar(P, soy ? c.b : c.a, t), B = lugar(P, soy ? c.a : c.b, t), w = cl((t - c.t) / c.d), u = sm((w - .1) / .8), arriba = c.t < P.tapa ? i === AS : !soy, capa = (arriba ? 1.02 : .5) + c.par * 1.04, alza = sm(w / .24) * (1 - sm((w - .76) / .24)); p = A.map((x, j) => lerp(x, B[j], u)); p[1] += capa * alza; const v = Math.sin(Math.PI * cl((w - .1) / .8)); iz = -.05 * v * Math.sign(B[0] - A[0]) * Math.min(1, Math.abs(B[0] - A[0]) / 2); ix = .035 * v * Math.sign(B[2] - A[2]) * Math.min(1, Math.abs(B[2] - A[2]) / 3); }
  let f = 1; if (i === AS) { f = sm((t - P.tapa) / .5); if (t > P.respuesta) f = 1 - sm((t - P.respuesta) / .5); } else { const r = P.respuesta + .85 + P.num * 0 + i * .07; if (t > r) f = 1 - sm((t - r) / .45); }
  const v = f > 0 && f < 1 ? Math.min(1, Math.sin(Math.PI * f) * 1.6) : 0; p[1] += v * 1.2; if (i === AS && t > P.respuesta) p[1] += .45 * sm((t - P.respuesta) / .5); return { p, flip: f, ix, iz, ver: i < 6 || t > P.abre + .1 }; }
// fichas: 5 pilas en las puntas del pano; en el extremo flotan hacia afuera
export const PILAS = [[-1.25, -5.3, 3], [0, -5.38, 4], [1.25, -5.3, 3]], FICHAS = PILAS.flatMap(([x, z, n], k) => [...Array(n)].map((_, j) => ({ x, z, j, k, n })));
export function ficha(P, f, t) { // primero sube, despues se abre; cada una con su propio lugar y altura
  const q = PILAS.slice(0, f.k).reduce((a, e) => a + e[2], 0) + f.j, arriba = f.z < 0, n = arriba ? 10 : 6, k = arriba ? q : q - 10, w = sm((t - P.evento + .1 - .03 * (f.n - 1 - f.j)) / .85) * (1 - sm((t - P.alto - .45 - .05 * f.j) / 1)), y0 = GF / 2 + .01 + f.j * (GF + .012), u = sm(w * 1.8), v = sm((w - .45) / .55), h = [lerp(-4.9, 4.9, k / (n - 1)), 1.35 + f.j * .8 + .08 * Math.sin(t * 1.3 + q), (arriba ? -7.7 : 7.6)];
  return { p: [lerp(f.x, h[0], v), lerp(y0, h[1], u), lerp(f.z, h[2], v)], rx: v * (.5 * Math.sin(t * .9 + q * 2) + .5), rz: v * .6 * Math.sin(t * .7 + q) }; }
