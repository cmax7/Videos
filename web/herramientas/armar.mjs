// node web/herramientas/armar.mjs <direccion>   Deja en out/web lo que se sube, con la dirección puesta.
import fs from 'fs'; import path from 'path';
const r = path.resolve(import.meta.dirname, '..'), o = path.resolve(r, '../out/web'), dir = process.argv[2]; if (!/^[a-z0-9.-]+$/.test(dir || '')) throw new Error('falta la dirección, por ejemplo nejo.ejemplo.workers.dev');
fs.rmSync(o, { recursive: true, force: true }); fs.cpSync(r, o, { recursive: true, filter: f => !/\/web\/(herramientas|servidor)(\/|$)/.test(f) });
const i = path.join(o, 'index.html'); fs.writeFileSync(i, fs.readFileSync(i, 'utf8').replaceAll('__DIRECCION__', dir)); console.log('listo en', o);
