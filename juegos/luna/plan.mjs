// GUION, version 5 (borrador del movimiento). La gravedad es la que mezcla: las lunas van en un anillo inclinado alrededor del planeta, que nunca se detiene, y se cambian de lugar lanzandose unas a otras.
// Los cuatro sucesos salen de `vasos`: llegan mas piezas, el sistema entero se inclina, eclipse (apagon) y todas a la vez.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 43.5 / 21, P4 = B / 4, DUR = 18 * B, PI = Math.PI, VIDEO = { id: 'luna-01', titulo: '¿Cuánto aguanta tu atención sin perderse?' };   // B: un compas; P4: un pulso
const Y = '#ffd27a', R = '#ff5a52';
export const T = { explica: 2.5, facil: 3.86, listo: 5.9, ya: 6.75, iguales: 4 * B, llegan: 6 * B, inclina: 8.5 * B, giro: 11 * B - .55, eclipse: 11 * B, luz: 12.6 * B, rapido: 12.6 * B + .1, alto: 15 * B, pregunta: 15 * B + 1.0, cuenta: 15 * B + 2.2, respuesta: 15 * B + 4.0 }, PASO3 = .6;
export const PREFIJO = 'luna', VOZ = [['pregunta2', .04, '¿Cuánto aguanta tu atención sin perderse?'], ['explica2', T.explica, 'Sigue la luna roja.'], ['facil2', T.facil, 'Parece fácil, pero no lo es.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'],
  ['iguales2', T.iguales, '¡Ahora todas son iguales!'], ['eclipse', T.giro, '¡Cuidado, viene un eclipse!'], ['rapido', T.rapido, '¡Más rápido, aguanta!'], ['alto3', T.alto, '¡Alto!'], ['donde3', T.pregunta, '¿Dónde quedó la roja?'], ['era3', T.respuesta, '¡Era la dos!']];
