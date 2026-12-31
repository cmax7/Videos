// Tu progreso, para tocar: torres que suenan y se recorren con el dedo, la rueda de habilidades que gira y la evolución por semanas.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { JUEGOS, CAPACIDADES, esEspecial } from './juegos/lista.js';
import { quieto } from './efectos.js';
import * as mente from './base/mente.js';
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
const img = (n, c = '') => { const i = el('img', c); i.src = `img/3d/${n === 'mapache' ? 'mapache-m' : n}.webp`; i.alt = ''; i.draggable = false; return i; };
const nivel = j => pro.delJuego(j.id).nivel, uno = (n, a, b) => (n === 1 ? `1 ${a}` : `${n} ${b}`);
const salta = (e, alto = 10, espera = 0, ms = 420) => { if (e && !quieto()) e.animate([{ transform: 'none' }, { transform: `translateY(${-alto}px) scale(1.03,.98)`, offset: .35, easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: 'translateY(0) scale(1.04,.95)', offset: .72 }, { transform: 'none' }], { duration: ms, delay: espera, easing: 'cubic-bezier(.2,.8,.4,1)' }); };
let jugar = () => {}, torre = -1, elegido = 0, capa = -1;
export const alJugar = f => { jugar = f; };
// Recorrer con el dedo hacia el lado: `f` recibe el lugar tocado. Hacia arriba y abajo la página sigue moviéndose igual.
function recorre(caja, cuantos, f) {
  caja.dataset.propio = ''; let va = false; const en = e => { const r = caja.getBoundingClientRect(); f(Math.max(0, Math.min(cuantos() - 1, Math.floor((e.clientX - r.left) / r.width * cuantos()))), e.type); };
  caja.onpointerdown = e => { va = true; son.despertar(); if (e.pointerType === 'mouse') en(e); }; caja.onpointermove = e => { if (va) en(e); }; caja.onpointerup = caja.onpointercancel = caja.onpointerleave = () => { va = false; };
}

