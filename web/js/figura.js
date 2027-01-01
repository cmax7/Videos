// El personaje de cada persona: quién es, de qué color es y qué fondo tiene. Lo usan la barra, el armario, los desafíos y el ranking.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { PERSONAJES, COLORES, EFECTOS, FONDOS, MARCOS, PREMIOS, RANGOS, rangoDe } from './juegos/lista.js';
import { quieto } from './efectos.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
const CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>';
// Cada personaje es un emblema (n-*) y cada color, otro retrato del mismo. Se hacen con herramientas/dibujos.js y estilo.js.
export const foto = (p, n = 0) => `img/3d/n-${PERSONAJES[p].arte}${n ? `-${COLORES[n].arte}` : ''}.webp`;
export const nombreDe = x => x.nombre;
const limita = (n, l) => (Number.isInteger(n) && l[n] ? n : 0);
export const mia = () => { const a = pro.ver().ajustes, i = (l, id) => Math.max(0, l.findIndex(x => x.id === id)); return { p: i(PERSONAJES, a.avatar), g: i(COLORES, a.gorro || ''), f: i(FONDOS, a.fondo || 'noche'), e: i(EFECTOS, a.efecto || ''), m: i(MARCOS, a.marco || '') }; };
// Cada efecto: partícula, cuántas, cómo se mueve y cuánto demora. La mitad pasa por detrás del personaje y la otra por delante. Solo se mueven en grande; en las listas quedan quietas.
const EF = { chispas: ['chispa', 10, 'titila', 3.2, 17], burbujas: ['burbuja', 9, 'sube', 7, 15], nieve: ['copo', 11, 'cae', 8, 13], hojas: ['hoja', 8, 'vuela', 7.5, 17], estrellas: ['estrella', 10, 'vuela', 5, 15], brasas: ['brasa', 11, 'sube', 3.8, 16], rayos: ['rayo', 4, 'rayo', 4.4, 30], monedas: ['moneda', 10, 'cae', 4.2, 16] }, LADO = [2, 84, 11, 76, -4, 91, 18, 72, 6, 81, 88], PARTE = [.10, .62, .34, .86, .48, .22, .72, .05, .93, .40, .55];
function efecto(id) {
  const capa = (c, ...h) => { const i = el('i', `ef ${c}`); i.dataset.e = id; i.append(...h); return i; }; if (id.startsWith('neon') || id === 'orbita') { const b = el('u', 'mv-entero'); b.style.backgroundImage = `url(img/ef/${id === 'orbita' ? 'aro' : id}.webp)`; return id === 'orbita' ? [capa('atras', b), ...[efecto('chispas')[1]]] : [capa('', b)]; }
  const [s, n, mov, t, w] = EF[id], l = Array.from({ length: n }, (_, i) => { const b = el('u', `mv-${mov}`); b.style.cssText = `--x:${mov === 'rayo' ? [-4, 74, 4, 68][i] : LADO[i]}%;--y:${Math.round(PARTE[(i * 3) % 11] * 84)}cqh;--w:${w * (.72 + PARTE[(i * 5) % 11] * .5)}cqw;--t:${(t * (.85 + PARTE[i] * .35)).toFixed(2)}s;--d:${(-t * 1.2 * PARTE[i]).toFixed(2)}s;--v:${i % 2 ? 9 : -9}cqw;background-image:url(img/ef/${s}.webp)`; return b; });
  return [capa('atras', ...l.filter((_, i) => i % 2)), capa('', ...l.filter((_, i) => !(i % 2)))];
}
// p, g, f, m y e son posiciones en las listas: así viajan en un enlace o al servidor sin llevar texto.
export function figura({ p = 0, g = 0, f = 0, m = 0, e: x = 0 } = {}, clase = '') {
  const q = limita(p, PERSONAJES), per = PERSONAJES[q], n = limita(g, COLORES), ma = MARCOS[limita(m, MARCOS)], e = el('i', `cara ${clase}`), i = el('img'); e.dataset.a = per.id; e.dataset.f = FONDOS[limita(f, FONDOS)].id;
  if (ma.id) e.dataset.m = ma.id;
  if (!limita(f, FONDOS)) e.style.setProperty('--fb', `radial-gradient(circle at 50% 30%,color-mix(in oklab,${per.color} 72%,#fff),${per.color} 78%)`); i.src = foto(q, n); i.alt = ''; i.draggable = false; e.append(i); const ef = EFECTOS[limita(x, EFECTOS)].id; if (ef) e.append(...efecto(ef));
  if (ma.id) { const k = el('img', 'marco'); k.src = `img/3d/m-${ma.id}.webp`; k.alt = ''; k.draggable = false; e.append(k); }
  return e;
}
export const libre = x => x.cuesta <= pro.puntos() || x.id && x.id === pro.ver().ajustes.regalo;

