// Puesta en escena nueva de las carreras (autos-09 en adelante): autos con pintura de verdad, avenida de neon, asfalto mojado y velocidad en los bordes.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { logo, hud as LH, h as lh } from '/motor/comun/hud.mjs';
export const ENV3 = {
  neon: { top: '#0a0530', mid: '#6a1290', low: '#ff6a5a', fog: '#4a1580', road: '#0b0a1c', edge: '#19dcff', edge2: '#ff3fb4', amb: '#a79bff', sun: '#ffc9a0' },
};
const lienzo = (w, h, f, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export const texLogo = lienzo(512, 512, x => { lh.clearRect(0, 0, 1080, 1920); logo(540, 540, 500, 1); x.drawImage(LH, 30, 30, 1020, 1020, 0, 0, 512, 512); lh.clearRect(0, 0, 1080, 1920); });

/* ---------- reflejo del barrio sobre la pintura ---------- */
export function entorno(gl) {
  const t = lienzo(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b0838'); g.addColorStop(.34, '#4a1486'); g.addColorStop(.49, '#ff7a6a'); g.addColorStop(.52, '#1a0c30'); g.addColorStop(1, '#06040e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const C = ['#19dcff', '#ff3fb4', '#ffd84a', '#ffffff', '#9d7bff']; for (let i = 0; i < 34; i++) { const a = (i * 97.3) % w, b = 60 + (i * 53) % 120, l = 50 + (i * 31) % 90; x.fillStyle = C[i % 5]; x.globalAlpha = .55; x.fillRect(a, b, 6 + i % 3 * 5, l); } x.globalAlpha = .9;
    x.fillStyle = '#fff'; for (const a of [140, 400, 660, 920]) x.fillRect(a, 34, 90, 12);
  }); t.mapping = THREE.EquirectangularReflectionMapping; const p = new THREE.PMREMGenerator(gl), r = p.fromEquirectangular(t).texture; p.dispose(); return r;
}

