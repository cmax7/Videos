// Historia narrada con el audio de la persona (prima.mp3, sin tocar). Los tiempos de cada palabra salen de palabras.json.
export const VIDEO = { id: 'incidente-01', titulo: '¿Qué pasa en tu cerebro al masturbarte?', fps: 60 };
export const DURA = 76.4;
export function plan() { return { duration: DURA, answer: 'incidente', cues: [], beats: [] }; }
