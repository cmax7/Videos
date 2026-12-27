// Karting 2, Venecia en invierno. Las pisadas y los compases salen de la cancion aprobada (pasos.json, lo escribe cancion.py): no se dibujan aqui.
import fs from 'fs'; import path from 'path';
export const VIDEO = { id: 'karting-02', titulo: '¿Qué tan buena es tu coordinación?' };
export * from './camino.mjs';
const Y = '#ffd27a';
export function build() {
  const S = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'pasos.json'))), C = S.compases, [T0, T1, T2, cierre] = S.partes, duration = C.at(-1), beat = t => { let k = 0; while (k < C.length - 2 && t >= C[k + 1]) k++; return k * 4 + (t - C[k]) / (C[k + 1] - C[k]) * 4; };
  const notas = S.pasos.map(p => ({ s: p.s, b: beat(p.t), t: p.t, f: p.f, d: p.f > p.t ? p.f - p.t : 0, a: p.a })), L = notas.find(n => n.d).t, D = notas.find(n => n.a).t, bucleT = duration - 1.34;
  // voz: [archivo, segundo]. El "¡ya!" cae justo en la primera pisada
  const voces = [['pregunta', .03], ['nivel', 1.63], ['explica', 2.73], ['listo', 4.60], ['ya', T0 - .03], ['rapido', T1 - 1.52], ['ultimo', T2 - 1.35], ['manda', cierre + 1.2], ['facil', cierre + 5.32], ['comenta', cierre + 6.32], ['sigue', cierre + 8.88], ['bucle', bucleT + .06]];
  const cues = [
    { a: 0, b: 2.62, ve: [[['¿Qué tan buena es']], [['tu coordinación', Y], ['?']]], z: 82 },
    { a: 2.70, b: 4.50, ve: [[['Pisa cada bloque']], [['cuando llegue '], ['al aro', Y]]], z: 78 },
    { a: 4.56, b: T0 - .04, ve: [[['Listo...']]], z: 104 }, { a: T0, b: T0 + .62, ve: [[['¡YA!', Y]]], z: 150 },
    { a: L - .98, b: L + 1.2, ve: [[['Bloque largo:']], [['mantén ', Y], ['el pie']]], z: 74 }, { a: D - 1.35, b: D + .5, ve: [[['Dos juntos:']], [['pisa '], ['con los dos', Y]]], z: 74 },
    { a: T1 - 1.55, b: T1 + .05, ve: [[['¡Ahora']], [['más rápido', '#ff7a5c'], ['!']]], z: 92 }, { a: T2 - 1.4, b: T2 + .05, ve: [[['¡Último']], [['tramo', '#ff7a5c'], ['!']]], z: 100 },
    { a: cierre + 2.05, b: cierre + 5.20, ve: [[['Mándaselo a '], ['ese amigo', Y]], [['que tiene dos pies izquierdos']]], z: 64, vis: 'compartir' },
    { a: cierre + 5.24, b: cierre + 6.22, ve: [[['¿Fue muy '], ['fácil', Y], ['?']]], z: 100 },
    { a: cierre + 6.26, b: cierre + 8.78, ve: [[['Comenta', Y], [' si quieres que']], [['el próximo sea '], ['más difícil', Y]]], z: 68, vis: 'escribir', texto: '¡Más difícil!' },
    { a: cierre + 8.82, b: bucleT - .02, ve: [[['Sígueme', Y], [' para no']], [['perdértelo']]], z: 80, vis: 'seguir' },
    { a: bucleT + .02, b: duration, ve: [[['Y si fallaste, '], ['dime', Y], ['...']]], z: 80 }];
  return { answer: 0, duration, comp: C, notas, pulsos: Math.round(beat(duration)), partes: S.partes, cuenta: S.cuentas[0], cierre, bucleT, voces, cues, golpes: [...new Set(notas.map(n => n.t))] };
}
