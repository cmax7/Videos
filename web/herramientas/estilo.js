// Muestra: un solo estilo propio. Planchas firmes y mate, contorno marino, los mismos ojos, pocos colores y el sello de las tres líneas con la pelotita.
import * as T from 'three';
import { esculpe } from './serios.js';
const { hypot, abs, min, max, sqrt, floor } = Math, ac = (x, a, b) => min(b, max(a, x)), U = X => (X - 256) / 200, V = Y => (256 - Y) / 200;
export const MAR = 0x12163a, CRE = 0xf3ece2, NAR = 0xff5a26;
// Un dibujo (en un lienzo de 512) pasa a ser una distancia guardada en grilla. `espejo` repite el lado izquierdo en el derecho; `linea` da un trazo de ese grosor.
function dist(d, { linea = 0 } = {}) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const L = e.getTotalLength(), k = Math.ceil(L / 2.2), p = Array.from({ length: k + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / k); return [U(q.x), V(q.y)]; }), xs = p.map(q => q[0]), ys = p.map(q => q[1]);
  const N = 300, m = .16, x0 = min(...xs) - m, x1 = max(...xs) + m, y0 = min(...ys) - m, y1 = max(...ys) + m, hx = (x1 - x0) / N, hy = (y1 - y0) / N, D = new Float32Array((N + 1) ** 2);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = x0 + i * hx, y = y0 + j * hy; let q = 1e9, s = 1; for (let a = linea ? 1 : 0, b = linea ? 0 : p.length - 1; a < p.length; b = a++) { const [ax, ay] = p[a], [bx, by] = p[b], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = ac((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), c = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; if (c < q) q = c; if (!linea && ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) s = -s; } D[j * (N + 1) + i] = linea ? sqrt(q) - linea / 200 : sqrt(q) * s; }
  const f = (x, y) => { const u = ac((x - x0) / hx, 0, N - .001), v = ac((y - y0) / hy, 0, N - .001), i = floor(u), j = floor(v), a = u - i, b = v - j, k2 = j * (N + 1) + i, fuera = hypot(max(x0 - x, 0, x - x1), max(y0 - y, 0, y - y1)); return (D[k2] * (1 - a) + D[k2 + 1] * a) * (1 - b) + (D[k2 + N + 1] * (1 - a) + D[k2 + N + 2] * a) * b + fuera; };
  f.caja = [x0, x1, y0, y1]; return f;
}
const junta = (...l) => { const f = (x, y) => { let d = 9; for (const g of l) d = min(d, g(x, y)); return d; }; f.caja = [0, 1, 2, 3].map(i => (i % 2 ? max : min)(...l.map(g => g.caja[i]))); return f; };
const ambos = f => { const g = (x, y) => min(f(x, y), f(-x, y)), m = max(abs(f.caja[0]), abs(f.caja[1])); g.caja = [-m, m, f.caja[2], f.caja[3]]; return g; };
const crece = (f, n) => { const g = (x, y) => f(x, y) - n; g.caja = [f.caja[0] - n, f.caja[1] + n, f.caja[2] - n, f.caja[3] + n]; return g; };
export const D = { dist, junta, ambos, crece };

