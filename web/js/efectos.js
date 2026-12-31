// Los detalles: confeti, chispas, números que suben y el tablero de luces. Todo se apaga con "Menos movimiento".
import { ver } from './base/progreso.js';
export const quieto = () => ver().ajustes.quieto || matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = ['#ff6a2e', '#f6efe4', '#ffcf5a', '#e9a02c', '#ffb27a'];
let lienzo, g, piezas = [], id = 0, antes = 0;
function cuadro(t) {
  const dt = Math.min((t - antes) / 1000, .04); antes = t; g.clearRect(0, 0, lienzo.width, lienzo.height);
  const k = lienzo.width / innerWidth; g.save(); g.scale(k, k);
  piezas = piezas.filter(p => (p.vida -= dt) > 0 && p.y < (p.piso || innerHeight + 30));
  for (const p of piezas) { p.vy += p.peso * dt; p.vx *= 1 - p.roce * dt; p.vy *= 1 - p.roce * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; g.globalAlpha = Math.min(1, p.vida * 3); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); if (p.bola) { g.beginPath(); g.arc(0, 0, p.t, 0, 7); g.fill(); } else { g.rotate(p.a); g.scale(1, Math.cos(p.a * 1.7)); g.fillRect(-p.t, -p.t * .55, p.t * 2, p.t * 1.1); } g.restore(); }
  g.restore(); id = piezas.length ? requestAnimationFrame(cuadro) : 0; if (!id) lienzo.hidden = true;
}
function lanza(nuevas) {
  if (!lienzo) { lienzo = document.createElement('canvas'); lienzo.id = 'fiesta'; lienzo.setAttribute('aria-hidden', 'true'); document.body.append(lienzo); g = lienzo.getContext('2d'); }
  const k = Math.min(devicePixelRatio || 1, 2); if (lienzo.width !== Math.round(innerWidth * k) || lienzo.height !== Math.round(innerHeight * k)) { lienzo.width = Math.round(innerWidth * k); lienzo.height = Math.round(innerHeight * k); }
  lienzo.hidden = false; piezas.push(...nuevas); if (!id) { antes = performance.now(); id = requestAnimationFrame(cuadro); }
}
const r = (a, b) => a + Math.random() * (b - a), uno = () => COL[Math.floor(Math.random() * COL.length)];
export function confeti(mucho = false) { if (!quieto()) setTimeout(() => celebrar(mucho), 80); } // espera a que el panel del resultado esté puesto
function celebrar(mucho) {
  const pie = document.querySelector('#p-final'), R = pie?.getBoundingClientRect(), piso = R?.height && innerWidth < innerHeight ? R.top + 14 : 0;
  lanza([0, 1].flatMap(l => Array.from({ length: mucho ? 70 : 38 }, () => { const a = r(-1.25, -.75), v = r(520, 1150); return { x: l ? innerWidth + 8 : -8, y: piso ? piso - 60 : innerHeight * .62, piso, vx: Math.cos(a) * v * (l ? -1 : 1) * .8, vy: Math.sin(a) * v, peso: 900, roce: 1.1, t: r(2.5, 5.5), a: r(0, 6), va: r(-9, 9), c: uno(), vida: r(1.8, 3), bola: Math.random() < .25 }; })));
}
export function chispas(x, y) {
  if (quieto()) return;
  lanza(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.28 + r(-.2, .2), v = r(130, 330); return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, peso: 260, roce: 3, t: r(2, 4.5), a: 0, va: 0, c: ['#fff3c4', '#ffcf3f', '#ff8a3c'][i % 3], vida: r(.3, .6), bola: true }; }));
}
export function pedazos(x, y) { // la roca se parte: trozos oscuros con brasas
  if (quieto()) return;
  lanza(Array.from({ length: 34 }, (_, i) => { const a = r(-3.1, .1), v = r(160, 620); return { x: x + r(-40, 40), y: y + r(-30, 30), vx: Math.cos(a) * v, vy: Math.sin(a) * v, peso: 1300, roce: .8, t: r(4, 13), a: r(0, 6), va: r(-8, 8), c: i % 3 ? ['#4a2a2c', '#33191f', '#6b4038'][i % 3] || '#4a2a2c' : ['#ffb52e', '#ff6a1f'][i % 2], vida: r(.6, 1.2), bola: i % 3 === 0 }; }));
}
export const limpiar = () => { piezas = []; };
export function contar(e, n, antesDe = 0, texto = x => x) {
  if (quieto() || n === antesDe) { e.textContent = texto(n); return; }
  const t0 = performance.now(), paso = t => { const u = Math.min(1, (t - t0) / 800); e.textContent = texto(Math.round(antesDe + (n - antesDe) * (1 - (1 - u) ** 3))); if (u < 1 && e.isConnected) requestAnimationFrame(paso); }; requestAnimationFrame(paso);
}
const PUNTOS = { 0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11111000100010000010000011000101110', 4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100', P: '11110100011000111110100001000010000', T: '11111001000010000100001000010000100', S: '01111100001000001110000010000111110', ' ': '0'.repeat(35) };
export function tablero(caja, n) { // cada letra es una grilla de 5 por 7 luces, que se encienden de izquierda a derecha
  const t = `${String(n).padStart(4, '0')} PTS`, W = t.length * 6 + 3, H = 11; let p = '';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = Math.floor((x - 2) / 6), k = (x - 2) % 6, si = y > 1 && y < 9 && x > 1 && c < t.length && k < 5 && PUNTOS[t[c]][(y - 2) * 5 + k] === '1'; p += `<circle cx="${x + .5}" cy="${y + .5}" r="${si ? .44 : .28}"${si ? ` class="luz" style="animation-delay:${x * 14}ms"` : ''}/>`; }
  caja.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${p}</svg>`; caja.setAttribute('aria-label', `${n} puntos`);
}

// Una luz viaja desde donde se acertó hasta el marcador: el logro llega a alguna parte.
export function volar(x, y, meta, alLlegar) {
  if (!meta || quieto()) return; const q = meta.getBoundingClientRect(); if (!q.width) return;
  const e = document.createElement('i'), X = q.left + q.width / 2, Y = q.top + q.height / 2, cx = (x + X) / 2 + (X > x ? -70 : 70), cy = Math.min(y, Y) + Math.abs(y - Y) * .35; e.className = 'orbe'; document.body.append(e);
  const k = Array.from({ length: 13 }, (_, i) => { const t = i / 12, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t; return { transform: `translate(${a * x + b * cx + c * X}px,${a * y + b * cy + c * Y}px) scale(${1.25 - .55 * t})` }; });
  e.animate(k, { duration: 460, easing: 'cubic-bezier(.4,0,.7,1)' }).finished.then(() => { e.remove(); meta.animate([{ scale: 1 }, { scale: 1.7 }, { scale: 1 }], { duration: 260 }); alLlegar?.(); }, () => e.remove());
}
