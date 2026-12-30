import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { medir } from './base/medir.js';
import { JUEGOS, CAPACIDADES, porId, imagen, retoDe, semanaDe } from './juegos/lista.js';
import { abrir, cerrar, empezarReto } from './juego.js';

const $ = id => document.getElementById(id);
const el = (etiqueta, clase = '', texto = '') => { const e = document.createElement(etiqueta); if (clase) e.className = clase; if (texto !== '') e.textContent = texto; return e; };
const foto = src => { const i = el('img'); i.src = src; i.alt = ''; i.width = i.height = 600; i.draggable = false; return i; };
const nivelDe = j => pro.delJuego(j.id).nivel;
pro.cargar();

// --- Piezas ---
const LETRAS = 'MMNMMMMMMMMMMMMMMMMMMMMM';
function escena(j) { // el dibujo de cada juego: su fondo y su objeto 3D
  const s = el('span', `arte a-${j.id}`);
  if (j.id === 'ene') { const t = el('span', 'sopa'); t.append(...[...LETRAS].map(c => el('i', '', c === 'N' ? 'M' : c))); s.append(t); }
  s.append(foto(imagen(j))); return s;
}
function segmentos(v, de = 10) { const s = el('span', 'segmentos'); s.setAttribute('aria-hidden', 'true'); s.append(...Array.from({ length: de }, (_, i) => { const k = el('i', i < v ? 'si' : ''); k.style.setProperty('--c', i / (de - 1)); return k; })); return s; }
function carta(j) {
  const a = el('a', 'carta-j'), n = nivelDe(j); a.href = `#${j.id}`;
  const pie = el('span', 'pie-j'); const d = el('small'); d.append(el('span', '', j.entrena), el('span', '', n ? `Nivel ${n + 1}` : 'Nuevo')); pie.append(d, el('span', 'jugar', 'Jugar'));
  a.append(escena(j), el('b', '', j.nombre), pie); return a;
}
// Tablero de luces: cada letra es una grilla de 5 por 7 puntos.
const PUNTOS = { 0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11111000100010000010000011000101110', 4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100', P: '11110100011000111110100001000010000', T: '11111001000010000100001000010000100', S: '01111100001000001110000010000111110', ' ': '0'.repeat(35) };
function pintarLed() {
  const n = pro.puntos(), num = String(n).padStart(3, '0'), lineas = innerWidth < 760 ? [num, 'PTS'] : [`${num} PTS`], W = Math.max(...lineas.map(l => l.length)) * 6 + 3, H = lineas.length * 9 + 2;
  const prendido = (x, y) => { const l = Math.floor((y - 2) / 9), f = (y - 2) % 9, t = lineas[l]; if (y < 2 || !t || f > 6) return false; const x0 = x - Math.floor((W - t.length * 6 + 1) / 2), c = Math.floor(x0 / 6), k = x0 % 6; return x0 >= 0 && c < t.length && k < 5 && PUNTOS[t[c]][f * 5 + k] === '1'; };
  let p = '';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const si = prendido(x, y); p += `<circle cx="${x + .5}" cy="${y + .5}" r="${si ? .44 : .3}" fill="${si ? '#ffb45a' : '#3a2a38'}"/>`; }
  $('led').innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${p}</svg>`; $('led').setAttribute('aria-label', `${n} puntos`);
}

// --- Inicio ---
function pintarInicio() {
  const dia = pro.diaDe(), { juegos } = retoDe(dia), hecho = pro.delDia(dia).reto, sigue = [0, 1, 2].find(i => !Number.isFinite(hecho[i])), j = juegos[sigue ?? 2];
  const total = hecho.reduce((a, b) => a + (b || 0), 0), h = $('hoy'), t = el('span', 'texto'), pasos = el('span', 'pasos');
  pasos.append(...juegos.map((_, i) => el('i', Number.isFinite(hecho[i]) ? 'si' : i === sigue ? 'toca' : '')));
  t.append(el('small', '', sigue === undefined ? 'Hoy · Completado' : `Hoy · ${j.entrena}`), el('b', '', sigue === undefined ? `Lograste ${total} de 300` : j.pregunta), el('span', 'nota', sigue === undefined ? 'Mañana hay tres pruebas nuevas.' : `${j.frase}.`), el('span', 'boton', sigue === undefined ? 'Ver resultado' : sigue ? 'Seguir reto' : 'Jugar reto'), pasos);
  h.className = `heroe a-${j.id}`; h.replaceChildren(t, foto(imagen(j)));
  pintarLed();
  $('barras-cap').replaceChildren(...CAPACIDADES.map(c => {
    const suyos = JUEGOS.filter(x => x.entrena === c), n = Math.max(...suyos.map(nivelDe)), li = el('li'), l = el('span', 'linea-cap');
    l.append(el('span', '', c), el('b', '', `Nv. ${n}`)); li.append(l, segmentos(Math.min(n, 10))); return li;
  }));
  const hoyNo = JUEGOS.filter(x => x !== j).sort((a, b) => pro.delJuego(a.id).jugadas - pro.delJuego(b.id).jugadas);
  $('recomendados').replaceChildren(...hoyNo.slice(0, 5).map(carta));
}

// --- Explorar ---
let filtro = 'Todos';
const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pintarExplorar() {
  $('filtros').replaceChildren(...['Todos', ...CAPACIDADES].map(c => { const b = el('button', '', c); b.type = 'button'; b.setAttribute('aria-pressed', c === filtro); b.onclick = () => { filtro = c; son.despertar(); son.toque(); pintarExplorar(); }; return b; }));
  const q = llano($('busca').value.trim()), l = JUEGOS.filter(j => (filtro === 'Todos' || j.entrena === filtro) && llano(`${j.nombre} ${j.entrena} ${j.frase}`).includes(q));
  $('catalogo').replaceChildren(...l.map(carta)); $('nada').hidden = l.length > 0;
}
$('busca').oninput = pintarExplorar;

// --- Retos ---
function pintarRetos() {
  const dia = pro.diaDe(), { juegos } = retoDe(dia), hecho = pro.delDia(dia).reto, sigue = [0, 1, 2].find(i => !Number.isFinite(hecho[i]));
  $('diario-nota').textContent = 'Tres pruebas, un solo intento en cada una. Son las mismas para todo el mundo.';
  $('paradas').replaceChildren(...juegos.map((j, i) => { const li = el('li', Number.isFinite(hecho[i]) ? 'hecha' : i === sigue ? 'toca' : ''), t = el('span'); t.append(el('b', '', j.nombre), el('small', '', j.entrena)); li.append(escena(j), t, el('span', 'marca-p', Number.isFinite(hecho[i]) ? `${hecho[i]} pts` : i === sigue ? 'Te toca' : `Prueba ${i + 1}`)); return li; }));
  $('diario-boton').textContent = sigue === undefined ? 'Ver mi resultado' : sigue ? 'Seguir el reto' : 'Empezar el reto';
  const s = semanaDe(dia), r = pro.deSemana(s.clave), t = el('span', 'texto');
  t.append(el('small', '', s.quedan === 1 ? 'Termina hoy' : `Quedan ${s.quedan} días`), el('b', '', s.juego.pregunta), el('span', 'nota', r.bien ? '¡Superado! El lunes llega otro.' : `${s.juego.nombre}, nivel 5. ${r.intentos ? `Llevas ${r.intentos} ${r.intentos === 1 ? 'intento' : 'intentos'}.` : 'Superarlo vale 100 puntos.'}`), el('span', 'boton', r.bien ? 'Jugar otra vez' : 'Aceptar el reto'));
  $('semanal').className = `heroe a-${s.juego.id}`; $('semanal').replaceChildren(t, foto(imagen(s.juego)));
}

// --- Progreso ---
const SIGNO = { 'Primer paso': '1', 'Mente completa': `${JUEGOS.length}/${JUEGOS.length}`, 'Tres seguidos': '3', 'Semana entera': '7', 'Un mes': '30', 'Nivel 5': 'N5', 'Nivel 10': 'N10', Equilibrio: '=', 'Reto perfecto': '300' };
function pintarProgreso() {
  const r = pro.racha(), hoy = pro.diaDe();
  $('l-racha').textContent = r.racha; $('l-dias').textContent = r.racha === 1 ? 'día seguido' : 'días seguidos';
  $('fuego').classList.toggle('apagado', !r.racha);
  $('l-mejor').textContent = r.racha ? `Tu mejor racha: ${r.mejor}` : 'Juega hoy y enciende la llama.';
  $('l-protector').textContent = r.protector ? 'Tienes un protector: si faltas un día, tu racha sigue.' : 'Con 6 días jugados ganas un protector para tu racha.';
  $('semana').replaceChildren(...[-6, -5, -4, -3, -2, -1, 0].map(n => {
    const d = pro.sumarDias(hoy, n), [a, m, x] = d.split('-').map(Number), si = pro.delDia(d).n > 0, p = r.usados.includes(d);
    const li = el('li', si ? 'si' : p ? 'prot' : ''), nombre = new Date(a, m - 1, x).toLocaleDateString('es', { weekday: 'long' });
    li.append(el('i'), el('span', '', n ? nombre.slice(0, 3) : 'hoy')); li.setAttribute('aria-label', `${nombre}: ${si ? 'jugaste' : p ? 'protegido' : 'sin jugar'}`); return li;
  }));
  $('por-juego').replaceChildren(...JUEGOS.map(j => { const li = el('li'), a = el('a'), t = el('span'), n = nivelDe(j); a.href = `#${j.id}`; t.append(el('b', '', j.nombre), segmentos(Math.min(n, 10))); a.append(escena(j), t, el('span', 'nv', n ? `Nv. ${n}` : '–')); li.append(a); return li; }));
  const ms = pro.medallas(JUEGOS.map(j => j.id));
  $('l-cuantas').textContent = `${ms.filter(m => m.si).length} de ${ms.length}`;
  $('medallas').replaceChildren(...ms.map(m => { const li = el('li', `panel${m.si ? ' si' : ''}`), f = el('span', 'ficha'); f.append(foto('img/3d/medalla.webp'), el('span', '', SIGNO[m.nombre])); li.append(f, el('b', '', m.nombre), el('small', '', m.si ? 'Conseguida' : m.como)); return li; }));
}

