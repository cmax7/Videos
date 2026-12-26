// "¿Que se robo?": 12 juguetes en 4 filas; apagon, el mapache roba uno y el resto cambia de lugar. Con la alarma se abre una quinta fila: 15 juguetes, todo mas rapido.
// Las filas no tienen divisiones: si quedan dos juguetes en una fila, se reparten y no hay hueco que delate nada.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'mapache-01', titulo: '¿Qué tan buena es tu memoria?' };
export const CO = 1.92, FI = 1.86, NF = 5, AN = 3 * CO + .16, AL = NF * FI + .16, PISO = -AL / 2 - .52, TECHO = AL / 2 + .40, SU = r => (2 - r) * FI - FI / 2 + .08, ZJ = -.52, ZR = .22, SUE = PISO + .07;
export const MEM1 = 5.3, OSC1 = 11.3, LUZ1 = 14.0, ALARMA = 18.2, MEM2 = 20.2, OSC2 = 25.2, LUZ2 = 26.8, FINAL = 31.0, SALE = [32.45, 33.75], COMENTA = 35.2, MANDA = 38.1, SIGUE = 40.45, TD = 42.0, DUR = 43.5;
export const ROBO = ['trompo', 'corona'], TOMA = [OSC1 + 2.02, OSC2 + .82];
// filas de arriba (0, detras de la persiana) a abajo (4)
const NUE = ['tren', 'hongo', 'cubo', 'guitarra'];
export const L = [
  [NUE, ['pato', 'cohete', 'tambor'], ['reloj', 'cactus', 'trompo'], ['oso', 'aros', 'barco'], ['corona', 'robot', 'pelota']],
  [NUE, ['barco', 'robot', 'reloj'], ['pelota', 'aros', 'pato'], ['cactus', 'corona', 'cohete'], ['tambor', 'oso']],
  [['tren', 'hongo', 'cubo'], ['barco', 'robot', 'reloj'], ['pelota', 'aros', 'pato'], ['cactus', 'corona', 'cohete'], ['tambor', 'guitarra', 'oso']],
  [['pelota', 'cohete', 'hongo'], ['guitarra', 'oso'], ['barco', 'cubo', 'tambor'], ['aros', 'tren', 'reloj'], ['robot', 'cactus', 'pato']]];
