// Muestra, segunda vuelta: cabezas esculpidas en planos firmes, con la cara dibujada encima y contorno de tinta. Un solo lenguaje para todos.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { esculpe, tramo, une, saca, corta, bola } from './serios.js';
const { hypot, abs, min, max, sin, cos, PI, exp: exp_ } = Math;
export const MAR = '#14183c', CRE = '#f6eee2', NAR = '#ff5a26';
const LOGO = 'M155 526V212A57 57 0 0 1 264.4 189.5L374.6 447.5A57 57 0 0 0 484 425V185';
// Un volumen tallado: muchos planos que se cortan entre sí, con el canto apenas suavizado. Cada plano es [nx, ny, nz, distancia al centro]; vale para los dos lados.
const talla = (c, planos, k = .07, doble = true) => { const P = planos.map(([a, b, d, r]) => { const l = hypot(a, b, d); return [a / l, b / l, d / l, r]; }); return (x, y, z) => { const X = doble ? abs(x - c[0]) : x - c[0], Y = y - c[1], Z = z - c[2]; let d = -9; for (const [a, b, e, r] of P) { const q = a * X + b * Y + e * Z - r; d = d < -8 ? q : corta(d, q, k); } return d; }; };
const puntas = (l, x, y, z) => { let d = 9; for (const [a, b, r, s] of l) d = min(d, tramo(abs(x), y, z, a, b, r, s)); return d; };

