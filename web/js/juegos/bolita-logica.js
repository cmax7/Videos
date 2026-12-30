// Reglas del juego de la bolita. Sin pantalla ni sonido, para poder probarlas solas.

const TRAMOS = [
  { nombre: 'Normal', barras: 1 },
  { nombre: 'Difícil', barras: 2 },
  { nombre: 'Extremo', barras: 3 },
];

// Los primeros niveles se eligen a mano: cada uno presenta una sola cosa nueva.
const NIVELES = [
  { filas: 2, movs: 7, ms: 560, juntos: 1, tramo: 0 },
  { filas: 2, movs: 11, ms: 430, juntos: 1, tramo: 0 },
  { filas: 3, movs: 11, ms: 450, juntos: 1, tramo: 0, aviso: '¡Llegan más vasos!' },
  { filas: 3, movs: 12, ms: 430, juntos: 1, tramo: 1, giros: 1, aviso: '¡El tablero GIRA!' },
  { filas: 3, movs: 14, ms: 430, juntos: 2, tramo: 1, aviso: '¡De dos en dos!' },
  { filas: 3, movs: 13, ms: 430, juntos: 1, tramo: 1, apagon: true },
  { filas: 4, movs: 15, ms: 410, juntos: 2, tramo: 1, aviso: '¡Llegan más vasos!' },
  { filas: 4, movs: 15, ms: 390, juntos: 2, tramo: 2, giros: 1, aviso: '¡El tablero GIRA!' },
  { filas: 4, movs: 16, ms: 380, juntos: 2, tramo: 2, giros: 1, apagon: true },
];

export function nivel(n) {
  let c = NIVELES[n - 1];
  if (!c) {
    // Del 10 en adelante no hay final: más rápido y más largo, hasta un tope humano.
    const extra = n - NIVELES.length;
    c = {
      filas: extra % 3 === 1 ? 3 : 4,
      movs: Math.min(16 + extra, 30),
      ms: Math.max(370 - extra * 10, 230),
      juntos: 2 + (extra > 4 ? 1 : 0),
      tramo: 2,
      giros: 1 + (extra > 3 ? 1 : 0),
      apagon: extra % 2 === 0,
    };
  }
  return { n, cols: 3, giros: 0, apagon: false, aviso: '', ...c, ...TRAMOS[c.tramo] };
}

const elegir = (lista, azar) => lista[Math.floor(azar() * lista.length)];

export function vecinos(casilla, cols, filas) {
  const x = casilla % cols, y = Math.floor(casilla / cols), r = [];
  if (x > 0) r.push(casilla - 1);
  if (x < cols - 1) r.push(casilla + 1);
  if (y > 0) r.push(casilla - cols);
  if (y < filas - 1) r.push(casilla + cols);
  return r;
}

// Devuelve dónde empieza cada vaso, cuál tapa la bolita y todos los movimientos.
// Hay una casilla vacía. Un vaso se desliza a ella, o dos vasos vecinos se cruzan.
export function generar(cfg, azar = Math.random) {
  const { cols, filas, movs, juntos, giros, apagon } = cfg;
  const total = cols * filas;
  const vacia = Math.floor(azar() * total);
  const en = []; // en[casilla] = vaso, o -1
  for (let i = 0, v = 0; i < total; i++) en[i] = i === vacia ? -1 : v++;
  const inicio = en.slice();
  const bola = Math.floor(azar() * (total - 1));
  const pasos = [];
  const cuandoGira = new Set();
  for (let g = 1; g <= giros; g++) cuandoGira.add(Math.round((movs * g) / (giros + 1)));
  let previo = '';

  for (let m = 0; m < movs; m++) {
    const usadas = new Set(), movimientos = [];
    for (let j = 0; j < juntos; j++) {
      const opciones = [];
      for (let a = 0; a < total; a++) for (const b of vecinos(a, cols, filas)) {
        if (b < a || usadas.has(a) || usadas.has(b)) continue;
        opciones.push([a, b]);
      }
      const frescas = opciones.filter(o => o.join() !== previo); // no deshacer lo recién hecho
      const conBola = frescas.filter(([a, b]) => en[a] === bola || en[b] === bola);
      const lista = conBola.length && azar() < 0.55 ? conBola : frescas;
      if (!lista.length) break;
      const [a, b] = elegir(lista, azar);
      usadas.add(a).add(b);
      if (j === 0) previo = [a, b].join();
      const cruce = en[a] >= 0 && en[b] >= 0;
      if (en[a] >= 0) movimientos.push({ vaso: en[a], de: a, a: b, cruce });
      if (en[b] >= 0) movimientos.push({ vaso: en[b], de: b, a, cruce });
      [en[a], en[b]] = [en[b], en[a]];
    }
    pasos.push({
      movimientos,
      // Un tablero cuadrado puede girar un cuarto; uno alargado, media vuelta.
      giro: cuandoGira.has(m) ? (cols === filas ? elegir([-1, 1, 2], azar) : elegir([-2, 2], azar)) : 0,
      apagon: apagon && m === Math.floor(movs * 0.35),
    });
  }
  return { inicio, bola, pasos, final: en.slice() };
}
