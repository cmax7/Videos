// Sube un archivo de cualquier tamano a Drive por el puente de Apps Script.
// node herramientas/subir.mjs archivo [nombre en Drive]
// Necesita puente.local.json (NO se sube a git): { "url": ".../exec", "clave": "..." }
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { createHash } from 'crypto';
const root = path.resolve(import.meta.dirname, '..'), { url, clave } = JSON.parse(fs.readFileSync(path.join(root, 'puente.local.json')));
const [file, nombre = path.basename(file)] = process.argv.slice(2), bytes = fs.statSync(file).size;
const tipo = { '.mp4': 'video/mp4', '.zip': 'application/zip', '.jpg': 'image/jpeg', '.png': 'image/png', '.wav': 'audio/wav', '.txt': 'text/plain' }[path.extname(file)] || 'application/octet-stream';
const curl = (args, input) => execFileSync('curl', ['-sS', ...args], { input, maxBuffer: 1e7 }).toString();
const raw = curl(['-L', '-m', '60', '-H', 'content-type: application/json', '--data-binary', '@-', url], JSON.stringify({ clave, nombre, tipo, bytes }));
let r; try { r = JSON.parse(raw); } catch { throw new Error('El puente no devolvio JSON: ' + raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300)); }
if (!r.ok || !r.subida) throw new Error('Puente: ' + r.error);
if (new URL(r.subida).hostname !== 'www.googleapis.com') throw new Error('Destino inesperado');
const f = JSON.parse(curl(['-m', '570', '-X', 'PUT', '-H', `content-type: ${tipo}`, '-T', file, r.subida]));
const h = createHash('md5'); for await (const c of fs.createReadStream(file)) h.update(c);
if (f.md5Checksum !== h.digest('hex')) throw new Error('El archivo llego incompleto: ' + JSON.stringify(f));
console.log('OK', f.name, (f.size / 1e6).toFixed(1) + ' MB', f.webViewLink);