let pestana = 'personaje';
export const TIPOS = { personaje: [PERSONAJES, 'avatar', 'Personaje', 'p', 'Personajes'], gorro: [COLORES, 'gorro', 'Color', 'g', 'Colores'], efecto: [EFECTOS, 'efecto', 'Efecto', 'e', 'Efectos'], marco: [MARCOS, 'marco', 'Marco', 'm', 'Marcos'], fondo: [FONDOS, 'fondo', 'Fondo', 'f', 'Fondos'] };
// Un premio solo, sobre el personaje de la persona: sin su marco ni su efecto, para que se vea lo que se gana.
export const muestra = x => { const t = TIPOS[tipoDePremio(x)], yo = mia(); return { p: yo.p, g: yo.g, [t[3]]: t[0].indexOf(x) }; };
export const corto = x => { const n = x.nombre.replace(/^(el|la) (color |fondo |marco (de )?|efecto )?/, ''); return n[0].toUpperCase() + n.slice(1); };
export const tipoDePremio = x => Object.keys(TIPOS).find(k => TIPOS[k][0].includes(x));
export const conPremio = x => { const t = TIPOS[tipoDePremio(x)], yo = mia(); return { ...yo, [t[3]]: t[0].indexOf(x) }; }; // cómo se ve puesto en el personaje de la persona
export const usado = x => { const t = TIPOS[tipoDePremio(x)]; return mia()[t[3]] === t[0].indexOf(x); };
export function usar(x) { const a = pro.ver().ajustes; a[TIPOS[tipoDePremio(x)][1]] = x.id; pro.guardar(); }
// Lo bloqueado se puede probar: se ve puesto, pero no se guarda.
let prueba = {}, ultima = null, viene = false;
export function probar(x) { const k = tipoDePremio(x); prueba = { [TIPOS[k][3]]: TIPOS[k][0].indexOf(x) }; ultima = x; pestana = k; viene = true; }
const mayus = t => { const s = t.replace(/^(el|la) /, ''); return s[0].toUpperCase() + s.slice(1); };
export function pintarArmario(alCambiar, entra) {
  if (entra && !viene) { prueba = {}; ultima = null; } const llega = viene; viene = false;
  const pts = pro.puntos(), sig = PREMIOS.find(x => !libre(x)), q = $('proximo'), yo = mia(), ve = { ...yo, ...prueba }, mira = Object.keys(prueba).length > 0, antes = sig ? Math.max(0, ...PREMIOS.filter(x => x.cuesta <= pts).map(x => x.cuesta)) : 0;
  const rg = RANGOS[rangoDe(pts)], ficha = el('div', 'pj-ficha');
  if (mira) {
    const falta = ultima.cuesta - pts, v = el('button', 'f-volver', 'Volver al mío'), c = el('p', 'f-cuesta', `${ultima.cuesta} puntos`); c.insertAdjacentHTML('afterbegin', CANDADO); v.type = 'button'; v.onclick = () => { son.despertar(); son.toque(); prueba = {}; ultima = null; pintarArmario(alCambiar); $('tipos').children[0].focus({ preventScroll: true }); };
    ficha.append(el('small', 'f-tag', 'Así te quedaría'), el('strong', '', mayus(nombreDe(ultima))), c, el('p', '', falta > 0 ? `Te faltan ${falta}` : 'Ya lo ganaste'), v);
    const fila = el('div', 'v-fila'), t = el('span'), ins = el('img', 'insignia'), redonda = figura(ve, 'v-redonda'), r = el('div', 'v-arriba'); ins.src = `img/3d/r-${rg.id}.webp`; ins.alt = ''; t.append(el('b', '', 'Tú'), el('small', '', rg.nombre)); fila.append(el('em', '', '1'), figura(ve), t, ins); r.append(redonda);
    const caja = (n, e) => { const d = el('div'); d.append(el('small', '', n), e); return d; }; $('vistas').replaceChildren(caja('En el ranking', fila), caja('Arriba', r));
  } else {
    const ins = el('img'), ran = el('p', 'f-rango', rg.nombre); ins.src = `img/3d/r-${rg.id}.webp`; ins.alt = ''; ran.prepend(ins); ficha.append(el('strong', '', mayus(PERSONAJES[yo.p].nombre)), ran, el('p', '', `${pts} puntos`), el('p', '', `${PREMIOS.filter(libre).length} de ${PREMIOS.length} premios`));
  }
  $('vistas').hidden = !mira; $('escenario').classList.toggle('prueba', mira); $('escenario').replaceChildren(figura(ve, 'grande viva'), ficha);
  q.href = '#premios'; q.firstElementChild.textContent = sig ? `Te faltan ${sig.cuesta - pts} puntos para ganar ${nombreDe(sig)}` : '¡Ya ganaste todo!'; q.lastElementChild.firstElementChild.style.width = sig ? `${100 * (pts - antes) / (sig.cuesta - antes)}%` : '100%';
  $('tipos').replaceChildren(...Object.entries(TIPOS).map(([k, [, , t]]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === pestana); b.onclick = () => { pestana = k; son.despertar(); son.toque(); pintarArmario(alCambiar); }; return b; }));
  const [lista, campo, , letra] = TIPOS[pestana], va = yo[letra], orden = lista.map((x, i) => [x, i]).sort((a, b) => a[0].cuesta - b[0].cuesta);
  $('avatares').dataset.t = pestana; $('avatares').replaceChildren(...orden.map(([x, i]) => {
    const b = el('button', 'pieza'), si = libre(x) || i === va; b.type = 'button'; b.setAttribute('aria-pressed', i === ve[letra]); b.setAttribute('aria-label', `${nombreDe(x)}${si ? '' : `, bloqueado: se gana con ${x.cuesta} puntos. Toca para probarlo`}`);
    const f = figura({ ...ve, m: 0, e: 0, [letra]: i }, i === ve[letra] ? 'viva' : ''); b.append(f);
    if (!si) { b.classList.add('cerrada'); const c = el('span', 'cuesta', x.cuesta); c.insertAdjacentHTML('afterbegin', CANDADO); b.append(c); }
    b.onclick = () => {
      son.despertar(); if (si) { delete prueba[letra]; if (!Object.keys(prueba).length || ultima === x) { prueba = {}; ultima = null; } pro.ver().ajustes[campo] = x.id; pro.guardar(); son.acierto(); alCambiar(); } else { prueba[letra] = i; ultima = x; son.toque(); }
      pintarArmario(alCambiar); if (!quieto()) $('escenario').firstElementChild.classList.add('saluda');
      const y = $('escenario').getBoundingClientRect(); if (!si && y.top < 0) scrollBy({ top: y.top - 70, behavior: quieto() ? 'instant' : 'smooth' });
      $('avatares').children[orden.findIndex(o => o[1] === i)]?.focus({ preventScroll: true });
    };
    return b;
  }));
  return llega;
}
