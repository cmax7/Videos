// Copia de `cinco` (version 2) con el comienzo de la primera bolita: la pregunta de `vasos` y despues los niveles. Todo lo demas es identico, a proposito.
// La bolita de siempre, ahora con CINCO niveles: la misma mesa, los mismos vasos y las flechas de `vasos` (el que mejor funciono). Copia de `bolita`, sin saltos.
// Cada nivel suma una dificultad y el quinto las junta todas. Los vasos nunca se levantan durante la mezcla: lo que se ve es exactamente lo que pasa.
const ID = 'cinco2-01';
export const HZ = 120, S = 2.2, VASO = { r: .7, h: 1.5 }, BOLA = .46, ALTO = 2.45, L = 180, HOME = [1, 1]; // HOME: columna, fila de la bolita al empezar
const Y_ = '#ffd84a', N_ = ['BOLITA', '#ff7a4d'], E_ = '#ff6a5a';

export const NC = ['', '#5dff8f', '#4fd8ff', '#ffd23a', '#ff9a3a', '#ff4438'];   // color de cada nivel
export const VIDEO = {
  id: ID, seed: 1.59, seeds: 70, // se buscaron 6000 (seed: 1): la elegida es la 5965
  titulo: '¿Puedes seguir la bolita hasta el final?', respuestas: [7],
  fases: [
    { fase: 'intro', bars: 3, bpm: 129, env: 'noche', v: 12, nivel: 1, paso: 1, n: 2, hasta: 9 },
    { fase: 'show', bars: .5, bpm: 124, env: 'noche', v: 14, paso: 1, n: 1 },
    { fase: 'mix', bars: 2.5, bpm: 122, env: 'noche', v: 16, paso: 1, n: 2 },
    { fase: 'mix', bars: 3, bpm: 132, env: 'tarde', v: 20, nivel: 2, paso: 1, n: 3, fila: [3, .2, 3.6] },
    { fase: 'mix', bars: 3.5, bpm: 140, env: 'dia', v: 23, nivel: 3, paso: 1, n: 4, gira: [.5, 12.8, 1] },
    { fase: 'mix', bars: 4, bpm: 152, env: 'apagon', v: 26, nivel: 4, paso: 1, n: 5, evento: true },
    { fase: 'mix', bars: 5, bpm: 158, env: 'final', v: 28, nivel: 5, paso: 1, n: 5, fila: [0, .2, 3.6], gira: [4.6, 18.2, -1], evento: true },
    { fase: 'stop', bars: 1, bpm: 150 }, { fase: 'guess', bars: 1.5, bpm: 120 }, { fase: 'reveal', bars: 3, bpm: 124 },
    { fase: 'bucle', bars: 2, bpm: 132, env: 'noche', v: 12, nivel: 1 }, // la bolita vuelve saltando a su lugar: el ultimo cuadro es igual al primero
  ],
  // gira: [desde, hasta, sentido] en pulsos: la mesa da una vuelta entera MIENTRAS los vasos se cruzan (v2: antes giraba con los vasos quietos y no costaba nada)
  // s: fase; vs: segundo dentro de la fase en que suena w (voces/Achird/cinco2-<w>.wav); dura: segundos del texto en pantalla
  voz: [
    { s: 0, vs: .03, w: 'inicio', di: '¿Puedes seguir la bolita hasta el final?', ve: [[['¿Puedes seguir la']], [N_, [' hasta el final?']]], z: 80, dura: 1.85 },
    { s: 0, vs: 1.98, w: 'niveles', di: 'Son cinco niveles, y cada uno cuesta más.', ve: [[['Son '], ['5 NIVELES', Y_], [',']], [['y cada uno '], ['CUESTA MÁS', E_]]], z: 80, dura: 2.75 },
    { s: 0, vs: 4.86, w: 'listo', di: 'Listo...', ve: [[['Listo...']]], z: 110, dura: .6 },
    { s: 1, vs: 0, w: 'ya', di: '¡Ya!', ve: [[['¡YA!', '#5dff8f']]], z: 150, dura: .8 },
    { s: 1, vs: .82, w: 'nivel1', di: '¡Nivel uno!', ve: [[['¡NIVEL '], ['1', NC[1]], ['!']]], z: 130, dura: 1.02 },
    { s: 3, vs: .06, w: 'nivel2', di: '¡Nivel dos, llegan más!', ve: [[['¡NIVEL '], ['2', NC[2]], ['!']], [['llegan más']]], z: 118, dura: 1.6 },
    { s: 4, vs: .06, w: 'nivel3', di: '¡Nivel tres, todo gira!', ve: [[['¡NIVEL '], ['3', NC[3]], ['!']], [['todo gira']]], z: 118, dura: 1.6 },
    { s: 4, vs: 4.55, w: 'tienes', di: '¿Todavía la tienes?', ve: [[['¿Todavía la tienes?']]], z: 80, dura: 1.25 },
    { s: 5, vs: .34, w: 'nivel4', di: '¡Nivel cuatro, a oscuras!', ve: [[['¡NIVEL '], ['4', NC[4]], ['!']], [['a oscuras']]], z: 118, dura: 1.7 },
    { s: 6, vs: .1, w: 'nivel5', di: '¡Nivel cinco, todo junto!', ve: [[['¡NIVEL '], ['5', NC[5]], ['!']], [['todo junto']]], z: 118, dura: 1.7 },
    { s: 7, vs: .02, w: 'alto', di: '¡Quietos!', ve: [[['¡QUIETOS!', Y_]]], z: 130, dura: .8 },
    { s: 7, vs: .9, w: 'donde', di: '¿Dónde está? ¡Comenta tu número!', ve: [[['¿Dónde está?']], [['¡Comenta', Y_], [' tu número!']]], z: 84, dura: 3.6 },
    { s: 9, vs: .04, w: 'era', di: '¡Estaba en el {n}!', ve: [[['¡Estaba en el '], ['{#}', Y_], ['!']]], z: 104, dura: 1.15 },
    { s: 9, vs: 1.32, w: 'perdiste', di: 'Comenta la verdad: ¿en qué nivel la perdiste?', ve: [[['Comenta', Y_], [' la verdad:']], [['¿en qué '], ['nivel', Y_], [' la perdiste?']]], z: 70, dura: 2.1, vis: 'escribir', texto: 'La perdí en el 4...' },
    { s: 9, vs: 3.45, w: 'manda', di: 'Mándaselo a un amigo, a ver quién llega más lejos.', ve: [[['Mándaselo', Y_], [' a un amigo,']], [['a ver quién llega más lejos']]], z: 66, dura: 2.5, vis: 'compartir', texto: 'todo' },
    { s: 9, vs: 6.0, w: 'sigue', di: '¡Sígueme si te atreves con el nivel seis!', ve: [[['Sígueme', Y_], [' si te atreves']], [['con el '], ['NIVEL 6', E_]]], z: 80, dura: 3.1, vis: 'seguir' },
  ],
};
const NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco2', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
export const celda = (c, k) => [(c - 1) * S, (k - 1.5) * S];