// materiales: 0 roca (roja o blanca), 1 hielo, 2 lava, 3 oro, 4 cristal, 5 jade, 6 perla. Cambian todas a la vez, una vez por compas
export const MATS = [...Array.from({ length: 11 }, (_, i) => [T.iguales + i * B, [1, 3, 4, 5, 1, 3, 4, 6, 1, 4, 3][i]]), [T.alto + .2, 6]].map(([a, b]) => [+a.toFixed(3), b]);
export const material = t => { if (t >= T.respuesta) return [6, 0, sm((t - T.respuesta) / .3)]; let a = 0, b = 0, u = 1; for (const [s, m] of MATS) if (t >= s) { a = b; b = m; u = sm((t - s) / .2); } return [a, b, u]; };
export const dificultad = t => t < T.ya ? 0 : lerp(.04, 1, cl((t - T.ya) / (T.alto - T.ya))), ecl = t => sm((t - T.eclipse + .5) / 1.0) * (1 - sm((t - T.luz + .3) / .9));
// ---- EL SISTEMA: anillo de radio RX por RY, inclinado; lo de abajo pasa cerca de la camara y lo de arriba, lejos. A mitad del juego se da vuelta: lo cercano pasa a ser lo de arriba
export const LUNA0 = 0, RESPUESTA = 2, NL = 8, D0 = .80, RX = 1.80, RY = 3.0, CY = .30, TH = .82;
export const theta = t => lerp(TH + .30 * (1 - sm((t - 2.3) / 3.4)), -TH, sm((t - T.inclina) / (1.9 * B))), rol = t => .42 * Math.sin(PI * sm((t - T.inclina) / (2.3 * B))) * 1;
export const mundo = ([x, y, w], t) => { const a = theta(t), c = Math.cos(a), s = Math.sin(a), X = x * RX, Y0 = y * RY, yy = Y0 * c + w * s, z = -Y0 * s + w * c, r = rol(t), cr = Math.cos(r), sr = Math.sin(r); return [X * cr - yy * sr, X * sr + yy * cr + CY, z]; };
// giro del anillo: siempre avanza, cada vez mas rapido, y frena justo en "alto" con los lugares bien repartidos
const F0 = -PI / 2 - .55, PF = 240, NF = Math.round(DUR * PF) + 2, FI = new Float64Array(NF); { const om = t => (.34 + .30 * cl((t - T.ya) / (T.alto - T.ya))) * (1 - sm((t - T.alto + .7) / .7)); for (let i = 1; i < NF; i++) FI[i] = FI[i - 1] + om(i / PF) / PF; const q = FI[NF - 1], e = PI / 8 + PI / 4 * Math.round((F0 + q - PI / 8) / (PI / 4)), k = (e - F0) / q; for (let i = 0; i < NF; i++) FI[i] = F0 + FI[i] * k; }
const en = (A, t) => { const x = cl(t * PF, 0, NF - 1.001), i = Math.floor(x); return A[i] + (A[i + 1] - A[i]) * (x - i); };
export const fi = t => t < 0 ? F0 + .34 * t : en(FI, t);
// lugares: seis al comienzo (el 3 y el 7 vacios) y ocho desde que llegan las nuevas
const A6 = [0, 1, 2, 2.5, 3, 4, 5, 5.5].map(k => k * PI / 3), A8 = [0, 1, 2, 3, 4, 5, 6, 7].map(k => k * PI / 4), sit = t => sm((t - T.llegan - .1) / 1.4);
export const ang = (k, t) => lerp(A6[k], A8[k], sit(t));
export const numero = k => { const g = (5 * PI / 8 - fi(DUR) - A8[k]) / (PI / 4); return ((Math.round(g) % 8) + 8) % 8 + 1; };
// ---- LOS LANZAMIENTOS. par: dos vecinas orbitan entre si. honda: dos se lanzan alrededor del planeta, en el mismo sentido, y quedan cambiadas. salto: una pasa por encima de dos vecinas, que retroceden un lugar
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const FASES = [ // desde, hasta, cuantas parejas a la vez, pulsos que dura un par, probabilidad de honda y de salto
  [T.ya + .1, T.llegan - .1, 1.6, 1.75, .25, 0], [T.llegan + 1.5, T.inclina, 2, 1.55, .3, .25], [T.inclina, T.giro + .2, 2, 1.45, .3, .25], [T.giro + .2, T.luz, 2.4, 1.35, .3, .3], [T.luz, T.alto - .02, 3, 1.1, .22, .28]];
