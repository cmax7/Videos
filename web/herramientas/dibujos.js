// Los dibujos de los personajes, en un lienzo de 512 con el centro en x=256. Cada capa es [trazo, color, altura, opciones].
// `e` son puntos de la mitad derecha (x desde el centro) que se reflejan: así la cara es una sola figura continua y no piezas sueltas.
export const MAR = '#161a3f', CRE = '#f8f0e4', NAR = '#ff5a26';
const C = 256, n = v => +v.toFixed(1);
// Mitad derecha como lista de tramos: ['M',x,y] ['L',x,y] ['C',x1,y1,x2,y2,x,y]. Devuelve la figura completa, cerrada y simétrica.
export function e(t) {
  const q = t.trim().split(/\s*(?=[MLC])/).map(s => [s[0], ...s.slice(1).trim().split(/[\s,]+/).map(Number)]), d = []; let p = [0, 0]; const pts = [];
  for (const [c, ...v] of q) { const f = v.slice(-2); d.push(c + v.map((a, i) => n(i % 2 ? a : C + a)).join(' ')); pts.push([c, p, v, f]); p = f; }
  for (const [c, ini, v] of pts.slice(1).reverse()) { const [x, y] = ini; d.push(c === 'L' ? `L${n(C - x)} ${y}` : `C${n(C - v[2])} ${v[3]} ${n(C - v[0])} ${v[1]} ${n(C - x)} ${y}`); }
  return d.join(' ') + 'Z';
}
// La misma mitad puesta a cada lado, como dos figuras.
export const par = t => { const v = (s) => t.replace(/(-?[\d.]+)[\s,]+(-?[\d.]+)/g, (_, a, b) => `${n(C + s * a)} ${b}`); return [v(1), v(-1)]; };