/* ---------- movimientos ---------- */
// cada movimiento es una lista de [vaso, funcion(u) -> [x, z], celda final]
const cambio = (at, a, b, dir) => { const A = celda(...a), B = celda(...b), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h = [(A[0] - B[0]) / 2, (A[1] - B[1]) / 2], p = [-h[1] * .78, h[0] * .78]; const f = s => u => { const w = Math.PI * u; return [m[0] + s * (h[0] * Math.cos(w) + dir * p[0] * Math.sin(w)), m[1] + s * (h[1] * Math.cos(w) + dir * p[1] * Math.sin(w))]; }; return [[at[a[1]][a[0]], f(1), b], [at[b[1]][b[0]], f(-1), a]]; };
const rueda = (at, c, k, dir) => { const q = [[c, k], [c + 1, k], [c + 1, k + 1], [c, k + 1]], m = [celda(c, k)[0] + S / 2, celda(c, k)[1] + S / 2]; return q.map((e, i) => { const A = celda(...e), x = A[0] - m[0], z = A[1] - m[1]; return [at[e[1]][e[0]], u => { const w = dir * Math.PI / 2 * u; return [m[0] + x * Math.cos(w) - z * Math.sin(w), m[1] + x * Math.sin(w) + z * Math.cos(w)]; }, q[(i + dir + 4) % 4]]; }); };
const anillo = (at, k0, k1, dir) => { const q = [[0, k0], [1, k0], [2, k0]]; for (let k = k0 + 1; k <= k1; k++) q.push([2, k]); q.push([1, k1], [0, k1]); for (let k = k1 - 1; k > k0; k--) q.push([0, k]); const n = q.length; return q.map((e, i) => { const f = q[(i + dir + n) % n], A = celda(...e), B = celda(...f); return [at[e[1]][e[0]], u => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u], f]; }); };

