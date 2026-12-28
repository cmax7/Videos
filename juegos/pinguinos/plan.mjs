// Guion y coreografia de "sigue al pinguino": ocho pinguinos de panza por un canal de hielo. El de la bufanda la pierde y quedan todos iguales.
// Todo es ciclico: pinAt y distAt aceptan tiempos negativos y el ultimo instante es igual al primero.
import { cierre } from '../../motor/comun/frases.mjs'; const ID = 'pinguinos-01';
export const RB = 8.2, ESC = .7, AW = 2.24, AL = 3.0, LAR = 150, HZ = 120, PRE = 2, LR = 5.2, HR = 1.05; // radio del canal, tamano, separacion minima (ancho y largo), tramo que se repite, pasos por segundo, segundos previos, rampa (largo y alto)
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
export const Z0 = -19.5, Z1 = -.8, N = 8, META = 1; const w1 = 4 * Math.PI / LAR, w2 = 6 * Math.PI / LAR; export const CUR = { A1: 4.6, A2: 1.7, w1, w2, KY: .00125 };
const SX = z => lerp(4.7, 3.4, cl((z - Z0) / (Z1 - Z0))), curvatura = s => -(CUR.A1 * w1 * w1 * Math.sin(s * w1) + CUR.A2 * w2 * w2 * Math.sin(s * w2 + 1)); // en las curvas suben por la pared de afuera
export const PUESTO = [...Array(8)].map((_, i) => i < 4 ? [(i - 1.5) * 2.75, -15.8] : [(i - 5.5) * 2.4, -7.0]); // formacion final: 1 a 4 atras, 5 a 8 adelante
const Y = '#ffd84a', Rj = '#ff6a5e', NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
export const VIDEO = {
  id: ID, semilla: 557, respuestas: [1, 2, 4, 7],
  // v: velocidad del recorrido; g: rapidez con que se mueven entre ellos; rampas: [beat, alto del vuelo]
  fases: [
    { fase: 'intro', bars: 2, bpm: 128, v: 22, g: .5, nivel: 1 },
    { fase: 'show', bars: 1, bpm: 140, v: 27, g: .8 },
    { fase: 'mix', bars: 5, bpm: 140, v: 30, g: .8, rampas: [[11, 1.9]] },
    { fase: 'mix', bars: 4, bpm: 150, v: 34, g: 1.08, nivel: 2, ventisca: true, viento: 1, rampas: [[9.5, 1.9]] },
    { fase: 'mix', bars: 4, bpm: 154, v: 36.5, g: 1.2, viento: 1, rampas: [[2, 2.0], [10, 2.1]] },
    { fase: 'mix', bars: 7, bpm: 166, v: 43, g: 1.72, nivel: 3, evento: true, rampas: [[4.6, 2.2], [10, 2.6], [15.2, 2.3], [20.4, 2.8]] },
    { fase: 'stop', bars: 1, bpm: 120, v: 10, g: 1.1 }, { fase: 'guess', bars: 2, bpm: 120, v: 9, g: 1 }, { fase: 'reveal', bars: 3, bpm: 124, v: 14, g: .8 },
    { fase: 'bucle', bars: 2, bpm: 124, v: 22, g: .7, nivel: 1 },
  ],
  voz: [
    { s: 0, c: 0, di: '¿Puedes seguir al pingüino de la bufanda roja hasta el final?', ve: [[['¿Puedes seguir al de']], [['la '], ['BUFANDA ROJA', Rj], ['?']]], z: 80, dura: 1.8 },
    { s: 1, c: 0, di: '', ve: [[['¡YA!', '#5dff8f']]], z: 150, dura: .45 },
    { s: 3, c: 0, di: '¡Se viene una ventisca!', ve: [[['¡VENTISCA!', '#bfe6ff']]], z: 116, dura: 1.15 },
    { s: 5, c: 0, di: '¡Cuidado, avalancha!', ve: [[['¡AVALANCHA!', '#ffd84a']]], z: 116, dura: 1.3 },
    { s: 6, c: 0, di: '', ve: [[['¡ALTO!', Y]]], z: 140, dura: .9 },
    { s: 7, c: 0, di: '¿Dónde está? ¡Rápido, comenta tu número!', ve: [[['¿Dónde está?']], [['¡Comenta tu número!', Y]]], z: 80, dura: 2, vis: 'escribir' },
    { s: 8, c: 0, di: '¡Era el {n}!', ve: [[['¡Era el '], ['{#}', Y], ['!']]], z: 124, dura: .6 },
    { s: 8, c: .62, ...cierre(ID).reta, dura: 1.36, vis: 'compartir' },
    { s: 8, c: 2.0, ...cierre(ID).sigue, dura: 9, vis: 'seguir' },
    { s: 9, c: .6, ...cierre(ID).bucle, dura: 9, vis: 'escribir' },
    { s: 9, c: 1.68, di: '', ve: [[['']], [['y si no...', '#fff']]], z: 80, dura: 9 },
  ],
};
const PERM = (() => { const L = [], r = (a, q) => { if (!q.length) return L.push(a); q.forEach((x, i) => r([...a, x], q.filter((_, j) => j !== i))); }; r([], [0, 1, 2, 3, 4, 5, 6, 7]); return L; })();
// puestos de salida (los mismos del regreso): fijo, para que el bucle cierre
const CASA = [5, 1, 3, 0, 7, 2, 6, 4];

