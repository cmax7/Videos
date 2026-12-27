// "¿Que se robo?" en dos niveles. Robo 1: 9 juguetes (3 x 3), apagon, falta el trompo y se responde enseguida.
// Nivel 2: el techo despega y baja con una repisa nueva ya puesta (tres juguetes); otro llega en paracaidas al espacio libre. Suena la alarma: 12 juguetes, falta la corona.
// Las filas no tienen divisiones: si quedan dos juguetes en una fila, se reparten y no hay hueco que delate nada.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'mapache-02', titulo: '¿Qué tan buena es tu memoria?' };
export const CO = 1.92, FI = 1.86, NF = 4, AN = 3 * CO + .16, AL = NF * FI + .16, PISO = -AL / 2 - .52, TECHO = AL / 2 + .40, SU = r => (1.5 - r) * FI - FI / 2 + .08, ZJ = -.52, ZR = .22, SUE = PISO + .07;
export const MEM1 = 6.5, OSC1 = 12.5, LUZ1 = 15.2, FIN1 = 20.4, N2 = 23.4, ALARMA = 27.5, MEM2 = 28.6, OSC2 = 35.6, LUZ2 = 37.2, FINAL = 44.4, SALE = [FIN1 + .85, FINAL + 1.30], COMENTA = 47.6, MANDA = 50.5, SIGUE = 52.85, TD = 54.4, DUR = 55.9;
export const FOTO = 4.72;   // "memoria fotografica": el mapache dispara la camara y la repisa queda dentro de una foto
export const ROBO = ['trompo', 'corona'], TOMA = [OSC1 + 2.02, OSC2 + .82], GUARDA = FIN1 + 2.35;   // GUARDA: el trompo vuelve a la bolsa
// filas de arriba (0, la repisa que llega en el nivel 2) a abajo (3)
export const NUE = ['tren', 'hongo', 'cubo', 'cactus'];
export const L = [
  [[], ['pato', 'corona', 'tambor'], ['reloj', 'cohete', 'trompo'], ['oso', 'robot', 'pelota']],
  [[], ['robot', 'pelota', 'cohete'], ['tambor', 'pato', 'corona'], ['reloj', 'oso']],
  [['tren', 'hongo', 'cubo'], ['robot', 'pelota', 'cohete'], ['tambor', 'pato', 'corona'], ['reloj', 'cactus', 'oso']],
  [['oso', 'cohete', 'pelota'], ['tren', 'tambor'], ['cubo', 'reloj', 'hongo'], ['robot', 'pato', 'cactus']]];
