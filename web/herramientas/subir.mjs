// Sube a Cloudflare lo que armar.mjs dejó en out/web. Sin claves en el repositorio.
// node subir.mjs lista                -> escribe out/manifiesto.json (hash y tamaño de cada archivo)
// Siempre con MARCA=algo-nuevo delante. `corta` escribe la lista breve (rutas y tamaños) y su comprobación.
// JWT=... node subir.mjs sube todo <cuenta>   -> sube los archivos con el permiso temporal
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { execFileSync } from 'child_process';
const o = path.resolve(import.meta.dirname, '../../out/web'), T = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', mp3: 'audio/mpeg', woff2: 'font/woff2', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8' };
// Cada archivo se identifica por su ruta y una marca nueva por publicación: así la lista se rehace del otro lado solo con rutas y tamaños.
const marca = process.env.MARCA; if (!marca) throw new Error('falta MARCA, distinta en cada publicación');
const A = fs.readdirSync(o, { recursive: true, withFileTypes: true }).filter(f => f.isFile() && f.name !== '_headers').map(f => { const p = path.join(f.parentPath, f.name), b = fs.readFileSync(p), e = path.extname(p).slice(1); return { p, ruta: '/' + path.relative(o, p), size: b.length, hash: createHash('sha256').update(marca + '/' + path.relative(o, p)).digest('hex').slice(0, 32), tipo: T[e] }; });
if (process.argv[2] === 'lista') { fs.writeFileSync(path.join(o, '../manifiesto.json'), JSON.stringify(Object.fromEntries(A.map(a => [a.ruta, { hash: a.hash, size: a.size }])))); console.log(A.length, 'archivos', A.reduce((s, a) => s + a.size, 0), 'bytes', A.filter(a => !a.tipo).map(a => a.ruta)); }
else if (process.argv[2] === 'corta') { const g = {}; for (const a of [...A].sort((x, y) => (x.ruta < y.ruta ? -1 : 1))) { const i = a.ruta.lastIndexOf('/') + 1, e = path.extname(a.ruta), k = a.ruta.slice(0, i) + '*' + e; (g[k] ??= []).push(a.ruta.slice(i, a.ruta.length - e.length) + ' ' + a.size); } console.log(Object.entries(g).map(([k, v]) => k + ':' + v.join(',')).join('\n')); console.log('suma', createHash('sha256').update([...A].map(a => a.ruta + a.size + a.hash).sort().join()).digest('hex')); }
else for (const cubo of (process.argv[3] === 'todo' ? [0, 1, 2, 3].map(k => A.map(a => a.hash).filter((_, i) => i % 4 === k)) : JSON.parse(process.argv[3]))) {
  const f = new FormData(); for (const h of cubo) { const a = A.find(x => x.hash === h); f.append(h, new Blob([fs.readFileSync(a.p).toString('base64')], { type: a.tipo }), h); }
  const cuerpo = new Response(f), tmp = path.join(o, '../cubo.bin'); fs.writeFileSync(tmp, Buffer.from(await cuerpo.arrayBuffer()));
  console.log(execFileSync('curl', ['-sS', '-X', 'POST', `https://api.cloudflare.com/client/v4/accounts/${process.argv[4]}/workers/assets/upload?base64=true`, '-H', `Authorization: Bearer ${process.env.JWT}`, '-H', `Content-Type: ${cuerpo.headers.get('content-type')}`, '--data-binary', '@' + tmp]).toString()); fs.unlinkSync(tmp);
}
