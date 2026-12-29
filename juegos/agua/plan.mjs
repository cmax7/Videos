// ¿Que vaso se llena primero? Una torre de agua: cada nivel es una red de cañerias de vidrio. El agua se calcula de verdad (recorrido, tapones y salidas), no se anima a mano.
// Los niveles estan uno debajo del otro, a 20 unidades. El vaso que gana se vuelca y llena el canal del nivel siguiente; al final la torre vuelve a empezar.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'agua-01', titulo: '¿Tu mente es más rápida que el agua?' }, DUR = 53.35, PASO = 20;
const Y = '#ffd84a', R = '#ff8a5c', V = '#7df0ff';
const N1 = 8.05, N2 = 20.0, N3 = 32.65, FIN = 44.45;   // cuando empieza cada nivel, y el cierre
export const T = { explica: 1.62, ojo: 4.62, listo: 7.2, ya: N1, giro: N3, respuesta: FIN, comenta: FIN + .1, manda: FIN + 2.9, sigue: FIN + 5.8, bucle: DUR - 1.35 };
// ---- las redes. tubo: de donde sale ('canal', otro tubo o un vaso), a que vaso llega, sus codos [x, y] y donde esta el tapon (distancia desde el comienzo)
export const TF = 1.35, VEL = 7, SAL = .16;   // segundos en llenarse un vaso, velocidad del agua, altura de la salida lateral (parte del vaso)
export const NIVELES = [
  { ini: -9, abre: -.42, tf: 3.1, gana: 2, vasos: [{ x: -1.55, b: -3.2 }, { x: 1.55, b: -3.2 }], tubos: [
    { id: 'a', de: 'canal', p: [[0, 7], [0, 1.9]] }, { id: 'b', de: 'a', a: 0, p: [[0, 1.9], [-1.55, 1.9], [-1.55, -.9]], tapon: 2.6 }, { id: 'c', de: 'a', a: 1, p: [[0, 1.9], [1.55, 1.9], [1.55, -.9]] }] },
  { ini: N1, abre: 14.65, gana: 2, vasos: [{ x: -3, b: -5 }, { x: 0, b: -5 }, { x: 3, b: -5 }], tubos: [
    { id: 'a', de: 'canal', p: [[3, 4.5], [3, 3.2]] }, { id: 'b', de: 'a', a: 2, p: [[3, 3.2], [3, -2.7]], tapon: 3.5 }, { id: 'c', de: 'a', p: [[3, 3.2], [0, 3.2]] },
    { id: 'd', de: 'c', a: 0, p: [[0, 3.2], [-3, 3.2], [-3, -2.7]], tapon: 6.6 }, { id: 'e', de: 'c', a: 1, p: [[0, 3.2], [0, 1.4], [1.5, 1.4], [1.5, -.7], [0, -.7], [0, -2.7]] }] },
  { ini: N2, abre: 27.7, gana: 3, vasos: [{ x: -3.6, b: -5 }, { x: -1.2, b: -5 }, { x: 1.2, b: -5 }, { x: 3.6, b: -1.6 }], tubos: [
    { id: 'a', de: 'canal', p: [[1.2, 4.5], [1.2, 3.2]] }, { id: 'b', de: 'a', a: 0, p: [[1.2, 3.2], [-3.6, 3.2], [-3.6, -2.7]], tapon: 3.6 }, { id: 'c', de: 'a', a: 1, p: [[1.2, 3.2], [1.2, 1.4], [-1.2, 1.4], [-1.2, -2.7]], tapon: 6.2 },
    { id: 'd', de: 'a', a: 3, p: [[1.2, 3.2], [3.6, 3.2], [3.6, .7]] }, { id: 'e', de: 3, a: 2, p: [[2.82, -1.28], [1.2, -1.28], [1.2, -2.7]] }] },
  { ini: N3, abre: 40.5, tf: 1.6, gana: 1, vasos: [{ x: -4, b: -1.6 }, { x: -2, b: -5 }, { x: 0, b: -5 }, { x: 2, b: -5 }, { x: 4, b: -1.6 }], tubos: [
    { id: 'a', de: 'canal', p: [[0, 4.5], [0, 3.4]] }, { id: 'b', de: 'a', a: 0, p: [[0, 3.4], [-4, 3.4], [-4, .7]] }, { id: 'c', de: 0, a: 1, p: [[-3.22, -1.28], [-2, -1.28], [-2, -2.7]], tapon: 1.60 },
    { id: 'd', de: 'a', a: 2, p: [[0, 3.4], [0, 1.9], [-1.8, 1.9], [-1.8, .1], [0, .1], [0, -2.7]], tapon: 4.1 }, { id: 'e', de: 'a', a: 4, p: [[0, 3.4], [4, 3.4], [4, .7]] }, { id: 'f', de: 4, a: 3, p: [[3.22, -1.28], [2, -1.28], [2, -2.7]] }] }];
