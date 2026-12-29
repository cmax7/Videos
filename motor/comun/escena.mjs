// Armazon de toda escena nueva: camara vertical, sombras, acabado de cine, textos del guion y las funciones que usan el grabador y el revisor.
// Todo depende solo del segundo `t`: el mismo segundo da siempre el mismo cuadro. Nunca usar Math.random ni la hora: para azar, az(i).
import * as THREE from 'three'; import { acabado } from './acabado.mjs'; import { acabado as acabadoVelocidad } from './acabado-velocidad.mjs'; import { hud, h, txt, pop, llamado, cl, sm } from './hud.mjs';
export const W = 1080, H = 1920, ES = +(new URLSearchParams(location.search).get('e') || 1), az = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
// velocidad: {} en juegos que avanzan rapido (estela que no se corta); sin eso, el acabado tranquilo. nitido: zona que no se desenfoca al avanzar
export async function escena({ fov = 60, cerca = .2, lejos = 260, velocidad = null, nitido } = {}) {
  await document.fonts.load('80px Russo'); const w = Math.round(W * ES), q = Math.round(H * ES), gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); gl.setSize(w, q); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.toneMapping = THREE.NeutralToneMapping;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, W / H, cerca, lejos); sc.add(cam); const pinta = velocidad ? acabadoVelocidad(gl, sc, cam, w, q, velocidad) : acabado(gl, sc, cam, w, q, nitido);
  return { gl, sc, cam, pinta, w, q };
}
// cielo y reflejos a partir de tres colores: arriba, horizonte y abajo. El mismo cielo alumbra los materiales
export function cielo(E, arriba, horizonte, abajo, luces = []) {
  const f = 'varying vec3 d; uniform vec3 a,b,c; void main(){ float y=normalize(d).y; vec3 k=mix(b,a,smoothstep(.02,.7,y)); k=mix(k,c,smoothstep(.02,-.25,y)); gl_FragColor=vec4(k,1.); }', v = 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', u = { a: { value: new THREE.Color(arriba) }, b: { value: new THREE.Color(horizonte) }, c: { value: new THREE.Color(abajo) } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: u, vertexShader: v, fragmentShader: f })); m.scale.setScalar(E.cam.far * .9); m.renderOrder = -1; m.frustumCulled = false; E.sc.add(m);
  const e = new THREE.Scene(), n = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), m.material); e.add(n); for (const [c, k, x, y, z, t] of luces) { const l = new THREE.Mesh(new THREE.PlaneGeometry(t, t), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); l.position.set(x, y, z); l.lookAt(0, 0, 0); e.add(l); } E.sc.environment = new THREE.PMREMGenerator(E.gl).fromScene(e, .03).texture; return { malla: m, colores: u };
}
// camara viva: vaiven minimo que empalma solo con el comienzo (vueltas enteras en la duracion)
export const respira = (cam, t, D, g = 1) => { const w = k => 2 * Math.PI * k * t / D; cam.position.x += .035 * g * Math.sin(w(Math.round(D / 7))); cam.position.y += .03 * g * Math.sin(w(Math.round(D / 5)) + 1); cam.rotation.z += .0025 * g * Math.sin(w(Math.round(D / 9))); };
// sacudida suave (regla del lunes 28): entra y sale con curva. golpes: [[segundo, fuerza 0 a 1], ...]
export const sacude = (cam, t, golpes, amp = .028) => { let s = 0; for (const [g, f] of golpes) { const e = t - g; if (e > 0 && e < 1.2) s += f * sm(e / .05) * Math.exp(-e * 5); } s = Math.min(1, s) * amp; cam.position.x += s * Math.sin(t * 43); cam.position.y += s * Math.sin(t * 51 + 1); return s; };
// camara con pulso (pedido del martes 29). Devuelven cuanto acercarse (0,04 = 4 %); se multiplica la distancia por (1 - suma)
// acerca: golpes cortos [[segundo, fuerza], ...]. empuja: acercamientos lentos [[desde, hasta, fuerza], ...] que se sueltan al terminar
export const acerca = (t, golpes, baja = 4.2) => golpes.reduce((a, [g, f]) => { const e = t - g; return e <= 0 || e > 2.5 ? a : a + f * sm(e / .13) * Math.exp(-Math.max(0, e - .10) * baja) * (1 - sm((e - 1.6) / .9)); }, 0);
export const empuja = (t, tramos, suelta = .28) => tramos.reduce((a, [d, h, f]) => t <= d || t > h + suelta ? a : a + f * sm((t - d) / (h - d)) * (1 - sm((t - h) / suelta)), 0);
// textos del guion. cue: { a, b, ve: [renglones], z: tamano, y: altura, vis: 'escribir'|'compartir'|'seguir', texto, k: velocidad del dibujo }
function textos(t, cues) {
  if (cues.some(c => t > c.a - .3 && t < c.b + .1)) { const v = h.createLinearGradient(0, 0, 0, 560); v.addColorStop(0, 'rgba(4,8,20,.62)'); v.addColorStop(.6, 'rgba(4,8,20,.32)'); v.addColorStop(1, 'rgba(4,8,20,0)'); h.fillStyle = v; h.fillRect(0, 0, W, 560); }
  for (const c of cues) { const q = pop(t, c.a, c.b); if (!q) continue; const z = c.z ?? 88, y = c.y ?? 290; c.ve.forEach((l, i) => txt(l, 540, y + i * (z + 16), z, '#fff', c.a <= 0 ? { k: 1 + .012 * t, a: q.a } : q)); if (c.vis) { h.save(); h.translate(0, c.ve.length > 2 ? 62 : 30); llamado(c.vis, (t - c.a) * (c.k ?? 1.2), q.a, c.texto); h.restore(); } }
}
// ultimo paso de scene.mjs. cuadro(t): mueve todo y devuelve cuanto avanzo la camara en este cuadro (0 si no avanza). pantalla(h, t): dibujo 2D propio (relojes, contadores)
export function publica(E, P, cuadro, pantalla) {
  const o = document.createElement('canvas'); o.width = E.w; o.height = E.q; const x = o.getContext('2d', { alpha: false });
  const frame = t => { const paso = cuadro(t) || 0; E.cam.updateMatrixWorld(); E.pinta(paso); h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, W, H); textos(t, P.cues); pantalla?.(h, t); x.drawImage(E.gl.domElement, 0, 0); x.drawImage(hud, 0, 0, E.w, E.q); };
  window.shot = (t, q = .95) => { frame(t); return o.toDataURL('image/jpeg', q).split(',')[1]; };
  // caja que ocupan los textos y dibujos 2D en ese segundo, para revisar centrado y zonas libres
  window.caja = t => { frame(t); const k = 4, c = document.createElement('canvas'); c.width = W / k; c.height = H / k; const g = c.getContext('2d'); g.drawImage(hud, 0, 0, c.width, c.height); const d = g.getImageData(0, 0, c.width, c.height).data; let a = 1e9, b = -1, y0 = 1e9, y1 = -1; for (let i = 3, n = 0; i < d.length; i += 4, n++) if (d[i] > 235) { const px = n % c.width, py = (n / c.width) | 0; a = Math.min(a, px); b = Math.max(b, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); } return b < 0 ? null : [a * k, y0 * k, b * k + k, y1 * k + k]; };
  window.answers = [P.answer]; frame(0); window.ready = true;
}
export { cl, sm };
