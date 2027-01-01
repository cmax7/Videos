// Guion + simulacion de conduccion. Los autos no usan casillas: aceleran, frenan, adelantan y esquivan.
// El resultado se guarda en out/plan.json (ver guion.mjs) para que navegador, audio y verificacion usen exactamente lo mismo.
// Un solo motor, varios videos: VIDEO=autos-08 elige cual (sin nada: autos-07).
import { cierre } from '../../motor/comun/frases.mjs';
export const CAR = { w: 1.56, l: 3.2, k: .76 }, HZ = 120, BAR_W = 2.6;
const R_ = ['ROJO', '#ff5a48'], Y_ = '#ffd84a', E_ = '#ff6a5a';

const A7 = {
  id: 'autos-07', cars: 8, cols: 4, seed: 1, seeds: 40,
  // f: nervio de los autos. barreras: en que compas del tramo aparecen.
  fases: [
    { fase: 'intro', bars: 2, bpm: 120, env: 'costa', v: 58, f: .95 },
    { fase: 'show', bars: 1, bpm: 124, env: 'costa', v: 58, f: 1.0 },
    { fase: 'mix', bars: 4, bpm: 124, env: 'costa', v: 64, f: 1.25, barreras: [2.5] },
    { fase: 'mix', bars: 4, bpm: 130, env: 'tunel', v: 74, f: 1.35, barreras: [2.6] },
    { fase: 'mix', bars: 4, bpm: 138, env: 'ciudad', v: 84, f: 1.48, barreras: [2.2] },
    { fase: 'mix', bars: 7, bpm: 164, env: 'tormenta', v: 104, f: 1.95, barreras: [2.4, 5.2], evento: true },
    { fase: 'stop', bars: 2, bpm: 164 }, { fase: 'guess', bars: 2, bpm: 120 }, { fase: 'reveal', bars: 4, bpm: 124 },
    { fase: 'bucle', bars: 2, bpm: 124, env: 'costa', v: 100 }, // de la meta a la parrilla de salida: el ultimo cuadro es igual al primero
  ],
  voz: [
    { s: 0, c: 0, di: '¿Puedes seguir al auto rojo hasta el final?', ve: [[['¿Puedes seguir']], [['al auto '], R_, ['?']]], z: 84, dura: 1.75 },
    { s: 1, c: 0, di: '¡Arrancan!', ve: [[['¡YA!', '#5dff8f']]], z: 150, dura: .8 },
    { s: 2, c: 0, di: '¡Ahora todos son iguales!', ve: [[['Ahora todos son '], ['iguales', Y_]]], z: 72, dura: 1.5 },
    { s: 2, c: 1.9, di: '¡Cuidado con la barrera!', ve: [[['¡Cuidado!', Y_]]], z: 100, dura: 1.2 },
    { s: 2, c: 3.25, di: '¡Se acerca un túnel!', ve: [[['¡Viene un '], ['TÚNEL', Y_], ['!']]], z: 88, dura: 1.3 },
    { s: 3, c: 2.5, di: 'No lo pierdas de vista.', ve: [[['No lo pierdas de vista']]], z: 72, dura: 1.3 },
    { s: 4, c: 0, di: '¡Salieron! ¡Más rápido!', ve: [[['¡Más rápido!', Y_]]], z: 100, dura: 1.2 },
    { s: 4, c: 2.2, di: 'Ya casi llegan a la meta.', ve: [[['Ya casi llegan...']]], z: 80, dura: 1.4 },
    { s: 5, c: 0, di: '¡Oh, no! ¡Tormenta!', ve: [[['¡TORMENTA!', E_]]], z: 130, dura: 1.8 },
    { s: 5, c: 3, di: '¡No lo sueltes ahora!', ve: [[['¡No lo sueltes ahora!']]], z: 80, dura: 1.6 },
    { s: 6, c: 0, di: '¡Alto! ¡Llegaron a la meta!', ve: [[['¡Meta!', Y_]]], z: 120, dura: 1.8 },
    { s: 7, c: 0, di: '¿Dónde está? ¡Escribe tu número!', ve: [[['¿Dónde está el '], R_, ['?']], [['Escribe tu número ya', Y_]]], z: 68, dura: 2 },
    { s: 8, c: 0, di: '¡Era el {n}!', ve: [[['¡Era el '], ['{#}', Y_], ['!']]], z: 124, dura: .76 },
    { s: 8, c: .78, ...cierre('autos-07').acierto, dura: 1.3 },
    { s: 8, c: 2.14, ...cierre('autos-07').reta, dura: .94, vis: 'compartir' },
    { s: 8, c: 3.1, ...cierre('autos-07').sigue, dura: 9, vis: 'seguir' },
    { s: 9, c: 1.1, ...cierre('autos-07').bucle, dura: 9 },
  ],
};
// Hielo, tunel y volcan. Arranca en marcha (marcha: true): el auto se ve desde el primer cuadro mientras suena la pregunta y a la mitad pierde el color.
const AM = ['AMARILLO', '#ffd21f'], A8 = {
  id: 'autos-08', cars: 8, cols: 4, seed: 8, seeds: 40, marcha: true, auto: { hex: '#ffbe00', comunes: ['#c3cfe6', '#39f0d0', '#ff6fd0', '#9d7bff', '#ff7a5a', '#7dff6a'] }, musica: 1,
  fases: [
    { fase: 'intro', bars: 2, bpm: 124, env: 'artico', v: 62, f: 1.0, nivel: 1 },
    { fase: 'show', bars: 1, bpm: 124, env: 'artico', v: 62, f: 1.0 },
    { fase: 'mix', bars: 4, bpm: 124, env: 'artico', v: 66, f: 1.12, barreras: [2.4] },
    { fase: 'mix', bars: 4, bpm: 134, env: 'cueva', v: 78, f: 1.45, barreras: [2.6], nivel: 2 },
    { fase: 'mix', bars: 4, bpm: 144, env: 'volcan', v: 88, f: 1.6, barreras: [2.2] },
    { fase: 'mix', bars: 6, bpm: 168, env: 'erupcion', v: 108, f: 2.05, barreras: [1.6, 4.2], evento: true, nivel: 3 },
    { fase: 'stop', bars: 2, bpm: 168 }, { fase: 'guess', bars: 2, bpm: 120 }, { fase: 'reveal', bars: 4, bpm: 124 },
    { fase: 'bucle', bars: 2, bpm: 124, env: 'artico', v: 112, nivel: 1 },
  ],
  voz: [
    { s: 0, c: 0, di: '¿Puedes seguir al auto amarillo hasta el final?', ve: [[['¿Puedes seguir']], [['al auto '], AM, ['?']]], z: 84, dura: 1.6 },
    { s: 1, c: 0, di: '', ve: [[['¡YA!', '#5dff8f']]], z: 150, dura: .8 },
    { s: 2, c: 1.75, di: '¡Cuidado con las rocas!', ve: [[['¡Cuidado con las '], ['ROCAS', Y_], ['!']]], z: 84, dura: 1.2 },
    { s: 4, c: 0, di: '¡Entramos al volcán!', ve: [[['¡Entramos al '], ['VOLCÁN', '#ff8a3a'], ['!']]], z: 88, dura: 1.4 },
    { s: 5, c: 0, di: '¡Oh, no! ¡El volcán explotó!', ve: [[['¡ERUPCIÓN!', E_]]], z: 124, dura: 1.8 },
    { s: 6, c: 0, di: '', ve: [[['¡Meta!', Y_]]], z: 120, dura: 1.5 },
    { s: 7, c: 0, di: '¿Dónde está? ¡Escribe tu número!', ve: [[['¿Dónde está el '], AM, ['?']], [['Escribe tu número ya', Y_]]], z: 68, dura: 2 },
    { s: 8, c: 0, di: '¡Era el {n}!', ve: [[['¡Era el '], ['{#}', Y_], ['!']]], z: 124, dura: .74 },
    { s: 8, c: .76, ...cierre('autos-08').acierto, dura: 1.2 },
    { s: 8, c: 1.98, ...cierre('autos-08').reta, dura: .72, vis: 'compartir' },
    { s: 8, c: 2.72, ...cierre('autos-08').sigue, dura: 9, vis: 'seguir' },
    { s: 9, c: 1.0, ...cierre('autos-08').bucle, dura: 9 },
  ],
};
// Dos autos a la vez, el rojo y el amarillo de los videos anteriores. Misma estetica de neon con la puesta en escena nueva (pro: juegos/autos/pro.mjs).
const A9 = {
  id: 'autos-09', cars: 8, cols: 4, seed: 9, seeds: 40, marcha: true, pro: true, duo: ['#ff1420', '#ffcf00'], auto: { hex: '#ff1a24', comunes: ['#dfe6ff', '#39f0d0', '#ff8fdc', '#7fdcff', '#8dff7a'] }, musica: 0,
  fases: [
    { fase: 'intro', bars: 4, bpm: 124, env: 'neon', v: 58, f: .8 },
    { fase: 'show', bars: 1, bpm: 124, env: 'neon', v: 60, f: 1.0 },
    { fase: 'mix', bars: 4, bpm: 124, env: 'neon', v: 64, f: 1.05, barreras: [2.4] },
    { fase: 'mix', bars: 4, bpm: 130, env: 'tunel', v: 74, f: 1.2, barreras: [2.6] },
    { fase: 'mix', bars: 4, bpm: 138, env: 'costa', v: 84, f: 1.32, barreras: [2.2] },
    { fase: 'mix', bars: 5, bpm: 156, env: 'marejada', v: 100, f: 1.6, barreras: [2.4], evento: true },
    { fase: 'stop', bars: 2, bpm: 156 }, { fase: 'guess', bars: 2, bpm: 110 }, { fase: 'reveal', bars: 5, bpm: 124 },
    { fase: 'bucle', bars: 2, bpm: 124, env: 'neon', v: 104 },
  ],
  // w: grabacion (voces/Achird/autos09-*.wav); vs: segundo exacto dentro del tramo. Los textos van aparte de la voz.
  voz: [
    { s: 0, c: 0, di: '¿Tu mente puede seguir dos autos a la vez?', w: 'pregunta', vs: .15, ve: [[['¿Tu mente puede seguir']], [['DOS AUTOS', Y_], [' a la vez?']]], z: 80, dura: 1.29 },
    { s: 0, c: 1.31, di: 'Sigue al rojo y al amarillo. Cuando pierdan su color, no los sueltes.', w: 'explica', vs: 2.6, ve: [[['Sigue al '], ['ROJO', '#ff3b3b']], [['y al '], ['AMARILLO', '#ffd21f']]], z: 96, dura: .86 },
    { s: 0, c: 2.19, di: '', ve: [[['Cuando pierdan su color,']], [['¡no los sueltes!', Y_]]], z: 80, dura: 1.18 },
    { s: 0, c: 3.52, di: 'Listo... ¡ya!', w: 'listo', vs: 6.91, ve: [[['Listo...']]], z: 130, dura: .46 },
    { s: 1, c: 0, di: '', ve: [[['¡YA!', '#5dff8f']]], z: 230, dura: .5 },
    { s: 2, c: .1, di: '¡Ahora todos son iguales!', w: 'iguales', vs: .3, ve: [[['¡Ahora todos']], [['son '], ['IGUALES', '#ffffff'], ['!']]], z: 92, dura: .95 },
    { s: 4, c: .55, di: '¿Todavía los tienes a los dos?', w: 'tienes', vs: 1.05, ve: [[['¿Todavía los tienes']], [['A LOS DOS', Y_], ['?']]], z: 84, dura: 1.2 },
    { s: 5, c: .45, di: '¡Llegó la tormenta! ¡No los pierdas!', w: 'tormenta', vs: .8, ve: [[['¡Llegó la '], ['TORMENTA', '#ffb02e'], ['!']], [['No los pierdas']]], z: 92, dura: 1.45 },
    { s: 6, c: .95, di: '¿Dónde quedaron? Comenta tus dos números.', w: 'donde', vs: 1.55, ve: [[['¿Dónde quedaron?']]], z: 100, dura: 1.05 },
    { s: 7, c: 0, di: '', ve: [[['Comenta', Y_], [' tus']], [['DOS NÚMEROS']]], z: 96, dura: 1.98 },
    { s: 8, c: .1, di: 'El rojo, en el {n}. El amarillo, en el {m}.', w: 'revela', vs: .4, ve: [[['Rojo: ', '#ff5a5a'], ['{#}']], [['Amarillo: ', '#ffd21f'], ['{##}']]], z: 104, dura: 1.62 },
    { s: 8, c: 1.8, ...cierre('autos-09').reta, w: 'manda', vs: 3.62, dura: 1.6, vis: 'compartir' },
    { s: 8, c: 3.5, ...cierre('autos-09').sigue, w: 'sigue', vs: 6.95, dura: 1.45, vis: 'seguir' },
    { s: 9, c: .8, ...cierre('autos-09').bucle, w: 'bucle', vs: 1.8, dura: 1.2 },
  ],
};
// Dos autos, rojo y azul, y los colores mienten (pedido del jueves 31): tres niveles; en el 2, otros dos autos se pintan al cruzar una segunda pantalla; en el 3, un rayo cambia los falsos.
// estable: la camara se calcula entera y se suaviza; cada auto cambia de color justo donde lo corta la pantalla. falso: segundo del tramo `costa` en que llega la segunda pantalla.
const A10 = {
  id: 'autos-10', cars: 8, cols: 4, seed: 10, seeds: 90, titulo: '¿Tus ojos pueden con dos autos a la vez?', fijos: [6, 8], marcha: true, pro: true, estable: true, limpia: true, zona: [-23.5, 2.2], falso: 1.35, duo: ['#ff1420', '#0a5cff'], auto: { hex: '#ff1a24', comunes: ['#eef1ff'] }, musica: 0,
  fases: [
    { fase: 'intro', bars: 4, bpm: 124, env: 'neon', v: 60, f: .85, nivel: 1 },
    { fase: 'show', bars: .5, bpm: 124, env: 'neon', v: 62, f: 1.0 },
    { fase: 'mix', bars: 2.5, bpm: 126, env: 'neon', v: 68, f: 1.12 },
    { fase: 'mix', bars: 2.5, bpm: 132, env: 'tunel', v: 78, f: 1.25, barreras: [1.5] },
    { fase: 'mix', bars: 4.5, bpm: 140, env: 'costa', v: 88, f: 1.4, barreras: [3], nivel: 2 },
    { fase: 'mix', bars: 5, bpm: 156, env: 'marejada', v: 102, f: 1.64, barreras: [3], evento: true, nivel: 3 },
    { fase: 'stop', bars: 2, bpm: 156 }, { fase: 'guess', bars: 1.5, bpm: 110 }, { fase: 'reveal', bars: 5.5, bpm: 124 },
    { fase: 'bucle', bars: 2, bpm: 124, env: 'neon', v: 104, nivel: 1 },
  ],
  voz: [
    { s: 0, c: 0, di: '¿Tus ojos pueden con dos autos a la vez?', w: 'pregunta', vs: .08, ve: [[['¿Tus ojos pueden con']], [['DOS AUTOS', Y_], [' a la vez?']]], z: 82, dura: 1.24 },
    { s: 0, c: 1.27, di: 'Sigue al rojo y al azul. Cuando crucen la pantalla, pierden su color.', w: 'explica', vs: 2.5, ve: [[['Sigue al '], ['ROJO', '#ff4040']], [['y al '], ['AZUL', '#4b9bff']]], z: 100, dura: .74 },
    { s: 0, c: 2.03, di: '', ve: [[['Cuando crucen la pantalla,']], [['PIERDEN SU COLOR', Y_]]], z: 84, dura: 1.28 },
    { s: 0, c: 3.42, di: '¿Listo?', w: 'listo', vs: 6.66, ve: [[['¿Listo?']]], z: 130, dura: .55 },
    { s: 1, c: 0, di: '¡Ya!', w: 'ya', vs: .02, ve: [[['¡YA!', '#5dff8f']]], z: 230, dura: .45 },
    { s: 2, c: .28, di: '¡Nivel uno! Ahora son todos iguales.', w: 'nivel1', vs: .56, ve: [[['¡NIVEL '], ['1', '#5dff8f'], ['!']], [['todos IGUALES']]], z: 104, dura: 1.25 },
    { s: 3, c: .5, di: '¿Los tienes? Bien... esto recién empieza.', w: 'recien', vs: .85, ve: [[['¿Los tienes?', Y_]], [['Esto recién empieza']]], z: 84, dura: 1.9 },
    { s: 4, c: 1.0, di: '¡Nivel dos! Esos colores son falsos, ¡no les creas!', w: 'nivel2', vs: 1.72, ve: [[['¡NIVEL '], ['2', '#ffd23a'], ['!']], [['esos son '], ['FALSOS', '#ffd23a']]], z: 104, dura: 1.85 },
    { s: 4, c: 3.12, di: 'Los tuyos siguen blancos.', w: 'blancos', vs: 5.36, ve: [[['Los tuyos siguen']], [['BLANCOS']]], z: 92, dura: 1.15 },
    { s: 5, c: .15, di: '¡Nivel tres! ¡Tormenta!', w: 'nivel3', vs: .26, ve: [[['¡NIVEL '], ['3', E_], ['!']], [['TORMENTA', '#ffb02e']]], z: 108, dura: 1.15 },
    { s: 5, c: 1.52, di: '¡Cambiaron los falsos! ¡No los sueltes!', w: 'cambio', vs: 2.44, ve: [[['¡CAMBIARON', '#ffd23a']], [['los falsos!']]], z: 104, dura: 1.3 },
    { s: 5, c: 3.5, di: '¡Ya casi! ¡No parpadees!', w: 'casi', vs: 5.42, ve: [[['¡No '], ['PARPADEES', Y_], ['!']]], z: 92, dura: 1.2 },
    { s: 6, c: 0, di: '¡Alto!', w: 'alto', vs: .04, ve: [[['¡ALTO!', Y_]]], z: 150, dura: .55 },
    { s: 6, c: .95, di: '¿Dónde quedaron? ¡Comenta tus dos números!', w: 'donde', vs: 1.5, ve: [[['¿Dónde quedaron?']]], z: 100, dura: 1.05 },
    { s: 7, c: 0, di: '', ve: [[['Comenta', Y_], [' tus']], [['DOS NÚMEROS']]], z: 100, dura: 1.46 },
    { s: 8, c: .1, di: '¡El rojo, en el {n}! ¡Y el azul, en el {m}!', w: 'revela', vs: .28, ve: [[['Rojo: ', '#ff5a5a'], ['{#}']], [['Azul: ', '#5aa6ff'], ['{##}']]], z: 110, dura: 1.68 },
    { s: 8, c: 1.82, di: 'Mándaselo a tu prima. A ver si falla.', w: 'prima', vs: 3.58, ve: [[['Mándaselo', Y_], [' a tu '], ['PRIMA', '#ff8fd0']], [['A ver si falla']]], z: 88, dura: 1.44, vis: 'compartir' },
    { s: 8, c: 3.2, di: 'Y si llegaste hasta acá... ¡feliz año nuevo! Gracias por jugar.', w: 'saludo', vs: 6.2, ve: [[['Y si llegaste']], [['hasta acá...', Y_]]], z: 92, dura: .78 },
    { s: 8, c: 4.02, di: '', ve: [[['¡FELIZ AÑO NUEVO!', Y_]], [['Gracias por jugar']]], z: 98, dura: 1.44, fiesta: 1 },
    { s: 9, c: .02, di: 'Y sígueme, porque mañana habrá más retos.', w: 'sigue3', vs: .0, ve: [[['Sígueme', Y_], [' porque mañana']], [['habrá MÁS RETOS']]], z: 88, dura: 1.66, vis: 'seguir' },
  ],
};
export const VIDEOS = Object.fromEntries([A7, A8, A9, A10].map(v => [v.id, v])), VIDEO = VIDEOS[globalThis.process?.env?.VIDEO || 'autos-07']; if (!VIDEO) throw new Error('No existe ese video');
const NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cl = (x, a, b) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u, 0, 1); return u * u * (3 - 2 * u); };

