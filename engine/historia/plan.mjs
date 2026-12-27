// Mini reto para historias: cuatro vasos, una bolita. PARTE=pregunta (la gente toca la encuesta) o respuesta (se sube enseguida, el mismo dia).
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
export const N = 4, PASO = 1.78, SX = i => (i - (N - 1) / 2) * PASO, TAPA = 1.05, FIN0 = 13, TOTAL = 22.1;
const PARES = [[0, 1], [2, 3], [1, 2], [0, 2], [1, 3], [0, 1, 2, 3], [1, 2], [0, 3], [0, 1, 2, 3], [0, 2], [1, 3], [1, 2], [0, 1], [2, 3]], EMP = 0; // los de cuatro numeros son dos cambios a la vez
let t = 1.62; export const CAMBIOS = PARES.map((p, i) => { const d = lerp(.60, .37, i / (PARES.length - 1)), q = { t, d, p }; t += d + .035; return q; });
export const PARA = t, NUMS = t + .25, ALZA = FIN0 + 1.80, SEG = ALZA + 3.75;
// lugar final de cada vaso
const L = [0, 1, 2, 3]; CAMBIOS.forEach(q => { for (let k = 0; k < q.p.length; k += 2) { const a = L.indexOf(q.p[k]), b = L.indexOf(q.p[k + 1]); [L[a], L[b]] = [L[b], L[a]]; } });
export const FINAL = L.slice(), META = FINAL[EMP], EMPIEZA = EMP;
export function vaso(i, t) { let s = i; for (const [n, q] of CAMBIOS.entries()) { if (t < q.t) break; const k = q.p.indexOf(s); if (k < 0) continue; const o = q.p[k ^ 1]; if (t >= q.t + q.d) { s = o; continue; } const u = sm((t - q.t) / q.d), sg = (k & 1 ? -1 : 1) * (n % 2 ? -1 : 1), am = [0, .82, 1.52, 1.72][Math.abs(o - s)]; return [lerp(SX(s), SX(o), u), sg * am * Math.sin(Math.PI * u) ** [1, .92, .62, .55][Math.abs(o - s)], Math.sin(Math.PI * u)]; } return [SX(s), 0, 0]; }
export const alza = (i, t) => i !== EMP ? 0 : 1.25 * (1 - sm((t - TAPA) / .30)) + 1.30 * sm((t - ALZA) / .28);
export const VOZ = [['sigue', .12], ['cual', NUMS + .05], ['toca', NUMS + 1.35], ['suspenso', FIN0 + .12], ['era', ALZA + .10], ['proximo', ALZA + 2.05], ['sigueme', SEG + .05]];
const P = globalThis.process?.env.PARTE === 'respuesta'; 
export const plan = () => P ? { desde: FIN0, dur: TOTAL - FIN0 } : { desde: 0, dur: FIN0 };