export const arma = semilla => {
  const r = rng(semilla), L = [], de = [0, 1, 2, 4, 5, 6, 3, 7], ocu = Array.from({ length: 8 }, () => -9), lib = (k, t) => ocu[k] <= t + 1e-6, quien = k => de.indexOf(k);   // de[luna] = lugar
  const lanza = (t, d, f, l) => { const p = l.map(quien); let m = f === 'salto' ? [l[2], l[0], l[1]] : [l[1], l[0]]; L.push({ t, d, f, l, p, a: m, s: r() < .5 ? 1 : -1 }); p.forEach((i, j) => de[i] = m[j]); l.forEach(k => ocu[k] = t + d); };
  // el gancho: la roja practica a la vista
  [[-.25, 1.35, [0, 1]], [.3, 1.4, [4, 5]], [1.3, 1.2, [1, 0]], [1.9, 1.3, [2, 4]], [2.7, 1.2, [0, 6]], [3.4, 1.3, [4, 5]], [4.1, 1.2, [6, 0]], [4.8, 1.2, [2, 4]], [5.45, 1.1, [0, 1]]].forEach(([t, d, l]) => lanza(t, d, 'par', l));
  let sin = 0; for (const [a, b, n, du, ph, ps] of FASES) for (let t = Math.ceil((a - 1e-6) / (P4 / 2)) * P4 / 2; t < b; t += P4 / 2) {
    const six = t < T.llegan, O = six ? [0, 1, 2, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6, 7], N = O.length; let act = L.filter(m => m.t <= t && m.t + m.d > t + 1e-6).length, tope = Math.floor(n + r());
    for (let z = 0; z < 30 && act < tope; z++) { const roja = de[LUNA0], rl = lib(roja, t), c = r(), f = c < ph ? 'honda' : c < ph + ps ? 'salto' : 'par', d = (f === 'honda' ? du * 1.55 : f === 'salto' ? du * 1.35 : du) * P4; if (t + d > b + (b < T.alto - 1 && b !== T.llegan - .1 ? .5 : 0)) continue;
      let i = Math.floor(r() * N); if (rl && r() < .85) i = O.indexOf(roja); const dir = r() < .5 ? 1 : -1, at = k => O[((i + k * dir) % N + N) % N], l = f === 'par' ? [at(0), at(1)] : f === 'salto' ? (r() < .5 ? [at(0), at(1), at(2)] : [at(-1), at(0), at(1)]) : [at(0), at(2 + Math.floor(r() * (N - 3)))];
      if (new Set(l).size !== l.length || !l.every(k => lib(k, t))) continue; const u = L.at(-1); if (u && u.f === f && new Set([...u.l, ...l]).size === l.length && r() < .8) continue; lanza(t, d, f, l); act++; } }
  return { L, fin: de };
};
const paso = u => { u = cl(u); return .62 * u * u * (3 - 2 * u) + .38 * u; };   // no se detiene entre un lanzamiento y otro
// posicion en el anillo (radio 1), sin el giro ni la inclinacion
const mueve = (m, j, u, t) => { const e = paso(u), h = Math.sin(PI * cl(u)), A = ang(m.l[j], t), C = ang(m.a[j], t), TAU = 2 * PI;
  if (m.f === 'par') { const P = [Math.cos(A), Math.sin(A)], Q = [Math.cos(C), Math.sin(C)], c = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], v = [(P[0] - Q[0]) / 2, (P[1] - Q[1]) / 2], w = PI * e * m.s, k = j ? -1 : 1; return [c[0] + v[0] * Math.cos(w) - v[1] * Math.sin(w) * .8, c[1] + v[1] * Math.cos(w) + v[0] * Math.sin(w) * .8, .50 * k * h]; }
  if (m.f === 'honda') { let d = ((C - A) * m.s % TAU + TAU) % TAU; const a = A + m.s * d * e, k = d / PI; return [Math.cos(a) * (1 - .27 * h), Math.sin(a) * (1 - .27 * h), (j ? -1 : 1) * .95 * h]; }
  let d = ((C - A + PI) % TAU + TAU) % TAU - PI; const a = A + d * e, r = j ? 1 - .10 * h : 1 + .08 * h; return [Math.cos(a) * r, Math.sin(a) * r, j ? -.30 * h : 1.0 * h]; };
