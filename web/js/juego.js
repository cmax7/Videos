// La pantalla que envuelve a todos los retos: portada, pausa, resultado y reto de hoy.
import { crearReloj } from './base/reloj.js';
import { azarDe } from './base/azar.js';
import * as son from './base/sonido.js';
import * as pro from './base/progreso.js';
import * as mus from './base/musica.js';
import { medir, comparar } from './base/medir.js';
import * as mente from './base/mente.js';
import { JUEGOS, PERSONAJES, MARCOS, RANGOS, PREMIOS, esEspecial, retoDe, imagen, tipoDe } from './juegos/lista.js';
import { figura, mia, conPremio, nombreDe } from './figura.js';
import { porReclamar, revelar } from './premios.js';
import { enviar } from './ranking.js';
import { quieto, confeti, chispas, volar, limpiar, contar } from './efectos.js';

const $ = id => document.getElementById(id);
const local = ['localhost', '127.0.0.1'].includes(location.hostname) ? new URLSearchParams(location.search) : new URLSearchParams();

// Solo se mueve el foco si la persona usa teclado; con el dedo el aro estorba.
let teclado = false;
addEventListener('keydown', () => { teclado = true; }, true);
let dedo = [innerWidth / 2, innerHeight / 2];
addEventListener('pointerdown', e => { teclado = false; dedo = [e.clientX, e.clientY]; }, true);
const repite = (e, clase) => { e.classList.remove(clase); void e.offsetWidth; e.classList.add(clase); };
// Los juegos suenan a través de aquí: así el acierto suelta chispas y el error sacude, sin que cada juego lo programe.
// Los aciertos seguidos suben de tono y se cuentan junto al dedo; un error corta la racha.
let seguidos = 0;
function sumar() {
  seguidos++;
  const e = $('combo'), x = Math.max(128, Math.min(innerWidth - 128, dedo[0])), y = Math.max(210, dedo[1] - 66);
  const larga = ['¡Bien!', '¡Bien!', '¡Eso!', '¡Eso!', '¡Genial!', '¡Imparable!'][Math.min(seguidos, 5)]; e.textContent = seguidos < 2 ? larga : `${larga} ×${seguidos}`; e.classList.remove('mal'); e.style.left = `${x}px`; e.style.top = `${y}px`; e.classList.toggle('alto', seguidos >= 5); repite(e, 'va');
}
const sonTactil = { ...son, acierto() { son.acierto(Math.min(seguidos, 8)); sumar(); chispas(...dedo); const f = document.querySelector('#pasos:not([hidden]) .va, #pasos:not([hidden]) .si:last-child') || $('avance').querySelector('b'); volar(...dedo, f, son.llega); }, pierde() { seguidos = 0; son.pierde(); if (!quieto()) repite($('caja'), 'tiembla'); } };
const enfocar = id => { if (teclado) $(id).focus({ preventScroll: true }); };

// --- Desafíos: un enlace con el juego, el nivel, la semilla y el resultado. No lleva nombres ni datos de nadie. ---
const nuevaSemilla = () => Math.random().toString(36).slice(2, 8).padEnd(6, '0');
export function leerReta(h) {
  const m = /^desafio-([a-z]+)-(\d{1,2})-([a-z0-9]{6})-(\d{1,4})-([0-9a-z])(?:-([0-9a-z])([0-9a-z])([0-9a-z])?([0-9a-z])?)?$/.exec(h), def = m && JUEGOS.find(j => j.id === m[1]); if (!def) return null;
  const n = Number(m[2]), suyo = Number(m[4]); return n < 1 || suyo > 1000 ? null : { def, n, semilla: m[3], suyo, quien: Object.fromEntries(['p', 'g', 'f', 'm', 'e'].map((k, i) => [k, parseInt(m[5 + i] || '0', 36)])) };
}
// El resultado va de 0 a 1000: ganar vale 600; el resto sale de las vidas que quedan y de la rapidez.
function resultado(r, def, kit) {
  if (!r.bien) return Math.round(Math.min(r.puntos, 99) * 5);
  const vidas = r.fallos === undefined ? null : 1 - r.fallos / 3, veloz = def.medio ? 1 / (1 + kit.ritmo() / def.medio) : null, l = [vidas, veloz].filter(x => x !== null);
  return Math.min(1000, Math.round(600 + 400 * l.reduce((a, b) => a + b, 0) / l.length));
}
function pintarDuelo(e, yo, mio) {
  const { suyo, quien } = yo.reta, lado = (p, n, t, clase) => { const d = document.createElement('div'), i = figura(p), b = document.createElement('b'), s = document.createElement('small'); d.className = `lado ${clase}`; b.textContent = n; s.textContent = t; d.append(i, b, s); return d; };
  const vs = document.createElement('i'); vs.textContent = 'VS'; const g = mio === null ? '' : mio > suyo ? 'yo' : mio < suyo ? 'el' : 'empate';
  e.hidden = false; e.replaceChildren(lado(quien, suyo, 'Te desafía', g === 'el' ? 'gana' : g === 'yo' ? 'pierde' : ''), vs, lado(mia(), mio ?? '?', 'Tú', g === 'yo' ? 'gana' : g === 'el' ? 'pierde' : ''));
  if (mio) contar(e.lastChild.querySelector('b'), mio);
}
let act = null; // { def, juego, reloj, n, dia, paso }
const fase = f => { document.body.dataset.fase = f; };
const nombreNivel = n => (n < 4 ? ['Normal', 0] : n < 8 ? ['Difícil', 1] : ['Extremo', 2]);

