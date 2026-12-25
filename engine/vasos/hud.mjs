// Dibujo 2D compartido: textos, burbujas y llamados a la accion (con el logo animado).
export const lerp = (a, b, u) => a + (b - a) * u, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
export const back = u => { u = cl(u); const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
export const hud = document.createElement('canvas'); hud.width = 1080; hud.height = 1920; export const h = hud.getContext('2d');
export const rr = (x, y, w, hh, r) => { h.beginPath(); h.roundRect(x, y, w, hh, r); };
export function txt(s, x, y, size, col = '#fff', o = {}) {
  h.save(); h.translate(x, y); h.scale(o.k ?? 1, o.k ?? 1); h.globalAlpha = o.a ?? 1; h.font = `${size}px Russo`; h.textBaseline = 'middle'; h.lineJoin = 'round'; h.textAlign = 'left';
  const parts = Array.isArray(s) ? s : [[s, col]], tot = parts.reduce((a, p) => a + h.measureText(p[0]).width, 0), fit = Math.min(1, 940 / tot); h.scale(fit, fit);
  h.strokeStyle = '#0a0618'; h.lineWidth = size * .24; let q = -tot / 2; for (const p of parts) { h.strokeText(p[0], q, size * .05); q += h.measureText(p[0]).width; }
  q = -tot / 2; for (const p of parts) { h.fillStyle = p[1] || col; h.fillText(p[0], q, 0); q += h.measureText(p[0]).width; } h.restore();
}
export const pop = (t, a, b) => t < a || t > b ? null : { k: back((t - a) / .22), a: cl((b - t) / .12) };

// logo: pista de tres lineas en forma de N y bolita (mismas medidas que la imagen oficial, lienzo de 1932)
const R = 175, C1 = [645, 683], C2 = [1287, 1281], dx = C2[0] - C1[0], dy = C2[1] - C1[1], AN = Math.atan2(dy, dx) + Math.asin(2 * R / Math.hypot(dx, dy)), nx = Math.sin(AN), ny = -Math.cos(AN);
const PTS = []; { const seg = (a, b, n) => { for (let i = 0; i < n; i++) PTS.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); }, arco = (c, a, b, n) => { for (let i = 0; i < n; i++) { const w = a + (b - a) * i / n; PTS.push([c[0] + R * Math.cos(w), c[1] + R * Math.sin(w)]); } };
  const p1 = [C1[0] + R * nx, C1[1] + R * ny], p2 = [C2[0] - R * nx, C2[1] - R * ny], a1 = Math.atan2(ny, nx), a2 = Math.atan2(-ny, -nx); seg([470, 1588], [470, 683], 40); arco(C1, -Math.PI, a1, 40); seg(p1, p2, 40); arco(C2, a2 > 0 ? a2 : a2 + 2 * Math.PI, 0, 40); seg([1462, 1281], [1462, 560], 40); PTS.push([1462, 560]); }
