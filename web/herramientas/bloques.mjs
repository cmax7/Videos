// node web/herramientas/bloques.mjs <nombre...>   Retrata objetos de objetos-base.html (los de la primera web: vaso, cartas, autos, pingüino, volcán, llama, medalla y bloques).
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, s) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(`http://localhost:${srv.address().port}/web/herramientas/objetos-base.html`); await p.waitForFunction('window.listo', null, { timeout: 60000 });
// El tono y la sombra van dentro de las imágenes: un filtro de CSS sobre algo que se mueve se ve borroso en el teléfono.
if (process.argv[2] === 'pista') {
  const [d, som, q, oro] = await p.evaluate(async () => {
    const W = 1500, H = Math.round(W * 104 / 90), t = pista(W * 2, H * 2), i = new Image(); i.src = t.png; await i.decode();
    const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
    const [c, x] = lienzo(W, H); x.filter = 'brightness(.8)'; x.drawImage(i, 0, 0, W, H);
    const [s, y] = lienzo(400, 462); y.filter = 'brightness(0) blur(14px)'; y.drawImage(i, 40, 46, 320, 370); y.filter = 'none'; y.globalCompositeOperation = 'source-in'; y.fillStyle = '#05061a'; y.fillRect(0, 0, 400, 462);
    const o = new Image(); o.src = pista(W * 2, H * 2, true).png; await o.decode(); const [co, z] = lienzo(W, H); z.filter = 'brightness(.98)'; z.drawImage(o, 0, 0, W, H); // el camino ya recorrido
    return [c.toDataURL('image/webp', .9), s.toDataURL('image/webp', .8), t.paradas, co.toDataURL('image/webp', .88)];
  });
  for (const [n, u] of [['pista', d], ['pista-sombra', som], ['pista-oro', oro]]) fs.writeFileSync(path.join(raiz, `web/img/3d/${n}.webp`), Buffer.from(u.split(',')[1], 'base64'));
  console.log(JSON.stringify(q)); await b.close(); srv.close(); process.exit();
}
for (const n of process.argv.slice(2)) { const px = +process.env.PX ? +process.env.PX : n.startsWith('bloque') ? 160 : /^(losa|hoyo|antorcha|p-|valla|estrella|mano)/.test(n) ? 320 : /^(auto-|roca|s-|a-|r-)/.test(n) ? 440 : n === 'podio' ? 1000 : 600; const d = await p.evaluate(async ([n, px]) => { const i = new Image(); i.src = retratar(n, 1200); await i.decode(); let a = i; for (const k of px < 300 ? [600, 300, px] : [px]) { const c = document.createElement('canvas'); c.width = c.height = k; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, k, k); a = c; } return a.toDataURL('image/webp', .88); }, [n, px]); fs.writeFileSync(path.join(raiz, `web/img/3d/${n}.webp`), Buffer.from(d.split(',')[1], 'base64')); console.log(n); }
await b.close(); srv.close();