/* ---------- auto ---------- */
// casco por secciones: [z, medio ancho, y abajo, y arriba, cierre de arriba]
function casco(S, n = 5, N = 36) {
  const pos = [], uv = [], idx = [], p = (c, e) => Math.sign(c) * Math.abs(c) ** (2 / e); S.forEach(([z, w, a, b, tp = .12], j) => { for (let i = 0; i <= N; i++) { const q = i / N * 2 * Math.PI, c = Math.cos(q), s = Math.sin(q), y = p(s, n); pos.push(w * p(c, n) * (1 - tp * Math.max(0, y) ** 2), (a + b) / 2 + (b - a) / 2 * y, z); uv.push(i / N, j / (S.length - 1)); } });
  const M = N + 1; for (let j = 0; j < S.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * M + i; idx.push(a, a + 1, a + M, a + 1, a + M + 1, a + M); }
  for (const [j, f] of [[0, 1], [S.length - 1, 0]]) { const c = pos.length / 3, [z, , a, b] = S[j]; pos.push(0, (a + b) / 2, z); uv.push(.5, j ? 1 : 0); for (let i = 0; i < N; i++) { const k = j * M + i; f ? idx.push(c, k + 1, k) : idx.push(c, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const mueve = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g = g.index ? g.toNonIndexed() : g; g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
const caja = (w, h, l, x, y, z, r = .03, rx = 0) => mueve(new RoundedBoxGeometry(w, h, l, 2, Math.min(r, w / 2.1, h / 2.1, l / 2.1)), x, y, z, rx);
const une = L => mergeGeometries(L.map(g => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; }));
let G = null;
function piezas() {
  const lados = f => [-1, 1].map(f), rueda = (r, w) => { const g = new THREE.CylinderGeometry(r, r, w, 26); g.rotateZ(Math.PI / 2); return g; };
  return {
    casco: casco([[-2.02, .66, .30, .44, .05], [-1.94, .82, .24, .52, .08], [-1.7, .90, .20, .62, .12], [-1.25, .96, .18, .74, .16], [-.8, .91, .18, .79, .16], [-.3, .87, .18, .82, .14], [.3, .88, .18, .88, .14], [.8, .95, .18, .95, .13], [1.25, 1.02, .18, 1.0, .12], [1.65, 1.02, .20, 1.01, .11], [1.9, .99, .26, .98, .09], [1.98, .95, .32, .93, .08]]),
    vidrio: casco([[-1.02, .60, .60, .74, .1], [-.55, .70, .6, 1.03, .26], [-.1, .73, .6, 1.24, .30], [.35, .74, .6, 1.27, .30], [.8, .72, .6, 1.15, .28], [1.25, .66, .6, 1.0, .2]], 3.2),
    techo: casco([[-.16, .50, 1.18, 1.262, .1], [-.05, .545, 1.18, 1.30, .1], [.35, .55, 1.18, 1.315, .1], [.55, .53, 1.16, 1.275, .1]], 4),
    // alas anchas atras y tomas de aire
    alas: une([...lados(s => caja(.13, .30, 1.15, s * .965, .74, 1.18, .06)), ...lados(s => caja(.10, .22, .95, s * .925, .56, -1.25, .05)), caja(1.92, .055, .40, 0, 1.36, 1.86, .025, .10), ...lados(s => caja(.05, .20, .44, s * .96, 1.33, 1.86, .02))]),
    negro: une([...lados(s => mueve(rueda(.50, .10), s * .955, .43, 1.22)), ...lados(s => mueve(rueda(.49, .10), s * .915, .42, -1.24)), ...lados(s => caja(.06, .34, .16, s * .55, 1.18, 1.84)), caja(1.78, .34, .08, 0, .73, 1.975, .03), caja(1.70, .20, .26, 0, .30, 1.93, .04), ...[-.5, -.25, 0, .25, .5].map(x => caja(.03, .20, .34, x, .28, 1.98, .01)), ...[0, 1, 2, 3, 4].map(i => caja(1.10 - i * .03, .035, .10, 0, 1.225 - i * .058, .72 + i * .15, .012, .35)), caja(1.50, .07, .22, 0, .22, -1.98, .02), ...lados(s => caja(.05, .16, .55, s * .985, .62, .42, .02)), ...lados(s => caja(.16, .10, .12, s * .90, .98, -.45, .04)), caja(.44, .03, .5, 0, .80, -1.05, .012, .10)]),
    goma: mueve(rueda(.42, .33), 0, 0, 0),
    aro: une([mueve(rueda(.27, .345), 0, 0, 0), ...[0, 1, 2, 3, 4].map(i => { const g = new THREE.BoxGeometry(.36, .50, .055); g.rotateX(i * Math.PI / 5); return g.toNonIndexed(); })]),
    cola: une([caja(1.70, .085, .05, 0, .80, 2.02, .02), ...lados(s => caja(.34, .10, .05, s * .66, .665, 2.02, .02))]),
    tubos: une([-.42, -.27, .27, .42].map(x => { const g = new THREE.CylinderGeometry(.065, .065, .10, 14); g.rotateX(Math.PI / 2); return mueve(g, x, .36, 2.09); })),
    faros: une([...lados(s => caja(.34, .05, .06, s * .60, .56, -1.93, .02)), ...lados(s => caja(.03, .03, 1.9, s * .93, .175, 0, .01))]),
  };
}
let M = null;
export function autoPro(env, add, glowTex, trailTex, estable) {
  if (!G) {
    G = piezas();
    // lineas de carroceria, franjas y rayones finos: el mismo dibujo en los ocho, para que nada delate a los dos elegidos
    const piel = lienzo(1024, 1024, (x, w, h) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#10111c'; for (const u of [.232, .268]) x.fillRect((u - .010) * w, 0, .020 * w, h);
      x.strokeStyle = 'rgba(8,8,18,.75)'; x.lineWidth = 3; for (const v of [.18, .43, .63, .80]) { x.beginPath(); x.moveTo(.02 * w, v * h); x.lineTo(.48 * w, v * h); x.stroke(); } for (const u of [.175, .325, .06, .44]) { x.beginPath(); x.moveTo(u * w, .16 * h); x.lineTo(u * w, .96 * h); x.stroke(); }
      let k = 7; const R = () => (k = (k * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { const a = R() * .5 * w, b = R() * h, l = 14 + R() * 60; x.strokeStyle = `rgba(20,20,40,${.10 + R() * .22})`; x.lineWidth = 1 + R(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + (R() - .5) * 10, b + l); x.stroke(); }
      const g = x.createLinearGradient(0, 0, w, 0); for (const [q, a] of [[0, .55], [.05, 0], [.45, 0], [.5, .55], [.75, .9], [1, .55]]) g.addColorStop(q, `rgba(14,12,24,${a})`); x.fillStyle = g; x.fillRect(0, 0, w, h);
    });
    const S = (o) => new THREE.MeshStandardMaterial({ envMap: env, ...o });
    M = { piel, vidrio: new THREE.MeshPhysicalMaterial({ color: '#05070f', roughness: .08, metalness: .2, envMap: env, envMapIntensity: 1.3 }), negro: S({ color: '#0a0b12', roughness: .5, metalness: .3, envMapIntensity: .5 }), goma: S({ color: '#08080c', roughness: .85, envMapIntensity: .25 }), aro: S({ color: '#c9cfe0', roughness: .25, metalness: 1, envMapIntensity: 1.2 }) };
  }
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b);
  const paint = new THREE.MeshPhysicalMaterial({ map: M.piel, metalness: .25, roughness: .42, clearcoat: 1, clearcoatRoughness: .05, envMap: env, envMapIntensity: .95 }), liso = paint.clone(); liso.map = null; liso.color = paint.color; liso.emissive = paint.emissive; const corte = { uP: { value: new THREE.Vector3(0, 0, -999) }, uN: { value: new THREE.Vector3(0, 0, 1) }, uB: { value: new THREE.Color() }, uBE: { value: new THREE.Color() }, uOn: { value: 0 } }; if (estable) for (const m of [paint, liso]) { m.onBeforeCompile = s => { Object.assign(s.uniforms, corte); s.vertexShader = 'varying vec3 vCorte;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vCorte = (modelMatrix * vec4(transformed, 1.)).xyz;'); s.fragmentShader = 'varying vec3 vCorte; uniform vec3 uP,uN,uB,uBE; uniform float uOn;\n' + s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'float dC = dot(vCorte - uP, uN), kC = uOn > .5 ? step(0., dC) : 1.; vec4 diffuseColor = vec4( mix(uB, diffuse, kC), opacity );').replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = mix(uBE, emissive, kC) + uOn * vec3(.9,.97,1.) * 1.3 * exp(-dC * dC * 26.);'); }; m.customProgramCacheKey = () => 'corte'; }
  const luz = c => new THREE.MeshBasicMaterial({ color: c }), tailM = luz('#ff1830'), jetM = luz('#fff'), faroM = luz('#fff');
  const arma = b => { const m = (geo, mat, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, z); b.add(q); return q; }; m(G.casco, paint); m(G.vidrio, M.vidrio); m(G.techo, liso); m(G.alas, liso); m(G.negro, M.negro); m(G.cola, tailM); m(G.tubos, jetM); m(G.faros, faroM); const r = []; for (const [x, z] of [[-.84, 1.22], [.84, 1.22], [-.77, -1.24], [.77, -1.24]]) { m(G.goma, M.goma, x, .42, z); r.push(m(G.aro, M.aro, x, .42, z)); } return r; };
  const R1 = arma(b), mg = new THREE.Group(), mb = new THREE.Group(); mg.scale.y = -1; mg.add(mb); g.add(mg); const ruedas = [...R1, ...arma(mb)];
  const flat = (w, l, mat, z, x = 0, y = .05) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); p.renderOrder = 3; g.add(p); return p; };
  const shadow = flat(2.7, 5.0, new THREE.MeshBasicMaterial({ map: glowTex, color: '#000', transparent: true, opacity: .75, depthWrite: false }), 0), glow = flat(5, 7.6, add(glowTex, .5), 0, 0, .06), rojo = flat(2.6, 5.4, add(trailTex, .5), 4.7, 0, .07); rojo.material.color.set('#ff1430');
  const trails = [-.74, .74].map(x => flat(.26, 1, add(trailTex, .9), 0, x, .8)), beam = flat(3.0, 8.5, add(trailTex, .35), -6.2, 0, .08); beam.scale.y = -1; beam.material.side = THREE.DoubleSide;
  const llamas = [-.345, .345].map(x => { const s = new THREE.Sprite(add(glowTex, 0)); s.material.color.set('#7fb8ff'); s.position.set(x, .36, 2.35); s.renderOrder = 5; g.add(s); return s; });
  return { corte, g, b, mb, ruedas, paint, liso, tail: { material: tailM }, jet: { material: jetM }, glow, trails, beam, shadow, rojo, llamas };
}