const LARGO = [0]; for (let i = 1; i < PTS.length; i++) LARGO.push(LARGO[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
export function logo(x, y, r, u, a = 1) { // u: 0 vacio .. 1 completo
  const fin = LARGO.at(-1), s = sm(u / .8) * fin, k = 2 * r / 1932; h.save(); h.globalAlpha = a; h.translate(x, y); h.beginPath(); h.arc(0, 0, r, 0, 7); h.fillStyle = '#12152b'; h.shadowColor = 'rgba(0,0,0,.5)'; h.shadowBlur = 24; h.fill(); h.shadowBlur = 0; h.lineWidth = 5; h.strokeStyle = 'rgba(246,243,236,.9)'; h.stroke(); h.scale(k, k); h.translate(-966, -966);
  let i = 1; while (i < PTS.length - 1 && LARGO[i] < s) i++; const f = cl((s - LARGO[i - 1]) / (LARGO[i] - LARGO[i - 1])), p = [PTS[i - 1][0] + (PTS[i][0] - PTS[i - 1][0]) * f, PTS[i - 1][1] + (PTS[i][1] - PTS[i - 1][1]) * f];
  if (s > 1) for (const [w, c] of [[258, '#f6f3ec'], [119, '#12152b'], [70, '#f6f3ec']]) { h.strokeStyle = c; h.lineWidth = w; h.lineCap = 'butt'; h.lineJoin = 'round'; h.beginPath(); h.moveTo(...PTS[0]); for (let q = 1; q < i; q++) h.lineTo(...PTS[q]); h.lineTo(...p); h.stroke(); }
  const v = cl((u - .8) / .2), by = u < .8 ? p[1] - (i > 160 ? 130 * cl((i - 160) / 40) : 0) : 430 - 190 * Math.sin(Math.PI * v) * (1 - v * .3); h.fillStyle = '#ff5b35'; h.beginPath(); h.arc(p[0], by, 87 + 45 * (1 - sm(u / .8)), 0, 7); h.fill(); h.restore();
}
export function llamado(que, u, a, texto) {
  if (que === 'comentar' || que === 'escribir') return comentario(u, a, texto);
  h.save(); h.translate(540, 655); h.globalAlpha = a;
  if (que === 'compartir') {
    const k = back((u - .12) / .28), g = 1 + .07 * Math.max(0, Math.sin((u - .5) * 9)) * (u > .5); if (u < .12) { h.restore(); return; }
    for (let i = 0; i < 2; i++) { const w = ((u - .35 - i * .45) / .9); if (w > 0 && w < 1) { h.globalAlpha = a * (1 - w) * .7; h.strokeStyle = '#fff'; h.lineWidth = 8; h.beginPath(); h.arc(0, 0, 96 + 95 * w, 0, 7); h.stroke(); } } h.globalAlpha = a;
    h.scale(k * g, k * g); h.fillStyle = '#fff'; h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 30; h.beginPath(); h.arc(0, 0, 96, 0, 7); h.fill(); h.shadowBlur = 0;
    h.translate(5 * Math.sin(u * 9), 0); h.fillStyle = '#1f7bff'; h.beginPath(); h.moveTo(62, -8); h.lineTo(8, -54); h.lineTo(8, -27); h.bezierCurveTo(-34, -24, -56, 4, -58, 46); h.bezierCurveTo(-42, 22, -20, 13, 8, 12); h.lineTo(8, 38); h.closePath(); h.fill(); h.lineJoin = 'round'; h.lineWidth = 7; h.strokeStyle = '#1f7bff'; h.stroke();
  } else {
    const k = back((u - .1) / .28), tap = .86, ya = u > tap, ap = 1 - .1 * Math.exp(-(((u - tap) / .07) ** 2)) + (ya ? .1 * Math.exp(-(u - tap) * 7) * Math.sin((u - tap) * 24) : 0); if (u < .1) { h.restore(); return; }
    h.save(); h.scale(k, k); logo(-262, 0, 104, cl((u - .15) / .95), a); h.restore(); h.translate(95, 0);
    if (ya) { const w = (u - tap) / .55; if (w < 1) { h.globalAlpha = a * (1 - w); h.strokeStyle = '#ffd23a'; h.lineWidth = 9; for (let i = 0; i < 14; i++) { const g = i / 14 * 6.283, q = 1 - (1 - w) ** 3, ex = Math.cos(g), ey = Math.sin(g); h.beginPath(); h.moveTo(ex * (235 + 60 * q), ey * (70 + 60 * q)); h.lineTo(ex * (255 + 110 * q), ey * (85 + 105 * q)); h.stroke(); } h.globalAlpha = a; } }
    h.save(); h.scale(k * ap, k * ap); const an = ya ? 490 : 400; h.fillStyle = ya ? '#f4f4fa' : '#ff2440'; h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 30; h.beginPath(); h.roundRect(-an / 2, -66, an, 132, 66); h.fill(); h.shadowBlur = 0;
    h.font = '62px Russo'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillStyle = ya ? '#120c24' : '#fff'; h.fillText(ya ? 'SIGUIENDO' : 'SEGUIR', ya ? -34 : 0, 5);
    if (ya) { const v = cl((u - tap - .05) / .2); h.strokeStyle = '#12b76a'; h.lineWidth = 13; h.lineCap = h.lineJoin = 'round'; h.beginPath(); h.moveTo(168, 2); h.lineTo(168 + 16 * Math.min(1, v * 2), 2 + 17 * Math.min(1, v * 2)); if (v > .5) h.lineTo(184 + 28 * (v * 2 - 1), 19 - 38 * (v * 2 - 1)); h.stroke(); } h.restore();
    const e = sm((u - .3) / .45), s = sm((u - 1.15) / .3); h.globalAlpha = a * cl((u - .3) / .15) * (1 - s); h.translate(120 + 190 * (1 - e) + 60 * s, 30 + 230 * (1 - e) + 90 * s); const z = 1.5 * (1 - .14 * Math.exp(-(((u - tap) / .07) ** 2))); h.scale(z, z);
    h.fillStyle = '#fff'; h.strokeStyle = '#120c24'; h.lineWidth = 6; h.lineJoin = 'round'; h.beginPath(); h.moveTo(0, 0); h.lineTo(0, 58); h.lineTo(14, 45); h.lineTo(24, 68); h.lineTo(36, 63); h.lineTo(26, 41); h.lineTo(44, 40); h.closePath(); h.stroke(); h.fill();
  }
  h.restore();
}

// burbuja de comentario: con texto se va escribiendo sola y se envia; sin texto, tres puntos que saltan (la persona escribe su numero)
function comentario(u, a, texto) {
  const k = back((u - .12) / .28); if (u < .12) return; h.save(); h.translate(540, 655); h.globalAlpha = a; h.scale(k, k);
  h.font = '56px Russo'; const n = texto ? Math.min(texto.length, Math.floor((u - .55) / 1.05 * texto.length)) : 0, listo = texto && u > 1.72, tw = texto ? h.measureText(texto).width : 150, an = tw + (texto ? 250 : 110), g = listo ? 1 + .1 * Math.exp(-(u - 1.72) * 7) * Math.sin((u - 1.72) * 24) : texto ? 1 : 1 + .05 * Math.max(0, Math.sin(u * 7)); h.scale(g, g);
  if (listo || !texto) for (let i = 0; i < 2; i++) { const w = texto ? (u - 1.72 - i * .2) / .6 : ((u - .3) / 1.1 - i * .5) % 1; if (w > 0 && w < 1) { h.globalAlpha = a * (1 - w) * .6; h.strokeStyle = texto ? '#ffd84a' : '#fff'; h.lineWidth = 7; rr(-an / 2 - 60 * w, -66 - 45 * w, an + 120 * w, 132 + 90 * w, 60 + 40 * w); h.stroke(); } } h.globalAlpha = a;
  h.fillStyle = '#f6f3ec'; h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 30; h.beginPath(); h.roundRect(-an / 2, -66, an, 132, 58); h.moveTo(-an / 2 + 62, 58); h.lineTo(-an / 2 + 44, 104); h.lineTo(-an / 2 + 122, 60); h.closePath(); h.fill(); h.shadowBlur = 0;
  if (!texto) for (let i = 0; i < 3; i++) { h.fillStyle = i === 1 ? '#ff5b35' : '#12152b'; h.beginPath(); h.arc((i - 1) * 58, -20 * Math.max(0, Math.sin(u * 8 - i * .9)), 17, 0, 7); h.fill(); }
  else {
    h.textAlign = 'left'; h.textBaseline = 'middle'; h.fillStyle = '#12152b'; const x = -an / 2 + 56, s = texto.slice(0, Math.max(0, n)); h.fillText(s, x, 4); if (!listo && Math.sin(u * 14) > -.3) { h.fillStyle = '#ff5b35'; h.fillRect(x + h.measureText(s).width + 5, -30, 6, 60); }
    h.translate(an / 2 - 70, 0); h.fillStyle = listo ? '#12b76a' : '#ff5b35'; h.beginPath(); h.arc(0, 0, 46, 0, 7); h.fill(); h.strokeStyle = '#fff'; h.lineWidth = 9; h.lineCap = h.lineJoin = 'round'; h.beginPath(); if (listo) { h.moveTo(-18, 1); h.lineTo(-5, 15); h.lineTo(20, -14); } else { h.moveTo(0, 20); h.lineTo(0, -19); h.moveTo(-17, -3); h.lineTo(0, -20); h.lineTo(17, -3); } h.stroke();
  } h.restore();
}
