// node web/herramientas/mundos.mjs [juego...]   Retrata los fondos 3D en web/img/fondos
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, s) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('console', m => m.type() === 'error' && console.log(m.text())); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(`http://localhost:${srv.address().port}/web/herramientas/mundos.html`); await p.waitForFunction('window.ready', null, { timeout: 25000 });
const pide = process.argv.slice(2), todos = await p.evaluate(() => window.lista);
for (const n of pide.length ? pide : todos) { const px = n === 'mapache' ? 720 : n.startsWith('j-') ? 320 : 600; fs.writeFileSync(path.join(raiz, /^(idolo|nube|edificio|icono)/.test(n) ? `web/img/3d/${n.replace('icono-', '')}.webp` : `web/img/fondos/${n}.webp`), Buffer.from(await p.evaluate(([n, px]) => window.foto(n, px), [n, px]), 'base64')); console.log(n, /^(idolo|nube|edificio|icono)/.test(n) ? JSON.stringify(await p.evaluate(() => window.ojo)) : ''); }
await b.close(); srv.close();
