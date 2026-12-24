import { build, BEAT, BAR } from './plan.mjs';
const p = build();
console.log(JSON.stringify({ beat: BEAT, bar: BAR, duration: p.duration, rounds: p.rounds.map(r => ({ i: r.i, t0: r.t0, drain: r.drain, stop: r.stopT, guess: r.guessT, reveal: r.revealT, t1: r.t1, passes: r.steps.filter(s => s.t < r.stopT).map(s => [s.t, s.d, s.mv.filter(m => m.a !== m.b).length, (s.mv.find(m => m.a !== m.b)?.b[0] ?? 0) / 5]) })) }));