// Las palabras entre *asteriscos* se destacan: es lo que hay que mirar o hacer.
const conClaves = (e, t) => e.replaceChildren(...String(t).split('*').map((x, i) => { if (!(i % 2)) return x; const m = document.createElement('mark'); m.textContent = x; return m; }));
const OJO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/></svg>', MANO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12V4.500a1.700 1.700 0 0 1 3.400 0V10l5.200 1.200a2.500 2.500 0 0 1 1.900 2.900l-.8 4A3.500 3.500 0 0 1 15.300 21h-3.200a4 4 0 0 1-3.200-1.600L5 14.500a1.600 1.600 0 0 1 2.400-2.100z"/></svg>';
function kitDe(reloj) {
  let ayuda = 0, vuelta = 0, hora = 0, desde = 0, lapsos = [];
  reloj.cadaCuadro(dt => { hora += dt; });
  return {
    // Cuánto se demora en responder: decide las estrellas en los juegos de pensar.
    pensar() { desde = hora; }, penso() { lapsos.push((hora - desde) / 1000); desde = hora; }, hora: () => hora, lapso(ms) { lapsos.push(ms / 1000); }, ritmo: () => lapsos.reduce((a, b) => a + b, 0) / (lapsos.length || 1), denuevo() { lapsos = []; },
    // --- Guía: cuándo mirar, cuándo actuar, cuánto falta y dónde ---
    get aprende() { return act?.n <= 2; }, // en los primeros niveles el juego enseña
    turno(t, texto = '') { // 'mira' o 'tuya'
      const p = $('placa'), antes = p.dataset.turno || ''; if (!t) { delete p.dataset.turno; $('juego').dataset.turno = ''; $('turno').replaceChildren(); $('cambio').classList.remove('va'); return; }
      p.dataset.turno = $('juego').dataset.turno = t; $('turno').innerHTML = t === 'mira' ? OJO : MANO; $('turno').append(texto || (t === 'mira' ? 'Mira' : 'Tu turno'));
      if (antes === t) return; repite(p, 'cambia'); if (t === 'mira') return son.mira(); son.ya();
      const c = $('cambio'); c.innerHTML = MANO; c.append((texto || 'Tu turno').replace(/[¡!]/g, '')); repite(c, 'va'); // una franja cruza la pantalla: ahora juega la persona
    },
    tiempo(ms) { let s = -1; const b = $('avance').querySelector('b'); return t => { $('avance').style.setProperty('--t', t); const q = t >= 1 ? 0 : Math.ceil((1 - t) * ms / 1000); if (q === s) return; s = q; b.textContent = q || ''; $('avance').classList.toggle('con', !!q); if (q && q <= 3) { son.tic(); repite(b, 'late'); } }; },
    pasos(total, hechos = 0) { const p = $('pasos'); p.hidden = !total; if (p.children.length !== total) p.replaceChildren(...Array.from({ length: total }, () => document.createElement('i'))); p.setAttribute('aria-label', `${hechos} de ${total}`); [...p.children].forEach((x, i) => { x.className = i < hechos ? 'si' : i === hechos ? 'va' : ''; }); },
    senal(x, y, texto, clase = '') { const g = $('guia'); if (x === null) { g.hidden = true; this.mano(null); return; } g.hidden = false; g.className = clase; g.firstChild.textContent = texto; const m = 30 + texto.length * 5; g.style.left = `${x}px`; g.style.top = `${y}px`; g.style.setProperty('--dx', `${Math.max(m, Math.min(innerWidth - m, x)) - x}px`); },
    apunta(e, texto, clase = '', alto = .15) { if (!e) return this.senal(null); const q = e.getBoundingClientRect(); this.senal(q.left + q.width / 2, q.top + q.height * alto, texto, clase); if (!clase) this.mano(q.left + q.width / 2, q.top + q.height * .55, true); },
    // La mano que enseña. x nulo la esconde; "sola" la deja tocando en el lugar.
    mano(x, y, sola = false) { const m = $('mano'); if (x === null) { m.hidden = true; m.className = ''; return; } const nueva = m.hidden; m.hidden = false; m.classList.toggle('nueva', nueva); m.classList.toggle('sola', sola); m.style.transform = `translate(${x}px,${y}px)`; },
    async toca(e, alto = .55) { const q = e.getBoundingClientRect(); await this.tocaEn(q.left + q.width / 2, q.top + q.height * alto); },
    async tocaEn(x, y) { this.mano(x, y); await reloj.espera(480); repite($('mano'), 'toca'); await reloj.espera(170); },
    // En el inicio la partida se muestra sola, en bucle, y se ilumina la instrucción que está pasando.
    paso(i) { const l = [...$('como').children]; $('como').classList.toggle('guia', i >= 0); l.forEach((x, k) => x.classList.toggle('va', k === i)); },
    async demo(fn) { const yo = ++vuelta; if (!fn || quieto()) return; await reloj.espera(700); while (yo === vuelta && document.body.dataset.fase === 'inicio') { await fn(); this.mano(null); this.senal(null); await reloj.espera(500); } },
    pista(ms, fn) { const yo = ++ayuda; if (fn && this.aprende) reloj.espera(ms).then(() => { if (yo === ayuda && document.body.dataset.fase === 'juega') fn(); }); },
    palabra(t, clase = 'mal', x = dedo[0], y = dedo[1]) { const e = $('combo'); e.textContent = t; e.className = clase; e.style.left = `${Math.max(92, Math.min(innerWidth - 92, x))}px`; e.style.top = `${Math.max(210, y - 60)}px`; repite(e, 'va'); },
    quieta() { ayuda++; vuelta++; this.paso(-1); this.turno(''); this.senal(null); this.pasos(0); $('avance').classList.remove('con'); $('avance').querySelector('b').textContent = ''; },

    son: sonTactil,
    prisa(v) { $('avance').classList.toggle('prisa', v); },
    async cuenta() { for (const n of [3, 2, 1]) { this.golpe(n); son.tapa(); await reloj.espera(620); } this.golpe('¡YA!'); son.ya(); },
    decir(t, nota = '', dibujo = null) { const T = $('titulo'), igual = T.dataset.t === t; if (!igual) { T.dataset.t = t; conClaves(T, t); if (dibujo) T.append(dibujo); repite(T, 'entra-t'); } if ($('nota').dataset.t !== nota) { $('nota').dataset.t = nota; conClaves($('nota'), nota); } },
    golpe(t) { const e = $('golpe'); e.textContent = t; e.classList.remove('va'); void e.offsetWidth; e.classList.add('va'); },
    avance: t => $('avance').style.setProperty('--t', t),
    donde(x, y) { dedo = [x, y]; }, // para que el premio salga donde pasó y no bajo el pulgar
    vidas(v) { const antes = [...$('vidas').children].filter(x => !x.classList.contains('no')).length; if (!$('vidas').hidden && v < antes) { seguidos = 0; $('combo').classList.remove('va'); repite($('juego'), 'dano'); repite($('vidas').children[v], 'cae'); } $('vidas').hidden = false; $('vidas').setAttribute('aria-label', `Te quedan ${v} vidas`); [...$('vidas').children].forEach((x, i) => x.classList.toggle('no', i >= v)); },
    tinte: c => $('titulo').style.setProperty('--tinte', c || '#fff'),
    vibrar: p => { if (pro.ver().ajustes.vibrar) navigator.vibrate?.(p); },
  };
}

