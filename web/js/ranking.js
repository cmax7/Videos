// Ranking de la semana: los puntos del reto de cada día. Los mismos juegos para todo el mundo, así que es parejo.
// Es voluntario. Se manda un apodo elegido de una lista, el personaje y los puntos; nunca un texto escrito por la persona.
import * as pro from './base/progreso.js';
import * as son from './base/sonido.js';
import { semanaDe, rangoDe, RANGOS } from './juegos/lista.js';
import { confeti, quieto } from './efectos.js';
import { mostrarCofre } from './progreso-vivo.js';
import { figura, mia } from './figura.js';
import { azarDe } from './base/azar.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
export const ANIMALES = ['Puma', 'Zorro', 'Cóndor', 'Pudú', 'Lobo', 'Tigre', 'Búho', 'Delfín', 'Colibrí', 'Orca', 'Lince', 'Halcón', 'Tortuga', 'Mapache', 'Pingüino', 'Camaleón'], ADJETIVOS = ['Veloz', 'Audaz', 'Genial', 'Fugaz', 'Tenaz', 'Sagaz', 'Feliz', 'Brillante', 'Valiente', 'Imparable', 'Ágil', 'Paciente'];
export const apodo = ([a, b, n]) => `${ANIMALES[a] || ANIMALES[0]} ${ADJETIVOS[b] || ADJETIVOS[0]} ${n}`;
const alAzar = () => { const r = n => Math.floor(Math.random() * n); return [r(ANIMALES.length), r(ADJETIVOS.length), 10 + r(90)]; };
// En la vista previa y en pruebas no hay servidor: se muestra un ejemplo, y se dice que es un ejemplo.
const ejemplo = () => /claude/.test(location.hostname) || !location.hostname || new URLSearchParams(location.search).has('ejemplo');
const semana = () => Number(semanaDe(pro.diaDe()).clave.slice(1));
export const participa = () => !!pro.ver().ranking;
const cuerpo = () => { const r = pro.ver().ranking, { p, g, f, m, e } = mia(); return { clave: r.clave, semana: semana(), apodo: r.apodo, p, g, f, m, e, r: rangoDe(pro.puntos()), puntos: pro.semana(pro.diaDe()).total }; };
const pedir = async (metodo, datos) => { const r = await fetch(`/api/ranking${datos ? '' : `?semana=${semana()}`}`, { method: metodo, credentials: 'omit', ...(datos ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(datos), keepalive: true } : {}) }); if (!r.ok) throw new Error(r.status); return r.status === 204 ? null : r.json(); };
export const enviar = () => { if (participa() && !ejemplo()) pedir('POST', cuerpo()).catch(() => {}); };
export const salir = () => { const r = pro.ver().ranking; if (!r) return; delete pro.ver().ranking; pro.guardar(); if (!ejemplo()) pedir('DELETE', { clave: r.clave }).catch(() => {}); };
function deEjemplo() {
  const van = 8 - semanaDe(pro.diaDe()).quedan, de = (s, dias, yo) => {
    const z = azarDe(`ejemplo${s}`), e = n => Math.floor(z() * n), l = Array.from({ length: 24 }, () => { const x = { apodo: [e(ANIMALES.length), e(ADJETIVOS.length), 10 + e(90)], p: e(16), g: e(3) ? 0 : e(11), f: e(12), m: e(16), r: e(7), e: e(3) ? 0 : e(13) }, base = 60 + z() * 190, d = Array.from({ length: 7 }, () => Math.round(Math.max(20, Math.min(300, base + (z() - .5) * 130)))), suma = n => d.slice(0, n).reduce((a, b) => a + b, 0); return { ...x, puntos: suma(dias), ayer: suma(dias - 1) }; });
    if (yo) l.push({ ...yo, yo: true, ayer: yo.puntos - deHoy() }); const lugares = [...l].sort((a, b) => b.ayer - a.ayer); l.sort((a, b) => b.puntos - a.puntos); if (dias > 1 && s === semana()) l.forEach((x, i) => { x.sube = x.ayer ? lugares.indexOf(x) - i : 0; });
    const i = l.findIndex(x => x.yo); return { total: l.length, lugar: i + 1, top: l.slice(0, 20), yo: i >= 20 ? l[i] : null, sigue: i > 0 ? l[i - 1] : null, detras: i >= 0 ? l[i + 1] || null : null };
  };
  const d = de(semana(), van, participa() && pro.semana(pro.diaDe()).total > 0 && cuerpo()); return { ...d, antes: de(semana() - 7, 7) };
}
const deHoy = () => pro.delDia().reto.reduce((a, b) => a + (b || 0), 0), faltanHoy = () => 3 - pro.delDia().reto.filter(Number.isFinite).length, nPuntos = n => `${n} ${n === 1 ? 'punto' : 'puntos'}`;
// Quién subió y quién bajó: se compara con la última vez que se miró un día anterior. Vive solo en el teléfono.
function moverse(d) {
  if (ejemplo()) return; const g = pro.ver(), sem = semana(), hoy = pro.diaDe(), f = g.rkFoto?.sem === sem ? g.rkFoto : { sem, dia: hoy, l: {}, previo: {} }, todos = [...d.top.map((x, i) => [x, i + 1]), ...(d.yo ? [[{ ...d.yo, yo: true }, d.lugar]] : [])], k = x => (x.yo ? 'yo' : x.apodo.join());
  if (f.dia !== hoy) { f.previo = f.l; f.dia = hoy; } for (const [x, n] of todos) x.sube = f.previo[k(x)] ? f.previo[k(x)] - n : 0; if (d.yo) d.yo.sube = todos.at(-1)[0].sube; f.l = Object.fromEntries(todos.map(([x, n]) => [k(x), n])); g.rkFoto = f; pro.guardar();
}
const flecha = n => { const e = el('i', n > 0 ? 'mv mv-s' : n < 0 ? 'mv mv-b' : 'mv', n > 0 ? `▲${n}` : n < 0 ? `▼${-n}` : ''); if (n) e.setAttribute('aria-label', n > 0 ? `subió ${n}` : `bajó ${-n}`); return e; };
const insignia = r => { const i = el('img', 'insignia'), q = RANGOS[r] || RANGOS[0]; i.src = `img/3d/r-${q.id}.webp`; i.alt = ''; return i; }, rango = r => (RANGOS[r] || RANGOS[0]).nombre, cofre = n => { const i = el('img'); i.src = `img/3d/cofre-${n}.webp`; i.alt = ''; return i; };
const COFRE = l => (l === 1 ? 'oro' : l === 2 ? 'plata' : l === 3 ? 'bronce' : 'piedra'), ahora = () => (ver ? ultimo.antes : ultimo);
function fila(x, n, k) {
  const li = el('li', x.yo ? 'yo' : ''), b = el('button'), t = el('span', 'fl-n'), s = el('small'); b.type = 'button'; li.style.setProperty('--n', k); s.append(insignia(x.r), x.yo ? 'Tú' : rango(x.r)); t.append(el('b', '', apodo(x.apodo)), s);
  const l = el('em', '', n); if (!ver) l.append(flecha(x.sube || 0)); b.append(l, figura(x), t, el('strong', '', x.puntos)); b.onclick = () => rival(x, n); li.append(b); return li;
}
// Tocar a alguien: se ve en grande y se compara con la persona.
function rival(x, n) {
  son.despertar(); son.toque(); const d = $('rival'), mios = ver ? null : pro.semana(pro.diaDe()).total, c = $('rv-caja'), nom = el('h2', '', apodo(x.apodo)), r = el('p', 'rv-r'); r.append(insignia(x.r), `Rango ${rango(x.r)}`); const cara = el('div', 'rv-cara'); cara.append(el('b', `rv-l l${n}`, `${n}º`), figura(x, 'grande')); c.replaceChildren(cara, nom, r);
  if (x.yo || ver) c.append(el('strong', 'rv-p', nPuntos(x.puntos)), el('p', '', x.yo ? 'Así te ven los demás.' : 'Su total de la semana pasada.'));
  else {
    const max = Math.max(x.puntos, mios, 1), dif = x.puntos - mios, bar = (quien, v, clase) => { const f = el('div', `rv-b ${clase}`), i = el('i'), k = el('i'); k.style.setProperty('--v', v / max); i.append(k); f.append(el('span', '', quien), i, el('b', '', v)); return f; }; c.append(bar(apodo(x.apodo).split(' ')[0], x.puntos, ''), bar('Tú', mios, 'tu'));
    const queda = faltanHoy() * 100; c.append(el('p', '', dif > 0 ? `Te lleva ${nPuntos(dif)}.${queda ? dif < queda ? ` Hoy todavía puedes ganar ${queda}: ¡te alcanza!` : ` Hoy todavía puedes ganar ${queda}.` : ' Mañana hay otro reto para acercarte.'}` : dif < 0 ? `Le llevas ${nPuntos(-dif)}. ¡Que no te alcance!` : 'Van igual. Un punto más y pasas.'));
  }
  const va = $('rv-va'), juega = !x.yo && !ver && faltanHoy() > 0; va.textContent = juega ? 'Jugar el reto de hoy' : 'Seguir'; va.onclick = () => { d.close(); if (juega) location.hash = '#reto'; }; $('rv-no').hidden = !juega; d.showModal();
}
// Tu carrera: quién va justo delante, quién viene detrás y hasta dónde se puede llegar hoy.
function pintarTuyo(d) {
  const c = $('rk-tuyo'), yo = cuerpo(), hoy = pro.diaDe(), van = 8 - semanaDe(hoy).quedan, hay = d.lugar > 0, mio = d.yo || d.top.find(x => x.yo); c.hidden = false;
  const cab = el('div', 'rk-yo'), q = el('div'), l = el('strong', '', hay ? `${d.lugar}º` : '–'); q.append(el('b', '', apodo(yo.apodo)), el('small', '', hay ? `de ${d.total} · ${nPuntos(yo.puntos)}` : 'Todavía sin puntos')); const lugar = el('div', 'rk-lugar'); lugar.append(l); if (mio?.sube) lugar.append(flecha(mio.sube)); cab.append(lugar, q); const partes = [cab];
  if (hay && (d.sigue || d.detras)) {
    const p = el('div', 'rk-pista'), a = d.detras?.puntos ?? 0, b = d.sigue?.puntos ?? yo.puntos, x = d.sigue ? d.detras ? Math.max(.27, Math.min(.73, .1 + .8 * (yo.puntos - a) / Math.max(1, b - a))) : .3 : .85, pone = (z, donde, clase, texto, n) => { const e = el('button', clase); e.type = 'button'; e.style.left = `${donde * 100}%`; e.append(el('small', '', texto), figura(z)); e.onclick = () => rival(z, n); return e; };
    p.append(el('i', 'via')); if (d.detras) p.append(pone(d.detras, .1, '', `−${yo.puntos - d.detras.puntos}`, d.lugar + 1)); if (d.sigue) p.append(pone(d.sigue, .9, '', `+${d.sigue.puntos - yo.puntos}`, d.lugar - 1)); p.append(pone({ ...yo, yo: true }, x, 'yo', 'Tú', d.lugar)); partes.push(p);
  }
  const queda = faltanHoy() * 100, cabe = d.top.filter(x => !x.yo && x.puntos >= yo.puntos + queda).length + 1, m = el('p', 'rk-dice'), falta = d.sigue ? d.sigue.puntos - yo.puntos + 1 : 0;
  if (!hay) m.textContent = 'Juega el reto de hoy para entrar al ranking.'; else if (d.lugar === 1) m.textContent = '¡Vas en primer lugar! Defiéndelo hasta el domingo.'; else if (queda && cabe < d.lugar && cabe <= 20) m.append('Hoy puedes ganar hasta ', el('b', '', nPuntos(queda)), ': te alcanzan para el ', el('b', '', `lugar ${cabe}`), '.'); else m.append(el('b', '', nPuntos(falta)), ` más y pasas a ${apodo(d.sigue.apodo)}.${queda ? '' : ' Mañana hay otro reto.'}`);
  const dias = el('ol', 'rk-dias'); dias.append(...['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((n, i) => { const f = pro.sumarDias(hoy, i - van + 1), v = pro.delDia(f).reto.reduce((a, b) => a + (b || 0), 0), li = el('li', i === van - 1 ? 'hoy' : i >= van ? 'luego' : ''), barra = el('i'); barra.style.setProperty('--h', v / 300); li.append(barra, el('b', '', i >= van ? '' : v), el('span', '', n)); li.setAttribute('aria-label', `${i === van - 1 ? 'hoy' : f}: ${v} puntos`); return li; }));
  partes.push(m, dias); if (faltanHoy()) { const a = el('a', 'boton', faltanHoy() < 3 ? 'Seguir el reto de hoy' : 'Jugar el reto de hoy'); a.href = '#reto'; partes.push(a); } c.replaceChildren(...partes);
}
// La barra que acompaña mientras se recorre la lista. Se esconde cuando la tarjeta completa está a la vista.
function pintarBarra(d) {
  const b = $('rk-barra'), t = el('span'), va = el('b', 'bb-va'); b.hidden = !!ver; if (ver) return;
  if (participa()) { const s = d.sigue; t.append(el('b', '', d.lugar ? `Vas ${d.lugar}º de ${d.total}` : 'Entra al ranking'), el('small', '', !d.lugar ? 'Juega el reto de hoy' : s ? `A ${nPuntos(s.puntos - pro.semana(pro.diaDe()).total + 1)} del lugar ${d.lugar - 1}` : 'Defiende tu lugar')); va.textContent = faltanHoy() ? 'Jugar' : 'Ver'; b.onclick = () => { son.despertar(); son.toque(); if (faltanHoy()) location.hash = '#reto'; else baja('rk-tuyo'); }; }
  else { const n = entraria(d); t.append(el('b', '', n ? `Entrarías en el lugar ${n}` : 'Compite esta semana'), el('small', '', 'Es gratis y sin registro')); va.textContent = 'Participar'; b.onclick = () => { son.despertar(); son.toque(); baja('rk-entrar'); }; } b.replaceChildren(figura(mia()), t, va);
}
const baja = id => $(id).scrollIntoView({ block: 'center', behavior: quieto() ? 'instant' : 'smooth' });
// En qué lugar quedaría con los puntos que ya tiene esta semana. Si no alcanza a verse en los 20 primeros, no se inventa.
const entraria = d => { const p = pro.semana(pro.diaDe()).total, n = p ? d.top.filter(x => x.puntos >= p).length + 1 : 0; return n && (n <= d.top.length || d.top.length < 20) ? n : 0; };
let propuesto = null, turno = 0, ver = 0, ultimo = null;
function pintarTabla() {
  const d = ahora(), podio = $('rk-podio'), caja = $('rk-lista'), top = d?.top || []; [...$('rk-cual').children].forEach((b, i) => b.setAttribute('aria-pressed', i === ver)); $('p-ranking').dataset.ver = ver;
  $('rk-aviso').textContent = ver ? d?.lugar ? `Terminaste en el lugar ${d.lugar} de ${d.total}` : top.length ? '' : 'La semana pasada no jugó nadie.' : top.length ? '' : 'Todavía no hay nadie esta semana. ¡Estrénalo!'; podio.hidden = ver && !top.length;
  podio.querySelector('ol').replaceChildren(...[1, 0, 2].map(i => {
    const x = top[i], e = el('li', `p${i + 1}${x?.yo ? ' yo' : ''}`), b = el('button'); b.type = 'button';
    if (!x) { e.classList.add('libre'); b.append(el('i', 'cara', '?'), el('b', '', ver ? 'Sin nadie' : 'Lugar libre')); b.onclick = () => { son.despertar(); son.toque(); if (!ver) participa() ? location.hash = '#reto' : baja('rk-entrar'); }; e.append(b); return e; }
    if (!i) { const c = el('img', 'corona'); c.src = 'img/3d/j-corona.webp'; c.alt = ''; e.append(c); } b.append(figura(x, 'media'), el('b', '', apodo(x.apodo)), el('span', '', x.puntos)); b.onclick = () => rival(x, i + 1); e.append(b); return e;
  }));
  const l = top.slice(3).map((x, i) => fila(x, i + 4, i)), corte = (clase, ...h) => { const li = el('li', `corte ${clase}`); li.append(...h); return li; };
  if (l.length > 7) l.splice(7, 0, corte('fin', el('span', '', ver ? 'Hasta aquí llegó el premio' : 'Hasta aquí llega el premio'))); if (l.length) l.unshift(corte('zona', cofre('piedra'), el('span', '', 'Lugares 4 a 10'), el('b', '', '+50')));
  if (d?.yo) { if (d.lugar > 21) l.push(corte('salto', el('span', '', '···'))); l.push(fila({ ...d.yo, yo: true }, d.lugar, 12)); } caja.replaceChildren(...l); if (d) pintarBarra(d);
}
// El premio de la semana pasada espera en un cofre, y se cobra una sola vez al abrirlo.
function cobrar(d) {
  const l = d.antes?.lugar, sem = semana() - 7, e = $('rk-gano'); if (!l || ejemplo() || pro.ver().lugares?.[sem] !== undefined) return; const gana = pro.premioLugar(l); if (!gana) { pro.anotarLugar(sem, l); return; }
  e.hidden = false; e.replaceChildren(cofre(COFRE(l)), el('span'), el('b', 'bb-va', 'Abrir')); e.children[0].className = 'cofrecito'; e.children[1].append(el('b', '', `¡Terminaste en el lugar ${l}!`), el('small', '', 'Tu cofre de la semana pasada te espera'));
  e.onclick = () => mostrarCofre({ n: COFRE(l), titulo: `Lugar ${l} de ${d.antes.total}`, nota: 'Ranking de la semana pasada', puntos: gana, abrir: () => { pro.anotarLugar(sem, l); e.hidden = true; confeti(true); } });
}
const cuentaAtras = () => { const [a, m, x] = pro.diaDe().split('-').map(Number), q = semanaDe(pro.diaDe()).quedan, h = Math.max(1, Math.ceil((new Date(a, m - 1, x + q) - Date.now()) / 36e5)), d = Math.floor(h / 24); return d ? `Quedan ${d} d ${h % 24} h` : `Quedan ${h} h`; };
export async function pintarRanking() {
  const yo = ++turno, dentro = participa(), aviso = $('rk-aviso');
  $('rk-queda').textContent = cuentaAtras(); $('rk-entrar').hidden = dentro; $('rk-salir').hidden = !dentro; $('rk-ejemplo').hidden = !ejemplo(); $('rk-gano').hidden = true; if (!dentro) $('rk-tuyo').hidden = true;
  if (!dentro) { propuesto ??= alAzar(); $('rk-apodo').textContent = apodo(propuesto); $('rk-cara').replaceChildren(figura(mia(), 'media')); }
  if (!ultimo) { aviso.textContent = 'Cargando...'; $('rk-barra').hidden = true; }
  try {
    const d = ejemplo() ? deEjemplo() : dentro ? await pedir('POST', cuerpo()) : await pedir('GET'); if (yo !== turno) return; ultimo = d; moverse(d); if (dentro) { pintarTuyo(d); cobrar(d); } else { const n = entraria(d); $('rk-invita').textContent = n ? `Con tus ${nPuntos(pro.semana(pro.diaDe()).total)} entrarías en el lugar ${n}` : 'Suma los puntos de tu reto de cada día'; } pintarTabla();
  } catch (e) { if (yo !== turno) return; if (!/^(\d+|Failed|Load|NetworkError)/.test(e.message)) console.error(e); aviso.textContent = 'No se pudo cargar. Revisa tu conexión y vuelve a entrar.'; for (const k of ['rk-podio', 'rk-tuyo', 'rk-barra']) $(k).hidden = true; $('rk-lista').replaceChildren(); ultimo = null; }
}
const vistas = new Set() /* tarjetas que ya quedaron arriba */, mira = new IntersectionObserver(l => { l.forEach(x => (!x.isIntersecting && x.boundingClientRect.height && x.boundingClientRect.top < 0 ? vistas.add(x.target.id) : vistas.delete(x.target.id))); $('rk-barra').classList.toggle('va', vistas.size > 0); }, { rootMargin: '0px 0px -190px' }); mira.observe($('rk-tuyo')); mira.observe($('rk-entrar'));
$('rv-no').onclick = () => $('rival').close();
[...$('rk-cual').children].forEach((b, i) => { b.onclick = () => { son.despertar(); son.toque(); ver = i; if (ultimo) pintarTabla(); }; });
$('rk-otro').onclick = () => { son.despertar(); son.toque(); propuesto = alAzar(); $('rk-apodo').textContent = apodo(propuesto); };
$('rk-si').onclick = () => { son.despertar(); son.gana(); pro.ver().ranking = { clave: [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), apodo: propuesto }; pro.guardar(); pintarRanking(); scrollTo(0, 0); };
$('rk-salir').onclick = () => { son.despertar(); son.toque(); salir(); pintarRanking(); };
