// Los pies que saben frenar: el juego de `pies` con UNA novedad, las notas rojas, que no se pisan. Todo se mide en pulsos: cada compas son 8 medios pulsos.
// I = pie izquierdo, D = derecho, A = ambos (en minuscula, nota larga). x, y = roja a la izquierda o a la derecha; X = las dos rojas; L = izquierda si, derecha roja; R = izquierda roja, derecha si.
// q, w = nota normal que se vuelve roja en el camino (izquierda, derecha); Q = las dos; f = roja en la que el pie se equivoca (solo en el gancho)
export const VIDEO = { id: 'frena-01', titulo: '¿Tus pies le hacen caso a tu mente?' };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
// Los pasos caen en notas de la melodia de El can-can (cancion.py): cada parte es una frase de cuatro compases, mas rapida y mas aguda que la anterior
const PARTES = [
  { n: 1, bpm: 104, k: ['....f...', '....I.D.', '....X...', 'I...D...'] },                                   // gancho y explicacion, ya jugando
  { n: 1, bpm: 120, k: ['I...D.I.', 'D.x.I.D.', 'I.D.y.I.', 'D.x.A...'] },
  { n: 2, bpm: 134, k: ['A...L.D.', 'R.I.D.L.', 'D.I.X.D.', 'I.L.A...'] },
  { n: 3, bpm: 148, k: ['I...D.I.', 'D.q.I.D.', 'I.w.I.D.', 'IDI.w.I.'], cam: [1.75, 1.7] },
  { n: 3, bpm: 158, final: true, k: ['A...q.D.', 'I.w.I.D.', 'R.I.D.q.', 'DID.Q...'], cam: [1.6, 1.5] },
  { n: 3, bpm: 104, cierre: true, k: ['........', '....I...', '....D...', '....I...'] }];
const TIPO = { I: ['n', 0], D: [0, 'n'], A: ['n', 'n'], x: ['r', 0], y: [0, 'r'], X: ['r', 'r'], L: ['n', 'r'], R: ['r', 'n'], q: ['c', 0], w: [0, 'c'], Q: ['c', 'c'], f: ['f', 0], i: ['l', 0], d: [0, 'l'], a: ['l', 'l'] };
export const pulso = (P, t) => { const s = P.seg.filter(q => t >= q.t).at(-1) || P.seg[0]; return s.b + (t - s.t) / s.d; };
export function build() {
  const seg = [], notas = []; let t = 0, b = 0;
  for (const q of PARTES) { const s = { n: q.n, bpm: q.bpm, c: q.k.length, final: !!q.final, cierre: !!q.cierre, t, b, d: 60 / q.bpm }; seg.push(s); let nc = 0;
    q.k.forEach((k, i) => [...k].forEach((c, j) => { if (c === '.') return; const x = b + i * 4 + j / 2, T = u => s.t + (u - s.b) * s.d, par = TIPO[c], camb = par.includes('c') ? (nc++ ? q.cam[1] : q.cam[0]) : 0; par.forEach((k, m) => { if (!k) return; const d = k === 'l' ? 1.25 : 0; notas.push({ s: m ? 1 : -1, b: x, d, t: T(x), f: T(x + d), a: c === 'A' || c === 'a' || c === 'X' || c === 'Q', r: 'rcf'.includes(k), falla: k === 'f', tc: k === 'c' ? T(x - camb) : -9, camb: k === 'c' ? camb : 0 }); }); }));
    t += q.k.length * 240 / q.bpm; b += q.k.length * 4; }
  const duration = t, [, S1, S2, S3, F, Z] = seg, bucleT = Z.t + 3 * 4 * Z.d, Y = '#ffd84a', R = '#ff4a42', V = '#5dff9b';
  const c = (w, a, b, di, ve, z, vis, texto) => ({ w, a: a < .1 ? 0 : a, va: a, b, di, ve, z, vis, texto });
  const cues = [
    c('pregunta', .04, 2.02, '¿Tus pies le hacen caso a tu mente?', [[['¿Tus '], ['pies', Y], [' le hacen']], [['caso a tu '], ['mente', Y], ['?']]], 78),
    c('explica', 2.12, 4.22, 'Encoge los dedos cuando toque el botón,', [[['Encoge los dedos', V]], [['cuando toque el botón']]], 72),
    c('rojo', 4.30, 6.2, 'pero si viene rojo, ¡ni te muevas!', [[['Si viene '], ['ROJO', R], [',']], [['¡ni te muevas!']]], 84),
    c('niveles', 6.27, 8.34, 'Son tres niveles, a ver si aguantas.', [[['Son '], ['3 NIVELES', Y], [',']], [['a ver si aguantas']]], 78),
    c('listo', 8.44, S1.t - .06, 'Listo...', [[['Listo...']]], 104), c('ya', S1.t, S1.t + .62, '¡Ya!', [[['¡YA!', V]]], 140),
    c('nivel1', S1.t + .72, S1.t + 1.75, '¡Nivel uno!', [[['¡NIVEL '], ['1', V], ['!']]], 124),
    c('nivel2', S2.t + .04, S2.t + 2.5, '¡Nivel dos! Un pie sí y el otro no.', [[['¡NIVEL '], ['2', '#ffd23a'], ['!']], [['Un pie '], ['sí', V], [' y el otro '], ['no', R]]], 78),
    c('nivel3', S3.t + .04, S3.t + 2.2, '¡Nivel tres! ¡Cuidado, cambian de color!', [[['¡NIVEL '], ['3', R], ['!']], [['¡Cambian de '], ['COLOR', R], ['!']]], 78),
    c('comenta', Z.t + .35, Z.t + 2.52, 'Comenta en qué nivel te traicionaron los pies.', [[['Comenta', Y], [' en qué nivel']], [['te traicionaron los pies']]], 70, 'escribir', 'En el nivel 2...'),
    c('manda', Z.t + 2.62, Z.t + 5.36, 'Y mándaselo a ese amigo que cree que controla todo.', [[['Mándaselo', Y], [' a ese amigo']], [['que cree que controla todo']]], 66, 'compartir', 'todo'),
    c('sigue', Z.t + 5.46, Z.t + 7.75, '¡Sígueme si crees que puedes con el próximo!', [[['Sígueme', Y], [' si crees que']], [['puedes con '], ['el próximo', Y]]], 76, 'seguir')];
  return { answer: 0, duration, seg, notas, pulsos: b, evento: S3.t, final: F.t, cierre: Z.t, bucleT, cues, cruces: [[S3.t - .1, 1], [Z.t - .2, 0]], prefijo: 'frena', momentos: { ya: S1.t, giro: S3.t, respuesta: Z.t } };
}
export const plan = build;
