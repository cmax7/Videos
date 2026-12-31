// La primera visita: se juega antes de leer nada, se elige personaje y se muestra cómo funciona. Tres pantallas y se puede saltar.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { PERSONAJES } from './juegos/lista.js';
import { figura } from './figura.js';
import { chispas, confeti, quieto } from './efectos.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
export const hace_falta = () => !pro.ver().ajustes.bienvenida && !Object.keys(pro.ver().juegos).length;
let alSalir = () => {};
const boton = (t, f, clase = 'boton') => { const b = el('button', clase, t); b.type = 'button'; b.onclick = () => { son.despertar(); son.toque(); f(); }; return b; };
function cerrar(destino) { pro.ver().ajustes.bienvenida = 1; pro.guardar(); $('bienvenida').close(); alSalir(destino); }
function paso(n, ...hijos) { const c = $('bv-caja'); c.dataset.n = n; c.replaceChildren(...hijos); c.classList.remove('entra-b'); void c.offsetWidth; c.classList.add('entra-b'); [...$('bv-puntos').children].forEach((x, i) => x.classList.toggle('si', i <= n)); $('bienvenida').scrollTop = 0; }
function juego() {
  const muro = el('div', 'bv-muro'), T = 20, meta = 5 + Math.floor(Math.random() * 14), t0 = performance.now(), nota = el('p', 'bv-nota', 'Hay una letra distinta. ¡Tócala!'); let mal = 0, ya = false;
  muro.append(...Array.from({ length: T }, (_, i) => { const b = el('button', '', i === meta ? 'M' : 'N'); b.type = 'button'; b.style.setProperty('--n', i); b.onclick = () => {
    if (ya) return; son.despertar(); const q = b.getBoundingClientRect();
    if (i !== meta) { son.tapa(); b.classList.add('mal'); nota.textContent = ++mal > 2 ? 'Busca la que tiene la punta al centro' : 'Esa no, sigue mirando'; return; }
    ya = true; const s = (performance.now() - t0) / 1000; b.classList.add('bien'); muro.classList.add('visto'); chispas(q.left + q.width / 2, q.top + q.height / 2); son.acierto(3);
    setTimeout(() => { son.gana(); confeti(); paso(0, el('h1', '', '¡La viste!'), Object.assign(el('p', 'bv-tiempo'), { innerHTML: `<b>${s.toFixed(1).replace('.', ',')}</b> segundos` }), el('p', 'bv-nota', 'Así son los juegos de Nejo: cortos, y con la práctica mejoras tu tiempo.'), boton('Seguir', personaje)); }, quieto() ? 500 : 900);
  }; return b; }));
  paso(0, el('h1', '', '¿Qué tan atenta es tu mirada?'), nota, muro);
}
function personaje() {
  let va = 's-lobo'; const fila = el('div', 'bv-quien'), op = ['s-lobo', 'mapache', 's-astronauta', 'pinguinos', 's-caballo', 'j-oso'].map(id => { const p = PERSONAJES.findIndex(x => x.id === id), b = el('button', 'pieza'); b.type = 'button'; b.setAttribute('aria-label', PERSONAJES[p].nombre); b.setAttribute('aria-pressed', id === va); b.append(figura({ p, f: 0 })); b.onclick = () => { son.despertar(); son.acierto(); va = id; op.forEach(x => x.setAttribute('aria-pressed', x === b)); b.firstChild.classList.remove('saluda'); void b.offsetWidth; b.firstChild.classList.add('saluda'); }; return b; });
  fila.append(...op); paso(1, el('h1', '', 'Elige tu personaje'), fila, el('p', 'bv-nota', 'Jugando ganas más personajes, marcos y fondos.'), boton('Elegir', () => { Object.assign(pro.ver().ajustes, { avatar: va, regalo: va }); pro.guardar(); como(); }));
}
function como() {
  const l = el('ul', 'bv-como'); l.append(...[['trofeo', 'Un reto cada día', 'Tres juegos cortos y un trofeo'], ['llama', 'Tu racha', 'Vuelve mañana y crece'], ['estrella', 'Tus puntos', 'Desbloquean premios para tu personaje']].map(([i, a, b]) => { const li = el('li'), m = el('img'), s = el('span'); m.src = `img/3d/${i}.webp`; m.alt = ''; s.append(el('b', '', a), el('small', '', b)); li.append(m, s); return li; }));
  paso(2, el('h1', '', 'Así funciona'), l, boton('Empezar el reto de hoy', () => cerrar('#reto')), boton('Mirar los juegos', () => cerrar('#retos'), 'enlace'));
}
export function abrirBienvenida(fin) { alSalir = fin; if (!$('bienvenida').open) $('bienvenida').showModal(); juego(); }
$('bv-saltar').onclick = () => { son.despertar(); son.toque(); cerrar(''); };
$('bienvenida').addEventListener('cancel', e => { e.preventDefault(); cerrar(''); });
