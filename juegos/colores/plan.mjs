// AGILIDAD MENTAL: di el COLOR, no la palabra (efecto Stroop), al pulso de la cancion. En el nivel 3 se apaga la luz: con la luz apagada se lee la palabra. Se entrena: cada vuelta sale mejor.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const VIDEO = { id: 'colores-01', titulo: '¿Quién manda, tus ojos o tu mente?' }, B = 1.92, P = B / 4, DUR = 22 * B;   // B: compas; P: pulso (125 por minuto)
const Y = '#ffd27a', R = '#ff6a5a';
export const C = { ROJO: '#e8102c', AZUL: '#1450ff', VERDE: '#0cae3e', AMARILLO: '#ffc000', ROSA: '#ff43b4' }, NOM = Object.keys(C);
const N1 = 3 * B, N2 = 7 * B, N3 = 12 * B, FIN = 18 * B;   // comienzo de cada nivel y final del juego
export const T = { explica: 2.42, listo: 4.88, ya: N1 - .25, nivel2: N2, regla: N2 + 7.2 + .06, apaga: N2 + 7.2 + .82, nivel3: N3, alto: FIN, comenta: FIN + .35, manda: FIN + 2.3, sigue: FIN + 5.2, vuelve: DUR - 1.1 };
// ---- las palabras: [segundo en que cae, palabra escrita, color con que esta pintada, luz (1 encendida: di el color; 0 apagada: lee la palabra)]
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const PALABRAS = (() => { const r = rng(29), L = []; let a = 'VERDE', b = 'ROJO', ult = '';
  const pon = (t, luz, pal, col) => { if (!pal) do { pal = NOM[Math.floor(r() * 5)]; col = NOM[Math.floor(r() * 5)]; } while (pal === col || pal === a || col === b || L.slice(-2).some(q => q.dice === (luz ? col : pal)) || L.slice(-4).some(q => q.pal === pal && q.col === col)); a = pal; b = col; ult = luz ? col : pal; L.push({ t: +t.toFixed(3), pal, col, luz, dice: ult }); };
  pon(0, 1, 'ROJO', 'AZUL'); pon(2 * B - 1.9, 1, 'VERDE', 'ROSA'); pon(2 * B - .55, 1, 'AZUL', 'AMARILLO');   // el gancho ya juega
  for (let i = 0; i < 8; i++) pon(N1 + i * 2 * P, 1); for (let i = 0; i < 10; i++) pon(N2 + i * 1.5 * P, 1);
  pon(T.apaga + .3, 0, 'ROJO', 'VERDE');   // ejemplo de la regla nueva, con su respuesta
  const luces = [0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1]; luces.forEach((z, i) => pon(N3 + (i < 5 ? i * 2 * P : 10 * P + (i - 5) * 1.75 * P), z)); return L; })();
export const JUEGO = PALABRAS.filter(p => p.t >= N1 && !(p.t > N2 + 7 && p.t < N3 - .01)), TRAMOS = [[N1, N1 + 16 * P], [N2, N2 + 15 * P], [N3, FIN]];
export const hasta = i => { const s = PALABRAS[i].t, n = PALABRAS[i + 1]?.t ?? FIN; return s > N2 && s < T.regla ? Math.min(n, s + .72) : s < N1 && n - s > 2 ? s + 1.5 : n; };   // cuando la siguiente la saca de un golpe
export const luz = t => { const f = x => { let v = 1; for (const p of PALABRAS) if (t >= p.t - x) v = p.luz; if (t >= FIN - .02) v = 1; return v; }; if (t >= T.apaga && t < N3 - .1) return 0; const a = f(.16), b = f(.02); return (a + b) / 2; };
export const PREFIJO = 'colores', VOZ = [['pregunta', .04, '¿Quién manda, tus ojos o tu mente?'], ['explica', T.explica, 'Di en voz alta el color, no la palabra.'], ['listo', T.listo, 'Listo...'], ['ya', T.ya, '¡Ya!'], ['rapido', N2 - .85, '¡Más rápido!'], ['regla', T.regla, 'Y si se apaga la luz, lee la palabra.'],
  ['comenta', T.comenta, 'Comenta en qué nivel se te enredó la lengua.'], ['manda', T.manda, 'Y mándaselo a un amigo, a ver si no se enreda.'], ['sigue', T.sigue, '¡Sígueme y repítelo: ahora te va a salir mejor!']];
export const cues = [
  { a: 0, b: T.explica - .05, ve: [[['¿Quién manda,']], [['tus ojos', Y], [' o '], ['tu mente', R], ['?']]], z: 84 }, { a: T.explica, b: T.listo - .05, ve: [[['Di en voz alta']], [['el COLOR', Y], [', no la palabra']]], z: 80 }, { a: T.listo, b: T.ya - .03, ve: [[['Listo...']]], z: 110 }, { a: T.ya, b: T.ya + .55, ve: [[['¡YA!', Y]]], z: 160 },
  { a: T.regla, b: N3 - .12, ve: [[['Si se apaga la luz,']], [['lee la '], ['PALABRA', Y]]], z: 84, y: 400 },
  { a: T.comenta, b: T.manda - .05, ve: [[['Comenta', Y], [' en qué nivel']], [['se te '], ['enredó', R], [' la lengua']]], z: 74, vis: 'escribir', texto: 'En el nivel 3...', k: 1.25 }, { a: T.manda, b: T.sigue - .05, ve: [[['Mándaselo', Y], [' a un amigo,']], [['a ver si no se enreda']]], z: 76, vis: 'compartir', texto: 'todo', k: 1.25 },
  { a: T.sigue, b: DUR - .2, ve: [[['Sígueme', Y], [' y repítelo:']], [['ahora te sale '], ['mejor', Y]]], z: 78, vis: 'seguir', k: 1.15 }];
export const plan = () => ({ duration: DUR, dur: DUR, B, answer: PALABRAS.length, cues, voces: VOZ, prefijo: PREFIJO, momentos: T, PALABRAS: PALABRAS.map((p, i) => ({ ...p, fin: +hasta(i).toFixed(3) })) });
