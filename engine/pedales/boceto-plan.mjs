// Pedales a toda velocidad: cada compas son 8 medios pulsos. I/D/A como en los pies; minuscula = mantener.
const BPM = 138, C = ['....I.D.', 'I...D.I.', 'D.I.A...', 'i...D.D.', 'd...I.A.', 'IDIDA.A.'];
export function plan() {
  const d = 60 / BPM, notas = [];
  C.forEach((k, i) => [...k].forEach((c, j) => { if (c === '.') return; const b = i * 4 + j / 2, l = c === c.toLowerCase() ? 1.5 : 0, u = c.toUpperCase(); for (const s of u === 'A' ? [-1, 1] : [u === 'I' ? -1 : 1]) notas.push({ s, b, d: l, t: b * d, f: (b + l) * d, a: u === 'A' }); }));
  return { bpm: BPM, d, compases: C.length, dur: C.length * 4 * d, notas };
}
