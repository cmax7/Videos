// Pasar de pestaña con el dedo. La página sigue al dedo y al lado aparece la siguiente; donde no hay más, se estira un poco y vuelve.
import { quieto } from './efectos.js';
const $ = id => document.getElementById(id), T = '.3s cubic-bezier(.2,.85,.25,1)';
const cede = (d, tope = 84) => Math.sign(d) * tope * (1 - 1 / (Math.abs(d) * .55 / tope + 1)); // mientras más se tira, menos avanza
export function deslizar({ orden, actual, pintar, color, asentar }) {
  const main = document.querySelector('main'), cab = $('cabeza'), rueda = $('rueda'), otro = document.createElement('div'); otro.id = 'telon'; $('fondo-b').after(otro); // bajo las líneas del logo, igual que el fondo de la página
  let g = null, v = null, ocupado = 0, calla = 0; // g: el gesto en curso; v: la página vecina ya puesta al lado
  const W = () => document.documentElement.clientWidth, lugar = () => orden.indexOf(actual()), sec = p => $(`p-${p}`), tras = (e, t) => { e.style.transition = t; };
  function poner(p, lado) {
    const s = sec(p), y = scrollY; s.dataset.quieta = 1; s.hidden = false; s.classList.add('vecina'); s.style.top = `${y}px`; pintar(p);
    otro.dataset.p = p; otro.style.setProperty('--fondo', color(p) || ''); v = { p, lado, s, y, w: W(), yo: sec(document.body.dataset.p), alto: cab.offsetHeight, i: lugar(), j: orden.indexOf(p) }; v.yo.style.willChange = 'transform'; mover(0);
  }
  function mover(dx) {
    const { w, lado, y } = v, k = Math.min(1, Math.abs(dx) / w); v.dx = dx; v.yo.style.transform = `translate3d(${dx}px,0,0)`; v.s.style.transform = `translate3d(${lado * w + dx}px,0,0)`; otro.style.opacity = k; rueda.style.translate = `${(v.i + (v.j - v.i) * k) * 100}% 0`;
    if (y) cab.style.translate = y > v.alto ? `${lado * w + dx}px ${y}px` : `0 ${y * k}px`;
  }
  let cuadro = 0, va = 0; const moverYa = d => { va = d; cuadro ||= requestAnimationFrame(() => { cuadro = 0; if (v && g) mover(va); }); }; // un movimiento por cuadro, aunque el dedo mande más
  function quitar(si) {
    if (!v) return; const { p, s, yo } = v; for (const e of [s, yo]) { e.style.transform = e.style.willChange = ''; tras(e, ''); } if (si) espera(s, false); s.classList.remove('vecina'); s.style.top = ''; cab.style.translate = ''; tras(cab, ''); tras(otro, ''); tras(rueda, ''); otro.style.opacity = 0; v = null; ocupado = 0; calla = performance.now() + 400;
    if (si) asentar(p); else { s.hidden = true; alistar(p); } rueda.style.translate = `${lugar() * 100}% 0`;
  }
  function soltar(si) {
    const t = `transform ${T}`; ocupado = 1; tras(v.yo, t); tras(v.s, t); tras(otro, `opacity ${T}`); tras(rueda, `translate ${T}`); tras(cab, `translate ${T}`); mover(si ? -v.lado * W() : 0); clearTimeout(soltar.t); soltar.t = setTimeout(() => quitar(si), 310);
  }
  // Una página vecina queda armada y con sus imágenes listas, pero invisible.
  // Queda fuera de la pantalla y con sus animaciones en pausa. Con teclado no se usa, para que Tab no entre a lo que no se ve.
  let teclado = false; const pausadas = new Map(), espera = (s, si) => { s.classList.toggle('alista', si); si ? s.setAttribute('aria-hidden', 'true') : s.removeAttribute('aria-hidden'); if (si) { const l = (s.getAnimations?.({ subtree: true }) || []).filter(a => a.playState === 'running' && a.timeline === document.timeline); l.forEach(a => a.pause()); pausadas.set(s, [...(pausadas.get(s) || []), ...l]); } else { (pausadas.get(s) || []).forEach(a => { if (a.effect?.target?.isConnected) a.play(); }); pausadas.delete(s); } };
  function alistar(p) { const s = sec(p); if (teclado || v?.p === p || p === document.body.dataset.p) return; s.dataset.quieta = 1; s.hidden = false; s.style.setProperty('--l', orden.indexOf(p) > lugar() ? 1 : -1); espera(s, true); for (const i of s.querySelectorAll('img')) if (!i.dataset.lista) { i.dataset.lista = 1; i.decode?.().catch(() => {}); } }
  addEventListener('keydown', e => { if (e.key !== 'Tab' || teclado) return; teclado = true; for (const s of document.querySelectorAll('.alista')) { espera(s, false); s.hidden = true; } });
  function ir(p) { // al tocar el menú
    if (ocupado) { clearTimeout(soltar.t); quitar(v && v.dx !== 0); } if (p === actual() && document.body.dataset.p === p) return scrollTo({ top: 0, behavior: quieto() ? 'instant' : 'smooth' });
    if (quieto() || orden.indexOf(p) === lugar()) return asentar(p); poner(p, orden.indexOf(p) > lugar() ? 1 : -1); void v.s.offsetWidth; soltar(true);
  }
  // Estirón al llegar al borde: arriba, abajo o en la primera y la última pestaña.
  const estira = (x, y) => { for (const e of [main, cab]) { tras(e, 'none'); e.style.translate = `${x}px ${y}px`; } };
  const vuelve = () => { for (const e of [main, cab]) { tras(e, 'translate .42s cubic-bezier(.2,1.5,.4,1)'); e.style.translate = '0 0'; } setTimeout(() => { if (!g) for (const e of [main, cab]) { tras(e, ''); e.style.translate = ''; } }, 430); };
  const tiraDe = e => { for (; e && e.id !== 'web'; e = e.parentElement) if (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return e; };
  const web = $('web');
  web.addEventListener('touchstart', e => {
    if (e.touches.length > 1) { if (g?.eje === 'x' && v) soltar(false); g = null; return; } if (ocupado || document.body.dataset.fase !== 'web' || document.querySelector('dialog[open]') || e.target.closest('input,#r-iconos')) { g = null; return; }
    const { clientX: x, clientY: y } = e.touches[0]; g = { x, y, uy: y, ux: x, eje: '', est: 0, pasos: [[e.timeStamp, x]], tira: e.target.closest('#menu,#cabeza') ? null : tiraDe(e.target), propio: !!e.target.closest('[data-propio]'), rollo: document.body.dataset.p === 'personaje' };
  }, { passive: true });
  web.addEventListener('touchmove', e => {
    if (!g || e.touches.length > 1) return; const { clientX: x, clientY: y } = e.touches[0], dx = x - g.x, dy = y - g.y;
    if (!g.eje) {
      if (Math.hypot(dx, dy) < 8) return; g.eje = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : g.rollo ? '-' : 'y'; // en personalizar solo se desliza la lista, y lo hace el navegador
      if (g.eje === 'x') { const t = g.tira, tope = t && (dx > 0 ? t.scrollLeft <= 1 : t.scrollLeft + t.clientWidth >= t.scrollWidth - 1); if (!e.cancelable || g.propio || t && !(tope && t.id === 'mundos')) g.eje = '-'; else g.x = x; } // los juegos se pasan primero entre ellos
    }
    if (g.eje === 'x') {
      e.preventDefault(); const d = x - g.x, lado = d < 0 ? 1 : -1, p = d && orden[lugar() + lado]; g.pasos.push([e.timeStamp, x]); if (g.pasos.length > 6) g.pasos.shift();
      if (v && v.lado !== lado && d) quitar(false); if (p && !v) { estira(0, 0); if (!quieto()) poner(p, lado); } if (v) moverYa(d); else estira(quieto() ? 0 : cede(d), 0); g.d = d;
    } else if (g.eje === 'y') {
      const arriba = scrollY <= 0, abajo = scrollY + innerHeight >= document.documentElement.scrollHeight - 1; if (!g.est) { if (arriba && y > g.uy) { g.est = 1; g.ry = g.uy; } else if (abajo && y < g.uy) { g.est = -1; g.ry = g.uy; } }
      if (g.est) { const d = y - g.ry; if (e.cancelable) e.preventDefault(); if (d * g.est <= 0) { g.est = 0; estira(0, 0); } else if (!quieto()) estira(0, cede(d)); }
      g.uy = y;
    }
  }, { passive: false });
  const fin = e => {
    if (!g || e.touches?.length) return; const q = g; g = null;
    if (q.eje === 'x') { const [t0, x0] = q.pasos[0], [t1, x1] = q.pasos.at(-1), vel = (x1 - x0) / Math.max(16, t1 - t0), d = q.d || 0, va = e.type !== 'touchcancel' && (Math.abs(d) > W() * .3 || Math.abs(vel) > .4 && vel * d > 0); if (v) soltar(va); else { vuelve(); const p = orden[lugar() + (d < 0 ? 1 : -1)]; if (quieto() && va && p) asentar(p); } }
    else if (q.est) vuelve();
  };
  web.addEventListener('touchend', fin); web.addEventListener('touchcancel', fin);
  // Si se suelta y llega con impulso al borde, rebota un poco.
  let sy = 0, st = 0; addEventListener('scroll', e => {
    if (e.target !== document || document.body.dataset.p === 'personaje') return; const y = scrollY, t = e.timeStamp, vel = (y - sy) / Math.max(8, t - st); sy = y; st = t; if (g || v || quieto() || document.body.dataset.fase !== 'web' || performance.now() < calla || Math.abs(vel) < .7) return;
    const borde = y <= 0 ? 1 : y + innerHeight >= document.documentElement.scrollHeight - 1 ? -1 : 0; if (!borde) return; calla = performance.now() + 500; const d = borde * Math.min(24, Math.abs(vel) * 9);
    for (const m of [main, cab]) m.animate([{ translate: '0 0' }, { translate: `0 ${d}px`, easing: 'cubic-bezier(.3,1.4,.5,1)' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' });
  }, { passive: true });
  return { ir, alistar, soltarla: s => { if (s.classList.contains('alista')) espera(s, false); }, ocupada: () => !!(g || v || ocupado), quieta: () => { calla = performance.now() + 500; } };
}
