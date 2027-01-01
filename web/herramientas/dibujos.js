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

const mapache = () => {
  const gris = '#8a8fb0', alto = '#a6abc9', osc = '#3a3f66', sil = e('M0 110 L46 106 L74 90 L112 38 L150 26 L176 52 L174 112 L164 144 L190 178 L228 236 L204 240 L224 290 L192 288 L198 334 L158 322 L112 340 L78 366 L56 398 L28 414 L0 416'), d = { dentro: sil, margen: 11 };
  return { fondo: '#16a59b', k: 1.0, y: 32, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, gris, 1, d], [e('M0 116 L48 114 L78 100 L110 130 L90 146 L36 162 L0 170'), alto, 1.5, d],
    [e('M0 286 L16 236 L14 192 L38 160 L88 142 L104 156 L138 144 L148 162 L180 172 L270 236 L270 440 L0 440'), CRE, 2, d],
    [par('M100 96 L124 56 L148 48 L161 64 L159 106 L146 130 L122 110'), MAR, 2], [par('M116 94 L132 68 L147 64 L149 86 L141 112'), '#6d7296', 3],
    [e('M0 110 L16 130 L32 158 L18 186 L16 232 L28 290 L0 296'), osc, 3],
    [par('M20 238 L28 200 L60 180 L110 172 L152 186 L180 216 L165 221 L194 258 L171 259 L184 296 L155 291 L130 309 L106 306 L90 276 L60 254 L24 252'), MAR, 4],
    [par('M46 212 L72 196 L116 188 L146 200 L112 203 L74 212'), osc, 5],
    [par('M50 240 L70 222 L108 207 L138 208 L124 231 L98 245 L68 249'), CRE, 5], [par('M85 216 L112 206 L117 222 L108 239 L95 244 L85 232'), MAR, 6], [par('M92 217 L100 214 L102 221 L94 224'), CRE, 7],
    [par('M118 316 L142 318 L108 332 L74 358 L52 391 L30 404 L38 378 L68 350'), '#dcd2d4', 3],
    [e('M0 292 L32 289 L46 302 L38 324 L16 341 L0 343'), MAR, 5], [par('M8 298 L28 296 L34 302 L10 305'), '#6d7296', 6.5],
    [e('M0 342 L4 342 L4 359 L34 367 L70 342 L74 349 L37 378 L0 368'), MAR, 4],
  ] };
};
const lobo = () => {
  const az = '#5265ae', cl = '#a3b2e2', osc = '#2b3670', sil = e('M0 96 L38 91 L56 74 L92 12 L108 2 L136 54 L146 112 L154 142 L192 200 L172 204 L208 266 L182 267 L204 334 L172 326 L180 390 L144 372 L138 428 L104 404 L72 448 L36 472 L0 486'), d = { dentro: sil, margen: 11 };
  return { fondo: '#ffab2e', k: .98, y: 12, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, az, 1, d],
    [par('M74 82 L106 30 L127 68 L133 114 L108 98'), MAR, 2], [par('M90 80 L107 48 L119 74 L122 98 L106 88'), cl, 3],
    [par('M140 142 L176 196 L156 200 L192 260 L164 260 L188 322 L154 314 L164 370 L130 352 L120 400 L96 380 L114 322 L128 270 L130 220 L124 176'), cl, 2, d],
    [par('M150 210 L174 250 L158 234'), az, 3], [par('M146 268 L172 308 L152 292'), az, 3], [par('M132 322 L150 352 L132 340'), az, 3],
    [e('M0 106 L42 104 L86 122 L110 152 L118 190 L72 188 L44 204 L32 240 L36 304 L0 310'), MAR, 3], [e('M0 116 L30 116 L40 150 L22 204 L28 298 L0 302'), osc, 4], [par('M58 126 L82 138 L96 166 L74 160'), osc, 4],
    [par('M42 210 L52 182 L88 166 L120 176 L114 191 L80 190 L54 214'), CRE, 5],
    [par('M36 304 L36 262 L48 246 L74 253 L108 241 L128 214 L150 254 L130 258 L148 306 L119 303 L124 344 L94 337 L74 369 L40 387 L-1 391 L-1 330'), CRE, 4],
    [par('M72 264 L108 251 L125 232 L138 251 L117 256 L134 297 L107 294 L112 330 L88 325 L70 354 L62 340 L80 302'), '#ccd4ee', 5],
    [par('M38 234 L56 214 L96 202 L126 206 L106 236 L70 246'), MAR, 6], [par('M56 232 L72 218 L108 211 L95 230 L72 238'), '#ffc62e', 7], [par('M79 217 L94 214 L91 230 L81 234'), MAR, 8], [par('M82 219 L88 218 L88 223 L82 224'), CRE, 9],
    [e('M0 292 L36 289 L51 303 L43 327 L18 344 L0 346'), MAR, 6], [par('M9 298 L32 296 L39 303 L12 306'), az, 7.5],
    [e('M0 345 L4 345 L4 363 L40 369 L80 342 L83 350 L44 380 L0 373'), MAR, 5], [e('M0 394 L38 392 L68 376 L52 416 L26 442 L0 452'), cl, 4],
  ] };
};
const pato = () => {
  const ve = '#1f8a5b', cl = '#3fba84', osc = '#14573f', sil = e('M0 6 L15 44 L46 20 L42 58 L88 78 L120 118 L132 168 L128 222 L116 258 L138 310 L114 311 L128 362 L101 353 L104 406 L74 388 L62 442 L36 422 L0 482'), d = { dentro: sil, margen: 11 };
  return { fondo: '#7a4be0', k: 1, y: 10, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, ve, 1, d],
    [e('M0 362 L40 338 L86 330 L108 300 L170 290 L170 520 L0 520'), CRE, 2, d], [e('M0 446 L28 400 L54 420 L70 374 L98 384 L170 350 L170 520 L0 520'), '#8a4a28', 3, d],
    [e('M0 24 L20 66 L74 88 L104 124 L113 170 L97 156 L88 180 L66 154 L54 180 L30 158 L0 198'), cl, 2, d], [e('M0 40 L12 72 L44 92 L54 130 L30 148 L0 176'), '#63d3a0', 3],
    [par('M28 226 L54 204 L104 194 L130 198 L118 234 L86 254 L50 250'), MAR, 3], [par('M50 228 L70 212 L116 206 L106 232 L84 243 L62 242'), CRE, 4], [par('M76 211 L102 207 L102 230 L90 239 L78 231'), MAR, 5], [par('M81 222 L88 221 L88 228 L81 229'), CRE, 6],
    [par('M42 222 L66 202 L122 194 L120 212 L78 215 L52 228'), osc, 6], [par('M44 190 L72 176 L110 176 L122 186 L74 188'), osc, 4],
    [e('M0 318 L72 322 L56 346 L28 358 L0 360'), '#c9501a', 4, { borde: 1 }],
    [e('M0 192 L22 206 L44 250 L92 267 L142 283 L147 304 L114 326 L66 333 L30 325 L0 329'), '#ffa726', 6, { borde: 1 }], [e('M0 204 L15 213 L33 252 L26 296 L0 299'), '#ffc65c', 7], [par('M147 302 L114 326 L66 333 L30 325 L-1 329 L-1 314 L32 309 L70 317 L112 308'), '#e37d17', 7], [par('M13 256 L21 262 L24 282 L15 275'), MAR, 9.2],
  ] };
};
export const DIBUJOS = { mapache, lobo, pato };
