// Los personajes como emblemas: solo la cabeza, masa oscura dominante y pelo en mechones afilados. Lienzo de 512, centro en x=256.
// Cada capa es [trazo, color, altura, opciones]. `dentro` recorta y `margen` deja ver ese borde del color de abajo.
export const MAR = '#13173a', CRE = '#f8f0e4', NAR = '#ff5a26';
const C = 256, n = v => +v.toFixed(1);
// Tramos de la mitad derecha: M, L, C y T (un mechón: sale del punto, llega a la punta y vuelve al valle; por fuera es convexo y por dentro cóncavo, como una garra).
function tramos(t) {
  const out = []; let p = [0, 0];
  for (const s of t.trim().split(/\s*(?=[MLCT])/)) { const c = s[0], v = s.slice(1).trim().split(/[\s,]+/).map(Number);
    if (c !== 'T') { out.push([c, ...v]); p = v.slice(-2); continue; }
    const [tx, ty, vx, vy, b1 = .17, b2 = .26] = v, cub = (a, q, b) => ['C', a[0] + (q[0] - a[0]) * 2 / 3, a[1] + (q[1] - a[1]) * 2 / 3, b[0] + (q[0] - b[0]) * 2 / 3, b[1] + (q[1] - b[1]) * 2 / 3, ...b], dx = tx - p[0], dy = ty - p[1], ex = vx - tx, ey = vy - ty, mx = (tx + vx) / 2, my = (ty + vy) / 2, g = Math.sign((p[0] - mx) * ey - (p[1] - my) * ex) || 1;
    out.push(cub(p, [(p[0] + tx) / 2 + dy * b1, (p[1] + ty) / 2 - dx * b1], [tx, ty]), cub([tx, ty], [mx + ey * b2 * g, my - ex * b2 * g], [vx, vy])); p = [vx, vy]; }
  return out;
}
// La mitad reflejada en una sola figura, y la misma figura puesta a cada lado.
export function e(t) { const T = tramos(t), d = T.map(([c, ...v]) => c + v.map((a, i) => n(i % 2 ? a : C + a)).join(' ')); for (let i = T.length - 1; i > 0; i--) { const [c, ...v] = T[i], [x, y] = T[i - 1].slice(-2); d.push(c === 'L' ? `L${n(C - x)} ${n(y)}` : `C${n(C - v[2])} ${n(v[3])} ${n(C - v[0])} ${n(v[1])} ${n(C - x)} ${n(y)}`); } return d.join(' ') + 'Z'; }
export const par = t => [1, -1].map(s => tramos(t).map(([c, ...v]) => c + v.map((a, i) => n(i % 2 ? a : C + s * a)).join(' ')).join(' ') + 'Z').join(' ');
// Un zarpazo de pelo: gordo al medio y afilado en las puntas.
const pelo = (x0, y0, x1, y1, w = 8, curva = .18) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), a = (k) => [(x0 + x1) / 2 + dy * curva + dy / l * k, (y0 + y1) / 2 - dx * curva - dx / l * k], q = (p, c, r) => `C${p[0] + (c[0] - p[0]) * 2 / 3} ${p[1] + (c[1] - p[1]) * 2 / 3} ${r[0] + (c[0] - r[0]) * 2 / 3} ${r[1] + (c[1] - r[1]) * 2 / 3} ${r[0]} ${r[1]}`; return `M${x0} ${y0} ${q([x0, y0], a(w), [x1, y1])} ${q([x1, y1], a(-w), [x0, y0])}`; };
const pelos = l => l.map(v => par(pelo(...v))).join(' ');