// El alto de los paneles de inicio y final: cada escena se acomoda en lo que queda libre arriba.
const medirPie = new ResizeObserver(() => { for (const [id, v] of [['p-inicio', '--pie'], ['p-final', '--pie-f']]) { const h = $(id).offsetHeight; if (h) $('juego').style.setProperty(v, `${h}px`); } }); medirPie.observe($('p-inicio')); medirPie.observe($('p-final'));
function marcador() {
  const { n, dia, paso, semana } = act, [nombre, tramo] = nombreNivel(n);
  $('nivel').textContent = dia ? `Juego ${paso + 1} de 3` : semana ? 'Reto de la semana' : act.reta ? `Desafío · Nivel ${n}` : `Nivel ${n} · ${esEspecial(n) ? 'Especial' : nombre}`;
  $('placa').dataset.tramo = tramo;
  [...$('barras').children].forEach((b, i) => b.classList.toggle('si', i <= tramo));
  $('vidas').hidden = true;
  act.kit.quieta(); act.kit.avance(0); act.kit.tinte(''); act.kit.prisa(false);
}
function preparar() {
  const { juego, n, dia, def, semana } = act;
  act.reloj.cancelar(); seguidos = 0; $('juego').classList.remove('perdio', 'dano'); $('combo').classList.remove('va');
  const especial = !dia && !semana && esEspecial(n); act.kit.denuevo();
  $('juego').classList.toggle('especial', especial);
  act.semilla = act.reta?.semilla || nuevaSemilla(); // el nivel sale entero de aquí: por eso se puede compartir
  juego.preparar(n, azarDe(dia || semana ? `${dia || semana}/${def.id}` : `${act.semilla}/${def.id}/${n}`), especial);
  marcador();
}

