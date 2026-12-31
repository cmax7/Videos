// La red de cañerías y el agua. Todo se calcula aquí, sin pantalla: qué vaso se llena primero y a qué hora.
// Medidas: la red mide 10 de ancho; las bocas de los vasos de abajo están en y = BOCA.
import { entero, elegir, barajar } from '../base/azar.js';
export const BOCA = 10.2, LLENA = 9, SALE = .16; // LLENA: cuánta agua cabe, medida en largo de cañería. SALE: altura de la salida lateral
export const nivelAgua = n => ({ vasos: n < 2 ? 2 : n < 4 ? 3 : n < 7 ? 4 : 5, llegan: n < 3 ? 1 : n < 7 ? 2 : 3, curvas: n >= 3, salida: n >= 4, cruce: n >= 6, rondas: n < 4 ? 3 : n < 8 ? 4 : 5, ms: Math.max(10500 - n * 500, 5000) });

// Un recorrido con codos redondos: puntos cada .12 y su largo acumulado.
export function curva(p, r = .5) {
  const P = [p[0].slice()], recta = (a, b) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .12)); for (let i = 1; i <= n; i++) P.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
  for (let i = 1; i < p.length; i++) {
    const a = P.at(-1), q = p[i]; if (i === p.length - 1) { recta(a, q); break; }
    const s = p[i + 1], u = [Math.sign(q[0] - p[i - 1][0]), Math.sign(q[1] - p[i - 1][1])], w = [Math.sign(s[0] - q[0]), Math.sign(s[1] - q[1])], c = [q[0] - u[0] * r, q[1] - u[1] * r]; recta(a, c);
    for (let k = 1; k <= 8; k++) { const g = k / 8 * Math.PI / 2; P.push([c[0] + r * (Math.sin(g) * u[0] + (1 - Math.cos(g)) * w[0]), c[1] + r * (Math.sin(g) * u[1] + (1 - Math.cos(g)) * w[1])]); }
  }
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { p, P, L, largo: L.at(-1) };
}
const limpia = p => p.filter((q, i) => !i || Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > .02).filter((q, i, l) => !i || i === l.length - 1 || !((l[i - 1][0] === q[0] && q[0] === l[i + 1][0]) || (l[i - 1][1] === q[1] && q[1] === l[i + 1][1])));

