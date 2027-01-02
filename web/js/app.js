import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import * as mus from './base/musica.js';
import { medir } from './base/medir.js';
import { JUEGOS, esEspecial, RANGOS, rangoDe, PERSONAJES, CAPACIDADES, porId, tipoDe, retoDe, semanaDe } from './juegos/lista.js';
import { leerReta, abrir, cerrar, empezarReto } from './juego.js';
import { quieto, tablero, contar } from './efectos.js';
import { figura, mia, pintarArmario, corto } from './figura.js';
import { pintarResumen, pintarCamino, irATu, porReclamar, alReclamar } from './premios.js';
import { alJugar, alAbrirCofre, pintarTorres, pintarRueda, saludar as saludarYo } from './progreso-vivo.js';
import { pintarEvolucion } from './evolucion.js';
import { pintarRanking, salir as salirRanking } from './ranking.js';
import { deslizar } from './deslizar.js';
import { abrirBienvenida, hace_falta } from './bienvenida.js';

const $ = id => document.getElementById(id);
const el = (etiqueta, clase = '', texto = '') => { const e = document.createElement(etiqueta); if (clase) e.className = clase; if (texto !== '') e.textContent = texto; return e; };
const objeto = (id, clase = '') => { const i = el('img', clase); i.src = `img/3d/${id === 'mapache' && clase !== 'grande' ? 'mapache-m' : id}.webp`; i.alt = ''; i.width = i.height = 600; i.draggable = false; return i; };
const saltar = e => { e.classList.remove('salta'); void e.offsetWidth; e.classList.add('salta'); };
const candado = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>';
pro.cargar();

// --- Hoy: un camino que sube por el cielo, tres pruebas y la meta ---
const LUGARES = [[23.1, 83.9], [76.2, 62.1], [23.8, 39.7], [69.2, 17.3]];
function pintarHoy() {
  const dia = pro.diaDe(), { juegos } = retoDe(dia), hecho = pro.delDia(dia).reto, [A, M, D] = dia.split('-').map(Number), ahora = new Date();
  const listo = i => Number.isFinite(hecho[i]), sigue = [0, 1, 2].find(i => !listo(i)), total = hecho.reduce((a, b) => a + (b || 0), 0);
  const h = Math.floor((new Date(A, M - 1, D + 1) - ahora) / 36e5), fecha = new Date(A, M - 1, D).toLocaleDateString('es', { weekday: 'long', day: 'numeric' });
  const dia1 = `${fecha[0].toUpperCase()}${fecha.slice(1).replace(',', '')}`;
  $('hoy-nota').textContent = sigue === undefined ? `Completado. El próximo, en ${h > 0 ? `${h} h` : 'menos de 1 h'}.` : `${dia1} · ${sigue ? `${sigue === 1 ? 'te quedan 2 juegos' : 'te queda un juego'}` : 'tres juegos, hasta 300 puntos'}`;
  // El camino es la barra de avance: se ilumina hasta la parada que toca.
  $('pista-oro').style.setProperty('--y', `${sigue === undefined ? 0 : sigue ? LUGARES[sigue][1] : 100}%`);
  const paradas = juegos.map((j, i) => {
    const li = el('li', listo(i) ? 'hecha' : i === sigue ? 'toca' : 'luego'), b = el('a'), t = el('span', 'cartel');
    b.href = listo(i) || i === sigue ? '#reto' : '#hoy'; li.style.setProperty('--fondo-j', j.fondo);
    const o = objeto(j.id); o.style.top = `${(j.suelo * 18).toFixed(1)}cqw`;
    t.append(el('b', '', j.entrena), el('small', '', listo(i) ? `${hecho[i]} puntos` : i === sigue ? 'Te toca' : j.corto));
    b.append(el('i', 'disco'), el('i', 'rayo'), o, t); if (!listo(i) && i !== sigue) { const c = el('i', 'cerrojo'); c.innerHTML = candado; b.append(c); }
    if (i !== sigue && !listo(i)) b.onclick = e => { e.preventDefault(); son.despertar(); son.tapa(); saltar(o); };
    li.append(b); return li;
  });
  const meta = el('li', `meta ${sigue === undefined ? 'hecha' : ''}`), m = el('a'), tm = el('span', 'cartel'), tr = objeto('trofeo'); m.href = sigue === undefined ? '#reto' : '#hoy'; tr.style.top = '1cqw';
  tm.append(el('b', '', sigue === undefined ? '¡Listo!' : 'Meta'), el('small', '', sigue ? `${total} de 300` : sigue === 0 ? '300 puntos' : `${total} de 300`)); m.append(el('i', 'rayo'), tr, tm); if (sigue !== undefined) m.onclick = e => { e.preventDefault(); son.despertar(); son.acierto(); saltar(tr); }; meta.append(m); paradas.push(meta);
  paradas.forEach((li, i) => { [li.style.left, li.style.top] = LUGARES[i].map(x => `${x}%`); li.style.setProperty('--n', i); li.style.zIndex = 9 - i; });
  $('paradas').replaceChildren(...paradas);
  const s = semanaDe(dia), r = pro.deSemana(s.clave), f = $('franja');
  f.style.setProperty('--fondo-j', s.juego.fondo); f.querySelector('img').src = `img/3d/${s.juego.id}.webp`;
  $('s-titulo').textContent = 'Reto de la semana'; $('s-nota').textContent = r.bien ? '¡Listo! El lunes hay otro' : `${s.juego.nombre} · ${s.quedan === 1 ? 'termina hoy' : `quedan ${s.quedan} días`}`;
  f.classList.toggle('lista', r.bien);
  saludoListo = () => saludar(sigue, total, juegos); if (document.body.dataset.p === 'hoy') saludoListo();
  $('hoy-boton').textContent = sigue === undefined ? 'Ver mi resultado' : sigue ? 'Seguir jugando' : 'Empezar el reto';
}

