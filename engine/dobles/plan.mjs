// Dos tableros de 3x3 con 9 vasos cada uno y una bolita por tablero. Los vasos solo se deslizan: lo que se ve es exactamente lo que pasa.
// Los vasos se mueven en las coordenadas de su tablero; el tablero entero gira o cambia de lugar con el otro.
import { cierre } from '../frases.mjs'; const ID = 'vasos-02', Y_ = '#ffd84a', E_ = '#ff6a5a';
export const HZ = 120, SX = 2.1, SZ = 1.95, VASO = { r: .665, h: 1.43 }, BOLA = .46, ALTO = 2.3, L = 180, HOME = [1, 1], DZ = 3.42, COL = ['#ff4a1f', '#08c7b4'];
export const VIDEO = {
  id: ID, seed: 1, seeds: 4000,
  // hasta: esos primeros beats se mezcla a la vista. n: cambios a la vez en cada tablero. giro: los dos tableros giran. cambio: los tableros cambian de lugar.
  fases: [
    { fase: 'intro', bars: 2, bpm: 132, env: 0, v: 14, nivel: 1, n: 1, hasta: 5 },
    { fase: 'show', bars: 1, bpm: 124, env: 0, v: 14, paso: 4 / 3, n: 1 },
    { fase: 'mix', bars: 3, bpm: 124, env: 0, v: 16, n: 1 },
    { fase: 'mix', bars: 4, bpm: 138, env: 1, v: 20, nivel: 2, n: 2 },
    { fase: 'mix', bars: 4, bpm: 146, env: 1, v: 24, n: 2, giro: [[1, 5], [10, 13]] },
    { fase: 'mix', bars: 7, bpm: 168, env: 2, v: 34, nivel: 3, n: 2, cambio: [[2, 6], [10, 14], [18, 21], [23, 26]], evento: true },
    { fase: 'stop', bars: 1, bpm: 120, env: 0 }, { fase: 'guess', bars: 2, bpm: 120, env: 0 }, { fase: 'reveal', bars: 4, bpm: 124, env: 0 },
    { fase: 'bucle', bars: 2, bpm: 124, env: 0, v: 14, nivel: 1 },
  ],
  voz: [
    { s: 0, c: 0, di: '¿Puedes seguir las dos bolitas?', ve: [[['¿Puedes seguir']], [['las '], ['dos ', '#ff7a4d'], ['bolitas', '#2fe3d0'], ['?']]], z: 84, dura: 1.75 },
    { s: 1, c: 0, di: '', ve: [[['¡YA!', '#5dff8f']]], z: 130, dura: .8 },
    { s: 3, c: 0, di: '', ve: [[['¡Más '], ['rápido', Y_], ['!']]], z: 88, dura: 1.1 },
    { s: 4, c: 0, di: '¡Cuidado, los tableros giran!', ve: [[['¡Los tableros '], ['GIRAN', Y_], ['!']]], z: 80, dura: 1.3 },
    { s: 5, c: 0, di: '¡Oh, no! ¡Cambian de lugar!', ve: [[['¡Cambian de '], ['LUGAR', E_], ['!']]], z: 84, dura: 1.8 },
    { s: 6, c: 0, di: '', ve: [[['¡ALTO!', Y_]]], z: 130, dura: .9 },
    { s: 7, c: 0, di: '¿Dónde están? ¡Comenta los dos números!', ve: [[['¿Dónde están las bolitas?']], [['Comenta', Y_], [' los dos números']]], z: 64, dura: 2 },
    { s: 8, c: 0, di: '¡El {a} y el {b}!', ve: [[['¡El '], ['{#a}', '#ff7a4d'], [' y el '], ['{#b}', '#2fe3d0'], ['!']]], z: 104, dura: 1.56 },
    { s: 8, c: 1.6, ...cierre(ID).reta, dura: 1.3, vis: 'compartir' },
    { s: 8, c: 2.92, ...cierre(ID).sigue, dura: 9, vis: 'seguir' },
    { s: 9, c: .56, ...cierre(ID).bucle, dura: 9 },
  ],
};
const NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho'];
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
export const celda = (c, k) => [(c - 1) * SX, (k - 1) * SZ], de = i => [i % 3, Math.floor(i / 3)];
const posic = (at, mv, u) => { const P = []; at.forEach((v, c) => P[v] = celda(...de(c))); for (const [a, b, d] of mv) { const A = celda(...de(a)), B = celda(...de(b)), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h = [(A[0] - B[0]) / 2, (A[1] - B[1]) / 2], w = Math.PI * u, C = Math.cos(w), G = d * (h[0] ? .7 : .77) * Math.sin(w); for (const [v, s] of [[at[a], 1], [at[b], -1]]) P[v] = [m[0] + s * (h[0] * C - h[1] * G), m[1] + s * (h[1] * C + h[0] * G)]; } return P; };
const minima = (at, mv) => { let m = 9; for (let u = .05; u < 1; u += .05) { const P = posic(at, mv, u); for (let i = 0; i < 9; i++) for (let j = 0; j < i; j++) m = Math.min(m, Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1])); } return m; };
function simular(tiempos, sem) { // un tablero: mezcla sus 9 vasos; la bolita empieza en el centro
  const R = rng(sem), at = [...Array(9).keys()], target = 4, pasos = []; let antes = '', mios = 0, ev = 0, quieto = 0, peor = 0; const vis = new Set();
  for (const T of tiempos) { let ok; for (let q = 0; q < 60 && !ok; q++) { const us = new Set(), mv = []; for (let j = 0; j < 20 && mv.length < T.n; j++) { const h = R() < .55, c = Math.floor(R() * (h ? 2 : 3)), k = Math.floor(R() * (h ? 3 : 2)), a = k * 3 + c, b = h ? a + 1 : a + 3; if (us.has(a) || us.has(b)) continue; us.add(a); us.add(b); mv.push([a, b, R() < .5 ? 1 : -1]); }
      const f = mv.map(m => m[0] + '-' + m[1]).sort().join(), mio = us.has(at.indexOf(target)); if (f === antes || mv.length < T.n || (T.demo || quieto >= 2) && !mio) continue; if (T.demo) { const c = at.indexOf(target), m = mv.find(m => m[0] === c || m[1] === c), f2 = de(m[0] === c ? m[1] : m[0])[1]; if (f2 === 0) continue; } // a la vista, ni el texto ni el vaso levantado de abajo tapan la bolita roja
 if (minima(at, mv) > 1.4) ok = { mv, f, mio }; }
    if (!ok) return null; antes = ok.f; if (ok.mio) { quieto = 0; mios += !T.demo; ev += !!T.ev; } else if (!T.demo) peor = Math.max(peor, ++quieto); pasos.push({ a: T.a, b: T.b, at: [...at], mv: ok.mv, mio: ok.mio, demo: T.demo }); for (const [a, b] of ok.mv) [at[a], at[b]] = [at[b], at[a]]; if (!T.demo) vis.add(at.indexOf(target)); }
  return { target, pasos, at, fin: de(at.indexOf(target)), mios, ev, peor, vis: vis.size, nota: mios * 3 + ev * 3 + vis.size * 4 - peor * 8 };
}
export function build(video = VIDEO, log = () => {}) {
  let t = 0; const beats = [], segs = video.fases.map((s, idx) => { const beat = 60 / s.bpm, g = { ...s, idx, beat, t, d: s.bars * 4 * beat }; for (let b = 0; b < s.bars * 4; b++) beats.push({ t: t + b * beat, d: beat, fase: s.fase, seg: idx, bar: b >> 2, b: b & 3, bars: s.bars, bpm: s.bpm, evento: !!s.evento }); t += g.d; return g; });
  const by = f => segs.find(s => s.fase === f), st = by('stop'), ev = segs.find(s => s.evento), bu = by('bucle'), tiempos = [], giros = [], cambios = [];
  for (const g of segs) { if (!g.n) continue; for (const [a, b] of g.giro || []) giros.push([g.t + a * g.beat, g.t + b * g.beat]); for (const [a, b] of g.cambio || []) cambios.push([g.t + a * g.beat, g.t + b * g.beat]); const p = g.paso || 1, n = Math.round((g.hasta || g.bars * 4) / p), en = (L, i) => (L || []).some(q => i >= q[0] - 1e-6 && i < q[1] - 1e-6); for (let i = 0; i < n; i++) if (!en(g.giro, i * p)) tiempos.push({ a: g.t + i * p * g.beat, b: g.t + (i + 1) * p * g.beat, n: en(g.cambio, i) ? 1 : g.n, demo: !!g.hasta, ev: !!g.evento }); }
  const P = { id: video.id, segs, beats, duration: t, bucleT: bu.t, revealEnd: bu.t, goT: segs[1].t, tapaT: segs[0].hasta * segs[0].beat, niveles: segs.filter(s => s.nivel).map(s => [s.t, s.nivel]), eventT: ev.t, stopT: st.t, stopD: st.d, guessT: by('guess').t, guessD: by('guess').d, revealT: by('reveal').t, giros, cambios };
  const V = []; segs.forEach((s, i) => V.push(s.v ?? (s.fase === 'reveal' ? 13 : 10))); const vel = t => { let v = V[0]; segs.forEach((s, i) => { if (i) v += (V[i] - V[i - 1]) * sm((t - s.t) / 1.2); }); return v; }; let D = 0; const dist = [0], N = Math.round(t * HZ); for (let k = 1; k <= N; k++) { D += (vel((k - 1) / HZ) + vel(k / HZ)) / 2 / HZ; dist.push(D); } const vueltas = Math.round(D / L), e = vueltas * L / D; dist.forEach((x, i) => dist[i] = +(x * e).toFixed(4)); for (let k = 1; k <= 8; k++) dist.push(vueltas * L + dist[k]); P.dist = dist; P.vueltas = vueltas;
  const pi = giros.length % 2, num = (b, [c, k]) => (pi ? (2 - k) * 3 + 2 - c : k * 3 + c) + 1 + 9 * b, usadas = []; // despues de un numero impar de medios giros la casilla queda opuesta
  P.tab = [0, 1].map(b => { let best; for (let k = 0; k < video.seeds; k++) { const s = simular(tiempos, video.seed * 10000 + b * 5000 + k); if (!s || s.fin + '' === '1,1' || s.peor > 2 || usadas.includes(num(0, s.fin)) || num(0, s.fin) === 1 || s.fin[0] !== (b ? 0 : 2) || s.fin[1] !== 2) continue; if (!best || s.nota > best.nota) best = s; } if (!best) throw new Error('ninguna coreografia'); usadas.push(num(0, best.fin)); const ruta = [best.fin]; { let [c, k] = best.fin; while (c !== 1 || k !== 1) { if (c !== 1) c = 1; else k = 1; ruta.push([c, k]); } } const s0 = P.bucleT + .4 + b * .12, cola = 4 * segs[0].beat; return { ...best, numero: Array.from({ length: 9 }, (_, v) => num(b, de(best.at.indexOf(v)))), salto: { a: s0, b: t - cola, ruta } }; });
  P.answer = P.tab.map((q, b) => num(b, q.fin)).join('-'); const [A, B] = P.answer.split('-'); log(`respuesta ${P.answer}`);
  P.cues = video.voz.map(v => { const g = segs[v.s], a = g.t + v.c * 4 * g.beat, f = x => x.replace('{#a}', A).replace('{#b}', B); return { a, b: Math.min(g.fase === 'mix' ? st.t : g.t + g.d, a + v.dura * 4 * g.beat), di: v.di.replace('{a}', NUM[A]).replace('{b}', NUM[B]), ve: v.ve.map(l => l.map(([x, k]) => [f(x), k])), z: v.z, vis: v.vis }; }); for (let i = 1; i < P.cues.length; i++) P.cues[i - 1].b = Math.min(P.cues[i - 1].b, P.cues[i].a - .02);
  return P;
}
/* ---------- lecturas puras sobre el plan ---------- */
export const distAt = (p, t) => { const u = cl(t * HZ, 0, p.dist.length - 1.001), i = Math.floor(u); return p.dist[i] + (p.dist[i + 1] - p.dist[i]) * (u - i); };
const memo = new WeakMap(); // paso vigente por busqueda binaria
export function vasosAt(q, t) { const S = q.pasos; let lo = -1, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].a <= t) lo = m; else hi = m - 1; } if (lo < 0) return posic([...Array(9).keys()], [], 0); const s = S[lo]; if (t < s.b) return posic(s.at, s.mv, sm((t - s.a) / (s.b - s.a) * 1.06 - .03)); if (!memo.has(s)) { const n = S[lo + 1]; memo.set(s, posic(n ? n.at : q.at, [], 0)); } return memo.get(s); }
const campana = (t, a, b, e) => sm((t - a) / e) * (1 - sm((t - b + e) / e));
export const abre = (p, t) => p.giros.reduce((m, [a, b]) => Math.max(m, campana(t, a - .06, b + .06, (b - a) * .3)), 0), cruza = (p, t) => p.cambios.reduce((m, [a, b]) => Math.max(m, campana(t, a, b, (b - a) * .32)), 0);
export function tabAt(p, b, t) { // lugar del tablero: x, y, z, angulo, inclinacion
  const s = b ? 1 : -1; let w = 0, x = 0, y = 0, z = s * (DZ + 1.25 * abre(p, t)), r = 0; for (const [a, c] of p.giros) { if (t < a) break; const u = (t - a) / (c - a); w += -s * Math.PI * sm((u - .1) / .8); y += .5 * campana(t, a, c, (c - a) * .3); }
  // al cambiar de lugar, el de atras va siempre mas alto y el de adelante mas bajo: ninguno tapa al otro
  p.cambios.forEach(([a, c], i) => { if (t < a) return; const g = Math.PI * sm((t - a) / (c - a)), S = Math.sin(g), C = Math.cos(g), q = z; if (t >= c) { z = -z; return; } x = (i % 2 ? 1 : -1) * Math.sign(q) * 3.32 * Math.max(0, S) ** .55; z = q * C; y = -Math.sign(z) * 1.27 * sm(S / .5) * sm(Math.abs(C) / .37); r = -x * .02; });
  return { x, y, z, w, r };
}
export const mundo = (T, x, z) => { const c = Math.cos(T.w), s = Math.sin(T.w); return [T.x + x * c + z * s, T.z - x * s + z * c]; };
export function alzaAt(p, b, i, t) { // cuanto se levanta cada vaso
  const q = p.tab[b], B0 = p.segs[0].beat, rt = p.revealT + b * .5, flota = .1 * Math.sin((t >= p.bucleT ? t - p.duration : t) * 2 * Math.PI / (4 * B0) + b); let y = 0;
  if (t < p.bucleT) { if (i === q.target) { const u = cl((t - p.tapaT - .05 * B0) / (.6 * B0)); y = (ALTO + flota) * (1 - u ** 2.6) + .5 * Math.sin(Math.PI * cl((t - p.tapaT + .55 * B0) / (.8 * B0))) * (1 - u); if (t >= rt) { const u = (t - rt) / .42; y = ALTO * (u >= 1 ? 1 : 1 + 2.7 * (cl(u) - 1) ** 3 + 1.7 * (cl(u) - 1) ** 2) + .1 * Math.sin((t - rt) * 2.6) * cl(u - 1); } } }
  else { const s = q.salto, casa = q.at[4]; if (i === q.target) y = (ALTO + .1 * Math.sin((t - rt) * 2.6)) * (1 - sm((t - s.a - .62) / .4)) + .8 * Math.sin(Math.PI * cl((t - s.a + .15) / .8)); if (i === casa) y = (ALTO + flota) * sm((t - s.b + .95) / .5) + .9 * Math.sin(Math.PI * cl((t - s.b + .8) / 1.1)); }
  return y;
}
export function bolaAt(p, b, t) { // [x, y, z, aplastado] en su tablero
  const q = p.tab[b], B0 = p.segs[0].beat, rt = p.revealT + b * .5, bote = (u, A) => { const f = Math.abs(Math.sin(Math.PI * u)); return [A * f, f < .22 ? 1 - f / .22 : 0]; };
  if (t < p.bucleT) { const v = vasosAt(q, t)[q.target]; let y = 0, a = 0; if (t < 5 * B0) [y, a] = bote(t / B0, t < 4 * B0 ? .75 : .45); else if (t > rt + .2) [y, a] = bote((t - rt - .2) / .42, 1.0 * cl((t - rt) * 1.5)); return [v[0], y, v[1], a]; }
  const s = q.salto, H = celda(...HOME); if (t >= s.b) { const [y, a] = bote((t - p.duration) / B0, .95); return [H[0], y, H[1], a]; }
  const n = s.ruta.length - 1, A0 = celda(...s.ruta[0]); if (t < s.a) { const u = (s.a - t) / .42; const [y, a] = bote(u, 1.0 * Math.min(1, u)); return [A0[0], y, A0[1], a]; }
  const u = (t - s.a) / (s.b - s.a) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i, A = celda(...s.ruta[i]), B = celda(...s.ruta[i + 1]), h0 = i ? VASO.h : 0, h1 = i < n - 1 ? VASO.h : 0, g = i === n - 1 && n > 1 ? .9 : i ? 1.5 : n === 1 ? 1.9 : 1.0;
  return [A[0] + (B[0] - A[0]) * f, h0 + (h1 - h0) * f + 4 * g * f * (1 - f), A[1] + (B[1] - A[1]) * f, f < .08 || f > .92 ? .7 : 0];
}
export function beatAt(p, t) { let lo = 0, hi = p.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (p.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = p.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }
