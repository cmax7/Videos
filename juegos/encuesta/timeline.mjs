// La misma linea de tiempo de `bolita`, con la espera de la respuesta mas larga (la voz invita a votar). La usa neon.py para hacer la musica y los efectos sin voz.
import { execFileSync } from 'child_process'; import path from 'path';
const T = JSON.parse(execFileSync('node', [path.resolve(import.meta.dirname, '../bolita/timeline.mjs')])), M = 4, r = T.rounds[0], g = r.segs.find(s => s.fase === 'guess'), G = r.reveal, c = x => x >= G - 1e-6 ? x + M : x, nb = Math.round(M / g.beat), b0 = T.beats.filter(b => b.fase === 'guess'), n0 = b0.length;
T.beats = T.beats.map(b => ({ ...b, t: c(b.t) })).concat([...Array(nb)].map((_, i) => ({ ...b0[0], t: G + i * g.beat, bar: n0 + i >> 2, b: n0 + i & 3 }))).sort((a, b) => a.t - b.t);
r.segs.forEach(s => { s.t = c(s.t); }); g.d += M; for (const k of ['duration', 'bucle']) T[k] += M; for (const k of ['botes', 'saltos']) T[k] = T[k].map(c); r.reveal += M; r.t1 += M; r.cues = []; console.log(JSON.stringify(T));
