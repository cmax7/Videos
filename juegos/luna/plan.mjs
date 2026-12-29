// GUION, version 7. La gravedad mezcla y nada descansa: en cada golpe de la cancion TODAS las lunas se lanzan a la vez, y la roja siempre va entre ellas.
// Sucesos de `vasos`: llegan mas piezas, el sistema se inclina, eclipse (apagon) y extremo. La velocidad sube, pero al final cada cambio se tiene que poder leer (pedido de la persona): cerca de 8,8 diametros por segundo (30 % menos que la version 6) y solo dos parejas a la vez.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 1.8, P4 = B / 4, DUR = 20 * B, PI = Math.PI, VIDEO = { id: 'luna-01', titulo: '¿Cuánto aguanta tu atención sin perderse?' };   // B: un compas; P4: un pulso
const Y = '#ffd27a', R = '#ff5a52';
export const T = { explica: 2.4, listo: 3.62, ya: 4.2, iguales: 3 * B, llegan: 5 * B, inclina: 7 * B, giro: 9 * B - .45, eclipse: 9 * B, luz: 10.5 * B, rapido: 10.5 * B + .05, alto: 13.5 * B, pregunta: 13.5 * B + .72, comenta: 13.5 * B + 1.98, cuenta: 13.5 * B + 3.2, respuesta: 13.5 * B + 4.7, manda: 13.5 * B + 5.75, sigue: 13.5 * B + 8.45, vuelve: 20 * B - 2.3 }, PASO3 = .5;
export const PREFIJO = 'luna', VOZ = [['pregunta2', .04, '¿Cuánto aguanta tu atención sin perderse?'], ['explica2', T.explica, 'Sigue la luna roja.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'],
  ['iguales2', T.iguales, '¡Ahora todas son iguales!'], ['llegan', T.llegan - .3, '¡Llegan más lunas!'], ['inclina', T.inclina - .05, '¡Todo se inclina!'], ['eclipse', T.giro, '¡Cuidado, viene un eclipse!'], ['rapido', T.rapido, '¡Más rápido, aguanta!'], ['alto3', T.alto, '¡Alto!'], ['donde3', T.pregunta, '¿Dónde quedó la roja?'], ['comenta3', T.comenta, '¡Rápido, comenta tu número!'], ['era3', T.respuesta, '¡Era la dos!'], ['manda2', T.manda, '¡Mándaselo a ese amigo que vive en la luna!'], ['sigue4', T.sigue, '¡Sígueme, que la próxima vez son ocho!']];
// materiales: 0 roca (roja o blanca), 1 hielo, 2 lava, 3 oro, 4 cristal, 5 jade, 6 perla. Cambian todas a la vez, una vez por compas
export const MATS = [...[...Array.from({ length: 15 }, (_, i) => T.iguales + i * B / 2), T.luz + .35 * B, T.luz + 1.35 * B, T.luz + 2.35 * B].filter(a => a < T.luz || a > T.luz + .1).map((a, i) => [a, [1, 3, 4, 5, 1, 3, 4, 1, 6, 1, 4, 3, 5, 1, 3, 4, 1, 5][i]]), [T.alto + .15, 6]].map(([a, b]) => [+a.toFixed(3), b]);
export const material = t => { if (t >= T.respuesta) return [6, 0, sm((t - T.respuesta) / .3)]; let a = 0, b = 0, u = 1; for (const [s, m] of MATS) if (t >= s) { a = b; b = m; u = sm((t - s) / .14); } return [a, b, u]; };
export const dificultad = t => t < T.ya ? 0 : lerp(.04, 1, cl((t - T.ya) / (T.alto - T.ya))), ecl = t => sm((t - T.eclipse + .5) / 1.0) * (1 - sm((t - T.luz + .3) / .9));
// ---- EL SISTEMA: anillo de radio RX por RY, inclinado; lo de abajo pasa cerca de la camara y lo de arriba, lejos. A mitad del juego se da vuelta: lo cercano pasa a ser lo de arriba
export const LUNA0 = 0, RESPUESTA = 2, NL = 6, D0 = .90, RX = 1.64, RY = 2.9, CY = .30, TH = .84, CD = 8;   // CD: distancia de la camara al planeta mientras se juega
export const theta = t => lerp(TH + .22 * (1 - sm((t - 2.0) / 2.2)), -TH, sm((t - T.inclina + .1) / 1.5)) + (2 * TH + .22) * sm((t - T.vuelve) / 2.2), rol = t => .42 * Math.sin(PI * sm((t - T.inclina + .1) / 1.9));
export const mundo = ([x, y, w], t) => { const a = theta(t), c = Math.cos(a), s = Math.sin(a), X = x * RX, Y0 = y * RY, yy = Y0 * c + w * s, z = -Y0 * s + w * c, r = rol(t), cr = Math.cos(r), sr = Math.sin(r); return [X * cr - yy * sr, X * sr + yy * cr + CY, z]; };
// giro del anillo: siempre avanza y frena justo en "alto" con los lugares bien repartidos
const F0 = -PI / 2 - .5, PF = 240, NF = Math.round(DUR * PF) + 2, FI = new Float64Array(NF); { const om = t => (.55 + .55 * cl((t - T.ya) / (T.alto - T.ya))) * (1 - sm((t - T.alto + .25) / .4)), o2 = t => sm((t - T.manda) / .9), NA = Math.round((T.alto + .3) * PF), suma = (f, a, b) => { for (let i = a; i < b; i++) FI[i] = FI[i - 1] + f(i / PF) / PF; return FI[b - 1]; }, q = suma(om, 1, NA), e = PI / 3 * Math.round((F0 + q) / (PI / 3)), k = (e - F0) / q; for (let i = 0; i < NA; i++) FI[i] = F0 + FI[i] * k;
  const w = FI[NA - 1], q2 = suma(o2, NA, NF) - w; let m = F0; while (m < w + 1.6) m += 2 * PI; for (let i = NA; i < NF; i++) FI[i] = w + (FI[i] - w) * (m - w) / q2; }