export const NOM = [...L[0].flat(), ...NUE];
const XL = 1.45;   // la fila de abajo del nivel 1 deja sitio para el que llega, asi los otros no se mueven
export function lugar(k, n) { for (let r = 0; r < 4; r++) { const f = L[k][r], i = f.indexOf(n); if (i < 0) continue; if (r === 3 && (k === 1 || k === 2)) return [f.length === 3 ? (i - 1) * XL : (2 * i - 1) * XL, SU(r), ZJ]; return [f.length === 3 ? (i - 1) * CO : (i - .5) * CO * 1.12, SU(r), ZJ]; } return null; }
const az = (i, s = 0) => { const x = Math.sin(i * 91.7 + 3.1 + s * 17.3) * 43758.5; return x - Math.floor(x); };
// torbellinos: los juguetes salen de la repisa, giran delante y aterrizan en otro lugar. [comienzo, fin, de, a, giro por segundo, radio, alto minimo y maximo]
export const CAMB = [[OSC1 + .28, LUZ1 - .04, 0, 1, 5.2, 2.45, PISO + 1.3, 1.5], [OSC2 + .12, LUZ2 - .03, 2, 3, 8, 2.7, PISO + 1.3, 2.9], [TD, DUR + 2.25, 3, 0, 3.5, 2.55, PISO + 2.6, 1.0]];
export const BOLSA = [-.20, SUE + .90, 3.15], MUESTRA = [BOLSA, [.55, SUE + 1.75, 2.9]];   // al final, el trompo sale de la bolsa y la corona, de la cabeza
// nivel 2: el techo sube, vuelve con la repisa nueva debajo y encaja; al cerrar el bucle hace lo contrario
// N2: todo tiembla y el mapache se asusta; DESP: el techo sale disparado; LLEGA: la repisa nueva cae con todo su peso
export const DESP = N2 + .62, LLEGA = N2 + 2.40, PARA = [N2 + 1.60, N2 + 3.0], ALTO = 12;
export const BRILLA = i => PARA[1] + .06 + i * .16;   // los cuatro nuevos saludan uno por uno
const encaja = (u, de, a) => u < .82 ? lerp(de, a + .95, 1 - (1 - u / .82) ** 2.4) : lerp(a + .95, a, ((u - .82) / .18) ** 2), rebote = e => e > 0 && e < .6 ? .10 * Math.exp(-e * 9) * Math.abs(Math.sin(e * 17)) : 0;
const CIERRA = [TD + .60, TD + 1.10, DUR + .42]; export const TECHO0 = CIERRA[2] - DUR;
export function copa(t) { if (t < 2) t += DUR; if (t >= CIERRA[1]) { const u = cl((t - CIERRA[1]) / (CIERRA[2] - CIERRA[1])); return { y: encaja(u, ALTO, -FI) + rebote(t - CIERRA[2]), mod: false, viaja: u < 1 }; } if (t >= CIERRA[0]) return { y: ALTO * ((t - CIERRA[0]) / .5) ** 2, mod: true, viaja: true };
  const a = DESP, b = a + .5; if (t < a) return { y: -FI, mod: false, viaja: false }; if (t < b) return { y: -FI + (ALTO + FI) * ((t - a) / .5) ** 2, mod: false, viaja: true }; const u = cl((t - b) / (LLEGA - b)); return { y: encaja(u, ALTO, 0) + rebote(t - LLEGA), mod: true, viaja: u < 1 }; }
