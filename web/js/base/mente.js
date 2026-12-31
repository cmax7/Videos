// Puntaje mental: de 0 a 1000, cuánto ha avanzado la persona en estos juegos. Se compara solo consigo misma. No es una prueba de inteligencia ni de salud.
import { JUEGOS, CAPACIDADES } from '../juegos/lista.js';
import * as pro from './progreso.js';
// Cada juego vale hasta 100: 60 por el nivel, 20 por las estrellas, 10 por ganar seguido y 10 por responder más rápido que al principio.
// Los primeros niveles suben mucho y los altos, de a poco: siempre queda algo por subir.
export function delJuego(id, mas = 0) {
  const { nivel: n0 } = pro.delJuego(id), n = n0 + mas; if (!n) return { total: 0, nivel: 0, estrellas: 0, precision: 0, rapidez: 0 };
  const L = 1 - Math.exp(-n / 9), e = (pro.sumaEstrellas(id) + mas) / (3 * n), ws = pro.semanasDe(id), u = ws.at(-1), p = ws[0], g = u ? (u.g + 1) / (u.k + 2) : .5, t0 = p?.m ? p.t / p.m : 0, t1 = u?.m ? u.t / u.m : 0, r = t0 && ws.length > 1 ? Math.max(0, Math.min(1, (t0 - t1) / t0 / .4)) : 0;
  const x = { nivel: 60 * L, estrellas: 20 * L * Math.max(0, (e - 1 / 3) * 1.5), precision: 10 * L * g, rapidez: 10 * L * r }; return { ...x, total: x.nivel + x.estrellas + x.precision + x.rapidez };
}
// Una habilidad es sobre todo su mejor juego, y un poco el promedio de los que la entrenan. El puntaje es el promedio de las seis.
const junta = (que, sube) => CAPACIDADES.reduce((a, c) => { const v = JUEGOS.filter(j => j.entrena === c).map(j => delJuego(j.id, j.id === sube ? 1 : 0)).sort((x, y) => y.total - x.total); return a + .7 * v[0][que] + .3 * v.reduce((s, x) => s + x[que], 0) / v.length; }, 0) / CAPACIDADES.length * 10;
export const puntaje = sube => Math.round(junta('total', sube));
export const partes = () => ['nivel', 'estrellas', 'precision', 'rapidez'].map(k => [k, Math.round(junta(k)), { nivel: 600, estrellas: 200, precision: 100, rapidez: 100 }[k]]);
export const ETAPAS = [[0, 'Primeros pasos'], [100, 'En marcha'], [220, 'En forma'], [350, 'Mente ágil'], [480, 'Gran nivel'], [610, 'Mente de élite'], [740, 'Maestría'], [860, 'Leyenda']];
export const etapa = p => ETAPAS.findLastIndex(([d]) => p >= d);
// Qué conviene jugar ahora: el nivel que más puntos suma.
export function conviene() { const ya = junta('total'); return JUEGOS.map(j => ({ j, sube: junta('total', j.id) - ya })).sort((a, b) => b.sube - a.sube)[0]; }
export function anotar() { const v = puntaje(); pro.anotarMente(v); return v; }