const en = (A, t) => { const x = cl(t * PF, 0, NF - 1.001), i = Math.floor(x); return A[i] + (A[i + 1] - A[i]) * (x - i); };
export const fi = t => en(FI, t);
// lugares: cuatro al comienzo (el 2 y el 5 vacios) y seis desde que llegan las nuevas
const A4 = [0, 1, 1.5, 2, 3, 3.5].map(k => k * PI / 2), A6 = [0, 1, 2, 3, 4, 5].map(k => k * PI / 3), INI = [0, 1, 3, 4, 2, 5], sit = t => sm((t - T.llegan) / .7) * (1 - sm((t - T.vuelve) / 1.6));
export const ang = (k, t) => lerp(A4[k], A6[k], sit(t));
export const numero = k => { const g = (2 * PI / 3 - fi(T.respuesta) - A6[k]) / (PI / 3); return ((Math.round(g) % 6) + 6) % 6 + 1; };   // 1 arriba a la izquierda, siguiendo el reloj
// ---- LOS LANZAMIENTOS: golpes seguidos, sin espera entre uno y otro. par: dos vecinas orbitan entre si. honda: dos se lanzan alrededor del planeta. salto: una pasa por encima de dos
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const FASES = [ // desde, hasta, segundos de un golpe entre vecinas, segundos si hay honda o salto, probabilidad de honda y de salto
  [T.ya + .02, T.llegan, .50, .72, .45, 0], [T.llegan, T.inclina, .47, .68, .45, .2], [T.inclina, T.giro, .45, .66, .5, .2], [T.giro, T.luz, .47, .68, .45, .25], [T.luz, T.alto, .47, .68, .5, .2, 2]];