// Proporciones sacadas de emblemas y animales reales: ojos chicos (10 a 13 % del ancho) y juntos (a 0,3 del centro), nariz 15 a 18 %. El brillo va del mismo lado en los dos ojos.
const brillo = (x, y, w = 6, h = 6) => [C + x, C - x - w - (w * .6)].map(a => `M${n(a)} ${y} L${n(a + w)} ${y} L${n(a + w)} ${y + h} L${n(a)} ${y + h}Z`).join(' ');
// El ojo de animal: el párpado de arriba es una recta inclinada que lo corta; abajo es una sola curva. Sin pliegue, sin lagrimal y sin color a los dos lados de la pupila.
// tipo 'liso': una sola mancha, como en un emblema. tipo 'pupila': pupila redonda y grande, colgada del párpado.
const ojo = (x0, y0, x1, y1, h, col, z, tipo = globalThis.OJO || 'pupila') => {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), P = (t, k) => `${n(x0 + dx * t - dy / l * k)} ${n(y0 + dy * t + dx / l * k)}`, f = par(`M${x0} ${y0} L${x1} ${y1} C${P(1.0, h * .75)} ${P(.72, h * 1.12)} ${P(.50, h)} C${P(.30, h * .92)} ${P(.12, h * .5)} ${x0} ${y0}`), c = [[f, col, z]]; if (tipo === 'liso') return c;
  const r = h * .56, [cx, cy] = P(.52, h * .40).split(' ').map(Number), circ = (a, b, q) => `M${n(a - q)} ${n(b)} a${n(q)} ${n(q)} 0 1 0 ${n(2 * q)} 0 a${n(q)} ${n(q)} 0 1 0 ${n(-2 * q)} 0Z`, lim = { dentro: f, margen: 0 };
  c.push([`${circ(C + cx, cy, r)} ${circ(C - cx, cy, r)}`, MAR, z + 1, lim], [`${circ(C + cx - r * .35, cy - r * .1, r * .27)} ${circ(C - cx - r * .35, cy - r * .1, r * .27)}`, CRE, z + 2]); return c;
};
const mapache = () => {
  const gris = '#8a8fb0', alto = '#a6abc9', osc = '#3a3f66', sil = e('M0 112 L46 108 L76 90 L110 42 L146 28 L172 50 L172 108 L160 150 L186 186 L228 240 L204 244 L222 294 L190 290 L194 332 L154 322 L112 338 L82 356 L58 382 L34 400 L0 405'), d = { dentro: sil, margen: 11 };
  return { fondo: '#16a59b', k: 1.02, y: 30, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, gris, 1, d], [e('M0 118 L48 116 L78 102 L108 134 L82 156 L36 178 L0 184'), alto, 1.5, d],
    [e('M0 330 L14 262 L13 214 L34 188 L80 168 L98 180 L132 166 L144 184 L178 192 L270 246 L270 450 L0 450'), CRE, 2, d],
    [par('M100 98 L122 60 L144 50 L158 64 L157 104 L144 132 L120 114'), MAR, 2], [par('M114 98 L130 72 L143 67 L146 86 L139 114'), '#6d7296', 3],
    [e('M0 112 L13 138 L27 176 L15 212 L14 262 L23 318 L0 322'), osc, 3],
    [par('M17 264 L24 228 L54 208 L100 199 L140 209 L168 237 L154 242 L180 275 L158 275 L168 309 L140 303 L116 322 L92 318 L82 294 L56 275 L22 274'), MAR, 4],
    ...ojo(38, 254, 102, 237, 27, '#f0a43c', 5),
    [par('M116 322 L144 319 L109 333 L79 350 L55 376 L36 390 L44 368 L72 346'), '#dcd2d4', 3],
    [e('M0 319 L27 316 L39 328 L32 348 L14 362 L0 364'), MAR, 5], [par('M7 324 L24 322 L30 328 L9 331'), '#6d7296', 6.5],
    [e('M0 363 L3 363 L3 373 L19 378 L37 368 L39 374 L21 386 L0 380'), MAR, 4],
  ] };
};
const lobo = () => {
  const az = '#5265ae', cl = '#a3b2e2', osc = '#2b3670', sil = e('M0 96 L38 91 L56 74 L92 12 L108 2 L136 54 L146 112 L154 142 L192 200 L172 204 L208 266 L182 267 L204 334 L172 326 L180 390 L144 372 L138 428 L104 404 L72 448 L36 472 L0 486'), d = { dentro: sil, margen: 11 };
  return { fondo: '#ffab2e', k: .98, y: 12, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, az, 1, d],
    [par('M74 82 L106 30 L127 68 L133 114 L108 98'), MAR, 2], [par('M90 80 L107 48 L119 74 L122 98 L106 88'), cl, 3],
    [par('M140 142 L176 196 L156 200 L192 260 L164 260 L188 322 L154 314 L164 370 L130 352 L120 400 L96 380 L114 322 L128 270 L130 220 L124 176'), cl, 2, d],
    [par('M150 210 L174 250 L158 234'), az, 3], [par('M146 268 L172 308 L152 292'), az, 3], [par('M132 322 L150 352 L132 340'), az, 3],
    [e('M0 106 L42 104 L86 122 L110 152 L118 190 L72 188 L40 206 L27 240 L29 304 L0 310'), MAR, 3], [e('M0 116 L28 116 L36 150 L18 204 L21 300 L0 304'), osc, 4], [par('M54 126 L80 138 L95 166 L72 160'), osc, 4],
    [par('M35 208 L43 186 L74 168 L108 176 L102 190 L70 191 L46 212'), CRE, 5],
    [par('M28 304 L30 264 L42 248 L64 251 L96 243 L119 217 L147 254 L127 258 L147 306 L117 303 L121 343 L91 336 L70 368 L38 386 L-1 390 L-1 326'), CRE, 4],
    [e('M0 310 L34 314 L58 352 L34 380 L16 396 L0 400'), CRE, 4.05],
    [par('M70 262 L104 252 L120 234 L136 251 L115 256 L132 297 L105 294 L110 330 L86 325 L68 352 L60 338 L77 302'), '#ccd4ee', 5],
    [par('M31 234 L46 219 L104 198 L106 212 L90 234 L64 243 L44 241'), MAR, 6], ...ojo(43, 230, 97, 207, 22, '#ffc62e', 7),
    [e('M0 297 L28 294 L39 305 L33 325 L14 339 L0 341'), MAR, 6], [par('M7 302 L25 300 L31 306 L9 309'), az, 7.5],
    [e('M0 340 L3.500 340 L3.500 354 L28 360 L54 343 L57 350 L31 370 L0 363'), MAR, 5], [e('M0 462 L16 440 L26 446 L38 418 L54 422 L66 392 L78 372 L50 384 L26 402 L0 412'), cl, 3],
  ] };
};
const pato = () => {
  const ve = '#1f8a5b', cl = '#3fba84', osc = '#14573f', sil = e('M0 6 L15 44 L46 20 L42 58 L88 78 L120 118 L133 168 L131 226 L120 262 L138 312 L114 312 L128 362 L101 353 L104 406 L74 388 L62 442 L36 422 L0 482'), d = { dentro: sil, margen: 11 };
  return { fondo: '#7a4be0', k: 1, y: 10, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, ve, 1, d],
    [par('M50 268 L100 238 L126 210 L140 250 L140 300 L104 300 L92 288'), '#2aa26d', 1.6, d],
    [e('M0 384 L34 360 L70 358 L94 326 L170 316 L170 520 L0 520'), CRE, 2, d], [e('M0 446 L28 400 L54 420 L70 378 L98 388 L170 354 L170 520 L0 520'), '#8a4a28', 3, d],
    [e('M0 24 L20 66 L74 88 L104 124 L115 168 L98 148 L84 164 L64 140 L48 162 L28 142 L0 182'), cl, 2, d], [e('M0 40 L12 72 L44 92 L52 118 L28 134 L0 160'), '#63d3a0', 3],
    [par('M29 217 L44 202 L98 183 L102 200 L88 220 L64 228 L42 225'), MAR, 3], ...ojo(41, 212, 93, 196, 23, '#e39a45', 4),
    [par('M26 206 L46 190 L92 180 L124 188 L104 190 L82 189 L46 199'), osc, 6],
    [e('M0 322 L50 328 L36 346 L18 355 L0 357'), '#c9501a', 4, { borde: 1 }],
    [e('M0 184 L15 196 L26 236 L42 264 L72 279 L84 299 L76 321 L44 333 L0 337'), '#ffa726', 6, { borde: 1 }], [e('M0 196 L10 205 L21 246 L20 296 L0 300'), '#ffc65c', 7], [e('M0 323 L40 319 L64 309 L84 299 L76 321 L44 333 L0 337'), '#e37d17', 7], [par('M8 240 L14 246 L16 262 L9 256'), MAR, 9.2],
  ] };
};
export const DIBUJOS = { mapache, lobo, pato };
