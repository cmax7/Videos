// Guion + coreografia. Todo cae sobre el compas. Sin DOM: lo usan el navegador y Node.
export const BPM = 128, BEAT = 60 / BPM, BAR = BEAT * 4;
export const CAR = { w: 2.0, l: 4.1 };
const LX = 3.15, LZ = 7.6;

export const VIDEO = {
  id: 'autos-01',
  rounds: [
    { env: 'costa',   name: 'FÁCIL',   ui: '#3df5a6', cars: 4, cols: 2, rows: 2, gridRows: 2, show: 2, mix: 3, guess: 1, reveal: 1, stepBeats: 2, movers: 1, speed: 48, seed: 5 },
    { env: 'ciudad',  name: 'DIFÍCIL', ui: '#ffc531', cars: 6, cols: 3, rows: 2, gridRows: 3, show: 1, mix: 4, guess: 1, reveal: 1, stepBeats: 1.5, movers: 2, speed: 66, seed: 29 },
    { env: 'espacio', name: 'EXTREMO', ui: '#ff3d6e', cars: 8, cols: 4, rows: 2, gridRows: 3, show: 1, mix: 6, guess: 2, reveal: 2, stepBeats: 1, movers: 3, speed: 88, seed: 37 },
  ],
};

export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Fisher-Yates: mismo resultado en cualquier motor de JS (sort con azar no lo garantiza).
const mix = (a, R) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ease = u => u * u * (3 - 2 * u);

// Trayecto de a->b: rodea por un lado para que dos autos se crucen sin tocarse.
function along(a, b, u, side) {
  const e = ease(u), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
  const horizontal = Math.abs(dx) / L;
  const amp = side * Math.sin(Math.PI * e) * (1.35 + 1.45 * horizontal);
  return [a[0] + dx * e - dz / L * amp, a[1] + dz * e + dx / L * amp];
}
const clash = (p, q) => Math.abs(p[0] - q[0]) < CAR.w + 0.12 && Math.abs(p[1] - q[1]) < CAR.l + 0.15;

function safe(moves) {
  for (let k = 0; k <= 24; k++) {
    const P = moves.map(m => m.a === m.b ? m.a : along(m.a, m.b, k / 24, m.side));
    for (let i = 0; i < P.length; i++) {
      if (Math.abs(P[i][0]) > 5.7) return false;
      for (let j = i + 1; j < P.length; j++) if (clash(P[i], P[j])) return false;
    }
  }
  return true;
}

function choreograph(r, t0) {
  const R = rng(r.seed), n = r.cars, slots = [];
  const cols = Math.max(r.cols, 3) , wide = r.cols === 4 ? 4 : cols;
  for (let z = 0; z < r.gridRows; z++) for (let x = 0; x < wide; x++) slots.push([(x - (wide - 1) / 2) * LX, -z * LZ]);
  const finals = [];
  for (let z = r.rows - 1; z >= 0; z--) for (let x = 0; x < r.cols; x++) finals.push([(x - (r.cols - 1) / 2) * LX * (r.cols === 2 ? 1.3 : 1), -z * LZ - 6]);
  let pos = mix(slots, R).slice(0, n);
  const target = Math.floor(R() * n), steps = [];
  const dur = r.stepBeats * BEAT, count = Math.floor((r.show - 1 + r.mix) * 4 / r.stepBeats + 1e-6);
  const start = t0 + (r.show > 1 ? BAR : 0) + (r.show === 1 ? BAR : 0);
  const total = Math.floor(((r.show > 1 ? r.show - 1 : 0) + r.mix) * 4 / r.stepBeats + 1e-6);
  let idle = 0;
  for (let s = 0; s < total; s++) {
    let best = null;
    for (let tr = 0; tr < 8000 && !best; tr++) {
      const want = Math.max(1, r.movers - Math.floor(tr / 1200)) * 2, idx = mix(Array(n).keys(), R).slice(0, Math.min(n, want));
      if (idle >= 1 && tr < 5000 && !idx.includes(target)) continue;
      const free = slots.filter(q => !pos.includes(q)), pool = mix([...idx.map(i => pos[i]), ...free], R);
      const nx = [...pos]; idx.forEach((i, k) => nx[i] = pool[k]);
      if (idx.some(i => nx[i] === pos[i] || Math.hypot(nx[i][0] - pos[i][0], nx[i][1] - pos[i][1]) > 10.2)) continue;
      const side = R() < .5 ? 1 : -1, mv = pos.map((a, i) => ({ a, b: nx[i], side }));
      if (safe(mv)) best = { mv, nx };
    }
    if (!best) throw new Error('sin paso valido');
    idle = best.nx[target] === pos[target] ? idle + 1 : 0;
    steps.push({ t: start + s * dur, d: dur * .94, mv: best.mv }); pos = best.nx;
  }
  // Frenada: cada auto a su casilla numerada, sin choques.
  const stopT = t0 + (r.show + r.mix) * BAR; let end = null, bestCost = 1e9;
  for (let tr = 0; tr < 60000; tr++) {
    const f = mix(finals, R).slice(0, n);
    const cost = f.reduce((c, q, i) => c + (q[0] - pos[i][0]) ** 2 + (q[1] - pos[i][1]) ** 2, 0);
    if (cost >= bestCost) continue;
    for (const side of [0, .5, -.5, 1, -1]) { const mv = pos.map((a, i) => ({ a, b: f[i], side })); if (safe(mv)) { end = { mv, f }; bestCost = cost; break; } }
  }
  if (!end) throw new Error('sin final valido');
  steps.push({ t: stopT, d: BAR * .8, mv: end.mv });
  return { target, steps, finals, numberOf: end.f.map(q => finals.indexOf(q) + 1), answer: finals.indexOf(end.f[target]) + 1, stopT };
}

// Si una semilla no tiene salida limpia, prueba la siguiente (siempre en el mismo orden).
function solve(r, t0) { for (let k = 0; k < 60; k++) { try { return choreograph({ ...r, seed: r.seed + k * 1000 }, t0); } catch (e) { if (k === 59) throw e; } } }

export function build(video = VIDEO) {
  let t = 0;
  const rounds = video.rounds.map((r, i) => {
    const c = solve(r, t), o = { ...r, i, t0: t, ...c };
    o.drain = t + r.show * BAR; o.guessT = o.stopT + BAR; o.revealT = o.guessT + r.guess * BAR; o.t1 = o.revealT + r.reveal * BAR;
    t = o.t1; return o;
  });
  return { rounds, duration: t };
}

export function carAt(round, i, t) {
  let p = round.steps[0].mv[i].a;
  for (const s of round.steps) {
    if (t < s.t) break;
    const m = s.mv[i], u = Math.min(1, (t - s.t) / s.d);
    p = m.a === m.b ? m.a : along(m.a, m.b, u, m.side);
  }
  return p;
}
