// Guion + coreografia. Todo cae sobre el compas, y el tempo sube por tramos. Sin DOM: lo usan el navegador y Node.
export const CAR = { w: 2.0, l: 4.1 };
const LX = 3.15, LZ = 7.6, R_ = ['ROJO', '#ff5a48'], Y_ = '#ffd84a';

// show / mix / stop / guess / reveal: compases. Cada tramo de "mix" tiene su tempo, escenario y ritmo de cruces.
// voz: lineas del narrador. { en: fase, c: compas dentro de la fase, di: lo que dice, ve: lo que se lee (lineas de [texto, color]) }
export const VIDEO = {
  id: 'autos-02',
  rounds: [
    { env: 'costa', name: 'FÁCIL', ui: '#3df5a6', cars: 4, cols: 2, rows: 2, gridRows: 2, seed: 5, speed: 50, show: [2, 112], reveal: 2,
      mix: [{ bars: 3, bpm: 112, step: 2, movers: 1 }, { bars: 4, bpm: 122, step: 2, movers: 2 }],
      voz: [
        { en: 'show', c: 0, di: '¿Puedes seguir al auto rojo?', ve: [[['¿Puedes seguir']], [['al auto '], R_, ['?']]], z: 84, dura: 2 },
        { en: 'mix', c: 0, di: '¡Ahora todos son iguales!', ve: [[['Ahora todos son '], ['iguales', Y_]]], z: 72, dura: 1.5 },
        { en: 'mix', c: 3, di: '¡Se cruzan! No lo pierdas de vista.', ve: [[['¡No lo pierdas!', Y_]]], z: 88, dura: 1.6 },
        { en: 'stop', c: 0, di: '¡Alto!', ve: [[['¡Alto!', Y_]]], z: 110, dura: .95 },
        { en: 'guess', c: 0, di: '¿Dónde está el rojo?', ve: [[['¿Dónde está el '], R_, ['?']]], z: 76, dura: 2 },
        { en: 'reveal', c: 0, di: '¡Era el {n}! Eso fue solo el calentamiento.', ve: [[['¡Era el '], ['{#}', Y_], ['!']]], z: 120, dura: 2 },
      ] },
    { env: 'ciudad', name: 'DIFÍCIL', ui: '#ffc531', cars: 6, cols: 3, rows: 2, gridRows: 3, seed: 29, speed: 66, show: [2, 128], reveal: 2,
      mix: [{ bars: 5, bpm: 128, step: 2, movers: 2 }, { bars: 6, bpm: 138, step: 1.5, movers: 2, env: 'tunel' }],
      voz: [
        { en: 'show', c: 0, di: 'Nivel difícil. Ahora son seis.', ve: [[['Ahora son 6. Sigue al '], R_]], z: 72, dura: 2 },
        { en: 'mix', c: 0, di: '¡Arrancan!', ve: [[['¡Arrancan!', Y_]]], z: 100, dura: 1 },
        { en: 'mix', c: 5, di: '¡Entran al túnel! ¡Más rápido!', ve: [[['¡Más rápido!', Y_]]], z: 100, dura: 1.6 },
        { en: 'mix', c: 8.5, di: '¡No parpadees!', ve: [[['¡No parpadees!']]], z: 84, dura: 1.2 },
        { en: 'stop', c: 0, di: '¡Alto!', ve: [[['¡Alto!', Y_]]], z: 110, dura: .95 },
        { en: 'guess', c: 0, di: '¿Cuál es el rojo?', ve: [[['¿Cuál es el '], R_, ['?']]], z: 80, dura: 2 },
        { en: 'reveal', c: 0, di: '¡El {n}! ¿Lo tenías?', ve: [[['¡Era el '], ['{#}', Y_], ['!']]], z: 120, dura: 2 },
      ] },
    { env: 'espacio', name: 'EXTREMO', ui: '#ff3d6e', cars: 8, cols: 4, rows: 2, gridRows: 3, seed: 37, speed: 84, show: [2, 138], reveal: 4,
      mix: [{ bars: 6, bpm: 140, step: 1.5, movers: 2 }, { bars: 6, bpm: 152, step: 1.5, movers: 3, env: 'volcan' }, { bars: 7, bpm: 164, step: 1, movers: 3, env: 'aurora' }],
      voz: [
        { en: 'show', c: 0, di: 'Nivel extremo. ¡Ocho autos!', ve: [[['8 autos. '], ['Sin piedad.', '#ff7a9c']]], z: 80, dura: 2 },
        { en: 'mix', c: 0, di: '¡Vamos!', ve: [[['¡Vamos!', Y_]]], z: 110, dura: 1 },
        { en: 'mix', c: 3, di: '¿Sigues ahí?', ve: [[['¿Sigues ahí?']]], z: 88, dura: 1.2 },
        { en: 'mix', c: 6, di: '¡Aceleran otra vez!', ve: [[['¡Aceleran otra vez!', Y_]]], z: 84, dura: 1.5 },
        { en: 'mix', c: 9.5, di: 'No lo sueltes.', ve: [[['No lo sueltes']]], z: 84, dura: 1.2 },
        { en: 'mix', c: 12, di: '¡Velocidad máxima!', ve: [[['¡Velocidad máxima!', '#ff7a9c']]], z: 88, dura: 1.8 },
        { en: 'mix', c: 16, di: '¡Ya casi!', ve: [[['¡Ya casi!', Y_]]], z: 100, dura: 1.4 },
        { en: 'stop', c: 0, di: '¡Alto!', ve: [[['¡Alto!', Y_]]], z: 110, dura: .95 },
        { en: 'guess', c: 0, di: '¿Dónde está? ¡Escribe tu número!', ve: [[['¿Dónde está el '], R_, ['?']], [['Escribe tu número ya', Y_]]], z: 68, dura: 2 },
        { en: 'reveal', c: 0, di: '¡Era el {n}!', ve: [[['¡Era el '], ['{#}', Y_], ['!']]], z: 120, dura: 1.2 },
        { en: 'reveal', c: 1.25, di: '¿Cuántos acertaste? Comenta, y reta a un amigo.', ve: [[['¿Cuántos acertaste?']], [['Comenta '], ['1, 2 o 3', Y_]]], z: 80, dura: 9 },
      ] },
  ],
};
const NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
const STOP = 1, GUESS = [2, 120];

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