let G = arma(15124), ZT = null; export const usa = s => { G = arma(s); ZT = null; return G; }, juego = () => G;
export const plana = (i, t) => { let q = [0, 1, 2, 4, 5, 6, 3, 7][i]; for (const m of G.L) { const j = m.p.indexOf(i); if (j < 0) continue; if (t >= m.t + m.d) q = m.a[j]; else if (t >= m.t) return mueve(m, j, (t - m.t) / m.d, t); else break; } const a = ang(q, t); return [Math.cos(a), Math.sin(a), 0]; };
const gira = ([x, y, w], f) => [x * Math.cos(f) - y * Math.sin(f), x * Math.sin(f) + y * Math.cos(f), w];
const libre = (i, t) => { const p = mundo(gira(plana(i, t), fi(t)), t); if (i < 6) return p; const u = cl((t - T.llegan + .9) / 2.3), e = 1 - (1 - u) ** 2.4, S = i === 6 ? [-9, 10, -46] : [10, 3, -46], b = Math.sin(PI * e) * (i === 6 ? 1.5 : -1.5); return [lerp(S[0], p[0], e) + b, lerp(S[1], p[1], e), lerp(S[2], p[2], e)]; };   // las nuevas llegan de lejos
// si dos quedan a punto de tocarse, una pasa por delante y la otra por detras
const FZ = 60, NZ = Math.round(DUR * FZ) + 2, aparta = () => { const I = [...Array(NL).keys()], C = I.map(i => Array.from({ length: NZ }, (_, k) => libre(i, k / FZ))), Z = I.map(() => new Float64Array(NZ)), pon = (i, k0, a) => { for (let k = Math.max(0, k0 - 40); k <= Math.min(NZ - 1, k0 + 40); k++) Z[i][k] += a * Math.exp(-(((k - k0) / FZ / .2) ** 2)); };
  for (let v = 0; v < 60; v++) { let hay = 0; for (const i of I) for (let j = 0; j < i; j++) { let peor = 0, kp = -1; const z = (a, k) => C[a][k][2] + Z[a][k]; for (let k = 0; k <= NZ; k++) { let f = 0; if (k < NZ) { const d = Math.hypot(C[i][k][0] - C[j][k][0], C[i][k][1] - C[j][k][1]), m = D0 * 1.06; if (d < m) f = Math.sqrt(m * m - d * d) - Math.abs(z(i, k) - z(j, k)); } if (f > .004) { if (f > peor) { peor = f; kp = k; } } else if (kp >= 0) { const s = z(i, kp) > z(j, kp) ? 1 : -1; pon(i, kp, s * (peor * .52 + .01)); pon(j, kp, -s * (peor * .52 + .01)); hay++; peor = 0; kp = -1; } } } if (!hay) break; } return Z; };
export const apartar = () => ZT = aparta();
export const luna = (i, t) => { const p = libre(i, t); if (ZT) { const x = cl(t * FZ, 0, NZ - 1.001), k = Math.floor(x); p[2] += lerp(ZT[i][k], ZT[i][k + 1], x - k); } return p; };
export const cues = [
  { a: 0, b: T.explica - .06, ve: [[['¿Cuánto aguanta '], ['tu atención', Y]], [['sin perderse?']]], z: 82 }, { a: T.explica, b: T.facil - .06, ve: [[['Sigue la '], ['luna roja', R]]], z: 96 },
  { a: T.facil, b: T.listo - .06, ve: [[['Parece fácil...']], [['pero no lo es', Y]]], z: 88 }, { a: T.listo, b: T.ya - .04, ve: [[['Listo...']]], z: 104 }, { a: T.ya, b: T.ya + .7, ve: [[['¡YA!', Y]]], z: 150 },
  { a: T.iguales, b: T.iguales + 1.6, ve: [[['Todas '], ['iguales', Y]]], z: 78, y: 386 }, { a: T.llegan, b: T.llegan + 1.6, ve: [[['¡Llegan '], ['más lunas', Y], ['!']]], z: 82, y: 386 }, { a: T.inclina, b: T.inclina + 1.6, ve: [[['¡Todo se '], ['inclina', Y], ['!']]], z: 86, y: 386 }, { a: T.giro + .2, b: T.giro + 1.9, ve: [[['¡'], ['ECLIPSE', Y], ['!']]], z: 100, y: 386 }, { a: T.rapido, b: T.rapido + 1.5, ve: [[['¡Más '], ['rápido', R], ['!']]], z: 86, y: 386 },
  { a: T.alto, b: T.pregunta - .06, ve: [[['¡ALTO!', Y]]], z: 170 }, { a: T.pregunta, b: T.respuesta - .06, ve: [[['¿Dónde quedó']], [['la '], ['roja', R], ['?']]], z: 100 }, { a: T.respuesta, b: DUR + 1, ve: [[['¡Era la '], [String(RESPUESTA), Y], ['!']]], z: 130 }];
apartar();
export const plan = () => ({ duration: DUR, dur: DUR, B, answer: RESPUESTA, cues, voces: VOZ, prefijo: PREFIJO, momentos: T, MATS, PASO3, pasos: G.L.map(m => ({ t: m.t, d: m.d, f: m.f, x: luna(m.p[0], m.t + m.d / 2)[0] })) });
