// Calcula el plan una sola vez y lo guarda en out/plan-pinguinos.json mientras plan.mjs y las frases no cambien.
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { build } from './plan.mjs';
const d = import.meta.dirname, f = path.resolve(d, '../../out/plan-pinguinos.json'), h = createHash('md5'); for (const a of ['plan.mjs', '../../motor/comun/frases.mjs']) h.update(fs.readFileSync(path.join(d, a))); const hash = h.digest('hex');
export function plan() { try { const p = JSON.parse(fs.readFileSync(f)); if (p.hash === hash) return p; } catch {} const p = { hash, ...build(undefined, x => console.error(x)) }; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(p)); return p; }