const parrilla = i => [(i % 4 - 1.5) * 3.15, -4.5 - Math.floor(i / 4) * 9 - (i % 2) * 4.5];
const borde = (z, X) => X - Math.max(0, z + 6) * .22;
function simulate(P, seed) {
  let azar = rng(seed); const R = () => azar(), n = P.cars, sub = 2, dt = 1 / (HZ * sub), X = 5.75, [Z0, Z1] = P.zona || [-27, 3.2], total = Math.ceil(P.revealEnd * HZ) + 4;
  const c = [...Array(n)].map((_, i) => ({ x: parrilla(i)[0], z: parrilla(i)[1], vx: 0, vz: 0, gx: 0, gz: 0, until: 0 }));
  const target = P.duo ? 1 : Math.floor(R() * Math.min(4, n)), par = P.duo ? [1, 2] : [target], T = c.map(() => []); let asign = null, esq = [], fotos = [], intentos = 0, lento = 0;
  const nueva = (a, t, f) => { // decide a donde quiere ir: cruza la pista, ataca o se deja caer
    let best = -1e9; for (let k = 0; k < 7; k++) { const z = Z0 + R() * (Z1 - Z0), x = (R() * 2 - 1) * (borde(z, X) - .2), viaje = Math.abs(x - a.x) + Math.abs(z - a.z) * .35; let hueco = 9; for (const b of c) if (b !== a) hueco = Math.min(hueco, Math.hypot((b.gx - x) * 1.6, (b.gz - z) * .8)); const q = Math.min(viaje, 9) * .8 + hueco * 1.9 + Math.abs(x - a.x) * .5; if (q > best) { best = q; a.gx = x; a.gz = z; } }
    a.until = t + (.75 + R() * 1.0) / f;
  };
  let clash = 0;
  for (let k = 0; k < total; k++) {
    const t0 = k / HZ; if (k % 24 === 0 && fotos.length === k / 24) fotos.push({ c: c.map(a => ({ ...a })), esq: [...esq], asign, lento });
    if (t0 >= P.partida) for (let s = 0; s < sub; s++) {
      const t = t0 + s * dt, g = P.segAt(t), fin = t >= P.stopT, f = fin ? 1.6 : g.f + (P.segs[g.idx + 1]?.f > g.f && g.t + g.d - t < .4 ? .1 : 0), D = P.distAt(t);
      if (fin && !asign) { // frenada: reparte las casillas numeradas por cercania
        const F = P.finals, idx = c.map((_, i) => i); let best = 1e9;
        const cost = q => q.reduce((a, j, i) => a + (F[j][0] - c[i].x) ** 2 * 1.6 + (F[j][1] - c[i].z) ** 2, 0);
        for (let tr = 0; tr < 30; tr++) { const q = [...idx]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } let co = cost(q), ok = true; while (ok) { ok = false; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { [q[i], q[j]] = [q[j], q[i]]; const d = cost(q); if (d < co - 1e-9) { co = d; ok = true; } else [q[i], q[j]] = [q[j], q[i]]; } } if (co < best) { best = co; asign = q; } }
      }
      P.obs.forEach((o, q) => { // a ~1 s de la barrera cada auto elige lado y hueco
        if (esq[q] || t < o.t - (g.evento ? 1.3 : 1.45)) return;
        const col = o.x === 0 ? [-3.9, 3.9] : [o.x - Math.sign(o.x) * 2.75, o.x - Math.sign(o.x) * 5.9, o.x + Math.sign(o.x) * 2.75].map(x => cl(x, -5.1, 5.1)), cupo = o.x === 0 ? [4, 4] : [4, 4, 0], lleno = col.map(() => 0), plan = Array(n);
        const pares = c.flatMap((a, i) => col.map((x, k) => [Math.abs(a.x - x) + R() * .8, i, k])).sort((u, v) => u[0] - v[0]);
        for (const [, i, k] of pares) if (!plan[i] && lleno[k] < cupo[k]) { plan[i] = { x: col[k], k, z: c[i].z }; lleno[k]++; }
        col.forEach((_, k) => { const g = plan.filter(e => e.k === k).sort((u, v) => v.z - u.z); for (let r = 0; r < 40; r++) { for (let i = 1; i < g.length; i++) { const f = 6.2 - (g[i - 1].z - g[i].z); if (f > 0) { g[i - 1].z += f / 2; g[i].z -= f / 2; } } if (g.length) { const hi = g[0].z - Z1, lo = Z0 - g.at(-1).z; if (hi > 0) g[0].z -= hi; if (lo > 0) g.at(-1).z += lo; } } });
        const al = R() < .5 ? 1 : 0; col.forEach((_, k) => { const g = plan.filter(e => e.k === k).sort((u, v) => v.z - u.z), m = g.length; g.forEach((e, i) => { e.t = t; e.z1 = k === al ? Z0 + 1 + (m - 1 - i) * 5.9 : Z1 - 1.5 - i * 5.9; }); });
        esq[q] = plan;
      });
      const A = c.map((a, i) => {
        let esquiva = false; a.muro = null;
        if (fin) { a.gx = P.finals[asign[i]][0]; a.gz = P.finals[asign[i]][1]; } else {
          const q = P.obs.findIndex((o, q) => esq[q] && a.z - (-13 + D - o.D) > -3.6);
          if (q >= 0) { const o = P.obs[q], lado = Math.sign(esq[q][i].x - o.x), libre = (a.x - o.x) * lado > 2.45;
const e = esq[q][i]; a.gx = e.x + Math.sin(t * 5 + i * 2) * .5; a.gz = e.z + (e.z1 - e.z) * sm((t - e.t - .15) / 1.3); a.until = t + R() * .15; esquiva = true; a.muro = [o.x, lado, libre]; } else if (t >= a.until || Math.abs(a.gx - a.x) + Math.abs(a.gz - a.z) * .5 < 1.1) nueva(a, t, f);
        }
        const Vx = 6.6 * f, Vz = 9.5 * f;
        let ax = cl((cl((a.gx - a.x) * (fin ? 3.2 : esquiva ? 4 : 2.6), -Vx, Vx) - a.vx) * 7, -34 * f, 34 * f), az = cl((cl((a.gz - a.z) * (fin ? 3.0 : esquiva ? 3.2 : 1.9), -Vz, Vz) - a.vz) * 5, -30 * f, 30 * f);
        for (let j = 0; j < n; j++) if (j !== i) {
          const b = c[j]; let m = 0, ux = 0, uz = 0;
          for (const tau of [0, .16, .34]) { const dx = a.x - b.x + (a.vx - b.vx) * tau, dz = a.z - b.z + (a.vz - b.vz) * tau, W = fin ? 2.1 : 3.0, L = fin ? 4.2 : 6.0, d = Math.hypot(dx / W, dz / L) || .01; if (d < 1.12) { const w = (1.12 - d) * (tau ? 1 : 1.7); m += w; const sx = Math.abs(dx) < .25 ? (i < j ? -1 : 1) * .6 : dx / W / d; ux += w * sx; uz += w * dz / L / d; } }
          ax += ux * 150 * Math.sqrt(f); az += uz * 120 * Math.sqrt(f);
        }
        if (a.x > X) ax -= (a.x - X) * 160; if (a.x < -X) ax -= (a.x + X) * 160; if (a.z > Z1) az -= (a.z - Z1) * 60; if (a.z < Z0) az -= (a.z - Z0) * 60;
        return [ax, az];
      });
      c.forEach((a, i) => { a.vx = cl(a.vx + A[i][0] * dt, -11 * f, 11 * f); a.vz = cl(a.vz + A[i][1] * dt, -15 * f, 15 * f); });
      // distancia de seguridad: la velocidad de acercamiento nunca supera lo que permite el hueco libre
      for (let it = 0; it < 12; it++) {
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const a = c[i], b = c[j], dx = a.x - b.x, dz = a.z - b.z, gx = Math.abs(dx) - 1.85, gz = Math.abs(dz) - 3.8;
          if (gx > 3 || gz > 5) continue;
          if (gx * 1.5 >= gz) { const s = Math.sign(dx) || 1, ex = -(a.vx - b.vx) * s - gx * 9; if (ex > 0) { a.vx += s * ex / 2; b.vx -= s * ex / 2; } }
          else { const s = Math.sign(dz) || 1, ex = -(a.vz - b.vz) * s - gz * 7; if (ex > 0) { a.vz += s * ex / 2; b.vz -= s * ex / 2; } }
        }
        for (const a of c) { if (a.muro && a.muro[2]) { const [ox, l] = a.muro, h = (a.x - ox) * l - 2.38; if (a.vx * l < -h * 9) a.vx = -h * 9 * l; } const Xb = borde(a.z, X) + .25; a.vx = cl(a.vx, -(a.x + Xb) * 9, (Xb - a.x) * 9); a.vz = cl(a.vz, -(a.z - Z0 + 1.5) * 7, (Z1 + 1 - a.z) * 7); }
      }
      c.forEach(a => { a.x += a.vx * dt; a.z += a.vz * dt; });
    }
    if (asign) { const u = sm((t0 - P.stopT - P.stopD * .55) / (P.stopD * .3)); c.forEach((a, i) => { if (u > 0) { const F = P.finals[asign[i]]; a.x += (F[0] - a.x) * u * .12; a.z += (F[1] - a.z) * u * .12; if (u >= 1) { a.x = F[0]; a.z = F[1]; a.vx = a.vz = 0; } } }); }
    c.forEach((a, i) => T[i].push([+a.x.toFixed(4), +a.z.toFixed(4)]));
    for (let i = 0; i < n; i++) { for (let j = i + 1; j < n; j++) if (Math.abs(c[i].x - c[j].x) < CAR.w + .04 && Math.abs(c[i].z - c[j].z) < CAR.l + .05) clash++; const D = P.distAt(t0); for (const o of P.obs) if (Math.abs(c[i].x - o.x) < (CAR.w + BAR_W) / 2 && Math.abs(c[i].z - (-13 + D - o.D)) < 2.4) clash++; }
    if (k % 6 === 0 && k > P.drain * HZ + 72 && k < P.stopT * HZ) { let m = 0; for (let i = 0; i < n; i++) m += Math.hypot(T[i][k][0] - T[i][k - 60][0], (T[i][k][1] - T[i][k - 60][1]) * .6); lento = m / n < 1.15 ? lento + 1 : 0; }
    if (clash > 0 || lento > 8) { // rebobina y prueba otra maniobra
      if (++intentos > 260) return { clash: 1, k }; const atras = 6 + Math.floor((intentos % 12) * .9), q = Math.max(0, Math.floor(k / 24) - atras), F = fotos[q]; fotos.length = q + 1; clash = 0; azar = rng(seed * 7919 + intentos); lento = 0;
      c.forEach((a, i) => { Object.assign(a, F.c[i]); a.until = 0; }); esq = [...F.esq]; asign = F.asign; T.forEach(x => x.length = q * 24); k = q * 24 - 1;
    }
  }
  // adelantamientos y cruces de carril reales (cerca uno del otro)
  const ev = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = 1; k < P.stopT * HZ; k++) { const [a, b, p, q] = [T[i][k], T[j][k], T[i][k - 1], T[j][k - 1]]; const cx = (a[0] - b[0]) * (p[0] - q[0]) < 0 && Math.abs(a[1] - b[1]) < 9, cz = (a[1] - b[1]) * (p[1] - q[1]) < 0 && Math.abs(a[0] - b[0]) < 5; if (cx || cz) ev.push({ t: k / HZ, i, j, x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, tipo: cx ? 'cruce' : 'adelanta' }); }
  const mix = ev.filter(e => e.t >= P.drain), mio = mix.filter(e => par.includes(e.i) || par.includes(e.j)), menos = Math.min(...par.map(k => mix.filter(e => e.i === k || e.j === k).length));
  let peor = 0, muertos = 0; { const V = 60; for (let k = Math.ceil(P.drain * HZ), run = 0; k + V < P.stopT * HZ; k += 12) { let m = 0; for (let i = 0; i < n; i++) m += Math.hypot(T[i][k + V][0] - T[i][k][0], (T[i][k + V][1] - T[i][k][1]) * .6); m /= n; if (m < 1.15) { run += .1; muertos += .1; } else run = 0; peor = Math.max(peor, run); } }
  let aire = 0, na = 0; for (let k = Math.ceil(P.drain * HZ); k < P.stopT * HZ; k += 12) for (let i = 0; i < n; i++) { let m = 1e9; for (let j = 0; j < n; j++) if (j !== i) m = Math.min(m, Math.hypot(Math.max(0, Math.abs(T[i][k][0] - T[j][k][0]) - CAR.w), Math.max(0, Math.abs(T[i][k][1] - T[j][k][1]) - CAR.l))); aire += m; na++; }
  return { aire: aire / na, peor, muertos, clash: 0, target, par, menos, T, ev, asign, cruces: mix.length, mios: mio.length, miosEv: mio.filter(e => e.t >= P.eventT).length };
}