const paseoOk = m => m && [.15, .3, .5, .7, .85].every(u => { const [x, z] = m[1](u); return Math.abs(x) < S + .5 && z > celda(0, 1)[1] - .1; });
function simular(P, seed, completo) {
  const R = rng(seed), at = [null, [0, 1, 2], [3, 4, 5], null], brincos = []; let target = at[HOME[1]][HOME[0]]; const pasos = []; let k0 = 1, k1 = 2, mios = 0, largos = 0, miosEv = 0, ultimo = '', quieto = 0, peor = 0; const visitas = new Set(), paseo = new Set();
  const nueva = { 3: [6, 7, 8], 0: [9, 10, 11] };
  for (const g of P.segs) {
    if (!g.paso) continue; const demo = !!g.hasta, fin = g.t + (g.hasta ? g.hasta * g.beat : g.d), B = g.beat, giros = (g.giro || []).map(q => ({ a: g.t + q[0] * B, b: g.t + q[1] * B })); const br = (g.salta || []).map(([q, ty, d]) => ({ t: g.t + q * B, ty, d: d * B })); let t = g.t, llega = g.fila && g.t + 4 * B;
    while (t < fin - .3 * B) {
      if (llega && t >= llega - 1e-6) { at[g.fila[0]] = nueva[g.fila[0]]; k0 = Math.min(k0, g.fila[0]); k1 = Math.max(k1, g.fila[0]); llega = 0; }
      const sa = br.find(q => !q.ok && t >= q.t - 1e-6);
      if (sa && demo) { sa.ok = 1; let A; for (let k = k0; k <= k1; k++) at[k].forEach((v, c) => { if (v === target) A = [c, k]; }); const op = []; for (let k = k0; k <= k1; k++) for (let c = 0; c < 3; c++) { const x = Math.abs(c - A[0]), z = Math.abs(k - A[1]); if (z === 0 && x === sa.ty) op.push([c, k]); } if (!op.length) return null; const E = op[Math.floor(R() * op.length)], al = at[E[1]][E[0]], lejos = Math.max(Math.abs(E[0] - A[0]), Math.abs(E[1] - A[1])) === 2;
        brincos.push({ a: t, b: t + sa.d, de: target, al, A, B: E, H: lejos ? 2.25 : sa.ty === 2 ? 1.5 : 1.15, demo }); pasos.push({ tipo: 'brinco', a: t, b: t + sa.d, m: [] }); if (lejos) largos++; target = al; t += sa.d; ultimo = ''; quieto = 0; continue; }
      const giro = giros.find(q => t >= q.a - .51 * B && t < q.b - 1e-6);
      if (giro) { pasos.push({ tipo: 'giro', a: giro.a, b: giro.b, zc: (celda(0, k0)[1] + celda(0, k1)[1]) / 2, m: at.flatMap((f, k) => f ? f.map((v, c) => [v, [c, k], [2 - c, k0 + k1 - k]]) : []) }); const c = at.map(f => f && [...f]); for (let k = k0; k <= k1; k++) for (let x = 0; x < 3; x++) at[k0 + k1 - k][2 - x] = c[k][x]; t = giro.b; ultimo = ''; continue; }
      let d = sa ? sa.d : Math.min(g.paso * B, fin - t); const sig = Math.min(...giros.filter(q => q.a > t + 1e-6).map(q => q.a), ...br.filter(q => !q.ok && q !== sa).map(q => q.t), llega || 1e9); if (!sa && t + d > sig - .5 * B) d = sig - t; if (!sa && fin - t - d < .3 * B) d = fin - t; if (demo && d < .7 * B) { pasos.push({ tipo: 'brinco', a: t, b: t + d, m: [] }); t += d; continue; }
      let ok = null; for (let intento = 0; intento < 40 && !ok; intento++) {
        const libre = new Set(); for (let k = k0; k <= k1; k++) for (let c = 0; c < 3; c++) libre.add(c + ',' + k); const usa = cs => cs.every(e => libre.has(e + '')) && (cs.forEach(e => libre.delete(e + '')), true), mv = []; let cruce = null; const amagos = [];
        if (sa) { // la bolita se pasa al vaso con el que se cruza: siempre uno de adelante o de atras, para que en el cruce queden lado a lado
          let A; for (let k = k0; k <= k1; k++) at[k].forEach((v, c) => { if (v === target) A = [c, k]; }); const op = [-1, 1].map(q => [A[0], A[1] + q]).filter(e => e[1] >= k0 && e[1] <= k1), E = op[Math.floor(R() * op.length)]; usa([A, E]); mv.push(cambio(at, A, E, R() < .5 ? 1 : -1)); cruce = { al: at[E[1]][E[0]], A, B: E };
          for (let q = 0; q < 30 && amagos.length < sa.ty; q++) { const c = Math.floor(R() * 3), k = k0 + Math.floor(R() * (k1 - k0)); if (usa([[c, k], [c, k + 1]])) { amagos.push(at[k][c], at[k + 1][c]); mv.push(cambio(at, [c, k], [c, k + 1], R() < .5 ? 1 : -1)); } } }
        if (!sa && k1 - k0 >= 2 && R() < (g.evento ? .2 : .16)) { const a = k1 - k0 === 3 && R() < .5 ? k0 + (R() < .5 ? 0 : 1) : k0, b = k1 - k0 === 3 && a === k0 && R() < .5 ? k1 : a + 2; mv.push(anillo(at, a, b, R() < .5 ? 1 : -1)); }
        else for (let q = 0; q < 26 && mv.length < g.n; q++) {
          if (R() < .28) { const c = Math.floor(R() * 2), k = k0 + Math.floor(R() * (k1 - k0)), cs = [[c, k], [c + 1, k], [c + 1, k + 1], [c, k + 1]]; if (usa(cs)) mv.push(rueda(at, c, k, R() < .5 ? 1 : -1)); }
          else { const h = R() < .55, c = Math.floor(R() * (h ? 2 : 3)), k = k0 + Math.floor(R() * (k1 - k0 + (h ? 1 : 0))), b = h ? [c + 1, k] : [c, k + 1]; if (usa([[c, k], b])) mv.push(cambio(at, [c, k], b, R() < .5 ? 1 : -1)); }
        }
        const M = mv.flat(), mov = new Set(M.map(m => m[0])), fijos = []; for (let k = k0; k <= k1; k++) at[k].forEach((v, c) => { if (!mov.has(v)) fijos.push(celda(c, k)); });
        const firma = M.map(m => m[0]).sort().join(); if (firma === ultimo || demo && !paseoOk(M.find(m => m[0] === target))) continue; // en la presentacion la bolita viaja siempre y por dentro del tablero
        let bien = true; for (let u = .05; u < 1 && bien; u += .05) { const p = M.map(m => m[1](u)); for (let i = 0; i < p.length && bien; i++) { for (const f of fijos) if (Math.hypot(p[i][0] - f[0], p[i][1] - f[1]) < 2 * VASO.r + .05) bien = false; for (let j = i + 1; j < p.length; j++) if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < 2 * VASO.r + .05) bien = false; } }
        if (bien) ok = { M, firma, cruce, amagos };
      }
      if (!ok) return null; ultimo = ok.firma; const mio = ok.M.find(m => m[0] === target); if (demo) { if (mio) paseo.add(mio[2] + ''); } else if (mio) { mios++; if (g.evento) miosEv++; quieto = 0; visitas.add(mio[2] + ''); } else { quieto++; peor = Math.max(peor, quieto); }
      pasos.push({ tipo: 'mezcla', a: t, b: t + d, m: ok.M, mio: !!mio }); for (const [v, , e] of ok.M) at[e[1]][e[0]] = v;
      if (sa) { sa.ok = 1; brincos.push({ a: t, b: t + d, de: target, al: ok.cruce.al, A: ok.cruce.A, B: ok.cruce.B, H: .22, demo: false, amagos: ok.amagos }); target = ok.cruce.al; } t += d;
    }
  }
  let fin; at.forEach((f, k) => f.forEach((v, c) => { if (v === target) fin = [c, k]; })); const answer = fin[1] * 3 + fin[0] + 1, total = pasos.filter(p => p.tipo === 'mezcla').length;
  const porNivel = P.segs.filter(g => g.fase === 'mix').map(g => { const q = pasos.filter(x => x.tipo === 'mezcla' && x.a >= g.t - 1e-6 && x.a < g.t + g.d - 1e-6); return q.filter(x => x.mio).length / g.d; }), sube = porNivel.every((v, i) => !i || v >= porNivel[i - 1] - .02);
  const r = { sube, porNivel, target, largos, fin, answer, mios, miosEv, total, peor, visitas: visitas.size, paseo: paseo.size, nota: paseo.size * 6 + mios * 3 + miosEv * 2 + visitas.size * 4 - peor * 9 + new Set(brincos.filter(q => !q.demo).map(q => q.A[0])).size * 9 };
  if (!completo) return r;
  // trayectorias muestreadas [x, z, y]
  const n = 12, T = [...Array(n)].map(() => []), pos = [...Array(n)], N = Math.ceil(P.duration * HZ) + 8; [0, 1, 2].forEach(c => { pos[c] = [c, 1]; pos[c + 3] = [c, 2]; pos[c + 6] = [c, 3]; pos[c + 9] = [c, 0]; }); let ip = 0;
  for (let k = 0; k < N; k++) {
    const t = k / HZ; while (ip < pasos.length && t >= pasos[ip].b) { for (const m of pasos[ip].m) pos[m[0]] = m[2]; ip++; } const p = pasos[ip], act = p && t >= p.a, x = pos.map(e => celda(...e));
    if (act && p.tipo === 'giro') { const w = Math.PI * sm((t - p.a) / (p.b - p.a)); for (const [v] of p.m) { const q = x[v], z = q[1] - p.zc; x[v] = [q[0] * Math.cos(w) - z * Math.sin(w), p.zc + q[0] * Math.sin(w) + z * Math.cos(w)]; } }
    else if (act) { const u = sm((t - p.a) / (p.b - p.a) * 1.06 - .03); for (const [v, f] of p.m) x[v] = f(u); }
    { const [w, zc] = giroAt(P, t); if (w) x.forEach((q, i) => { const z = q[1] - zc; x[i] = [q[0] * Math.cos(w) - z * Math.sin(w), zc + q[0] * Math.sin(w) + z * Math.cos(w)]; }); }
    x.forEach((q, i) => { const o = P.filaOff(pos[i][1], t); T[i].push([+q[0].toFixed(4), +(q[1] + o[1]).toFixed(4), +o[0].toFixed(4)]); });
  }
  const numero = pos.map(e => e[1] * 3 + e[0] + 1); return { ...r, T, pos, numero, brincos, pasos: pasos.map(({ tipo, a, b, zc, mio, m }) => ({ tipo, a, b, zc, mio, n: m.length, x: m.reduce((q, e) => q + celda(...e[2])[0], 0) / m.length })) };
}

