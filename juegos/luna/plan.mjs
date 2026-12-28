// GUION. Cuatro lunas giran alrededor de un planeta; hay que seguir la roja cuando todas quedan iguales. Tiempos PROVISORIOS hasta grabar la voz.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'luna-01', titulo: '¿Cuánto aguanta tu atención sin perderse?' }, DUR = 48;
const Y = '#ffd27a', R = '#ff5a52';
export const T = { explica: 2.7, facil: 4.3, listo: 6.7, ya: 7.7, iguales: 9.6, rapido: 17, parpadees: 24, alto: 32, pregunta: 33.2, comenta: 36.4, cuenta: 38.2, respuesta: 40.8, manda: 42, sigue: 44.6, bucle: 47 };
export const PREFIJO = 'luna', VOZ = [];
// materiales de las lunas: 0 roca (roja o blanca), 1 hielo, 2 lava, 3 oro, 4 cristal, 5 jade, 6 perla. Cambian todas juntas
export const MATS = [[T.iguales, 1], [11, 3], [12.3, 4], [13.6, 5], [14.9, 1], [16, 3], [T.rapido, 2], [18, 4], [19, 1], [20, 3], [21, 5], [22, 4], [23, 2], [T.parpadees, 1], [24.8, 3], [25.6, 4], [26.4, 5], [27.2, 2], [28, 3], [28.8, 1], [29.6, 4], [30.4, 2], [31.2, 3], [T.alto, 6]];
export const material = t => { let a = 0, b = 0, u = 1; for (const [s, m] of MATS) if (t >= s) { a = b; b = m; u = sm((t - s) / .22); } return [a, b, u]; };
export const dificultad = t => t < T.ya ? 0 : lerp(.04, 1, cl((t - T.ya) / (T.alto - T.ya)));
// movimiento: cada luna recorre un aro inclinado que tambien va girando. La velocidad sube de forma pareja
const vel = t => 1.25 + .75 * sm((t - T.ya) / (T.alto - T.ya)), fase = (() => { const L = [0]; for (let i = 1; i <= DUR * 60; i++) L.push(L[i - 1] + vel(i / 60) / 60); return t => { const x = cl(t, 0, DUR - .02) * 60, i = Math.floor(x); return lerp(L[i], L[i + 1], x - i); }; })();
export const ARO = /*ARO*/[[0.941,0.782,6.129,-1],[-1.507,0.782,4.656,-1],[-1.072,0.756,3.714,-1],[-0.676,0.795,5.112,-1]]/*FIN*/; // giro del aro, cuanto se abre, partida, sentido (elegidos con ajuste.mjs: nunca chocan y la roja se ve entera en el comienzo)
export const RADIO = 2.08, PLANETA = 1.12, LUNA0 = 0, LUGAR = [2, 0, 3, 1], RESPUESTA = LUGAR[LUNA0] + 1;   // LUGAR: puesto final de cada luna, provisorio
export function luna(i, t) {
  const [g, ab, f, s] = ARO[i], w = f + s * fase(t), gi = g + .13 * fase(t), x0 = Math.cos(w) * RADIO, y0 = Math.sin(w) * RADIO * ab, z = Math.sin(w) * RADIO * Math.sqrt(1 - ab * ab) * -1;
  const p = [x0 * Math.cos(gi) - y0 * Math.sin(gi), (x0 * Math.sin(gi) + y0 * Math.cos(gi)) , z], u = sm((t - T.alto - .15) / .9) * (1 - sm((t - T.sigue) / 1.8)), q = [(LUGAR[i] - 1.5) * 1.17, -2.25, 1.4]; return p.map((v, k) => lerp(v, q[k], u));
}
export const cues = [
  { a: 0, b: 2.6, ve: [[['¿Cuánto aguanta '], ['tu atención', Y]], [['sin perderse?']]], z: 82 }, { a: T.explica, b: 4.2, ve: [[['Sigue la '], ['luna roja', R]]], z: 96 },
  { a: T.facil, b: 6.6, ve: [[['Parece fácil...']], [['pero no lo es', Y]]], z: 88 }, { a: T.listo, b: T.ya - .04, ve: [[['Listo...']]], z: 104 }, { a: T.ya, b: T.ya + .7, ve: [[['¡YA!', Y]]], z: 150 },
  { a: T.pregunta, b: T.comenta - .04, ve: [[['¿Dónde está']], [['la '], ['luna roja', R], ['?']]], z: 96 }, { a: T.comenta, b: T.cuenta - .04, ve: [[['Comenta', Y], [' antes de verla']]], z: 88 }];
export const plan = () => ({ duration: DUR, dur: DUR, answer: RESPUESTA, cues, voces: VOZ, prefijo: PREFIJO, momentos: T });
