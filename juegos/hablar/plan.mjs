// Lo que necesita el grabador: nombre del archivo final, titulo y duracion (sale sola de la voz).
import fs from 'fs'; import path from 'path';
export const VIDEO = { id: 'hablar-02', titulo: '¿Qué pasa en tu cerebro cuando te llega un “tenemos que hablar”?', fps: 60 };
export function plan() { const P = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'palabras.json'))); return { duration: Math.round((P.at(-1)[1] + 1.3) * 60) / 60, answer: 'historia', cues: [], beats: [] }; }