export function cerrar() {
  if (!act) return;
  const a = act; a.kit.quieta(); act = null; son.ambiente('');
  a.reloj.destruir(); a.juego?.destruir();
  $('caja').replaceChildren(); $('caja').className = '';
  $('pausa').close(); $('golpe').classList.remove('va'); document.body.classList.remove('cargando'); limpiar();
  $('juego').hidden = true;
  fase('web');
}

// En la portada se elige el nivel: los superados se repiten y los que faltan tienen candado.
const candado = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
function pintarNiveles(yo, tope) {
  const esp = !yo.dia && !yo.semana && esEspecial(yo.n); $('meta').hidden = !!(yo.dia || yo.semana || yo.reta && !esp); if (yo.reta) pintarDuelo($('duelo-i'), yo, null); else $('duelo-i').hidden = true;
  conClaves($('meta'), esp ? `*${yo.def.especial[0]}:* ${yo.def.especial[1]}` : `*3 estrellas:* ${yo.def.ritmo ? 'responde rápido' : 'no pierdas vidas'}`); $('meta').classList.toggle('especial', esp);
  const libre = !yo.dia && !yo.semana && !yo.reta, desde = Math.max(1, tope - 3);
  $('jugar').textContent = libre ? `Jugar nivel ${yo.n}` : yo.reta ? 'Aceptar el desafío' : 'Empezar';
  $('niveles').hidden = !libre;
  $('niveles').replaceChildren(...(libre ? [0, 1, 2, 3, 4] : []).map(k => {
    const x = desde + k, b = document.createElement('button'); b.type = 'button';
    b.className = x < tope ? 'pasado' : x === tope ? 'actual' : 'cerrado';
    b.setAttribute('aria-pressed', x === yo.n);
    b.setAttribute('aria-label', x > tope ? `Nivel ${x}, bloqueado` : `Nivel ${x}${x < tope ? `, ${pro.estrellasDe(yo.def.id, x)} de 3 estrellas` : ''}`);
    b.classList.toggle('especial', esEspecial(x)); if (x < tope) b.style.setProperty('--e', pro.estrellasDe(yo.def.id, x));
    if (x > tope) { b.innerHTML = candado; b.disabled = true; } else b.textContent = x;
    b.onclick = () => { son.despertar(); son.toque(); yo.n = x; preparar(); yo.juego?.muestra?.(); ensenar(yo); pintarNiveles(yo, tope); };
    return b;
  }));
}

