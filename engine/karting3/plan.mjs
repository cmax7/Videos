// Karting 3: la montana del rey, tres niveles (normal, dificil, extremo). Las pisadas y los compases salen de la cancion (pasos.json, lo escribe cancion.py): no se dibujan aqui.
import fs from 'fs'; import path from 'path';
export const VIDEO = { id: 'karting-03', titulo: '¿Hasta qué nivel llega tu coordinación?' };
export * from './camino.mjs';
const Y = '#ffd27a', R = '#ff7a5c';
export function build() {
  const S = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'pasos.json'))), C = S.compases, [T0, T1, T2, cierre] = S.partes, [K1, K2] = S.cortes, [X1, X2] = S.cruces, duration = C.at(-1), beat = t => { let k = 0; while (k < C.length - 2 && t >= C[k + 1]) k++; return k * 4 + (t - C[k]) / (C[k + 1] - C[k]) * 4; };
  const notas = S.pasos.map(p => ({ s: p.s, b: beat(p.t), t: p.t, f: p.f, d: p.f > p.t ? p.f - p.t : 0, a: p.a })), L = notas.find(n => n.d).t, D = notas.find(n => n.a).t, bucleT = duration - 1.12;
  // voz: [archivo, segundo]. El "¡ya!" cae justo en la primera pisada. En la carrera el narrador solo habla en los dos cambios de nivel
  const voces = [['pregunta', .03], ['niveles', 2.29], ['explica', 4.36], ['listo', 6.24], ['ya', T0 - .03], ['dificil', K1 + .28], ['extremo', K2 + .18], ['cruza', K2 + 1.12], ['comenta', cierre + 1.06], ['manda', cierre + 2.48], ['sigue', cierre + 5.08], ['bucle', bucleT + .08]];
  const cues = [
    { a: 0, b: 2.24, ve: [[['¿Hasta '], ['qué nivel', Y]], [['llega tu coordinación?']]], z: 76 },
    { a: 4.34, b: 6.12, ve: [[['Pisa cada bloque']], [['cuando llegue '], ['al aro', Y]]], z: 78 },
    { a: 6.18, b: T0 - .04, ve: [[['Listo...']]], z: 104 }, { a: T0, b: T0 + .62, ve: [[['¡YA!', Y]]], z: 150 },
    { a: L - .98, b: L + 1.2, ve: [[['Bloque largo:']], [['mantén ', Y], ['el pie']]], z: 74 }, { a: D - 1.35, b: D + .5, ve: [[['Dos juntos:']], [['pisa '], ['con los dos', Y]]], z: 74 },
    { a: K2 + 1.08, b: T2 + 1.1, ve: [[['¡Cruza', R], [' los pies!']], [['Sigue el color']]], z: 88 },
    { a: X2 - .12, b: X2 + 1.15, ve: [[['¡Descruza!', Y]]], z: 104 },
    { a: cierre + 1.02, b: cierre + 2.40, ve: [[['Comenta', Y], [' en qué']], [['nivel caíste']]], z: 88, vis: 'escribir', texto: 'En extremo', k: 1.85 },
    { a: cierre + 2.44, b: cierre + 5.0, ve: [[['Mándaselo a '], ['ese amigo', Y]], [['que jura que tiene ritmo']]], z: 68, vis: 'compartir', texto: 'audifonos', k: 1.3 },
    { a: cierre + 5.04, b: bucleT - .02, ve: [[['Sígueme', Y], [', que el próximo']], [['va '], ['más rápido', R]]], z: 76, vis: 'seguir', k: 1.1 },
    { a: bucleT + .02, b: duration, ve: [[['Y ahora '], ['dime', Y], ['...']]], z: 92 }];
  const q0 = 60 / 138, demo = [[1, -1], [2, 1], [3, -1], [4, 1], [4, -1]].map(([k, s]) => ({ s, b: k, t: k * q0, f: k * q0, d: 0, a: k === 4 }));   // abre ya jugando: cuatro golpes de muestra que no cuentan en el combo
  return { answer: 0, duration, comp: C, notas, demo, pulsos: Math.round(beat(duration)), partes: S.partes, cortes: S.cortes, cruces: S.cruces, cuenta: S.cuentas[0], cierre, salida: cierre + 1.75, bucleT, voces, cues, niveles: [['NORMAL', '#7df0c0', 2.31, T0], ['DIFÍCIL', '#ffd27a', 2.88, T1], ['EXTREMO', '#ff7a5c', 3.66, T2]], golpes: [...new Set(notas.map(n => n.t))] };
}