// el que llega en paracaidas: baja balanceandose por delante y se mete en el espacio libre
export function baja(n, t) { const B = lugar(2, n); if (n !== 'cactus') return t < DESP + .5 ? null : [B[0], B[1] + copa(t).y, B[2]]; const u = (t - PARA[0]) / (PARA[1] - PARA[0]); if (u < 0) return null; const v = cl(u / .74), w = sm((u - .70) / .30); return [B[0] + 1.5 * (1 - v) * Math.cos(v * 7) * (1 - w), lerp(lerp(8.6, B[1] + .34, 1 - (1 - v) ** 1.7), B[1], w), lerp(2.3, B[2], w)]; }
const VU = 2.9;   // hasta aqui dura, ya empezado el video, el torbellino que viene del final
export function vuelo(n, k) { const i = NOM.indexOf(n), [a, b] = CAMB[k], L_ = b - a, s = a + az(i, k) * Math.min(.45, L_ * .14), nue = k === 2 && NUE.includes(n), e = nue ? DUR + .10 + .25 * az(i, 7) : b - az(i, k + 9) * Math.min(1.25, L_ * .32), o = Math.min(.62, (e - s) * .42); return { s, e, o, i }; }
export function gira(n, k, t) { const { i } = vuelo(n, k), [a, , , , v, r, y0, y1] = CAMB[k], g = i * 2.39996 + v * (t - a), q = (i * .618) % 1; return [r * (.80 + .2 * az(i, 3)) * Math.cos(g), lerp(y0, y1, q) + .26 * Math.sin(t * 2.2 + i), 2.95 + 1.45 * Math.sin(g)]; }
// juguete n en el segundo t: { p (null si no esta), u (avance del vuelo o null), post (segundos desde que aterrizo), rob, enc (se achica cuando lo roban) }
export function juguete(n, t) {
  const i = NOM.indexOf(n), q = ROBO.indexOf(n), nu = NUE.includes(n); if (t < VU) t += DUR; let r = { p: lugar(0, n), u: null, post: 9 };
  if (q >= 0 && t >= TOMA[q] && t < TD) return { rob: true, sale: t - SALE[q] };
  if (nu && t < CAMB[1][0]) return { p: baja(n, t), u: null, post: n === 'cactus' && t >= PARA[1] ? t - PARA[1] : 9 };
  for (let k = 0; k < CAMB.length; k++) { const [a, , x, y] = CAMB[k]; if (t < a) break; const A = lugar(x, n) || MUESTRA[q], B = lugar(y, n) || (nu && k === 2 ? [(i % 2 ? 1 : -1) * (2.5 + az(i, 4)), 9.5, 1] : null); if (!lugar(x, n) && !lugar(y, n)) continue;
    const { s, e, o } = vuelo(n, k), de = q >= 0 && k === 2 ? q : -1; if (t < s) { r = { p: A, u: 0, w: 0, k, de, post: 0 }; continue; } if (B && t >= e) { r = { p: nu && k === 2 ? null : B, u: null, post: t - e }; continue; }
    const W = gira(n, k, t), f = B ? (t - s) / (e - s) : (t - s) / 2.4, sale = f < .5 || !B, C = sale ? A : B, v = sale ? t - s : e - t, kz = sm(v / (o * .60)), kx = sm((v - o * .32) / (o * .68)); r = { p: [lerp(C[0], W[0], kx), lerp(C[1], W[1], kx), lerp(C[2], W[2], kz)], u: cl(f), w: kx, k, de, post: 0, giros: Math.max(1, Math.round((e - s) * .75)), enc: q >= 0 && t > TOMA[q] - .22 && t < TOMA[q] ? 1 - sm((t - TOMA[q] + .22) / .2) : 1 }; }
  return r;
}
// golpecitos al aterrizar, para chispas y sonido: [segundo, x, y]
export const ATERRIZA = [...CAMB.flatMap(([, , , y], k) => NOM.filter(n => lugar(y, n)).map(n => { const p = lugar(y, n); return [vuelo(n, k).e % DUR, p[0], p[1], 1]; })), [PARA[1], 0, SU(3), 1]];
// recorrido del mapache: tramos camina / corre / salta / quieto, con posiciones [x, y, z]. cua: 1 en cuatro patas, 0 de pie
const F = (x, z = 2.4) => [x, SUE, z], R = (x, r) => [x, SU(r), ZR];
const T = (a, b, tipo, p, q, o = {}) => ({ a, b, tipo, p, q, cua: 1, alto: .9, ...o }), d = (t0, l) => l.map(([a, b, ...r]) => T(t0 + a, t0 + b, ...r));
export const LLEGO = 1.55, PIE = 2.02, VETE = 5.02;   // llega caminando al centro, mira y parpadea; de pie, muestra la bolsa, guina un ojo y dispara la foto
const ZE = 3.1, entra = t0 => T(t0 - .64, t0 + LLEGO, 'camina', F(-3.54, ZE), F(0, ZE)), Z9 = 2.9;
export const CAM = [entra(0), T(LLEGO, PIE, 'quieto', F(0, ZE), F(0, ZE), { yaw: 0, gira: .36 }), T(PIE, VETE, 'quieto', F(0, ZE), F(0, ZE), { cua: 0, yaw: 0, gira: .34, bolsa: 1 }), T(VETE, VETE + .8, 'corre', F(0, ZE), F(4.9, ZE)),
  ...d(OSC1, [[.12, .52, 'corre', F(4.6), F(2.4)], [.52, .92, 'salta', F(2.4), R(1.15, 3)], [.92, 1.30, 'corre', R(1.15, 3), R(-1.0, 3)], [1.30, 1.68, 'salta', R(-1.0, 3), R(.45, 2), { alto: .8 }], [1.68, 1.92, 'corre', R(.45, 2), R(1.55, 2)], [1.92, 2.12, 'quieto', R(1.55, 2), R(1.55, 2), { yaw: 1.2 }], [2.12, 2.47, 'salta', R(1.55, 2), F(3.2), { alto: .5 }], [2.47, 2.70, 'corre', F(3.2), F(4.9)]]),
  T(FIN1 - .40, FIN1 + .22, 'corre', F(4.9, Z9), F(.55, Z9)), T(FIN1 + .22, DESP - .05, 'quieto', F(.55, Z9), F(.55, Z9), { cua: 0, yaw: -.10, final: 1, k: 0 }), T(DESP - .05, DESP + .58, 'corre', F(.55, Z9), F(5.2, Z9)),
  ...d(OSC2, [[.04, .24, 'corre', F(-5.2), F(-2.9)], [.24, .52, 'salta', F(-2.9), R(-.5, 3)], [.52, .76, 'salta', R(-.5, 3), R(1.2, 2), { alto: .6 }], [.76, .92, 'corre', R(1.2, 2), R(1.6, 2)], [.92, 1.22, 'salta', R(1.6, 2), F(3.3), { alto: .5 }], [1.22, 1.46, 'corre', F(3.3), F(5.6)]]),
  T(FINAL + .05, FINAL + .60, 'corre', F(5.0, Z9), F(.55, Z9)), T(FINAL + .60, TD + .28, 'quieto', F(.55, Z9), F(.55, Z9), { cua: 0, yaw: -.10, final: 1, k: 1 }),
  T(TD + .28, DUR - .68, 'corre', F(.55, Z9), F(5.0, Z9)), entra(DUR)];
