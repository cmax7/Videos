// Lógica: sigue las cañerías, descubre las tapadas y elige el vaso que se llena primero. Se dibuja en un solo lienzo; vasos, llave y tapones son imágenes encima.
import { nivelAgua, red, porque, SALE, LLENA } from './agua-logica.js';
const VEL = 7.5; // cuánta cañería recorre el agua por segundo
const img = (n, clase) => { const i = new Image(); i.src = `img/3d/${n}.webp`; i.alt = ''; i.className = clase; i.draggable = false; return i; };

export default async function crear({ caja, reloj, kit, quieto }) {
  const { son } = kit;
  let cfg, azar, r = null, vasos = [], tapones = [], capas = null, u = 30, ux = 30, hora = 0, corre = false, toca = null, previa = null, usada = -1;
  caja.innerHTML = '<div class="aguas"><div class="red"><canvas></canvas><div class="piezas"></div></div></div>';
  const cuadro = caja.querySelector('.aguas'), zona = caja.querySelector('.red'), lienzo = caja.querySelector('canvas'), piezas = caja.querySelector('.piezas'), g = lienzo.getContext('2d');
  await Promise.all(['vaso-vidrio', 'llave', 'tapon'].map(n => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = `img/3d/${n}.webp`; })));

  // --- Dibujo ---
  const camino = (c, t, a = 0, b = 1e9) => { c.beginPath(); let si = false; for (let i = 0; i < t.P.length; i++) { const s = t.L[i]; if (s < a) continue; if (s > b) { if (si && i) { const k = (b - t.L[i - 1]) / (s - t.L[i - 1]); c.lineTo((t.P[i - 1][0] + (t.P[i][0] - t.P[i - 1][0]) * k) * ux, (t.P[i - 1][1] + (t.P[i][1] - t.P[i - 1][1]) * k) * u); } break; } const [x, y] = t.P[i]; si ? c.lineTo(x * ux, y * u) : c.moveTo(x * ux, y * u); si = true; } return si; };
  const raya = (c, ancho, color, tapa = 'butt') => { c.lineWidth = ancho * u; c.strokeStyle = color; c.lineCap = tapa; c.lineJoin = 'round'; c.stroke(); };
  const puente = t => { let m = 0, d = 1e9; t.P.forEach((p, i) => { const e = Math.hypot(p[0] - t.encima[0], p[1] - t.encima[1]); if (e < d) { d = e; m = i; } }); return [t.L[m] - .72, t.L[m] + .72]; };
  const en = (t, s) => { let i = 1; while (i < t.L.length - 1 && t.L[i] < s) i++; const k = Math.max(0, Math.min(1, (s - t.L[i - 1]) / (t.L[i] - t.L[i - 1] || 1))), a = t.P[i - 1], b = t.P[i]; return [(a[0] + (b[0] - a[0]) * k) * ux, (a[1] + (b[1] - a[1]) * k) * u, Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0])]; };
  function anillo(c, x, y, vertical, largo = .34, ancho = 1.04) {
    const w = (vertical ? ancho : largo) * u, h = (vertical ? largo : ancho) * u, q = vertical ? c.createLinearGradient(x - w / 2, 0, x + w / 2, 0) : c.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    [[0, '#9a5a12'], [.16, '#e8a03a'], [.32, '#ffe7ae'], [.5, '#f0ab42'], [.8, '#b8701c'], [1, '#6e3d0c']].forEach(([p, k]) => q.addColorStop(p, k));
    c.save(); c.shadowColor = '#021a2c90'; c.shadowBlur = .2 * u; c.shadowOffsetY = .09 * u; c.fillStyle = q; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, .09 * u); c.fill(); c.restore();
  }
  const cuerpo = (c, l) => { c.save(); c.translate(.1 * u, .2 * u); for (const [t, a, b] of l) { camino(c, t, a, b); raya(c, .9, '#02182c59'); } c.restore(); for (const [w, k] of [[.84, '#bfeaf8'], [.70, '#0a3f63']]) for (const [t, a, b] of l) { camino(c, t, a, b); raya(c, w, k, w === .7 && !a ? 'round' : 'butt'); } };
  const brillo = (c, l) => { for (const [dx, dy, w, k] of [[-.2, -.2, .1, '#ffffffb8'], [.21, .21, .09, '#9fe4ff3d']]) { c.save(); c.translate(dx * u, dy * u); for (const [t, a, b] of l) { camino(c, t, Math.max(a, .3), Math.min(b, t.largo - .25)); raya(c, w, k, 'round'); } c.restore(); } };
  function preparaCapas() {
    const capa = f => { const c = document.createElement('canvas'); c.width = lienzo.width; c.height = lienzo.height; const x = c.getContext('2d'); x.setTransform(g.getTransform()); f(x); return c; }, alto = r.tubos.filter(t => t.encima).map(t => [t, ...puente(t)]), todos = r.tubos.map(t => [t, 0, 1e9]);
    capas = [capa(c => cuerpo(c, todos)), capa(c => { brillo(c, todos); if (alto.length) cuerpo(c, alto); }), capa(c => {
      brillo(c, alto); for (const [t, a, b] of alto) for (const s of [a, b]) { const [x, y, v] = en(t, s); anillo(c, x, y, v, .26, 1.08); }
      const vistos = new Set(); r.tubos.forEach((t, i) => {
        if (t.a !== undefined) { const [x, y, v] = en(t, t.largo - .1); anillo(c, x, y, v, .42, 1.14); }
        if (t.sale !== undefined) { const [x, y, v] = en(t, .12); anillo(c, x, y, v, .26, 1.04); }
        const nace = t.de !== null && t.de !== undefined && r.tubos[t.de]; if (!nace) return;
        const [x, y, v] = en(t, .62); anillo(c, x, y, v); const k = `${t.de}`; if (!vistos.has(k)) { vistos.add(k); const [a, b, w] = en(nace, nace.largo - .62); anillo(c, a, b, w); }
      });
    })];
  }
  const hasta = t => Math.min(t.tapon ? t.tapon - .42 : t.largo + .3, hora - t.ini);
  function agua(c, t, a = 0, b = 1e9) {
    const s = Math.min(b, hasta(t)); if (s <= a) return; const punta = s < Math.min(b, t.largo) ? 'round' : 'butt';
    camino(c, t, a, s); raya(c, .66, '#0b7fe6', punta); raya(c, .5, '#23a6ff', punta); c.save(); c.translate(-.1 * u, -.1 * u); camino(c, t, a, s); raya(c, .16, '#9fe0ff', 'round'); c.restore();
    c.fillStyle = '#e8f9ff'; for (let q = Math.max(a, .2) + ((hora * 1.4) % 1.5); q < s - .2; q += 1.5) { const [x, y] = en(t, q), k = Math.sin(q * 7.3); c.beginPath(); c.arc(x + k * .15 * u, y + k * .1 * u, (.05 + .035 * Math.abs(k)) * u, 0, 7); c.fill(); }
  }
  function pinta() {
    if (!r || !capas) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, lienzo.width, lienzo.height); g.drawImage(capas[0], 0, 0); g.restore();
    if (corre || hora) for (const t of r.tubos) if (t.ini < hora) agua(g, t);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(capas[1], 0, 0); g.restore();
    if (corre || hora) for (const t of r.tubos) if (t.encima && t.ini < hora) agua(g, t, ...puente(t));
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(capas[2], 0, 0); g.restore();
  }
  // Cuánta agua hay en un vaso: el que tiene salida abierta se queda abajo.
  const nivel = v => { const k = Math.max(0, Math.min(1, (hora - v.llega) / LLENA)); return v.sale ? Math.min(k, SALE + .02 + .012 * Math.sin(hora * 2)) : k; };
  function vierte() { vasos.forEach((b, i) => { const v = r.vasos[i], k = nivel(v); b.style.setProperty('--h', k.toFixed(3)); b.classList.toggle('cae', corre && hora > v.llega - .5 && k < 1); }); }
  function mide() {
    if (!r) return; const R = zona.getBoundingClientRect(); if (!R.width || !R.height) return; u = Math.min(R.width / 10, R.height / 15.1); ux = Math.min(R.width / 10, u * 1.7);
    const k = Math.min(devicePixelRatio || 1, 2), W = ux * 10, H = u * 13.6, x0 = (R.width - W) / 2, y0 = Math.max(0, R.height - 15.1 * u) * .5 + 1.55 * u; lienzo.width = Math.round(W * k); lienzo.height = Math.round(H * k); lienzo.style.cssText = `width:${W}px;height:${H}px;left:${x0}px;top:${y0}px`; piezas.style.cssText = `width:${W}px;height:${H}px;left:${x0}px;top:${y0}px;--u:${u}px`; g.setTransform(k, 0, 0, k, 0, 0);
    r.vasos.forEach((v, i) => { const b = vasos[i]; b.style.left = `${v.x * ux}px`; b.style.top = `${v.y * u}px`; b.style.width = `${v.ancho * u}px`; b.style.height = `${v.alto * u}px`; });
    r.tubos.forEach((t, i) => { const e = tapones[i]; if (!e) return; const [x, y, v] = en(t, t.tapon); e.style.left = `${x}px`; e.style.top = `${y}px`; e.style.setProperty('--g', v ? '90deg' : '0deg'); });
    const l = piezas.querySelector('.llave'); l.style.left = `${r.fuente * ux}px`; preparaCapas(); pinta();
  }
  function poner(nueva, entra = true) {
    r = nueva; hora = 0; corre = false; vasos = r.vasos.map((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'copa'; b.innerHTML = '<i class="chorro"></i><i class="liq"><i></i></i>'; b.append(img('vaso-vidrio', 'vidrio')); b.setAttribute('aria-label', `Vaso ${i + 1}`); b.style.setProperty('--n', i); b.onclick = () => toca?.(i); return b; });
    tapones = r.tubos.map((t, i) => { if (!t.tapon) return null; const e = document.createElement('span'); e.className = 'tapa'; e.append(img('tapon', '')); e.style.setProperty('--n', i); return e; });
    piezas.replaceChildren(img('llave', 'llave'), ...tapones.filter(Boolean), ...vasos); zona.classList.remove('entra', 'fin'); if (entra) { void zona.offsetWidth; zona.classList.add('entra'); } mide(); vierte();
  }
  const ojo = new ResizeObserver(() => mide()); ojo.observe(zona);
  const suelta = reloj.cadaCuadro(dt => { if (!corre) return; hora += dt / 1000 * VEL * (corre === 2 ? 1.5 : 1); pinta(); vierte(); });
  const repite = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  // Se abre la llave: el agua corre de verdad hasta que se llena el vaso que gana.
  async function abre(fin) { const l = piezas.querySelector('.llave'); repite(l, 'abre'); son.madera(); await reloj.espera(180); corre = 1; const ms = fin / VEL * 1000, para = son.chorro(ms / 1000 + .3); let choco = new Set(); await reloj.animar(ms, () => { r.tubos.forEach((t, i) => { if (t.tapon && !choco.has(i) && hora - t.ini > t.tapon - .5) { choco.add(i); repite(tapones[i], 'choca'); son.piedra(); } }); }); corre = false; hora = fin; pinta(); vierte(); para?.(); }

  const nueva = () => { r = red(cfg, azar, usada); usada = r.gana; return r; };
  return {
    preparar(n, a, esp) { cfg = nivelAgua(n); if (esp) { cfg.dos = true; cfg.llegan = Math.max(3, cfg.llegan); cfg.ms *= 1.35; } azar = a; usada = -1; toca = null; previa = nueva(); poner(previa, false); },
    muestra() { zona.classList.add('entra'); },
    async demo() {
      const base = { ...nivelAgua(2), vasos: 3, llegan: 1 }; poner(red(base, Math.random)); const i = r.tubos.findIndex(t => t.tapon), gana = r.gana;
      kit.paso(0); await reloj.espera(700); for (const t of r.tubos.filter(t => t.de === null || t.a === gana)) { const pasos = 6; for (let k = 0; k <= pasos; k++) { const [x, y] = en(t, t.largo * k / pasos), q = piezas.getBoundingClientRect(); kit.mano(q.left + x, q.top + y); await reloj.espera(110); } } await reloj.espera(250);
      kit.paso(1); kit.mano(null); if (tapones[i]) { const q = tapones[i].getBoundingClientRect(); kit.senal(q.left + q.width / 2, q.top - 2, 'Tapada', 'no'); repite(tapones[i], 'choca'); } await reloj.espera(1500); kit.senal(null);
      kit.paso(2); await kit.toca(vasos[gana], .6); vasos[gana].classList.add('elegida'); await reloj.espera(250); kit.mano(null); await abre(r.vasos[gana].lleno); vasos[gana].classList.add('bien'); await reloj.espera(1100);
    },
    async jugar() {
      let vidas = 3, aciertos = 0, hechas = 0; kit.vidas(3); kit.turno('mira', 'Prepárate'); kit.decir(cfg.dos ? 'Sigue el agua: elige *dos vasos*' : 'Sigue el camino del *agua*'); zona.classList.add('tapada'); await kit.cuenta(); await reloj.espera(350);
      for (let i = 0; i < cfg.rondas && vidas; i++) {
        if (i) nueva(); else r = previa; zona.classList.remove('tapada'); poner(r); son.asoma(); kit.pasos(cfg.rondas, i);
        kit.turno('tuya', 'Elige'); const pide = cfg.dos ? 2 : 1, elegidos = [], pregunta = () => kit.decir(cfg.dos ? (elegidos.length ? '¿Y cuál se llena *segundo*?' : '¿Cuál se llena *primero*?') : '¿Qué vaso se llena *primero*?', !i && r.sal >= 0 ? 'Ojo con el vaso que tiene *salida*' : !i && r.cruza ? 'Las cañerías *se cruzan*' : '');
        pregunta(); kit.pensar(); let cerrar; const listo = new Promise(ok => { cerrar = ok; }), cron = kit.tiempo(cfg.ms);
        kit.pista(3200, () => { const k = tapones.findIndex(Boolean); if (k >= 0) kit.apunta(tapones[k], 'Por aquí no pasa', 'no', 0); });
        toca = k => { if (reloj.pausado || elegidos.includes(k)) return; elegidos.push(k); vasos[k].classList.add('elegida'); vasos[k].dataset.orden = cfg.dos ? elegidos.length : ''; son.toque(); kit.vibrar(15); if (elegidos.length === pide) cerrar(true); else pregunta(); };
        const a = await Promise.race([listo, reloj.animar(cfg.ms, t => { cron(t); kit.prisa(t > .7); }).then(() => false)]);
        toca = null; reloj.cancelar(); kit.pista(0); kit.senal(null); cron(1); kit.prisa(false); if (a) kit.penso(); kit.turno('mira', 'Mira');
        const metas = r.orden.slice(0, pide), bien = a && metas.every((m, k) => elegidos[k] === m); kit.decir(a ? '¡Se abre la *llave*!' : 'Se acabó el *tiempo*', a ? '' : 'Mira cuál era');
        await abre(r.vasos[metas.at(-1)].lleno); zona.classList.add('fin'); metas.forEach(m => vasos[m].classList.add('bien')); hechas = i + 1;
        if (bien) { aciertos++; const q = vasos[metas[0]].getBoundingClientRect(); kit.donde(q.left + q.width / 2, q.top + q.height * .3); son.acierto(); son.llena(); kit.vibrar(25); kit.decir(cfg.dos ? '¡Los *dos*, en orden!' : '¡Ese *era*!'); }
        else {
          vidas--; kit.vidas(vidas); son.pierde(); kit.vibrar(110); const mal = elegidos.find((e, k) => e !== metas[k]); let nota = '';
          if (mal !== undefined) { vasos[mal].classList.add('mal'); const p = porque(r, mal), t = r.tubos.findIndex(t => t.a === mal && t.tapon); if (cfg.dos && metas.includes(mal)) nota = 'Eran esos dos, en *otro orden*'; else if (p === 'tapado' && t >= 0) { nota = 'El tuyo tenía la cañería *tapada*'; kit.apunta(tapones[t], 'Tapada', 'no', 0); } else nota = p === 'sale' ? 'Al tuyo *se le sale* el agua' : p === 'tapado' ? 'Al tuyo *no le llega* agua' : 'El tuyo se llenaba *después*'; }
          kit.decir('Era *este*', nota || 'La próxima es tuya'); if (!quieto) repite(vasos[metas[0]], 'salta');
        }
        kit.avance(hechas / cfg.rondas); await reloj.espera(bien ? 1050 : 2300); kit.senal(null);
      }
      const pide = Math.ceil(cfg.rondas * .6), bien = vidas > 0 && aciertos >= pide; if (bien) son.gana();
      return { bien, fallos: 3 - vidas, puntos: Math.round(100 * aciertos / cfg.rondas), titulo: bien ? (aciertos === cfg.rondas ? '¡Ni una gota perdida!' : '¡Nivel ganado!') : 'Se te escapó el agua', nota: `Acertaste ${aciertos} de ${bien ? cfg.rondas : hechas}${bien ? '' : `. Necesitas ${pide}`}` };
    },
    destruir() { toca = null; ojo.disconnect(); suelta(); },
    prueba: () => ({ vasos: r && !zona.classList.contains('tapada') ? r.orden.slice(0, cfg.dos ? 2 : 1) : null }),
  };
}
