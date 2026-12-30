// PLAN del primer video largo: 20 niveles, 4 mundos. Los tiempos salen del largo real de cada frase (voz.mjs), nunca al reves.
import { L } from './voz.mjs';
export const VIDEO = { id: 'largo-01', ancho: true, fps: 30 };
const N = [ // tipo: J juego, P pregunta. ver: texto en pantalla. op: opciones (ok: cual). accion: segundos de juego antes de preguntar. piensa: segundos limpios
  { n: 1, m: 0, tipo: 'memoria', ver: 'Memoriza los seis objetos', ver2: '¿Cuál desapareció?', accion: 5.2, res: 'LA ESPADA', fin: 3.2 },
  { n: 2, m: 0, tipo: 'cultura', ver: '¿En qué país están las pirámides de Guiza?', op: ['MÉXICO', 'EGIPTO', 'PERÚ'], ok: 1, res: 'EGIPTO', dato: 'Más de 4.000 años en el mismo lugar', fin: 4.4 },
  { n: 3, m: 0, tipo: 'atencion', ver: 'Encuentra la letra distinta', piensa: 7, res: 'LA C', fin: 2.9 },
  { n: 4, m: 0, tipo: 'cultura', ver: '¿Cuántas patas tiene una araña?', op: ['6', '8', '10'], ok: 1, res: 'OCHO', dato: 'Con seis, es un insecto', fin: 4.6 },
  { n: 5, m: 0, tipo: 'atencion', ver: 'No pierdas el rubí', ver2: '¿Dónde quedó?', accion: 11.4, res: 'LA 4', fin: 2.9 },
  { n: 6, m: 1, tipo: 'cultura', ver: '¿Cuál es el océano más grande del mundo?', op: ['ATLÁNTICO', 'ÍNDICO', 'PACÍFICO'], ok: 2, res: 'EL PACÍFICO', dato: 'Supera a todos los continentes juntos' },
  { n: 7, m: 1, tipo: 'atencion', ver: 'Hay 3 peces. ¿Cuántos quedarán?', ver2: '¿Cuántos quedaron adentro?', accion: 11.2, res: 'CINCO', fin: 5.4 },
  { n: 8, m: 1, tipo: 'cultura', ver: '¿Cuántos corazones tiene un pulpo?', op: ['1', '2', '3'], ok: 2, res: 'TRES', dato: 'Y su sangre es azul', fin: 4.0 },
  { n: 9, m: 1, tipo: 'atencion', ver: '¿Qué cuerda llega al tesoro?', piensa: 7, res: 'LA 2', fin: 3.3 },
  { n: 10, m: 1, tipo: 'cultura', ver: '¿Cuál es el pez más grande del mundo?', op: ['TIBURÓN BLANCO', 'BALLENA AZUL', 'TIBURÓN BALLENA'], ok: 2, res: 'TIBURÓN BALLENA', dato: 'La ballena azul es un mamífero', fin: 5.2 },
  { n: 11, m: 2, tipo: 'memoria', ver: 'Mira en qué orden se encienden', ver2: '¿Cuál se encendió en 4.º lugar?', accion: 6.2, res: 'EL VERDE', fin: 3.4 },
  { n: 12, m: 2, tipo: 'cultura', ver: '¿Cuál es el planeta más grande?', op: ['SATURNO', 'JÚPITER', 'NEPTUNO'], ok: 1, res: 'JÚPITER', dato: 'Adentro caben más de 1.000 Tierras', fin: 5.0 },
  { n: 13, m: 2, tipo: 'logica', ver: '¿Cuántas estrellas tendrá la siguiente?', op: ['13', '14', '15'], ok: 2, piensa: 7, res: 'QUINCE', fin: 4.4 },
  { n: 14, m: 2, tipo: 'cultura', ver: '¿Cuál es el planeta más caliente?', op: ['MERCURIO', 'VENUS', 'MARTE'], ok: 1, res: 'VENUS', dato: 'Cerca de 465 °C, de día y de noche', fin: 5.2 },
  { n: 15, m: 2, tipo: 'atencion', ver: 'Sigue la esfera que se enciende', ver2: '¿Cuál era?', accion: 13.6, res: 'LA 5', fin: 2.9 },
  { n: 16, m: 3, tipo: 'cultura', ver: '¿Cuál es la capital de Australia?', op: ['SÍDNEY', 'MELBOURNE', 'CANBERRA'], ok: 2, res: 'CANBERRA', dato: 'Está entre Sídney y Melbourne', fin: 4.4 },
  { n: 17, m: 3, tipo: 'logica', ver: '¿Cuántos triángulos hay en total?', op: ['8', '10', '12'], ok: 2, piensa: 10, res: 'DOCE', fin: 5.6 },
  { n: 18, m: 3, tipo: 'cultura', ver: 'Tres cubos iguales: ¿cuál pesa más?', op: ['HIERRO', 'ORO', 'PLOMO'], ok: 1, res: 'EL ORO', dato: 'Pesa 1,7 veces lo que pesa el plomo', fin: 4.4 },
  { n: 19, m: 3, tipo: 'memoria', ver: 'Memoriza dónde está cada uno', ver2: 'Dos cambiaron de lugar. ¿Cuáles?', accion: 7.4, piensa: 6, res: 'ESTOS DOS', fin: 3.8 },
  { n: 20, m: 3, tipo: 'memoria', ver: '¿Qué objeto desapareció en el nivel 1?', piensa: 6, res: 'LA ESPADA', fin: 5.2 },
];
export const VOZ = [], NIVELES = N, di = (id, t) => { VOZ.push([id, +t.toFixed(3)]); return t + L[id]; };
// ---- comienzo
export const G = {}; let t = di('gancho', .12); G.explica = t + .22; t = di('explica', G.explica); G.suma = t + .22; t = di('suma', G.suma); G.listo = t + .25; t = di('listo', G.listo); G.ya = t + .08; t = di('ya', G.ya); G.fin = t + .25; t = G.fin;
// ---- niveles. ini: la camara parte hacia la estacion; q: fin de la pregunta; ac: [desde, hasta] del juego; pi: [desde, hasta] para pensar; rev: respuesta; fin
export const CAMBIO = [0]; const CT = { 5: 'c1', 10: 'c2', 15: 'c3' };
for (const l of N) {
  l.ini = t; l.voz = t + (l.n === 1 ? .15 : .75); let e = di('q' + l.n, l.voz); l.q = e;
  if (l.accion) { l.ac = [e + .35, e + .35 + l.accion]; l.pre = l.ac[1] + .1; e = di('p' + l.n, l.pre); }
  l.pi = [e + .3, e + .3 + (l.piensa ?? 5)]; l.rev = l.pi[1]; e = di('r' + l.n, l.rev + .18); l.fin = Math.max(l.rev + (l.fin ?? 2.7), e + .75); t = l.fin;
  if (CT[l.n]) { l.pausa = [t, di(CT[l.n], t + .3) + .15]; CAMBIO.push(l.pausa[1] + .35); t = l.pausa[1] + .7; }   // descanso con la cuenta de puntos y paso al otro mundo
}
// ---- cierre
G.comenta = t + .25; t = di('comenta', G.comenta); G.nivel = t + .3; t = di('nivel', G.nivel); G.suscribe = t + .4; t = di('suscribe', G.suscribe); G.libre = t + .9;   // desde aqui, espacio para la pantalla final de YouTube
export const DUR = +(t + 7.4).toFixed(2), nivel = n => N[n - 1];
// ---- vistazos del comienzo: [desde, segundo del video que se muestra]. Nada que sople una respuesta
export const VISTAZOS = [[0, nivel(5).ac[0] + 4.2], [2.45, nivel(10).voz + 1.1], [4.9, nivel(15).ac[0] + 5], [G.suma, nivel(17).voz + 1.6], [G.suma + 2.4, null]];
// ---- azar con semilla
export const azar = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
// nivel 5: cinco copas. Se busca una mezcla en la que el rubi casi nunca descansa y termina en la 4
function mezcla(n, ini, fin, pasos, semilla, dobles) {
  for (let s = semilla; ; s++) { const r = azar(s), M = []; let g = ini, quieto = 0, ult = '', mueve = 0, ok = true;
    for (let i = 0; i < pasos; i++) { let a, b, k = 0; do { a = Math.floor(r() * n); b = Math.floor(r() * n); k++; } while (a === b || Math.abs(a - b) > 3 || [a, b].sort().join() === ult && k < 50); if (a !== g && b !== g && (r() < .62 || quieto)) { a = g; do b = Math.floor(r() * n); while (b === a || Math.abs(a - b) > 3 || [a, b].sort().join() === ult); } ult = [a, b].sort().join(); const p = [[a, b, r() < .5 ? 1 : -1]]; if (dobles && r() < dobles) { const li = [...Array(n).keys()].filter(q => q !== a && q !== b), c = li[Math.floor(r() * li.length)], d = li.filter(q => q !== c)[Math.floor(r() * (li.length - 1))]; p.push([c, d, -p[0][2]]); } M.push(p); if (g === a || g === b) { g = g === a ? b : a; quieto = 0; mueve++; } else { quieto++; if (quieto > 1) ok = false; } }
    if (ok && g === fin && mueve >= pasos * .72 && new Set(M.flat().map(q => q[0])).size >= n - 1) return M; }
}
const reparte = (M, [a, b], v0, v1) => { const w = M.map((_, i) => v0 + (v1 - v0) * i / (M.length - 1)), s = w.reduce((x, y) => x + y); let c = a; return M.map((p, i) => { const q = { a: c, b: c + w[i] / s * (b - a), p }; c = q.b; return q; }); };
{ const l = nivel(5); l.levanta = [l.voz + 1.2, l.ac[0] + .1]; l.pasos = reparte(mezcla(5, 1, 3, 15, 7, 0), [l.ac[0] + .7, l.ac[1] - .1], 1, .72); l.gana = 3; l.parte = 1; }
{ const l = nivel(15); l.prende = [l.voz + .9, l.ac[0] + 1.3]; l.pasos = reparte(mezcla(6, 2, 4, 15, 31, .8), [l.ac[0] + 1.6, l.ac[1] - .1], 1, .74); l.gana = 4; l.parte = 2; }
// donde esta cada pieza en el segundo t: devuelve por pieza [ranura (con decimales), lado -1..1 del arco]
export function piezas(l, n, t) { const en = [...Array(n).keys()], o = en.map(i => [i, 0]); for (const { a, b, p } of l.pasos) { if (t <= a) break; const u = Math.min(1, (t - a) / (b - a)), s = u * u * (3 - 2 * u); for (const [x, y, lado] of p) { const i = en.indexOf(x), j = en.indexOf(y); o[i] = [x + (y - x) * s, lado * Math.sin(Math.PI * u)]; o[j] = [y + (x - y) * s, -lado * Math.sin(Math.PI * u)]; en[i] = -1; en[j] = -1; if (u >= 1) { en[i] = y; en[j] = x; o[i] = [y, 0]; o[j] = [x, 0]; } else { en[i] = y; en[j] = x; } } if (t < b) break; } return o; }
// nivel 7: tandas de peces. + entran, - salen
{ const l = nivel(7), T = [2, -1, 3, -2, 1, -1, 2, -2], d = (l.ac[1] - l.ac[0]) / T.length; l.tandas = T.map((q, i) => ({ q, a: l.ac[0] + i * d, b: l.ac[0] + (i + 1) * d })); }
// nivel 11: orden de los cristales (rojo, azul, verde, amarillo, violeta)
{ const l = nivel(11), d = l.accion / 5.3; l.orden = [1, 4, 0, 2, 3]; l.luces = l.orden.map((k, i) => ({ k, a: l.ac[0] + .1 + i * d, b: l.ac[0] + .1 + (i + .86) * d })); }
{ const l = nivel(19); l.cambio = [2, 5]; }
export const plan = () => ({ duration: DUR, dur: DUR, answer: 'largo-01', prefijo: 'largo1', voces: VOZ, cues: [] });