function intento(cfg, azar) {
  const k = cfg.vasos, col = 10 / k, X = Array.from({ length: k }, (_, i) => +((i + .5) * col).toFixed(3)), ancho = Math.min(2.5, col * .74), alto = ancho * 1.2, d = Math.min(1.1, (col - 1) / 2);
  const vasos = X.map(x => ({ x, y: BOCA, ancho, alto })), tubos = [];
  // Un vaso con salida lateral le pasa el agua a su vecino, que no tiene cañería propia.
  let desde = -1, hacia = -1; if (cfg.salida && azar() < .75) { desde = entero(azar, 0, k - 1); hacia = desde === 0 ? 1 : desde === k - 1 ? k - 2 : desde + (azar() < .5 ? 1 : -1); }
  const hojas = X.map((_, i) => i).filter(i => i !== hacia), bajadas = [];
  let mala = false; const parte = (l, x, y, de) => { // se divide en dos hasta que cada rama lleva a un vaso
    if (l.length === 1) { bajadas.push({ i: l[0], x, y, de }); return; }
    const c = Math.max(1, Math.min(l.length - 1, Math.round(l.length / 2 + (azar() - .5) * 1.4))), lados = [l.slice(0, c), l.slice(c)];
    lados.forEach((m, z) => {
      // una rama a cada lado: nunca las dos hacia el mismo
      const op = m.map(i => X[i]).filter(v => (z ? v >= x - .01 : v <= x + .01)); if (!op.length) { mala = true; return; }
      const X2 = elegir(azar, op), hondo = y + 1.95;
      if (m.length === 1) bajadas.push({ i: m[0], x: X2, y, de, inicio: [x, y] });
      else { const t = { de, ...curva(limpia([[x, y], [X2, y], [X2, hondo]])) }; tubos.push(t); parte(m, X2, hondo, tubos.length - 1); }
    });
  };
  const centro = hojas.length === 1 ? X[hojas[0]] : X[elegir(azar, hojas.slice(0, -1))] + (azar() < .5 ? col / 2 : 0), fuente = Math.max(1.6, Math.min(8.4, centro));
  tubos.push({ de: null, ...curva([[fuente, 0], [fuente, 1.25]]) }); parte(hojas, fuente, 1.25, 0); if (mala) return null;
  // Cruce: dos bajadas vecinas intercambian sus vasos y una pasa por encima de la otra.
  const cambia = {}; if (cfg.cruce && azar() < .8) { const op = bajadas.filter(b => b.i !== desde && b.i + 1 !== desde && bajadas.some(o => o.i === b.i + 1) && Math.max(b.y, bajadas.find(o => o.i === b.i + 1).y) < 6.4).map(b => b.i); if (op.length) { const a = elegir(azar, op); cambia[a] = a + 1; cambia[a + 1] = a; } }
  for (const b of bajadas) {
    const x = X[b.i], a = b.inicio || [b.x, b.y], p = [a, [x, b.y]], destino = b.i in cambia ? cambia[b.i] : b.i; let encima = null;
    if (b.i === desde) { vasos[b.i].y = Math.max(5.2, b.y + 1.9); vasos[b.i].alta = true; p.push([x, vasos[b.i].y - .35]); }
    else if (b.i in cambia) {
      const base = Math.max(b.y, bajadas.find(o => o.i === destino).y) + .5, xm = (X[b.i] + X[destino]) / 2;
      if (destino > b.i) p.push([x, base + 1.75], [X[destino], base + 1.75]); else { p.push([x, base + .55], [xm, base + .55], [xm, base + 2.95], [X[destino], base + 2.95]); encima = [xm, base + 1.75]; }
      p.push([X[destino], BOCA - .35]);
    } else {
      if (cfg.curvas && d > .98) { // en los angostos el rodeo no cabe y se ve apretado
        let y = b.y + 1.15 + azar() * .4; const s = azar() < .5 ? -1 : 1, veces = Math.floor((BOCA - .7 - y) / 2.7), n = entero(azar, 0, Math.min(2, veces)); for (let z = 0; z < n; z++) { p.push([x, y], [x + s * d, y], [x + s * d, y + 1.35], [x, y + 1.35]); y += 2.7; } }
      p.push([x, BOCA - .35]);
    }
    tubos.push({ de: b.de, a: destino, encima, ...curva(limpia(p)) });
  }
  if (desde >= 0) { const v = vasos[desde], s = Math.sign(X[hacia] - X[desde]), y = v.y + v.alto - .52; tubos.push({ sale: desde, a: hacia, ...curva([[v.x + s * v.ancho * .40, y], [X[hacia], y], [X[hacia], BOCA - .35]]) }); }
  // Tapones: van en un tramo recto y despejado de la cañería que solo sirve a ese vaso.
  const finales = tubos.filter(t => t.a !== undefined && t.sale === undefined), sal = tubos.find(t => t.sale !== undefined), abiertos = Math.min(cfg.llegan, finales.length);
  const tapar = t => { const l = []; t.P.forEach(([x, y], j) => { const s = t.L[j]; if (s < .95 || s > t.largo - .75) return; const recto = m => Math.abs(t.P[m]?.[0] - x) < .01 || Math.abs(t.P[m]?.[1] - y) < .01; if (!recto(j - 5) || !recto(j + 5)) return; if (tubos.some(o => o !== t && o.P.some(q => Math.hypot(q[0] - x, q[1] - y) < .95))) return; l.push(s); }); if (!l.length) return false; t.tapon = elegir(azar, l); return true; };
  for (const t of barajar(azar, finales).slice(abiertos)) if (!tapar(t)) return null;
  if (sal && azar() < .5 && !tapar(sal)) return null;
  // El agua: a qué hora entra a cada cañería y a qué hora llena cada vaso.
  vasos.forEach(v => { v.llega = v.lleno = Infinity; });
  const ini = t => t.ini ??= t.de === null ? 0 : t.sale !== undefined ? vasos[t.sale].llega + SALE * LLENA : ini(tubos[t.de]) + tubos[t.de].largo;
  for (const t of [...tubos.filter(t => t.sale === undefined), ...(sal ? [sal] : [])]) { ini(t); if (t.a === undefined || t.tapon) continue; const v = vasos[t.a]; v.llega = t.ini + t.largo + .5; v.sale = !!(sal && sal.sale === t.a && !sal.tapon); v.lleno = v.sale ? Infinity : v.llega + LLENA; }
  const orden = vasos.map((v, i) => i).filter(i => vasos[i].lleno < Infinity).sort((a, b) => vasos[a].lleno - vasos[b].lleno);
  if (!orden.length || cfg.dos && orden.length < 2) return null;
  for (let i = 0; i + 1 < orden.length; i++) if (vasos[orden[i + 1]].lleno - vasos[orden[i]].lleno < 2.4) return null; // nunca parejos
  return { vasos, tubos, fuente, orden, gana: orden[0], cruza: tubos.some(t => t.encima), sal: sal ? tubos.indexOf(sal) : -1 };
}
export function red(cfg, azar, antes = -1) {
  let ultima = null;
  for (let i = 0; i < 400; i++) { const r = intento(cfg, azar); if (!r) continue; ultima = r; const cerca = r.vasos.map((v, k) => k).sort((a, b) => Math.abs(r.vasos[a].x - r.fuente) - Math.abs(r.vasos[b].x - r.fuente))[0]; if (r.gana === antes && azar() < .7 || r.gana === cerca && azar() < .6) continue; return r; } // casi nunca gana el más cercano ni dos veces seguidas el mismo
  return ultima || red({ ...cfg, cruce: false, salida: false }, azar);
}
export const porque = (r, i) => (r.vasos[i].sale ? 'sale' : r.vasos[i].lleno === Infinity ? 'tapado' : 'despues');
