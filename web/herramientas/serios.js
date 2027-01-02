// Herramientas para esculpir con formas matemáticas. Las usan los marcos (marcos.js) y los personajes (estilo.js).
// Una forma es una función que dice a qué distancia está cada punto; `esculpe` la vuelve una malla suave, sin uniones a la vista.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const { hypot, abs, min, max, sin, cos, atan2, sqrt, PI, sign, exp, floor } = Math;
export const azar = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ac = (x, a, b) => min(b, max(a, x)), paso_ = (a, b, x) => { const t = ac((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const bola = (x, y, z, cx, cy, cz, rx, ry = rx, rz = rx) => { x -= cx; y -= cy; z -= cz; const a = hypot(x / rx, y / ry, z / rz), b = hypot(x / rx / rx, y / ry / ry, z / rz / rz); return a * (a - 1) / max(b, 1e-6); };
const tramo = (x, y, z, a, b, ra, rb) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], h = ac(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return hypot(x - a[0] - h * dx, y - a[1] - h * dy, z - a[2] - h * dz) - ra - (rb - ra) * h; };
const une = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; }, saca = (a, b, k) => -une(-a, b, k), corta = (a, b, k) => -une(-a, -b, k);
const bloque = (x, y, z, a, b, c, r) => { x = abs(x) - a + r; y = abs(y) - b + r; z = abs(z) - c + r; return hypot(max(x, 0), max(y, 0), max(z, 0)) + min(max(x, y, z), 0) - r; };
const norma = (f, e = .006) => (x, y, z) => { const d = f(x, y, z); return d / max(hypot(f(x + e, y, z) - d, f(x, y + e, z) - d, f(x, y, z + e) - d) / e, .35); };
const onda = (x, y, z) => (sin(x * 3.1 + y * 1.7) + sin(y * 4.3 - z * 2.2 + 1) + sin(z * 3.7 + x * 2.9 + 2) + sin((x + y + z) * 5.1 + .5)) / 4;
const tinta = {}, C = h => tinta[h] ??= new T.Color(h).toArray(), mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function red(f, [x0, y0, z0], [x1, y1, z1], h) {
  const nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1, D = new Float32Array(nx * ny * nz), I = new Int32Array(nx * ny * nz).fill(-1), sx = 1, sy = nx, sz = nx * ny, P = [], N = [], F = [];
  for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let q = 0; q < nx; q++) D[i++] = f(x0 + q * h, y0 + j * h, z0 + k * h);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], o = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let q = 0; q < nx - 1; q++) {
    const i = q + j * sy + k * sz; let m = 0; for (let c = 0; c < 8; c++) if (D[i + o[c]] < 0) m |= 1 << c; if (!m || m === 255) continue;
    let a = 0, b = 0, c = 0, n = 0; for (const [u, v] of E) { const du = D[i + o[u]], dv = D[i + o[v]]; if (du < 0 === dv < 0) continue; const t = du / (du - dv); a += (u & 1) + t * ((v & 1) - (u & 1)); b += (u >> 1 & 1) + t * ((v >> 1 & 1) - (u >> 1 & 1)); c += (u >> 2) + t * ((v >> 2) - (u >> 2)); n++; }
    I[i] = P.length / 3; const X = x0 + (q + a / n) * h, Y = y0 + (j + b / n) * h, Z = z0 + (k + c / n) * h, e = h * .6; let gx = f(X + e, Y, Z) - f(X - e, Y, Z), gy = f(X, Y + e, Z) - f(X, Y - e, Z), gz = f(X, Y, Z + e) - f(X, Y, Z - e); const l = hypot(gx, gy, gz) || 1; P.push(X, Y, Z); N.push(gx / l, gy / l, gz / l);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let q = 1; q < nx - 1; q++) { const i = q + j * sy + k * sz, d = D[i] < 0; for (const [s, u, v] of [[sx, sy, sz], [sy, sz, sx], [sz, sx, sy]]) if (d !== D[i + s] < 0) { const a = I[i], b = I[i - u], c = I[i - u - v], e = I[i - v]; d ? F.push(a, b, c, a, c, e) : F.push(a, c, b, a, e, c); } }
  return { P, N, F };
}
function esculpe(f, lo, hi, m, h = .014, color) {
  const { P, N, F } = red(f, lo, hi, h), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(F);
  if (color) { const c = []; for (let i = 0; i < P.length; i += 3) c.push(...color(P[i], P[i + 1], P[i + 2], N[i], N[i + 1], N[i + 2])); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); m.vertexColors = true; }
  m.side = T.DoubleSide; const k = new T.Mesh(g, m); k.castShadow = k.receiveShadow = true; return k;
}
// Pelo: cintas finas que miran a la cámara y toman la luz de la piel.
function pelo(malla, n, { mira, largo, tono, hacia, parado = .4, recto = false, ancho = .006, revuelto = .1, libre = () => true, semilla = 1 }) {
  const r = azar(semilla), P = malla.geometry.attributes.position.array, N = malla.geometry.attributes.normal.array, F = malla.geometry.index.array, A = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(); let t = 0;
  for (let i = 0; i < F.length; i += 3) { a.fromArray(P, F[i] * 3); b.fromArray(P, F[i + 1] * 3).sub(a); c.fromArray(P, F[i + 2] * 3).sub(a); t += b.cross(c).length(); A.push(t); }
  const p = [], q = [], k = [], ix = [], S = 5, v = new T.Vector3(...mira).normalize(), nn = new T.Vector3(), d = new T.Vector3(), w = new T.Vector3();
  for (let i = 0; i < n; i++) {
    const u = r() * t; let l = 0, h = A.length - 1; while (l < h) { const m = l + h >> 1; A[m] < u ? l = m + 1 : h = m; } const s = sqrt(r()), e = r(), j = [F[l * 3] * 3, F[l * 3 + 1] * 3, F[l * 3 + 2] * 3], pe = [1 - s, s * (1 - e), s * e], X = [0, 1, 2].map(o => P[j[0] + o] * pe[0] + P[j[1] + o] * pe[1] + P[j[2] + o] * pe[2]); nn.set(...[0, 1, 2].map(o => N[j[0] + o] * pe[0] + N[j[1] + o] * pe[1] + N[j[2] + o] * pe[2])).normalize(); if (!libre(...X)) continue;
    d.set(...hacia(...X)); if (recto) d.normalize(); else d.addScaledVector(nn, -d.dot(nn)).normalize().addScaledVector(nn, parado); d.x += (r() - .5) * revuelto * 2; d.y += (r() - .5) * revuelto * 2; d.z += (r() - .5) * revuelto * 2; d.normalize(); w.crossVectors(d, v).normalize(); const L = largo(...X) * (.7 + r() * .55), co = tono(...X, nn.x, nn.y, nn.z), g = .84 + r() * .32, z0 = p.length / 3;
    for (let o = 0; o <= S; o++) { const y = o / S, an = ancho * (1 - y ** 1.6 * .94), cx = [0, 1, 2].map(m => X[m] + d.getComponent(m) * L * y - nn.getComponent(m) * L * y * y * parado * .5), so = g * (.62 + .42 * y); for (const z of [-1, 1]) { p.push(cx[0] + w.x * an * z, cx[1] + w.y * an * z, cx[2] + w.z * an * z); q.push(nn.x + d.x * .25, nn.y + d.y * .25, nn.z + d.z * .25); k.push(co[0] * so, co[1] * so, co[2] * so); } if (o < S) { const m = z0 + o * 2; ix.push(m, m + 1, m + 2, m + 1, m + 3, m + 2); } }
  }
  const g = new T.BufferGeometry(); for (const [nom, x] of [['position', p], ['normal', q], ['color', k]]) g.setAttribute(nom, new T.Float32BufferAttribute(x, 3)); g.setIndex(ix); g.normalizeNormals();
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: T.DoubleSide }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o;
}
const curva = l => new T.CatmullRomCurve3(l.map(p => new T.Vector3(...p)));

