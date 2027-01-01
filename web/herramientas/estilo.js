// El estilo propio: el dibujo manda (dibujos.js) y cada capa es una plancha mate con canto recto, apoyada en un relieve suave. Poca profundidad.
import * as T from 'three';
import { esculpe } from './serios.js';
import { DIBUJOS, MAR } from './dibujos.js';
const { hypot, min, max, sqrt, floor, exp, ceil } = Math, ac = (x, a, b) => min(b, max(a, x)), U = X => (X - 256) / 200, V = Y => (256 - Y) / 200;
// De un trazo a la distancia a su borde, guardada en una grilla. Cada `M` abre otra figura.
function dist(d, linea = 0) {
  const fig = d.split(/(?=M)/).filter(x => x.trim()).map(t => { if (!/[CQA]/i.test(t)) { const v = t.match(/-?[\d.]+/g).map(Number), l = []; for (let i = 0; i < v.length; i += 2) l.push([U(v[i]), V(v[i + 1])]); return l; } const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); /* solo rectas: vértices exactos, esquinas vivas */ e.setAttribute('d', t); const L = e.getTotalLength(), k = ceil(L / 1.7); return Array.from({ length: k + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / k); return [U(q.x), V(q.y)]; }); }), T2 = fig.flat(), xs = T2.map(q => q[0]), ys = T2.map(q => q[1]);
  const m = .14, x0 = min(...xs) - m, x1 = max(...xs) + m, y0 = min(...ys) - m, y1 = max(...ys) + m, nx = ceil((x1 - x0) / .0065), ny = ceil((y1 - y0) / .0065), hx = (x1 - x0) / nx, hy = (y1 - y0) / ny, W = nx + 1, D = new Float32Array(W * (ny + 1));
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * hx, y = y0 + j * hy; let q = 1e9, s = 1; for (const p of fig) for (let a = linea ? 1 : 0, b = linea ? 0 : p.length - 1; a < p.length; b = a++) { const ax = p[a][0], ay = p[a][1], bx = p[b][0], by = p[b][1], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = ac((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), c = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; if (c < q) q = c; if (!linea && ay > y !== by > y && x < ex * (y - ay) / (ey || 1e-9) + ax) s = -s; } D[j * W + i] = linea ? sqrt(q) - linea / 400 : sqrt(q) * s; }
  const f = (x, y) => { const u = ac((x - x0) / hx, 0, nx - .001), v = ac((y - y0) / hy, 0, ny - .001), i = floor(u), j = floor(v), a = u - i, b = v - j, k = j * W + i; return (D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + W] * (1 - a) + D[k + W + 1] * a) * b + hypot(max(x0 - x, 0, x - x1), max(y0 - y, 0, y - y1)); };
  f.caja = [x0, x1, y0, y1]; return f;
}
// Las variantes: cada una es una rampa de oscuro a claro que reemplaza los colores según su luz, más el color de los ojos. El contorno no cambia.
export const VARIANTES = {
  cromo: { r: ['#2f3850', '#76839f', '#bcc8de', '#f6f9ff'], o: ['#4fc3ff', '#1c6fb0', '#c4f0ff'], metal: 1 }, cobre: { r: ['#4a2310', '#a05522', '#e0904e', '#ffdcb4'], o: ['#4fe0cf', '#1c8f86', '#c8fff6'], metal: 1 },
  esmeralda: { r: ['#073d30', '#0f7f59', '#33c98c', '#cbffe2'], o: ['#ffd24a', '#b57c12', '#fff0b0'] }, oro: { r: ['#74430a', '#cf8a18', '#ffc93f', '#fff4bd'], o: ['#ffffff', '#c9b88a', '#ffffff'], metal: 1 },
  galaxia: { r: ['#2a1a6a', '#6a3fd0', '#c868ee', '#ffd6f8'], o: ['#6ff3ff', '#2390c4', '#e0fdff'] }, carbono: { r: ['#1f222e', '#3a3f50', '#5d6479', '#a3abc2'], o: ['#ff5a26', '#a82a08', '#ffb08a'] },
  hielo: { r: ['#2358a4', '#58a5e8', '#b0e0ff', '#ffffff'], o: ['#8ff6ff', '#2a9ccc', '#ffffff'] }, rubi: { r: ['#560b22', '#ad1530', '#f04455', '#ffbcbc'], o: ['#ffd24a', '#b57c12', '#fff0b0'] },
  neon: { r: ['#221552', '#5b22c8', '#ff42b8', '#86ffec'], o: ['#c8ff3d', '#6f9c10', '#f2ffc0'] }, lava: { r: ['#3a1218', '#96230f', '#f4561e', '#ffc846'], o: ['#fff2a0', '#e08a1a', '#ffffff'] },
};
const luz = c => .3 * c.r + .59 * c.g + .11 * c.b;
function viste(g, v) {
  const V = VARIANTES[v], ks = g.children, c = new T.Color(), L = ks.filter(k => k.userData.ojo === undefined).map(k => luz(c.set(k.userData.c))).filter(l => l > .035), a = Math.min(...L), b = Math.max(...L);
  for (const k of ks) { const { c: h, ojo } = k.userData; c.set(h); const l = luz(c); if (V) { if (ojo !== undefined) c.set(V.o[ojo]); else if (l > .035) { const t = ac(Math.sqrt((l - a) / (b - a || 1)), 0, 1) * (V.r.length - 1), i = Math.min(floor(t), V.r.length - 2); c.set(V.r[i]).lerp(new T.Color(V.r[i + 1]), t - i); } }
    k.material.color.copy(c).multiplyScalar(.86); k.material.metalness = V?.metal && l > .035 && ojo === undefined ? .38 : 0; k.material.roughness = V?.metal && l > .035 ? .42 : .8; }
  return g;
}
export function estilo({ mat }) {
  // El relieve: planos que se cortan, como una máscara tallada. La cara baja hacia los lados y el hocico sale adelante.
  const { abs } = Math, sube = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k / 4; }, Hh = ho => (x, y) => { const X = abs(x); if (!ho) return .46 - .30 * max(0, X - .22) ** 1.15 - .10 * abs(y - .05); return sube(.26 - .40 * max(0, X - .10) - .10 * abs(y - .2), (.26 + .24 * ho) - 1.15 * max(0, X - .17) - .55 * max(0, abs(y + .34) - .22), .06); }, PASO = .034, E = {};
  for (const [id, hacer] of Object.entries(DIBUJOS)) { let hecho; const arma = () => {
    const { capas, k = 1, y: dy = 0, hocico = 1 } = hacer(), H = Hh(hocico), de = {}, g = new T.Group(), pon = (d2, c, alto, b, grueso, ojo) => { const [x0, x1, y0, y1] = d2.caja; const malla = esculpe((x, y, z) => { const d = d2(x, y), t = H(x, y) + alto; return max(d, (z - t + max(0, b + d)) * .68, t - grueso - z); }, [x0 + .08, max(y0 + .08, -1.5), -.45], [x1 - .08, y1 - .08, 1.15], mat(new T.Color(c).multiplyScalar(.86).getHex(), { roughness: .8, clearcoat: 0, specularIntensity: .25 }), .0066); malla.userData = { c, ojo }; g.add(malla); };
    for (const [t, c, z, o = {}] of capas) { let d = dist(t, o.linea); if (o.dentro) { const q = de[o.dentro] ??= dist(o.dentro), a = d, m = (o.margen || 0) / 200; d = (x, y) => max(a(x, y), q(x, y) + m); d.caja = [0, 1, 2, 3].map(i => (i % 2 ? min : max)(a.caja[i], q.caja[i])); }
      if (o.borde) { const e = .036 * o.borde, a = d, f = (x, y) => a(x, y) - e; f.caja = a.caja; pon(f, MAR, z * PASO - .004, .014, z ? .09 : .30); } pon(d, c, z * PASO + .016, .015, o.base ? .36 : .11, o.ojo); }
    g.scale.setScalar(k); g.position.y = -dy / 200; return [g, [0, 0, .1], 2.66, [-.30, .14, 3]];
  }; for (const v of ['', ...Object.keys(VARIANTES)]) E[v ? `${id}-${v}` : id] = () => { hecho ??= arma(); viste(hecho[0], v); return hecho; }; }
  return E;
}
