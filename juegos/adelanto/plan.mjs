// ADELANTO de 15 segundos: el comienzo del video de dinero en su estilo definitivo.
export const VIDEO = { id: 'adelanto', ancho: true, fps: 30 }, answer = 'adelanto', DUR = 15; export const CUES = [['h1', .10, 3.83], ['h2', 3.95, 5.9], ['h3', 10.0, 2.37], ['q', 12.75, 1.52]].map(([id, a, l]) => ({ id, a, v: a + l, b: a + l })), C = Object.fromEntries(CUES.map(c => [c.id, c]));
export function plan() { return { dur: DUR, duration: DUR, answer, cues: CUES, voces: CUES.map(c => [c.id, c.a]), prefijo: 'fortuna' }; }
