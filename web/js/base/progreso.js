// Lo que la persona ha hecho. Vive solo en su teléfono.
import { JUEGOS } from '../juegos/lista.js';
const CLAVE = 'nejo-v1';
export const diaDe = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-');
export function sumarDias(dia, n) { const [a, m, d] = dia.split('-').map(Number); return diaDe(new Date(a, m - 1, d + n, 12)); }

// La racha cuenta días con al menos un reto. Un día perdido se perdona
// si antes hubo 6 días jugados o más desde el último perdón: la vida pasa.
export function calcularRacha(dias, hoy) {
  const primero = dias.length ? dias.reduce((a, b) => (a < b ? a : b)) : hoy;
  const jugado = new Set(dias);
  let racha = 0, mejor = 0, desdePerdon = 0, perdonado = false, usados = [];
  for (let d = primero; d <= hoy; d = sumarDias(d, 1)) {
    if (jugado.has(d)) { racha++; desdePerdon++; perdonado = false; }
    else if (d === hoy) break; // hoy todavía se puede jugar
    else if (racha && !perdonado && desdePerdon >= 6) { perdonado = true; desdePerdon = 0; usados.push(d); }
    else { racha = 0; desdePerdon = 0; perdonado = false; }
    mejor = Math.max(mejor, racha);
  }
  return { racha, mejor, protector: racha > 0 && desdePerdon >= 6, usados };
}

const vacio = () => ({ juegos: {}, dias: {}, semanas: {}, ajustes: { sonido: true, musica: true, vibrar: true, quieto: false, avatar: 'mapache' } });
let datos = vacio();
export function cargar() {
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && typeof g === 'object') datos = { ...datos, ...g, ajustes: { ...datos.ajustes, ...g.ajustes } };
    const viejo = Number(localStorage.getItem('nejo-bolita-record'));
    if (viejo && !datos.juegos.bolita) datos.juegos.bolita = { nivel: viejo, jugadas: viejo };
  } catch {}
  return datos;
}
let suma = null; // los puntos se calculan una vez y se guardan hasta el próximo cambio
export const guardar = () => { suma = null; try { localStorage.setItem(CLAVE, JSON.stringify(datos)); return true; } catch { return false; } };
export const ver = () => datos;
export function borrar() { const a = datos.ajustes; datos = vacio(); datos.ajustes = a; try { localStorage.removeItem('nejo-bolita-record'); } catch {} guardar(); }