const rumbo = s => s.yaw ?? Math.atan2(s.q[0] - s.p[0], (s.q[2] - s.p[2]) * .35);
export function ladron(t) {
  const n = CAM.findIndex(s => t >= s.a && t < s.b); if (n < 0) return null; const s = CAM[n], v = CAM[n - 1]?.b === s.a || Math.abs((CAM[n - 1]?.b ?? -9) - s.a) < .01 ? CAM[n - 1] : null, u = (t - s.a) / (s.b - s.a), e = t - s.a, m = v ? sm(e / (s.gira || (s.tipo === 'quieto' ? .26 : .13))) : 1, g = s.tipo === 'salta';
  const p = s.p.map((x, i) => lerp(x, s.q[i], g && i === 2 ? sm(u * (s.q[2] < s.p[2] ? 1 : 1.5)) : u)); const dy = s.q[1] - s.p[1]; let vy = 0; if (g) { p[1] = s.p[1] + dy * u + (s.alto * (dy < -1 ? .6 : 1) + Math.max(0, dy) * .25) * 4 * u * (1 - u); vy = (dy + (s.alto * (dy < -1 ? .6 : 1) + Math.max(0, dy) * .25) * 4 * (1 - 2 * u)) / (s.b - s.a); }
  const D = Math.hypot(s.q[0] - s.p[0], s.q[2] - s.p[2]); return { p, tipo: s.tipo, e, u, yaw: lerp(v ? rumbo(v) : rumbo(s), rumbo(s), m), cua: lerp(v ? v.cua : s.cua, s.cua, m), fase: s.tipo === 'camina' ? D * u * 5.6 : D * u * 3.6 + n, vel: D / (s.b - s.a), pend: g ? Math.atan2(vy, D / (s.b - s.a)) : 0, vuelo: g ? sm(u / .15) * sm((1 - u) / .15) : 0, final: !!s.final, k: s.k, bolsa: !!s.bolsa, queda: s.b - t };
}
export const RELOJ = [{ cae: MEM1 - 1.02, ini: MEM1, fin: OSC1 }, { ini: LUZ1 + .2, fin: FIN1 }, { ini: MEM2, fin: OSC2, ira: 1 }, { ini: LUZ2 + .2, fin: FINAL, ira: 1 }];
export const RELAMPAGO = [OSC1 + .62, OSC1 + 1.60, OSC2 + .50, OSC2 + 1.12];
export const oscuro = t => { const e = (a, b) => t < a || t > b + .16 ? 0 : t < b ? sm((t - a) / .06) : (Math.sin((t - b) * 95) > .1 ? .55 : 0); return Math.max(e(OSC1, LUZ1), e(OSC2, LUZ2)); };
export const alarma = t => sm((t - ALARMA) / .12) * (1 - sm((t - FINAL) / .5));
export const VOZ = [['hook1', .10], ['hook2', 1.55], ['memo', MEM1 + .10], ['que', LUZ1 + .18], ['trompo', SALE[0] + .12], ['nivel', N2 + .55], ['alarma', ALARMA + .22], ['otra', LUZ2 + .15], ['corona', SALE[1] + .18], ['comenta', COMENTA], ['manda', MANDA], ['sigue', SIGUE]];
export const plan = () => ({ dur: DUR });
