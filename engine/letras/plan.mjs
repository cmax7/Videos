// El 6 escondido entre los 9: un solo desafio de 20 segundos en la pared de un templo de la selva. El reloj parte despues del gancho.
import { cierre } from '../frases.mjs';
export const VIDEO = { id: 'letras-01', titulo: '¿Puedes encontrar el 6 entre todos estos 9?' };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const B = 60 / 144, DUR = 88 * B, CO = 17, FI = 21, ESC = 10.6 / CO, ESTALLA = 2.72, INI = 12 * B, FIN = 60 * B, VUELVE = 28.05, BUCLE = 80 * B, META = [5, 15], O1 = .062, O2 = .062; // reloj de INI a FIN: 20 segundos justos
export const w = f => 2 * Math.PI * Math.round(f * DUR / (2 * Math.PI)) / DUR; // velocidad de vaiven que calza con el bucle
export const pos = (c, f) => [(c - (CO - 1) / 2) * ESC, ((FI - 1) / 2 - f) * ESC], az = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const [mx, my] = pos(...META); export const chueco = i => (az(i * 1.7 + 5) - .5) * .30; // cada numero va apenas inclinado, como tallado a mano
// segunda vuelta, justo antes del reloj: hasta ahi todos son 9 y recien entonces se esconde el 6, para que los 20 segundos sean justos
export const MEZCLA = 4.0, O3 = .042, vuelca = (c, f) => { const [x, y] = pos(c, f); return MEZCLA + O3 * Math.hypot(x, y); }, SEIS = vuelca(...META) + .21;
export const giro = (c, f, t) => { const [x, y] = pos(c, f), a = sm((t - .05 - O1 * Math.hypot(x, y)) / .42), b = sm((t - VUELVE - O2 * Math.hypot(x - mx, y - my)) / .42); return Math.PI * (1 - a) + 2 * Math.PI * sm((t - vuelca(c, f)) / .42) + Math.PI * b; }; // 0 o 2PI: numero a la vista, PI o 3PI: dibujo
const Y = '#ffd84a';
export function build() { const f = cierre(VIDEO.id), cu = (a, b, c, vis) => ({ a, b, di: c.di, ve: c.ve, z: c.z, vis });
  return { answer: 6, duration: DUR, cues: [{ a: 0, b: 2.85, di: '¿Puedes encontrar el seis entre todos estos nueves?', ve: [[['¿Puedes encontrar el '], ['6', Y]], [['entre todos estos '], ['9', Y], ['?']]], z: 80 }, { a: 3.27, b: 5.2, di: 'Tienes veinte segundos. ¡Ya!' }, { a: 2.98, b: 4.42, ve: [[['Tienes '], ['20 segundos', Y]]], z: 92, y: 700 }, { a: INI + 10, b: INI + 11.4, di: '¡Quedan diez!' }, { a: FIN + .05, b: 27.9, di: '¡Aquí estaba!', ve: [[['¡Aquí estaba!', '#5dff8f']]], z: 112 }, cu(28.35, 30.75, f.reta, 'compartir'), cu(30.85, 33.25, f.sigue, 'seguir'), cu(BUCLE, DUR, f.bucle)] };
}