export function build(video = VIDEO, log = () => {}) {
  let t = 0; const beats = [], segs = video.fases.map((s, idx) => { const beat = 60 / s.bpm, g = { ...s, idx, beat, t, d: s.bars * 4 * beat }; for (let b = 0; b < s.bars * 4 - 1e-6; b++) beats.push({ t: t + b * beat, d: beat, fase: s.fase, seg: idx, bar: b >> 2, b: b & 3, bars: s.bars, bpm: s.bpm, evento: !!s.evento }); t += g.d; return g; });
  const by = f => segs.find(s => s.fase === f), mix = segs.filter(s => s.fase === 'mix'), st = by('stop'), ev = segs.find(s => s.evento), bu = by('bucle');
  const filas = segs.filter(s => s.fila).map(s => ({ k: s.fila[0], a: s.t + s.fila[1] * s.beat, b: s.t + s.fila[2] * s.beat }));
  const P = { id: video.id, segs, beats, duration: t, revealEnd: bu.t, bucleT: bu.t, goT: segs[1].t, tapaT: segs[0].hasta * segs[0].beat, niveles: segs.filter(s => s.nivel).map(s => [s.t, s.nivel]), drain: mix[0].t, eventT: ev.t, finalT: segs.findLast(s => s.evento).t, stopT: st.t, stopD: st.d, guessT: by('guess').t, guessD: by('guess').d, revealT: by('reveal').t, filas };
  P.giros = segs.filter(s => s.gira).map(s => { const k0 = filas.some(f => f.k === 0 && f.a <= s.t + s.gira[0] * s.beat) ? 0 : 1; return { a: s.t + s.gira[0] * s.beat, b: s.t + s.gira[1] * s.beat, dir: s.gira[2], zc: (celda(0, k0)[1] + celda(0, 3)[1]) / 2 }; });
  P.filaOff = (k, t) => filaOff(P, k, t);
  // velocidad del viaje: vuelve a la inicial y recorre un numero entero de vueltas del decorado
  const V = segs.map((s, i) => s.v ?? (s.fase === 'reveal' ? 13 : 10)), vel = t => { let v = V[0]; segs.forEach((s, i) => { if (i) v += (V[i] - V[i - 1]) * sm((t - s.t) / 1.2); }); return v; }; let D = 0; const dist = [0], N = Math.round(t * HZ); for (let k = 1; k <= N; k++) { D += (vel((k - 1) / HZ) + vel(k / HZ)) / 2 / HZ; dist.push(D); } const vueltas = Math.round(D / L), e = vueltas * L / D; dist.forEach((x, i) => dist[i] = +(x * e).toFixed(4)); for (let k = 1; k <= 8; k++) dist.push(vueltas * L + dist[k]);
  let best = null, ok = 0; for (let k = 0; k < video.seeds; k++) { const s = simular(P, video.seed * 10000 + k); if (!s) continue; ok++; if (video.respuestas && !video.respuestas.includes(s.answer) || !s.sube || s.paseo < 2 || [1, 3].includes(s.answer) || s.fin + '' === HOME + '' || s.peor > 2 || Math.abs(s.fin[0] - HOME[0]) + (s.fin[1] === 0 || s.fin[1] === 3 ? 1 : 0) + ([2, 3].includes(s.fin[1]) ? 1 : 0) < 2) continue; // la vuelta merece al menos dos saltos
    if (!best || s.nota > best.nota) best = { ...s, semilla: k }; }
  if (!best) throw new Error('ninguna coreografia limpia'); log(`coreografias limpias ${ok}/${video.seeds}, elegida ${best.semilla}`); const F = simular(P, video.seed * 10000 + best.semilla, true);
  // regreso de la bolita: salta de vaso en vaso hasta su lugar
  const ruta = [F.fin]; { let [c, k] = F.fin; while (c !== HOME[0] || k !== HOME[1]) { if (k === 0) k = 1; else if (k === 3) k = 2; else if (c !== HOME[0]) c += Math.sign(HOME[0] - c); else k += Math.sign(HOME[1] - k); ruta.push([c, k]); } }
  const b0 = segs[0].beat, salto = { a: P.bucleT + .4, b: t - 4 * b0, ruta };
  const cues = video.voz.map(v => { const g = segs[v.s], a = g.t + v.vs; return { a: a < .1 ? 0 : a, va: a, w: v.w, texto: v.texto, b: a + v.dura, di: v.di.replace('{n}', NUM[F.answer]), ve: v.ve.map(l => l.map(([x, k]) => [x.replace('{#}', F.answer), k])), z: v.z, vis: v.vis }; });
  const { filaOff: _, ...datos } = P; return { ...datos, dist, vueltas, target: F.target, fin: F.fin, answer: F.answer, numero: F.numero, pos: F.pos, T: F.T, brincos: F.brincos, pasos: F.pasos, salto, cues, resumen: { mios: F.mios, miosEv: F.miosEv, total: F.total, peor: F.peor, visitas: F.visitas } };
}
// Lecturas puras sobre el plan
export function filaOff(p, k, t) { // [y, z] de una fila de bloques que llega o se va
  const f = p.filas.find(q => q.k === k); if (!f) return [0, 0]; const s = k ? 1 : -1; let u = cl((t - f.a) / (f.b - f.a)), q = 1 - (1 - u) ** 3; if (t >= p.bucleT) q = 1 - cl((t - p.bucleT - 1.35 - (k ? 0 : .12)) / 1.1) ** 2;
  return [(1 - q) * (k ? -13 : -17), s * (1 - q) * (k ? 9 : 14) + (t < p.bucleT && u > .8 ? 0 : 0)];
}
const en = (A, t) => { const u = cl(t * HZ, 0, A.length - 1.001), i = Math.floor(u); return [i, u - i]; };
export const distAt = (p, t) => { const [i, f] = en(p.dist, t); return p.dist[i] + (p.dist[i + 1] - p.dist[i]) * f; };
export const vasoAt = (p, i, t) => { const A = p.T[i], [k, f] = en(A, t); return A[k].map((x, q) => x + (A[k + 1][q] - x) * f); };
const vuelta = (u, r = .16) => { u = cl(u); const v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) ** 2 / (2 * r) : v * (u - r / 2); };   // parte y frena suave, y entre medio gira parejo
export const giroAt = (p, t) => { const g = p.giros.find(q => t > q.a && t < q.b); return g ? [g.dir * 2 * Math.PI * vuelta((t - g.a) / (g.b - g.a)), g.zc] : [0, 0]; };
export const homeCup = p => p.pos.findIndex(e => e[0] === HOME[0] && e[1] === HOME[1]);
// el vaso que tiene la bolita en ese segundo, y el salto en curso
export const dueno = (p, t) => { let v = p.brincos[0]?.de ?? p.target; for (const q of p.brincos) if (t >= (q.a + q.b) / 2) v = q.al; return v; };
export const brinco = (p, t) => p.brincos.find(q => t >= q.a && t < q.b);
const sube = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2, SAL = .20, LLE = .74;   // parte del salto en que la bolita despega y aterriza
const CRUCE = { alto: 1.3, a: .30, b: .74 };   // cuanto se levantan los vasos que se cruzan y en que parte del cruce se pasa la bolita
const cae = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
export function alzaAt(p, i, t) { // cuanto se levanta cada vaso
  const b = p.segs[0].beat, flota = .1 * Math.sin((t >= p.bucleT ? t - p.duration : t) * 2 * Math.PI / (4 * b)); let y = 0;
  if (t < p.bucleT) { 
    if (t < p.tapaT + b) { let w = i === (p.brincos[0]?.de ?? p.target) ? 1 : 0; for (const q of p.brincos) if (q.demo) { const u = (t - q.a) / (q.b - q.a); if (i === q.de) w *= 1 - cae((u - .55) / .4); if (i === q.al) w = Math.max(w, sube((u + .15) / .4)); } y = (ALTO + flota) * w * (1 - cae((t - p.tapaT - .05 * b) / (.75 * b))); }
    else { const q = brinco(p, t); if (q) { const u = (t - q.a) / (q.b - q.a), am = q.amagos.indexOf(i); if (i === q.de || i === q.al || am >= 0) y = CRUCE.alto * (i === q.de || am % 2 === 0 && am >= 0 ? cae((u - .06) / .22) * (1 - cae((u - .66) / .24)) : cae((u - .16) / .22) * (1 - cae((u - .76) / .22))); } }
    if (i === p.target && t >= p.revealT) { { const u = (t - p.revealT) / .42; y = ALTO * (u >= 1 ? 1 : 1 + 2.7 * (cl(u) - 1) ** 3 + 1.7 * (cl(u) - 1) ** 2) + .1 * Math.sin((t - p.revealT) * 2.6) * cl(u - 1); } } }
  else { const s = p.salto; if (i === p.target) y = (ALTO + .1 * Math.sin((t - p.revealT) * 2.6)) * (1 - cae((t - s.a - .62) / .4)) + .8 * Math.sin(Math.PI * cl((t - s.a + .15) / .8)); if (i === homeCup(p)) y = (ALTO + flota) * cae((t - s.b + .95) / .5) + .9 * Math.sin(Math.PI * cl((t - s.b + .8) / 1.1)); }
  return y;
}
export function bolaAt(p, t) { // [x, y, z, aplastado]; y = altura sobre el tablero
  const b = p.segs[0].beat, bote = (u, A) => { const f = Math.abs(Math.sin(Math.PI * u)); return [A * f, f < .22 ? 1 - f / .22 : 0]; };
  const br = t < p.stopT && brinco(p, t);
  if (br && !br.demo) { const u = (t - br.a) / (br.b - br.a), f = sm((u - CRUCE.a) / (CRUCE.b - CRUCE.a)), A = vasoAt(p, br.de, t), B = vasoAt(p, br.al, t); return [A[0] + (B[0] - A[0]) * f, 4 * br.H * f * (1 - f), A[1] + (B[1] - A[1]) * f, 0]; }
  if (br) { const u = (t - br.a) / (br.b - br.a), f = cl((u - SAL) / (LLE - SAL)), A = celda(...br.A), B = celda(...br.B), q = u < SAL ? sm(u / SAL) * .8 : u > LLE ? Math.max(0, 1 - (u - LLE) / .12) : 0; return [A[0] + (B[0] - A[0]) * f, 4 * br.H * f * (1 - f), A[1] + (B[1] - A[1]) * f, q]; }
  if (t < p.bucleT) { const v = vasoAt(p, dueno(p, t), t); let y = 0, q = 0; if (t < p.tapaT - .01) [y, q] = bote(t / b, .35); else if (t > p.revealT + .2) [y, q] = bote((t - p.revealT - .2) / .42, 1.05 * cl((t - p.revealT) * 1.5)); return [v[0], y + v[2], v[1], q]; }
  const s = p.salto, H = celda(...HOME); if (t >= s.b) { const [y, q] = bote((t - p.duration) / b, 1.05); return [H[0], y, H[1], q]; }
  const n = s.ruta.length - 1, A0 = celda(...s.ruta[0]); if (t < s.a) { const u = (s.a - t) / .42; const [y, q] = bote(u, 1.05 * Math.min(1, u)); return [A0[0], y, A0[1], q]; }
  const u = (t - s.a) / (s.b - s.a) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i, A = celda(...s.ruta[i]), B = celda(...s.ruta[i + 1]), h0 = i ? VASO.h : 0, h1 = i < n - 1 ? VASO.h : 0, g = i === n - 1 && n > 1 ? .9 : i ? 1.5 : 1.0;
  return [A[0] + (B[0] - A[0]) * f, h0 + (h1 - h0) * f + 4 * g * f * (1 - f), A[1] + (B[1] - A[1]) * f, f < .08 || f > .92 ? .7 : 0];
}
export function beatAt(p, t) { let lo = 0, hi = p.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (p.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = p.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }
