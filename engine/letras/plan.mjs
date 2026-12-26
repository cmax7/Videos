// La letra escondida: una pared de piedra en un templo de la selva, con una N entre muchas M y despues un 6 entre muchos 9. (Muestra de estilo)
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 60 / 140, DUR = 36 * B, CO = 9, FI = 11, INI = 6 * B, FIN = 20 * B, CAMBIO = 26 * B, SEIS = 29.5 * B, META = [6, 7], META2 = [2, 3]; // reloj de INI a FIN: 6 segundos justos
export const pos = (c, f) => [(c - (CO - 1) / 2), ((FI - 1) / 2 - f)];
const [mx, my] = pos(...META); export const giro = (c, f, t) => { const [x, y] = pos(c, f), a = sm((t - .05 - .085 * Math.hypot(x, y)) / .42), b = sm((t - CAMBIO - .075 * Math.hypot(x - mx, y - my)) / .42); return Math.PI * (1 - a) + Math.PI * b; }; // 0: se ve la primera cara, PI: la segunda
export const llegada = [.05 + .085 * Math.hypot(4, 5) + .42, CAMBIO + .075 * Math.hypot(6, 7) + .42];
const Y = '#ffd84a';
export const plan = () => ({ dur: +(process.env.DUR || DUR), duration: DUR, cues: [{ a: 0, b: INI, ve: [[['¿Encuentras la '], ['N', Y]], [['entre todas las M?']]], z: 84 }, { a: FIN, b: CAMBIO, ve: [[['¡Aquí estaba!', '#5dff8f']]], z: 112 }, { a: CAMBIO, b: DUR + 1, ve: [[['Más difícil: ahora']], [['encuentra el '], ['6', Y]]], z: 84 }] });
