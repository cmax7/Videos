// Ranking de la semana: los puntos del reto de cada día. Los mismos juegos para todo el mundo, así que es parejo.
// Es voluntario. Se manda un apodo elegido de una lista, el personaje y los puntos; nunca un texto escrito por la persona.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { semanaDe, rangoDe, RANGOS } from './juegos/lista.js';
import { confeti, contar } from './efectos.js';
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
const cuerpo = () => { const r = pro.ver().ranking, { p, g, f, m } = mia(); return { clave: r.clave, semana: semana(), apodo: r.apodo, p, g, f, m, r: rangoDe(pro.puntos()), puntos: pro.semana(pro.diaDe()).total }; };
const pedir = async (metodo, datos) => { const r = await fetch(`/api/ranking${datos ? '' : `?semana=${semana()}`}`, { method: metodo, credentials: 'omit', ...(datos ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(datos), keepalive: true } : {}) }); if (!r.ok) throw new Error(r.status); return r.status === 204 ? null : r.json(); };
export const enviar = () => { if (participa() && !ejemplo()) pedir('POST', cuerpo()).catch(() => {}); };
export const salir = () => { const r = pro.ver().ranking; if (!r) return; delete pro.ver().ranking; pro.guardar(); if (!ejemplo()) pedir('DELETE', { clave: r.clave }).catch(() => {}); };
function deEjemplo() {
  const de = (s, dias, yo) => {
    const z = azarDe(`ejemplo${s}`), e = n => Math.floor(z() * n), l = Array.from({ length: 24 }, () => ({ apodo: [e(ANIMALES.length), e(ADJETIVOS.length), 10 + e(90)], p: e(16), g: e(3) ? 0 : e(11), f: e(12), m: e(16), r: e(7), puntos: Math.round((60 + z() * 230) * dias) }));
    if (yo) l.push({ ...yo, yo: true }); l.sort((a, b) => b.puntos - a.puntos); const i = l.findIndex(x => x.yo); return { total: l.length, lugar: i + 1, top: l.slice(0, 20), yo: i >= 20 ? l[i] : null, sigue: i > 0 ? l[i - 1] : null };
  };
  return { ...de(semana(), 8 - semanaDe(pro.diaDe()).quedan, participa() && cuerpo()), antes: de(semana() - 7, 7) };
}
const insignia = r => { const i = el('img', 'insignia'), q = RANGOS[r] || RANGOS[0]; i.src = `img/3d/r-${q.id}.webp`; i.alt = `Rango ${q.nombre}`; return i; };
function fila(x, n, k) { const li = el('li', x.yo ? 'yo' : ''), t = el('span'); li.style.setProperty('--n', k); t.append(el('b', '', apodo(x.apodo)), el('small', '', x.yo ? 'Tú' : (RANGOS[x.r] || RANGOS[0]).nombre)); li.append(el('em', '', n), figura(x), t, insignia(x.r), el('strong', '', x.puntos)); return li; }
// Tu tarjeta: en qué lugar vas, a quién tienes por alcanzar y qué hiciste cada día.
function pintarTuyo(d) {
  const c = $('rk-tuyo'), yo = cuerpo(), sem = semana(), r = pro.ver().ranking, hoy = pro.diaDe(), van = 8 - semanaDe(hoy).quedan; c.hidden = false;
  const arriba = el('div', 'rk-yo'), quien = el('div'), lugar = el('div', 'rk-lugar'); quien.append(el('b', '', apodo(yo.apodo)), el('small', '', `Rango ${RANGOS[yo.r].nombre}`)); const num = el('strong', '', d.lugar ? `${d.lugar}º` : '–'); lugar.append(num, el('small', '', d.lugar ? `de ${d.total}` : 'sin puntos'));
  const antes = r.visto?.semana === sem ? r.visto.lugar : 0, dif = antes && d.lugar ? antes - d.lugar : 0; if (dif) lugar.append(el('span', dif > 0 ? 'sube' : 'baja', dif > 0 ? `▲ ${dif}` : `▼ ${-dif}`)); if (d.lugar) { r.visto = { semana: sem, lugar: d.lugar }; pro.guardar(); }
  arriba.append(figura(mia(), 'media'), quien, lugar);
  const meta = el('div', 'rk-meta'); if (!d.lugar) meta.append(el('p', '', 'Juega el reto de hoy para entrar al ranking.')); else if (d.lugar === 1) meta.append(el('p', '', '¡Vas en primer lugar! Defiéndelo hasta el domingo.')); else if (d.sigue) { const falta = d.sigue.puntos - yo.puntos + 1, p = el('p'); p.append(el('b', '', `${falta} ${falta === 1 ? 'punto' : 'puntos'}`), ` y pasas a ${apodo(d.sigue.apodo)}`); const b = el('i'), k = el('i'); k.style.width = `${Math.max(4, Math.min(100, 100 * yo.puntos / (d.sigue.puntos + 1)))}%`; b.append(k); meta.append(p, b); }
  const dias = el('ol', 'rk-dias'); dias.append(...['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((l, i) => { const f = pro.sumarDias(hoy, i - van + 1), q = pro.delDia(f).reto.reduce((a, b) => a + (b || 0), 0), li = el('li', i === van - 1 ? 'hoy' : i >= van ? 'luego' : ''), barra = el('i'); barra.style.setProperty('--h', q / 300); li.append(barra, el('b', '', i >= van ? '' : q), el('span', '', l)); li.setAttribute('aria-label', `${i === van - 1 ? 'hoy' : f}: ${q} puntos`); return li; }));
  c.replaceChildren(arriba, meta, dias); if (!pro.delDia(hoy).reto.filter(Number.isFinite).length || pro.delDia(hoy).reto.length < 3) { const a = el('a', 'boton', pro.delDia(hoy).reto.length ? 'Seguir el reto de hoy' : 'Jugar el reto de hoy'); a.href = '#reto'; c.append(a); }
}
let propuesto = null, turno = 0, ver = 0, ultimo = null;
function pintarTabla() {
  const d = ver ? ultimo.antes : ultimo, podio = $('rk-podio'), caja = $('rk-lista'); [...$('rk-cual').children].forEach((b, i) => b.setAttribute('aria-pressed', i === ver));
  const top = d?.top || []; $('rk-aviso').textContent = top.length ? '' : ver ? 'La semana pasada no jugó nadie.' : 'Todavía no hay nadie esta semana. ¡Estrénalo!'; podio.hidden = !top.length;
  podio.querySelector('ol').replaceChildren(...[1, 0, 2].map(i => { const x = top[i], e = el('li', `p${i + 1}${x?.yo ? ' yo' : ''}`); if (!x) return e; if (!i) { const c = el('img', 'corona'); c.src = 'img/3d/j-corona.webp'; c.alt = ''; e.append(c); } e.append(figura(x, 'media'), el('b', '', apodo(x.apodo)), el('span', '', `${x.puntos}`)); return e; }));
  caja.replaceChildren(...top.slice(3).map((x, i) => fila(x, i + 4, i)), ...(d?.yo ? [fila({ ...d.yo, yo: true }, d.lugar, 17)] : []));
  if (ver && d?.lugar) $('rk-aviso').textContent = `Terminaste en el lugar ${d.lugar} de ${d.total}`;
}
// El premio de la semana pasada se entrega una sola vez, al volver.
function cobrar(d) {
  const l = d.antes?.lugar, e = $('rk-gano'); if (!l || ejemplo() || !pro.anotarLugar(semana() - 7, l)) return; const gana = pro.premioLugar(l); if (!gana) return;
  e.hidden = false; e.firstElementChild.src = 'img/3d/trofeo.webp'; const t = e.lastElementChild; t.replaceChildren(el('b', '', `¡Terminaste en el lugar ${l}!`), el('small')); contar(t.lastChild, gana, 0, x => `+${x} puntos de la semana pasada`); son.especial(); confeti(true);
}
export async function pintarRanking() {
  const yo = ++turno, q = semanaDe(pro.diaDe()).quedan, dentro = participa(), aviso = $('rk-aviso');
  $('rk-queda').textContent = q === 1 ? 'Termina hoy' : `Quedan ${q} días`; $('rk-entrar').hidden = dentro; $('rk-salir').hidden = !dentro; $('rk-ejemplo').hidden = !ejemplo(); $('rk-gano').hidden = true; if (!dentro) $('rk-tuyo').hidden = true;
  if (!dentro) { propuesto ??= alAzar(); $('rk-apodo').textContent = apodo(propuesto); $('rk-cara').replaceChildren(figura(mia(), 'media')); }
  if (!ultimo) aviso.textContent = 'Cargando...';
  try {
    const d = ejemplo() ? deEjemplo() : dentro ? await pedir('POST', cuerpo()) : await pedir('GET'); if (yo !== turno) return; ultimo = d; if (dentro) { pintarTuyo(d); cobrar(d); } pintarTabla();
  } catch (e) { if (yo !== turno) return; if (!/^(\d+|Failed|Load|NetworkError)/.test(e.message)) console.error(e); aviso.textContent = 'No se pudo cargar. Revisa tu conexión y vuelve a entrar.'; $('rk-podio').hidden = true; $('rk-tuyo').hidden = true; $('rk-lista').replaceChildren(); ultimo = null; }
}
[...$('rk-cual').children].forEach((b, i) => { b.onclick = () => { son.despertar(); son.toque(); ver = i; if (ultimo) pintarTabla(); }; });
$('rk-otro').onclick = () => { son.despertar(); son.toque(); propuesto = alAzar(); $('rk-apodo').textContent = apodo(propuesto); };
$('rk-si').onclick = () => { son.despertar(); son.gana(); pro.ver().ranking = { clave: [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), apodo: propuesto }; pro.guardar(); pintarRanking(); scrollTo(0, 0); };
$('rk-salir').onclick = () => { son.despertar(); son.toque(); salir(); pintarRanking(); };