function guion(video) {
  let t = 0; const beats = [], segs = video.fases.map((s, idx) => { const beat = 60 / s.bpm, g = { ...s, idx, beat, t, d: s.bars * 4 * beat }; for (let b = 0; b < s.bars * 4; b++) beats.push({ t: t + b * beat, d: beat, fase: s.fase, seg: idx, bar: b >> 2, b: b & 3, bars: s.bars, bpm: s.bpm, evento: !!s.evento }); t += g.d; return g; });
  const by = f => segs.find(s => s.fase === f), P = { id: video.id, duration: t, segs, beats, ya: segs[1].t, tapa: segs[1].t - 1.0, viento: segs[1].t - 1.8, ventisca: segs.find(s => s.ventisca).t, evento: segs.find(s => s.evento).t, alto: by('stop').t, stopD: by('stop').d, pregunta: by('guess').t, respuesta: by('reveal').t, bucleT: by('bucle').t, target: META, niveles: segs.filter(s => s.nivel).map(s => [s.t, s.nivel]) };
  const esc = (k, dt) => x => { let v = segs[0][k]; segs.forEach((s, i) => { if (i) v += (s[k] - segs[i - 1][k]) * sm((x - s.t) / dt); }); return v; }, V = esc('v', 1.0), n = Math.round(t * HZ); P.n = n; P.duration = n / HZ;
  let D = 0; const d = [0]; for (let k = 1; k <= n; k++) d.push(D += (V((k - 1) / HZ) + V(k / HZ)) / 2 / HZ); P.vueltas = Math.round(D / LAR); P.total = P.vueltas * LAR; const e = P.total / D; P.dist = d.map(x => +(x * e).toFixed(4)); P.dist.length = n;
  P.ramp = segs.flatMap(s => (s.rampas || []).map(([b, h]) => { const x = s.t + b * s.beat, v = V(x) * e; return { t: x, s: +(distAt(P, x) - 8.5).toFixed(3), a: +(v * .60 * Math.sqrt(h / 1.9)).toFixed(3), h }; })); return P;
}
export function mover(P, semilla) { // simulacion: cada uno busca lugares libres, se esquivan y al final van a su puesto
  let sem = semilla * 7919 % 2147483647 || 1; const R = () => (sem = sem * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) R();
  const dt = 1 / HZ, n = P.n, x = CASA.map(p => PUESTO[p][0]), z = CASA.map(p => PUESTO[p][1]), vx = Array(N).fill(0), vz = Array(N).fill(0), gx = [...x], gz = [...z], u = [...Array(N)].map((_, i) => -PRE + .25 + i * .06), T = x.map(() => new Float64Array(2 * (n + PRE * HZ))), t0 = P.alto - .75, t1 = P.respuesta + 2.0; let fase = 0, B = null;
  const G = t => { let g = P.segs[0].g; P.segs.forEach((s, i) => { if (i) g += (s.g - P.segs[i - 1].g) * sm((t - s.t + .2) / .5); }); return g; };
  for (let k = 0; k < n; k++) { const t = k * dt - PRE, g = G(t);
    if (fase < 1 && t >= t0) { fase = 1; let m = 1e9; for (const p of PERM) { let c = 0; for (let i = 0; i < N && c < m; i++) { const q = PUESTO[p[i]]; c += (q[0] - x[i]) ** 2 + (q[1] - z[i]) ** 2 * .5; } if (c < m) { m = c; B = p; } } }
    if (fase < 2 && t >= t1) fase = 2;
    for (let i = 0; i < N; i++) if (fase) { const p = PUESTO[(fase > 1 ? CASA : B)[i]]; gx[i] = p[0]; gz[i] = p[1]; } else if (t >= u[i] || Math.hypot(gx[i] - x[i], gz[i] - z[i]) < .8) { let b = -1e9; for (let q = 0; q < 9; q++) { const Z = Z0 + R() * (Z1 - Z0), X = (R() * 2 - 1) * SX(Z); let h = 9; for (let j = 0; j < N; j++) if (j !== i) h = Math.min(h, Math.hypot(gx[j] - X, (gz[j] - Z) * .7)); const w = Math.min(g > 1.4 ? 14 : 9, Math.abs(X - x[i]) * (g > 1.4 ? 2.6 : 1.5) + Math.abs(Z - z[i]) * .5) + h * 1.6 + R(); if (w > b) { b = w; gx[i] = X; gz[i] = Z; } } u[i] = t + (.8 + R() * .7) / g; }
    const al = fase ? 1.15 : 1.45, F = []; for (let i = 0; i < N; i++) { let ax = (cl((gx[i] - x[i]) * (fase ? 3 : 2.2), -7 * g, 7 * g) - vx[i]) * 4.5, az = (cl((gz[i] - z[i]) * (fase ? 2.6 : 1.6), -8 * g, 8 * g) - vz[i]) * 3.4; for (let j = 0; j < N; j++) if (j !== i) for (let q = 0; q < .5; q += .2) { const dx = (x[i] - x[j] + (vx[i] - vx[j]) * q) / AW, dz = (z[i] - z[j] + (vz[i] - vz[j]) * q) / AL, d = Math.hypot(dx, dz) || .01; if (d < al) { const w = (al - d) * 40 * g; ax += w * (Math.abs(dx) < .12 ? (i < j ? -1 : 1) * .5 : dx / d); az += w * dz / d; } } F.push(ax, az); }
    const ax = [...x], az = [...z]; for (let i = 0; i < N; i++) { vx[i] += F[2 * i] * dt; vz[i] += F[2 * i + 1] * dt; x[i] += vx[i] * dt; z[i] += vz[i] * dt; }
    for (let it = 0; it < 14; it++) { let toca = false; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = (x[i] - x[j]) / AW, dz = (z[i] - z[j]) / AL, d2 = dx * dx + dz * dz; if (d2 < 1.0816) { const d = Math.sqrt(d2) || .01, e = (1.04 - d) / d * .5; x[i] += dx * e * AW; x[j] -= dx * e * AW; z[i] += dz * e * AL; z[j] -= dz * e * AL; toca = true; } } for (let i = 0; i < N; i++) { z[i] = cl(z[i], Z0, Z1); const m = fase ? 4.6 : SX(z[i]); x[i] = cl(x[i], -m, m); } if (!toca) break; }
    for (let i = 0; i < N; i++) { vx[i] = (x[i] - ax[i]) / dt; vz[i] = (z[i] - az[i]) / dt; T[i][2 * k] = x[i]; T[i][2 * k + 1] = z[i]; } }
  // el arranque de la simulacion son los ultimos PRE segundos del video: se corrige la pequena diferencia del empalme
  const h = PRE * HZ, falta = Math.max(...x.map((q, i) => Math.hypot(q - PUESTO[CASA[i]][0], z[i] - PUESTO[CASA[i]][1]))), Q = T.map((A, i) => { const o = new Float64Array(2 * n), ex = x[i] - PUESTO[CASA[i]][0], ez = z[i] - PUESTO[CASA[i]][1]; for (let k = 0; k < n; k++) { const j = (k + h) % n, w = j < h ? 1 - sm(j / (h * .8)) : 0; o[2 * k] = A[2 * j] + ex * w; o[2 * k + 1] = A[2 * j + 1] + ez * w; } return o; });
  const g = []; for (let q = -11; q <= 11; q++) g.push(Math.exp(-q * q / 44)); const s = g.reduce((a, b) => a + b);
  P.T = Q.map(A => { const o = []; for (let k = 0; k < n; k++) { let a = 0, b = 0; for (let q = -11; q <= 11; q++) { const j = (k + q + n) % n; a += A[2 * j] * g[q + 11]; b += A[2 * j + 1] * g[q + 11]; } a /= s; b /= s; const v = ((P.dist[(k + 1) % n] - P.dist[k] + P.total) % P.total) * HZ; o.push([+(a + cl(curvatura(P.dist[k] + b) / .045, -1, 1) * -1.25 * Math.min(1.15, v / 30)).toFixed(4), +b.toFixed(4)]); } return o; });
  P.falta = falta; P.answer = P.num = B[META] + 1; P.puestos = B; return P;
}
export function giros(P) { // giros en el aire: solo quien tiene espacio libre alrededor durante todo el vuelo
  P.giro = P.ramp.map(r => { const L = P.T.map((_, i) => { let m = 9; for (let t = r.t - .6; t < r.t + 1.8; t += 1 / 60) { const d = distAt(P, t), [x, z] = pinAt(P, i, t), S = d + z; if (S < r.s || S > r.s + r.a) continue; const y = salto(P, S).y; for (let j = 0; j < N; j++) if (j !== i) { const [X, Z] = pinAt(P, j, t); m = Math.min(m, Math.hypot((X - x) / 2.35, (Z - z) / 2.75, (salto(P, d + Z).y - y) / 1.7)); } } return m; }), o = L.map((m, i) => [m, i]).filter(q => q[0] > 1.12 && q[0] < 9).sort((a, b) => b[0] - a[0]).slice(0, 3).map(q => q[1]); return L.map((_, i) => o.includes(i) ? 1 + o.indexOf(i) % 2 : 0); }); return P; } // como mucho tres por rampa, para que se puedan seguir