// El personaje de la persona la recibe con algo que tenga que ver con ella, no con un saludo cualquiera.
let saludo = 0, saludoListo = null;
function saludar(sigue, total, juegos) {
  const { racha } = pro.racha(), hora = new Date().getHours(), jugoAntes = Object.keys(pro.ver().juegos).length, hola = hora < 6 ? '¿Sigues con energía?' : hora < 13 ? 'Buenos días.' : hora < 20 ? 'Buenas tardes.' : 'Buenas noches.';
  const f = sigue === undefined ? (total >= 240 ? `${total} de 300. ¿Lo repites mañana?` : `${total} de 300. Mañana, más.`) : sigue ? sigue === 1 ? '¡Vas bien! Sigue así.' : '¡Uno más y llegas al trofeo!' : !jugoAntes ? 'Tres juegos y el trofeo es tuyo.' : racha > 1 ? `${hola} ${racha} días seguidos, ¡sigue así!` : `${hola} Hoy empiezas con ${juegos[0].entrena.toLowerCase()}.`;
  const g = $('globo'); g.textContent = f; clearTimeout(saludo); g.classList.remove('va'); void g.offsetWidth; g.classList.add('va'); const c = $('cara').firstElementChild; c.classList.remove('saluda'); void c.offsetWidth; c.classList.add('saluda');
}