// dia: si viene, es el reto de hoy y se juega una sola vez.
export async function abrir(def, { dia = null, paso = 0, niv = null, semana = null, reta = null, directo = false } = {}) {
  cerrar();
  const reloj = crearReloj();
  const yo = act = { def, reloj, dia, paso, semana, reta, n: niv || Number(local.get('nivel')) || pro.delJuego(def.id).nivel + 1, seguidos: 0 };
  yo.kit = kitDe(reloj);
  if (local.has('rapido')) reloj.velocidad(Number(local.get('rapido')) || 6);
  $('juego').hidden = false; $('juego').style.setProperty('--mundo', def.fondo); $('juego').dataset.id = def.id; document.body.classList.add('cargando'); mus.poner(def.id);
  $('volver').href = dia ? '#hoy' : semana ? '#hoy' : '#retos';
  $('caja').className = `j-${def.id}`;
  $('entrena').textContent = dia ? `Juego ${paso + 1} de 3 · ${def.entrena}` : semana ? `Reto de la semana · ${def.entrena}` : reta ? `Te desafían en “${def.nombre}”` : tipoDe(def);
  $('pregunta').textContent = def.pregunta;
  $('como').replaceChildren(...def.como.map(t => { const li = document.createElement('li'), s = document.createElement('span'); conClaves(s, t); li.append(s); return li; })) /* el texto va junto en un span: la lista es una grilla y separaría cada palabra */;
  const rec = pro.delJuego(def.id).nivel;
  $('inicio-nota').textContent = dia ? 'Un solo intento, hasta 100 puntos.' : semana ? 'Nivel 5. Juega las veces que quieras.' : reta ? `El mismo nivel ${reta.n} para los dos` : rec ? `Tu récord: nivel ${rec}` : 'Gratis, sin registrarte';
  pintarNiveles(yo, rec + 1);
  $('jugar').disabled = true;
  yo.kit.decir('');
  fase('inicio');
  try {
    const crear = (await def.cargar()).default;
    const juego = await crear({ caja: $('caja'), reloj, kit: yo.kit, quieto: quieto() });
    if (act !== yo) { juego.destruir(); return; }
    yo.juego = juego;
    preparar();
    juego.muestra?.(); if (!directo) ensenar(yo);
    if (local.has('prueba')) window.prueba = () => ({ ...juego.prueba?.(), n: yo.n });
    $('jugar').disabled = false; document.body.classList.remove('cargando');
    if (directo) jugar(); else enfocar('jugar');
  } catch (e) {
    console.error(e);
    if (act === yo) { document.body.classList.remove('cargando'); cerrarParcial(); fase('error'); }
  }
}
const ensenar = yo => yo.kit.demo(yo.juego?.demo && (() => yo.juego.demo()));
const cerrarParcial = () => { act.reloj.destruir(); $('caja').replaceChildren(); };