export function estilo({ mat }) {
  const m = (c, o = {}) => mat(c, { roughness: .78, clearcoat: 0, ...o });
  // Cada plancha sigue el relieve H, sube `alto` y termina en un canto recto de ancho `b`.
  const taller = H => { const g = new T.Group(); return [g, (d2, c, alto, { b = .028, h = .0085, fondo = .34, H2 = H, o = {} } = {}) => { const [x0, x1, y0, y1] = d2.caja; g.add(esculpe((x, y, z) => { const d = d2(x, y), t = H2(x, y) + alto; return max(d, (z - t + max(0, b + d)) * .66, t - fondo - z); }, [x0 + .1, max(y0 + .1, -1.34), -.5], [x1 - .1, y1 - .1, 1.3], m(c, o), h)); }]; };
  // El cuello con las tres líneas del logo y la pelotita: igual en todos.
  const cuello = (pon, color, oscuro) => {
    const Hc = (x, y) => .10 - .30 * abs(x) ** 1.4 - .05 * (y + .9), q = { H2: Hc }, cu = dist('M52 530 L70 462 Q82 430 122 416 L196 388 L316 388 L390 416 Q430 430 442 462 L460 530 Z'); pon(crece(cu, .045), MAR, -.05, q); pon(cu, color, 0, q);
    const so = dist('M164 396 Q166 360 196 352 L316 352 Q346 360 348 396 L330 470 L256 520 L182 470 Z'), H3 = (x, y) => .24 - .34 * abs(x) ** 1.3; pon(crece(so, .03), MAR, -.03, { H2: H3 }); pon(so, oscuro, .02, { H2: H3 });
    for (const k of [0, 1, 2]) pon(dist(`M${178 + k * 13} ${392 + k * 2} L${192 + k * 11} ${456 - k * 7} L256 ${497 - k * 17} L${320 - k * 11} ${456 - k * 7} L${334 - k * 13} ${392 + k * 2}`, { linea: 3.6 }), CRE, .045, { H2: H3, b: .012 });
    pon(dist('M239 430 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0'), NAR, .10, { H2: () => .24, b: .028 });
  };
  // El mismo ojo para todos: blanco crema, pupila marina y un párpado grueso que da el carácter.
  const ojo = (pon, x, y, { r = 27, mira = [0, 0], parpado, pup = .58, sube = 0, H2 } = {}) => { const q = { b: .012, h: .0065, ...(H2 ? { H2 } : {}) }, c = (cx, cy, s) => dist(`M${cx - s} ${cy} a${s} ${s} 0 1 0 ${2 * s} 0 a${s} ${s} 0 1 0 ${-2 * s} 0`), b = c(x, y, r), p = c(x + mira[0], y + mira[1], r * pup), l = c(x + mira[0] - 6, y + mira[1] - 7, 4.2), corta = (f, g) => { const k = (a, d) => max(f(a, d), g(a, d)); k.caja = f.caja; return k; }, tapa = dist(parpado); pon(crece(b, .035), MAR, .02 + sube, q); pon(b, CRE, .045 + sube, q); pon(corta(p, b), MAR, .062 + sube, q); pon(corta(l, b), CRE, .076 + sube, q); return tapa; };
  const E = {};

  E.mapache = () => {
    const H = (x, y) => { const X = abs(x), base = .46 - .30 * X ** 1.5 - .10 * abs(y - .2), ho = .78 - 1.05 * max(0, X - .13) - .95 * max(0, abs(y + .26) - .10); return max(base, ho) + .03 * max(0, 1 - abs(base - ho) * 9); }, [g, pon] = taller(H), Ho = (x, y) => .18 - .2 * abs(abs(x) - .6);
    cuello(pon, 0xd8431a, 0x8f2410);
    const ore = ambos(dist('M104 180 C78 118 82 62 112 50 C154 44 198 74 210 116 Z')), cab = dist('M256 92 C316 88 356 98 382 128 L416 196 L452 258 L412 268 L424 308 L366 312 L312 360 Q256 384 200 360 L146 312 L88 308 L100 268 L60 258 L96 196 L130 128 C156 98 196 88 256 92 Z');
    pon(crece(ore, .04), MAR, -.06, { H2: Ho }); pon(ore, 0x6f7285, 0, { H2: Ho }); pon(ambos(dist('M118 164 C100 116 102 82 122 74 C150 72 176 92 186 114 Z')), CRE, .03, { H2: Ho }); pon(ambos(dist('M128 160 C116 124 118 100 130 94 C150 94 166 106 172 120 Z')), MAR, .05, { H2: Ho });
    pon(crece(cab, .04), MAR, -.06); pon(cab, 0x8b8fa3, 0);
    pon(ambos(dist('M246 176 L214 140 L136 148 L104 204 L76 250 L116 256 L106 294 L152 298 L206 346 L250 300 Z')), CRE, .03);
    pon(dist('M234 97 L278 97 L286 168 L270 226 L242 226 L226 168 Z'), 0x6f7285, .05);
    pon(ambos(dist('M240 196 C206 164 146 170 116 220 L92 262 L144 286 C194 292 236 252 240 196 Z')), MAR, .055);
    pon(dist('M256 236 C304 234 334 264 326 302 L292 344 Q256 362 220 344 L186 302 C178 264 208 234 256 236 Z'), CRE, .06);
    pon(dist('M222 250 Q256 236 290 250 Q290 276 256 290 Q222 276 222 250 Z'), MAR, .11, { b: .05 });
    pon(dist('M256 288 L256 308 Q232 326 208 312 M256 308 Q292 330 318 286', { linea: 3.6 }), MAR, .085, { b: .01, h: .0065 });
    const a = ojo(pon, 178, 232, { mira: [8, 2], sube: .03, parpado: 'M142 208 L216 224 L214 190 L142 180 Z' }), b = ojo(pon, 334, 230, { mira: [8, 2], sube: .03, parpado: 'M298 206 Q334 192 372 210 L370 184 Q334 166 298 180 Z' });
    pon(a, MAR, .125, { b: .015 }); pon(b, MAR, .12, { b: .015 });
    pon(dist('M130 172 L216 192 L220 174 L136 152 Z'), 0x6f7285, .14); pon(dist('M290 158 Q332 124 384 158 L388 140 Q334 100 288 138 Z'), 0x6f7285, .10); // una ceja arriba: algo trama
    const He = () => .22; pon(dist('M397 128 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0', { linea: 5.5 }), 0xffc24a, .06, { H2: He, b: .02 }); pon(dist('M412 143 L412 206 M412 186 L428 186 M412 202 L430 202', { linea: 5.5 }), 0xffc24a, .06, { H2: He, b: .02 }); // la llave, de aro
    return [g, [0, .0, .1], 2.72, [-.72, .16, 3]];
  };

  E.lobo = () => {
    const H = (x, y) => { const X = abs(x), base = .48 - .42 * X ** 1.4 - .08 * abs(y - .2), ho = .92 - 1.35 * max(0, X - .10) - .75 * max(0, y + .36) - .9 * max(0, -.62 - y); return max(base, ho); }, [g, pon] = taller(H), Ho = (x, y) => .14 - .12 * max(0, y - .5);
    const [g2, pon2] = taller(H); cuello(pon2, 0x20295c, 0x2f3c82); g2.position.y = -.15; g.add(g2);
    const izq = dist('M100 196 L122 34 Q128 20 140 30 L226 118 Z'), der = dist('M412 196 L398 104 L372 96 L393 76 L388 34 Q384 20 372 30 L286 118 Z'), ore = junta(izq, der); pon(crece(ore, .04), MAR, -.06, { H2: Ho }); pon(ore, 0x5a6ba8, 0, { H2: Ho }); pon(junta(dist('M126 168 L138 72 L192 128 Z'), dist('M386 168 L378 116 L350 104 L366 84 L320 128 Z')), 0x2b3568, .035, { H2: Ho });
    const cab = dist('M256 102 L318 98 L392 140 L414 212 L458 264 L412 270 L430 322 L376 318 L326 388 L286 420 Q256 430 226 420 L186 388 L136 318 L82 322 L100 270 L54 264 L98 212 L120 140 L194 98 Z'); pon(crece(cab, .04), MAR, -.06); pon(cab, 0x5a6ba8, 0);
    pon(dist('M256 112 L290 134 L304 214 L284 306 L228 306 L208 214 L222 134 Z'), 0x42508a, .035);
    pon(ambos(dist('M232 322 L196 272 L140 262 L72 256 L114 262 L102 308 L148 304 L196 376 L234 408 L262 410 L262 330 Z')), CRE, .045);
    pon(dist('M222 332 L232 322 L280 322 L290 332 Q288 356 256 368 Q224 356 222 332 Z'), MAR, .07, { b: .04 });
    pon(dist('M256 366 L256 384 Q226 398 200 372 M256 384 Q288 400 316 362', { linea: 3.6 }), MAR, .075, { b: .01, h: .0065 }); const co = dist('M212 381 L236 393 L219 418 Z'); pon(crece(co, .022), MAR, .085, { b: .01, h: .0065 }); pon(co, 0xffffff, .11, { b: .012, h: .0065 }); // un colmillo
    const a = ojo(pon, 170, 224, { r: 25, mira: [7, 3], parpado: 'M126 196 L214 236 L222 206 L138 172 Z' }), b = ojo(pon, 342, 224, { r: 25, mira: [-7, 3], parpado: 'M386 196 L298 236 L290 206 L374 172 Z' }), t = junta(a, b); pon(crece(t, .012), MAR, .09, { b: .015 });
    pon(junta(dist('M122 176 L222 214 L226 190 L146 150 Z'), dist('M390 176 L352 190 L356 156 L366 150 Z'), dist('M338 196 L290 214 L286 190 L342 162 Z')), CRE, .13); // ceja cortada por una cicatriz
    return [g, [0, .0, .1], 2.72, [-.72, .16, 3]];
  };

  E.pato = () => {
    const H = (x, y) => .44 - .42 * abs(x) ** 1.6 - .08 * abs(y - .3), Hp = (x, y) => .96 - 1.05 * abs(x) ** 1.35 - .55 * max(0, y + .12), [g, pon] = taller(H);
    cuello(pon, 0x6b3a22, 0x3f2012);
    const cu = dist('M176 300 L336 300 L344 392 L168 392 Z'), H0 = (x, y) => .24 - .5 * abs(x) ** 1.6; pon(crece(cu, .04), MAR, -.05, { H2: H0 }); pon(cu, 0x17694a, 0, { H2: H0 }); pon(dist('M164 352 Q256 384 348 352 L350 384 Q256 418 162 384 Z'), CRE, .05, { H2: H0 });
    const cab = dist('M256 92 C336 88 384 136 388 206 C390 262 366 308 326 330 L186 330 C146 308 122 262 124 206 C128 136 176 88 256 92 Z'), cop = dist('M226 112 C214 66 236 32 286 22 C274 40 276 50 284 56 C304 42 330 40 350 50 C322 62 312 86 306 112 Z'); pon(crece(cop, .035), MAR, -.10); pon(cop, 0x2f9c6c, -.05);
    pon(crece(cab, .04), MAR, -.06); pon(cab, 0x1f8259, 0); pon(dist('M256 100 C324 98 372 138 380 200 L326 176 L256 190 L186 176 L132 200 C140 138 188 98 256 100 Z'), 0x2f9c6c, .03);
    const ab = dist('M186 300 C206 330 306 332 342 296 C336 344 300 362 260 362 C220 362 190 340 186 300 Z'); pon(crece(ab, .03), MAR, -.16, { H2: Hp }); pon(ab, 0xd9731a, -.13, { H2: Hp });
    const pi = dist('M256 216 C284 216 300 234 318 252 C340 270 380 270 388 288 C384 312 342 318 312 312 C284 306 232 308 206 316 C176 324 134 322 128 300 C134 278 174 274 196 252 C212 234 228 216 256 216 Z'); pon(crece(pi, .03), MAR, -.03, { H2: Hp }); pon(pi, 0xffab2e, .01, { H2: Hp }); pon(junta(dist('M236 246 L230 262', { linea: 4 }), dist('M276 246 L282 262', { linea: 4 })), MAR, .03, { H2: Hp, b: .01 });
    const a = ojo(pon, 178, 194, { r: 30, mira: [9, 7], parpado: 'M139 196 L220 196 L220 158 Q180 143 139 162 Z' }), b = ojo(pon, 334, 194, { r: 30, mira: [9, 7], parpado: 'M292 196 L373 196 L373 162 Q332 143 292 158 Z' }), t = junta(a, b); pon(crece(t, .018), MAR, .075, { b: .015 }); pon(t, 0x17694a, .10, { b: .015 }); // ojos a medio cerrar: se cree lo máximo
    return [g, [0, .0, .1], 2.72, [-.72, .16, 3]];
  };
  return E;
}
