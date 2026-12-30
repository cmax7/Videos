// node web/herramientas/objetos.mjs [nombre...]   Fotografia los objetos 3D y los deja en web/img/3d
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, s) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('console', m => m.type() === 'error' && console.log(m.text())); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(`http://localhost:${srv.address().port}/web/herramientas/objetos.html`); await p.waitForFunction('window.ready', null, { timeout: 120000 });
if (process.argv[2] === 'hoja') { fs.writeFileSync(path.join(raiz, 'web/img/3d/mapache-hoja.webp'), Buffer.from(await p.evaluate(() => window.hoja(220)), 'base64')); console.log('hoja'); await b.close(); srv.close(); process.exit(); }
const pide = process.argv.slice(2), todos = await p.evaluate(() => window.lista);
for (const n of pide.length ? pide : todos) { const px = n === 'mapache' ? 720 : n.startsWith('j-') ? 320 : 600; fs.writeFileSync(path.join(raiz, `web/img/3d/${n}.webp`), Buffer.from(await p.evaluate(([n, px]) => window.foto(n, px), [n, px]), 'base64')); console.log(n); }
await b.close(); srv.close();
