// Guion, coreografia y poses de "sigue el as": cartas que se mezclan solas en una mesa de poker que vuela por una ciudad.
// Lo usan la escena, el sonido y la revision de choques (check.mjs).
import { cierre } from '../../motor/comun/frases.mjs'; const ID = 'cartas-01';
export const AS = 1, ANILLO = [0, 1, 2, 4, 7, 6, 5, 3], CW = 2, CL = 2.8, CG = .18, RF = .5, GF = .14, LAR = 150; // ancho, largo y grosor de carta; ficha; largo de la ciudad que se repite
export const col = [-1, 0, 1, -1, 1, -1, 0, 1], fil = [-1, -1, -1, 0, 0, 1, 1, 1], INI = [0, 1, 2, 5, 6, 7, 3, 4];
export const FELT = [4.3, 6.0, 2.6], BORDE = .8; // medio ancho, medio largo y radio del pano; ancho del borde
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, lerp = (a, b, u) => a + (b - a) * u;
const Y = '#ffd84a', Rj = '#ff5a68', NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];

export const VIDEO = {
  id: ID, seeds: 6000, respuestas: [4, 5, 7, 8],
  // mezcla: [desde, hasta] en beats; paso: beats por cambio; n: parejas a la vez; pm: cuanto se mueve el as
  fases: [
    { fase: 'intro', bars: 2, bpm: 128, v: 13, nivel: 1, mezcla: [0, 4.5], paso: 1.5, n: 1, pm: 1, seis: 1 },
    { fase: 'show', bars: 1, bpm: 118, v: 14, mezcla: [.5, 4], paso: 1.1667, n: 1, pm: .75, seis: 1 },
    { fase: 'mix', bars: 4, bpm: 118, v: 15, mezcla: [0, 16], paso: 1, n: 1, pm: .72, seis: 1 },
    { fase: 'mix', bars: 4, bpm: 134, v: 18, nivel: 2, abre: 1, mezcla: [3, 16], paso: 1, n: 1, pm: .72 },
    { fase: 'mix', bars: 4, bpm: 142, v: 20, ruleta: [.5, 15.2], mezcla: [0, 15], paso: 1.5, n: 2, pm: .85 },
    { fase: 'mix', bars: 6, bpm: 166, v: 27, nivel: 3, evento: true, mezcla: [4, 23.5], paso: 1.5, n: 2, pm: .85 },
    { fase: 'stop', bars: 1, bpm: 120, v: 15 }, { fase: 'guess', bars: 2, bpm: 120, v: 13 }, { fase: 'reveal', bars: 3, bpm: 124, v: 13 },
    { fase: 'bucle', bars: 2, bpm: 124, v: 13, nivel: 1 },
  ],
  voz: [
    { s: 0, c: 0, di: '¿Puedes seguir el as de corazones hasta el final?', ve: [[['¿Puedes seguir']], [['el '], ['AS DE CORAZONES', Rj], ['?']]], z: 84, dura: 1.7 },
    { s: 1, c: 0, di: '', ve: [[['¡YA!', '#5dff8f']]], z: 150, dura: .45 },
    { s: 3, c: 0, di: '¡Llegan más cartas!', ve: [[['¡Llegan '], ['MÁS CARTAS', Y], ['!']]], z: 84, dura: 1.1 },
    { s: 4, c: 0, di: '¡La mesa gira como ruleta!', ve: [[['¡La mesa '], ['GIRA', Y], ['!']]], z: 92, dura: 1.2 },
    { s: 5, c: 0, di: '¡Oh, no! ¡Se fue la gravedad!', ve: [[['¡SIN GRAVEDAD!', '#ff9a4a']]], z: 100, dura: 1.8 },
    { s: 6, c: 0, di: '', ve: [[['¡ALTO!', Y]]], z: 140, dura: .9 },
    { s: 7, c: 0, di: '¿Dónde está? ¡Rápido, comenta tu número!', ve: [[['¿Dónde está el '], ['AS', Rj], ['?']], [['¡Comenta tu número!', Y]]], z: 76, dura: 2, vis: 'escribir' },
    { s: 8, c: 0, di: '¡Era el {n}!', ve: [[['¡Era el '], ['{#}', Y], ['!']]], z: 124, dura: .6 },
    { s: 8, c: .62, ...cierre(ID).reta, dura: 1.36, vis: 'compartir' },
    { s: 8, c: 2.0, ...cierre(ID).sigue, dura: 9, vis: 'seguir' },
    { s: 9, c: .6, ...cierre(ID).bucle, dura: 9, vis: 'escribir' },
    { s: 9, c: 1.68, di: '', ve: [[['']], [['y si no...', '#fff']]], z: 80, dura: 9 },
  ],
};