export function medir(P) { // que tan justo es: separacion, cuanto lo tapan y cuantas veces se cruza
  const o = { sep: 9, lat: 0, tapado: 0, peorTapado: 0, cruces: [0, 0, 0], vecino: [0, 0, 0], inicio: 0, vmax: 0, fuera: 0, borde: 540 }, cu = [0, 0, 0], ant = {}; let ra = 0;
  for (let t = 0; t < P.duration; t += 1 / 30) { const q = P.T.map((_, i) => pinAt(P, i, t)), n = t < P.ventisca ? 0 : t < P.evento ? 1 : t < P.alto ? 2 : -1; for (let i = 0; i < N; i++) { o.lat = Math.max(o.lat, Math.abs(q[i][0])); let v = 9; for (let j = 0; j < N; j++) if (j !== i) { v = Math.min(v, Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1])); o.sep = Math.min(o.sep, Math.hypot((q[i][0] - q[j][0]) / AW, (q[i][1] - q[j][1]) / AL)); } if (n >= 0) { o.vecino[n] += v; cu[n]++; } }
    for (let i = 0; i < N; i++) { const b = proyecta(P, t, q[i][0], .5, q[i][1]), l = Math.min(b[0], 1080 - b[0]) - .95 * b[2]; o.borde = Math.min(o.borde, l); if (l < 0) o.fuera += 1 / 30; }
    if (t < P.alto + .5) { const d = distAt(P, t), pr = i => proyecta(P, t, q[i][0], salto(P, d + q[i][1]).y + .5, q[i][1]), a = pr(META); let peor = 0; for (let j = 0; j < N; j++) if (j !== META && q[j][1] > q[META][1]) { const b = pr(j), e = Math.hypot((a[0] - b[0]) / (b[2] * 1.2), (a[1] - b[1]) / b[2]); peor = Math.max(peor, 1 - e); } if (peor > .12) { o.tapado += 1 / 30; ra += 1 / 30; o.peorTapado = Math.max(o.peorTapado, ra); if (t < P.tapa) o.inicio += 1 / 30; } else ra = 0; if (t < P.tapa && (q[META][1] < -15 || a[0] < 120 || a[0] > 960)) o.inicio += 1 / 30; }
    if (n >= 0) { for (let j = 0; j < N; j++) if (j !== META) { const s = Math.sign(q[j][0] - q[META][0]); if (ant[j] && s !== ant[j] && Math.abs(q[j][1] - q[META][1]) < 9) o.cruces[n]++; ant[j] = s; } const b = pinAt(P, META, t + 1 / 30); o.vmax = Math.max(o.vmax, Math.hypot(b[0] - q[META][0], b[1] - q[META][1]) * 30); } }
  o.vecino = o.vecino.map((x, i) => +(x / cu[i]).toFixed(2)); return o; }
