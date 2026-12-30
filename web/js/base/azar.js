// Azar con semilla: en el reto de hoy a todos les toca exactamente lo mismo.
export function azarDe(texto) {
  let h = 1779033703;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = (h << 13) | (h >>> 19);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const entero = (azar, a, b) => a + Math.floor(azar() * (b - a + 1));
export const elegir = (azar, lista) => lista[Math.floor(azar() * lista.length)];
export function barajar(azar, lista) {
  const r = lista.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
