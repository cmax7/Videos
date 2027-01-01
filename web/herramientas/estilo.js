// El estilo propio: el dibujo manda (dibujos.js) y cada capa es una plancha mate con canto recto, apoyada en un relieve suave. Poca profundidad.
import * as T from 'three';
import { esculpe } from './serios.js';
import { DIBUJOS, MAR } from './dibujos.js';
const { hypot, min, max, sqrt, floor, exp, ceil } = Math, ac = (x, a, b) => min(b, max(a, x)), U = X => (X - 256) / 200, V = Y => (256 - Y) / 200;
// De un trazo a la distancia a su borde, guardada en una grilla. Cada `M` abre otra figura.
function dist(d, linea = 0) {
  const fig = d.split(/(?=M)/).filter(x => x.trim()).map(t => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', t); const L = e.getTotalLength(), k = ceil(L / 1.7); return Array.from({ length: k + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / k); return [U(q.x), V(q.y)]; }); }), T2 = fig.flat(), xs = T2.map(q => q[0]), ys = T2.map(q => q[1]);
  const m = .14, x0 = min(...xs) - m, x1 = max(...xs) + m, y0 = min(...ys) - m, y1 = max(...ys) + m, nx = ceil((x1 - x0) / .0085), ny = ceil((y1 - y0) / .0085), hx = (x1 - x0) / nx, hy = (y1 - y0) / ny, W = nx + 1, D = new Float32Array(W * (ny + 1));
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * hx, y = y0 + j * hy; let q = 1e9, s = 1; for (const p of fig) for (let a = linea ? 1 : 0, b = linea ? 0 : p.length - 1; a < p.length; b = a++) { const ax = p[a][0], ay = p[a][1], bx = p[b][0], by = p[b][1], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = ac((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), c = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; if (c < q) q = c; if (!linea && ay > y !== by > y && x < ex * (y - ay) / (ey || 1e-9) + ax) s = -s; } D[j * W + i] = linea ? sqrt(q) - linea / 400 : sqrt(q) * s; }
  const f = (x, y) => { const u = ac((x - x0) / hx, 0, nx - .001), v = ac((y - y0) / hy, 0, ny - .001), i = floor(u), j = floor(v), a = u - i, b = v - j, k = j * W + i; return (D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + W] * (1 - a) + D[k + W + 1] * a) * b + hypot(max(x0 - x, 0, x - x1), max(y0 - y, 0, y - y1)); };
  f.caja = [x0, x1, y0, y1]; return f;
}
export function estilo({ mat }) {
  const g1 = (x, y, cx, cy, r) => exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r));
  // El relieve: un domo suave en la cara y el hocico un poco más adelante. El mismo para todas las capas, así nada parece pegado.
  const H = (x, y) => .20 * g1(x, y, 0, .15, 1.0) + .20 * g1(x, y, 0, -.28, .44), PASO = .030, E = {};
  for (const [id, hacer] of Object.entries(DIBUJOS)) E[id] = () => {
    const { capas, k = 1, y: dy = 0 } = hacer(), de = {}, g = new T.Group(), pon = (d2, c, alto, b, grueso) => { const [x0, x1, y0, y1] = d2.caja; g.add(esculpe((x, y, z) => { const d = d2(x, y), t = H(x, y) + alto; return max(d, (z - t + max(0, b + d)) * .68, t - grueso - z); }, [x0 + .08, max(y0 + .08, -1.5), -.45], [x1 - .08, y1 - .08, .75], mat(new T.Color(c).multiplyScalar(.86).getHex(), { roughness: .8, clearcoat: 0, specularIntensity: .25 }), .0078)); };
    for (const [t, c, z, o = {}] of capas) { let d = dist(t, o.linea); if (o.dentro) { const q = de[o.dentro] ??= dist(o.dentro), a = d, m = (o.margen || 0) / 200; d = (x, y) => max(a(x, y), q(x, y) + m); d.caja = [0, 1, 2, 3].map(i => (i % 2 ? min : max)(a.caja[i], q.caja[i])); }
      if (o.borde) { const e = .036 * o.borde, a = d, f = (x, y) => a(x, y) - e; f.caja = a.caja; pon(f, MAR, z * PASO - .004, .014, z ? .08 : .30); } pon(d, c, z * PASO + .016, .019, o.base ? .34 : .10); }
    g.scale.setScalar(k); g.position.y = -dy / 200; return [g, [0, 0, .1], 2.66, [-.56, .2, 3]];
  };
  return E;
}
