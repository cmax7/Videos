// Muestra: el mapache pillado, 6 objetos-segundos de memoria, el robo a oscuras y la alarma con el segundo robo.
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const ORDEN = ['robot', 'pato', 'cactus', 'corona', 'oso', 'reloj', 'barco', 'cohete', 'trompo'], CO = 2.06, FI = 2.12, X = i => (i % 3 - 1) * CO, Y = i => (1 - Math.floor(i / 3)) * FI;
export const ROBO = [7, 5], GIRA = .55, HUYE = 3.0, OSC1 = 6.4, LUZ1 = 8.7, ALARMA = 11.2, OSC2 = 12.7, LUZ2 = 13.25, DUR = 15.6;
export const oscuro = t => { let o = 0; for (const [a, b] of [[.30, .38], [.46, .56]]) o = Math.max(o, t > a && t < b ? .75 : 0); const e = (a, b) => t < a || t > b + .18 ? 0 : t < b ? sm((t - a) / .07) : (Math.sin((t - b) * 95) > .1 ? .5 : 0); return Math.max(o, e(OSC1, LUZ1), e(OSC2, LUZ2)); };
export const plan = () => ({ dur: DUR });