function mezclar(segs, semilla) {
  let s = semilla * 7919 % 2147483647 || 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, baraja = A => { const q = [...A]; for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } return q; };
  const C = [], at = [0, 1, 2, 6, 7, 3, 4, 5], lejos = (a, b) => { const d = Math.abs(ANILLO.indexOf(a) - ANILLO.indexOf(b)); return Math.min(d, 8 - d); }; let prev = [], quieto = 0, peor = 0, ultAs = ''; const vis = new Set(); let repes = 0, mios = 0;
  for (const g of segs) { if (!g.mezcla) continue; const n = Math.floor((g.mezcla[1] - g.mezcla[0]) / g.paso + .01), L0 = g.seis ? [0, 1, 2, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7], max = g.seis ? 4 : 3;
    for (let r = 0; r < n; r++) { let L, k = 0; const quiero = R() < g.pm; for (; k < 400; k++) { const q = baraja(L0); L = []; for (let i = 0; i < g.n; i++) L.push([q[2 * i], q[2 * i + 1]].sort((x, y) => x - y)); if (L.some(e => lejos(...e) > max) || L.some(e => prev.includes(e + ''))) continue; if (quiero !== L.some(e => e.some(i => at[i] === AS))) continue; break; }
      const t = g.t + (g.mezcla[0] + r * g.paso) * g.beat, d = .9 * g.paso * g.beat; let mio = null; L.forEach(([a, b], par) => { const m = at[a] === AS || at[b] === AS; if (m) mio = [a, b]; C.push({ t: +t.toFixed(4), d: +d.toFixed(4), a, b, ca: at[a], cb: at[b], par, mio: m }); }); L.forEach(([a, b]) => { [at[a], at[b]] = [at[b], at[a]]; }); prev = L.map(String);
      if (mio) { mios++; quieto = 0; if (mio + '' === ultAs) repes++; ultAs = mio + ''; if (g.idx > 0) vis.add(at.indexOf(AS)); } else if (g.idx > 0) peor = Math.max(peor, ++quieto); } }
  return { C, at, num: at.indexOf(AS) + 1, peor, vis: vis.size, repes, mios, nota: vis.size * 5 + mios - peor * 6 - repes * 4 };
}
export function build(video = VIDEO, log = () => {}) {
  let t = 0; const beats = [], segs = video.fases.map((s, idx) => { const beat = 60 / s.bpm, g = { ...s, idx, beat, t, d: s.bars * 4 * beat }; for (let b = 0; b < s.bars * 4; b++) beats.push({ t: t + b * beat, d: beat, fase: s.fase, seg: idx, bar: b >> 2, b: b & 3, bars: s.bars, bpm: s.bpm, evento: !!s.evento }); t += g.d; return g; });
  const by = f => segs.find(s => s.fase === f), ev = segs.find(s => s.evento), ab = segs.find(s => s.abre), ru = segs.find(s => s.ruleta), bu = by('bucle');
  let m = null, ok = 0; for (let k = 1; k <= video.seeds; k++) { const q = mezclar(segs, k); if (!video.respuestas.includes(q.num) || q.peor > 2) continue; ok++; if (!m || q.nota > m.nota) m = { ...q, semilla: k }; } if (!m) throw new Error('ninguna mezcla cumple'); log(`mezclas validas ${ok}/${video.seeds}, elegida ${m.semilla}`);
  // regreso: el as vuelve a su lugar de salida, las dos cartas extra se van y las filas se juntan
  const C = [...m.C], at = [...m.at], S = m.num - 1, casa = INI[AS]; C.push({ t: bu.t + 1, d: .95, a: S, b: casa, ca: AS, cb: at[casa], par: 0, mio: true, regreso: true }); [at[S], at[casa]] = [at[casa], AS];
  const cues = video.voz.map(v => { const g = segs[v.s], a = g.t + v.c * 4 * g.beat; return { a, b: Math.min(g.fase === 'mix' ? by('stop').t : g.t + g.d, a + v.dura * 4 * g.beat), di: v.di.replace('{n}', NUM[m.num]), ve: v.ve.map(l => l.map(([x, k]) => [x.replace('{#}', m.num), k])), z: v.z, vis: v.vis }; });
  // recorrido: numero entero de vueltas de la ciudad, para que el final empalme con el comienzo
  const HZ = 120, V = segs.map(s => s.v), vel = x => { let v = V[0]; segs.forEach((s, i) => { if (i) v += (V[i] - V[i - 1]) * sm((x - s.t) / 1.2); }); return v; }; let D = 0; const dist = [0], N = Math.round(t * HZ); for (let k = 1; k <= N; k++) { D += (vel((k - 1) / HZ) + vel(k / HZ)) / 2 / HZ; dist.push(D); } const vueltas = Math.round(D / LAR), e = vueltas * LAR / D; dist.forEach((x, i) => dist[i] = +(x * e).toFixed(4)); for (let k = 1; k <= 8; k++) dist.push(vueltas * LAR + dist[k]);
  return { id: video.id, duration: t, segs, beats, C, dist, vueltas, HZ, answer: m.num, num: m.num, target: AS, tapa: segs[0].t + 5.2 * segs[0].beat, ya: segs[1].t, goT: segs[1].t, niveles: segs.filter(s => s.nivel).map(s => [s.t, s.nivel]), abre: ab.t, ruleta: ru.ruleta.map(b => ru.t + b * ru.beat), evento: ev.t, eventT: ev.t, giros: 2, alto: by('stop').t, stopT: by('stop').t, stopD: by('stop').d, pregunta: by('guess').t, guessT: by('guess').t, respuesta: by('reveal').t, revealT: by('reveal').t, bucleT: bu.t, cierra: bu.t + 1.95, cues, resumen: { peor: m.peor, vis: m.vis, mios: m.mios, repes: m.repes, total: m.C.length } };
}