const ganadas = () => [...PREMIOS.filter(p => p.cuesta <= pro.puntos()), ...pro.medallas(JUEGOS.map(j => j.id)).filter(m => m.si).map(m => m.nombre)];
const brillo = (r, def, kit) => { if (!r.bien) return 0; if (!def.ritmo) return 3 - Math.min(2, r.fallos || 0); const s = kit.ritmo(); return s <= def.ritmo[0] ? 3 : s <= def.ritmo[1] ? 2 : 1; };
// Las estrellas caen una por una; la que falta queda en sombra y se dice cómo ganarla.
function mostrarEstrellas(yo, n) {
  const e = $('estrellas'); e.hidden = !n; $('falta').hidden = !n || n === 3; if (!n) return;
  e.setAttribute('aria-label', `${n} de 3 estrellas`); [...e.children].forEach((x, i) => { x.className = ''; void x.offsetWidth; x.className = i < n ? 'si' : ''; if (i < n) setTimeout(() => { if (act === yo) son.estrella(i); }, 380 + i * 300); });
  $('falta').textContent = yo.def.ritmo ? 'Responde más rápido y ganas las 3' : 'Sin perder vidas ganas las 3';
}
// Lo que se ganó: puntos que suben, medalla nueva y fiesta.
function premiar(yo, r, antes, tenia, record) {
  const mas = pro.puntos() - antes, nuevas = ganadas().filter(m => !tenia.has(m));
  const m1 = mente.anotar(), m0 = yo.mente ?? m1; $('mental').hidden = m1 <= m0; if (m1 > m0) contar($('mental').lastElementChild, m1, m0);
  $('ganados').hidden = !mas; if (mas) contar($('ganados'), mas, 0, x => `+${x} puntos`);
  const deRango = x => MARCOS.includes(x) && RANGOS.some(r => r.id === x.id); nuevas.sort((a, b) => deRango(b) - deRango(a)); const per = PREMIOS.find(p => p === nuevas[0]), sube = MARCOS.includes(per) && RANGOS.find(r => r.id === per.id); $('premio').hidden = !nuevas.length; $('premio').classList.toggle('persona', !!per);
  // Un color o un fondo nuevo se muestra puesto en el personaje de la persona.
  if (nuevas.length) { const v = $('premio').firstElementChild; let n; if (per && !sube) n = figura(conPremio(per)); else { n = document.createElement('img'); n.src = sube ? `img/3d/r-${sube.id}.webp` : 'img/3d/medalla.webp'; n.alt = ''; n.width = n.height = 54; } v.replaceWith(n); $('premio-n').textContent = sube ? `¡Subiste a rango ${sube.nombre}!` : per ? `Ganaste ${nombreDe(per)}` : nuevas.length > 1 ? `${nuevas.length} medallas nuevas` : `Medalla: ${nuevas[0]}`; }
  const abre = per && porReclamar(); $('premio').disabled = !abre; $('premio').onclick = () => { const l = porReclamar(); $('premio').hidden = true; revelar(l); }; $('premio-va').hidden = !abre;
  $('juego').classList.toggle('perdio', !r.bien); if (r.bien) confeti(record || nuevas.length > 0);
  const otros = JUEGOS.filter(j => j !== yo.def).sort((a, b) => pro.delJuego(a.id).jugadas - pro.delJuego(b.id).jugadas); $('otro').hidden = !!(yo.dia || yo.semana); $('otro').href = `#${otros[0].id}`; $('otro').textContent = `Otro juego: ${otros[0].nombre}`;
}
async function jugar() {
  const yo = act;
  if (!yo?.juego) return;
  son.despertar(); son.ambiente(yo.def.id);
  fase('juega'); preparar(); limpiar();
  const antes = pro.puntos(), tenia = new Set(ganadas());
  medir(yo.def.id, 'partida', { nivel: yo.n });
  if ($('juego').classList.contains('especial')) { $('juego').dataset.turno = ''; const c = $('presenta'); c.replaceChildren(); const a = document.createElement('small'), b = document.createElement('b'), t = document.createElement('span'); a.textContent = 'Nivel especial'; b.textContent = yo.def.especial[0]; t.textContent = yo.def.especial[1][0].toUpperCase() + yo.def.especial[1].slice(1) + '.'; c.append(a, b, t); repite(c, 'va'); son.especial(); await yo.reloj.espera(2100); c.classList.remove('va'); if (act !== yo) return; }
  yo.mente = mente.puntaje(); const r = await yo.juego.jugar(yo.n);
  if (act !== yo) return;
  yo.kit.quieta(); son.ambiente(yo.def.id, .4);
  $('truco').hidden = r.bien; conClaves($('truco'), `*Truco:* ${yo.def.truco}`);
  mus.bajar(.45); setTimeout(() => mus.bajar(1), 1600);
  medir(yo.def.id, 'respuesta', { nivel: yo.n, bien: r.bien });
  const libre = !yo.dia && !yo.semana && !yo.reta; yo.mio = resultado(r, yo.def, yo.kit);
  const luces = libre ? brillo(r, yo.def, yo.kit) : 0;
  const record = pro.anotar(yo.def.id, libre ? yo.n : Math.min(yo.n, pro.delJuego(yo.def.id).nivel), r.bien, luces, yo.def.medio ? yo.kit.ritmo() : 0); mostrarEstrellas(yo, luces);
  yo.seguidos = r.bien ? yo.seguidos + 1 : 0;
  yo.ultimo = r;
  $('duelo-f').hidden = true; if (yo.dia) return finDelReto(yo, r, antes, tenia);
  if (yo.reta) return finDelDesafio(yo, r, antes, tenia);
  yo.kit.decir(r.titulo, r.nota);
  if (yo.semana) { pro.anotarSemana(yo.semana, r.bien); enviar(); }
  $('record').textContent = yo.semana ? (r.bien ? '¡Ganaste el reto de la semana! 100 puntos más.' : 'Puedes volver a intentarlo esta semana.') : record ? `Nuevo récord: nivel ${yo.n}` : pro.delJuego(yo.def.id).nivel ? `Tu récord: nivel ${pro.delJuego(yo.def.id).nivel}` : 'Inténtalo otra vez.';
  $('record').classList.toggle('nuevo', record || (!!yo.semana && r.bien)); premiar(yo, r, antes, tenia, record);
  if (record && yo.n % 5 === 0) { const m = pro.materialDe(yo.n / 5); $('record').textContent = `¡Piso de ${m.nombre}! Tu cofre está en Yo.`; if ($('premio').hidden) { const i = document.createElement('img'); i.src = `img/3d/cofre-${m.id}.webp`; i.alt = ''; i.width = i.height = 54; $('premio').firstElementChild.replaceWith(i); $('premio').hidden = false; $('premio').classList.remove('persona'); $('premio-n').textContent = `Cofre de ${m.nombre}: +${m.vale}`; } }
  $('seguir').textContent = yo.semana && r.bien ? 'Volver a Hoy' : r.bien ? 'Siguiente nivel' : 'Jugar otra vez';
  $('retar').textContent = yo.semana ? 'Desafiar a alguien' : `Desafiar con mis ${yo.mio}`; $('retar').hidden = !!yo.semana || !r.bien;
  fase('final');
  enfocar('seguir');
}
function finDelDesafio(yo, r, antes, tenia) {
  const { suyo, semilla } = yo.reta, gana = yo.mio > suyo, igual = yo.mio === suyo, dif = Math.abs(yo.mio - suyo); yo.gano = gana;
  if (gana) pro.anotarDesafio(`${yo.def.id}${semilla}`);
  premiar(yo, { ...r, bien: gana }, antes, tenia, false); $('juego').classList.toggle('perdio', !gana && !igual); $('truco').hidden = gana;
  yo.kit.decir(gana ? '¡Ganaste el desafío!' : igual ? '¡Empate!' : r.bien ? 'Te ganó por poco' : 'Te ganó esta vez', igual ? 'Juega otra vez para desempatar' : `Por ${dif} puntos`); if (!gana && !igual && r.bien && dif > 60) yo.kit.decir('Te ganó esta vez', `Por ${dif} puntos`);
  pintarDuelo($('duelo-f'), yo, yo.mio); if (gana) son.especial(); $('record').textContent = '';
  $('seguir').textContent = gana ? 'Devolver el desafío' : 'Jugar otra vez'; $('retar').hidden = !r.bien; $('retar').textContent = gana ? 'Jugar otra vez' : 'Desafiar a otra persona';
  $('otro').href = '#retos'; $('otro').textContent = 'Ver todos los juegos'; $('otro').hidden = false;
  fase('final'); enfocar('seguir');
}
function finDelReto(yo, r, antes, tenia) {
  pro.anotarReto(yo.dia, yo.paso, r.puntos); enviar(); premiar(yo, r, antes, tenia, false);
  yo.kit.decir(r.titulo, `${r.puntos} de 100 puntos`);
  $('record').textContent = '';
  $('seguir').textContent = yo.paso < 2 ? 'Siguiente juego' : 'Ver mi resultado';
  fase('final-reto');
  enfocar('seguir');
}