// Regreso a la parrilla: el rojo vuelve a su sitio y los demas (que se ven iguales) ocupan los otros lugares sin tocarse
function regreso(P, best) {
  const n = P.cars, F = P.finals.map((_, j) => best.asign.indexOf(j)), ini = best.asign.map(j => P.finals[j]), D = P.duration - P.bucleT, R = rng(2024), otros = [...Array(n).keys()].filter(i => !best.par.includes(i)); let top = null;
  const pos = (m, i, u) => { const s = sm((u - .15) / (D - (P.marcha ? .45 : 1.05))), b = Math.sin(Math.PI * s), q = parrilla(m.d[i]); return [ini[i][0] + (q[0] - ini[i][0]) * s + m.ax[i] * b, ini[i][1] + (q[1] - ini[i][1]) * s + m.az[i] * b]; };
  for (let k = 0; k < 30000; k++) {
    const libres = [...otros], d = Array(n); best.par.forEach(k => { d[k] = k; }); const orden = otros.map(i => [R(), i]).sort((a, b) => a[0] - b[0]); for (const [, i] of orden) { let b = 0, bc = 1e9; libres.forEach((l, q) => { const g = parrilla(l), c = Math.abs(g[0] - ini[i][0]) + Math.abs(g[1] - ini[i][1]) * .4 + R() * 5; if (c < bc) { bc = c; b = q; } }); d[i] = libres.splice(b, 1)[0]; }
    const m = { d, ax: d.map(() => (R() * 2 - 1) * 1.8), az: d.map(() => -R() * 12 + 2) }; let gap = 9, mov = 0;
    for (let s = 1; s < 30 && gap > .5; s++) { const A = d.map((_, i) => pos(m, i, D * s / 30)); for (let i = 0; i < n; i++) { if (Math.abs(A[i][0]) > borde(A[i][1], 5.75) || A[i][1] > 1) gap = 0; for (let j = i + 1; j < n; j++) gap = Math.min(gap, Math.max(Math.abs(A[i][0] - A[j][0]) - CAR.w, (Math.abs(A[i][1] - A[j][1]) - CAR.l) * .7)); } }
    if (gap <= .5) continue; for (let i = 0; i < n; i++) mov += Math.abs(m.ax[i]) * .6 + Math.abs(m.az[i]) * .1 + Math.abs(parrilla(d[i])[0] - ini[i][0]) * .15; const nota = Math.min(gap, .9) * 6 + mov; if (!top || nota > top.nota) top = { ...m, nota, gap };
  }
  if (!top) throw new Error('sin regreso limpio'); const k0 = Math.round(P.bucleT * HZ), k1 = Math.ceil(P.duration * HZ) + 8;
  best.T.forEach((A, i) => { A.length = k0; for (let k = k0; k <= k1; k++) { const u = Math.min(D, k / HZ - P.bucleT), q = pos(top, i, Math.max(0, u)); A.push([+q[0].toFixed(4), +q[1].toFixed(4)]); } }); return top;
}

