// Coordinación: un auto por mano. Toca cada lado para que el suyo cambie de carril.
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
      lista.push({ lado, carril: entero(azar, 0, 1), t, estrella: cfg.estrellas && azar() < 0.35 });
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

  function auto(x, y, k, color, claro, incl = 0) {
    g.save(); g.translate(x, y); g.rotate(incl); g.scale(k, k);
    g.fillStyle = '#05061a88'; g.fillRect(-0.2, -0.02, 0.4, 0.07);
    g.fillStyle = '#0b0c20'; g.fillRect(-0.19, -0.1, 0.09, 0.13); g.fillRect(0.1, -0.1, 0.09, 0.13);
    g.fillStyle = color; g.fillRect(-0.18, -0.17, 0.36, 0.15); g.fillStyle = claro; g.fillRect(-0.18, -0.19, 0.36, 0.035);
    g.fillStyle = color; g.fillRect(-0.13, -0.29, 0.26, 0.1); g.fillStyle = '#141433'; g.fillRect(-0.105, -0.27, 0.21, 0.07);
    g.fillStyle = '#ff2b4e'; g.fillRect(-0.165, -0.125, 0.08, 0.035); g.fillRect(0.085, -0.125, 0.08, 0.035);
    g.restore();
  }
  function valla(x, y, k) {
    g.save(); g.translate(x, y); g.scale(k, k);
    g.fillStyle = '#f4f1ff'; g.fillRect(-0.2, -0.24, 0.4, 0.16);
    g.fillStyle = '#ff3b3b'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.2 + i * 0.1, -0.08); g.lineTo(-0.15 + i * 0.1, -0.24); g.lineTo(-0.1 + i * 0.1, -0.24); g.lineTo(-0.15 + i * 0.1, -0.08); g.fill(); }
    g.fillStyle = '#c9c4e8'; g.fillRect(-0.16, -0.08, 0.04, 0.09); g.fillRect(0.12, -0.08, 0.04, 0.09); g.restore();
  }
  function estrella(x, y, k) {
    g.fillStyle = '#ffd23f'; g.strokeStyle = '#fff6c9'; g.lineWidth = Math.max(1, k * 0.018); g.beginPath();
    for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.065 : 0.15) * k, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y - 0.17 * k + Math.sin(a) * r); }
    g.closePath(); g.fill(); g.stroke();
  }
  function pintar(dt) {
    if (!W) return;
    if (!quieto || corre) avance = (avance + dt / (cfg?.tarda || 2200)) % 1;
    const c = g.createLinearGradient(0, 0, 0, H * 0.34); c.addColorStop(0, '#140a3a'); c.addColorStop(1, '#5b1d7e');
    g.fillStyle = c; g.fillRect(0, 0, W, H * 0.34);
    g.fillStyle = '#ff5fa2'; g.beginPath(); g.arc(W / 2, H * 0.3, Math.min(W * 0.2, 110), Math.PI, 0); g.fill();
    g.fillStyle = '#5b1d7e'; for (let i = 0; i < 4; i++) g.fillRect(0, H * 0.3 - 12 - i * 17, W, 3 + (3 - i));
    g.fillStyle = '#0b0a26'; g.fillRect(0, H * 0.3, W, H);
    for (const t of torres.map(t => ({ ...t, u: (t.z + avance) % 1 * 1.15 })).sort((a, b) => a.u - b.u)) {
      const [x, y, k] = punto(t.lado * t.lej, t.u), w = k * 0.5, h = k * t.alto * 1.5, x0 = t.lado < 0 ? x - w : x;
      g.fillStyle = '#17123f'; g.fillRect(x0, y - h, w, h);
      g.fillStyle = t.col; g.fillRect(t.lado < 0 ? x - w * 0.06 : x, y - h, w * 0.06, h); g.fillRect(x0, y - h, w, w * 0.05);
      g.globalAlpha = 0.6; for (let i = 0; i < 6; i++) if ((i * 5 + t.lej * 40 | 0) % 3) g.fillRect(x0 + w * (0.2 + (i % 2) * 0.38), y - h + w * (0.25 + (i >> 1) * 0.35), w * 0.18, w * 0.14); g.globalAlpha = 1;
    }
    for (const l of [0, 1]) {
      const a = l ? 0.02 : -1.02, b = l ? 1.02 : -0.02, borde = l ? '#2fe0e3' : '#ff5a86';
      const [x1, y1] = punto(a, 0), [x2] = punto(b, 0), [x3, y3] = punto(b, 1.13), [x4] = punto(a, 1.13);
      g.fillStyle = '#1a1746'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y1); g.lineTo(x3, y3); g.lineTo(x4, y3); g.fill();
      g.strokeStyle = borde; g.lineWidth = 4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x4, y3); g.moveTo(x2, y1); g.lineTo(x3, y3); g.stroke();
      g.fillStyle = '#8f8adf';
      for (let i = 0; i < 9; i++) { const u = (i / 9 + avance) % 1 * 1.13, [p, q, k] = punto((a + b) / 2, u), [p2, q2, k2] = punto((a + b) / 2, Math.min(u + 0.045, 1.13)); g.beginPath(); g.moveTo(p - k * 0.012, q); g.lineTo(p + k * 0.012, q); g.lineTo(p2 + k2 * 0.012, q2); g.lineTo(p2 - k2 * 0.012, q2); g.fill(); }
    }
    for (const o of obs.slice().reverse()) {
      const u = 1 - (o.t - hora) / cfg.tarda;
      if (u <= 0 || u > 1.13 || o.hecho === 'tomada') continue;
      const [x, y, k] = punto(xDe(o.lado, o.carril), u);
      (o.estrella ? estrella : valla)(x, y, k);
    }
    autos.forEach((a, l) => {
      const antes = a.x, meta = xDe(l, a.carril);
      a.x += (meta - a.x) * (1 - Math.exp(-dt / 48));
      const [x, y, k] = punto(a.x, 1);
      g.globalAlpha = a.golpe > 0 && Math.floor(a.golpe / 80) % 2 ? 0.35 : 1; a.golpe = Math.max(0, a.golpe - dt);
      auto(x, y, k, l ? '#1fb9c9' : '#ff4a5e', l ? '#9ff6f4' : '#ffc0b8', (a.x - antes) * 1.4); g.globalAlpha = 1;
    });
    destello = Math.max(0, destello - dt / 350);
    if (destello && !quieto) { g.fillStyle = `rgba(255,60,80,${destello * 0.3})`; g.fillRect(0, 0, W, H); }
  }
  function choque(l) { fallos++; kit.vidas(3 - fallos); if (l !== null) autos[l].golpe = 700; destello = 1; son.golpe(); kit.vibrar(130); if (fallos >= 3) acabar(); }
  function acabar() { corre = false; avisar?.(); }
  reloj.cadaCuadro(dt => {
    if (corre) {
      hora += dt; kit.avance(Math.min(1, hora / fin));
      for (const o of obs) {
        if (o.hecho || o.t > hora) continue;
        // Se decide al llegar, según dónde se ve el auto y no solo el toque.
        const mismo = Math.abs(autos[o.lado].x - xDe(o.lado, o.carril)) < 0.25;
        if (o.estrella) { o.hecho = mismo ? 'tomada' : 'pasó'; if (mismo) son.acierto(); else choque(null); }
        else { o.hecho = 'pasó'; if (mismo) choque(o.lado); }
        if (!corre) break;
      }
      if (corre && hora >= fin) acabar();
    }
    pintar(dt);
  });
  function mover(l) { if (!corre || reloj.pausado) return; autos[l].carril ^= 1; son.toque(); }
  [...mandos.children].forEach((b, l) => { b.onpointerdown = e => { e.preventDefault(); mover(l); }; b.onclick = e => { if (e.detail === 0) mover(l); }; });
  const tecla = e => { if (e.repeat) return; const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') mover(0); if (k === 'arrowright' || k === 'l') mover(1); };
  addEventListener('keydown', tecla);

  return {
    preparar(n, azar) {
      cfg = nivelAutos(n); obs = camino(cfg, azar); hora = 0; fallos = 0; corre = false; fin = cfg.dura * 1000 + 500;
      autos = [0, 1].map(l => ({ carril: l, x: xDe(l, l), golpe: 0 }));
    },
    muestra() { hora = 2100; },
    async jugar(n) {
      hora = 0; kit.vidas(3); mandos.classList.add('ver');
      kit.decir('Un pulgar por auto', cfg.estrellas ? 'Esquiva las vallas y atrapa las estrellas' : 'Toca cada lado para cambiar de carril');
      await reloj.espera(1900);
      kit.decir(''); kit.golpe('¡YA!'); son.ya(); mandos.classList.remove('ver');
      await new Promise(ok => { avisar = ok; corre = true; });
      const bien = fallos < 3;
      if (bien) son.gana();
      await reloj.espera(600);
      return { bien, puntos: bien ? 100 - fallos * 20 : Math.round(50 * hora / fin), titulo: bien ? (fallos ? '¡Llegaron los dos!' : '¡Recorrido limpio!') : 'Tres errores', nota: bien ? '' : `Aguantaste ${Math.round(hora / 1000)} de ${Math.round(fin / 1000)} segundos` };
    },
    destruir() { ojo.disconnect(); removeEventListener('keydown', tecla); corre = false; },
    prueba: () => { const sig = [0, 1].map(l => obs.find(o => !o.hecho && o.lado === l && o.t - hora < cfg.cada * 0.7)); return { mover: sig.map((o, l) => corre && !!o && (o.estrella ? o.carril !== autos[l].carril : o.carril === autos[l].carril)) }; },
  };
}
