// MEMORIA: mira en que orden se encienden los faroles y repitelo con el dedo, adelantandote a la luz. Cada ronda suma una luz: 3, 4, 5 y 6. A la mitad los faroles suben al cielo. Se entrena: cada vuelta se recuerda mas.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'faroles-01', titulo: '¿Cuánto aguanta tu memoria?' }, P = .6, RE = .75;   // P: una luz al mostrar (100 por minuto); RE: una luz al repetir
const Y = '#ffd27a', R = '#ff8a7a';
export const YA = 5.2;
// casillas: 0 1 2 (arriba) / 3 4 5 / 6 7 8 (abajo). Sin filas ni columnas completas seguidas: nada de atajos
const ORD = [[4, 2, 6], [1, 5, 3, 8], [6, 1, 8, 4, 0], [2, 7, 3, 5, 0, 6]];
export const RONDAS = (() => { let t = YA; return ORD.map((o, i) => { const n = o.length, a = t, turno = a + n * P + .22, r0 = turno + .62, fin = r0 + n * RE + .12; t = fin + (i === 1 ? 2.25 : i === 2 ? 1.45 : .62); return { o, n, a: +a.toFixed(3), turno: +turno.toFixed(3), r0: +r0.toFixed(3), fin: +fin.toFixed(3) }; }); })();
const F = RONDAS.at(-1).fin;
export const DUR = +(F + 8.2).toFixed(2), T = { explica: 1.40, listo: 4.12, ya: YA - .42, turno: RONDAS[0].turno, sube: RONDAS[1].fin + .05, cinco: RONDAS[1].fin + .32, ultima: RONDAS[2].fin + .02, alto: F, comenta: F + .35, manda: F + 3.05, sigue: F + 5.5, baja: DUR - 2.65 };
export const DEMO = [4, 2, 6].map((c, k) => ({ c, t: .52 + .48 * k, k }));   // el gancho: tres luces y un dedo que las repite
export const DEDO = DEMO.map((d, k) => ({ ...d, t: 2.62 + .62 * k }));
// luces: que casilla esta encendida, cuanto y de que tipo (0 mirar, 1 repetir)
export const LUCES = [...DEMO.map(d => ({ c: d.c, a: d.t, b: d.t + .46, ty: 0, k: d.k })), ...DEDO.map(d => ({ c: d.c, a: d.t + .12, b: d.t + .60, ty: 1, k: d.k })), ...RONDAS.flatMap(r => [...r.o.map((c, k) => ({ c, a: r.a + k * P, b: r.a + k * P + .47, ty: 0, k })), ...r.o.map((c, k) => ({ c, a: r.r0 + k * RE, b: r.fin + .22, ty: 1, k }))])].map(l => ({ ...l, a: +l.a.toFixed(3), b: +l.b.toFixed(3) }));
export const enc = (c, t, ty) => { let v = 0; for (const l of LUCES) if (l.c === c && l.ty === ty && t > l.a - .001 && t < l.b + .3) v = Math.max(v, sm((t - l.a) / .07) * (1 - sm((t - l.b) / .28))); return v; };
export const vuelo = (i, t) => { const s = T.sube + .22 + .06 * ((i * 4) % 9), b = T.baja + .04 * ((i * 5) % 9); return sm((t - s) / 1.35) * (1 - sm((t - b) / 2.0)); };
export const alto = t => sm((t - T.sube - .10) / 1.75) * (1 - sm((t - T.baja) / 2.3));   // cuanto miro hacia el cielo
export const PREFIJO = 'faroles', VOZ = [['pregunta', .04, '¿Cuánto aguanta tu memoria?'], ['explica', T.explica, 'Mira el orden de las luces y repítelo con el dedo.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'], ['turno', T.turno, '¡Tu turno!'], ['cinco', T.cinco, '¡Suben! Ahora son cinco.'], ['ultima', T.ultima, '¡La última: seis!'],
  ['comenta', T.comenta, 'Comenta hasta cuántas luces llegaste, sin mentir.'], ['manda', T.manda, 'Y mándaselo a un amigo, a ver si recuerda más.'], ['sigue', T.sigue, '¡Sígueme y repítelo: ahora vas a recordar más!']];
export const cues = [
  { a: 0, b: T.explica - .05, ve: [[['¿Cuánto aguanta']], [['tu memoria', Y], ['?']]], z: 96 }, { a: T.explica, b: T.listo - .05, ve: [[['Mira el '], ['orden', Y], [' y']], [['repítelo con '], ['el dedo', Y]]], z: 86 }, { a: T.listo, b: T.ya - .03, ve: [[['Listo...']]], z: 110 }, { a: T.ya, b: T.ya + .5, ve: [[['¡YA!', Y]]], z: 160 },
  { a: T.comenta, b: T.manda - .05, ve: [[['Comenta', Y], [' hasta cuántas']], [['luces llegaste, '], ['sin mentir', R]]], z: 72, vis: 'escribir', texto: 'Llegué a 5...', k: 1.25 }, { a: T.manda, b: T.sigue - .05, ve: [[['Mándaselo', Y], [' a un amigo,']], [['a ver si '], ['recuerda más', Y]]], z: 76, vis: 'compartir', texto: 'todo', k: 1.25 },
  { a: T.sigue, b: DUR - .2, ve: [[['Sígueme', Y], [' y repítelo:']], [['ahora '], ['recuerdas más', Y]]], z: 76, vis: 'seguir', k: 1.15 }];
export const TRAMOS = RONDAS.map(r => [r.a, r.fin]);
export const plan = () => ({ duration: DUR, dur: DUR, answer: 6, cues, voces: VOZ, prefijo: PREFIJO, momentos: T, RONDAS, LUCES });
