// Tu evolución: esta semana contra la última en que jugaste. Solo compara a la persona consigo misma.
import * as pro from './base/progreso.js';
import { JUEGOS } from './juegos/lista.js';
import * as son from './base/sonido.js';
import { grafico, mirar, pintarMente } from './progreso-vivo.js';
const $ = id => document.getElementById(id);
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; if (x !== '') e.textContent = x; return e; };
const seg = s => `${s.toFixed(s < 10 ? 1 : 0).replace('.', ',')} s`;
export function pintarEvolucion() {
  pintarMente();
  const hoy = pro.diaDe(), a = pro.semana(hoy), b = pro.semana(pro.sumarDias(hoy, -7)), dato = (q, n, t, antes) => { const li = el('li'), d = el('button'), x = el('small', '', t); d.append(el('b', '', n), x); if (antes !== undefined) { const c = n - antes; d.append(el('span', c > 0 ? 'sube' : '', c > 0 ? `+${c}` : c < 0 ? `antes, ${antes}` : 'igual')); } d.type = 'button'; d.dataset.q = q; d.onclick = () => { son.despertar(); son.toque(); mirar(q); }; li.append(d); return li; };
  const hubo = b.dias > 0; $('ev-resumen').replaceChildren(dato('dias', a.dias, a.dias === 1 ? 'día' : 'días', hubo ? b.dias : undefined), dato('partidas', a.partidas, a.partidas === 1 ? 'partida' : 'partidas', hubo ? b.partidas : undefined), dato('puntos', a.puntos, 'puntos del reto', hubo ? b.puntos : undefined));
  $('ev-nota').textContent = hubo ? 'Comparado con la semana pasada. Toca un dato o un juego para ver sus semanas.' : 'Toca un dato o un juego para ver sus semanas.';
  const filas = JUEGOS.map(j => { const x = a.juegos[j.id], y = pro.semanaAnterior(hoy, j.id); return x && { j, x, y }; }).filter(Boolean).sort((p, q) => q.x.k - p.x.k);
  $('ev-juegos').replaceChildren(...filas.map(({ j, x, y }) => {
    const li = el('li'), bo = el('button'), i = el('img'), t = el('span'), d = el('strong'); i.src = `img/3d/${j.id === 'mapache' ? 'mapache-m' : j.id}.webp`; i.alt = '';
    const s = x.m ? x.t / x.m : 0, s0 = y?.m ? y.t / y.m : 0, g = Math.round(100 * x.g / x.k), g0 = y ? Math.round(100 * y.g / y.k) : 0; let texto, mejora = 0, dice = '';
    if (s) { texto = s0 ? `${seg(s0)} → ${seg(s)}` : `Respondes en ${seg(s)}`; if (s0) { mejora = Math.round(100 * (s0 - s) / s0); dice = mejora > 3 ? `${mejora} % más rápido` : mejora < -3 ? 'Más lento' : 'Igual'; } }
    else { texto = y ? `Ganas ${g0} % → ${g} %` : `Ganas ${g} de cada 100`; if (y) { mejora = g - g0; dice = mejora > 3 ? 'Ganas más' : mejora < -3 ? 'Ganas menos' : 'Igual'; } }
    t.append(el('b', '', j.nombre), el('small', '', texto)); if (dice) { d.textContent = dice; d.className = mejora > 3 ? 'sube' : ''; } bo.type = 'button'; bo.dataset.q = j.id; bo.append(i, t, d); bo.onclick = () => { son.despertar(); son.toque(); mirar(j.id); $('ev-graf').scrollIntoView({ block: 'center', behavior: 'smooth' }); }; li.append(bo); return li;
  }));
  $('ev-vacio').hidden = filas.length > 0; grafico();
}
