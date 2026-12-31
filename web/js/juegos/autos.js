// Coordinación: un auto por mano. Toca cada lado para que el suyo cambie de carril.
import { pedazos } from '../efectos.js';
import { entero, elegir } from '../base/azar.js';

export function nivelAutos(n) {
  return { dura: Math.min(15 + n * 1.5, 32), tarda: Math.max(2300 - n * 115, 1150), cada: Math.max(1150 - n * 60, 520), estrellas: n >= 3 };
}
// Obstáculos con el tiempo en que llegan al auto. Los lados van desfasados: ahí está la gracia.
export function camino(cfg, azar) {
  const lista = [];
  for (const lado of [0, 1]) {
    let t = cfg.tarda + 300 + lado * cfg.cada * 0.5;
    while (t < cfg.dura * 1000) {
      lista.push({ lado, carril: entero(azar, 0, 1), t, estrella: cfg.estrellas && azar() < (cfg.lluvia ? 0.75 : 0.35) });
      t += cfg.cada * (0.85 + azar() * 0.6);
    }
  }
  return lista.sort((a, b) => a.t - b.t);
}

export default async function crear({ caja, reloj, kit, quieto }) {
  const { son } = kit;
  const lienzo = document.createElement('canvas');
  lienzo.className = 'lleno'; lienzo.setAttribute('aria-hidden', 'true');
  const mandos = document.createElement('div');
  mandos.className = 'mandos';
  mandos.innerHTML = '<button type="button" aria-label="Mover el auto izquierdo"></button><button type="button" aria-label="Mover el auto derecho"></button>';
  caja.append(lienzo, mandos);
  const g = lienzo.getContext('2d');
  let W = 0, H = 0, cfg, obs = [], hora = 0, corre = false, fin = 0, fallos = 0, avisar = null, avance = 0, destello = 0;
  let autos = [];
  const torres = Array.from({ length: 34 }, (_, i) => ({ z: i / 17 % 1, lado: i < 17 ? -1 : 1, alto: 0.5 + (i * 7919 % 100) / 90, col: ['#ff3d8b', '#29d3d6', '#7a4dff', '#ffb13d'][i % 4], lej: 1.45 + (i * 31 % 10) / 9 }));

  const medir = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = lienzo.clientWidth; H = lienzo.clientHeight;
    lienzo.width = W * d; lienzo.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  };
  const ojo = new ResizeObserver(medir); ojo.observe(lienzo); medir();

  // u: 0 en el horizonte, 1 junto a los autos.
  const esc = u => 1 / (1 + (1 - u) * 7);
  const punto = (x, u) => { const s = esc(u), hz = H * 0.3, y0 = H * 0.8, m = Math.min(W * 0.44, 300); const k = (s - esc(0)) / (1 - esc(0)); return [W / 2 + x * m * s, hz + (y0 - hz) * k, s * m]; };
  const xDe = (lado, carril) => (lado ? 0.27 : -0.77) + carril * 0.5;

  const IMG = {}; for (const n of ['auto-rojo', 'auto-cian', 'valla', 'estrella', 'edificio-0', 'edificio-1', 'edificio-2']) { IMG[n] = new Image(); IMG[n].src = `img/3d/${n}.webp`; }
  const foto = (n, x, y, t, pie) => { if (IMG[n].naturalWidth) g.drawImage(IMG[n], x - t / 2, y - t * pie, t, t); };
  const sombra = (x, y, a, b) => { g.fillStyle = '#04031899'; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const brillo = (x, y, r, c, f = .5) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, '#0000'); g.globalCompositeOperation = 'lighter'; g.globalAlpha = f; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  function auto(x, y, k, l, incl, a) {
    const t = k * .57, c = l ? '#2fe0e3' : '#ff5a86';
    // luz de los focos sobre la pista, hacia adelante
    const q = g.createLinearGradient(0, y - k * .2, 0, y - k * 1.1), cx = x + (W / 2 - x) * .34; q.addColorStop(0, '#fff3c426'); q.addColorStop(1, '#fff3c400'); g.fillStyle = q; for (const an of [1, .72, .46]) { g.beginPath(); g.moveTo(x - t * .3 * an, y - k * .2); g.lineTo(x + t * .3 * an, y - k * .2); g.lineTo(cx + k * .23 * an, y - k * 1.1); g.lineTo(cx - k * .23 * an, y - k * 1.1); g.fill(); }
    brillo(x, y - k * .02, k * .42, c, .55); sombra(x, y, t * .43, t * .1);
    g.save(); g.globalAlpha = a; g.translate(x, y + Math.sin(hora / 55 + l * 2) * k * .004); g.rotate(incl); foto(l ? 'auto-cian' : 'auto-rojo', 0, 0, t, .885); g.restore();
    brillo(x - t * .26, y - t * .23, k * .11, '#ff2a48', .8); brillo(x + t * .26, y - t * .23, k * .11, '#ff2a48', .8);
  }
  const valla = (x, y, k) => { sombra(x, y, k * .2, k * .035); foto('valla', x, y, k * .5, .86); };
  const estrella = (x, y, k) => { const f = 1 + .06 * Math.sin(hora / 130); sombra(x, y, k * .1, k * .025); brillo(x, y - k * .2, k * .3, '#ffc93c', .6); foto('estrella', x, y - k * .04, k * .34 * f, .9); };
  function pintar(dt) {
    if (!W) return;
    if (!quieto || corre) avance = (avance + dt / (cfg?.tarda || 2200)) % 1;
    const hz = H * 0.3, c = g.createLinearGradient(0, 0, 0, hz + 6); c.addColorStop(0, '#0d0830'); c.addColorStop(.55, '#43177a'); c.addColorStop(1, '#d2458f');
    g.fillStyle = c; g.fillRect(0, 0, W, hz + 6);
    g.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { g.globalAlpha = .25 + (i * 37 % 10) / 16; g.fillRect((i * 173 % 997) / 997 * W, (i * 311 % 991) / 991 * hz * .62, 1 + i % 2, 1 + i % 2); } g.globalAlpha = 1;
    const rs = Math.min(W * 0.21, 115); brillo(W / 2, hz - rs * .35, rs * 2.3, '#ff5fa2', .55);
    const s1 = g.createLinearGradient(0, hz - rs, 0, hz); s1.addColorStop(0, '#ffd45c'); s1.addColorStop(.55, '#ff7a5e'); s1.addColorStop(1, '#ff3d8b'); g.save(); g.beginPath(); g.arc(W / 2, hz, rs, Math.PI, 0); g.clip(); g.fillStyle = s1; let yb = hz - rs; for (let i = 4; i >= 0; i--) { const yy = hz - 9 - i * 15; g.fillRect(W / 2 - rs, yb, rs * 2, yy - yb); yb = yy + 5.5 - i; } g.fillRect(W / 2 - rs, yb, rs * 2, hz - yb); g.restore();
    const su = g.createLinearGradient(0, hz, 0, H); su.addColorStop(0, '#5a1f6e'); su.addColorStop(.25, '#1d1147'); su.addColorStop(1, '#0a0824'); g.fillStyle = su; g.fillRect(0, hz, W, H);
    // suelo de la ciudad: una grilla que avanza con la pista
    g.strokeStyle = '#8a5cff'; g.lineWidth = 1; for (let i = 0; i < 12; i++) { const u = (i / 12 + avance) % 1 * 1.13, [, yy] = punto(0, u); g.globalAlpha = .34 * u; g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); } g.globalAlpha = .16; g.beginPath(); for (let i = -9; i <= 9; i++) { const [a1, b1] = punto(i * 1.02, 0), [a2, b2] = punto(i * 1.02, 1.13); g.moveTo(a1, b1); g.lineTo(a2, b2); } g.stroke(); g.globalAlpha = 1;
    for (const t of torres.map((t, i) => ({ ...t, i, u: (t.z + avance) % 1 * 1.15 })).sort((a, b) => a.u - b.u)) {
      const [x, y, k] = punto(t.lado * t.lej, t.u), im = IMG[`edificio-${t.i % 3}`], w = k * .86, h = w * im.naturalHeight / im.naturalWidth * (.86 + t.alto * .2); if (!im.naturalWidth) continue;
      g.globalAlpha = Math.min(1, t.u * 5); g.save(); g.translate(x + t.lado * w * .42, y); if (t.lado > 0) g.scale(-1, 1);
      g.save(); g.translate(w * .04, -w * .17); g.scale(w * .72, w * .27); const q = g.createRadialGradient(0, 0, .5, 0, 0, 1); q.addColorStop(0, 'rgba(6,3,28,.85)'); q.addColorStop(1, 'rgba(6,3,28,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
      g.drawImage(im, -w / 2, -h, w, h); g.restore(); g.globalAlpha = 1;
    }
    for (const l of [0, 1]) {
      const a = l ? 0.02 : -1.02, b = l ? 1.02 : -0.02, borde = l ? '#2fe0e3' : '#ff5a86';
      const [x1, y1] = punto(a, 0), [x2] = punto(b, 0), [x3, y3] = punto(b, 1.13), [x4] = punto(a, 1.13);
      const pq = g.createLinearGradient(0, y1, 0, y3); pq.addColorStop(0, '#5a2a78'); pq.addColorStop(.3, '#2b2160'); pq.addColorStop(1, '#17133f'); g.fillStyle = pq; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y1); g.lineTo(x3, y3); g.lineTo(x4, y3); g.fill();
      for (const [lw, al] of [[13, .18], [7, .32], [2.5, 1]]) { g.globalAlpha = al; g.strokeStyle = al === 1 ? '#fff' : borde; g.lineWidth = lw; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x4, y3); g.moveTo(x2, y1); g.lineTo(x3, y3); g.stroke(); } g.globalAlpha = 1;
      g.fillStyle = '#8f8adf';
      for (let i = 0; i < 9; i++) { const u = (i / 9 + avance) % 1 * 1.13, [p, q, k] = punto((a + b) / 2, u), [p2, q2, k2] = punto((a + b) / 2, Math.min(u + 0.045, 1.13)); g.beginPath(); g.moveTo(p - k * 0.012, q); g.lineTo(p + k * 0.012, q); g.lineTo(p2 + k2 * 0.012, q2); g.lineTo(p2 - k2 * 0.012, q2); g.fill(); }
    }
    // Lo que viene se dibuja detrás de los autos; lo que ya pasó, delante. Una valla chocada se rompe.
    const obstaculos = paso => { for (const o of obs.slice().reverse()) {
      const u = 1 - (o.t - hora) / cfg.tarda;
      if (u <= 0 || u > 1.13 || u > 1 !== paso || o.hecho === 'tomada' || o.hecho === 'rota') continue;
      const [x, y, k] = punto(xDe(o.lado, o.carril), u);
      (o.estrella ? estrella : valla)(x, y, k);
    } };
    obstaculos(false);
    autos.forEach((a, l) => {
      const antes = a.x, meta = xDe(l, a.carril);
      a.x += (meta - a.x) * (1 - Math.exp(-dt / 48));
      const [x, y, k] = punto(a.x, 1);
      const al = a.golpe > 0 && Math.floor(a.golpe / 80) % 2 ? 0.35 : 1; a.golpe = Math.max(0, a.golpe - dt);
      auto(x + (a.golpe > 0 && !quieto ? Math.sin(a.golpe / 22) * k * .02 : 0), y, k, l, (a.x - antes) * 1.4, al);
    });
    obstaculos(true);
    destello = Math.max(0, destello - dt / 350);
    if (destello && !quieto) { g.fillStyle = `rgba(255,60,80,${destello * 0.3})`; g.fillRect(0, 0, W, H); }
  }
  function choque(l) { fallos++; kit.vidas(3 - fallos); if (l !== null) autos[l].golpe = 700; destello = 1; son.golpe(); kit.vibrar(130); if (fallos >= 3) acabar(); }
  let solo = false, esquivadas = 0, luces = 0, cron = null;
  let nota = 0; const avisa = t => { const yo = ++nota; kit.decir('', t); reloj.espera(1000).then(() => { if (yo === nota && corre) kit.decir(''); }); };
  function acabar() { corre = false; avisar?.(); }
  reloj.cadaCuadro(dt => {
    if (corre) {
      hora += dt; cron?.(Math.min(1, hora / fin));
      for (const o of obs) {
        if (o.hecho || o.t > hora) continue;
        // Se decide al llegar, según dónde se ve el auto y no solo el toque.
        const mismo = Math.abs(autos[o.lado].x - xDe(o.lado, o.carril)) < 0.25;
        if (o.estrella) { o.hecho = mismo ? 'tomada' : 'pasó'; if (mismo) { const [x, y] = punto(autos[o.lado].x, 1); kit.donde(x, y - 40); luces++; son.acierto(); } else { choque(null); if (fallos < 3) avisa('Se te fue una *estrella*'); } }
        else { o.hecho = mismo ? 'rota' : 'pasó'; if (!mismo) { esquivadas++; son.pasa(); } if (mismo) { const [x, y] = punto(autos[o.lado].x, 1), q = lienzo.getBoundingClientRect(); pedazos(q.left + x, q.top + y - 20); choque(o.lado); } }
        if (!corre) break;
      }
      if (corre && hora >= fin) acabar();
    }
    if (solo) {
      hora += dt; for (const o of obs) if (!o.hecho && o.t <= hora) o.hecho = o.estrella ? 'tomada' : 'pasó';
      autos.forEach((a, l) => { const o = obs.find(o => !o.hecho && o.lado === l && o.t - hora < cfg.tarda * .42); if (o && (o.estrella ? o.carril !== a.carril : o.carril === a.carril)) { a.carril ^= 1; const [x, y] = punto(xDe(l, a.carril), 1); kit.mano(x, y - 8); const m = document.getElementById('mano'); m.classList.remove('toca'); void m.offsetWidth; m.classList.add('toca'); } });
    }
    pintar(dt);
    // En los primeros niveles, el lado que tiene que moverse avisa a tiempo.
    if (corre && kit.aprende) [...mandos.children].forEach((b, l) => { const o = obs.find(o => !o.hecho && o.lado === l && o.t - hora < cfg.tarda * .5); b.classList.toggle('avisa', !!o && (o.estrella ? o.carril !== autos[l].carril : o.carril === autos[l].carril)); });
  });
  function mover(l) { if (!corre || reloj.pausado) return; autos[l].carril ^= 1; son.toque(); }
  [...mandos.children].forEach((b, l) => { b.onpointerdown = e => { e.preventDefault(); mover(l); }; b.onclick = e => { if (e.detail === 0) mover(l); }; });
  const tecla = e => { if (e.repeat) return; const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') mover(0); if (k === 'arrowright' || k === 'l') mover(1); };
  addEventListener('keydown', tecla);

  return {
    preparar(n, azar, esp) {
      solo = false; cfg = nivelAutos(n); cfg.lluvia = esp; obs = camino(cfg, azar); hora = 0; fallos = 0; corre = false; fin = cfg.dura * 1000 + 500;
      autos = [0, 1].map(l => ({ carril: l, x: xDe(l, l), golpe: 0 }));
    },
    muestra() { hora = 2100; },
    // El piloto automático juega; la mano marca qué lado se toca.
    async demo() { hora = 0; fallos = 0; obs.forEach(o => { o.hecho = null; }); solo = true; for (const i of [0, 1, 2]) { kit.paso(i); await reloj.espera(2600); } solo = false; },
    async jugar(n) {
      hora = 0; kit.vidas(3); mandos.classList.add('ver');
      kit.turno('mira', 'Prepárate'); kit.decir('Un *pulgar* por auto', cfg.estrellas ? '*Esquiva* las vallas y *atrapa* las estrellas' : '*Toca* cada lado para cambiar de carril'); esquivadas = luces = 0; cron = kit.tiempo(fin);
      await reloj.espera(2300);
      kit.turno('tuya', 'Maneja'); kit.decir(''); mandos.classList.remove('ver');
      await new Promise(ok => { avisar = ok; corre = true; });
      [...mandos.children].forEach(b => b.classList.remove('avisa'));
      const bien = fallos < 3;
      if (bien) son.gana();
      await reloj.espera(600);
      return { bien, puntos: bien ? 100 - fallos * 20 : Math.round(50 * hora / fin), titulo: bien ? (fallos ? '¡Llegaste!' : '¡Sin errores!') : 'Sin vidas', fallos, nota: bien ? (cfg.lluvia ? `Atrapaste ${luces} estrellas` : `Esquivaste ${esquivadas} vallas`) : `Aguantaste ${Math.round(hora / 1000)} de ${Math.round(fin / 1000)} segundos` };
    },
    destruir() { ojo.disconnect(); removeEventListener('keydown', tecla); corre = false; },
    prueba: () => { const sig = [0, 1].map(l => obs.find(o => !o.hecho && o.lado === l && o.t - hora < cfg.cada * 0.7)); return { mover: sig.map((o, l) => corre && !!o && (o.estrella ? o.carril !== autos[l].carril : o.carril === autos[l].carril)) }; },
  };
}
