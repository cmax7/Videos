// El personaje de cada persona: quién es, qué gorro lleva y qué fondo tiene. Lo usan la barra, el armario, los desafíos y el ranking.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { PERSONAJES, GORROS, FONDOS, MARCOS, PREMIOS, RANGOS, rangoDe } from './juegos/lista.js';
import { quieto } from './efectos.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
const CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>';
export const foto = id => `img/3d/${id === 'mapache' ? 'mapache-m' : id.replace(/^j-/, 'a-')}.webp`; // los j-* son objetos del juego del mapache; como personaje se usa su dibujo (a-*)
const limita = (n, l) => (Number.isInteger(n) && l[n] ? n : 0);
export const mia = () => { const a = pro.ver().ajustes, i = (l, id) => Math.max(0, l.findIndex(x => x.id === id)); return { p: i(PERSONAJES, a.avatar), g: i(GORROS, a.gorro || ''), f: i(FONDOS, a.fondo || 'noche'), m: i(MARCOS, a.marco || '') }; };
// p, g, f y m son posiciones en las listas: así viajan en un enlace o al servidor sin llevar texto.
export function figura({ p = 0, g = 0, f = 0, m = 0 } = {}, clase = '') {
  const per = PERSONAJES[limita(p, PERSONAJES)], go = per.serio ? GORROS[0] : GORROS[limita(g, GORROS)], ma = MARCOS[limita(m, MARCOS)], e = el('i', `cara ${clase}`), i = el('img'); e.dataset.a = per.id; e.dataset.f = FONDOS[limita(f, FONDOS)].id;
  if (ma.id) e.dataset.m = ma.id; if (per.serio) e.dataset.serio = 1;
  i.src = foto(per.id); i.alt = ''; i.draggable = false; e.append(i);
  if (go.id) { const h = el('img', 'gorro'); h.src = `img/3d/g-${go.id}.webp`; h.alt = ''; h.draggable = false; e.dataset.g = go.id; e.append(h); }
  return e;
}
export const libre = x => x.cuesta <= pro.puntos() || x.id && x.id === pro.ver().ajustes.regalo;

let pestana = 'personaje';
const TIPOS = { personaje: [PERSONAJES, 'avatar', 'Personaje', 'p'], gorro: [GORROS, 'gorro', 'Gorro', 'g'], marco: [MARCOS, 'marco', 'Marco', 'm'], fondo: [FONDOS, 'fondo', 'Fondo', 'f'] };
export const tipoDePremio = x => Object.keys(TIPOS).find(k => TIPOS[k][0].includes(x));
export const conPremio = x => { const t = TIPOS[tipoDePremio(x)], yo = mia(); if (t[3] === 'g' && PERSONAJES[yo.p].serio) yo.p = 1; return { ...yo, [t[3]]: t[0].indexOf(x) }; }; // cómo se ve puesto en el personaje de la persona
export const usado = x => { const t = TIPOS[tipoDePremio(x)]; return mia()[t[3]] === t[0].indexOf(x); };
export function usar(x) { const a = pro.ver().ajustes; a[TIPOS[tipoDePremio(x)][1]] = x.id; if (tipoDePremio(x) === 'gorro' && PERSONAJES[mia().p].serio) a.avatar = 'pinguinos'; pro.guardar(); }
export function pintarArmario(alCambiar) {
  const pts = pro.puntos(), sig = PREMIOS.find(x => !libre(x)), q = $('proximo'), yo = mia(), antes = sig ? Math.max(0, ...PREMIOS.filter(x => x.cuesta <= pts).map(x => x.cuesta)) : 0;
  const rg = RANGOS[rangoDe(pts)], ficha = el('div', 'ficha'), quien = PERSONAJES[yo.p].nombre.replace(/^(el|la) /, ''), ins = el('img'), ran = el('p', 'f-rango', rg.nombre); ins.src = `img/3d/r-${rg.id}.webp`; ins.alt = ''; ran.prepend(ins);
  ficha.append(el('strong', '', quien[0].toUpperCase() + quien.slice(1)), ran, el('p', '', `${pts} puntos`), el('p', '', `${PREMIOS.filter(libre).length} de ${PREMIOS.length} premios`)); $('escenario').replaceChildren(figura(yo, 'grande'), ficha);
  q.firstElementChild.textContent = sig ? `Te faltan ${sig.cuesta - pts} puntos para ganar ${sig.nombre}` : '¡Ya ganaste todo!'; q.lastElementChild.firstElementChild.style.width = sig ? `${100 * (pts - antes) / (sig.cuesta - antes)}%` : '100%';
  $('tipos').replaceChildren(...Object.entries(TIPOS).map(([k, [, , t]]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === pestana); b.onclick = () => { pestana = k; son.despertar(); son.toque(); pintarArmario(alCambiar); }; return b; }));
  const [lista, campo, , letra] = TIPOS[pestana], va = yo[letra], orden = lista.map((x, i) => [x, i]).sort((a, b) => a[0].cuesta - b[0].cuesta), serio = pestana === 'gorro' && PERSONAJES[yo.p].serio;
  $('av-nota').hidden = !serio; $('av-nota').textContent = 'Este personaje no lleva gorro. Elige otro personaje para usarlos.';
  $('avatares').hidden = serio; $('avatares').replaceChildren(...orden.map(([x, i]) => {
    const b = el('button', 'pieza'), si = libre(x) || i === va; b.type = 'button'; b.setAttribute('aria-pressed', i === va); b.setAttribute('aria-label', `${x.nombre}${si ? '' : `, se gana con ${x.cuesta} puntos`}`);
    const f = figura({ ...yo, ...(pestana === 'personaje' ? { g: 0, m: 0 } : {}), [letra]: i }); b.append(f);
    if (!si) { b.classList.add('cerrada', `c-${pestana}`); const c = el('span', 'cuesta', x.cuesta); c.insertAdjacentHTML('afterbegin', CANDADO); f.append(c); }
    b.onclick = () => {
      son.despertar(); if (!si) { son.tapa(); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); q.firstElementChild.textContent = `Te faltan ${x.cuesta - pro.puntos()} puntos para ganar ${x.nombre}`; return; }
      pro.ver().ajustes[campo] = x.id; pro.guardar(); son.acierto(); pintarArmario(alCambiar); alCambiar(); if (!quieto()) $('escenario').firstElementChild.classList.add('saluda');
      $('avatares').children[orden.findIndex(o => o[1] === i)].focus({ preventScroll: true });
    };
    return b;
  }));
}