// recorrido con codos redondos: puntos cada .1 y largo acumulado
export function curva(p, r = .55) {
  const P = [[...p[0]]]; const linea = (a, b) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .1)); for (let i = 1; i <= n; i++) P.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); };
  for (let i = 1; i < p.length; i++) { const a = P.at(-1), q = p[i]; if (i === p.length - 1) { linea(a, q); break; } const s = p[i + 1], u = [Math.sign(q[0] - p[i - 1][0]), Math.sign(q[1] - p[i - 1][1])], w = [Math.sign(s[0] - q[0]), Math.sign(s[1] - q[1])], c1 = [q[0] - u[0] * r, q[1] - u[1] * r]; linea(a, c1); for (let k = 1; k <= 9; k++) { const g = k / 9 * Math.PI / 2; P.push([c1[0] + r * (Math.sin(g) * u[0] + (1 - Math.cos(g)) * w[0]), c1[1] + r * (Math.sin(g) * u[1] + (1 - Math.cos(g)) * w[1])]); } }
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, largo: L.at(-1) };
}
// ---- el agua: a que hora entra a cada tubo, a que hora llega a cada vaso y a que hora lo llena
export const REDES = NIVELES.map((n, k) => {
  const tubos = n.tubos.map(t => ({ ...t, ...curva(t.p), ini: Infinity })), vasos = n.vasos.map(v => ({ ...v, llega: Infinity, lleno: Infinity, salida: false })), tf = n.tf ?? TF, por = {}; tubos.forEach(t => { por[t.id] = t; });
  for (const t of tubos) if (typeof t.de === 'number' && !t.tapon) vasos[t.de].salida = true;
  for (let paso = 0; paso < 8; paso++) for (const t of tubos) { // se propaga hasta que no cambia nada
    if (t.de === 'canal') t.ini = n.abre; else if (typeof t.de === 'string') { const m = por[t.de]; if (!m.tapon) t.ini = m.ini + m.largo / VEL; } else t.ini = vasos[t.de].llega + SAL * tf;
    if (t.a !== undefined && !t.tapon && t.ini < Infinity) { const v = vasos[t.a]; v.llega = t.ini + t.largo / VEL + .2; v.lleno = v.salida ? Infinity : v.llega + tf; }
  }
  const lleno = Math.min(...vasos.map(v => v.lleno)), gana = vasos.findIndex(v => v.lleno === lleno) + 1; return { ...n, k, y: -PASO * k, tf, tubos, vasos, lleno, gana, vuelca: k === 3 ? DUR - 1.95 : k ? lleno + 1.02 : 6.95 };
});
export const PENSAR = 5;   // segundos limpios para elegir, con la cuenta en pantalla (pedido del martes 29)
export const RESPUESTAS = REDES.slice(1).map(r => r.gana), RESPUESTA = RESPUESTAS.at(-1);
export const avance = (r, tb, t) => cl(t - tb.ini, 0, 1e3) * VEL;                                         // cuanto camino lleva el agua dentro de un tubo (puede pasar del largo)
export const nivel = (r, v, t) => { const h = Math.min(t, r.lleno + .12), u = cl((h - v.llega) / r.tf); return v.salida ? Math.min(u, SAL + .035 * Math.sin(Math.max(0, t - v.llega) * 9) * (u > SAL)) : u; };   // de 0 a 1. Al llenarse el primero se cierra la llave
export const vuelco = (r, t) => sm((t - r.vuelca) / .5);                                                  // cuanto se ha volcado el vaso que gano
const r = REDES, er = i => r[i].lleno + .1;
// ---- camara: baja con el agua
export const BAJA = [[r[0].vuelca + .15, 1.2], [r[1].vuelca + .15, 1.25], [r[2].vuelca + .15, 1.3], [DUR - 1.75, 1.75]];
export const piso = t => BAJA.reduce((a, [s, d]) => a + sm((t - s) / d), 0);                                // 0 el gancho, 1 a 3 los niveles, 4 otra vez el gancho
export const PREFIJO = 'agua', VOZ = [['pregunta', .04, '¿Tu mente es más rápida que el agua?'], ['explica', T.explica, 'Elige el vaso que se llena primero antes de que caiga el agua.'], ['ojo', T.ojo, '¡Son tres niveles, y hay cañerías tapadas!'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'],
  ['nivel1', N1 + .6, '¡Nivel uno!'], ['era2', er(1), '¡Era el dos!'], ['nivel2', N2 + .15, '¡Nivel dos! Algunos vasos tienen salida.'], ['era3', er(2), '¡Era el tres!'], ['nivel3', N3 + .15, '¡Nivel tres! Ahora no te confíes.'], ['era1', er(3), '¡Era el uno!'],
  ['comenta', T.comenta, 'Comenta cuántos niveles acertaste, y sin trampa.'], ['manda', T.manda, 'Y mándaselo a ese amigo que siempre dice que ya lo sabía.'], ['sigue', T.sigue, '¡Sígueme, que el próximo te va a costar más!']];
const C = (n, g, col) => ({ a: er(n) - .06, b: er(n) + .92, ve: [[['¡Era el '], [String(g), Y], ['!']]], z: 124 });
export const cues = [
  { a: 0, b: 1.56, ve: [[['¿Tu '], ['mente', Y], [' es más']], [['rápida que '], ['el agua', V], ['?']]], z: 88 },
  { a: T.explica, b: 4.56, ve: [[['Elige el vaso que se']], [['llena primero', Y]], [['antes de que caiga '], ['el agua', V]]], z: 68 },
  { a: T.ojo, b: 7.12, ve: [[['Son '], ['3 niveles', Y], [', y hay']], [['cañerías '], ['TAPADAS', R]]], z: 88 },
  { a: T.listo, b: T.ya - .05, ve: [[['Listo...']]], z: 104 }, { a: T.ya, b: T.ya + .52, ve: [[['¡YA!', Y]]], z: 150, y: 345 },
  { a: N1 + .58, b: N1 + 1.55, ve: [[['¡NIVEL '], ['1', '#5dff9b'], ['!']]], z: 124, y: 345 }, C(1, r[1].gana),
  { a: N2 + .12, b: N2 + 2.65, ve: [[['¡NIVEL '], ['2', Y], ['!']], [['Hay vasos '], ['con salida', V]]], z: 84, y: 338 }, C(2, r[2].gana),
  { a: N3 + .12, b: N3 + 2.75, ve: [[['¡NIVEL '], ['3', R], ['!']], [['Ahora '], ['no te confíes', Y]]], z: 84, y: 338 }, C(3, r[3].gana),
  { a: T.comenta, b: T.manda - .06, ve: [[['Comenta', Y], [' cuántos niveles']], [['acertaste, y '], ['sin trampa', R]]], z: 72, vis: 'escribir', texto: 'Acerté 2 de 3...' },
  { a: T.manda, b: T.sigue - .06, ve: [[['Mándaselo', Y], [' a ese amigo que']], [['siempre dice: '], ['¡ya lo sabía!', V]]], z: 64, vis: 'compartir', texto: 'todo' },
  { a: T.sigue, b: T.sigue + 2.3, ve: [[['Sígueme', Y], [', que el próximo']], [['te va a '], ['costar más', R]]], z: 74, vis: 'seguir' }];
export const plan = () => ({ duration: DUR, dur: DUR, answer: RESPUESTA, cues, voces: VOZ, prefijo: PREFIJO, momentos: T });
