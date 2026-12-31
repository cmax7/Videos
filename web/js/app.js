import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import * as mus from './base/musica.js';
import { medir } from './base/medir.js';
import { JUEGOS, esEspecial, RANGOS, rangoDe, PREMIOS, CAPACIDADES, porId, tipoDe, retoDe, semanaDe } from './juegos/lista.js';
import { leerReta, abrir, cerrar, empezarReto } from './juego.js';
import { quieto, tablero, contar } from './efectos.js';
import { figura, mia, pintarArmario, libre, usado, usar, conPremio, probar } from './figura.js';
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
  saludar(sigue, total, juegos);
  $('hoy-boton').textContent = sigue === undefined ? 'Ver mi resultado' : sigue ? 'Seguir jugando' : 'Empezar el reto';
}

// El personaje de la persona la recibe con algo que tenga que ver con ella, no con un saludo cualquiera.
let saludo = 0;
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
  $('selector').replaceChildren(ver, ...JUEGOS.map((j, i) => {
    const b = el('button'); b.type = 'button'; b.append(objeto(j.id), el('span', '', j.corto));
    b.onclick = () => { son.despertar(); son.toque(); irA(i); };
    return b;
  }));
  $('mundos').replaceChildren(...JUEGOS.map(j => {
    const s = el('article', 'mundo'), escena = el('button', 'escena'), info = el('div', 'info');
    s.style.setProperty('--tinta', j.tinta); s.dataset.id = j.id; s.style.setProperty('--s', j.suelo); s.setAttribute('aria-label', j.nombre);
    escena.type = 'button'; escena.setAttribute('aria-label', `Tocar el dibujo de ${j.nombre}`); escena.append(el('i', 'suelo'), ...[0, 1, 2, 3, 4, 5].map(k => { const p = el('i', 'pompa'); p.style.setProperty('--k', k); return p; }), objeto(j.id, 'grande'));
    escena.onclick = () => { son.despertar(); son.acierto(); saltar(escena.lastChild); };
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
const irA = (i, suave = true) => $('mundos').scrollTo({ left: i * $('mundos').clientWidth, behavior: suave && !quieto() ? 'smooth' : 'instant' });
function alDeslizar() {
  const m = $('mundos'); if (!m.clientWidth) return;
  const p = Math.max(0, Math.min(JUEGOS.length - 1, m.scrollLeft / m.clientWidth)), a = Math.floor(p), b = Math.min(a + 1, JUEGOS.length - 1);
  const enJuegos = document.body.dataset.p === 'retos'; // mientras la página entra deslizando, el fondo lo pone deslizar.js
  if (enJuegos) document.body.style.setProperty('--fondo', `color-mix(in oklab, ${JUEGOS[b].fondo} ${Math.round((p - a) * 100)}%, ${JUEGOS[a].fondo})`);
  if (!quieto()) [...m.children].forEach((s, i) => s.style.setProperty('--d', Math.max(-1, Math.min(1, i - p))));
  const cerca = Math.round(p);
  if (enJuegos) document.body.style.setProperty('--tinta', JUEGOS[cerca].tinta);
  [...$('selector').children].slice(1).forEach((x, i) => x.setAttribute('aria-pressed', i === cerca));
  if (cerca !== mundo || !m.dataset.listo) { m.dataset.listo = 1; const s = $('selector'), b = s.children[cerca + 1]; s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto() ? 'instant' : 'smooth' }); [...m.children].forEach((x, i) => x.classList.toggle('vivo', i === cerca)); clearTimeout(tibio); tibio = setTimeout(() => { if (document.body.dataset.p === 'retos' && document.body.dataset.fase === 'web') mus.poner(JUEGOS[cerca].id); const f = JUEGOS[cerca].id, ancho = innerWidth >= innerHeight ? '-ancho' : ''; if (!['bolita', 'autos'].includes(f)) new Image().src = `img/fondos/${f}${ancho}.webp`; JUEGOS[cerca].cargar().catch(() => {}); }, 700); }
  mundo = cerca;
}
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
  const p = pro.puntos(), i = rangoDe(p), r = RANGOS[i], sig = RANGOS[i + 1], tira = $('premios'), x0 = tira.scrollLeft, ya = tira.children.length;
  $('rg-insignia').src = `img/3d/r-${r.id}.webp`; $('rg-nombre').textContent = r.nombre; $('rango').dataset.r = r.id; $('rg-falta').textContent = sig ? `Te faltan ${sig.desde - p} puntos para ${sig.nombre}` : 'Llegaste al rango más alto'; $('rg-barra').firstElementChild.style.width = sig ? `${100 * (p - r.desde) / (sig.desde - r.desde)}%` : '100%';
  $('rg-escala').replaceChildren(...RANGOS.map((q, k) => { const li = el('li', k === i ? 'va' : k < i ? 'si' : ''), im = el('img'); im.src = `img/3d/r-${q.id}.webp`; im.alt = ''; li.append(im, el('span', '', q.desde)); li.setAttribute('aria-label', `${q.nombre}, desde ${q.desde} puntos`); return li; }));
  const hay = PREMIOS.filter(libre).length, prox = PREMIOS.findIndex(x => !libre(x)); $('l-premios').textContent = `${hay} de ${PREMIOS.length}`;
  tira.replaceChildren(...PREMIOS.map((x, k) => {
    const si = libre(x), en = si && usado(x), li = el('li', `${si ? 'si' : ''}${en ? ' en' : ''}${k === prox ? ' prox' : ''}`), b = el('button'); b.type = 'button'; const f = figura(conPremio(x)), nombre = x.nombre.replace(/^(el|la) /, ''); b.append(f, el('b', '', nombre[0].toUpperCase() + nombre.slice(1)), el('small', '', en ? 'En uso' : si ? 'Usar' : k === prox ? `Faltan ${x.cuesta - p}` : `${x.cuesta} puntos`)); if (!si) f.insertAdjacentHTML('beforeend', `<span class="cerrojo-p">${candado}</span>`);
    b.onclick = () => { son.despertar(); if (!si) { son.toque(); probar(x); location.hash = '#yo'; return; } usar(x); son.acierto(); pintarCara(); pintarPuntos(); $('premios').children[k].firstElementChild.focus({ preventScroll: true }); };
    li.append(b); return li;
  }));
  if (ya) tira.scrollLeft = x0; else { const c = tira.children[Math.max(0, prox)]; tira.scrollLeft = c.offsetLeft - tira.clientWidth / 2 + c.offsetWidth / 2; }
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
  $('medallas').replaceChildren(...ms.map(m => {
    const li = el('li', m.si ? 'si' : ''), b = el('button', 'ficha'); b.type = 'button';
    b.append(objeto('medalla'), el('span', '', SIGNO[m.nombre])); b.setAttribute('aria-label', `${m.nombre}: ${m.si ? 'conseguida' : 'pendiente'}`);
    b.onclick = () => { son.despertar(); m.si ? son.acierto() : son.tapa(); saltar(b); };
    li.append(b, el('b', '', m.nombre), el('small', '', m.si ? 'Conseguida' : m.como), el('em', '', `+${m.vale}`));
    return li;
  }));
}