// Siluetas planas (en las medidas de un dibujo de 512) que se vuelven placas 3D con canto recto.
const U = X => (X - 256) / 200, V = Y => (256 - Y) / 200;
function plano2(pts) { // distancia a un polígono, guardada en una grilla para que sea rápida
  const p = typeof pts === 'string' ? (() => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', pts); const L = e.getTotalLength(), k = 260; return Array.from({ length: k }, (_, i) => { const q = e.getPointAtLength(L * i / k); return [U(q.x), V(q.y)]; }); })() : pts, N = 340, m = 1.45, h = 2 * m / N, D = new Float32Array((N + 1) ** 2);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = -m + i * h, y = -m + j * h; let d = 1e9, s = 1; for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [ax, ay] = p[a], [bx, by] = p[b], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = ac((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), q = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; if (q < d) d = q; if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) s = -s; } D[j * (N + 1) + i] = sqrt(d) * s; }
  return (x, y) => { const u = ac((x + m) / h, 0, N - .001), v = ac((y + m) / h, 0, N - .001), i = floor(u), j = floor(v), a = u - i, b = v - j, k = j * (N + 1) + i; return (D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + N + 1] * (1 - a) + D[k + N + 2] * a) * b; };
}
const espejo = l => plano2([...l.map(([x, y]) => [x / 200, V(y)]), ...l.filter(q => q[0]).reverse().map(([x, y]) => [-x / 200, V(y)])]), derecha = l => { const f = plano2(l.map(([x, y]) => [x / 200, V(y)])); return (x, y) => f(abs(x), y); };
// Placa: ocupa la silueta, sigue la forma H y termina en un canto recto de ancho b.
const placa = (d2, H, alto = 0, b = .04, fondo = .3) => (x, y, z) => { const d = d2(x, y), h = H(x, y); return max(d, (z - h - alto + max(0, b + d)) * .62, h + alto - fondo - z); };

export { esculpe, plano2, bola, tramo, une, saca, corta, bloque, paso_, ac, onda, C, mez, curva };