export function estilo({ mat }) {
  // La tinta: el mismo volumen, un poco más grande y visto por dentro.
  const tinta = new T.MeshBasicMaterial({ color: MAR, side: T.BackSide });
  const contorno = (k, e = .021) => { const g = k.geometry.clone(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * e, p.getY(i) + n.getY(i) * e, p.getZ(i) + n.getZ(i) * e); const o = new T.Mesh(g, tinta); k.add(o); return k; };
  const M = (o = {}) => mat(0xffffff, { roughness: .74, clearcoat: 0, ...o });
  // El dibujo se pinta en un lienzo de 512 (como un svg) y se proyecta de frente sobre el volumen.
  const arte = (base, pinta) => { const c = document.createElement('canvas'); c.width = c.height = 2048; const x = c.getContext('2d'); x.scale(4, 4); x.fillStyle = base; x.fillRect(0, 0, 512, 512); x.lineCap = x.lineJoin = 'round';
    const f = (d, col, o = {}) => { x.save(); x.globalAlpha = o.a ?? 1; if (o.dentro) x.clip(new Path2D(o.dentro)); const p = new Path2D(d), h = () => { if (o.linea) { x.strokeStyle = col; x.lineWidth = o.linea; x.stroke(p); } else { x.fillStyle = col; x.fill(p); } }; h(); if (o.dos) { x.translate(512, 0); x.scale(-1, 1); h(); } x.restore(); };
    pinta(f, x); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t; };
  const pieza = (f, lo, hi, t, { h = .0115, e, liso, o = {} } = {}) => { const k = esculpe(f, lo, hi, typeof t === 'string' ? M({ color: new T.Color(t), ...o }) : M({ map: t, ...o }), h), p = k.geometry.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) * 200 + 256) / 512; uv[i * 2 + 1] = 1 - (256 - p.getY(i) * 200) / 512; } k.geometry.setAttribute('uv', new T.BufferAttribute(uv, 2)); return liso ? k : contorno(k, e); };
  // La chapa con la N: el sello que llevan todos.
  const chapa = (x, y, z, ry = 0, rx = 0) => { const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'); q.fillStyle = MAR; q.fillRect(0, 0, 512, 512); q.translate(256, 256); q.scale(.66, .66); q.translate(-320, -320); const p = new Path2D(LOGO); q.strokeStyle = CRE; q.lineWidth = 88; q.stroke(p); q.strokeStyle = MAR; q.lineWidth = 44; q.stroke(p); q.strokeStyle = CRE; q.lineWidth = 22; q.stroke(p); q.fillStyle = NAR; q.beginPath(); q.arc(485, 128, 44, 0, 7); q.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16;
    const g = new T.Group(), d = new T.Mesh(new T.CylinderGeometry(.155, .165, .05, 64).rotateX(PI / 2), M({ color: new T.Color(CRE) })), a = new T.Mesh(new T.CircleGeometry(.135, 64), M({ map: t })); a.position.z = .027; d.castShadow = true; contorno(d, .016); g.add(d, a); g.position.set(x, y, z); g.rotation.set(rx, ry, 0); return g; };
  // El mismo ojo para todos: forma recortada por el párpado, iris de color, pupila y una luz. Dibujado, no pegado.
  const ojo = (f, d, [cx, cy], iris, { r = 21, tinta: ti = MAR, parpado, grueso = 9 } = {}) => { const c = (q, w, v = 0, u = 0) => `M${cx + v - q} ${cy + u}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0`; f(d, CRE); f(c(r), iris, { dentro: d }); f(c(r * .56), MAR, { dentro: d }); f(c(r * .24, 0, -r * .36, -r * .36), '#fff', { dentro: d }); f(d, MAR, { linea: 5, dentro: d, a: .22 }); f(d, ti, { linea: 5 }); if (parpado) f(parpado, ti, { linea: grueso }); };
  const arma = (cabeza, cuerpo, [rx, ry, rz], y = 0, k = 1) => { const g = new T.Group(), c = new T.Group(), q = new T.Group(); c.add(...cabeza); c.position.y = -.25; q.add(c); q.position.y = .25 + y; q.rotation.set(rx, ry, rz); g.add(q, ...cuerpo); g.scale.setScalar(k); return [g, [0, -.02, .1], 2.72, [-.34, .14, 3]]; };
  const E = {};

  E.mapache = () => {
    const G1 = '#8d8fa3', G2 = '#64667c', cr = talla([0, .24, 0], [[0, .05, 1, .50], [.8, .05, .75, .67], [1, .12, 0, .84], [0, 1, 0, .67], [0, .75, .75, .63], [.62, .85, .1, .78], [0, -1, .1, .66], [.75, -.8, .1, .72], [0, -.8, .7, .62], [0, 0, -1, .46]], .09), ho = talla([0, -.11, .42], [[0, .1, 1, .52], [1, 0, .32, .31], [0, .9, .5, .27], [.7, .7, .4, .31], [0, -1, .12, .25], [.7, -.7, .2, .30], [0, 0, -1, .5]], .07);
    const cab = (x, y, z) => { let d = une(cr(x, y, z), puntas([[[.60, .14, .12], [1.16, .00, -.06], .30, .02], [[.52, -.12, .12], [1.0, -.30, -.02], .26, .02]], x, y, z), .05); d = une(d, tramo(abs(x), y, z, [.12, .47, .42], [.60, .50, .34], .07, .10), .10); return une(d, ho(x, y, z), .07); };
    const t = arte(G1, (f) => {
      f('M234 60 L278 60 L288 176 L272 232 L240 232 L224 176 Z', G2);
      f('M250 190 L216 150 L134 150 L96 206 L20 236 L20 330 L120 360 L250 400 Z', CRE, { dos: 1 }); f('M0 300 L112 302 L170 352 L256 380 L256 512 L0 512 Z', G1, { dos: 1 });
      f('M256 232 C226 232 206 246 196 262 L170 288 L120 282 L44 262 Q84 200 130 180 C178 160 226 168 244 204 Z', MAR, { dos: 1 });
      f('M256 232 C300 232 330 256 332 292 C332 326 300 344 256 344 C212 344 180 326 180 292 C182 256 212 232 256 232 Z', CRE);
      ojo(f, 'M132 222 C150 212 184 214 212 236 C206 256 190 262 172 260 C150 258 136 244 132 222 Z', [184, 234], '#f2a02c', { tinta: MAR }); f('M128 212 Q174 200 218 228', G2, { linea: 6 });
      ojo(f, 'M300 232 C316 204 354 194 384 214 C384 244 362 262 338 262 C318 260 304 250 300 232 Z', [350, 230], '#f2a02c', { tinta: MAR }); f('M296 214 Q330 182 384 200', G2, { linea: 6 });
      f('M118 176 Q170 166 222 200 L224 184 Q176 146 124 156 Z', MAR); f('M290 172 Q326 130 388 150 L392 134 Q324 106 282 156 Z', MAR);
      for (const [a, b] of [[64, 262], [72, 280], [84, 297]]) f(`M${a} ${b} l34 4`, G1, { linea: 4.5, dos: 1 });
      f('M256 300 L256 318', MAR, { linea: 6 }); f('M188 312 Q222 334 256 318 Q300 336 336 296', MAR, { linea: 7 }); f('M334 300 Q344 292 342 280', MAR, { linea: 6 });
    });
    const na = talla([0, .035, .93], [[0, 0, 1, .10], [0, 1, .3, .075], [.8, -.75, .2, .088], [1, .3, .2, .13], [0, -1, .1, .10], [0, 0, -1, .14]], .05), cabeza = [pieza(cab, [-1.25, -.55, -.55], [1.25, .95, 1.02], t), pieza(na, [-.2, -.12, .75], [.2, .16, 1.08], MAR, { h: .007, liso: 1, o: { roughness: .42 } })];
    const to = arte(G2, f => { f('M84 190 C84 110 98 70 128 62 C162 62 190 96 204 150 L200 200 Z', CRE, { dos: 1 }); f('M106 200 C100 136 110 96 130 88 C154 90 176 118 186 160 L190 210 Z', MAR, { dos: 1 }); });
    const ore = (x, y, z) => { const X = abs(x), d = corta(bola(X, y, z, .60, .80, -.08, .33, .40, .20), -z - .22, .05); return saca(d, bola(X, y, z, .61, .80, .16, .21, .28, .17), .03); }; cabeza.push(pieza(ore, [-1.1, .3, -.4], [1.1, 1.3, .3], to));
    // la llave robada, entre los dientes
    const ll = (x, y, z) => { const q = z, aro = hypot(hypot(x + .62, y) - .15, q) - .047, va = tramo(x, y, q, [-.46, 0, 0], [.52, 0, 0], .042, .042), d1 = max(abs(x - .36) - .045, abs(y + .09) - .10, abs(q) - .036), d2 = max(abs(x - .48) - .045, abs(y + .11) - .12, abs(q) - .036); return min(aro, va, d1, d2); }, lla = pieza(ll, [-.9, -.3, -.12], [.65, .3, .12], '#ffc13a', { h: .009, e: .018, o: { roughness: .38, metalness: .25 } }); lla.position.set(.02, -.335, .86); lla.rotation.set(0, .06, -.10); cabeza.push(lla);
    // capucha caída: dos dobleces y abierta en V adelante
    const cap = (x, y, z) => { const a = Math.atan2(x, z + .05), v = exp_(-a * a * 5), q = hypot(x / 1.14, (z + .05) / .9), b1 = hypot(q - .52, (y + .80 + .20 * v - .20 * max(0, -z)) * .78) - .125, b2 = hypot(q - .43, (y + .66 + .30 * v - .18 * max(0, -z)) * .8) - .10; return une(b1, b2, .035) * .85; }, tor = (x, y, z) => une(tramo(abs(x), y, z, [.0, -1.25, -.08], [.52, -1.18, -.08], .46, .40), tramo(abs(x), y, z, [.56, -1.2, -.08], [.78, -1.8, .02], .36, .33), .10);
    const tb = arte(NAR, f => { f('M256 380 L256 520', '#a92c08', { linea: 6 }); f('M222 440 Q216 470 222 496 M290 440 Q296 466 288 486', CRE, { linea: 9 }); f('M222 492 L222 506 M288 482 L288 496', MAR, { linea: 11 }); });
    return arma(cabeza, [pieza(tor, [-1.3, -1.75, -.6], [1.3, -.7, .55], tb, { h: .014 }), pieza(cap, [-.95, -1.05, -.8], [.95, -.35, .65], '#e64a18', { h: .012 }), chapa(.56, -1.13, .395, .30, -.16)], [.03, -.36, .09], .02);
  };

  E.lobo = () => {
    const A = '#5f74b8', B = '#3d4d8c', cr = talla([0, .26, 0], [[0, .15, 1, .48], [.85, .05, .6, .60], [1, .05, 0, .66], [0, 1, 0, .54], [0, .8, .7, .56], [.7, .8, .1, .66], [0, -1, 0, .60], [.85, -.7, 0, .62], [0, -.7, .7, .60], [0, 0, -1, .46]], .07), ho = talla([0, -.14, .46], [[0, .05, 1, .66], [1, 0, .34, .33], [0, .92, .42, .29], [.72, .7, .36, .32], [0, -1, .12, .27], [.72, -.7, .2, .31], [0, 0, -1, .6]], .05);
    const cab = (x, y, z) => { let d = une(cr(x, y, z), puntas([[[.48, .16, .06], [1.10, .05, -.12], .27, .015], [[.44, -.10, .08], [1.0, -.30, -.08], .27, .015], [[.34, -.30, .10], [.72, -.66, .0], .24, .015]], x, y, z), .035); d = une(d, tramo(abs(x), y, z, [.10, .32, .44], [.44, .47, .34], .06, .06), .12); return une(d, ho(x, y, z), .06); };
    const t = arte(A, f => {
      f('M256 40 L284 120 L302 190 L286 262 L226 262 L210 190 L228 120 Z', B);
      f('M256 262 L214 262 L196 244 L138 252 L96 234 L0 232 L0 512 L256 512 Z', CRE, { dos: 1 });
      ojo(f, 'M134 190 L216 232 Q206 246 182 244 Q146 238 134 190 Z', [184, 222], '#ffc62e', { r: 19, parpado: 'M122 182 L222 234', grueso: 11 }); ojo(f, 'M378 190 L296 232 Q306 246 330 244 Q366 238 378 190 Z', [326, 222], '#ffc62e', { r: 19, parpado: 'M390 182 L290 234', grueso: 11 });
      f('M104 166 L128 138 L230 202 L224 222 Z', CRE); f('M408 166 L384 138 L362 152 L352 192 Z M340 166 L282 202 L288 222 L332 200 Z', CRE);
      f('M350 128 L338 258', '#e9b8b0', { linea: 6 }); // cicatriz
      for (const [a, b] of [[74, 262], [84, 282], [100, 302]]) f(`M${a} ${b} l34 2`, A, { linea: 4.5, dos: 1 });
      f('M256 300 L256 322 M178 300 Q214 346 256 322 Q300 346 342 292', MAR, { linea: 7 });
    });
    const na = talla([0, -.005, 1.10], [[0, 0, 1, .10], [0, 1, .3, .08], [.8, -.7, .2, .095], [1, .25, .2, .14], [0, -1, .1, .10], [0, 0, -1, .16]], .045), cabeza = [pieza(cab, [-1.2, -.8, -.55], [1.2, .9, 1.16], t), pieza(na, [-.2, -.16, .9], [.2, .13, 1.25], MAR, { h: .007, liso: 1, o: { roughness: .42 } })];
    // orejas: pirámides talladas, con el interior hundido; a la derecha le falta un pedazo
    const to = arte(A, f => f('M142 190 L140 40 L204 176 Z', '#e2a59d', { dos: 1 })), pir = (q, e) => talla([0, .5, -.08], [[1, .33, 0, .255 * q], [0, .10, 1, .15], [0, .16, -1, .15], [0, -1, 0, e]], .03), P1 = pir(.96, -.06), P2 = pir(.60, .1);
    const ore = (x, y, z) => { const X = abs(x) - .375 - .20 * (y - .5); let q = saca(P1(X, y, z), P2(X, y + .03, z - .205), .02); if (x > 0) q = saca(q, abs(y - .93) * .80 - (x - .50) * .60, .01); return q * .95; }; cabeza.push(pieza(ore, [-.95, .3, -.35], [.95, 1.42, .2], to, { h: .0075, e: .016 }));
    const col = (x, y, z) => tramo(x, y, z, [0, 0, 0], [0, -.15, .01], .045, .006); for (const [x, k] of [[-.20, 1.15]]) { const c = pieza(col, [-.1, -.2, -.1], [.1, .1, .1], '#ffffff', { h: .006, e: .014 }); c.position.set(x + .01, -.315, .945); c.scale.setScalar(k); cabeza.push(c); }
    const tor = (x, y, z) => une(tramo(abs(x), y, z, [.0, -1.25, -.08], [.56, -1.18, -.08], .46, .42), tramo(abs(x), y, z, [.62, -1.2, -.08], [.84, -1.8, .02], .36, .33), .08);
    // cuello de chiporro en mechones firmes, como las puntas de la cara
    const me = []; for (const [n, R, y0, l, o] of [[14, .52, -.80, .20, 0], [14, .50, -.66, .17, .5]]) for (let i = 0; i < n; i++) { const a = (i + o) / n * 2 * PI, va = .05 * sin(i * 2.4 + o * 5), c = cos(a), q = sin(a); me.push([[c * R * 1.1, y0 + .16 * max(0, -q), q * R * .9 - .05], [c * (R + .25) * 1.14, y0 - l - va + .16 * max(0, -q), q * (R + .22) * .95 - .05], .165, .012]); }
    const lana = (x, y, z) => { let d = 9; for (const [a, b, q, w] of me) d = une(d, tramo(x, y, z, a, b, q, w), .022); return d; };
    const tb = arte('#7a4426', f => { f('M256 380 L256 520', MAR, { linea: 6 }); f('M150 452 L60 440 M362 452 L452 440', '#54290f', { linea: 5 }); });
    return arma(cabeza, [pieza(tor, [-1.35, -1.75, -.6], [1.35, -.7, .55], tb, { h: .014 }), pieza(lana, [-1.15, -1.3, -1.0], [1.15, -.35, .95], '#e6d3b3', { h: .0125, e: .017 }), chapa(.66, -1.22, .37, .36, -.16)], [.06, -.40, -.05], -.02, .96);
  };

  E.pato = () => {
    const V1 = '#23905f', V2 = '#17694a', cr = talla([0, .34, -.02], [[0, .1, 1, .50], [.8, .1, .7, .56], [1, 0, 0, .58], [0, 1, 0, .56], [0, .75, .75, .56], [.7, .75, .1, .60], [0, -1, .1, .56], [.8, -.7, 0, .58], [0, 0, -1, .50]], .22);
    const cab = (x, y, z) => une(une(cr(x, y, z), tramo(x, y, z, [0, .1, -.12], [0, -.95, -.14], .37, .35), .22), tramo(abs(x), y, z, [.12, .50, .40], [.36, .51, .34], .05, .05), .12);
    const t = arte(V1, (f, x) => {
      f('M0 0 L512 0 L512 168 L340 150 Q256 196 172 150 L0 168 Z', '#34a874');
      const oj = (s, d, c, p, l) => { f(l, V2); ojo(f, d, c, '#8a5a2c', { r: 21, parpado: p, grueso: 9 }); };
      x.save(); x.translate(0, -16);
      oj(1, 'M132 200 L224 204 Q220 238 182 240 Q140 238 132 200 Z', [190, 206], 'M122 199 L230 204', 'M126 200 Q134 158 180 158 Q222 160 228 204 Z'); oj(-1, 'M288 204 L380 200 Q374 238 332 240 Q292 238 288 204 Z', [346, 206], 'M282 204 L390 199', 'M284 204 Q290 160 332 158 Q378 158 386 200 Z');
      f('M138 146 Q176 126 222 146', MAR, { linea: 9 }); f('M290 138 Q330 108 378 130', MAR, { linea: 9 });
      x.restore();
      for (const k of [0, 1, 2]) f(`M${146 + k * 9} ${282 + k * 15} l${30 - k * 2} 5`, V2, { linea: 4.5, dos: 1 });
    });
    // el pico nace angosto de la cara, baja, se aplana y termina ancho, con la punta apenas levantada
    const alza = z => .20 * max(0, z - .78) ** 2 * 2, su = (x, y, z) => { const Y = y - alza(z); return une(bola(x, Y, z, 0, .11, .50, .215, .165, .30), bola(x, Y + .10 * x * x, z, 0, -.005, .90, .37, .068, .44), .17); }, inf = (x, y, z) => bola(x, y - alza(z) * .8, z, 0, -.105, .78, .255, .062, .34), tp = arte('#ffb02e', f => f('M0 264 L512 264 L512 512 L0 512 Z', '#ee9620'));
    const s2 = pieza(su, [-.5, -.25, .1], [.5, .35, 1.35], tp, { h: .009 }), i2 = pieza(inf, [-.45, -.3, .2], [.45, .15, 1.25], '#c9571a', { h: .009 });
    const cabeza = [pieza(cab, [-.8, -1.0, -.7], [.8, 1.05, .65], t), i2, s2]; for (const s of [-1, 1]) { const n = new T.Mesh(new T.SphereGeometry(.03, 24, 16).scale(.55, .5, 1.25), M({ color: new T.Color(MAR) })); n.position.set(s * .085, .205, .70); n.rotation.x = .35; cabeza.push(n); }
    const plu = (x, y, z) => min(tramo(x, y, z, [0, .82, -.02], [.05, 1.10, -.04], .13, .11), tramo(x, y, z, [.05, 1.08, -.04], [.30, 1.24, -.02], .11, .012), tramo(x, y, z, [.04, .96, -.02], [.36, 1.04, .02], .11, .012), tramo(x, y, z, [-.02, .92, -.04], [-.14, 1.12, -.10], .10, .012)); cabeza.push(pieza((x, y, z) => plu(x, y, z), [-.35, .6, -.25], [.5, 1.4, .25], '#34a874', { h: .0095 }));
    const ani = pieza((x, y, z) => hypot(hypot(x, z + .135) - .35, (y + .60) * .62) - .07, [-.6, -.9, -.7], [.6, -.45, .45], CRE); cabeza.push(ani);
    const tor = (x, y, z) => une(tramo(abs(x), y, z, [.0, -1.30, -.08], [.50, -1.24, -.08], .46, .40), tramo(abs(x), y, z, [.54, -1.26, -.08], [.76, -1.8, .02], .36, .33), .10);
    const tb = arte('#2b2f63', f => { f('M256 520 L200 396 L312 396 Z', CRE); f('M196 388 L256 520 L186 520 L150 444 L176 432 L160 410 Z', '#3d4385', { dos: 1 }); f('M196 388 L256 520 M160 410 L176 432 L150 444 L186 520', MAR, { linea: 4, dos: 1 }); });
    const mo = (x, y, z) => { const X = abs(x); return corta(corta(abs(y) - (.045 + X * .42), X - .30, .03), abs(z) - .085 + X * .05, .03) * .85; }, mono = pieza((x, y, z) => mo(x, y, z) - .012, [-.4, -.3, -.2], [.4, .3, .2], NAR, { h: .0085 }); mono.position.set(-.01, -.90, .36); mono.rotation.set(-.1, -.05, .05); const nudo = pieza((x, y, z) => tramo(x, y, z, [0, -.03, 0], [0, .03, 0], .075, .075), [-.14, -.16, -.14], [.14, .16, .14], '#d8400f', { h: .0075, e: .016 }); nudo.position.z = .055; mono.add(nudo);
    return arma(cabeza, [pieza(tor, [-1.3, -1.75, -.6], [1.3, -.75, .5], tb, { h: .014 }), mono, chapa(.56, -1.12, .365, .34, -.16)], [-.04, -.40, .06], -.02, 1.02);
  };
  return E;
}
