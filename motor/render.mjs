// JUEGO=vasos elige el juego (sin nada: autos).
// node motor/render.mjs still 1.0 5.5 ...   |   node motor/render.mjs video [fps] [workers] [desde]   (desde: conserva los primeros cuadros del video anterior; usar un inicio de parte)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process'; import { createRequire } from 'module';
const NJ = process.env.JUEGO || 'autos', J = NJ + '/', DJ = path.resolve(import.meta.dirname, '..', 'juegos', NJ), hay = f => fs.existsSync(path.join(DJ, f)), { VIDEO } = await import(path.join(DJ, 'plan.mjs')), P = (await import(path.join(DJ, hay('guion.mjs') ? 'guion.mjs' : 'plan.mjs'))).plan();
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'out'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/${hay('index.html') ? `juegos/${J}index.html` : 'motor/pagina.html'}?j=${NJ}&v=${VIDEO.id}${VIDEO.ancho ? '&f=h' : ''}${process.env.ESCALA ? '&e=' + process.env.ESCALA : ''}`;
async function open() { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage(); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && console.log(m.text())); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto(url); await p.waitForFunction('window.ready', null, { timeout: 60000 }); const w = await p.evaluate(() => window.answers.join()), n = String(P.answer); if (w !== n) throw new Error('plan distinto: ' + w + ' vs ' + n); return { b, p }; }
const [mode, ...a] = process.argv.slice(2);
if (mode === 'still') { const { b, p } = await open(); for (const t of a) { const s = Date.now(); fs.writeFileSync(path.join(out, `still_${NJ}_${t}.jpg`), Buffer.from(await p.evaluate(t => window.shot(t), +t), 'base64')); console.log(t, Date.now() - s, 'ms'); } await b.close(); }
else if (mode === 'encuadre') { // ningun auto debe salirse de la pantalla
  const { b, p } = await open(), q = await p.evaluate(d => { const o = []; for (let t = 0; t < d; t += .05) o.push([t, encuadre(t)]); return o; }, P.duration); let fuera = 0, rojo = 0, mx = 0; for (const [t, c] of q) c.forEach((e, i) => { const x = Math.max(-e[0], e[1] - 1080, 0); if (x > 0 && !(e[4] < -.05)) { fuera++; if (i === P.target) rojo++; mx = Math.max(mx, x); } });
  if (NJ !== 'autos') { const w = {}; for (const [t, c] of q) c.forEach((e, i) => { const x = Math.max(-e[0], e[1] - 1080, 0); if (x > 4 && !(e[4] < -.05)) { const k = Math.floor(t); w[k] = Math.max(w[k] || 0, Math.round(x)); } }); console.log('por segundo (px):', JSON.stringify(w)); console.log('alto max/min de vasos:', Math.min(...q.filter(([t]) => t < P.revealT).flatMap(([, c]) => c.map(e => e[2]))).toFixed(0), Math.max(...q.filter(([t]) => t < P.revealT).flatMap(([, c]) => c.filter(e => !(e[4] < -.05)).map(e => e[3]))).toFixed(0)); }
  console.log(`encuadre: ${q.length} instantes, autos cortados ${fuera}, objetivo cortado ${rojo}, exceso max ${mx.toFixed(0)} px`); await b.close(); }
else if (mode === 'tramo') { // tramo desde hasta: rehace solo esos cuadros (60 por segundo) en out/tramo_desde.mp4
  const [s, e] = a.map(Number), { b, p } = await open(), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', 60, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-threads', '1', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', path.join(out, `tramo_${s}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = s; i < e; i++) if (!ff.stdin.write(Buffer.from(await p.evaluate(t => window.shot(t), i / 60), 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
}
else if (mode === 'muestra') { // muestra desde hasta [fps]: tramo liviano con su sonido (out/<id>.wav) en out/<id>-muestra.mp4. Con ESCALA=.66667 va mas rapido
  const [s, e, f = 30] = a.map(Number), n = Math.round((e - s) * f), W = 4, t0 = Date.now(); let q = 0; const dir = path.join(out, 'muestra-' + VIDEO.id); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  await Promise.all([...Array(W)].map(async () => { const { b, p } = await open(); while (q < n) { const i = q++; fs.writeFileSync(path.join(dir, i + '.jpg'), Buffer.from(await p.evaluate(t => window.shot(t), s + i / f), 'base64')); } await b.close(); })); console.log(n, 'cuadros,', ((Date.now() - t0) / n).toFixed(0), 'ms/f');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(f), '-i', path.join(dir, '%d.jpg'), '-ss', String(s), '-t', String(e - s), '-i', path.join(out, VIDEO.id + '.wav'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-af', `afade=t=out:st=${(e - s - 0.4).toFixed(2)}:d=0.4`, '-c:v', 'libx264', '-crf', '19', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(out, VIDEO.id + '-muestra.mp4')]); fs.rmSync(dir, { recursive: true, force: true });
}
else if (mode === 'trozos') { // trozos [workers] [cuadros por trozo]: video final en pedazos que se guardan al terminar; si se corta, repetir el comando y sigue donde iba
  const N = +(a[0] || 4), C = +(a[1] || 288), F = VIDEO.fps ?? 60, total = Math.round(P.duration * F), dir = path.join(out, 'trozos-' + VIDEO.id), T = [...Array(Math.ceil(total / C)).keys()], nom = k => path.join(dir, String(k).padStart(3, '0') + '.mp4'); fs.mkdirSync(dir, { recursive: true });
  const cola = T.filter(k => !fs.existsSync(nom(k))), t0 = Date.now(); let done = 0; console.log('faltan', cola.length, 'de', T.length);
  await Promise.all([...Array(Math.min(N, cola.length))].map(async () => { const { b, p } = await open(); for (let k; (k = cola.shift()) !== undefined;) { const tmp = nom(k) + '.tmp', e = Math.min(total, (k + 1) * C);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', F, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '1', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-f', 'mp4', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = k * C; i < e; i++) { if (!ff.stdin.write(Buffer.from(await p.evaluate(t => window.shot(t), i / F), 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); done++; }
    ff.stdin.end(); const c = await new Promise(r => ff.on('close', r)); if (c) throw new Error('ffmpeg ' + c); fs.renameSync(tmp, nom(k)); console.log('trozo', k, 'listo,', done, 'cuadros,', ((Date.now() - t0) / done).toFixed(0), 'ms/f'); } await b.close(); }));
  fs.writeFileSync(path.join(dir, 'lista.txt'), T.map(k => `file '${nom(k)}'`).join('\n')); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'lista.txt'), '-c', 'copy', path.join(out, VIDEO.id + '-mudo.mp4')]); console.log('listo');
}
else {
  const fps = +(a[0] || 60), N = +(a[1] || 4), S = +(a[2] || 0), mudo = path.join(out, `${VIDEO.id}-mudo.mp4`), total = Math.round(P.duration * fps), parts = []; let done = 0; const t0 = Date.now();
  await Promise.all([...Array(N)].map(async (_, k) => {
    const s = Math.floor((total - S) * k / N) + S, e = Math.floor((total - S) * (k + 1) / N) + S, f = path.join(out, `part${k}.mp4`); parts[k] = f; const { b, p } = await open();
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', fps, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '1', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = s; i < e; i++) { const j = Buffer.from(await p.evaluate(t => window.shot(t), i / fps), 'base64'); if (!ff.stdin.write(j)) await new Promise(r => ff.stdin.once('drain', r)); if (++done % 100 === 0) console.log(done, '/', total - S, ((Date.now() - t0) / done).toFixed(0), 'ms/f'); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  }));
  if (S) { const f = path.join(out, 'part-previa.mp4'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mudo, '-an', '-frames:v', S, '-c', 'copy', f]); parts.unshift(f); }
  fs.writeFileSync(path.join(out, 'parts.txt'), parts.map(f => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(out, 'parts.txt'), '-c', 'copy', mudo]); parts.forEach(f => fs.unlinkSync(f)); console.log('listo');
}
srv.close(); process.exit(0);