/* ---------- avenida de neon ---------- */
export function avenida(put, side, basic, lam, add, glowTex) {
  const C = ['#19dcff', '#ff3fb4', '#ffd84a', '#9d7bff', '#ff7a3a'], rn = s => { let k = s * 7919 + 13; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
  // fachadas: ventanas encendidas a distinta fuerza, losas, tuberias y manchas de humedad
  const fach = [0, 1, 2, 3, 4].map(k => { const r = rn(k + 1); return lienzo(512, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, ['#2a1a5c', '#1c2660', '#3a1a5e', '#182c5a', '#341a50'][k]); g.addColorStop(1, ['#5a2a8c', '#284a94', '#6e2a7a', '#205a8c', '#662e70'][k]); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const cx = [6, 5, 8, 4, 7][k], cy = [22, 18, 26, 16, 24][k], aw = w / cx, ah = h / cy; for (let b = 0; b < cy; b++) { x.fillStyle = 'rgba(4,3,14,.55)'; x.fillRect(0, b * ah, w, 5); const piso = r(); for (let a = 0; a < cx; a++) { const on = r() < (piso > .8 ? .95 : .42), q = [a * aw + aw * .16, b * ah + ah * .24, aw * .68, ah * .56]; x.fillStyle = 'rgba(6,5,20,.9)'; x.fillRect(...q); if (on) { x.globalAlpha = .35 + r() * .65; x.fillStyle = r() < .55 ? ['#ffd49a', '#9fe8ff', '#ffc27a', '#ffe9b8', '#ff9fd8'][k] : r() < .5 ? '#ffb765' : C[Math.floor(r() * 2)]; x.fillRect(...q); x.fillStyle = 'rgba(20,8,40,.45)'; if (r() < .5) x.fillRect(q[0], q[1], q[2], q[3] * (.2 + r() * .5)); if (r() < .3) x.fillRect(q[0] + q[2] * .46, q[1], q[2] * .08, q[3]); x.globalAlpha = 1; } } }
    for (let i = 0; i < 26; i++) { const a = r() * w, l = 90 + r() * 300, b = r() * h; const m = x.createLinearGradient(0, b, 0, b + l); m.addColorStop(0, 'rgba(4,3,14,.4)'); m.addColorStop(1, 'rgba(4,3,14,0)'); x.fillStyle = m; x.fillRect(a, b, 8 + r() * 26, l); }
  }); }).map(t => basic({ map: t }));
  const local = [0, 1, 2].map(k => { const r = rn(k + 40); return lienzo(512, 192, (x, w, h) => { x.fillStyle = '#0c0820'; x.fillRect(0, 0, w, h); for (let a = 0; a < 3; a++) { const c = C[(a + k) % 5], q = a * w / 3 + 10; const g = x.createLinearGradient(0, 40, 0, h); g.addColorStop(0, '#fff2d8'); g.addColorStop(1, c); x.fillStyle = g; x.globalAlpha = .92; x.fillRect(q, 62, w / 3 - 20, h - 74); x.globalAlpha = 1; x.fillStyle = '#120a26'; for (let i = 0; i < 4; i++) { const u = q + 14 + r() * (w / 3 - 60), t = 40 + r() * 40; x.fillRect(u, h - 12 - t, 12 + r() * 18, t); } x.fillRect(q + (w / 3 - 20) / 2 - 3, 62, 6, h - 74); x.fillStyle = c; for (let i = 0; i < 6; i++) if (i % 2) x.fillRect(q + i * (w / 3 - 20) / 6, 34, (w / 3 - 20) / 6, 22); else { x.fillStyle = '#fff'; x.fillRect(q + i * (w / 3 - 20) / 6, 34, (w / 3 - 20) / 6, 22); x.fillStyle = c; } } }); }).map(t => basic({ map: t, color: new THREE.Color().setScalar(.42) }));
  const neon = C.map(c => basic({ color: new THREE.Color(c).multiplyScalar(.62) })), osc = basic({ color: '#0c0920' });
  put((i, R) => { const g = new THREE.Group(), s = side(i), h = 20 + R() * 44, w = 12 + R() * 6, x = s * (18.5 + w / 2 + R() * 2.5), A = (a, b, c, m, px, py, pz, seg = 1) => { const q = new THREE.Mesh(new THREE.BoxGeometry(a, b, c, 1, 1, seg), m); q.position.set(px, py, pz); g.add(q); return q; };
    A(w, h, 15.4, fach[Math.floor(R() * 5)], x, h / 2 + 5, 0, 4); A(w + 1, 5.2, 15.8, local[i % 3], x, 2.6, 0, 4); A(w + 1.6, .35, 16, neon[(i * 3) % 5], x, 5.4, 0, 4); if (R() < .6) { A(w * .62, h * .3, 9, fach[(i + 2) % 5], x + s * 1.5, h * 1.15 + 5, 0, 2); A(.22, 7, .22, osc, x, h * 1.3 + 8, 0); } else A(w + .3, .3, 15.6, neon[(i + 1) % 5], x, h + 5.1, 0, 4); return g; }, 40, 8.5);
  // letreros verticales sobre la vereda
  const W_ = ['OJOS', 'FOCO', 'DOBLE', 'NEÓN', 'TURBO', 'NEJO', 'MENTE'];
  put((i, R) => { const word = W_[i % 7], c = C[(i * 2) % 5], t = lienzo(160, 640, (x, w, h) => { x.fillStyle = '#0b0720'; x.fillRect(0, 0, w, h); x.shadowColor = c; x.shadowBlur = 22; x.strokeStyle = c; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; const k = (h - 70) / word.length; x.font = `${Math.min(104, k * .92)}px Russo`; for (const p of [0, 1]) { x.fillStyle = p ? '#fff8f0' : c; [...word].forEach((q, j) => x.fillText(q, w / 2, 38 + k * (j + .5))); } });
    const g = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(3, 12, .6), basic({ map: t, color: new THREE.Color().setScalar(.5) })), s = side(i); b.position.set(s * 15.2, 14.5, 0); g.add(b); const p = new THREE.Mesh(new THREE.BoxGeometry(3.4, .3, .3), osc); p.position.set(s * 17.4, 18, 0); g.add(p); return g; }, 8, 42);
  // faroles: poste curvo, lampara y charco de luz en la pista
  const poste = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0, 6, 0], [-.5, 8.6, 0], [-3.1, 9.4, 0]].map(p => new THREE.Vector3(...p))), 14, .13, 7), lamp = basic({ color: new THREE.Color('#ffe9c8').multiplyScalar(.7) }), pm = lam({ color: '#1c1740' });
  put(i => { const g = new THREE.Group(), s = side(i), q = new THREE.Group(); q.add(new THREE.Mesh(poste, pm)); const l = new THREE.Mesh(new THREE.BoxGeometry(1.7, .16, .5), lamp); l.position.set(-3.0, 9.3, 0); q.add(l); q.position.x = s * 10.6; if (s < 0) q.rotation.y = Math.PI; g.add(q); return g; }, 14, 24.3);
  // palmeras con luz de neon desde abajo
  const tr = lam({ color: '#5a2a78' }), ho = lam({ color: '#1fc79a', side: THREE.DoubleSide, emissive: '#0a5a60', emissiveIntensity: .5 }), tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [.3, 4, 0], [.9, 8, 0], [1.8, 11, 0]].map(p => new THREE.Vector3(...p))), 10, .26, 7);
  const lg = new THREE.PlaneGeometry(1.2, 5.4, 2, 7); { const p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 2.7, x = p.getX(i) * Math.sin(Math.PI * Math.min(1, y / 5.4 * .93 + .07)); p.setXYZ(i, x, -.10 * y * y + .55 * y - Math.abs(x) * .45, y); } lg.computeVertexNormals(); } const cop = mergeGeometries([...Array(11)].map((_, i) => lg.clone().rotateY(i / 11 * 6.283 + .2)));
  put((i, R) => { const g = new THREE.Group(), s = side(i + 1), p = new THREE.Group(); p.add(new THREE.Mesh(tg, tr)); const l = new THREE.Mesh(cop, ho); l.position.set(1.8, 10.9, 0); p.add(l); p.position.x = s * (12.6 + R()); p.rotation.y = (s > 0 ? Math.PI : 0) + R() - .5; p.scale.setScalar(.8 + R() * .35); g.add(p); return g; }, 10, 34);
  // puentes entre edificios, y sobre algunos el holograma: la esfera naranja de dos estrellas o el logo
  const orbe = lienzo(256, 256, (x, w) => { const g = x.createRadialGradient(96, 84, 8, 128, 128, 122); g.addColorStop(0, '#fff3c0'); g.addColorStop(.35, '#ffb02a'); g.addColorStop(.85, '#f06a10'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 122, 0, 7); x.fill(); x.fillStyle = '#d3161c'; for (const [a, b] of [[96, 146], [162, 112]]) { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 27, q = i * Math.PI / 5 - 1.57; x.lineTo(a + r * Math.cos(q), b + r * Math.sin(q)); } x.fill(); } });
  const mo = basic({ map: orbe, transparent: true }), ml = basic({ map: texLogo, transparent: true });
  put(i => { const g = new THREE.Group(), A = (a, b, c, m, y) => { const q = new THREE.Mesh(new THREE.BoxGeometry(a, b, c, 12), m); q.position.y = y; g.add(q); }; A(46, 3.2, 4, fach[(i + 1) % 5], 27); A(46, .5, 3.6, osc, 25.2); for (const z of [-1.9, 1.9]) { const q = new THREE.Mesh(new THREE.BoxGeometry(46.4, .32, .3, 12), neon[i % 5]); q.position.set(0, 25.2, z); g.add(q); } A(46.4, .22, 4.3, neon[(i + 1) % 5], 28.8); const o = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), i % 2 ? ml : mo); o.position.set(0, 34, 2.4); g.add(o); return g; }, 4, 86);
}

