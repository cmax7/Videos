// Ranking de la semana: los puntos del reto de cada día. Los mismos juegos para todo el mundo, así que es parejo.
// Es voluntario. Se manda un apodo elegido de una lista, el personaje y los puntos; nunca un texto escrito por la persona.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { semanaDe } from './juegos/lista.js';
import { figura, mia } from './figura.js';
import { azarDe } from './base/azar.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
export const ANIMALES = ['Puma', 'Zorro', 'Cóndor', 'Pudú', 'Lobo', 'Tigre', 'Búho', 'Delfín', 'Colibrí', 'Orca', 'Lince', 'Halcón', 'Tortuga', 'Mapache', 'Pingüino', 'Camaleón'], ADJETIVOS = ['Veloz', 'Audaz', 'Genial', 'Fugaz', 'Tenaz', 'Sagaz', 'Feliz', 'Brillante', 'Valiente', 'Imparable', 'Ágil', 'Paciente'];
export const apodo = ([a, b, n]) => `${ANIMALES[a] || ANIMALES[0]} ${ADJETIVOS[b] || ADJETIVOS[0]} ${n}`;
const alAzar = () => { const r = n => Math.floor(Math.random() * n); return [r(ANIMALES.length), r(ADJETIVOS.length), 10 + r(90)]; };
// En la vista previa y en pruebas no hay servidor: se muestra un ejemplo, y se dice que es un ejemplo.
const ejemplo = () => /claude/.test(location.hostname) || !location.hostname || new URLSearchParams(location.search).has('ejemplo');
const semana = () => Number(semanaDe(pro.diaDe()).clave.slice(1));
export const participa = () => !!pro.ver().ranking;
const cuerpo = () => { const r = pro.ver().ranking, { p, g, f } = mia(); return { clave: r.clave, semana: semana(), apodo: r.apodo, p, g, f, puntos: pro.semana(pro.diaDe()).total }; };
const pedir = async (metodo, datos) => { const r = await fetch(`/api/ranking${datos ? '' : `?semana=${semana()}`}`, { method: metodo, credentials: 'omit', ...(datos ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(datos), keepalive: true } : {}) }); if (!r.ok) throw new Error(r.status); return r.status === 204 ? null : r.json(); };
export const enviar = () => { if (participa() && !ejemplo()) pedir('POST', cuerpo()).catch(() => {}); };
export const salir = () => { const r = pro.ver().ranking; if (!r) return; delete pro.ver().ranking; pro.guardar(); if (!ejemplo()) pedir('DELETE', { clave: r.clave }).catch(() => {}); };
function deEjemplo() {
  const s = semana(), z = azarDe(`ejemplo${s}`), e = n => Math.floor(z() * n), dias = 8 - semanaDe(pro.diaDe()).quedan, l = Array.from({ length: 24 }, () => ({ apodo: [e(ANIMALES.length), e(ADJETIVOS.length), 10 + e(90)], p: e(8), g: e(3) ? e(6) : 0, f: e(8), puntos: Math.round((60 + z() * 230) * dias) }));
  if (participa()) l.push({ ...cuerpo(), yo: true }); l.sort((a, b) => b.puntos - a.puntos); const i = l.findIndex(x => x.yo); return { total: l.length, lugar: i + 1, top: l.slice(0, 20), yo: i >= 20 ? l[i] : null };
}
function fila(x, n) { const li = el('li', x.yo ? 'yo' : ''), t = el('span'); t.append(el('b', '', apodo(x.apodo))); if (x.yo) t.append(el('small', '', 'Tú')); li.append(el('em', '', n), figura(x), t, el('strong', '', x.puntos)); return li; }
let propuesto = null, turno = 0;
export async function pintarRanking() {
  const yo = ++turno, q = semanaDe(pro.diaDe()).quedan, dentro = participa(), caja = $('rk-lista'), podio = $('rk-podio'), aviso = $('rk-aviso');
  $('rk-nota').textContent = `Suma tus puntos del reto de cada día. ${q === 1 ? 'Termina hoy' : `Quedan ${q} días`}.`;
  $('rk-entrar').hidden = dentro; $('rk-salir').hidden = !dentro; $('rk-ejemplo').hidden = !ejemplo(); $('rk-lugar').textContent = '';
  if (!dentro) { propuesto ??= alAzar(); $('rk-apodo').textContent = apodo(propuesto); $('rk-cara').replaceChildren(figura(mia(), 'media')); }
  aviso.textContent = caja.children.length ? '' : 'Cargando...';
  try {
    const d = ejemplo() ? deEjemplo() : dentro ? await pedir('POST', cuerpo()) : await pedir('GET'); if (yo !== turno) return; aviso.textContent = d.total ? '' : 'Todavía no hay nadie esta semana. ¡Estrénalo!';
    podio.replaceChildren(...[1, 0, 2].filter(i => d.top[i]).map(i => { const x = d.top[i], e = el('li', `p${i + 1}${x.yo ? ' yo' : ''}`); e.append(figura(x, 'media'), el('b', '', apodo(x.apodo)), el('span', '', `${x.puntos} puntos`), el('i', '', i + 1)); return e; })); podio.hidden = !d.top.length;
    caja.replaceChildren(...d.top.slice(3).map((x, i) => fila(x, i + 4)), ...(d.yo ? [fila({ ...d.yo, yo: true }, d.lugar)] : []));
    if (dentro && d.lugar) $('rk-lugar').textContent = d.lugar === 1 ? '¡Vas en primer lugar!' : `Vas en el lugar ${d.lugar} de ${d.total}`;
  } catch { if (yo === turno) { aviso.textContent = 'No se pudo cargar. Revisa tu conexión y vuelve a entrar.'; podio.hidden = true; caja.replaceChildren(); } }
}
$('rk-otro').onclick = () => { son.despertar(); son.toque(); propuesto = alAzar(); $('rk-apodo').textContent = apodo(propuesto); };
$('rk-si').onclick = () => { son.despertar(); son.gana(); pro.ver().ranking = { clave: [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), apodo: propuesto }; pro.guardar(); pintarRanking(); scrollTo(0, 0); };
$('rk-salir').onclick = () => { son.despertar(); son.toque(); salir(); $('rk-lista').replaceChildren(); pintarRanking(); };
