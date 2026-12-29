// Lo que usan audio.py y voz_google.py
import { plan } from './guion.mjs'; const p = plan(); console.log(JSON.stringify({ ...p, rounds: [{ cues: p.cues.filter(c => c.di) }] }));