$('jugar').onclick = () => { jugar(); };
$('seguir').onclick = () => {
  son.despertar();
  if (act.dia) return seguirReto();
  if (act.reta) return act.gano ? desafiar($('seguir')) : jugar();
  if (act.semana) { if (act.ultimo.bien) location.hash = '#hoy'; else jugar(); return; }
  if (act.ultimo.bien) act.n++;
  jugar();
};

// --- Pausa ---
export function pausar() {
  if (!act || document.body.dataset.fase !== 'juega' || $('pausa').open) return;
  act.reloj.pausar(true); mus.bajar(.3); son.ambiente(act.def.id, 0);
  $('pausa-como').replaceChildren(...[...$('como').children].map(x => x.cloneNode(true)));
  $('reiniciar').hidden = !!act.dia;
  $('pausa').showModal();
}
$('b-pausa').onclick = pausar;
$('pausa').addEventListener('close', () => { act?.reloj.pausar(false); mus.bajar(1); if (act && document.body.dataset.fase === 'juega') son.ambiente(act.def.id); });
$('continuar').onclick = () => $('pausa').close();
$('reiniciar').onclick = () => { $('pausa').close(); jugar(); };
$('salir').onclick = () => { $('pausa').close(); location.hash = $('volver').hash; };
document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); });
addEventListener('keydown', e => { if (e.key === 'p' || e.key === 'Escape') { if (!$('pausa').open && document.body.dataset.fase === 'juega') { e.preventDefault(); pausar(); } } });