// --- Torres ---
export function pintarTorres() {
  const total = JUEGOS.reduce((a, j) => a + nivel(j), 0); $('yo-nota').textContent = total ? `Llevas ${uno(total, 'bloque', 'bloques')}, uno por cada nivel ganado. Desliza el dedo por tus torres.` : 'Cada nivel que ganes pone un bloque en su torre. Toca una para empezar.';
  if (torre < 0) torre = JUEGOS.reduce((m, j, i) => (nivel(j) > nivel(JUEGOS[m]) ? i : m), 0);
  $('torres').replaceChildren(...JUEGOS.map((j, i) => {
    const n = Math.min(nivel(j), 7), b = el('button', 'torre'), pila = el('span', 'pila'); pila.style.setProperty('--i', i); b.style.setProperty('--fondo-j', j.fondo);
    for (let k = 0; k < n; k++) { const x = img(`bloque-${j.id}`, 'bloque'); x.style.setProperty('--k', k); pila.append(x); } if (!n) pila.append(img(`bloque-${j.id}`, 'bloque vacio'));
    const f = img(`bloque-${j.id}`, 'fantasma'), o = img(j.id, 'cima'); f.style.setProperty('--n', n); o.style.setProperty('--k', n); pila.append(f, o); b.append(pila, el('b', '', nivel(j)), el('span', '', j.corto)); b.setAttribute('aria-label', `${j.nombre}, nivel ${nivel(j)}`);
    b.onclick = () => { son.despertar(); if (i === torre) toca(i); else elige(i); }; return b;
  }));
  recorre($('torres'), () => JUEGOS.length, (i, tipo) => { if (i !== torre && tipo === 'pointermove') elige(i); }); elige(torre, false);
}
// Cada bloque suena más alto que el de abajo: una torre grande es una melodía más larga.
function toca(i) { const p = $('torres').children[i].firstElementChild, bl = p.querySelectorAll('.bloque:not(.vacio)'); bl.forEach((b, k) => { setTimeout(() => son.tono(k), k * 75); salta(b, 9, k * 75); }); salta(p.querySelector('.cima'), 26, bl.length * 75, 620); if (!bl.length) son.tapa(); else setTimeout(() => son.acierto(), bl.length * 75 + 60); }
function elige(i, suena = true) {
  torre = i; elegido = nivel(JUEGOS[i]) + 1; [...$('torres').children].forEach((x, k) => x.setAttribute('aria-pressed', k === i)); if (suena) { son.tono(Math.min(nivel(JUEGOS[i]), 12)); salta($('torres').children[i].querySelector('.cima'), 14); } ficha(suena);
}
function ficha(entra) {
  const j = JUEGOS[torre], n = nivel(j), c = $('t-ficha'), cab = el('div', 'tf-cab'), t = el('div'), g = Array.from({ length: Math.min(5, Math.max(n, 0)) }, (_, k) => n - Math.min(5, n) + 1 + k);
  c.style.setProperty('--fondo-j', j.fondo); c.style.setProperty('--x', `${(torre + .5) / JUEGOS.length * 100}%`); t.append(el('small', '', j.entrena), el('strong', '', j.nombre)); cab.append(img(j.id), t, el('span', 'tf-e', n ? `★ ${pro.sumaEstrellas(j.id)}` : 'Nuevo'));
  const fila = el('div', 'tf-niveles'); fila.append(...[...g, n + 1].map(k => { const b = el('button', k > n ? 'sig' : ''), e = k > n ? 0 : pro.estrellasDe(j.id, k); b.append(el('b', '', k), el('span', '', k > n ? (n ? 'nuevo' : 'empieza') : '★'.repeat(e) + '☆'.repeat(3 - e))); b.setAttribute('aria-pressed', k === elegido); b.setAttribute('aria-label', k > n ? `Nivel ${k}, por ganar` : `Nivel ${k}, ${e} de 3 estrellas`); b.onclick = () => { son.despertar(); son.toque(); elegido = k; ficha(false); }; return b; }));
  const e = elegido <= n ? pro.estrellasDe(j.id, elegido) : 0, meta = !n ? 'Gana el nivel 1 y pon el primer bloque de esta torre.' : elegido <= n ? (e === 3 ? 'Ya tienes las 3 estrellas de este nivel.' : `Repítelo y gana ${3 - e === 1 ? 'la estrella que falta' : `las ${3 - e} estrellas que faltan`}: ${10 * (3 - e)} puntos más.`) : esEspecial(elegido) ? `El nivel ${elegido} es especial: vale 50 puntos y suma un bloque.` : `Gana el nivel ${elegido} y esta torre sube un bloque. Al especial le ${5 - n % 5 === 1 ? 'falta 1' : `faltan ${5 - n % 5}`}.`;
  const ir = el('button', 'boton', `Jugar nivel ${elegido}`); ir.onclick = () => { son.despertar(); jugar(j, elegido); }; c.replaceChildren(cab, fila, el('p', '', meta), ir);
  if (entra && !quieto()) c.animate([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
}

// --- La rueda de habilidades: se gira con el dedo y la que queda arriba se explica ---
const N = CAPACIDADES.length, PASO = 2 * Math.PI / N, valor = c => Math.max(...JUEGOS.filter(j => j.entrena === c).map(nivel)); let giro = 0, crece = 1, vals = [], tope = 10, anima = 0;
const pt = (i, r) => { const a = i * PASO + giro - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; }, R = 84, mod = i => ((i % N) + N) % N;
function dibuja() {
  const p = vals.map((v, i) => pt(i, R * (.10 + .90 * Math.min(1, v / tope)) * crece)), s = $('r-forma'); s.setAttribute('points', p.map(q => q.map(x => x.toFixed(1)).join()).join(' ')); $('r-puntos').childNodes.forEach((c, i) => { c.setAttribute('cx', p[i][0].toFixed(1)); c.setAttribute('cy', p[i][1].toFixed(1)); });
  $('r-red').setAttribute('transform', `rotate(${(giro * 180 / Math.PI).toFixed(2)})`); [...$('r-iconos').children].forEach((b, i) => { const [x, y] = pt(i, 121); b.style.transform = `translate3d(${(x * 1.06).toFixed(1)}px,${y.toFixed(1)}px,0)`; });
}
function lleva(a, ms = 420) { cancelAnimationFrame(anima); const de = giro, t0 = performance.now(); if (quieto()) { giro = a; return dibuja(); } const f = t => { const k = Math.min(1, (t - t0) / ms), s = 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; giro = de + (a - de) * s; dibuja(); if (k < 1) anima = requestAnimationFrame(f); }; anima = requestAnimationFrame(f); }
function apunta(i, suena = true, gira = true) {
  if (gira) { let d = -i * PASO - giro; d = Math.atan2(Math.sin(d), Math.cos(d)); lleva(giro + d); } if (i === capa && suena) return; capa = i; if (suena) son.tono(3 + i);
  [...$('r-iconos').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('r-puntos').childNodes.forEach((c, k) => c.classList.toggle('va', k === i)); [...$('capacidades').children].forEach((li, k) => li.firstElementChild.setAttribute('aria-pressed', k === i));
  const c = CAPACIDADES[i], v = vals[i], max = Math.max(...vals), min = Math.min(...vals), q = $('r-dice'), js = JUEGOS.filter(j => j.entrena === c), f = el('div', 'r-juegos');
  f.append(...js.map(j => { const b = el('button'); b.append(img(j.id), el('span', '', j.corto), el('b', '', nivel(j))); b.setAttribute('aria-label', `Ver la torre de ${j.nombre}`); b.onclick = () => { son.despertar(); elige(JUEGOS.indexOf(j)); const y = $('torres').getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: quieto() ? 'instant' : 'smooth' }); setTimeout(() => toca(torre), quieto() ? 0 : 450); }; return b; }));
  const cab = el('div'); cab.append(el('strong', '', c), el('span', '', v ? `Nivel ${v}` : 'Sin jugar')); q.replaceChildren(cab, el('p', '', !v ? 'Todavía no la estrenas. Un nivel y esta punta empieza a crecer.' : v === max && min < max ? 'Es tu habilidad más alta en estos juegos.' : v === min ? 'Aquí es donde más puedes crecer.' : `Te faltan ${uno(max - v, 'nivel', 'niveles')} para alcanzar a tu mejor habilidad.`), f);
}
export function pintarRueda() {
  vals = CAPACIDADES.map(valor); tope = Math.max(10, Math.ceil(Math.max(...vals) / 5) * 5); const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; }, svg = $('r-svg'); svg.replaceChildren(); const red = mk('g', { id: 'r-red' }, svg), g0 = giro; giro = 0;
  for (const k of [.4, .7, 1]) mk('polygon', { points: vals.map((_, i) => pt(i, R * k).map(x => x.toFixed(1)).join()).join(' ') }, red); vals.forEach((_, i) => { const [x, y] = pt(i, R); mk('line', { x1: 0, y1: 0, x2: x, y2: y }, red); }); giro = g0;
  mk('polygon', { id: 'r-forma' }, svg); const ps = mk('g', { id: 'r-puntos' }, svg); vals.forEach(() => mk('circle', { r: 5 }, ps));
  $('r-iconos').replaceChildren(...CAPACIDADES.map((c, i) => { const b = el('button'), mejor = JUEGOS.filter(j => j.entrena === c).sort((a, z) => nivel(z) - nivel(a))[0]; b.append(img(mejor.id), el('span', '', c)); b.setAttribute('aria-label', `${c}, nivel ${vals[i]}`); b.onclick = () => { if (movio) return; son.despertar(); apunta(i); }; return b; }));
  $('capacidades').replaceChildren(...CAPACIDADES.map((c, i) => { const li = el('li'), b = el('button', 'fila-c'), n = vals[i], ba = el('span', 'barra-c'); ba.append(...Array.from({ length: 10 }, (_, k) => { const x = el('i', k < n ? 'si' : ''); x.style.setProperty('--c', k / 9); x.style.setProperty('--k', k); return x; })); b.append(el('span', '', c), ba, el('b', '', n ? `Nivel ${n}` : 'Sin jugar')); b.onclick = () => { son.despertar(); apunta(i); }; li.append(b); return li; }));
  const i = capa < 0 ? vals.indexOf(Math.max(...vals)) : capa; giro = -i * PASO; dibuja(); capa = -1; apunta(i, false, false);
}
let movio = false;
function armarRueda() {
  const c = $('rueda-h'); c.dataset.propio = ''; let a0 = null, g0 = 0, v = 0, t = 0; const ang = e => { const r = c.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  c.addEventListener('pointerdown', e => { a0 = ang(e); g0 = giro; v = 0; t = e.timeStamp; movio = false; cancelAnimationFrame(anima); son.despertar(); });
  c.addEventListener('pointermove', e => { if (a0 === null) return; const a = ang(e), d = Math.atan2(Math.sin(a - a0), Math.cos(a - a0)); if (!movio && Math.abs(d) < .06) return; if (!movio) { movio = true; c.setPointerCapture?.(e.pointerId); } v = d / Math.max(8, e.timeStamp - t); t = e.timeStamp; a0 = a; giro += d; dibuja(); const i = mod(Math.round(-giro / PASO)); if (i !== capa) apunta(i, true, false); });
  const suelta = () => { if (a0 === null) return; a0 = null; if (movio) { const i = Math.round(-(giro + v * 130) / PASO); lleva(-i * PASO, 480); if (mod(i) !== capa) apunta(mod(i), true, false); setTimeout(() => { movio = false; }, 60); } }; c.addEventListener('pointerup', suelta); c.addEventListener('pointercancel', suelta);
}

// --- Evolución: hasta ocho semanas. Se elige qué mirar y se recorre con el dedo ---
let que = 'mente', sem = 7; const seg = s => `${s.toFixed(s < 10 ? 1 : 0).replace('.', ',')} s`;
const MIRA = { mente: ['Tu puntaje mental', w => w.mente, n => uno(n, 'punto', 'puntos')], dias: ['Días que jugaste', w => w.dias, n => uno(n, 'día', 'días')], partidas: ['Partidas jugadas', w => w.partidas, n => uno(n, 'partida', 'partidas')], puntos: ['Puntos en el reto de cada día', w => w.puntos, n => uno(n, 'punto', 'puntos')] };
export function mirar(k) { que = k; sem = 7; grafico(true); }
export const mirando = () => que;
export function grafico(entra) {
  const hoy = pro.diaDe(), ws = Array.from({ length: 8 }, (_, i) => pro.semana(pro.sumarDias(hoy, -7 * (7 - i)))), j = JUEGOS.find(x => x.id === que), conT = j && ws.some(w => w.juegos[que]?.m), [tit, f, di] = j ? [conT ? `${j.nombre}: segundos por respuesta` : `${j.nombre}: partidas ganadas`, w => { const x = w.juegos[que]; return !x ? null : conT ? (x.m ? x.t / x.m : null) : Math.round(100 * x.g / x.k); }, conT ? seg : n => `${n} de cada 100`] : MIRA[que] || MIRA.mente;
  $('ev-graf').hidden = !ws.some(w => w.partidas || w.mente);
  const v = ws.map(f), max = Math.max(...v.map(x => x || 0), 1), c = $('ev-barras'); $('ev-que').textContent = tit; $('ev-pista').textContent = conT ? 'Más bajo es más rápido' : '';
  c.replaceChildren(...v.map((x, i) => { const b = el('button'), k = el('i'); k.style.height = `${x ? Math.max(5, 100 * x / max) : 0}%`; b.append(k); b.classList.toggle('nada', !x); b.setAttribute('aria-label', `${cuando(i)}: ${x === null ? 'sin jugar' : di(x)}`); b.onclick = () => { son.despertar(); senala(i, true); }; return b; }));
  const senala = (i, suena) => { if (suena && i !== sem) son.tono(Math.round(12 * (v[i] || 0) / max)); sem = i; [...c.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('ev-valor').textContent = v[i] === null ? (que === 'mente' ? 'Sin medir' : 'Sin jugar') : di(v[i]); $('ev-cuando').textContent = cuando(i); };
  recorre(c, () => 8, i => { if (i !== sem) senala(i, true); }); senala(sem, false); document.querySelectorAll('#ev-resumen button,#ev-juegos button,#mt-ver').forEach(b => b.setAttribute('aria-pressed', b.dataset.q === que));
  if (entra && !quieto()) [...c.querySelectorAll('i')].forEach((k, i) => k.animate([{ transform: 'scaleY(.1)' }, { transform: 'scaleY(1.06)', offset: .7 }, { transform: 'none' }], { duration: 420, delay: i * 28, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }));
}
const cuando = i => (i === 7 ? 'Esta semana' : i === 6 ? 'La semana pasada' : `Hace ${7 - i} semanas`);

// --- El medidor: un arco de 0 a 1000 que se llena, la etapa en que va y qué conviene jugar para subir ---
const LARGO = Math.PI * 100 * 1.4, arco = f => `${(LARGO * f).toFixed(1)} 999`; let visto = 0;
export function pintarMente() {
  const v = mente.anotar(), m = pro.mente(), i = mente.etapa(v), sig = mente.ETAPAS[i + 1], semanas = Object.keys(m.sem).map(Number).sort((a, b) => a - b), antes = semanas.length > 1 ? m.sem[semanas.at(-2)] : null, desde = v - m.ini.v, c = $('mente');
  $('yo-mente').lastElementChild.textContent = v; $('mt-etapa').textContent = mente.ETAPAS[i][1]; $('mt-falta').textContent = sig ? `Te faltan ${sig[0] - v} para ${sig[1]}` : 'Llegaste a la etapa más alta'; c.setAttribute('aria-label', `Puntaje mental: ${v} de 1000. ${mente.ETAPAS[i][1]}`);
  const fecha = new Date(`${m.ini.d}T12:00`).toLocaleDateString('es', { day: 'numeric', month: 'long' }), hoy = m.ini.d === pro.diaDe(), d = $('mt-cambio'); d.replaceChildren();
  const chapa = (n, t) => { const e = el('div', n > 0 ? 'mt-mas' : ''); e.append(el('b', '', n > 0 ? `+${n}` : n < 0 ? `${n}` : '0'), el('span', '', t)); return e; }; if (hoy) d.append(el('p', '', v ? 'Hoy se midió por primera vez. Desde ahora verás cuánto subes.' : 'Gana tu primer nivel y empieza a medirse.')); else { d.append(chapa(desde, `desde el ${fecha}`)); if (antes !== null) d.append(chapa(v - antes, 'en esta semana')); }
  $('mt-marcas').replaceChildren(...mente.ETAPAS.slice(1).map(([p]) => { const a = (-216 + 252 * p / 1000) * Math.PI / 180, e = document.createElementNS(NS, 'line'); for (const [k, r] of [['1', 90], ['2', 110]]) { e.setAttribute(`x${k}`, Math.cos(a) * r); e.setAttribute(`y${k}`, Math.sin(a) * r); } e.classList.toggle('si', v >= p); return e; }));
  const T = { nivel: ['Niveles', 'Sube ganando niveles nuevos'], estrellas: ['Estrellas', 'Sube repitiendo niveles hasta ganar las 3'], precision: ['Aciertos', 'Sube ganando más partidas de las que pierdes'], rapidez: ['Rapidez', 'Sube al responder más rápido que tu primera semana'] };
  $('mt-partes').replaceChildren(...mente.partes().map(([k, n, max]) => { const li = el('li'), b = el('button'), r = el('i'), s = el('i'); s.style.width = `${Math.max(n ? 3 : 0, 100 * n / max)}%`; r.append(s); b.append(el('span', '', T[k][0]), r, el('b', '', n)); b.onclick = () => { son.despertar(); son.toque(); $('mt-pista').textContent = T[k][1]; [...$('mt-partes').querySelectorAll('button')].forEach(x => x.setAttribute('aria-pressed', x === b)); }; b.setAttribute('aria-label', `${T[k][0]}: ${n} de ${max}. ${T[k][1]}`); li.append(b); return li; }));
  const q = mente.conviene(), n = nivel(q.j) + 1, a = $('mt-sube'), t = el('span'); t.append(el('small', '', 'Lo que más te sube ahora'), el('b', '', `${q.j.corto}, nivel ${n}`)); a.replaceChildren(img(q.j.id), t, el('strong', '', `+${Math.max(1, Math.round(q.sube))}`)); a.onclick = () => { son.despertar(); jugar(q.j, n); };
  if (visto !== v) llena(v, visto === 0 ? 0 : 1); else pon(v);
}
const pon = v => { $('mt-arco').style.strokeDasharray = arco(v / 1000); $('mt-n').textContent = Math.round(v); const a = (-216 + 252 * v / 1000) * Math.PI / 180; $('mt-punta').setAttribute('cx', Math.cos(a) * 100); $('mt-punta').setAttribute('cy', Math.sin(a) * 100); };
function llena(v, anima = 1) { const de = visto; visto = v; if (!anima || quieto()) return pon(v); const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 900); pon(de + (v - de) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
// La primera vez que el medidor aparece en pantalla se llena desde cero.
new IntersectionObserver((l, o) => { if (l[0].isIntersecting && document.body.dataset.p === 'yo' && !$('p-yo').classList.contains('alista')) { o.disconnect(); const v = visto; visto = 0; llena(v); if (v) for (let i = 0; i < 6; i++) setTimeout(() => son.tono(i), i * 110); } }, { threshold: .6 }).observe($('mente'));

// Al llegar a la pestaña, una ola recorre las torres. No se desarma nada: solo saluda.
export function saludar() { if (quieto()) return; [...$('torres').children].forEach((t, i) => t.querySelectorAll('.bloque,.cima').forEach((b, k) => salta(b, 5 + k * 1.6, 60 + i * 45 + k * 32))); const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 700); crece = 1 - .28 * (1 - k) ** 2 * Math.cos(k * 7); dibuja(); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
armarRueda(); $('yo-mente').onclick = () => { son.despertar(); son.toque(); scrollTo({ top: $('mente').getBoundingClientRect().top + scrollY - 110, behavior: quieto() ? 'instant' : 'smooth' }); };
