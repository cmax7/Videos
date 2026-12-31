// Historia narrada con el audio de la persona (prima 3.mp3, sin tocar). Los tiempos de cada palabra salen de palabras.json.
export const VIDEO = { id: 'incidente-02', titulo: '¿Qué pasa en tu cerebro al masturbarte?', fps: 60 };
export const DURA = 90.6;
export function plan() { return { duration: DURA, answer: 'incidente', cues: [], beats: [] }; }