// --- Reto de hoy ---
export function empezarReto() {
  const dia = pro.diaDe(), { nivel, juegos } = retoDe(dia), hecho = pro.delDia(dia).reto;
  const paso = [0, 1, 2].find(i => !Number.isFinite(hecho[i]));
  if (paso === undefined) return resultadoReto(dia);
  return abrir(juegos[paso], { dia, paso, niv: nivel });
}
function seguirReto() { const { dia, paso } = act; if (paso < 2) empezarReto(); else resultadoReto(dia); }

export async function compartir(texto, ruta, boton) {
  const url = `${location.origin}${location.pathname}?v=reto${ruta}`, antes = boton.textContent;
  medir(act?.def.id || 'hoy', 'reto');
  const listo = t => { boton.textContent = t; setTimeout(() => { boton.textContent = antes; }, 2500); };
  try { if (navigator.share) return await navigator.share({ text: texto, url }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(`${texto}\n${url}`); listo('Copiado, pégalo donde quieras'); } catch { listo('No se pudo compartir'); }
}
// En la vista previa el enlace no le serviría a nadie más: ahí se abre el desafío tal como lo vería quien lo recibe.
function desafiar(boton) {
  const { def, n, semilla, mio } = act, ruta = `#desafio-${def.id}-${n}-${semilla}-${mio}-${(({ p, g, f, m, e }) => { const [a, ...b] = [p, g, f, m, e].map(x => x.toString(36)); return `${a}-${b.join('')}`; })(mia())}`;
  if (/claude/.test(location.hostname) || local.has('vista')) { if (location.hash === ruta) return abrir(def, { reta: leerReta(ruta.slice(1)), niv: n }); location.hash = ruta; return; }
  return compartir(`Hice ${mio} de 1000 en “${def.nombre}”, nivel ${n}. ¿Me ganas?`, ruta, boton);
}
$('retar').onclick = () => (act.reta && act.gano ? jugar() : desafiar($('retar')));

const cuadros = p => (p >= 90 ? '🟩🟩🟩' : p >= 60 ? '🟩🟩⬜' : p >= 25 ? '🟩⬜⬜' : '⬜⬜⬜');
async function resultadoReto(dia) {
  cerrar();
  const { juegos } = retoDe(dia), puntos = pro.delDia(dia).reto, total = puntos.reduce((a, b) => a + b, 0), r = pro.racha();
  contar($('r-total'), total); if (total >= 150) setTimeout(() => confeti(total >= 270), 350);
  $('r-lista').replaceChildren(...juegos.map((j, i) => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b'), im = document.createElement('img'); im.src = imagen(j); im.alt = ''; a.textContent = j.nombre; b.textContent = puntos[i]; li.append(im, a, b); return li; }));
  $('r-racha').textContent = r.racha === 1 ? 'Empezaste una racha. Vuelve mañana para que crezca.' : `Llevas ${r.racha} días seguidos.`;
  $('r-gente').textContent = '';
  const fecha = dia.split('-').reverse().slice(0, 2).join('/');
  $('r-compartir').onclick = () => compartir(`Nejo Shorts, reto del ${fecha}: ${total}/300\n${juegos.map((j, i) => `${cuadros(puntos[i])} ${j.entrena}`).join('\n')}`, '#hoy', $('r-compartir'));
  $('resultado').showModal();
  if (total === 300) { son.gana(); }
  const s = await comparar(dia, total);
  if (s !== null) $('r-gente').textContent = `Te fue mejor que al ${s} % de quienes jugaron hoy.`;
}
$('resultado').addEventListener('close', () => { location.hash = '#hoy'; });
$('r-ranking').onclick = () => { $('resultado').close(); setTimeout(() => { location.hash = '#ranking'; }); };
$('r-cerrar').onclick = () => $('resultado').close();
