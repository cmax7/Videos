// Ordena en Drive lo que subio el puente (papelera, nunca borrado definitivo).
// node herramientas/drive.mjs papelera|restaurar ID   |   renombrar ID "Nombre"   |   mover ID deCarpeta aCarpeta   |   carpeta "Nombre" [dentroDe]
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const { url, clave } = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '..', 'puente.local.json'))), [accion, a, b, c] = process.argv.slice(2);
const p = accion === 'carpeta' ? { nombre: a, en: b } : accion === 'mover' ? { id: a, de: b, en: c } : { id: a, nombre: b };
const raw = execFileSync('curl', ['-sS', '-L', '-m', '60', '-H', 'content-type: application/json', '--data-binary', '@-', url], { input: JSON.stringify({ clave, accion, ...p }) }).toString();
let r; try { r = JSON.parse(raw); } catch { throw new Error('El puente no devolvio JSON'); }
if (!r.ok || !r.archivo) throw new Error('Puente: ' + (r.error || 'version antigua, falta actualizar el script')); console.log('OK', accion, JSON.stringify(r.archivo));
