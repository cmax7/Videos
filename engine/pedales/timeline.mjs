// Lo que usan audio.py y voz_google.py
import { plan } from './guion.mjs'; import { vel } from './plan.mjs'; const p = plan(); console.log(JSON.stringify({ ...p, vel: [...Array(400)].map((_, i) => vel(p, p.duration * i / 399)), rounds: [{ cues: p.cues.filter(c => c.di) }] }));
