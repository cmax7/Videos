// Plan en el formato que pide render.mjs. El juego entero esta en plan.mjs.
import { DUR, ROBO } from './plan.mjs';
export const plan = () => ({ duration: DUR, answer: ROBO.join() });