// --- Perfil ---
const AVATARES = ['mapache', 'pinguinos', 'j-oso', 'j-robot', 'j-pato', 'j-hongo', 'j-cohete', 'j-corona'], DE = { mapache: 'Mapache', pinguinos: 'Pingüino', 'j-oso': 'Oso', 'j-robot': 'Robot', 'j-pato': 'Pato', 'j-hongo': 'Hongo', 'j-cohete': 'Cohete', 'j-corona': 'Corona' };
const miCara = () => (AVATARES.includes(pro.ver().ajustes.avatar) ? pro.ver().ajustes.avatar : 'mapache');
function pintarCara() { $('cara').dataset.a = miCara(); $('cara').replaceChildren(foto(`img/3d/${miCara()}.webp`)); }
function pintarPerfil() {
  $('avatares').replaceChildren(...AVATARES.map(a => { const b = el('button', 'cara'); b.type = 'button'; b.dataset.a = a; b.append(foto(`img/3d/${a}.webp`)); b.setAttribute('aria-label', DE[a]); b.setAttribute('aria-pressed', a === miCara()); b.onclick = () => { pro.ver().ajustes.avatar = a; pro.guardar(); son.despertar(); son.acierto(); pintarPerfil(); pintarCara(); }; return b; }));
}

function aplicarAjustes() {
  const a = pro.ver().ajustes;
  son.silenciar(!a.sonido);
  for (const k of ['sonido', 'vibrar', 'quieto']) $(`a-${k}`).checked = a[k];
  $('sonido').setAttribute('aria-pressed', a.sonido);
  $('sonido').setAttribute('aria-label', a.sonido ? 'Quitar sonido' : 'Activar sonido');
  document.documentElement.classList.toggle('quieto', a.quieto);
}
for (const k of ['sonido', 'vibrar', 'quieto']) $(`a-${k}`).onchange = e => { pro.ver().ajustes[k] = e.target.checked; pro.guardar(); aplicarAjustes(); son.despertar(); son.toque(); };
$('sonido').onclick = () => { const a = pro.ver().ajustes; a.sonido = !a.sonido; pro.guardar(); aplicarAjustes(); son.despertar(); };
$('borrar').onclick = () => $('seguro').showModal();
$('borrar-no').onclick = () => $('seguro').close();
$('borrar-si').onclick = () => { pro.borrar(); $('seguro').close(); ruta(); $('borrado').textContent = 'Listo, empezaste de cero.'; };