export function build(video = VIDEO) {
  const P = giros(mover(guion(video), video.semilla)), by = f => P.segs.find(s => s.fase === f);
  P.cues = video.voz.map(v => { const g = P.segs[v.s], a = g.t + v.c * 4 * g.beat; return { a, b: Math.min(g.fase === 'mix' ? P.alto : g.t + g.d, a + v.dura * 4 * g.beat), di: v.di.replace('{n}', NUM[P.num]), ve: v.ve.map(l => l.map(([x, k]) => [x.replace('{#}', P.num), k])), z: v.z, vis: v.vis }; });
  return Object.assign(P, { goT: P.ya, eventT: P.evento, stopT: P.alto, guessT: P.pregunta, revealT: P.respuesta });
}
export { guion };

/* ---------- lecturas puras ---------- */
const mod = (a, m) => ((a % m) + m) % m;
export const om = (P, w) => Math.round(w * P.duration / 2 / Math.PI) * 2 * Math.PI / P.duration; // frecuencia mas cercana que cierra justo al final del video
export const distAt = (P, t) => { const v = Math.floor(t / P.duration), u = cl((t - v * P.duration) * HZ, 0, P.n - 1e-6), i = Math.floor(u), a = P.dist[i], b = i + 1 < P.n ? P.dist[i + 1] : P.total; return v * P.total + a + (b - a) * (u - i); };
export const pinAt = (P, n, t) => { const A = P.T[n], u = mod(t * HZ, P.n), i = Math.min(P.n - 1, Math.floor(u)), f = u - i, a = A[i], b = A[(i + 1) % P.n]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
// altura sobre el hielo segun el punto del recorrido: rampa, vuelo y caida. aire: 0 a 1 durante el vuelo; cae: metros desde la caida
export const salto = (P, S) => { for (const r of P.ramp) { const u = S - r.s; if (u > -LR && u <= 0) { const q = (u + LR) / LR; return { y: HR * q * q, pen: 2 * HR * q / LR, aire: 0, cae: 99 }; } if (u > 0 && u < r.a) { const q = u / r.a, A = r.h; return { y: HR * (1 - q) + 4 * A * q * (1 - q), pen: (-HR + 4 * A * (1 - 2 * q)) / r.a, aire: q, cae: 99 }; } if (u >= r.a && u < r.a + 30) return { y: 0, pen: 0, aire: 0, cae: u - r.a }; } return { y: 0, pen: 0, aire: 0, cae: 99 }; };
// punto del canal a una altura: pegado a la rampa sube segun la pared; en el aire sube derecho, para que nadie se junte al saltar
export const sobre = (s, y = 0) => { const a = s / RB, h = Math.min(y, HR), v = y - h; return [(RB - h) * Math.sin(a), RB - (RB - h) * Math.cos(a) + v, a]; };
export function beatAt(P, t) { let lo = 0, hi = P.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (P.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = P.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }
export const ventea = (P, t) => sm((t - P.ventisca + .25) / 1.3) * (1 - sm((t - P.evento + .1) / 1.0)), extremo = (P, t) => sm((t - P.evento + .1) / 1.1) * (1 - sm((t - P.respuesta - 1.4) / 2.6)), miedoAt = (P, t) => sm((t - P.evento) / .5) * (1 - sm((t - P.alto - .2) / .8));
/* camara, igual para la escena y las mediciones */
export const DXs = s => CUR.A1 * w1 * Math.cos(s * w1) + CUR.A2 * w2 * Math.cos(s * w2 + 1), TXs = s => CUR.A1 * Math.sin(s * w1) + CUR.A2 * Math.sin(s * w2 + 1);
export function camara(P, t) {
  let cc = 0; for (let k = -6; k <= 6; k++) for (let i = 0; i < N; i++) cc += pinAt(P, i, t + k * .07)[0]; cc /= 13 * N; const f = extremo(P, t), v = ventea(P, t), qu = sm((t - P.alto) / 1.2) * (1 - sm((t - P.respuesta - 1.2) / 2.4)), co = sm((t - P.ya) / .6) * (1 - sm((t - P.alto) / 1)), tem = miedoAt(P, t) * .085 + .035 * v; const d0 = distAt(P, t), cx = TXs(d0 - 11) - TXs(d0) + 11 * DXs(d0); let gol = 0; for (const r of P.ramp) { const u = t - r.t - .62; if (u > 0 && u < .5) gol = Math.max(gol, Math.exp(-u * 9) * Math.sin(u * 40)); }
  return { p: [cc * .64 + Math.sin(t * om(P, .6)) * .5 + tem * Math.sin(t * 71), 12.6 + .25 * gol + .25 * Math.sin(t * om(P, .8)) + tem * Math.cos(t * 63) + 1.1 * qu, 17.0 - .4 * qu], m: [cc * .36 + cx * 1.25, 2.7 + .7 * f - .9 * qu, -20], fov: 49 + 5 * co + 1.5 * v + 3.5 * f * co, giro: -DXs(d0) * .10 - cc * .012 };
}
export function proyecta(P, t, s, y, z) { // punto sobre el hielo -> [x, y, pixeles por metro]
  const c = P.cam_?.t === t ? P.cam_.c : camara(P, t), d = distAt(P, t), [wx, wy] = sobre(s, y); if (P.cam_?.t !== t) Object.defineProperty(P, 'cam_', { value: { t, c }, enumerable: false, configurable: true, writable: true }); const W = [wx + TXs(d + z) - TXs(d) - DXs(d) * z, wy + (z < 0 ? CUR.KY * z * z : 0), z];
  const f = c.m.map((q, i) => q - c.p[i]), l = Math.hypot(...f); f.forEach((_, i) => f[i] /= l); const rl = Math.hypot(f[2], f[0]), r = [-f[2] / rl, 0, f[0] / rl], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], v = W.map((q, i) => q - c.p[i]), D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], X = D(v, r), Y1 = D(v, u), Z = D(v, f), g = c.giro, x = X * Math.cos(g) + Y1 * Math.sin(g), y1 = -X * Math.sin(g) + Y1 * Math.cos(g), k = 960 / Math.tan(c.fov * Math.PI / 360) / Z; return [540 + x * k, 960 - y1 * k, k];
}