// --- Retos: un mundo por capacidad, se pasa deslizando ---
let mundo = 0, pedido = null, tibio = 0; // tibio: el juego que se está mirando se descarga antes de tocarlo
const elegido = {};
function armarMundos() {
  const ver = el('a', 'ver'); ver.href = '#todos'; ver.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg><span>Todos</span>'; ver.onclick = () => { son.despertar(); son.toque(); };
  $('selector').replaceChildren(foco, ver, ...JUEGOS.map((j, i) => {
    const b = el('button'); b.type = 'button'; b.append(objeto(j.id), el('span', '', j.corto));
    b.onclick = () => { son.despertar(); son.toque(); irA(i); };
    return b;
  }));
  $('mundos').replaceChildren(...JUEGOS.map(j => {
    const s = el('article', 'mundo'), escena = el('button', 'escena'), info = el('div', 'info');
    s.style.setProperty('--tinta', j.tinta); s.dataset.id = j.id; s.style.setProperty('--s', j.suelo); s.setAttribute('aria-label', j.nombre);
    escena.type = 'button'; escena.setAttribute('aria-label', `Tocar el dibujo de ${j.nombre}`); const polvo = el('i', 'polvo'), cuerpo = el('i', 'cuerpo'), dibujo = objeto(j.id, 'grande'); cuerpo.append(dibujo);
    polvo.append(...[0, 1].map(g => { const d = el('i', 'deriva'); d.append(...[0, 1, 2].map(k => { const p = el('i', 'pompa'); p.style.setProperty('--k', k * 2 + g); return p; })); return d; })); escena.append(el('i', 'haz'), el('i', 'suelo'), polvo, cuerpo);
    escena.onclick = () => { son.despertar(); son.acierto(); saltar(dibujo); };
    const usa = el('ul', 'usa'); usa.setAttribute('aria-label', 'Entrena'); usa.append(...j.ejercita.map(t => el('li', '', t)));
    info.append(el('span', 'chapa', tipoDe(j)), el('h2', '', j.nombre), el('p', '', j.frase), usa, el('ol', 'niveles'), el('a', 'boton'), el('a', 'enlace', '¿Cómo se juega?'));
    s.append(escena, info);
    return s;
  }));
}
function pintarMundo(i) {
  const j = JUEGOS[i], s = $('mundos').children[i], { nivel, jugadas } = pro.delJuego(j.id), tope = nivel + 1;
  const n = elegido[j.id] = Math.min(elegido[j.id] || tope, tope), desde = Math.max(1, tope - 3);
  s.querySelector('.niveles').replaceChildren(...[0, 1, 2, 3, 4].map(k => {
    const x = desde + k, li = el('li'), b = el('button', x <= nivel ? 'pasado' : x === tope ? 'actual' : 'cerrado');
    b.type = 'button';
    if (x > tope) { b.innerHTML = candado; b.setAttribute('aria-label', `Nivel ${x}, bloqueado`); }
    else { b.textContent = x; b.setAttribute('aria-label', `Nivel ${x}${x <= nivel ? ', ganado' : ''}`); }
    b.classList.toggle('especial', esEspecial(x)); if (x <= nivel) { b.style.setProperty('--e', pro.estrellasDe(j.id, x)); b.setAttribute('aria-label', `Nivel ${x}, ${pro.estrellasDe(j.id, x)} de 3 estrellas`); }
    if (x === n) b.setAttribute('aria-pressed', 'true');
    b.onclick = () => { son.despertar(); if (x > tope) { son.tapa(); saltar(b); return; } son.toque(); elegido[j.id] = x; pintarMundo(i); };
    li.append(b); return li;
  }));
  const [jugar, como] = s.querySelectorAll('.info>a');
  jugar.href = como.href = `#${j.id}`;
  jugar.textContent = `Jugar nivel ${n}`;
  s.querySelector('.chapa').innerHTML = `${j.entrena} <b>${nivel ? `Récord: nivel ${nivel}</b><b class="luz-e">★ ${pro.sumaEstrellas(j.id)}` : 'Nuevo para ti'}</b>`;
  jugar.onclick = () => { son.despertar(); pedido = { niv: n, directo: jugadas > 0 }; };
  como.onclick = () => { pedido = { niv: n }; };
  como.style.visibility = jugadas ? '' : 'hidden'; // la primera vez se explica solo
}
let destino = -1; // al tocar un icono la luz va directo a él, sin prender los del camino
const irA = (i, suave = true) => { destino = suave && !quieto() && i !== mundo ? i : -1; $('mundos').scrollTo({ left: i * $('mundos').clientWidth, behavior: suave && !quieto() ? 'smooth' : 'instant' }); };
// El movimiento va atado al deslizamiento por el propio navegador (líneas de tiempo de scroll), sin código por cuadro: los fondos, el disco de luz y los dibujos.
// Donde el teléfono no lo permita, se mueven las mismas capas a mano. Lo demás cambia una sola vez, al pasar de juego o al terminar de moverse.
const FONDOS_J = [$('fondo-a'), $('fondo-b')], foco = el('i', 'disco-luz'), tocado = new Set(), SOLO = !!window.ScrollTimeline && CSS.supports('animation-timeline', 'view()'); let par = -1, centros = null, luz = -1, atados = [], reposo = 0;
// Los juegos pares se pintan en un fondo y los impares en el otro: al pasar de uno a otro cambia de color el que no se ve.
const pinta = i => { const f = FONDOS_J[i % 2], c = JUEGOS[i]?.fondo; if (c && f.dataset.c !== c) { f.dataset.c = c; f.style.setProperty('--fondo', c); } };
const medir_ = () => {
  centros = [...$('selector').children].filter(x => x.tagName === 'BUTTON').map(b => b.offsetLeft + b.offsetWidth / 2); if (!SOLO) return;
  atados.forEach(a => a.cancel()); const timeline = new ScrollTimeline({ source: $('mundos'), axis: 'inline' }), o = { timeline, fill: 'both', easing: 'linear' };
  atados = [foco.animate(centros.map(x => ({ transform: `translate3d(${x.toFixed(1)}px,0,0)` })), o), FONDOS_J[1].animate(centros.map((_, i) => ({ opacity: i % 2 })), o)];
};
function alDeslizar() {
  const m = $('mundos'), w = m.clientWidth; if (!w) return;
  const p = Math.max(0, Math.min(JUEGOS.length - 1, m.scrollLeft / w)), a = Math.floor(p), b = Math.min(a + 1, JUEGOS.length - 1), f = p - a;
  if (par !== a) { par = a; pinta(a); pinta(a + 1); } if (!centros) medir_();
  if (!SOLO) {
    FONDOS_J[1].style.opacity = (a % 2 ? 1 - f : f).toFixed(3); foco.style.transform = `translate3d(${(centros[a] + (centros[b] - centros[a]) * f).toFixed(1)}px,0,0)`;
    if (!quieto()) { const lleva = (i, d) => { const [haz, , polvo, cuerpo] = m.children[i].firstElementChild.children; haz.style.transform = `translate3d(${(d * w * .2).toFixed(1)}px,0,0)`; polvo.style.transform = `translate3d(${(d * 125).toFixed(1)}px,0,0)`; cuerpo.style.transform = `translate3d(${(d * w * .34).toFixed(1)}px,0,0) rotate(${(d * 16).toFixed(2)}deg) scale(${(1 - Math.abs(d) * .3).toFixed(4)})`; }; for (const i of tocado) if (i !== a && i !== b) { lleva(i, i < p ? -1 : 1); tocado.delete(i); } for (const i of [a, b]) { lleva(i, i - p); tocado.add(i); } }
  }
  const cerca = Math.round(p); if (destino >= 0 && cerca === destino) destino = -1; const prende = destino >= 0 ? destino : cerca;
  if (prende !== luz) { luz = prende; const s = $('selector'), t = [...s.children].filter(x => x.tagName === 'BUTTON'); t.forEach((x, i) => { const si = `${i === prende}`; if (x.getAttribute('aria-pressed') !== si) x.setAttribute('aria-pressed', si); }); s.scrollTo({ left: centros[prende] - s.clientWidth / 2, behavior: m.dataset.listo && !quieto() ? 'smooth' : 'instant' }); }
  clearTimeout(reposo); if (cerca !== mundo || !m.dataset.listo) clearTimeout(tibio); if (m.dataset.listo) reposo = setTimeout(posar, 140); mundo = cerca; if (!m.dataset.listo) { m.dataset.listo = 1; posar(); }
}
// Recién cuando el dedo y la página se quedan quietos: el dibujo respira, cambia la música y se adelanta la descarga.
function posar() {
  const i = mundo; [...$('mundos').children].forEach((x, k) => { if (x.classList.contains('vivo') !== (k === i)) x.classList.toggle('vivo', k === i); }); if (document.body.dataset.p === 'retos') tinta(i); clearTimeout(tibio);
  tibio = setTimeout(() => { if (document.body.dataset.p !== 'retos') return; if (document.body.dataset.fase === 'web') mus.poner(JUEGOS[i].id); enOcio(() => { if (i !== mundo || document.body.dataset.p !== 'retos') return; const f = JUEGOS[i].id, ancho = innerWidth >= innerHeight ? '-ancho' : ''; if (!['bolita', 'autos'].includes(f)) new Image().src = `img/fondos/${f}${ancho}.webp`; JUEGOS[i].cargar().catch(() => {}); }); }, 900);
}
const tinta = i => { const t = JUEGOS[i].tinta, b = document.body.style; if (/^#f+$/.test(t)) { if (b.getPropertyValue('--tinta')) b.removeProperty('--tinta'); } else if (b.getPropertyValue('--tinta') !== t) b.setProperty('--tinta', t); }; // el blanco ya es el color de siempre: ponerlo de nuevo obligaba a recalcular todo
addEventListener('resize', () => { centros = null; });
$('mundos').addEventListener('scroll', alDeslizar, { passive: true });
addEventListener('resize', () => { if (document.body.dataset.p === 'retos') irA(mundo, false); });
addEventListener('keydown', e => { if (document.body.dataset.fase === 'web' && document.body.dataset.p === 'retos' && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); irA(Math.max(0, Math.min(JUEGOS.length - 1, mundo + (e.key === 'ArrowRight' ? 1 : -1)))); } });
armarMundos();

// --- Todos: el catálogo con buscador ---
let filtro = 'Todos';
const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function carta(j, i) {
  const a = el('article', 'carta-j'), n = pro.delJuego(j.id).nivel, pie = el('span', 'pie-j'), d = el('small'), ver = el('a', 'arte'), jugar = el('a', 'jugar', 'Jugar');
  // La tarjeta lleva al juego en grande; el botón, directo a jugar.
  ver.href = '#retos'; ver.setAttribute('aria-label', `Ver ${j.nombre}`); ver.onclick = () => { son.despertar(); son.toque(); mundo = JUEGOS.indexOf(j); }; jugar.href = `#${j.id}`; jugar.setAttribute('aria-label', `Jugar ${j.nombre}`); a.style.cssText = `--fondo-j:${j.fondo};--tinta:${j.tinta};--n:${i}`;
  ver.append(objeto(j.id), el('b', '', j.nombre), el('span', 'tipo', tipoDe(j))); d.append(el('span', '', n ? `Nivel ${n + 1}` : 'Nuevo')); if (n) d.append(el('span', 'luz', `★ ${pro.sumaEstrellas(j.id)}`)); pie.append(d, jugar);
  a.append(ver, pie); return a;
}
function pintarTodos() {
  $('filtros').replaceChildren(...['Todos', ...CAPACIDADES].map(c => { const b = el('button', '', c); b.type = 'button'; b.setAttribute('aria-pressed', c === filtro); b.onclick = () => { filtro = c; son.despertar(); son.toque(); pintarTodos(); }; return b; }));
  const q = llano($('busca').value.trim()), l = JUEGOS.filter(j => (filtro === 'Todos' || j.entrena === filtro) && llano(`${j.nombre} ${j.corto} ${j.entrena} ${j.ejercita.join(' ')} ${j.frase}`).includes(q));
  $('catalogo').replaceChildren(...l.map(carta)); $('nada').hidden = l.length > 0;
}
$('busca').oninput = pintarTodos;

// --- Logros ---
const SIGNO = { 'Primer paso': '1', 'Mente completa': `${JUEGOS.length}/${JUEGOS.length}`, 'Tres seguidos': '3', 'Semana entera': '7', 'Un mes': '30', 'Nivel 5': 'N5', 'Nivel 10': 'N10', Equilibrio: '=', Brillante: '★', 'Todo dorado': `★${JUEGOS.length}`, 'Cielo lleno': '★100', Desafiante: 'VS', Invencible: 'VS5', 'Nivel 20': 'N20', 'Reto perfecto': '300', 'En el podio': '1-3', 'Nivel 30': 'N30', 'Cien días': '100' };
// Los puntos dan un rango y van soltando premios: aquí se ve cuánto falta y se usan sin ir a otra pestaña.
function pintarPuntos() {
  const p = pro.puntos(), i = rangoDe(p), r = RANGOS[i], sig = RANGOS[i + 1];
  $('rg-insignia').src = `img/3d/r-${r.id}.webp`; $('rg-nombre').textContent = r.nombre; $('rango').dataset.r = r.id; $('rg-falta').textContent = sig ? `Te faltan ${sig.desde - p} puntos para ${sig.nombre}` : 'Llegaste al rango más alto'; $('rg-barra').firstElementChild.style.width = sig ? `${100 * (p - r.desde) / (sig.desde - r.desde)}%` : '100%';
  $('rg-escala').replaceChildren(...RANGOS.map((q, k) => { const li = el('li', k === i ? 'va' : k < i ? 'si' : ''), im = el('img'); im.src = `img/3d/r-${q.id}.webp`; im.alt = ''; li.append(im, el('span', '', q.desde)); li.setAttribute('aria-label', `${q.nombre}, desde ${q.desde} puntos`); return li; }));
  pintarResumen();
}
function pintarLogros() {
  const r = pro.racha(), hoy = pro.diaDe();
  contar($('l-racha'), r.racha); tablero($('led'), pro.puntos()); pintarPuntos(); $('l-dias').textContent = r.racha === 1 ? 'día seguido' : 'días seguidos';
  $('fuego').classList.toggle('apagado', !r.racha);
  $('l-mejor').textContent = r.racha ? `Tu mejor racha: ${r.mejor}` : 'Juega hoy y empieza tu racha.';
  $('l-protector').textContent = r.protector ? 'Tienes un protector: si faltas un día, tu racha sigue.' : 'Juega 6 días y ganas un protector: si faltas uno, no pierdes la racha.';
  $('semana').replaceChildren(...[-6, -5, -4, -3, -2, -1, 0].map(n => {
    const d = pro.sumarDias(hoy, n), [a, m, x] = d.split('-').map(Number), si = pro.delDia(d).n > 0, p = r.usados.includes(d);
    const li = el('li', si ? 'si' : p ? 'prot' : ''), nombre = new Date(a, m - 1, x).toLocaleDateString('es', { weekday: 'long' });
    li.append(el('i'), el('span', '', n ? nombre.slice(0, 3) : 'hoy'));
    li.setAttribute('aria-label', `${nombre}: ${si ? 'jugaste' : p ? 'protegido' : 'sin jugar'}`);
    return li;
  }));
  const ms = pro.medallas(JUEGOS.map(j => j.id));
  $('l-cuantas').textContent = `${ms.filter(m => m.si).length} de ${ms.length}`;
  // Primero las que están más cerca de conseguirse; las ganadas, al final.
  $('medallas').replaceChildren(...ms.map((m, i) => ({ ...m, i })).sort((a, b) => a.si - b.si || b.va / b.de - a.va / a.de || a.i - b.i).map(m => {
    const li = el('li', m.si ? 'si' : ''), b = el('button', 'ficha'), barra = el('i', 'md-barra'), k = el('i'); b.type = 'button'; k.style.setProperty('--v', m.va / m.de); barra.append(k);
    b.append(objeto('medalla'), el('span', '', SIGNO[m.nombre])); b.setAttribute('aria-label', `${m.nombre}: ${m.si ? 'conseguida' : `${m.va} de ${m.de}`}`);
    b.onclick = () => { son.despertar(); m.si ? son.acierto() : son.tapa(); saltar(b); };
    li.append(b, el('b', '', m.nombre), el('small', '', m.como), ...(m.si ? [] : [barra]), el('em', '', m.si ? `✓ +${m.vale}` : m.de > 1 ? `${m.va}/${m.de} · +${m.vale}` : `+${m.vale}`));
    return li;
  }));
}

function pintarCara() { $('cara').replaceChildren(figura(mia())); }

// --- Yo: torres, rueda de habilidades y evolución están en progreso-vivo.js ---
alJugar((j, niv) => { pedido = { niv, directo: pro.delJuego(j.id).jugadas > 0 }; location.hash = `#${j.id}`; });
const avisar = () => { const n = pro.cofresTodos(), a = document.querySelector('#menu a[href="#yo"]'); if (n) a.dataset.aviso = n; else delete a.dataset.aviso; const q = porReclamar().length, l = document.querySelector('#menu a[href="#logros"]'); if (q) l.dataset.aviso = q; else delete l.dataset.aviso; }; alAbrirCofre(avisar);
const refrescar = () => { pintarCara(); avisar(); const p = document.body.dataset.p; if (p === 'logros') pintarPuntos(); if (p === 'premios') pintarCamino(); if (p === 'personaje') pintarArmario(pintarCara); }; alReclamar(refrescar);
function pintarYo() {
  pintarTorres(); pintarRueda();
const t = $('yo-personaje'), yo = mia(); t.firstElementChild.replaceWith(figura(yo)); t.querySelector('span b').textContent = corto(PERSONAJES[yo.p]); pintarEvolucion();
}

function aplicarAjustes() {
  const a = pro.ver().ajustes;
  son.silenciar(!a.sonido); mus.encendida(a.musica && a.sonido);
  for (const k of ['sonido', 'musica', 'vibrar', 'quieto']) $(`a-${k}`).checked = a[k];
  $('sonido').setAttribute('aria-pressed', a.sonido);
  $('sonido').setAttribute('aria-label', a.sonido ? 'Quitar sonido' : 'Activar sonido');
  document.documentElement.classList.toggle('quieto', a.quieto);
}
for (const k of ['sonido', 'musica', 'vibrar', 'quieto']) $(`a-${k}`).onchange = e => { pro.ver().ajustes[k] = e.target.checked; pro.guardar(); aplicarAjustes(); son.despertar(); son.toque(); };
$('sonido').onclick = () => { const a = pro.ver().ajustes; a.sonido = !a.sonido; pro.guardar(); aplicarAjustes(); son.despertar(); };
$('borrar').onclick = () => $('seguro').showModal();
$('borrar-no').onclick = () => $('seguro').close();
$('borrar-si').onclick = () => { salirRanking(); pro.borrar(); $('seguro').close(); ruta(); $('borrado').textContent = 'Listo, empezaste de cero.'; };

// --- Pestañas ---
let primera = true;
const PAGINAS = ['hoy', 'retos', 'ranking', 'logros', 'yo', 'todos', 'acerca', 'premios', 'personaje'], ANTES = { inicio: 'hoy', explorar: 'todos', progreso: 'logros', perfil: 'personaje', juegos: 'retos' };
const pestanas = [...document.querySelectorAll('#menu a')];
let yaPintada = '', veniaDeJuego = false;
const PINTA = { hoy: () => pintarHoy(), retos: () => { if (veniaDeJuego) for (const k in elegido) delete elegido[k]; JUEGOS.forEach((_, k) => pintarMundo(k)); delete $('mundos').dataset.listo; irA(mundo, false); alDeslizar(); }, todos: () => pintarTodos(), logros: () => pintarLogros(), yo: () => pintarYo(), ranking: () => pintarRanking(), premios: () => pintarCamino(), personaje: () => pintarArmario(pintarCara, true) };
// Las pestañas vecinas se pintan en un rato libre, para que al deslizar ya estén listas. Se repintan solo si algo cambió.
const lista_ = {}, sello = p => { const { juegos, dias, ajustes, semanas, semanal, desafios, medallas, lugares, cofres, premios } = pro.ver(); return JSON.stringify([pro.diaDe(), cofres, premios, juegos, dias, ajustes, semanas, semanal, desafios, medallas, lugares, p === 'ranking' ? Math.floor(performance.now() / 9e4) : 0]); };
function asegurar(p) { if (!PINTA[p]) return; if (p === 'retos') { if (lista_.retos !== sello(p) || veniaDeJuego) { PINTA.retos(); lista_.retos = sello(p); } else { irA(mundo, false); alDeslizar(); } return; } if (lista_[p] === sello(p)) return; PINTA[p](); lista_[p] = sello(p); }
let ocio = 0; var enOcio = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1500 }) : f => setTimeout(f, 60);
function adelantar() {
  clearTimeout(ocio); ocio = setTimeout(() => { const o = PAGINAS.slice(0, 5), i = o.indexOf(CABEZA[document.body.dataset.p] || document.body.dataset.p), cola = [i + 1, i - 1, i + 2, i - 2, i + 3, i - 3, i + 4, i - 4].map(k => o[k]).filter(Boolean);
    const sig = () => { const p = cola.shift(); if (!p || document.body.dataset.fase !== 'web') return; enOcio(() => { if (paso.ocupada()) return adelantar(); if (p !== document.body.dataset.p) { paso.alistar(p); if (lista_[p] !== sello(p)) { asegurar(p); paso.alistar(p); } } sig(); }); }; sig(); }, 500);
}
const CABEZA = { acerca: 'yo', todos: 'retos', premios: 'logros', personaje: 'yo' }, SUB = ['premios', 'personaje'], volverA = {};
for (const a of document.querySelectorAll('[data-atras]')) a.onclick = () => { son.despertar(); son.toque(); };
const paso = deslizar({ orden: PAGINAS.slice(0, 5), actual: () => CABEZA[document.body.dataset.p] || document.body.dataset.p, pintar: asegurar, color: p => p === 'retos' ? JUEGOS[mundo].fondo : '', asentar: p => { yaPintada = p; try { history.pushState(null, '', `#${p}`); } catch { location.hash = `#${p}`; return; } ruta(); } });
pestanas.forEach(a => a.addEventListener('click', e => { son.despertar(); son.toque(); e.preventDefault(); paso.ir(a.hash.slice(1)); }));
function ruta() {
  const h = location.hash.slice(1), juego = porId(h), pide = pedido; pedido = null;
  if (juego) { mundo = JUEGOS.indexOf(juego); abrir(juego, pide || {}); document.title = `${juego.nombre} · Nejo Shorts`; return; }
  const reta = leerReta(h); if (reta) { mundo = JUEGOS.indexOf(reta.def); abrir(reta.def, { reta, niv: reta.n }); document.title = `Te desafían en ${reta.def.nombre} · Nejo Shorts`; return; }
  if (h === 'reto') { empezarReto(); document.title = 'El reto de hoy · Nejo Shorts'; return; }
  if (h === 'semana') { const s = semanaDe(pro.diaDe()); abrir(s.juego, { semana: s.clave, niv: s.nivel }); document.title = 'Reto de la semana · Nejo Shorts'; return; }
  const lista = yaPintada; yaPintada = ''; veniaDeJuego = document.body.dataset.fase !== 'web';
  cerrar(); mus.poner('menu');
  const v = ANTES[h] || h, p = PAGINAS.includes(v) ? v : 'hoy', antes = document.body.dataset.p;
  document.title = 'Nejo Shorts';
  for (const x of PAGINAS) { const e = $(`p-${x}`); if (x === p) { paso.soltarla(e); if (lista !== p) delete e.dataset.quieta; e.hidden = false; } else if (x === antes) { paso.soltarla(e); delete e.dataset.quieta; e.hidden = true; } else if (!e.classList.contains('alista')) e.hidden = true; }
  document.body.dataset.p = p; if (SUB.includes(p) && antes && antes !== p && !(SUB.includes(antes) && volverA[antes] === p)) { volverA[p] = antes; document.querySelector(`#p-${p} [data-atras]`).href = `#${antes}`; }
  if (p !== 'retos' && document.body.style.getPropertyValue('--tinta')) document.body.style.removeProperty('--tinta');
  const i = PAGINAS.indexOf(CABEZA[p] || p);
  $('rueda').style.translate = `${i * 100}% 0`;
  pestanas.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const { racha } = pro.racha();
  avisar(); $('racha').hidden = !racha; $('racha-n').textContent = racha; pintarCara();
  $('racha').setAttribute('aria-label', `Racha de ${racha} ${racha === 1 ? 'día' : 'días'}`);
  if (p === 'retos') tinta(mundo);
  if (lista !== p) { delete lista_[p]; if (veniaDeJuego) for (const k in lista_) delete lista_[k]; asegurar(p); if (!PINTA[p]) lista_[p] = 0; } else if (p === 'hoy') saludoListo?.(); if (p === 'yo' && antes !== p) saludarYo();
  veniaDeJuego = false; adelantar();
  if (h === 'bienvenida' || primera && p === 'hoy' && hace_falta()) abrirBienvenida(d => { if (d && d !== location.hash) location.hash = d; else if (location.hash === '#bienvenida') location.hash = '#hoy'; else ruta(); });
  primera = false;
  $('borrado').textContent = '';
  if (antes !== p) { paso.quieta(); scrollTo(0, 0); if (p === 'premios') irATu(); }
}
// Las vías del logo, dibujadas al fondo en pantallas anchas.
$('vias').innerHTML = [0, 1, 2, 3, 4].map(k => { const d = k * 11; return `<path d="M-20 ${660 + d}H${150 + d}a${60 - d * .6} ${60 - d * .6} 0 0 0 ${60 - d * .6} -${60 - d * .6}V${520 + d}a${60 + d * .6} ${60 + d * .6} 0 0 1 ${60 + d * .6} -${60 + d * .6}H560"/><path d="M1620 ${250 - d}H${1450 - d}a${60 - d * .6} ${60 - d * .6} 0 0 0 -${60 - d * .6} ${60 - d * .6}V${390 - d}a${60 + d * .6} ${60 + d * .6} 0 0 1 -${60 + d * .6} ${60 + d * .6}H1040"/>`; }).join('');
addEventListener('hashchange', ruta);
porReclamar(); // deja anotado lo que ya tenía antes de jugar, aunque entre directo a un juego
aplicarAjustes();
// El primer toque en cualquier parte enciende la música.
for (const t of ['pointerup', 'keydown', 'touchend']) addEventListener(t, () => { son.despertar(); mus.abrir(son.motor()); }, { passive: true });
ruta();
medir(porId(location.hash.slice(1))?.id || 'inicio', 'visita');

// Instalar en la pantalla de inicio, donde el teléfono lo permita.
let oferta = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); oferta = e; $('instalar').hidden = false; });
$('instalar').onclick = async () => { oferta?.prompt(); await oferta?.userChoice; oferta = null; $('instalar').hidden = true; };
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
// En reposo se deja listo el motor 3D, para que el primer juego abra al tiro. Con ahorro de datos, no.
if (!navigator.connection?.saveData) addEventListener('load', () => setTimeout(() => fetch('vendor/three.min.js', { priority: 'low' }).catch(() => {}), 2500));
