// Karting 2, Venecia en invierno. Las pisadas y los compases salen de la cancion aprobada (pasos.json, lo escribe cancion.py): no se dibujan aqui.
import fs from 'fs'; import path from 'path';
export const VIDEO = { id: 'karting-02', titulo: '¿Qué tan buena es tu coordinación?' };
export * from './camino.mjs';
export function build() {
  const S = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'pasos.json'))), C = S.compases, cierre = S.partes[3], duration = cierre + 11.9, beat = t => { let k = 0; while (k < C.length - 2 && t >= C[k + 1]) k++; return k * 4 + (t - C[k]) / (C[k + 1] - C[k]) * 4; };
  const notas = S.pasos.map(p => ({ s: p.s, b: beat(p.t), t: p.t, f: p.f, d: p.f > p.t ? p.f - p.t : 0, a: p.a }));
  return { answer: 0, duration, comp: C, notas, pulsos: Math.round(beat(duration)), rapido: S.partes[2], partes: S.partes, cierre, bucleT: duration - 2.6, cues: [{ a: 0, b: 2.6, ve: [[['¿Qué tan buena es']], [['tu coordinación', '#ffd27a'], ['?']]], z: 82 }], golpes: [...new Set(notas.map(n => n.t))] };
}
