// Calcula el plan una sola vez y lo guarda en out/plan-bolita.json mientras plan.mjs no cambie.
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { build, PARTE } from './plan.mjs';
const d = import.meta.dirname, f = path.resolve(d, '../../out/plan-previa-' + PARTE + '.json'), hash = createHash('md5').update(fs.readFileSync(path.join(d, 'plan.mjs'))).digest('hex');
export function plan() { try { const p = JSON.parse(fs.readFileSync(f)); if (p.hash === hash) return p; } catch {} const p = { hash, ...build(undefined, x => console.error(x)) }; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(p)); return p; }