/* ---------- asfalto mojado (se suma al material de la pista) ---------- */
export const ASFALTO = `
      { float gr=h(floor(vec2(w.x*42.,s*9.))); float gr2=n(vec2(w.x*9.,s*2.2)); c=(base*1.5+vec3(.012,.012,.02))*(.55+.5*gr2+.35*gr); float lx0=(fract(w.x/3.15+.5)-.5)*3.15; float hue=exp(-pow((abs(lx0)-.62)/.16,2.))*(.35+.65*n(vec2(floor(w.x/3.15+.5)*7.,s*.045))); c*=1.-.6*hue; float gri=smoothstep(.035+aa,.0,abs(w.x-2.2*sin(s*.021)-1.1*sin(s*.093+2.)-.25*n(vec2(s*.8,3.))))*step(.45,n(vec2(1.,s*.03))); c*=1.-.7*gri;
        float ch=smoothstep(.48,.66,n(vec2(w.x*.42+3.,s*.085))*.75+.25*n(vec2(w.x*1.7,s*.4))); a=mix(.975,.885,ch)+.02*hue; float bri=1.-ch*.4; c*=bri; float orilla=exp(-(7.35-min(ax,7.35))*.62); c+=c1*orilla*(.10+.15*ch)*(.7+.3*gr2); c+=c2*exp(-(7.35-min(ax,7.35))*.28)*.045; a=max(a,orilla*.5); if(S>tun.x) a=max(a,.985); }`;