export const arma = semilla => {
  const r = rng(semilla), L = [], de = [...INI], quien = k => de.indexOf(k);   // de[luna] = lugar
  const lanza = (t, d, f, l) => { const p = l.map(quien), m = f === 'salto' ? [l[2], l[0], l[1]] : [l[1], l[0]]; L.push({ t, d, f, l, p, a: m, s: r() < .5 ? 1 : -1 }); p.forEach((i, j) => de[i] = m[j]); };
  // el gancho: la roja practica a la vista, cerca de la camara
  [[0, [[0, 1], [3, 4]]], [.5, [[1, 0]]], [1.2, [[0, 4], [1, 3]]], [1.9, [[4, 0]]], [2.55, [[0, 1], [3, 4]]], [3.15, [[1, 0], [3, 4]]], [3.7, [[0, 1]]]].forEach(([t, G], i, A) => G.forEach(l => lanza(t, (A[i + 1]?.[0] ?? T.ya) - t, 'par', l)));
  for (const [a, b, dv, dh, ph, ps, tope = 9] of FASES) { const E = []; let t = 0; while (t < b - a - .02) { const x = r(), f = x < ph ? 'honda' : x < ph + ps ? 'salto' : 'par'; E.push(f); t += f === 'par' ? dv : dh; } const k = (b - a) / t; t = a;
    for (const f of E) { let G = 0; const d = (f === 'par' ? dv : dh) * k, O = a < T.llegan - .01 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4, 5], N = O.length, i = O.indexOf(de[LUNA0]), dir = r() < .5 ? 1 : -1, at = q => O[((i + q * dir) % N + N) % N], us = new Set(), va = (g, l) => { if (l.some(q => us.has(q)) || G++ >= tope) return; l.forEach(q => us.add(q)); lanza(t, d, g, l); };
      if (f === 'salto') va('salto', r() < .55 ? [at(0), at(1), at(2)] : [at(-1), at(0), at(1)]); else va(f, f === 'par' ? [at(0), at(1)] : [at(0), at(N === 4 ? 2 : 2 + Math.floor(r() * 2))]);
      for (let q = 0; q < N; q++) if (!us.has(at(q))) { if (!us.has(at(q + 1)) && at(q + 1) !== at(q)) va('par', [at(q), at(q + 1)]); }   // las demas tambien
      t += d; } }
  const fin = [...de]; if (de[LUNA0] !== 0) lanza(T.vuelve + .5, DUR - T.vuelve - .5, [1, 5].includes(de[LUNA0]) ? 'par' : 'honda', [de[LUNA0], 0]);   // en el cierre la roja vuelve sola a su lugar del comienzo
  return { L, fin, idas: [quien(2), quien(5)] };
};
const paso = u => { u = cl(u); return .45 * u * u * (3 - 2 * u) + .55 * u; };   // no se detiene entre un golpe y otro
// posicion en el anillo (radio 1), sin el giro ni la inclinacion
const mueve = (m, j, u, t) => { const e = paso(u), h = Math.sin(PI * cl(u)), A = ang(m.l[j], t), C = ang(m.a[j], t), TAU = 2 * PI;
  if (m.f === 'par') { const P = [Math.cos(A), Math.sin(A)], Q = [Math.cos(C), Math.sin(C)], c = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], v = [(P[0] - Q[0]) / 2, (P[1] - Q[1]) / 2], w = PI * e * m.s, k = j ? -1 : 1; return [c[0] + v[0] * Math.cos(w) - v[1] * Math.sin(w) * .8, c[1] + v[1] * Math.cos(w) + v[0] * Math.sin(w) * .8, .50 * k * h]; }
  if (m.f === 'honda') { let d = ((C - A) * m.s % TAU + TAU) % TAU; const a = A + m.s * d * e, k = d / PI; return [Math.cos(a) * (1 - .27 * h), Math.sin(a) * (1 - .27 * h), (j ? -1 : 1) * .72 * h]; }
  let d = ((C - A + PI) % TAU + TAU) % TAU - PI; const a = A + d * e, r = j ? 1 - .10 * h : 1 + .08 * h; return [Math.cos(a) * r, Math.sin(a) * r, j ? -.30 * h : .55 * h]; };
let G = arma(5980), ZT = null; export const usa = s => { G = arma(s); ZT = null; return G; }, juego = () => G;
export const plana = (i, t) => { let q = INI[i]; for (const m of G.L) { const j = m.p.indexOf(i); if (j < 0) continue; if (t >= m.t + m.d) q = m.a[j]; else if (t >= m.t) return mueve(m, j, (t - m.t) / m.d, t); else break; } const a = ang(q, t); return [Math.cos(a), Math.sin(a), 0]; };
const gira = ([x, y, w], f) => [x * Math.cos(f) - y * Math.sin(f), x * Math.sin(f) + y * Math.cos(f), w];
const S1 = [-3.1, 3.4, 6.2], S2 = [3.3, -2.6, 6.2], libre = (i, t) => { let p = mundo(gira(plana(i, t), fi(t)), t); if (i > 3) { const u = cl((t - T.llegan + .75) / 1.0), e = 1 - (1 - u) ** 2.2, S = i === 4 ? S1 : S2; p = p.map((x, k) => lerp(S[k], x, e)); }
  const g = t > T.vuelve ? G.idas.indexOf(i) : -1; if (g >= 0) { const e = cl((t - T.vuelve) / 1.1) ** 2; p = p.map((x, k) => lerp(x, (g ? S2 : S1)[k], e)); } return p; };   // las nuevas pasan rozando la camara y el planeta las atrapa; en el cierre se van igual