function choreograph(r) {
  const R = rng(r.seed), n = r.cars, slots = [];
  const cols = Math.max(r.cols, 3) , wide = r.cols === 4 ? 4 : cols;
  for (let z = 0; z < r.gridRows; z++) for (let x = 0; x < wide; x++) slots.push([(x - (wide - 1) / 2) * LX, -z * LZ]);
  const finals = [];
  for (let z = r.rows - 1; z >= 0; z--) for (let x = 0; x < r.cols; x++) finals.push([(x - (r.cols - 1) / 2) * LX * (r.cols === 2 ? 1.3 : 1), -z * LZ - 6]);
  let pos = mix(slots, R).slice(0, n);
  const target = Math.floor(R() * n), steps = [], todo = [];
  for (const g of r.segs) { if (g.fase !== 'mix' && !(g.fase === 'show' && g.i === 1)) continue; const d = g.step * g.beat, c = Math.floor(g.d / d + 1e-6); for (let k = 0; k < c; k++) todo.push({ t: g.t + k * d, d, movers: g.movers }); }
  let idle = 0;
  for (const { t: at, d: dur, movers } of todo) {
    let best = null;
    for (let tr = 0; tr < 8000 && !best; tr++) {
      const want = Math.max(1, movers - Math.floor(tr / 1200)) * 2, idx = mix(Array(n).keys(), R).slice(0, Math.min(n, want));
      if (idle >= 1 && tr < 5000 && !idx.includes(target)) continue;
      const free = slots.filter(q => !pos.includes(q)), pool = mix([...idx.map(i => pos[i]), ...free], R);
      const nx = [...pos]; idx.forEach((i, k) => nx[i] = pool[k]);
      if (idx.some(i => nx[i] === pos[i] || Math.hypot(nx[i][0] - pos[i][0], nx[i][1] - pos[i][1]) > 10.2)) continue;
      const side = R() < .5 ? 1 : -1, mv = pos.map((a, i) => ({ a, b: nx[i], side }));
      if (safe(mv)) best = { mv, nx };
    }
    if (!best) throw new Error('sin paso valido');
    idle = best.nx[target] === pos[target] ? idle + 1 : 0;
    steps.push({ t: at, d: dur * .95, mv: best.mv }); pos = best.nx;
  }
  // Frenada: cada auto a su casilla numerada, sin choques.
  const { stopT, stopD } = r; let end = null, bestCost = 1e9;
  for (let tr = 0; tr < 60000; tr++) {
    const f = mix(finals, R).slice(0, n);
    const cost = f.reduce((c, q, i) => c + (q[0] - pos[i][0]) ** 2 + (q[1] - pos[i][1]) ** 2, 0);
    if (cost >= bestCost) continue;
    for (const side of [0, .5, -.5, 1, -1]) { const mv = pos.map((a, i) => ({ a, b: f[i], side })); if (safe(mv)) { end = { mv, f }; bestCost = cost; break; } }
  }
  if (!end) throw new Error('sin final valido');
  steps.push({ t: stopT, d: stopD * .8, mv: end.mv });
  return { target, steps, finals, numberOf: end.f.map(q => finals.indexOf(q) + 1), answer: finals.indexOf(end.f[target]) + 1  };
}

