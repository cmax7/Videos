import { build } from './plan.mjs';
const p = build();
console.log(JSON.stringify({ duration: p.duration, beats: p.beats, rounds: p.rounds.map(r => ({ i: r.i, t0: r.t0, drain: r.drain, stop: r.stopT, stopD: r.stopD, guess: r.guessT, reveal: r.revealT, t1: r.t1, segs: r.segs.map(({ fase, t, d, bpm, beat, bars }) => ({ fase, t, d, bpm, beat, bars })), cues: r.cues.map(c => ({ a: c.a, b: c.b, di: c.di })), passes: r.steps.filter(s => s.t < r.stopT).map(s => [s.t, s.d, s.mv.filter(m => m.a !== m.b).length, (s.mv.find(m => m.a !== m.b)?.b[0] ?? 0) / 5]) })) }));
