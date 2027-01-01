// Lo que necesita el grabador: nombre del archivo final, titulo y duracion (sale sola de la voz).
import fs from 'fs'; import path from 'path';
export const VIDEO = { id: 'curvas-03', titulo: '¿Por qué a los hombres les atraen los traseros grandes?', fps: 60 };
export function plan() { const P = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'palabras.json'))); return { duration: Math.round((P.at(-1)[1] + 1.42) * 60) / 60, answer: 'historia', cues: [], beats: [] }; }