function pintarCara() { $('cara').replaceChildren(figura(mia())); }

// --- Yo: una torre por capacidad ---
function pintarYo() {
  $('torres').replaceChildren(...JUEGOS.map((j, i) => {
    const { nivel } = pro.delJuego(j.id), a = el('a', 'torre'), pila = el('span', 'pila'), n = Math.min(nivel, 7);
    a.href = '#retos'; a.onclick = () => { mundo = i; son.despertar(); son.toque(); };
    for (let k = 0; k < n; k++) { const b = objeto(`bloque-${j.id}`, 'bloque'); b.style.setProperty('--k', k); pila.append(b); }
    if (!n) pila.append(objeto(`bloque-${j.id}`, 'bloque vacio'));
    const o = objeto(j.id, 'cima'); o.style.setProperty('--k', n); pila.append(o);
    pila.style.setProperty('--i', i); a.append(pila, el('b', '', nivel), el('span', '', j.corto));
    a.setAttribute('aria-label', `${j.nombre}, nivel ${nivel}`);
    return a;
  }));
  $('capacidades').replaceChildren(...CAPACIDADES.map(c => { const n = Math.max(...JUEGOS.filter(j => j.entrena === c).map(j => pro.delJuego(j.id).nivel)), li = el('li'), b = el('span', 'barra-c'); b.append(...Array.from({ length: 10 }, (_, i) => { const k = el('i', i < n ? 'si' : ''); k.style.setProperty('--c', i / 9); k.style.setProperty('--k', i); return k; })); li.append(el('span', '', c), b, el('b', '', n ? `Nivel ${n}` : 'Sin jugar')); return li; }));
  const prueba = pintarArmario(pintarCara, true); pintarEvolucion(); if (prueba) requestAnimationFrame(() => setTimeout(() => scrollTo({ top: $('escenario').getBoundingClientRect().top + scrollY - 70, behavior: 'instant' })));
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
const PAGINAS = ['hoy', 'retos', 'ranking', 'logros', 'yo', 'todos', 'acerca'], ANTES = { inicio: 'hoy', explorar: 'todos', progreso: 'logros', perfil: 'yo', juegos: 'retos' };
const pestanas = [...document.querySelectorAll('#menu a')];
let yaPintada = '', veniaDeJuego = false;
const PINTA = { hoy: () => pintarHoy(), retos: () => { if (veniaDeJuego) for (const k in elegido) delete elegido[k]; JUEGOS.forEach((_, k) => pintarMundo(k)); delete $('mundos').dataset.listo; irA(mundo, false); alDeslizar(); }, todos: () => pintarTodos(), logros: () => pintarLogros(), yo: () => pintarYo(), ranking: () => pintarRanking() };
const CABEZA = { acerca: 'yo', todos: 'retos' };
const paso = deslizar({ orden: PAGINAS.slice(0, 5), actual: () => CABEZA[document.body.dataset.p] || document.body.dataset.p, pintar: p => PINTA[p]?.(), color: p => p === 'retos' ? JUEGOS[mundo].fondo : '', asentar: p => { yaPintada = p; try { history.pushState(null, '', `#${p}`); } catch { location.hash = `#${p}`; return; } ruta(); } });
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
  for (const x of PAGINAS) { $(`p-${x}`).hidden = x !== p; if (x !== p || lista !== p) delete $(`p-${x}`).dataset.quieta; }
  document.body.dataset.p = p;
  document.body.style.removeProperty('--fondo'); document.body.style.removeProperty('--tinta');
  const i = PAGINAS.indexOf(CABEZA[p] || p);
  $('rueda').style.setProperty('--i', i);
  pestanas.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const { racha } = pro.racha();
  $('racha').hidden = !racha; $('racha-n').textContent = racha; pintarCara();
  $('racha').setAttribute('aria-label', `Racha de ${racha} ${racha === 1 ? 'día' : 'días'}`);
  if (lista !== p) PINTA[p]?.(); else if (p === 'retos') alDeslizar();
  if (h === 'bienvenida' || primera && p === 'hoy' && hace_falta()) abrirBienvenida(d => { if (d && d !== location.hash) location.hash = d; else if (location.hash === '#bienvenida') location.hash = '#hoy'; else ruta(); });
  primera = false;
  $('borrado').textContent = '';
  if (antes !== p) { paso.quieta(); scrollTo(0, 0); }
}
// Las vías del logo, dibujadas al fondo en pantallas anchas.
$('vias').innerHTML = [0, 1, 2, 3, 4].map(k => { const d = k * 11; return `<path d="M-20 ${660 + d}H${150 + d}a${60 - d * .6} ${60 - d * .6} 0 0 0 ${60 - d * .6} -${60 - d * .6}V${520 + d}a${60 + d * .6} ${60 + d * .6} 0 0 1 ${60 + d * .6} -${60 + d * .6}H560"/><path d="M1620 ${250 - d}H${1450 - d}a${60 - d * .6} ${60 - d * .6} 0 0 0 -${60 - d * .6} ${60 - d * .6}V${390 - d}a${60 + d * .6} ${60 + d * .6} 0 0 1 -${60 + d * .6} ${60 + d * .6}H1040"/>`; }).join('');
addEventListener('hashchange', ruta);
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
