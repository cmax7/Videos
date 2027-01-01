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
  const gris = '#9296b4', osc = '#3a3f66', sil = e('M0 122 C28 124 52 120 70 104 C90 68 128 38 164 42 C192 50 194 98 180 142 C176 156 172 166 166 176 T196 196 184 206 T222 226 206 236 T246 268 222 270 T240 306 210 302 T222 338 188 326 T186 364 150 342 C118 342 88 350 68 372 C50 396 24 406 0 406'), d = { dentro: sil, margen: 12 };
  return { fondo: '#16a59b', k: .97, y: 26, capas: [
    [sil, MAR, 0, { base: 1 }], [e('M0 60 L260 0 L260 300 L0 300'), gris, 1, d],
    // ceja, mejilla y hocico: una sola mancha clara con el borde de pelo
    [e('M0 268 L18 234 C12 206 20 184 40 170 T74 150 84 160 T128 148 130 162 T172 168 168 182 L270 214 L270 430 L0 430'), CRE, 2, d],
    // oreja: hueco oscuro con mechones
    [par('M104 118 C112 88 134 66 156 66 C168 82 166 116 154 146 C140 132 122 122 104 118'), MAR, 2], [pelos([[112, 116, 148, 82, 7, -.2], [128, 126, 160, 100, 6, -.2], [144, 138, 163, 122, 5, -.2]]), gris, 3],
    // frente: una llama que baja por el tabique
    [e('M0 128 C4 150 14 164 26 172 T58 166 36 184 C22 192 18 206 20 224 C18 256 22 280 28 306 L0 312'), osc, 3],
    // antifaz con mechones hacia afuera
    [par('M22 232 C26 200 50 184 82 186 T124 180 122 194 T164 200 156 212 T196 236 180 242 T204 276 182 272 T192 308 166 296 T160 332 134 312 C118 322 104 324 90 322 C92 288 66 254 28 250'), MAR, 4],
    [par('M58 246 C80 240 104 228 130 216 C130 240 112 258 92 258 C78 258 66 252 58 246'), CRE, 5], [par('M88 234 L112 224 C116 240 108 252 98 252 C90 250 87 242 88 234'), MAR, 6],
    [e('M0 300 C26 298 46 304 46 324 C44 346 22 356 0 356'), MAR, 5], [par('M10 308 C22 306 32 310 34 318 C24 314 16 314 10 308'), gris, 6],
    [e('M0 356 L5 357 L5 372 C22 376 40 372 54 360 C44 384 22 388 0 386'), MAR, 4],
  ] };
};
const lobo = () => {
  const az = '#5668b0', cl = '#a8b6e4', sil = e('M0 88 C24 82 46 86 62 78 C80 52 110 26 142 10 C160 36 164 82 154 126 C158 134 162 140 164 148 T204 190 188 198 T228 244 204 246 T236 302 202 294 T220 354 184 336 T188 396 154 372 T148 430 120 402 T104 456 80 430 C60 452 24 474 0 502'), d = { dentro: sil, margen: 11 };
  return { fondo: '#ffab2e', k: .95, y: 2, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, az, 1, d],
    [par('M92 92 C102 68 120 48 138 36 C146 62 146 96 136 126 C124 112 108 100 92 92'), MAR, 2], [pelos([[98, 92, 134, 50, 7, -.15], [114, 102, 142, 74, 6, -.15], [128, 114, 142, 98, 4, -.15]]), cl, 3],
    // melena: capas de mechones que caen hacia atrás
    [par('M150 158 T184 204 170 208 T202 256 180 256 T204 308 176 298 T186 350 158 332 T154 386 130 362 T114 418 96 392 C104 372 120 350 126 330 T150 300 138 286 T160 262 146 246 T162 216 142 206 C148 190 150 174 150 158'), cl, 2, d],
    [pelos([[150, 190, 188, 236, 6, .12], [148, 236, 190, 284, 6, .12], [140, 290, 178, 332, 6, .12], [122, 340, 146, 376, 6, .12]]), MAR, 3],
    // frente y tabique oscuros: una punta desde la nuca hasta la nariz
    [e('M0 100 C40 100 82 118 112 150 C124 168 132 184 136 204 C110 196 84 200 62 214 C50 222 42 232 38 246 C34 266 34 286 36 304 L0 310'), MAR, 3],
    [pelos([[20, 120, 32, 196, 6, -.1], [56, 122, 60, 176, 5, -.12], [88, 138, 84, 176, 5, -.12]]), az, 4],
    // cejas de pelo claro
    [par('M40 218 C44 200 56 188 74 184 T104 168 104 180 T136 178 130 190 C106 188 74 198 52 222'), CRE, 5],
    // cara clara: nace junto al ojo, baja por el hocico y se abre en la mejilla
    [par('M40 306 C36 280 40 258 54 246 C78 256 106 246 130 218 T150 242 134 252 T150 284 126 286 T132 324 106 316 C98 332 90 344 80 354 C66 362 40 364 20 362 C34 348 46 330 40 306'), CRE, 4],
    [pelos([[104, 262, 78, 318, 6, .15], [122, 270, 98, 312, 5, .15]]), az, 5],
    [par('M44 236 C60 232 88 214 122 202 C118 226 96 242 70 242 C58 242 50 240 44 236'), MAR, 6], [par('M62 232 C76 226 92 218 108 212 C104 226 90 236 76 236 C70 236 66 234 62 232'), '#ffc62e', 7],
    [e('M0 288 C28 284 54 290 54 310 C52 334 26 346 0 352'), MAR, 6], [par('M12 298 C26 294 38 298 42 306 C30 302 20 304 12 298'), az, 7],
    // gruñido: boca oscura, colmillos y mentón
    [e('M0 350 C26 360 54 356 82 342 C80 380 54 408 0 412'), MAR, 5], [par('M28 362 L50 356 C50 374 46 386 40 396 C34 386 30 374 28 362'), CRE, 6], [e('M0 366 L8 366 L13 376 L19 364 L24 363 L21 376 C14 380 6 380 0 380'), CRE, 6], [e('M0 398 L6 392 L14 399 L22 388 L28 400 C20 406 8 408 0 408'), CRE, 6], [e('M0 420 C22 420 40 412 54 400 C48 424 24 440 0 452'), cl, 4],
  ] };
};
const pato = () => {
  const ve = '#239362', cl = '#45c08a', sil = e('M0 14 C4 32 10 44 18 54 T58 24 50 66 C92 74 126 108 138 152 C146 184 144 212 136 236 T160 276 140 276 T158 324 130 316 T144 368 112 352 T118 412 84 386 T74 450 44 418 C30 438 12 456 0 480'), d = { dentro: sil, margen: 11 };
  return { fondo: '#7a4be0', k: 1, y: 8, capas: [
    [sil, MAR, 0, { base: 1 }], [sil, ve, 1, d],
    // collar blanco y pecho, con borde de plumas
    [e('M0 372 L60 340 L96 322 T126 330 124 312 L170 300 L170 520 L0 520'), CRE, 2, d], [e('M0 436 L16 418 L34 426 L56 402 L70 410 L96 384 L180 430 L180 520 L0 520'), '#8a4a28', 3, d],
    // coronilla clara en plumas
    [e('M0 40 C8 66 24 78 46 84 C84 92 112 120 124 158 T112 190 104 164 T84 184 78 158 T56 180 52 156 T24 184 22 160 L0 196'), cl, 2, d],
    // ceja pesada y mirada
    [par('M26 222 C50 206 92 190 134 184 C138 216 120 246 88 252 C62 254 40 242 26 222'), MAR, 3], [par('M48 226 C74 224 98 214 122 204 C120 228 104 242 84 242 C68 242 56 236 48 226'), CRE, 4], [par('M76 223 L102 213 C106 228 98 238 88 238 C80 236 76 230 76 223'), MAR, 5], [par('M34 208 C60 192 92 180 126 172 C104 176 62 178 34 208'), cl, 4],
    // pico: nace entre los ojos, se abre y termina ancho
    [e('M0 318 L84 318 C88 352 50 378 0 380'), '#c9501a', 4, { borde: 1 }], [e('M0 338 C26 338 52 334 70 326 C58 352 30 358 0 358'), MAR, 5],
    [e('M0 196 C18 208 28 232 42 252 C66 282 128 272 150 298 C156 324 108 342 72 334 C46 328 22 322 0 330'), '#ffab2e', 6, { borde: 1 }], [par('M30 238 C44 276 92 286 140 296 C104 304 50 300 30 238'), '#ffd070', 7], [par('M16 262 C24 264 28 272 28 284 C20 280 16 272 16 262'), MAR, 8], [par('M150 302 C146 322 106 336 72 330 C46 324 22 318 2 326 L2 314 C26 306 50 312 74 316 C104 318 134 312 150 302'), '#e8821c', 7],
  ] };
};
export const DIBUJOS = { mapache, lobo, pato };
