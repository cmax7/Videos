// node web/herramientas/ver.mjs <carpeta>   Capturas de todas las pantallas y una partida de cada juego nuevo, con errores de consola.
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.resolve(import.meta.dirname, '..'), out = process.argv[2] || '/tmp/ver'; fs.mkdirSync(out, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), malos = [];
const abre = async (w, h, datos, extra = '') => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700 }), p = await c.newPage(); p.on('pageerror', e => p.url() !== 'about:blank' && !/localStorage/.test(e.message) && malos.push(e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && malos.push(m.text())); if (datos) await p.addInitScript(d => localStorage.setItem('nejo-v1', d), JSON.stringify(datos)); p.ir = async x => { await p.goto(`${url}?${extra}#${x}`); await p.waitForTimeout(500); }; return p; };
const hoy = (n = 0) => { const d = new Date(Date.now() - n * 864e5); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const usado = { juegos: { mapache: { nivel: 6, jugadas: 9 }, bolita: { nivel: 9, jugadas: 14 }, ene: { nivel: 4, jugadas: 5 }, autos: { nivel: 7, jugadas: 8 }, volcan: { nivel: 3, jugadas: 4 }, pinguinos: { nivel: 5, jugadas: 6 } }, dias: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => [hoy(n), { n: 3, reto: n ? [100, 60, 80] : [] }])) };
const pantallas = [['tel', 390, 844, usado], ['nuevo', 360, 640, null], ['pc', 1366, 900, usado]].map(([nom, w, h, d]) => async () => {
  const p = await abre(w, h, d);
  for (const x of ['inicio', 'explorar', 'retos', 'progreso', 'perfil']) { await p.goto('about:blank'); await p.ir(x); await p.screenshot({ path: `${out}/${nom}-${x}.png` }); const a = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (a > 0) malos.push(`${nom} ${x}: se sale ${a}px`); }
  await p.context().close();
});
// partidas
const partidas = [];
for (const [w, h] of [[390, 844], [360, 640]]) for (const j of ['ene', 'baldosas', 'mapache']) for (const nivel of [1, 8]) partidas.push(async () => {
  const p = await abre(w, h, usado, `prueba&rapido=4&nivel=${nivel}`); await p.ir(j); await p.waitForSelector('#jugar:not([disabled])'); if (nivel === 1) await p.screenshot({ path: `${out}/${w}-${j}-0.png` });
  await p.click('#jugar'); let foto = 0;
  for (let i = 0; i < 400 && (await p.evaluate(() => document.body.dataset.fase)) === 'juega'; i++) {
    if (!foto && i > 3 && await p.evaluate(j => j === 'baldosas' ? !!document.querySelector('.losas .luz') : j === 'ene' ? !!document.querySelector('.letras').onclick : !!document.querySelector('.sospechas button:not([disabled])'), j)) { foto = 1; await p.screenshot({ path: `${out}/${w}-${j}-${nivel}.png` }); }
    const hecho = await p.evaluate(j => { const x = window.prueba(); if (j === 'ene') { const m = document.querySelector('.letras'); if (m.onclick && x.bien >= 0) return m.children[x.bien].click(), 1; } if (j === 'mapache') { const q = document.querySelectorAll('.sospechas button:not([disabled])'); if (q.length) return q[x.opcion].click(), 1; } if (j === 'baldosas') { const q = document.querySelectorAll('.losas button'); if (!q[0].disabled) { x.camino.forEach(i => q[i].click()); return 1; } } }, j);
    await p.waitForTimeout(hecho ? 150 : 60);
  }
  await p.waitForTimeout(300); console.log(w, j, 'nivel', nivel, '->', await p.textContent('#titulo'), '|', await p.textContent('#seguir')); if (nivel === 1) await p.screenshot({ path: `${out}/${w}-${j}-fin.png` }); await p.context().close();
});
const cola = [...pantallas, ...partidas]; await Promise.all([1, 2, 3, 4].map(async () => { for (let f; (f = cola.shift());) await f(); }));
console.log(malos.length ? [...new Set(malos)].join('\n') : 'sin errores'); await b.close(); srv.close();
