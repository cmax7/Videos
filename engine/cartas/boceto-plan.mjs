// Cartas de luz: 8 lugares (3-2-3). En normal se usan 6; en dificil llegan dos mas; en extremo orbitan el agujero negro.
export const AS = 1, ANILLO = [0, 1, 2, 4, 7, 6, 5, 3];
export function plan() {
  let s = 41; const R = () => (s = s * 16807 % 2147483647) / 2147483647, mezcla = A => { const q = [...A]; for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } return q; };
  const C = [], at = [0, 1, 2, 6, 7, 3, 4, 5], seis = [0, 1, 2, 5, 6, 7], ocho = [0, 1, 2, 3, 4, 5, 6, 7], lejos = (a, b) => { const d = Math.abs(ANILLO.indexOf(a) - ANILLO.indexOf(b)); return Math.min(d, 8 - d); }; let prev = [];
  const tramo = (t, fin, d, g, n, pm, L0, max) => { while (t + d <= fin + 1e-6) { let L; const quiero = R() < pm; for (let k = 0; k < 900; k++) { const q = mezcla(L0); L = []; for (let i = 0; i < n; i++) L.push([q[2 * i], q[2 * i + 1]].sort((x, y) => x - y)); if (L.some(e => lejos(...e) > max) || L.some(e => prev.includes(e + ''))) continue; if (quiero && !L.some(e => e.some(i => at[i] === AS))) continue; break; }
    L.forEach(([a, b], par) => C.push({ t, d, a, b, ca: at[a], cb: at[b], par, mio: at[a] === AS || at[b] === AS })); L.forEach(([a, b]) => { [at[a], at[b]] = [at[b], at[a]]; }); prev = L.map(String); t += d + g; } };
  tramo(.2, 3.05, .62, .16, 1, 1, seis, 4); tramo(4.25, 6.9, .48, .13, 1, .75, seis, 4); tramo(7.95, 10.75, .36, .1, 1, .7, ocho, 3); tramo(11.75, 15.9, .44, .12, 2, .85, ocho, 3);
  return { dur: 21.6, C, tapa: 3.2, ya: 3.95, niveles: [[0, 1], [7, 2], [10.95, 3]], abre: 7, evento: 10.95, alto: 16.0, pregunta: 16.9, respuesta: 19.1, num: at.indexOf(AS) + 1 };
}
