// Calcula el plan y lo deja en out/plan-karting3.json para la escena.
import fs from 'fs'; import path from 'path'; import { build } from './plan.mjs';
export function plan() { const p = build(), f = path.resolve(import.meta.dirname, '../../out/plan-karting3.json'), s = JSON.stringify(p); fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s) fs.writeFileSync(f, s); return p; }