export const visible = (i, t) => (i < 4 || t > T.llegan - .75) && !(t > T.vuelve + 1.08 && G.idas.includes(i));
// si dos quedan a punto de tocarse, una pasa por delante y la otra por detras
const FZ = 60, NZ = Math.round(DUR * FZ) + 2, aparta = () => { const I = [...Array(NL).keys()], C = I.map(i => Array.from({ length: NZ }, (_, k) => libre(i, k / FZ))), Z = I.map(() => new Float64Array(NZ)), pon = (i, k0, a) => { for (let k = Math.max(0, k0 - 30); k <= Math.min(NZ - 1, k0 + 30); k++) Z[i][k] += a * Math.exp(-(((k - k0) / FZ / .10) ** 2)); };
  for (let v = 0; v < 200; v++) { let hay = 0; for (const i of I) for (let j = 0; j < i; j++) { let peor = 0, kp = -1; const z = (a, k) => C[a][k][2] + Z[a][k]; for (let k = 0; k <= NZ; k++) { let f = 0; if (k < NZ) { const d = Math.hypot(C[i][k][0] - C[j][k][0], C[i][k][1] - C[j][k][1]), m = D0 * 1.06; if (d < m) f = Math.sqrt(m * m - d * d) - Math.abs(z(i, k) - z(j, k)); } if (f > .004) { if (f > peor) { peor = f; kp = k; } } else if (kp >= 0) { const s = z(i, kp) > z(j, kp) ? 1 : -1; pon(i, kp, s * (peor * .52 + .01)); pon(j, kp, -s * (peor * .52 + .01)); hay++; peor = 0; kp = -1; } } } if (!hay) break; } return Z; };
export const apartar = () => ZT = aparta();
export const luna = (i, t) => { t = (t + DUR) % DUR; const p = libre(i, t); if (ZT) { const x = cl(t * FZ, 0, NZ - 1.001), k = Math.floor(x); p[2] += lerp(ZT[i][k], ZT[i][k + 1], x - k); } return p; };
export const cues = [
  { a: 0, b: T.explica - .06, ve: [[['¿Cuánto aguanta '], ['tu atención', Y]], [['sin perderse?']]], z: 82 }, { a: T.explica, b: T.listo - .06, ve: [[['Sigue la '], ['luna roja', R]]], z: 100 }, { a: T.listo, b: T.ya - .04, ve: [[['Listo...']]], z: 104 }, { a: T.ya, b: T.ya + .6, ve: [[['¡YA!', Y]]], z: 160 },
  { a: T.iguales, b: T.iguales + 1.1, ve: [[['Todas '], ['iguales', Y]]], z: 82, y: 386 }, { a: T.llegan - .2, b: T.llegan + 1.1, ve: [[['¡Llegan '], ['más lunas', Y], ['!']]], z: 84, y: 386 }, { a: T.inclina, b: T.inclina + 1.1, ve: [[['¡Todo se '], ['inclina', Y], ['!']]], z: 88, y: 386 }, { a: T.giro + .1, b: T.giro + 1.4, ve: [[['¡'], ['ECLIPSE', Y], ['!']]], z: 104, y: 386 }, { a: T.rapido, b: T.rapido + 1.3, ve: [[['¡Más '], ['rápido', R], ['!']]], z: 92, y: 386 },
  { a: T.alto, b: T.pregunta - .06, ve: [[['¡ALTO!', Y]]], z: 170 }, { a: T.pregunta, b: T.comenta - .06, ve: [[['¿Dónde quedó']], [['la '], ['roja', R], ['?']]], z: 100 }, { a: T.comenta, b: T.respuesta - .06, ve: [[['¡Rápido, '], ['comenta', Y]], [['tu número!']]], z: 92, vis: 'escribir', texto: '¡La seguí! Es la...', k: 1.0 },
  { a: T.respuesta, b: T.manda - .06, ve: [[['¡Era la '], [String(RESPUESTA), Y], ['!']]], z: 130 }, { a: T.manda, b: T.sigue - .06, ve: [[['Mándaselo a '], ['ese amigo', Y]], [['que vive en la luna']]], z: 72, vis: 'compartir', texto: 'casco', k: 1.3 }, { a: T.sigue, b: DUR - .25, ve: [[['Sígueme', Y], [', que la próxima']], [['vez son '], ['ocho', R]]], z: 72, vis: 'seguir', k: 1.15 }];
apartar();
export const plan = () => ({ duration: DUR, dur: DUR, B, answer: RESPUESTA, cues, voces: VOZ, prefijo: PREFIJO, momentos: T, MATS, PASO3, pasos: G.L.map(m => ({ t: m.t, d: m.d, f: m.f, x: luna(m.p[0], m.t + m.d / 2)[0] })) });
