// Los premios: qué falta para el próximo, el camino completo y el momento de reclamarlos.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import * as mente from './base/mente.js';
import { PREMIOS, RANGOS, rangoDe, rarezaDe } from './juegos/lista.js';
import { figura, mia, libre, usado, usar, probar, nombreDe, muestra, tipoDePremio, TIPOS, corto } from './figura.js';
import { confeti, quieto } from './efectos.js';
const $ = id => document.getElementById(id), el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
const CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>';
const clave = x => `${tipoDePremio(x)}:${x.id}`, puntos = n => `${n} ${n === 1 ? 'punto' : 'puntos'}`;
// Un premio ganado se puede usar de inmediato; reclamarlo es el momento de verlo. Quien ya jugaba antes de que existiera esto solo reclama los efectos, que son nuevos.
const vistos = () => { const g = pro.ver(); if (!g.premios) { g.premios = PREMIOS.filter(x => libre(x) && tipoDePremio(x) !== 'efecto').map(clave); pro.guardar(); } return g.premios; };
export const porReclamar = () => { const v = new Set(vistos()); return PREMIOS.filter(x => libre(x) && !v.has(clave(x)) && !usado(x)); };
let alCambiar = () => {}; export const alReclamar = f => { alCambiar = f; };

// --- El momento de ganar: el premio puesto en el personaje. Si son varios, se muestran juntos y se reclaman de una vez ---
export function revelar(lista) {
  if (!lista.length) return; const d = $('regalo'), c = $('rg-caja'), uno = lista.length === 1 && lista[0], va = $('rg-va'), no = $('rg-no'); son.despertar(); vistos().push(...lista.map(clave)); pro.guardar();
  d.dataset.r = uno ? rarezaDe(uno).id : 'legendario';
  if (uno) { const f = figura(muestra(uno), 'grande viva'); c.replaceChildren(el('small', 'rareza', rarezaDe(uno).nombre), f, el('h2', '', corto(uno)), el('p', '', TIPOS[tipoDePremio(uno)][2])); va.textContent = 'Usar ahora'; no.textContent = 'Después'; }
  else { const g = el('div', 'rg-grupo'); g.append(...lista.slice(0, 12).map((x, i) => { const q = el('div'), f = figura(muestra(x)); q.style.setProperty('--n', i); q.dataset.r = rarezaDe(x).id; q.append(f, el('b', '', corto(x))); return q; })); c.replaceChildren(el('h2', '', `¡${lista.length} premios!`), g, ...(lista.length > 12 ? [el('p', '', `y ${lista.length - 12} más`)] : [])); va.textContent = 'Ir a personalizar'; no.textContent = 'Seguir'; }
  va.onclick = () => { if (uno) { usar(uno); son.acierto(); } d.close(); if (!uno) location.hash = '#personaje'; }; no.onclick = () => d.close(); d.onclose = () => alCambiar(); d.showModal(); son.especial(); confeti(true); alCambiar();
}
function tocar(x) { son.despertar(); if (!libre(x)) { son.toque(); probar(x); location.hash = '#personaje'; return; } if (porReclamar().includes(x)) return revelar([x]); usar(x); son.acierto(); alCambiar(); }

// Lo que falta, dicho en cosas que se pueden hacer ahora mismo.
function comoGanar(falta) {
  const reto = pro.delDia().reto.filter(Number.isFinite).length, q = mente.conviene(), n = pro.delJuego(q.j.id).nivel + 1, niveles = Math.max(1, Math.ceil(falta / 20));
  return reto < 3 ? { texto: `El reto de hoy da hasta ${100 * (3 - reto)} puntos`, boton: reto ? 'Seguir el reto de hoy' : 'Jugar el reto de hoy', ir: '#reto' } : { texto: niveles === 1 ? 'Te basta con ganar un nivel' : `Son ${niveles} niveles ganados`, boton: `Jugar ${q.j.corto}, nivel ${n}`, ir: `#${q.j.id}` };
}
const avance = x => { const p = pro.puntos(), b = el('i', 'barra-p'), k = el('i'); k.style.setProperty('--v', Math.min(1, p / x.cuesta)); b.append(k); return b; };
const aviso = b => { const l = porReclamar(); b.hidden = !l.length; if (!l.length) return; const f = el('span', 'pr-pila'), t = el('span'); f.append(...l.slice(0, 3).map(x => figura(muestra(x)))); t.append(el('b', '', l.length === 1 ? 'Ganaste un premio' : `Ganaste ${l.length} premios`), el('small', '', l.length === 1 ? corto(l[0]) : 'Reclámalos de una vez')); b.replaceChildren(f, t, el('em', '', 'Reclamar')); b.onclick = () => revelar(l); };