export const delJuego = id => ({ nivel: 0, jugadas: 0, ...datos.juegos[id] });
export const delDia = (dia = diaDe()) => ({ n: 0, reto: [], ...datos.dias[dia] });
// Estrellas: de una a tres por nivel ganado. Un nivel ganado antes de que existieran vale una.
export const estrellasDe = (id, n) => { const j = delJuego(id); return n > j.nivel ? 0 : j.estrellas?.[n] || 1; };
export const sumaEstrellas = id => { const j = delJuego(id); return j.nivel + Object.entries(j.estrellas || {}).reduce((a, [n, e]) => a + (n <= j.nivel ? e - 1 : 0), 0); };
export const estrellas = () => Object.keys(datos.juegos).reduce((a, id) => a + sumaEstrellas(id), 0);
// --- Semanas, de lunes a domingo. Se guardan las últimas ocho para ver cómo va cambiando la persona. ---
const lunesDe = dia => { const [a, m, d] = dia.split('-').map(Number), n = Math.floor(Date.UTC(a, m - 1, d) / 864e5); return n - (n + 3) % 7; };
const diaN = n => new Date(n * 864e5).toISOString().slice(0, 10);
export function semana(dia) {
  const l = lunesDe(dia), ds = [0, 1, 2, 3, 4, 5, 6].map(i => delDia(diaN(l + i))), puntos = ds.reduce((a, d) => a + (d.reto || []).reduce((x, y) => x + (y || 0), 0), 0);
  return { dias: ds.filter(d => d.n > 0).length, partidas: ds.reduce((a, d) => a + d.n, 0), puntos, total: puntos + (deSemana(`s${l}`).bien ? 100 : 0), juegos: datos.semanal?.[l] || {}, mente: datos.mente?.sem?.[l] ?? null };
}
// Todas las semanas guardadas de un juego, de la más vieja a la última.
export const semanasDe = id => Object.keys(datos.semanal || {}).map(Number).sort((a, b) => a - b).map(k => datos.semanal[k][id]).filter(Boolean);
// El puntaje mental de cada semana (el último de esa semana) y el del primer día en que se midió.
export function anotarMente(v) { const m = (datos.mente ??= { ini: { d: diaDe(), v }, sem: {} }), l = lunesDe(diaDe()); if (m.sem[l] === v) return; m.sem[l] = v; Object.keys(m.sem).map(Number).sort((a, b) => b - a).slice(60).forEach(k => delete m.sem[k]); guardar(); }
export const mente = () => datos.mente || null;
export const semanaAnterior = (dia, id) => { const l = lunesDe(dia), k = Object.keys(datos.semanal || {}).map(Number).filter(x => x < l && datos.semanal[x][id]).sort((a, b) => b - a)[0]; return k === undefined ? null : datos.semanal[k][id]; };
function anotarSemanal(id, bien, seg) {
  const l = lunesDe(diaDe()), s = (datos.semanal ??= {}), j = ((s[l] ??= {})[id] ??= { k: 0, g: 0, t: 0, m: 0 }); j.k++; if (bien) j.g++; if (seg > 0) { j.t = +(j.t + seg).toFixed(2); j.m++; }
  Object.keys(s).map(Number).sort((a, b) => b - a).slice(8).forEach(k => delete s[k]);
}
export function anotar(id, nivel, bien, brillo = 0, seg = 0) {
  anotarSemanal(id, bien, seg);
  const j = delJuego(id);
  j.jugadas++;
  const nuevo = bien && nivel > j.nivel;
  if (nuevo) j.nivel = nivel;
  if (bien && brillo && nivel <= j.nivel) (j.estrellas ??= {})[nivel] = Math.max(j.estrellas[nivel] || 1, brillo);
  datos.juegos[id] = j;
  const d = delDia(); d.n++; datos.dias[diaDe()] = d;
  guardar();
  return nuevo;
}
export function anotarReto(dia, i, puntos) { const d = delDia(dia); d.reto[i] = puntos; datos.dias[dia] = d; guardar(); }
export const racha = () => calcularRacha(Object.keys(datos.dias).filter(d => datos.dias[d].n > 0), diaDe());

// Cada estrella extra vale 10 y cada nivel especial (uno de cada cinco) suma 30 más.
const extras = () => 10 * (estrellas() - Object.values(datos.juegos).reduce((a, j) => a + j.nivel, 0)) + 30 * Object.values(datos.juegos).reduce((a, j) => a + Math.floor(j.nivel / 5), 0);
// 20 puntos por cada nivel superado, más lo ganado en los retos diarios y 100 por cada reto de la semana.
export const puntos = () => (suma ??= calcular());
// --- Pisos: cada 5 niveles de un juego completan un piso de su torre y dejan un cofre. Los puntos llegan al abrirlo. ---
export const MATERIALES = [['piedra', 'piedra', 40, 300], ['bronce', 'bronce', 60, 400], ['plata', 'plata', 80, 500], ['oro', 'oro', 100, 600], ['cristal', 'cristal', 150, 800]].map(([id, nombre, vale, todas]) => ({ id, nombre, vale, todas }));
export const materialDe = p => MATERIALES[Math.min(p, MATERIALES.length) - 1]; // el piso 1 es de piedra; del 5 en adelante, de cristal
export const pisos = id => Math.floor(delJuego(id).nivel / 5);
const TODAS = 'todas'; // el premio mayor: cuando todas las torres llegan al mismo piso
export const parejo = () => Math.min(...JUEGOS.map(j => pisos(j.id)));
const hasta = id => (id === TODAS ? parejo() : pisos(id)), abiertos = id => Math.min(datos.cofres?.[id] || 0, hasta(id));
export const cofres = id => hasta(id) - abiertos(id); // cuántos esperan
export const cofresTodos = () => [TODAS, ...JUEGOS.map(j => j.id)].reduce((a, id) => a + cofres(id), 0);
export const cofreDe = id => { const piso = abiertos(id) + 1, m = materialDe(piso); return { piso, m, puntos: id === TODAS ? m.todas : m.vale }; };
export function abrirCofre(id) { if (!cofres(id)) return null; const c = cofreDe(id); (datos.cofres ??= {})[id] = c.piso; guardar(); return c; }
const deCofres = () => Object.keys(datos.cofres || {}).reduce((a, id) => { for (let p = 1; p <= abiertos(id); p++) { const m = materialDe(p); a += id === TODAS ? m.todas : m.vale; } return a; }, 0);
// Terminar la semana arriba en el ranking también da puntos.
export const premioLugar = l => (l === 1 ? 300 : l === 2 ? 200 : l === 3 ? 100 : l > 3 && l <= 10 ? 50 : 0);
export const lugares = () => Object.values(datos.lugares || {});
export function anotarLugar(sem, l) { if (datos.lugares?.[sem] !== undefined) return false; (datos.lugares ??= {})[sem] = l; guardar(); return true; }
const calcular = () => medallas(JUEGOS.map(j => j.id)).reduce((a, m) => a + (m.si ? m.vale : 0), 0) + lugares().reduce((a, l) => a + premioLugar(l), 0) + extras() + deCofres() + 50 * ganadosA() + 20 * Object.values(datos.juegos).reduce((a, j) => a + j.nivel, 0) + Object.values(datos.dias).reduce((a, d) => a + (d.reto || []).reduce((x, y) => x + (y || 0), 0), 0) + 100 * Object.values(datos.semanas).filter(s => s.bien).length;
// Desafíos: se recuerda cuáles se ganaron. Cada uno vale 50 puntos una sola vez.
export const ganadosA = () => Object.keys(datos.desafios || {}).length;
export function anotarDesafio(clave) { const nuevo = !datos.desafios?.[clave]; (datos.desafios ??= {})[clave] = 1; guardar(); return nuevo; }
export const deSemana = clave => ({ intentos: 0, bien: false, ...datos.semanas[clave] });
export function anotarSemana(clave, bien) { const s = deSemana(clave); s.intentos++; s.bien ||= bien; datos.semanas[clave] = s; guardar(); }

