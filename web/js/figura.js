// El personaje de cada persona: quién es, qué gorro lleva y qué fondo tiene. Lo usan la barra, el armario, los desafíos y el ranking.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { PERSONAJES, GORROS, FONDOS, PREMIOS } from './juegos/lista.js';
import { quieto } from './efectos.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
const CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>';
export const foto = id => `img/3d/${id === 'mapache' ? 'mapache-m' : id}.webp`;
const limita = (n, l) => (Number.isInteger(n) && l[n] ? n : 0);
export const mia = () => { const a = pro.ver().ajustes, i = (l, id) => Math.max(0, l.findIndex(x => x.id === id)); return { p: i(PERSONAJES, a.avatar), g: i(GORROS, a.gorro || ''), f: i(FONDOS, a.fondo || 'noche') }; };
// p, g y f son posiciones en las listas: así viajan en un enlace o al servidor sin llevar texto.
export function figura({ p = 0, g = 0, f = 0 } = {}, clase = '') {
  const per = PERSONAJES[limita(p, PERSONAJES)], go = GORROS[limita(g, GORROS)], e = el('i', `cara ${clase}`), i = el('img'); e.dataset.a = per.id; e.dataset.f = FONDOS[limita(f, FONDOS)].id;
  i.src = foto(per.id); i.alt = ''; i.draggable = false; e.append(i);
  if (go.id) { const h = el('img', 'gorro'); h.src = `img/3d/g-${go.id}.webp`; h.alt = ''; h.draggable = false; e.dataset.g = go.id; e.append(h); }
  return e;
}
export const libre = x => x.cuesta <= pro.puntos() || x.id && x.id === pro.ver().ajustes.regalo;

let pestana = 'personaje';
const TIPOS = { personaje: [PERSONAJES, 'avatar', 'Personaje'], gorro: [GORROS, 'gorro', 'Gorro'], fondo: [FONDOS, 'fondo', 'Fondo'] };
export function pintarArmario(alCambiar) {
  const pts = pro.puntos(), sig = PREMIOS.find(x => !libre(x)), q = $('proximo'), yo = mia(), antes = sig ? Math.max(0, ...PREMIOS.filter(x => x.cuesta <= pts).map(x => x.cuesta)) : 0;
  $('escenario').replaceChildren(figura(yo, 'grande'));
  q.firstElementChild.textContent = sig ? `Te faltan ${sig.cuesta - pts} puntos para ganar ${sig.nombre}` : '¡Ya ganaste todo!'; q.lastElementChild.firstElementChild.style.width = sig ? `${100 * (pts - antes) / (sig.cuesta - antes)}%` : '100%';
  $('tipos').replaceChildren(...Object.entries(TIPOS).map(([k, [, , t]]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === pestana); b.onclick = () => { pestana = k; son.despertar(); son.toque(); pintarArmario(alCambiar); }; return b; }));
  const [lista, campo] = TIPOS[pestana], va = { personaje: yo.p, gorro: yo.g, fondo: yo.f }[pestana];
  $('avatares').replaceChildren(...lista.map((x, i) => {
    const b = el('button', 'pieza'), si = libre(x) || i === va; b.type = 'button'; b.setAttribute('aria-pressed', i === va); b.setAttribute('aria-label', `${x.nombre}${si ? '' : `, se gana con ${x.cuesta} puntos`}`);
    const f = figura(pestana === 'personaje' ? { p: i, g: 0, f: yo.f } : pestana === 'fondo' ? { p: yo.p, g: yo.g, f: i } : { p: yo.p, g: i, f: yo.f }); b.append(f);
    if (!si) { b.classList.add('cerrada', `c-${pestana}`); const c = el('span', 'cuesta', x.cuesta); c.insertAdjacentHTML('afterbegin', CANDADO); f.append(c); }
    b.onclick = () => {
      son.despertar(); if (!si) { son.tapa(); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); q.firstElementChild.textContent = `Te faltan ${x.cuesta - pro.puntos()} puntos para ganar ${x.nombre}`; return; }
      pro.ver().ajustes[campo] = x.id; pro.guardar(); son.acierto(); pintarArmario(alCambiar); alCambiar(); if (!quieto()) $('escenario').firstElementChild.classList.add('saluda');
      $('avatares').children[i].focus({ preventScroll: true });
    };
    return b;
  }));
}