/* ---------- velocidad en los bordes, un poco de grano y separacion de color ---------- */
export const Velocidad = { uniforms: { tDiffuse: { value: null }, k: { value: 0 }, c: { value: new THREE.Vector2(.5, .62) }, s: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `uniform sampler2D tDiffuse; uniform float k,s; uniform vec2 c; varying vec2 u; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  void main(){ vec2 d=u-c; float r=length(d*vec2(1.15,.80)); float m=smoothstep(.30,.62,r)*max(smoothstep(.34,.52,abs(d.x)),smoothstep(.30,.5,d.y))*k*4.; vec3 o; if(m<.002) o=texture2D(tDiffuse,u).rgb; else { o=vec3(0.); float j=h(gl_FragCoord.xy+s); for(int i=0;i<18;i++){ float q=(float(i)+.5+(j-.5)*.7)/18.; o+=texture2D(tDiffuse,u-d*m*q).rgb; } o/=18.; } gl_FragColor=vec4(o*(1.+(h(gl_FragCoord.xy*.5+s*7.)-.5)*.05),1.); }` };

/* ---------- sello del canal: la pista blanca de tres lineas; aqui la recorren los dos autos ---------- */
export function pistaCanal(h, r, t, p, tf) {
  const x0 = 172, x1 = 868, y = 206, x = x0 + 62 + (x1 - x0 - 92) * p; h.save(); h.lineCap = 'round'; h.shadowColor = 'rgba(0,0,0,.5)'; h.shadowBlur = 18;
  const li = (a, b, w, c) => { h.strokeStyle = c; h.lineWidth = w; h.beginPath(); h.moveTo(a, y); h.lineTo(b, y); h.stroke(); h.shadowBlur = 0; };
  li(x0, x1, 34, 'rgba(18,21,43,.82)'); li(x0, x1, 5, 'rgba(246,243,236,.45)'); li(x0, x, 30, '#f6f3ec'); li(x0, x, 15, '#12152b'); li(x0, x, 6, '#f6f3ec');
  // meta a cuadros
  h.translate(x1 + 6, y); h.fillStyle = '#12152b'; h.beginPath(); h.arc(0, 0, 33, 0, 7); h.fill(); h.save(); h.beginPath(); h.arc(0, 0, 27, 0, 7); h.clip(); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { h.fillStyle = (a + b) % 2 ? '#f6f3ec' : '#12152b'; h.fillRect(-28 + a * 14, -28 + b * 14, 14.5, 14.5); } h.restore(); h.strokeStyle = '#f6f3ec'; h.lineWidth = 5; h.beginPath(); h.arc(0, 0, 30, 0, 7); h.stroke(); h.translate(-x1 - 6, -y);
  // los dos autos, de perfil
  r.duo.slice().reverse().forEach((c, i) => { const q = x - 62 * (1 - i), bo = Math.sin(t * 24 + i * 2) * 1.4 * (p > 0 && p < 1); h.save(); h.translate(q, y - 5 + bo); h.scale(.86, .86); h.lineJoin = 'round'; h.strokeStyle = '#12152b'; h.lineWidth = 9; h.fillStyle = c; h.beginPath(); h.moveTo(-40, 9); h.lineTo(-42, -10); h.lineTo(-24, -13); h.quadraticCurveTo(-10, -29, 8, -27); h.quadraticCurveTo(20, -20, 26, -10); h.quadraticCurveTo(42, -6, 43, 9); h.closePath(); h.stroke(); h.fill(); h.fillStyle = '#12152b'; h.beginPath(); h.moveTo(-15, -13); h.quadraticCurveTo(-5, -23, 6, -22); h.lineTo(17, -11); h.closePath(); h.fill(); for (const k of [-23, 24]) { h.fillStyle = '#12152b'; h.beginPath(); h.arc(k, 9, 11.5, 0, 7); h.fill(); h.fillStyle = '#f6f3ec'; h.beginPath(); h.arc(k, 9, 4.5, 0, 7); h.fill(); } h.restore(); }); h.restore();
}

/* ---------- portal que les quita el color ---------- */
export function portal(sc, U, letrero = 'SIN COLOR', fijo) {
  const fu = { value: 1 }, g = new THREE.Group(), blanco = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.02) }), osc = new THREE.MeshStandardMaterial({ color: '#141230', roughness: .4, metalness: .6 }), A = (a, b, c, m, x, y, z) => { const q = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), m); q.position.set(x, y, z); g.add(q); return q; };
  for (const s of [-1, 1]) { A(1.3, 9.6, 1.6, osc, s * 9.2, 4.8, 0); A(.26, 9.2, .3, blanco, s * 8.42, 4.7, .75); A(.12, 9.2, .2, blanco, s * 9.6, 4.7, .82); } const alto = new THREE.Group(); g.add(alto); alto.add(A(19.7, 2.5, 1.6, osc, 0, 10.4, 0), A(17.1, .26, .3, blanco, 0, 9.05, .75));
  const t = lienzo(1024, 128, (x, w, h) => { x.font = '104px Russo'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.letterSpacing = '14px'; if (letrero.length > 10) { x.font = '84px Russo'; x.letterSpacing = '4px'; } x.fillText(letrero, w / 2, h / 2 + 6); }), l = new THREE.Mesh(new THREE.PlaneGeometry(15, 1.875), new THREE.MeshBasicMaterial({ map: t, transparent: true })); l.position.set(0, 10.55, .84); alto.add(l);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(16.6, 9), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { time: U.time, a: fu }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float time,a; varying vec2 u; void main(){ vec2 p=u*vec2(16.6,9.); float b=.5+.5*sin(p.y*7.-time*16.+sin(p.x*1.3+time*3.)*1.2); float v=pow(.5+.5*sin(p.x*3.1+sin(p.y*.8-time*5.)*1.6),6.); float o=exp(-min(p.x,16.6-p.x)*1.1)+exp(-(9.-p.y)*1.1)+exp(-p.y*1.6); gl_FragColor=vec4(vec3(.82,.9,1.)*(.02+.045*b+.10*v+.30*o)*a,1.); }` })); c.position.set(0, 4.5, fijo ? 0 : .1); c.renderOrder = 4; g.add(c); if (fijo) { const raya = new THREE.Mesh(new THREE.PlaneGeometry(16.6, .5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); raya.position.set(0, .09, 0); raya.renderOrder = 4; g.add(raya); alto.traverse(q => { if (q.material) { q.material = q.material.clone(); q.material.transparent = true; } }); } g.visible = false; sc.add(g); return { g, alto, c: fu };
}
