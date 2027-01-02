// node web/herramientas/bloques.mjs <nombre...>   Retrata objetos de objetos-base.html (los de la primera web: vaso, cartas, autos, pingüino, volcán, llama, medalla y bloques).
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, s) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.log('ERR', m.text()));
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
// Los personajes (n-*) salen con una sombra chica; los marcos (m-*), con luz en diagonal y sombra hacia la foto.
for (const n of process.argv.slice(2)) {
  const px = process.env.PX ? +process.env.PX : n.startsWith('bloque') ? 160 : /^(losa|hoyo|antorcha|p-|valla|estrella|mano|piso|cofre)/.test(n) ? 320 : /^(auto-|roca|n-|f-|r-|m-)/.test(n) ? 440 : n === 'podio' ? 1000 : 600, clase = /^f-/.test(n) ? 'escena' : /^n-/.test(n) ? 'emblema' : /^m-/.test(n) ? 'marco' : /^piso/.test(n) ? 'piso' : '';
  const d = await p.evaluate(async ([n, px, clase]) => {
    const i = new Image(); i.src = retratar(n, 1200); await i.decode(); let a = i; const lienzo = k => { const c = document.createElement('canvas'); c.width = c.height = k; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
    // Un poco más oscuro en los bordes y una luz suave al centro: el personaje manda.
    if (clase === 'escena') { const [c, x] = lienzo(1200); x.drawImage(a, 0, 0, 1200, 1200); let g = x.createRadialGradient(600, 560, 80, 600, 560, 560); g.addColorStop(0, '#ffffff3d'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, 1200, 1200); g = x.createRadialGradient(600, 600, 480, 600, 600, 900); g.addColorStop(0, '#05061a00'); g.addColorStop(1, '#05061a8c'); x.fillStyle = g; x.fillRect(0, 0, 1200, 1200); a = c; }
    if (clase === 'emblema') { const [c, x] = lienzo(1200), k = 1.03; x.shadowColor = '#04051a99'; x.shadowBlur = 34; x.shadowOffsetY = 18; x.drawImage(a, 600 - 600 * k, 600 - 600 * k, 1200 * k, 1200 * k); a = c; }
    if (clase === 'marco') { const [c, x] = lienzo(1200); x.drawImage(a, 0, 0, 1200, 1200); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(120, 60, 1080, 1140); [[0, '#ffffff59'], [.22, '#ffffff14'], [.42, '#07082233'], [.55, '#ffffff1f'], [.75, '#07082240'], [1, '#07082280']].forEach(q => g.addColorStop(...q)); x.fillStyle = g; x.fillRect(0, 0, 1200, 1200); const [e, y] = lienzo(1200); if (n === 'm-eclipse') { y.filter = 'blur(26px)'; y.globalAlpha = .8; y.drawImage(c, 0, 0); y.filter = 'none'; y.globalAlpha = 1; } y.shadowColor = '#03041499'; y.shadowBlur = 22; y.shadowOffsetY = 12; y.drawImage(c, 0, 0); a = e; }
    if (clase === 'piso') { const c = document.createElement('canvas'); c.width = 220; c.height = 440; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 300, 0, 600, 1200, 0, 0, 220, 440); return c.toDataURL('image/webp', .9); }
    for (const k of px < 300 ? [600, 300, px] : [px]) { const [c, x] = lienzo(k); x.drawImage(a, 0, 0, k, k); a = c; } return a.toDataURL('image/webp', .88);
  }, [n, px, clase]); fs.writeFileSync(path.join(process.env.SALIDA || path.join(raiz, 'web/img/3d'), `${n}.webp`), Buffer.from(d.split(',')[1], 'base64')); console.log(n);
}
await b.close(); srv.close();