export const NOM = [...L[0].flat()];
export function lugar(k, n) { for (let r = 0; r < 5; r++) { const f = L[k][r], i = f.indexOf(n); if (i < 0) continue; if (f.length === 4) return i === 3 ? [.96, SU(0), -.95] : [(i - 1) * CO, SU(0), ZJ]; return [f.length === 3 ? (i - 1) * CO : (i - .5) * CO * 1.12, SU(r), ZJ]; } return null; }
const az = (i, s = 0) => { const x = Math.sin(i * 91.7 + 3.1 + s * 17.3) * 43758.5; return x - Math.floor(x); };
// torbellinos: los juguetes salen de la repisa, giran delante y aterrizan en otro lugar. [comienzo, fin, de, a, giro por segundo, radio]
export const CAMB = [[OSC1 + .28, LUZ1 - .04, 0, 1, 5.2, 2.45], [ALARMA + .55, ALARMA + 1.6, 1, 2, 4, 1.9], [OSC2 + .12, LUZ2 - .03, 2, 3, 8, 2.7], [TD, DUR + 2.25, 3, 0, 3.5, 2.55]];
export const MUESTRA = [[-1.42, SUE, 3.25], [.55, SUE + 1.75, 2.9]];   // el trompo queda girando en la alfombra; la corona, en la cabeza
const VU = 2.9;   // hasta aqui dura, ya empezado el video, el torbellino que viene del final
export function vuelo(n, k) { const i = NOM.indexOf(n), [a, b, x, y] = CAMB[k], L_ = b - a, s = a + az(i, k) * Math.min(.45, L_ * .14), nue = k === 3 && NUE.includes(n), e = nue ? DUR + .02 + .16 * az(i, 7) : b - az(i, k + 9) * Math.min(1.25, L_ * .32), o = Math.min(.62, (e - s) * .42); return { s, e, o, i }; }
export function gira(n, k, t) { const { i } = vuelo(n, k), [a, , , , v, r] = CAMB[k], g = i * 2.39996 + v * (t - a), q = (i * .618) % 1; return [r * (.80 + .2 * az(i, 3)) * Math.cos(g), lerp(PISO + 1.35, k > 0 && k < 3 ? 2.6 : 1.7, q) + .30 * Math.sin(t * 2.2 + i), 2.95 + 1.45 * Math.sin(g)]; }
// juguete n en el segundo t: { p, u (avance del vuelo o null), post (segundos desde que aterrizo), rob, enc (se achica cuando lo roban) }
export function juguete(n, t) {
  const i = NOM.indexOf(n), q = ROBO.indexOf(n); if (t < VU) t += DUR; let r = { p: lugar(0, n), u: null, post: 9 };
  if (q >= 0 && t >= TOMA[q] && t < TD) return { rob: true, sale: t - SALE[q] };
  for (let k = 0; k < CAMB.length; k++) { const [a, , x, y] = CAMB[k]; if (t < a) break; const A = lugar(x, n) || MUESTRA[q], B = lugar(y, n), quieto = B && A && Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) < .01; if (quieto && k < 2) { r = { p: B, u: null, post: 9 }; continue; } if (!B && !lugar(x, n)) continue;
    const { s, e, o } = vuelo(n, k); if (t < s) { r = { p: A, u: 0, w: 0, k, de: q >= 0 && k === 3 ? q : -1, post: 0 }; continue; } if (B && t >= e) { r = { p: B, u: null, post: t - e }; continue; }
    const W = gira(n, k, t), f = B ? (t - s) / (e - s) : (t - s) / 2.4, sale = f < .5 || !B, C = sale ? A : B, v = sale ? t - s : e - t, kz = sm(v / (o * .60)), kx = sm((v - o * .32) / (o * .68)); r = { p: [lerp(C[0], W[0], kx), lerp(C[1], W[1], kx), lerp(C[2], W[2], kz)], u: cl(f), w: kx, k, de: q >= 0 && k === 3 ? q : -1, post: 0, giros: Math.max(1, Math.round((e - s) * .75)), enc: q >= 0 && t > TOMA[q] - .22 && t < TOMA[q] ? 1 - sm((t - TOMA[q] + .22) / .2) : 1 }; }
  return r;
}
// golpecitos al aterrizar, para chispas y sonido: [segundo, x, y]
export const ATERRIZA = CAMB.flatMap(([, , x, y], k) => NOM.filter(n => lugar(y, n) && (k !== 1 || n === 'guitarra') && (k || !NUE.includes(n))).map(n => { const p = lugar(y, n); return [vuelo(n, k).e % DUR, p[0], p[1], y === 0 && NUE.includes(n) ? 0 : 1]; }));
// recorrido del mapache: tramos corre / salta / quieto, con posiciones [x, y, z]. cua: 1 en cuatro patas, 0 de pie
const F = (x, z = 2.4) => [x, SUE, z], R = (x, r) => [x, SU(r), ZR];
const T = (a, b, tipo, p, q, o = {}) => ({ a, b, tipo, p, q, cua: 1, alto: .9, ...o }), d = (t0, l) => l.map(([a, b, ...r]) => T(t0 + a, t0 + b, ...r));
export const CAM = [
  ...d(0, [[-.34, .26, 'salta', F(-3.3), R(-.95, 3), { alto: .7 }], [.26, .62, 'corre', R(-.95, 3), R(.65, 3)], [.62, 1.02, 'salta', R(.65, 3), F(1.35), { alto: .6 }], [1.02, 4.05, 'quieto', F(1.35), F(1.35), { cua: 0, yaw: -.12 }], [4.05, 5.0, 'corre', F(1.35), F(-4.6)]]),
  ...d(OSC1, [[.12, .52, 'corre', F(4.6), F(2.4)], [.52, .92, 'salta', F(2.4), R(1.15, 3)], [.92, 1.30, 'corre', R(1.15, 3), R(-1.0, 3)], [1.30, 1.68, 'salta', R(-1.0, 3), R(.45, 2), { alto: .8 }], [1.68, 1.92, 'corre', R(.45, 2), R(1.55, 2)], [1.92, 2.12, 'quieto', R(1.55, 2), R(1.55, 2), { yaw: 1.2 }], [2.12, 2.47, 'salta', R(1.55, 2), F(3.2), { alto: .5 }], [2.47, 2.70, 'corre', F(3.2), F(4.9)]]),
  ...d(OSC2, [[.04, .26, 'corre', F(-5.2), F(-2.7)], [.26, .58, 'salta', F(-2.7), R(-1.1, 3)], [.58, .80, 'corre', R(-1.1, 3), R(.05, 3)], [.80, 1.16, 'salta', R(.05, 3), F(2.5), { alto: .8 }], [1.16, 1.46, 'corre', F(2.5), F(5.6)]]),
  ...d(FINAL, [[.05, .75, 'corre', F(5.6, 2.9), F(.55, 2.9)], [.75, TD - FINAL + .32, 'quieto', F(.55, 2.9), F(.55, 2.9), { cua: 0, yaw: -.10, final: 1 }]]),
  T(TD + .32, DUR - .34, 'corre', F(.55, 2.9), F(-3.3)), T(DUR - .34, DUR + .26, 'salta', F(-3.3), R(-.95, 3), { alto: .7 })];
