import { plan as p } from './guion.mjs'; export const plan = () => ({ ...p(), dur: +(process.env.DUR || p().duration) });
