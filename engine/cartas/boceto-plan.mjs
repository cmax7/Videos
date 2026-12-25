// Coreografia de la muestra: 6 cartas (2 filas de 3). Cada cambio intercambia dos lugares.
export const LUG = [0, 1, 2, 3, 4, 5].map(i => [(i % 3 - 1) * 2.45, (i < 3 ? -1.55 : 1.55)]), AS = 1;
let s = 23; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
export function plan() {
  const C = [], at = [0, 1, 2, 3, 4, 5]; let prev = [];
  const cambio = (t, d, a, b, par) => { C.push({ t, d, a, b, ca: at[a], cb: at[b], par, mio: at[a] === AS || at[b] === AS }); };
  const aplica = L => L.forEach(([a, b]) => { [at[a], at[b]] = [at[b], at[a]]; });
  const elige = (n, quiero) => { for (let k = 0; k < 400; k++) { const q = [0, 1, 2, 3, 4, 5].sort(() => R() - .5), L = []; for (let i = 0; i < n; i++) L.push([q[2 * i], q[2 * i + 1]].sort((x, y) => LUG[x][0] - LUG[y][0] || x - y)); if (L.some(e => Math.abs(LUG[e[0]][0] - LUG[e[1]][0]) > 3 && LUG[e[0]][1] !== LUG[e[1]][1])) continue; if (L.map(String).some(x => prev.includes(x))) continue; const m = L.some(e => e.some(i => at[i] === AS)); if (quiero && !m) continue; return L; } };
  let t = .35; const tramo = (fin, d, g, n, pQ) => { while (t + d <= fin + 1e-6) { const L = elige(n, R() < pQ); L.forEach(([a, b], i) => cambio(t, d, a, b, i)); aplica(L); prev = L.map(String); t += d + g; } };
  tramo(3.1, .66, .22, 1, 1); t = 4.3; tramo(6.9, .5, .16, 1, .75); t = 7.1; tramo(9.4, .33, .11, 1, .7); t = 10.4; tramo(13.3, .34, .1, 2, .8);
  return { dur: 18.6, C, tapa: 3.25, ya: 3.95, niveles: [[0, 1], [6.95, 2], [9.5, 3]], evento: 9.5, alto: 13.4, pregunta: 13.7, respuesta: 15.9, final: at.slice(), num: at.indexOf(AS) + 1 };
}