// Si una semilla no tiene salida limpia, prueba la siguiente (siempre en el mismo orden).
function solve(r) { for (let k = 0; k < 80; k++) { try { return choreograph({ ...r, seed: r.seed + k * 1000 }); } catch (e) { if (k === 79) throw e; } } }

export function build(video = VIDEO) {
  let t = 0; const beats = [];
  const rounds = video.rounds.map((r, i) => {
    const t0 = t, segs = [], last = r.mix.at(-1), first = r.mix[0];
    const add = (fase, bars, bpm, x = {}) => { const beat = 60 / bpm, g = { fase, bars, bpm, beat, t, d: bars * 4 * beat, ...x }; for (let b = 0; b < bars * 4; b++) beats.push({ t: t + b * beat, d: beat, r: i, fase, seg: segs.length, bar: b >> 2, b: b & 3, bars, bpm }); segs.push(g); t += g.d; return g; };
    // el objetivo se mueve ya coloreado en la segunda mitad de la presentacion
    add('show', r.show[0] / 2, r.show[1], { i: 0 }); add('show', r.show[0] / 2, r.show[1], { i: 1, step: 2, movers: 1 });
    r.mix.forEach((m, k) => add('mix', m.bars, m.bpm, { ...m, i: k, env: m.env || r.env }));
    const st = add('stop', STOP, last.bpm), gu = add('guess', ...GUESS), re = add('reveal', r.reveal, 124);
    const mix = segs.filter(g => g.fase === 'mix');
    const o = { ...r, i, t0, segs, mixSegs: mix, drain: mix[0].t, stopT: st.t, stopD: st.d, guessT: gu.t, guessD: gu.d, revealT: re.t, t1: t };
    Object.assign(o, solve(o)); return Object.assign(o, { cues: r.voz.map(v => {
      const list = segs.filter(g => g.fase === v.en); let c = v.c, g = list[0]; for (const q of list) { g = q; if (c < q.bars) break; if (q !== list.at(-1)) c -= q.bars; }
      const a = g.t + c * 4 * g.beat, fin = { show: o.drain, mix: o.stopT, stop: o.guessT, guess: o.revealT, reveal: o.t1 }[v.en];
      return { a, b: Math.min(fin, a + v.dura * 4 * g.beat), di: v.di.replace('{n}', NUM[o.answer]), ve: v.ve.map(l => l.map(([x, k]) => [x.replace('{#}', o.answer), k])), z: v.z };
    }) });
  });
  return { rounds, beats, duration: t };
}
export function beatAt(plan, t) { let lo = 0, hi = plan.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (plan.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = plan.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }

export function carAt(round, i, t) {
  let p = round.steps[0].mv[i].a;
  for (const s of round.steps) {
    if (t < s.t) break;
    const m = s.mv[i], u = Math.min(1, (t - s.t) / s.d);
    p = m.a === m.b ? m.a : along(m.a, m.b, u, m.side);
  }
  return p;
}