/* ---------- lecturas puras ---------- */
export const distAt = (P, t) => { const u = cl(t * P.HZ, 0, P.dist.length - 1.001), i = Math.floor(u); return P.dist[i] + (P.dist[i + 1] - P.dist[i]) * (u - i); };
export function beatAt(P, t) { let lo = 0, hi = P.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (P.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = P.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }
export const vuelo = (P, t) => sm((t - P.evento - .3) / .9) * (1 - sm((t - P.alto) / .85));
const parejo = (u, r) => { u = cl(u); return (u < r ? u * u / (2 * r) : u > 1 - r ? 1 - r - (1 - u) * (1 - u) / (2 * r) : u - r / 2) / (1 - r); }; // arranca y frena suave
const giro = (P, t) => 2 * Math.PI * P.giros * parejo((t - P.evento - .75) / (P.alto + .12 - P.evento - .75), .12);
export const ruletaAt = (P, t) => -2 * Math.PI * parejo((t - P.ruleta[0]) / (P.ruleta[1] - P.ruleta[0]), .2) * (t < P.ruleta[1] ? 1 : 0);
export function lugar(P, i, t) { // centro de la carta en reposo en el lugar i
  const e = sm((t - P.abre) / .6) * (1 - sm((t - P.cierra - .4) / .7)), p = [col[i] * 2.55, CG / 2 + .01, fil[i] * lerp(1.6, 3.15, e)]; if (i === 3 || i === 4) { const u = sm((t - P.abre - .15) / .85) * (1 - sm((t - P.cierra) / .8)); p[0] += col[i] * 9 * (1 - u); p[1] += 3 * Math.sqrt(1 - u); }
  const k = vuelo(P, t); if (k > 0) { const a = -Math.PI * .75 + ANILLO.indexOf(i) * Math.PI / 4 + giro(P, t), q = [Math.cos(a) * 3.95, 1.75 + .12 * Math.sin(a * 2 + t * 1.5), Math.sin(a) * 4.95]; for (let j = 0; j < 3; j++) p[j] = lerp(p[j], q[j], k); if (ANILLO.indexOf(i) % 2) p[1] += .8 * Math.sin(Math.PI * k); } return p; }
export function pose(P, i, t) { // { p, flip (0 cara arriba, 1 tapada), ix, iz (inclinacion), s: lugar que ocupa }
  let s = INI[i], p = lugar(P, s, t), ix = 0, iz = 0;
  for (const c of P.C) { if (t < c.t) break; const soy = c.ca === i ? 0 : c.cb === i ? 1 : -1; if (soy < 0) continue; s = soy ? c.a : c.b; const A = lugar(P, soy ? c.b : c.a, t), B = lugar(P, s, t), w = cl((t - c.t) / c.d), u = sm((w - .1) / .8), arriba = c.t < P.tapa || c.regreso ? i === AS : !soy, capa = (arriba ? 1.02 : .5) + c.par * 1.04, alza = sm(w / .24) * (1 - sm((w - .76) / .24)); p = A.map((x, j) => lerp(x, B[j], u)); p[1] += capa * alza; const v = Math.sin(Math.PI * cl((w - .1) / .8)); iz = -.05 * v * Math.sign(B[0] - A[0]) * Math.min(1, Math.abs(B[0] - A[0]) / 2); ix = .035 * v * Math.sign(B[2] - A[2]) * Math.min(1, Math.abs(B[2] - A[2]) / 3); }
  let f; if (i === AS) f = sm((t - P.tapa) / .5) * (1 - sm((t - P.respuesta) / .5)); else { const r = P.respuesta + .85 + s * .07; f = 1 - sm((t - r) / .45); if (t > P.bucleT) f = sm((t - P.bucleT - .08 - s * .05) / .45); }
  const v = f > 0 && f < 1 ? Math.min(1, Math.sin(Math.PI * f) * 1.6) : 0; p[1] += v * 1.2; if (i === AS && t > P.respuesta) p[1] += .45 * sm((t - P.respuesta) / .5) * (1 - sm((t - P.bucleT - .5) / .4)); return { p, flip: f, ix, iz, s, ver: !((s === 3 || s === 4) && (t < P.abre + .1 || t > P.cierra + .82)) }; }
// fichas: pilas en la punta del pano; en el extremo suben, se abren y flotan alrededor
export const PILAS = [[-1.25, -5.3, 3], [0, -5.38, 4], [1.25, -5.3, 3]], FICHAS = PILAS.flatMap(([x, z, n], k) => [...Array(n)].map((_, j) => ({ x, z, j, k, n })));
export function ficha(P, f, t) { const q = PILAS.slice(0, f.k).reduce((a, e) => a + e[2], 0) + f.j, w = sm((t - P.evento + .1 - .03 * (f.n - 1 - f.j)) / .85) * (1 - sm((t - P.alto - .45 - .05 * f.j) / 1)), y0 = GF / 2 + .01 + f.j * (GF + .012), u = sm(w * 1.8), v = sm((w - .45) / .55), h = [lerp(-4.9, 4.9, q / 9), 1.35 + f.j * .8 + .08 * Math.sin(t * 1.3 + q), -7.7];
  return { p: [lerp(f.x, h[0], v), lerp(y0, h[1], u), lerp(f.z, h[2], v)], rx: v * (.5 * Math.sin(t * .9 + q * 2) + .5), rz: v * .6 * Math.sin(t * .7 + q) }; }
