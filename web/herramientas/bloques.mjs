// node web/herramientas/bloques.mjs <nombre...>   Retrata objetos de objetos-base.html (los de la primera web: vaso, cartas, autos, pingüino, volcán, llama, medalla y bloques).
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, s) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.log('ERR', m.text()));
if (process.env.OJO) await p.addInitScript(o => { globalThis.OJO = o; }, process.env.OJO); await p.goto(`http://localhost:${srv.address().port}/web/herramientas/objetos-base.html`); await p.waitForFunction('window.listo', null, { timeout: 60000 });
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
// Los personajes (s-*, a-*) salen con aire alrededor y una sombra chica; los marcos (m-*), con luz en diagonal y sombra hacia la foto.
const BUSTO = /a-(pato|robot)|s-(astronauta|caballo)|[hd]-(pato|robot|astronauta|caballo)-/;
for (const n of process.argv.slice(2)) {
  const deJuego = { 'a-mapache': 'mapache-m', 'a-pinguinos': 'pinguinos' }[n], px = process.env.PX ? +process.env.PX : n.startsWith('bloque') ? 160 : /^(losa|hoyo|antorcha|p-|valla|estrella|mano|piso|cofre)/.test(n) ? 320 : /^(auto-|roca|[sahd]-|r-|m-)/.test(n) ? 440 : n === 'podio' ? 1000 : 600, clase = /^h-/.test(n) ? 'puesto' : /^[sad]-/.test(n) ? 'persona' : /^m-/.test(n) ? 'marco' : /^piso/.test(n) ? 'piso' : '';
  const d = await p.evaluate(async ([n, px, foto, clase, busto]) => {
    const i = new Image(); i.src = foto || retratar(n, 1200); await i.decode(); let a = i; const lienzo = k => { const c = document.createElement('canvas'); c.width = c.height = k; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
    if (clase === 'persona') { const [c, x] = lienzo(1200), k = foto ? .92 : .86; x.shadowColor = '#04051ab8'; x.shadowBlur = 44; x.shadowOffsetY = 26; x.drawImage(a, 600 - 600 * k, busto ? 1200 - 1200 * k : 594 - 600 * k, 1200 * k, 1200 * k); a = c; }
    if (clase === 'puesto') { // se busca el borde de lo dibujado y se centra: con cualquier gorro queda del mejor tamaño posible
      const [c0, x0] = lienzo(1200); x0.drawImage(a, 0, 0, 1200, 1200); const d = x0.getImageData(0, 0, 1200, 1200).data; let X0 = 1200, X1 = 0, Y0 = 1200, Y1 = 0; for (let y = 0; y < 1200; y += 2) for (let q = 0; q < 1200; q += 2) if (d[(y * 1200 + q) * 4 + 3] > 20) { X0 = Math.min(X0, q); X1 = Math.max(X1, q); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      if (busto) { Y1 = 975; X0 = Math.max(X0, 225); X1 = Math.min(X1, 975); } const al = Y1 - Y0, an = X1 - X0, k = busto ? Math.min(1130 / al, 1200 / an) : Math.min(1090 / al, 1100 / an), [c, x] = lienzo(1200); x.shadowColor = '#04051ab8'; x.shadowBlur = 44; x.shadowOffsetY = 26; x.drawImage(c0, X0, Y0, an, al, 600 - an * k / 2, busto ? 1200 - al * k : 594 - al * k / 2, an * k, al * k); a = c; }
    if (clase === 'marco') { const [c, x] = lienzo(1200); x.drawImage(a, 0, 0, 1200, 1200); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(120, 60, 1080, 1140); [[0, '#ffffff59'], [.22, '#ffffff14'], [.42, '#07082233'], [.55, '#ffffff1f'], [.75, '#07082240'], [1, '#07082280']].forEach(q => g.addColorStop(...q)); x.fillStyle = g; x.fillRect(0, 0, 1200, 1200); const [e, y] = lienzo(1200); if (n === 'm-eclipse') { y.filter = 'blur(26px)'; y.globalAlpha = .8; y.drawImage(c, 0, 0); y.filter = 'none'; y.globalAlpha = 1; } y.shadowColor = '#03041499'; y.shadowBlur = 22; y.shadowOffsetY = 12; y.drawImage(c, 0, 0); a = e; }
    if (clase === 'piso') { const c = document.createElement('canvas'); c.width = 220; c.height = 440; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 300, 0, 600, 1200, 0, 0, 220, 440); return c.toDataURL('image/webp', .9); }
    for (const k of px < 300 ? [600, 300, px] : [px]) { const [c, x] = lienzo(k); x.drawImage(a, 0, 0, k, k); a = c; } return a.toDataURL('image/webp', .88);
  }, [n, px, deJuego && `data:image/webp;base64,${fs.readFileSync(path.join(raiz, `web/img/3d/${deJuego}.webp`)).toString('base64')}`, clase, BUSTO.test(n)]); fs.writeFileSync(path.join(process.env.SALIDA || path.join(raiz, 'web/img/3d'), `${n}.webp`), Buffer.from(d.split(',')[1], 'base64')); console.log(n);
}
await b.close(); srv.close();