export function build(video = VIDEO, log = () => {}) {
  let t = 0; const beats = [], segs = video.fases.map((s, idx) => {
    const beat = 60 / s.bpm, g = { ...s, idx, beat, t, d: s.bars * 4 * beat }; for (let b = 0; b < s.bars * 4; b++) beats.push({ t: t + b * beat, d: beat, fase: s.fase, seg: idx, bar: b >> 2, b: b & 3, bars: s.bars, bpm: s.bpm, evento: !!s.evento }); t += g.d; return g;
  });
  const by = f => segs.find(s => s.fase === f), st = by('stop'), mix = segs.filter(s => s.fase === 'mix'), ev = segs.find(s => s.evento);
  const P = { id: video.id, marcha: !!video.marcha, pro: !!video.pro, duo: video.duo, auto: video.auto, musica: video.musica || 0, efectos: video.efectos, ...(video.zona ? { zona: video.zona, estable: video.estable, limpia: video.limpia } : {}), ruta: [...new Set(video.fases.map(s => s.env).filter(Boolean))], niveles: segs.filter(s => s.nivel).map(s => [s.t, s.nivel]), partida: video.marcha ? 0 : segs[1].t, cars: video.cars, segs, beats, duration: t, revealEnd: by('bucle').t, bucleT: by('bucle').t, goT: segs[1].t, drain: video.marcha && !video.pro ? segs[1].t - .45 : mix[0].t, eventT: ev.t, stopT: st.t, stopD: st.d, guessT: by('guess').t, guessD: by('guess').d, revealT: by('reveal').t };
  const t0fin = t - .12; P.segAt = t => { let g = segs[0]; for (const q of segs) if (t >= q.t - 1e-6) g = q; return g; };
  const vb = by('bucle').v, db = by('bucle').d; P.speedAt = t => { if (t >= P.bucleT) { const s = sm((t - P.bucleT - .1) / 1.4), q = sm((t0fin - t) / 1.35); return P.marcha ? s * (segs[0].v + (vb - segs[0].v) * q) : vb * s * q; } let v = segs[0].v; for (const m of mix) v += (m.v - segs[m.idx - 1].v) * sm((t - m.t) / .6); if (!P.marcha) v *= sm((t - segs[1].t) / 1.7) * .999; return t < st.t ? v : v * (1 - sm((t - st.t) / (st.d * .62))); };
  P.dist = [0]; for (let k = 1; k <= t * HZ + 8; k++) P.dist.push(P.dist[k - 1] + (P.speedAt((k - 1) / HZ) + P.speedAt(k / HZ)) / 2 / HZ);
  P.distAt = t => { const u = cl(t * HZ, 0, P.dist.length - 1.001), i = Math.floor(u); return P.dist[i] + (P.dist[i + 1] - P.dist[i]) * (u - i); };
  const Q = rng(77); P.obs = segs.flatMap(s => (s.barreras || []).map((b, k) => { const to = s.t + b * 4 * s.beat; return { t: to, D: P.distAt(to), x: (Q() < .5 ? -1 : 1) * (3.0 + Q() * .6) }; }));
  P.finals = []; for (let r = 1; r >= 0; r--) for (let x = 0; x < video.cols; x++) P.finals.push([(x - (video.cols - 1) / 2) * 3.15, -r * 6.8 - 6.5]);
  let best = null, ok = 0; for (let k = 0; k < video.seeds; k++) { const s = simulate(P, video.seed * 10000 + k); if (s.clash) continue; ok++; if (video.respuestas && !video.respuestas.includes(s.asign[s.target] + 1)) continue; if (video.fijos && (s.asign[1] + 1 !== video.fijos[0] || s.asign[2] + 1 !== video.fijos[1])) continue; if (video.duo && Math.abs(s.asign[1] - s.asign[2]) === 1 && s.asign[1] >> 2 === s.asign[2] >> 2) continue; const nota = (video.duo ? s.menos * 6 : 0) + s.mios * 3 + s.miosEv * 3 + s.cruces * .6 - s.muertos * 40 - s.peor * 60 + s.aire * 60; if (!best || nota > best.nota) best = { ...s, nota, semilla: k }; }
  if (!best) throw new Error('ninguna simulacion limpia'); const vuelta = regreso(P, best); log(`regreso a la parrilla con ${vuelta.gap.toFixed(2)} m libres`); log(`simulaciones limpias ${ok}/${video.seeds}, elegida ${best.semilla}`);
  if (video.falso) { // los dos falsos de cada nivel: los que van mas cerca de los verdaderos en ese momento
    const co = segs.find(s => s.env === 'costa'), otros = [...Array(video.cars).keys()].filter(i => !best.par.includes(i)), cerca = (t, no) => { const k = Math.round(t * HZ), usa = []; for (const q of best.par) { const d = i => Math.hypot(best.T[i][k][0] - best.T[q][k][0], (best.T[i][k][1] - best.T[q][k][1]) * .6); usa.push(otros.filter(i => !usa.includes(i) && !no.includes(i)).sort((a, b) => d(a) - d(b))[0]); } return usa; };
    P.falsoT = co.t + video.falso; P.cambioT = ev.t + 6 * ev.beat; const a = cerca(P.falsoT, []); P.falsos = [a, cerca(P.cambioT, a)]; }
  const answer = best.asign[best.target] + 1, dos = best.par.map(k => best.asign[k] + 1);
  const cues = video.voz.map(v => { const g = segs[v.s], a = g.t + v.c * 4 * g.beat; return { ...(v.w ? { w: v.w, va: g.t + v.vs } : {}), a, b: Math.min(g.fase === 'mix' ? st.t : video.estable && g.fase === 'reveal' ? t : g.t + g.d, a + v.dura * 4 * g.beat), di: v.di.replace('{n}', NUM[answer]).replace('{m}', NUM[dos[1]]), ve: v.ve.map(l => l.map(([x, k]) => [x.replace('{#}', answer).replace('{##}', dos[1]), k])), z: v.z, vis: v.vis, ...(v.fiesta ? { fiesta: 1 } : {}) }; });
  const { segAt, speedAt, distAt, ...datos } = P; const speed = P.dist.map((_, k) => +P.speedAt(k / HZ).toFixed(3));
  datos.finD = P.distAt(P.duration); datos.metaD = P.distAt(P.bucleT);
  return { ...datos, speed, dist: P.dist.map(x => +x.toFixed(4)), target: best.target, par: best.par, dos, answer, numberOf: best.asign.map(x => x + 1), T: best.T, ev: best.ev, cues, resumen: { cruces: best.cruces, mios: best.mios, miosEvento: best.miosEv, aire: best.aire, pausa: best.peor, muertos: best.muertos } };
}
// Lecturas puras sobre el plan ya calculado
const muestra = (A, t) => { const u = cl(t * HZ, 0, A.length - 1.001), i = Math.floor(u), f = u - i; return A[i] + (A[i + 1] - A[i]) * f; };
export const distAt = (p, t) => muestra(p.dist, t), speedAt = (p, t) => muestra(p.speed, t);
export function carAt(p, i, t) { const A = p.T[i], u = cl(t * HZ, 0, A.length - 1.001), k = Math.floor(u), f = u - k; return [A[k][0] + (A[k + 1][0] - A[k][0]) * f, A[k][1] + (A[k + 1][1] - A[k][1]) * f]; }
export const segAt = (p, t) => { let g = p.segs[0]; for (const q of p.segs) if (t >= q.t - 1e-6) g = q; return g; };
export function beatAt(p, t) { let lo = 0, hi = p.beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (p.beats[m].t <= t + 1e-9) lo = m; else hi = m - 1; } const b = p.beats[lo]; return { ...b, f: (t - b.t) / b.d }; }