// --- En Logros: lo ganado por reclamar, el próximo en grande y los que siguen ---
export function pintarResumen() {
  const p = pro.puntos(), faltan = PREMIOS.filter(x => !libre(x)), x = faltan[0], c = $('pr-proximo'); $('l-premios').textContent = `${PREMIOS.length - faltan.length} de ${PREMIOS.length}`; aviso($('pr-aviso')); c.hidden = !x; $('pr-luego').hidden = faltan.length < 2; if (!x) return;
  const g = comoGanar(x.cuesta - p), f = el('button', 'pr-foto'), t = el('div', 'pr-t'), ir = el('a', 'boton', g.boton); c.dataset.r = rarezaDe(x).id; f.setAttribute('aria-label', `Probar ${nombreDe(x)}`); f.append(figura(muestra(x), 'viva')); f.onclick = () => tocar(x);
  t.append(el('small', 'rareza', `${TIPOS[tipoDePremio(x)][2]} · ${rarezaDe(x).nombre}`), el('strong', '', corto(x)), avance(x), el('p', '', `Te faltan ${puntos(x.cuesta - p)}`)); ir.href = g.ir; ir.onclick = () => son.despertar(); c.replaceChildren(f, t, el('p', 'pr-como', g.texto), ir);
  $('pr-luego').replaceChildren(...faltan.slice(1, 5).map(y => { const li = el('li'), b = el('button'); b.dataset.r = rarezaDe(y).id; b.append(figura(muestra(y)), el('b', '', y.cuesta)); b.setAttribute('aria-label', `${nombreDe(y)}, a los ${y.cuesta} puntos`); b.onclick = () => tocar(y); li.append(b); return li; }));
}

// --- El camino: todos los premios en orden, separados por rango, con una marca de dónde va la persona ---
let filtro = '';
export function pintarCamino() {
  const p = pro.puntos(), hay = PREMIOS.filter(libre).length, rec = new Set(porReclamar()), tipos = ['', ...Object.keys(TIPOS)], va = rangoDe(p); aviso($('cm-aviso')); $('cm-nota').textContent = `Tienes ${hay} de ${PREMIOS.length}. Los puntos no se gastan: cada premio se abre solo al llegar.`;
  $('cm-filtros').replaceChildren(...tipos.map(k => { const b = el('button', '', k ? TIPOS[k][4] : 'Todos'); b.setAttribute('aria-pressed', k === filtro); b.onclick = () => { filtro = k; son.despertar(); son.toque(); pintarCamino(); }; return b; }));
  const l = PREMIOS.filter(x => !filtro || tipoDePremio(x) === filtro), prox = l.find(x => !libre(x)), filas = []; let puesto = false;
  const tu = () => { const li = el('li', 'cm-tu'), t = el('span'); t.append(el('b', '', 'Estás aquí'), el('small', '', puntos(p))); li.append(figura(mia()), t); puesto = true; return li; };
  RANGOS.forEach((r, i) => {
    const hasta = RANGOS[i + 1]?.desde ?? Infinity, suyos = l.filter(x => x.cuesta >= r.desde && x.cuesta < hasta); if (!suyos.length && i !== va) return;
    const cab = el('li', `cm-rango${i <= va ? ' si' : ''}`), im = el('img'), t = el('span'); im.src = `img/3d/r-${r.id}.webp`; im.alt = ''; cab.dataset.r = r.id; t.append(el('b', '', `Rango ${r.nombre}`), el('small', '', i ? `Desde ${puntos(r.desde)}` : 'Aquí empieza todo')); cab.append(im, t, el('em', '', `${suyos.filter(libre).length}/${suyos.length}`)); if (!puesto && r.desde > p) filas.push(tu()); filas.push(cab);
    for (const x of suyos) {
      const si = libre(x), nuevo = rec.has(x), en = si && usado(x); if (!puesto && !si) filas.push(tu());
      const li = el('li', `cm-p${si ? ' si' : ''}${x === prox ? ' prox' : ''}${nuevo ? ' nuevo' : ''}`), b = el('button'), s = el('span'), f = figura(muestra(x), x === prox || nuevo ? 'viva' : ''), q = el('em', '', en ? 'En uso' : nuevo ? 'Reclamar' : si ? 'Usar' : 'Probar'); f.querySelectorAll('img').forEach(m => { m.loading = 'lazy'; });
      li.dataset.r = rarezaDe(x).id; const nodo = el('i', 'cm-nodo'); if (!si) nodo.innerHTML = CANDADO; else nodo.textContent = '✓'; if (en) li.classList.add('en'); s.append(el('small', 'rareza', `${TIPOS[tipoDePremio(x)][2]} · ${rarezaDe(x).nombre}`), el('b', '', corto(x)), x === prox ? avance(x) : '', el('small', 'cm-c', si ? puntos(x.cuesta) : x === prox ? `Te faltan ${puntos(x.cuesta - p)}` : puntos(x.cuesta)));
      b.append(f, s, q); b.onclick = () => tocar(x); li.append(nodo, b); filas.push(li);
    }
  }); if (!puesto) filas.push(tu()); $('cm-lista').replaceChildren(...filas);
}
export const irATu = () => requestAnimationFrame(() => { const t = document.querySelector('.cm-tu'); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - innerHeight * .36, behavior: 'instant' }); });