const mapache = () => {
  const g1 = '#8f93ad', g2 = '#5d617f', [o1, o2] = par('M46 226 L114 208 C122 232 104 250 80 250 C60 250 48 240 46 226Z'), cola = 'M330 520 C420 520 486 470 484 392 C482 330 452 290 424 296 C392 304 404 352 404 388 C404 430 372 452 318 452 Z';
  return { fondo: '#16a59b', capas: [
    // cola anillada, detrás
    [cola, g1, 0, { borde: 1 }],
    ['M380 346 C420 358 460 350 500 326 L504 372 C460 396 420 396 380 384 Z M376 420 C410 424 450 440 486 462 L440 506 C420 486 392 468 360 460 Z M396 300 C410 270 450 270 474 322 C450 332 420 330 396 312 Z', MAR, 1, { dentro: cola }],
    // cuerpo
    [e('M0 330 L86 340 C140 356 172 410 182 530 L0 530'), g1, 2, { borde: 1 }], [e('M0 360 L60 366 C84 410 92 460 92 530 L0 530'), CRE, 3],
    [e('M0 352 L96 342 L112 372 C80 398 48 412 34 418 L0 462'), NAR, 4, { borde: 1 }], [e('M0 398 L30 400 L0 444'), '#d83d0c', 5],
    // cabeza: una sola silueta con orejas, mejillas y mandíbula
    [e('M0 92 C26 88 48 86 66 90 C78 54 108 26 136 34 C166 44 168 96 152 138 C172 168 192 204 226 256 L196 258 L206 294 L168 290 L166 322 L122 318 C92 352 44 374 0 376'), g1, 6, { borde: 1 }],
    ...par('M84 96 C96 66 116 48 132 54 C150 62 152 96 142 126 C126 112 106 102 84 96Z').map(d => [d, CRE, 7]), ...par('M100 100 C108 80 120 68 130 74 C140 84 140 102 134 118 C124 110 112 104 100 100Z').map(d => [d, MAR, 8]),
    // blanco: ceja, mejilla y hocico son la misma mancha
    [e('M0 226 L14 196 C22 156 54 132 92 138 C134 146 164 190 200 244 L176 246 L184 278 L150 276 L148 304 L112 302 C86 334 42 354 0 356'), CRE, 7],
    // franja de la frente a la nariz
    [e('M0 100 L22 108 C26 140 14 168 12 196 C10 220 18 236 22 252 L0 262'), g2, 8],
    // antifaz: nace en el tabique, rodea el ojo y cae por la mejilla
    ...par('M14 226 C14 186 44 162 84 166 C122 172 148 208 176 258 C150 272 112 276 84 268 C50 260 22 248 14 226Z').map(d => [d, MAR, 9]),
    [o1, CRE, 10], [o2, CRE, 10], ['M330 228 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0Z', MAR, 11, { dentro: o1 }], ['M170 228 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0Z', MAR, 11, { dentro: o2 }], ['M347 222 a4.500 4.500 0 1 0 9 0 a4.500 4.500 0 1 0 -9 0Z M187 222 a4.500 4.500 0 1 0 9 0 a4.500 4.500 0 1 0 -9 0Z', CRE, 12],
    ['M298 198 Q330 176 372 184', g2, 10, { linea: 6 }], ['M214 206 Q178 188 140 196', g2, 10, { linea: 6 }],
    [e('M0 246 C22 242 38 250 38 264 C36 282 16 292 0 296'), MAR, 10], ['M256 292 L256 308 M256 308 C244 324 224 326 206 318 M256 308 C276 332 316 326 332 290', MAR, 8, { linea: 6 }],
  ] };
};
const lobo = () => {
  const a1 = '#8ea0cf', a2 = '#4a5a96', a3 = '#2e3a70';
  return { fondo: '#ffab2e', k: .93, y: 20, capas: [
    [e('M0 330 L120 300 C170 350 206 430 214 530 L0 530'), a3, 0, { borde: 1 }], [e('M0 360 L96 340 L120 392 L92 390 L104 440 L72 434 L74 490 L40 478 L0 530'), a1, 1],
    // cabeza con melena: las puntas siguen la dirección del pelo
    [e('M0 112 L34 104 L50 90 L104 14 C124 46 138 92 142 140 C152 168 176 198 218 232 L184 236 C196 262 210 284 232 304 L190 302 C194 326 200 346 212 368 L168 354 C160 376 150 392 132 410 L110 384 C80 404 40 414 0 416'), a2, 2, { borde: 1 }],
    ...par('M70 98 L102 42 C114 68 122 100 124 132 C108 116 90 106 70 98Z').map(d => [d, a3, 3]),
    // cara clara: sale del hocico, pasa bajo el ojo y se abre en la mejilla
    [e('M0 300 L30 292 C34 262 46 246 66 240 L124 212 C140 226 160 238 184 246 L156 250 C164 272 176 288 192 300 L160 298 C162 320 164 334 172 348 L138 340 C126 362 110 372 92 374 C64 392 30 400 0 402'), CRE, 3],
    // mejilla en sombra: marca dónde empieza el hocico
    ...par('M70 246 L126 220 C138 232 150 242 166 248 L140 250 C148 274 156 288 168 296 L140 294 C140 314 142 326 146 336 L120 330 C112 346 102 354 88 358 C92 320 86 276 70 246Z').map(d => [d, a1, 4]),
    // frente y tabique: una sola punta que baja hasta la nariz
    [e('M0 112 C14 130 28 150 34 174 C36 206 32 240 28 300 L0 306'), a3, 4],
    ...par('M44 196 L62 168 C84 166 104 174 118 190 C94 188 68 198 50 214Z').map(d => [d, CRE, 5]), // mancha sobre el ojo
    ...par('M34 250 L46 224 C66 206 96 196 126 196 C116 224 84 240 58 242Z').map(d => [d, MAR, 5]), ...par('M56 232 C70 216 92 206 112 204 C104 222 80 234 56 232Z').map(d => [d, '#ffc62e', 6]), ...par('M78 212 C90 206 98 206 100 206 C100 220 90 228 80 228 C76 222 76 216 78 212Z').map(d => [d, MAR, 7]),
    [e('M0 292 C20 288 40 290 42 304 C40 322 18 334 0 338'), MAR, 6], ['M256 336 L256 356 M256 356 C236 368 208 368 172 350 M256 356 C276 368 304 368 340 350', MAR, 5, { linea: 6.5 }], ['M290 364 L308 363 L301 384 Z', '#ffffff', 6, { borde: .45 }], ['M336 178 L350 256', '#f3a796', 7.1, { linea: 4 }],
  ] };
};
const pato = () => {
  const v1 = '#239362', v2 = '#17694a', v3 = '#35ab78';
  return { fondo: '#7a4be0', k: .97, y: 8, capas: [
    [e('M0 400 L70 404 C140 412 190 450 202 530 L0 530'), '#7a4630', 0, { borde: 1 }], [e('M0 420 L40 424 C72 450 84 490 86 530 L0 530'), '#5b3120', 1],
    // cabeza y cuello: una sola forma, más ancha en las mejillas
    ['M244 86 C226 60 236 28 276 14 C270 34 276 42 284 48 C300 34 326 32 346 42 C320 52 310 66 304 88 C356 104 388 150 388 208 C388 262 364 292 344 318 C336 340 336 360 338 384 L174 384 C176 360 176 340 168 318 C148 292 124 262 124 208 C124 146 172 96 244 86 Z', v1, 2, { borde: 1 }],
    [e('M0 104 C70 104 114 146 120 200 C96 170 60 172 30 196 L0 226'), v3, 3], [e('M0 378 C40 378 70 372 88 364 C94 378 96 392 96 404 C66 416 30 420 0 420'), CRE, 4, { borde: 1 }],
    ...par('M34 214 C40 180 84 168 116 192 C120 222 100 244 72 246 C48 246 32 234 34 214Z').map(d => [d, CRE, 4, { borde: .5 }]), ['M322 220 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0Z M176 220 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0Z', MAR, 5],
    ...par('M28 212 C36 166 92 152 126 190 L122 212 C96 204 62 204 28 212Z').map(d => [d, v2, 6, { borde: .5 }]), // párpados pesados
    [e('M0 332 L66 314 C70 346 40 372 0 372'), '#d2601a', 5, { borde: 1 }],
    [e('M0 220 C26 220 38 242 54 262 C76 286 118 286 130 304 C132 326 92 336 62 330 C40 324 20 326 0 330'), '#ffb02e', 7, { borde: 1 }], [e('M0 300 C40 296 80 312 122 296 C132 322 92 336 62 330 C40 324 20 326 0 330'), '#f0951c', 7.4],
    ['M232 262 L226 276 M280 262 L286 276', MAR, 9, { linea: 6 }],
  ] };
};
export const DIBUJOS = { mapache, lobo, pato };
