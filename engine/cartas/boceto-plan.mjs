// Coreografia de la muestra: 6 cartas (2 filas de 3). Cada cambio intercambia dos lugares.
export const LUG = [0, 1, 2, 3, 4, 5].map(i => [(i % 3 - 1) * 2.55, (i < 3 ? -1.35 : 1.85)]), AS = 1;
let s = 23; const R = () => (s = s * 16807 % 2147483647) / 2147483647, baraja = () => { const q = [0, 1, 2, 3, 4, 5]; for (let i = 5; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } return q; };
export function plan() {
  const C = [], at = [0, 1, 2, 3, 4, 5]; let prev = [];
  const cambio = (t, d, a, b, par) => { C.push({ t, d, a, b, ca: at[a], cb: at[b], par, mio: at[a] === AS || at[b] === AS }); };
  const aplica = L => L.forEach(([a, b]) => { [at[a], at[b]] = [at[b], at[a]]; });
  const elige = (n, quiero) => { for (let k = 0; k < 400; k++) { const q = baraja(), L = []; for (let i = 0; i < n; i++) L.push([q[2 * i], q[2 * i + 1]].sort((x, y) => LUG[x][0] - LUG[y][0] || x - y)); if (L.some(e => Math.abs(LUG[e[0]][0] - LUG[e[1]][0]) > 3 && LUG[e[0]][1] !== LUG[e[1]][1])) continue; if (L.map(String).some(x => prev.includes(x))) continue; const m = L.some(e => e.some(i => at[i] === AS)); if (quiero && !m) continue; return L; } };
  let t = .35; const tramo = (fin, d, g, n, pQ) => { while (t + d <= fin + 1e-6) { const L = elige(n, R() < pQ); L.forEach(([a, b], i) => cambio(t, d, a, b, i)); aplica(L); prev = L.map(String); t += d + g; } };
  tramo(3.1, .66, .22, 1, 1); t = 4.3; tramo(6.9, .5, .16, 1, .75); t = 7.1; tramo(9.4, .33, .11, 1, .7); t = 10.4; tramo(14.3, .5, .15, 3, 1);
  return { dur: 20, C, tapa: 3.25, ya: 3.95, niveles: [[0, 1], [6.95, 2], [9.5, 3]], evento: 9.5, alto: 14.4, pregunta: 14.8, respuesta: 17, final: at.slice(), num: at.indexOf(AS) + 1 };
}
