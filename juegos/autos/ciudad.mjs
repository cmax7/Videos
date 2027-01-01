// Ciudad de neon de autos-10: menos cosas y mejor hechas. Torres limpias de vidrio con pisos iluminados por franjas, aristas de luz (cian a la izquierda, magenta a la derecha), zocalo encendido y una segunda fila que se pierde en la bruma.
import * as THREE from 'three';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rn = s => { let k = s * 7919 + 13; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export const NEON_LIMPIO = { top: '#050a33', mid: '#3b1c9e', low: '#ff6a9a', fog: '#35209a', road: '#090b1d', edge: '#19dcff', edge2: '#ff3fb4', amb: '#a9a4ff', sun: '#ffd0b4' };
export function ciudadLimpia(put, side, basic, lam, add, glowTex) {
  const IZ = '#22d8ff', DE = '#ff46b8', TONO = [['#ffdca8', '#ffc27e'], ['#a5ecff', '#63cfff'], ['#ffd0ec', '#ff9fd8'], ['#ffe6bd', '#8fe0ff']];
  // 48 x 15 m de fachada: 6 columnas y 12 pisos; las luces van por grupos, como oficinas de verdad
  const fach = [0, 1, 2, 3].map(k => lienzo(768, 1536, (x, w, h) => { const r = rn(k + 21), cx = 5, cy = 12, aw = w / cx, ah = h / cy;
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, ['#2b2a8a', '#1f3a8e', '#3b2590', '#24318a'][k]); g.addColorStop(1, ['#141547', '#10224f', '#1f1450', '#131c4c'][k]); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let b = 0; b < cy; b++) { const grupo = r() < .5, a0 = Math.floor(r() * 3), a1 = a0 + 2 + Math.floor(r() * 3), c = TONO[k][r() < .75 ? 0 : 1];
      for (let a = 0; a < cx; a++) { const X = a * aw + aw * .10, Y = b * ah + ah * .20, A = aw * .80, B = ah * .58, on = grupo && a >= a0 && a < a1, v = x.createLinearGradient(0, Y, 0, Y + B);
        if (on) { const f = .62 + .38 * r(); x.save(); x.shadowColor = c; x.shadowBlur = 26; x.globalAlpha = f; v.addColorStop(0, '#fff6e6'); v.addColorStop(.35, c); v.addColorStop(1, TONO[k][1]); x.fillStyle = v; x.beginPath(); x.roundRect(X, Y, A, B, 8); x.fill(); x.restore(); }
        else { v.addColorStop(0, 'rgba(150,170,255,.30)'); v.addColorStop(.5, 'rgba(90,100,220,.12)'); v.addColorStop(1, 'rgba(10,10,50,.30)'); x.fillStyle = v; x.beginPath(); x.roundRect(X, Y, A, B, 8); x.fill(); } }
      x.fillStyle = 'rgba(190,200,255,.10)'; x.fillRect(0, b * ah, w, 7); } }));
  const mat = fach.map(t => basic({ map: t, color: new THREE.Color().setScalar(.80) })), lejos = fach.map(t => basic({ map: t, color: new THREE.Color('#9a8cff').multiplyScalar(.50) }));
  const zoc = [0, 1].map(k => lienzo(512, 160, (x, w, h) => { const c = k ? DE : IZ, g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0d0f33'); g.addColorStop(.18, '#0d0f33'); g.addColorStop(.2, '#fff0dc'); g.addColorStop(.62, k ? '#ff9fcf' : '#8fdcff'); g.addColorStop(1, c); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#0d0f33'; for (let i = 0; i <= 4; i++) x.fillRect(i * w / 4 - 9, 0, 18, h); })).map(t => basic({ map: t, color: new THREE.Color().setScalar(.50) }));
  const luz = [IZ, DE].map(c => basic({ color: new THREE.Color(c).multiplyScalar(.82) })), osc = basic({ color: '#0c0e30' });
  const torre = (w, h, d, seg = 4) => { const g = new THREE.BoxGeometry(w, h, d, 1, 1, seg), u = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < u.count; i++) { const techo = Math.abs(n.getY(i)) > .5; u.setXY(i, techo ? .02 : u.getX(i), techo ? .005 : u.getY(i) * Math.round(h / 4) / 12); } return g; };
  const caja = (g, w, h, d, m, x, y, z, seg = 1) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d, 1, 1, seg), m); q.position.set(x, y, z); g.add(q); return q; };
  put((i, R) => { const g = new THREE.Group(), s = side(i), n = s < 0 ? 0 : 1, h = [28, 44, 34, 56, 38][i % 5] + R() * 6, w = 13, x = s * (19 + w / 2), k = (i * 3 + n) % 4;
    const t = new THREE.Mesh(torre(w, h, 14.6), mat[k]); t.position.set(x, h / 2 + 5, 0); g.add(t); caja(g, w + 1.2, 5, 15.4, zoc[n], x, 2.5, 0, 4); caja(g, w + 1.8, .42, 15.8, luz[n], x, 5.2, 0, 4);
    const ex = x - s * w / 2; for (const z of [-7.3, 7.3]) caja(g, .30, h, .30, luz[n], ex, h / 2 + 5, z); caja(g, w + .4, .30, 15, luz[n], x, h + 5.1, 0, 4);
    if (i % 5 === 1 || i % 5 === 3) { const c = new THREE.Mesh(torre(w * .6, 12, 9, 2), mat[(k + 1) % 4]); c.position.set(x + s * 1.6, h + 11, 0); g.add(c); caja(g, w * .6 + .4, .26, 9.4, luz[n], x + s * 1.6, h + 17.1, 0, 2); } return g; }, 40, 8.5);
  // segunda fila: siluetas altas que dan profundidad
  put((i, R) => { const g = new THREE.Group(), s = side(i), h = 62 + R() * 34, t = new THREE.Mesh(torre(18, h, 20, 3), lejos[i % 4]); t.position.set(s * (44 + R() * 9), h / 2, 0); g.add(t); return g; }, 16, 21.3, false);
  // pocos letreros, grandes y legibles, siempre mirando a quien viene
  const W_ = ['FOCO', 'NEJO', 'OJOS', 'MENTE'];
  put(i => { const word = W_[i % 4], s = side(i), c = s < 0 ? IZ : DE, t = lienzo(256, 1024, (x, w, h) => { x.fillStyle = '#0a0c2c'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 54); x.fill(); x.strokeStyle = c; x.lineWidth = 14; x.shadowColor = c; x.shadowBlur = 26; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 42); x.stroke(); x.textAlign = 'center'; x.textBaseline = 'middle'; const k = (h - 130) / word.length; x.font = `${Math.min(170, k * .86)}px Russo`; for (const p of [0, 1]) { x.fillStyle = p ? '#fff8f0' : c; [...word].forEach((q, j) => x.fillText(q, w / 2, 68 + k * (j + .5))); } });
    const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 14.4), basic({ map: t, color: new THREE.Color().setScalar(.72) })); m.position.set(s * 16.6, 17, .32); g.add(m); caja(g, 3.6, 14.4, .5, osc, s * 16.6, 17, 0); caja(g, 2.4, .3, .3, osc, s * 18.3, 21, 0); return g; }, 4, 85);
  // faroles finos con su charco de luz
  const poste = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0, 6, 0], [-.5, 8.6, 0], [-3.1, 9.4, 0]].map(p => new THREE.Vector3(...p))), 18, .12, 8), lamp = basic({ color: new THREE.Color('#ffeed2').multiplyScalar(.85) }), pm = lam({ color: '#232658' });
  put(i => { const g = new THREE.Group(), s = side(i), q = new THREE.Group(); q.add(new THREE.Mesh(poste, pm)); const l = new THREE.Mesh(new THREE.BoxGeometry(1.7, .16, .5), lamp); l.position.set(-3.0, 9.3, 0); q.add(l); q.position.x = s * 10.6; if (s < 0) q.rotation.y = Math.PI; g.add(q); return g; }, 10, 34);
  // vereda lisa a cada lado: une la pista con los edificios
  const ver = [0, 1].map(k => lienzo(512, 512, (x, w, h) => { const c = k ? ['#e0409c', '#8a2a90', '#2a1658', '#15123f'] : ['#22b4dc', '#2470b8', '#16296c', '#10143f'], g = x.createLinearGradient(k ? w : 0, 0, k ? 0 : w, 0); [0, .22, .62, 1].forEach((q, i) => g.addColorStop(q, c[i])); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(8,8,40,.28)'; for (const a of [.27, .54, .81]) x.fillRect(a * w, 0, 4, h); x.fillRect(0, 0, w, 4); x.fillRect(0, h / 2, w, 4); })).map(t => basic({ map: t, color: new THREE.Color().setScalar(.62) })), pv = new THREE.PlaneGeometry(9.6, 9, 1, 4).rotateX(-Math.PI / 2);
  put(() => { const g = new THREE.Group(); for (const n of [0, 1]) { const m = new THREE.Mesh(pv, ver[n]); m.position.set((n ? 1 : -1) * 13.6, .04, 0); g.add(m); } return g; }, 38, 9, false, 0);
}
