// Linea de tiempo que usa audio.py
import { plan } from './guion.mjs';
const p = plan(); let last = -1; const passes = [];
for (const e of p.ev.filter(e => e.t > p.goT && e.t < p.stopT && e.z > -20).sort((a, b) => a.t - b.t)) if (e.t - last > (e.t > p.eventT ? .3 : .45)) { last = e.t; passes.push([+(e.t - .18).toFixed(3), .42, e.tipo === 'cruce' ? 2 : 1, e.x / 5]); }
console.log(JSON.stringify({ duration: p.duration, event: p.eventT, beats: p.beats.map(b => ({ ...b, r: 0 })), obs: p.obs.map(o => [o.t, o.x / 5]), go: p.goT, bucle: p.bucleT, tunel: [p.segs.find(q => q.env === 'tunel').t, p.segs.find(q => q.env === 'ciudad').t], rounds: [{ i: 1, t0: 0, drain: p.drain, stop: p.stopT, stopD: p.stopD, guess: p.guessT, reveal: p.revealT, t1: p.duration, segs: p.segs.map(({ fase, t, d, bpm, beat, bars, evento }) => ({ fase, t, d, bpm, beat, bars, evento: !!evento })), cues: p.cues.map(c => ({ a: c.a, b: c.b, di: c.di, vis: c.vis })), passes }] }));