// --- Pestañas ---
const PAGINAS = { inicio: pintarInicio, explorar: pintarExplorar, retos: pintarRetos, progreso: pintarProgreso, perfil: pintarPerfil, acerca() {} };
const SECCION = p => $(p === 'inicio' ? 'p-inicio-web' : `p-${p}`), ANTES = { hoy: 'inicio', logros: 'progreso', yo: 'perfil' };
const pestanas = [...document.querySelectorAll('#menu a')];
pestanas.forEach(a => a.addEventListener('click', () => { son.despertar(); son.toque(); }));
function ruta() {
  const h = location.hash.slice(1), juego = porId(h);
  if (juego) { abrir(juego); document.title = `${juego.nombre} · Nejo Shorts`; return; }
  if (h === 'reto') { empezarReto(); document.title = 'Reto diario · Nejo Shorts'; return; }
  if (h === 'semana') { const s = semanaDe(pro.diaDe()); abrir(s.juego, { semana: s.clave, niv: s.nivel }); document.title = 'Reto de la semana · Nejo Shorts'; return; }
  cerrar();
  const q = ANTES[h] || h, p = PAGINAS[q] ? q : 'inicio', antes = document.body.dataset.p;
  document.title = 'Nejo Shorts';
  for (const x in PAGINAS) SECCION(x).hidden = x !== p;
  document.body.dataset.p = p;
  const activa = p === 'acerca' ? 'perfil' : p;
  pestanas.forEach(a => (a.hash === `#${activa}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const { racha } = pro.racha();
  $('racha-n').textContent = `${racha} ${racha === 1 ? 'día' : 'días'}`; $('racha').classList.toggle('cero', !racha);
  pintarCara(); PAGINAS[p](); $('borrado').textContent = '';
  if (antes !== p) scrollTo(0, 0);
}
// Las vías del logo, dibujadas al fondo en pantallas anchas.
$('vias').innerHTML = [0, 1, 2, 3, 4].map(k => { const d = k * 11; return `<path d="M-20 ${660 + d}H${150 + d}a${60 - d * .6} ${60 - d * .6} 0 0 0 ${60 - d * .6} -${60 - d * .6}V${520 + d}a${60 + d * .6} ${60 + d * .6} 0 0 1 ${60 + d * .6} -${60 + d * .6}H560"/><path d="M1620 ${250 - d}H${1450 - d}a${60 - d * .6} ${60 - d * .6} 0 0 0 -${60 - d * .6} ${60 - d * .6}V${390 - d}a${60 + d * .6} ${60 + d * .6} 0 0 1 -${60 + d * .6} ${60 + d * .6}H1040"/>`; }).join('');
addEventListener('hashchange', ruta);
aplicarAjustes();
ruta();
medir(porId(location.hash.slice(1))?.id || 'inicio', 'visita');

// Instalar en la pantalla de inicio, donde el teléfono lo permita.
let oferta = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); oferta = e; $('instalar').hidden = false; });
$('instalar').onclick = async () => { oferta?.prompt(); await oferta?.userChoice; oferta = null; $('instalar').hidden = true; };
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