export function medallas(ids) {
  const niveles = ids.map(i => delJuego(i).nivel), alto = Math.max(...niveles), r = racha().mejor, retos = Object.values(datos.dias).filter(d => d.reto?.length === 3 && d.reto.every(Number.isFinite)), tres = ids.filter(i => Object.values(delJuego(i).estrellas || {}).includes(3)).length, mejorReto = Math.max(0, ...retos.map(d => d.reto.reduce((a, b) => a + b, 0))), podio = lugares().some(l => l > 0 && l <= 3) ? 1 : 0;
  return [ // nombre, cómo se gana, puntos, cuánto va y cuánto pide
    ['Primer paso', 'Gana un nivel', 20, alto, 1], ['Mente completa', 'Juega todos los juegos', 80, ids.filter(i => delJuego(i).jugadas > 0).length, ids.length],
    ['Tres seguidos', 'Racha de 3 días', 30, r, 3], ['Semana entera', 'Racha de 7 días', 100, r, 7], ['Un mes', 'Racha de 30 días', 300, r, 30],
    ['Nivel 5', 'Llega al nivel 5 en un juego', 50, alto, 5], ['Nivel 10', 'Llega al nivel 10 en un juego', 100, alto, 10], ['Equilibrio', 'Nivel 5 en todos', 250, Math.min(...niveles), 5],
    ['Brillante', 'Gana 3 estrellas en un nivel', 30, tres, 1], ['Todo dorado', 'Gana 3 estrellas en cada juego', 150, tres, ids.length], ['Cielo lleno', 'Junta 100 estrellas', 200, estrellas(), 100],
    ['Desafiante', 'Gana un desafío', 50, ganadosA(), 1], ['Invencible', 'Gana 5 desafíos', 150, ganadosA(), 5], ['Nivel 20', 'Llega al nivel 20 en un juego', 200, alto, 20],
    ['Reto perfecto', '300 puntos en el reto de hoy', 150, mejorReto, 300], ['En el podio', 'Termina la semana entre los tres primeros', 200, podio, 1], ['Nivel 30', 'Llega al nivel 30 en un juego', 300, alto, 30], ['Cien días', 'Racha de 100 días', 1000, r, 100],
  ].map(([nombre, como, vale, va, de]) => ({ nombre, como, vale, va: Math.min(va, de), de, si: va >= de }));
}