const rumbo = s => s.yaw ?? Math.atan2(s.q[0] - s.p[0], (s.q[2] - s.p[2]) * .35);
export function ladron(t) {
  const n = CAM.findIndex(s => t >= s.a && t < s.b); if (n < 0) return null; const s = CAM[n], v = CAM[n - 1]?.b === s.a || Math.abs((CAM[n - 1]?.b ?? -9) - s.a) < .01 ? CAM[n - 1] : null, u = (t - s.a) / (s.b - s.a), e = t - s.a, m = v ? sm(e / (s.tipo === 'quieto' ? .26 : .13)) : 1, g = s.tipo === 'salta';
  const p = s.p.map((x, i) => lerp(x, s.q[i], g && i === 2 ? sm(u * (s.q[2] < s.p[2] ? 1 : 1.5)) : u)); const dy = s.q[1] - s.p[1]; let vy = 0; if (g) { p[1] = s.p[1] + dy * u + (s.alto * (dy < -1 ? .6 : 1) + Math.max(0, dy) * .25) * 4 * u * (1 - u); vy = (dy + (s.alto * (dy < -1 ? .6 : 1) + Math.max(0, dy) * .25) * 4 * (1 - 2 * u)) / (s.b - s.a); }
  const D = Math.hypot(s.q[0] - s.p[0], s.q[2] - s.p[2]); return { p, tipo: s.tipo, e, u, yaw: lerp(v ? rumbo(v) : rumbo(s), rumbo(s), m), cua: lerp(v ? v.cua : s.cua, s.cua, m), fase: D * u * 3.6 + n, vel: D / (s.b - s.a), pend: g ? Math.atan2(vy, D / (s.b - s.a)) : 0, vuelo: g ? sm(u / .15) * sm((1 - u) / .15) : 0, final: !!s.final, queda: s.b - t };
}
export const ESTALLA = ALARMA + .38, QUINCE = ALARMA + .80;   // la persiana salta en pedazos; el 15 de oro cae
export const PERSI = t => t < ESTALLA && t > .98 ? 0 : t <= .98 ? 1 - sm((t - .38) / .60) : 1;   // 0 cerrada, 1 abierta
export const HONDO = t => t < ESTALLA + .3 ? .32 * sm((t - .16) / .22) * (1 - sm((t - ESTALLA) / .3)) : 0;   // los guardados se retiran hacia el fondo para no asomarse por la persiana
export const RELOJ = [{ cae: MEM1 - 1.02, ini: MEM1, fin: OSC1 }, { ini: LUZ1 + .2, fin: ALARMA }, { ini: MEM2, fin: OSC2, ira: 1 }, { ini: LUZ2 + .2, fin: FINAL, ira: 1 }];
export const RELAMPAGO = [OSC1 + .62, OSC1 + 1.60, OSC2 + .50, OSC2 + 1.12];
export const oscuro = t => { const e = (a, b) => t < a || t > b + .16 ? 0 : t < b ? sm((t - a) / .06) : (Math.sin((t - b) * 95) > .1 ? .55 : 0); return Math.max(e(OSC1, LUZ1), e(OSC2, LUZ2)); };
export const alarma = t => sm((t - ALARMA) / .12) * (1 - sm((t - FINAL) / .5));
export const VOZ = [['hook1', .10], ['hook2', 1.55], ['memo', MEM1 + .10], ['que', LUZ1 + .18], ['alarma', ALARMA + .35], ['otra', LUZ2 + .15], ['trompo', SALE[0] + .25], ['corona', SALE[1] + .25], ['comenta', COMENTA], ['manda', MANDA], ['sigue', SIGUE]];
export const plan = () => ({ dur: DUR });
