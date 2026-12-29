// AGILIDAD VISUAL: encuentra la gema distinta antes de que se acabe el tiempo. Cinco rondas, cada una con mas gemas y una diferencia mas fina: color, forma, tono, giro y casi nada. Se entrena: cada vuelta se llega mas lejos.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'gemas-01', titulo: '¿Tienes vista de águila?' }, B = 2.24, P = B / 4, DUR = 19 * B;   // 107 pulsos por minuto
const Y = '#ffd27a', R = '#ff7a6a';
export const YA = 2.5 * B, VE = 1.05, CAMBIO = .63;   // cuanto se mira la respuesta y cuanto toma el cambio de tablero
// tableros: columnas, filas, segundos para buscar, forma (lados) y color de todas, y en que se distingue la rara. RARA: casilla
export const RONDAS = (() => { const L = [
  { c: 3, f: 4, s: 3.3, lados: 12, col: '#1f5dff', rara: { col: '#12d6a4' }, casa: 7 },
  { c: 4, f: 5, s: 3.7, lados: 6, col: '#10b25a', rara: { lados: 4 }, casa: 9 },
  { c: 5, f: 6, s: 4.3, lados: 12, col: '#e3123f', rara: { col: '#f8402a' }, casa: 21 },
  { c: 5, f: 7, s: 4.9, lados: 4, col: '#ffab14', giro: 1, rara: { giro: -1 }, casa: 13 },
  { c: 6, f: 8, s: 5.6, lados: 8, col: '#8a3bff', rara: { col: '#a94dff' }, casa: 34 }]; let t = YA; L.forEach(r => { r.a = +t.toFixed(3); r.b = +(t + r.s).toFixed(3); r.fin = +(r.b + VE).toFixed(3); t = r.fin + CAMBIO; }); return L; })();
const FIN = RONDAS.at(-1).fin;
export const DEMO = { c: 3, f: 3, lados: 8, col: '#4a6bff', rara: { col: '#ffb01f' }, casa: 4, a: 0, b: YA - .62, fin: YA - CAMBIO };
export const T = { explica: 1.72, listo: 4.42, ya: YA - .42, cuesta: RONDAS[1].b + .12, ultima: RONDAS[3].b + .15, abre: RONDAS[2].fin - .15, alto: RONDAS[4].b, comenta: FIN + .1, manda: FIN + 2.95, sigue: FIN + 5.75, vuelve: DUR - 1.0 };
export const lugar = (r, i) => { const w = Math.min(5.0 / r.c, 5.8 / r.f), x = i % r.c, y = Math.floor(i / r.c); return [(x - (r.c - 1) / 2) * w, ((r.f - 1) / 2 - y) * w, w]; };
export const PREFIJO = 'gemas', VOZ = [['pregunta', .04, '¿Tienes vista de águila?'], ['explica', T.explica, 'Encuentra la gema distinta antes de que se acabe el tiempo.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'], ['cuesta', T.cuesta, '¿La viste? Ahora cuesta más.'], ['ultima', T.ultima, '¡Última ronda!'],
  ['comenta', T.comenta, 'Comenta hasta qué ronda llegaste, sin mentir.'], ['manda', T.manda, 'Y mándaselo a un amigo, a ver si llega más lejos.'], ['sigue', T.sigue, '¡Sígueme y repítelo: ahora vas a llegar más lejos!']];
export const cues = [
  { a: 0, b: T.explica - .05, ve: [[['¿Tienes '], ['vista']], [['de águila', Y], ['?']]], z: 104 }, { a: T.explica, b: T.listo - .05, ve: [[['Encuentra la']], [['gema '], ['distinta', Y]]], z: 96 }, { a: T.listo, b: T.ya - .03, ve: [[['Listo...']]], z: 110 }, { a: T.ya, b: T.ya + .5, ve: [[['¡YA!', Y]]], z: 160 },
  { a: T.comenta, b: T.manda - .05, ve: [[['Comenta', Y], [' hasta qué ronda']], [['llegaste, '], ['sin mentir', R]]], z: 74, vis: 'escribir', texto: 'Hasta la ronda 4...', k: 1.2 }, { a: T.manda, b: T.sigue - .05, ve: [[['Mándaselo', Y], [' a un amigo,']], [['a ver si llega '], ['más lejos', Y]]], z: 74, vis: 'compartir', texto: 'todo', k: 1.25 },
  { a: T.sigue, b: DUR - .2, ve: [[['Sígueme', Y], [' y repítelo:']], [['ahora llegas '], ['más lejos', Y]]], z: 76, vis: 'seguir', k: 1.15 }];
export const TRAMOS = RONDAS.map(r => [r.a, r.b]);
export const plan = () => ({ duration: DUR, dur: DUR, B, answer: RONDAS[4].casa, cues, voces: VOZ, prefijo: PREFIJO, momentos: T, RONDAS });
