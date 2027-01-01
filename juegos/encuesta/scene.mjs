import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { S, L, VASO, BOLA, HOME, rng, celda, vasoAt, alzaAt, bolaAt, giroAt, filaOff, distAt, beatAt, dueno, brinco } from '/juegos/bolita/plan.mjs';
import { lerp, cl, sm, back, hud, h, rr, txt, pop } from '/motor/comun/hud.mjs'; import * as Z from './plan.mjs';
const du = t => dueno(p, t);   // vaso que tiene la bolita

await document.fonts.load('40px Russo');
const W = 1080, H = 1920, p = await (await fetch('/out/plan-bolita.json')).json();
const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); gl.setSize(W, H, false); gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
const cam = new THREE.PerspectiveCamera(40, W / H, 1, 260), sc = new THREE.Scene(); sc.background = new THREE.Color(); { const g = new THREE.PMREMGenerator(gl); sc.environment = g.fromScene(new RoomEnvironment(), .04).texture; }
const tex = (w, hh, f) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; f(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const C = x => new THREE.Color(x), c1 = C(0), c2 = C(0);

/* ---------- ambientes ---------- */
const ENV = {
  noche: { fog: '#1c1d52', pal: ['#23265f', '#3b3796', '#6b52d8', '#ff6a45'], edge: '#aab4ff', ek: .22, key: '#fff0dc', ki: 2.1, amb: .3, bed: '#12152b', line: '#f6f3ec', lk: .72 },
  tarde: { fog: '#ff9468', pal: ['#ff6f4a', '#ffb08a', '#ffe0b8', '#d6487a'], edge: '#fff0d8', ek: .25, key: '#ffe2b8', ki: 2.2, amb: .34, bed: '#5a1f4a', line: '#fff6e6', lk: .8 },
  dia: { fog: '#7fdce6', pal: ['#35b8cf', '#a9f0e0', '#ffdf6b', '#5b7bff'], edge: '#ffffff', ek: .25, key: '#ffffff', ki: 2.2, amb: .36, bed: '#17427a', line: '#ffffff', lk: .8 },
  apagon: { fog: '#04050d', pal: ['#05060f', '#070815', '#090a1c', '#0b0716'], edge: '#5a6bff', ek: 1.0, key: '#8fa0ff', ki: .3, amb: .05, bed: '#03040a', line: '#c9d0ff', lk: .3 },
}; for (const e of Object.values(ENV)) for (const k of ['fog', 'edge', 'key', 'bed', 'line']) e[k] = C(e[k]); for (const e of Object.values(ENV)) e.pal = e.pal.map(C);
// luz: 1 encendida, 0 apagon (con parpadeos)
const parp = (u, L) => { let v = L[0][1]; for (const [a, b] of L) if (u >= a) v = b; return v; };
const luzAt = t => { if (t < p.eventT) return 1; if (t >= p.stopT) return parp(t - p.stopT, [[0, .5], [.05, .1], [.1, 1]]); const u = t - p.eventT, a = parp(u, [[0, .1], [.07, .8], [.13, .05], [.24, .55], [.3, 0]]), b = p.segs.find(s => s.evento).beat; let k = a; for (const q of [5, 13]) { const v = u - q * b; if (v > 0 && v < .22) k = parp(v, [[0, .22], [.05, 0], [.1, .16], [.16, 0]]); } return k; };
const tono = t => { // mezcla de ambientes por peso
  const g = f => p.segs.find(s => s.env === f && s.fase === 'mix').t, a = sm((t - g('tarde')) / 1.1), b = sm((t - g('dia')) / 1.1), v = t >= p.eventT + .3 ? 1 : 0, k = 1 - luzAt(t); return { noche: (1 - a + v * a) * (1 - k), tarde: a * (1 - b) * (1 - v) * (1 - k), dia: b * (1 - v) * (1 - k), apagon: k };
};
const mez = (o, m, f) => { o.setRGB(0, 0, 0); for (const k in m) if (m[k] > 0) { const c = f(ENV[k]); o.r += c.r * m[k]; o.g += c.g * m[k]; o.b += c.b * m[k]; } return o; }, num = (m, f) => Object.keys(m).reduce((a, k) => a + m[k] * f(ENV[k]), 0);

/* ---------- pista y ciudad de bloques ---------- */
const w1 = 2 * Math.PI / L, X = s => 6 * Math.sin(2 * w1 * s) + 1.3 * Math.sin(5 * w1 * s + 1), dX = s => 12 * w1 * Math.cos(2 * w1 * s) + 6.5 * w1 * Math.cos(5 * w1 * s + 1);
const UN = { fog: { value: C(0) }, pal: { value: [0, 0, 0, 0].map(() => C(0)) }, edge: { value: C(0) }, ek: { value: 0 }, beat: { value: 0 }, bed: { value: C(0) }, line: { value: C(0) }, lk: { value: 1 }, dist: { value: 0 }, off: { value: 0 } };
const FOG = `float fogK(float d){ return 1.-exp(-pow(max(0.,d-27.)/46.,1.5)); }`;
const mundo = new THREE.Group(), recorrido = new THREE.Group(); mundo.add(recorrido); sc.add(mundo);
{ // bloques
  const R = rng(41), P = [], g = 3.3; for (let s = 0; s < L - .1; s += L / 54) for (let x = -46; x <= 46; x += g) {
    const d = Math.abs(x - X(s)); let top; if (d < 4.4) { if (R() < .45) continue; top = -17 + R() * 5; } else top = -15.5 + R() * 6 + cl((d - 7) / 14) * (3 + R() * 7); if (R() < .1) continue;
    P.push([x, top, s, R() < .07 ? 3 : Math.floor(R() * 3), R(), g * (.8 + .12 * R())]); if (d > 5 && R() < .16) P.push([x, top + 1.5, s, Math.floor(R() * 4), R(), 1.5]);
  }
  const G = new THREE.BoxGeometry(1, 1, 1), n = P.length * 3, m = new THREE.InstancedMesh(G, new THREE.ShaderMaterial({ uniforms: UN, vertexShader: `attribute vec2 aS; varying vec3 vN,vP,vL; varying vec2 vU,vS; varying float vD,vH; void main(){ vN=normal; vU=uv; vS=aS; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vH=w.y; vL=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vec4 q=viewMatrix*w; vD=length(q.xyz); gl_Position=projectionMatrix*q; }`,
    fragmentShader: `uniform vec3 fog,edge; uniform vec3 pal[4]; uniform float ek,beat; varying vec3 vN,vP,vL; varying vec2 vU,vS; varying float vD,vH; ${FOG} void main(){ int k=int(vS.x+.5); vec3 c= k==0?pal[0]:k==1?pal[1]:k==2?pal[2]:pal[3]; c*=.85+.3*vS.y; float l= vN.y>.5?1.12: abs(vN.x)>.5? (vN.x>0.? .5:.72):.62; vec2 sz= vN.y>.5? vL.xz: abs(vN.x)>.5? vL.zy: vL.xy; vec2 e=min(vU,1.-vU)*sz; float d=min(e.x,e.y); float ln=1.-smoothstep(.05,.05+.012*vD*.25,d); if(vN.y<=.5){ l*=mix(.35,1.,smoothstep(-22.,-6.,vH)); ln*=smoothstep(-20.,-8.,vH);} vec3 o=c*l; vec3 ec= vS.y<.12? vec3(1.,.36,.2): vS.y<.3? vec3(.25,.95,.9): edge; o=mix(o, mix(edge,ec,smoothstep(.5,1.,ek))*(1.+ek*(.5+.9*beat*step(.5,fract(vS.y*7.)))), ln*ek); o=mix(o,fog,fogK(vD)); gl_FragColor=vec4(o,1.); }` }), n), M = new THREE.Matrix4(), aS = new Float32Array(n * 2);
  let i = 0; for (const c of [-1, 0, 1]) for (const [x, top, s, sel, r, w] of P) { const alto = w === 1.5 ? 1.5 : 14 + top + 12; M.makeScale(w, alto, w).setPosition(x, top - alto / 2, -(s + c * L)); m.setMatrixAt(i, M); aS[i * 2] = sel; aS[i * 2 + 1] = r; i++; } G.setAttribute('aS', new THREE.InstancedBufferAttribute(aS, 2)); m.frustumCulled = false; recorrido.add(m);
  // pista de tres lineas
  const N = 900, pos = [], uv = [], ix = []; for (let i = 0; i <= N; i++) { const s = -L + 3 * L * i / N, a = Math.atan(dX(s)); for (const k of [-1, 1]) { pos.push(X(s) + k * 2.9 * Math.cos(a), 0, -s + k * 2.9 * Math.sin(a)); uv.push(k * .5 + .5, s); } if (i) { const b = i * 2; ix.push(b - 2, b - 1, b, b - 1, b + 1, b); } }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); tg.setIndex(ix);
  const tm = new THREE.Mesh(tg, new THREE.ShaderMaterial({ side: 2, uniforms: UN, vertexShader: 'varying vec2 vU; varying float vD; void main(){ vU=uv; vec4 q=modelViewMatrix*vec4(position,1.); vD=length(q.xyz); gl_Position=projectionMatrix*q; }', fragmentShader: `uniform vec3 fog,bed,line; uniform float lk,dist,beat; varying vec2 vU; varying float vD; ${FOG} void main(){ float x=abs(vU.x-.5)*2.; float a=.012*vD*.1+.004; float l=max(1.-smoothstep(.17,.17+a,x), smoothstep(.45-a,.45,x)*(1.-smoothstep(.79,.79+a,x))); vec3 c=mix(bed, line*lk, l); float q=fract((vU.y-dist*1.8333333)/30.); c=mix(c,vec3(1.,.3,.12)*1.1,l*smoothstep(.93,.95,q)*(1.-smoothstep(.97,1.,q))); c=mix(c,fog,fogK(vD)); gl_FragColor=vec4(c,1.); }` })); tm.position.y = -6; tm.frustumCulled = false; recorrido.add(tm);
}

/* ---------- tablero, vasos y bolita ---------- */
const key = new THREE.DirectionalLight('#fff', 2); key.castShadow = true; key.position.set(-5.5, 13, 5); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 9, bottom: -9, near: 1, far: 34 }); key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -.0006; key.shadow.normalBias = .03; sc.add(key, key.target);
const foco = new THREE.SpotLight('#fff3d8', 0, 40, .16, .7, 0); sc.add(foco, foco.target);
const tablero = new THREE.Group(); sc.add(tablero); const filas = [];
const matTop = new THREE.MeshStandardMaterial({ color: '#e9e4d8', roughness: .6, envMapIntensity: .6 }), aro = tex(256, 256, (x, w) => { x.clearRect(0, 0, w, w); x.strokeStyle = '#8f93c9'; x.lineWidth = 9; x.globalAlpha = .55; x.beginPath(); x.arc(w / 2, w / 2, 100, 0, 7); x.stroke(); }), matAro = new THREE.MeshBasicMaterial({ map: aro, transparent: true, depthWrite: false }), matBorde = new THREE.MeshBasicMaterial({ color: '#5468ff', transparent: true, opacity: 0, depthWrite: false, blending: 2 });
const gTile = new RoundedBoxGeometry(S - .07, .95, S - .07, 3, .17), gAro = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), marco = tex(256, 256, (x, w) => { x.strokeStyle = '#fff'; x.lineWidth = 10; x.beginPath(); x.roundRect(12, 12, w - 24, w - 24, 26); x.stroke(); }); matBorde.map = marco; const gM = new THREE.PlaneGeometry(S - .07, S - .07).rotateX(-Math.PI / 2);
for (let k = 0; k < 4; k++) { const f = new THREE.Group(); for (let c = 0; c < 3; c++) { const [x, z] = celda(c, k), m = new THREE.Mesh(gTile, matTop); m.position.set(x, -.475, z); m.receiveShadow = m.castShadow = true; const a = new THREE.Mesh(gAro, matAro); a.position.set(x, .012, z); a.renderOrder = 1; const b = new THREE.Mesh(gM, matBorde); b.position.set(x, .016, z); b.renderOrder = 2; f.add(m, a, b); } filas.push(f); tablero.add(f); }
const perfil = [[.60, .01], [.70, 0], [.725, .03], [.725, .15], [.685, .19], [.535, 1.36], [.50, 1.46], [.44, 1.5], [.38, 1.5], [.36, 1.475], [0, 1.475]].map(q => new THREE.Vector2(...q)), gVaso = new THREE.LatheGeometry(perfil, 56); { const a = gVaso.attributes; for (let i = 0; i < a.position.count; i++) a.uv.setY(i, Math.hypot(a.position.getX(i), a.position.getZ(i)) < .47 ? .99 : cl(a.position.getY(i) / 1.5) * .97); }
const franjas = [[.40, .47], [.51, .58], [.62, .69]], pinta = (b, l) => tex(64, 512, (x, w, hh) => { x.fillStyle = b; x.fillRect(0, 0, w, hh); x.fillStyle = l; for (const [a, z] of franjas) x.fillRect(0, hh * (1 - z), w, hh * (z - a)); });
const matVaso = new THREE.MeshPhysicalMaterial({ map: pinta('#3a4dfa', '#fbf8f0'), emissiveMap: pinta('#000', '#fff'), emissive: C('#dfe4ff'), emissiveIntensity: 0, roughness: .42, clearcoat: .5, clearcoatRoughness: .25, envMapIntensity: .8 });
const vasos = p.T.map(() => { const m = new THREE.Mesh(gVaso, matVaso); m.castShadow = m.receiveShadow = true; sc.add(m); return m; });
const bola = new THREE.Mesh(new THREE.SphereGeometry(BOLA, 40, 28), new THREE.MeshPhysicalMaterial({ color: '#ff4a1f', emissive: '#ff3a10', emissiveIntensity: .32, roughness: .25, clearcoat: 1, envMapIntensity: .7 })); bola.castShadow = true; sc.add(bola);
const brillo = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,120,60,1)'); g.addColorStop(1, 'rgba(255,120,60,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false, opacity: 0 })); brillo.renderOrder = 3; sc.add(brillo);
// estela y luz de la bolita cuando salta
const luzB = new THREE.PointLight('#ff6a3a', 0, 9, 1.6); sc.add(luzB); const cola = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: brillo.material.map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.renderOrder = 5; sc.add(m); return m; });
// estelas de los vasos sobre el tablero
const NE = 12, estelas = p.T.map(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NE * 6), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NE * 8), 4)); const ix = []; for (let i = 1; i < NE; i++) { const b = i * 2; ix.push(b - 2, b - 1, b, b - 1, b + 1, b); } g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: 2 })); m.frustumCulled = false; m.renderOrder = 4; sc.add(m); return m; });
// chispas al encajar una fila y polvo de estrellas
const polvo = new THREE.InstancedMesh(new THREE.BoxGeometry(.13, .13, .13), new THREE.MeshBasicMaterial({ transparent: true, opacity: .8 }), 90); { const R = rng(5); polvo.userData = [...Array(90)].map(() => [(R() * 2 - 1) * 11, -7 + R() * 9, R() * 60, R() * 6]); polvo.frustumCulled = false; sc.add(polvo); }

const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }), comp = new EffectComposer(gl, rt), bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .3, .5, .9); comp.addPass(new RenderPass(sc, cam)); comp.addPass(bloom); comp.addPass(new OutputPass());
const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

/* ---------- dibujo de la historia ---------- */
const CAJA = [120, 1130, 840, 410], AM = '#ffd84a', VE = '#5dff8f', CE = '#62dcff', NE_ = '#0a0618', golpe = (s, a, d = .5) => s < a || s > a + d ? 0 : Math.sin(Math.PI * (s - a) / d) * (1 - (s - a) / d);
function recuadro(s) { // hueco del sticker de encuesta: esta desde el primer cuadro y late en "vota"
  const [X, Y, w, hh] = CAJA, g = golpe(s, Z.V.vota + .05, .55) + .7 * golpe(s, Z.V.vota + .55, .5), k = 1 + .05 * g + .004 * Math.sin(s * 2.6); h.save(); h.translate(X + w / 2, Y + hh / 2); h.scale(k, k); h.translate(-w / 2, -hh / 2);
  h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 34; h.shadowOffsetY = 10; h.fillStyle = NE_; rr(-17, -17, w + 34, hh + 34, 62); h.fill(); h.shadowBlur = h.shadowOffsetY = 0; h.fillStyle = g > .02 ? VE : AM; rr(-9, -9, w + 18, hh + 18, 54); h.fill(); h.fillStyle = NE_; rr(0, 0, w, hh, 46); h.fill();
  const q = h.createLinearGradient(0, 0, 0, hh); q.addColorStop(0, '#2b2f78'); q.addColorStop(1, '#1a1c4e'); h.fillStyle = q; rr(8, 8, w - 16, hh - 16, 39); h.fill(); h.restore(); }
const flecha = (x, y, ang, k, col, z = 1) => { h.save(); h.translate(x, y); h.rotate(ang); h.scale(k * z, k * z); h.fillStyle = col; h.strokeStyle = NE_; h.lineWidth = 16; h.lineJoin = 'round'; h.beginPath(); h.moveTo(-19, -52); h.lineTo(19, -52); h.lineTo(19, 0); h.lineTo(50, 0); h.lineTo(0, 56); h.lineTo(-50, 0); h.lineTo(-19, 0); h.closePath(); h.stroke(); h.fill(); h.restore(); };
const lineas = (s, a, b, L, y = 272) => { const o = pop(s, a, b); if (o) L.forEach(([t, z], i) => txt(t, W / 2, y + i * 100, z, '#fff', a <= .001 ? { k: 1, a: o.a } : o)); };
function drawHud(s, t, V, A, B) {
  h.clearRect(0, 0, W, H); const osc = 1 - luzAt(t);
  const g = h.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(8,8,30,.66)'); g.addColorStop(1, 'rgba(8,8,30,0)'); h.fillStyle = g; h.fillRect(0, 0, W, 620);
  const v = h.createRadialGradient(W / 2, H * .44, 640, W / 2, H * .44, 1230); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(4,4,20,${.42 + .3 * osc})`); h.fillStyle = v; h.fillRect(0, 0, W, H);
  recuadro(s);
  { // flechas: a la bolita al comienzo y despues al vaso que la tiene
    const a = s < Z.MARCA ? 1 : cl((Z.JUEGA + .32 - s) / .2), c = s < Z.MARCA ? proj(B[0], .5, B[2]) : proj(V[du(t)][0], .75, V[du(t)][1]), e = Math.abs(Math.sin(s * 6.6)); if (a > 0) { h.globalAlpha = a; for (const q of [-1, 1]) { const x = c[0] + q * (s < Z.MARCA ? 122 : 92) + q * 16 * e; h.fillStyle = s < Z.MARCA ? '#fff' : AM; h.strokeStyle = NE_; h.lineWidth = 12; h.lineJoin = 'round'; h.beginPath(); h.moveTo(x, c[1]); h.lineTo(x + q * 46, c[1] - 33); h.lineTo(x + q * 46, c[1] + 33); h.closePath(); h.stroke(); h.fill(); }
      if (s >= Z.MARCA) { const b = proj(V[du(t)][0], .5, V[du(t)][1]), k = back((s - Z.MARCA - .1) / .3), r = 30 * k * (1 + .07 * Math.sin(s * 9)); h.globalAlpha = a; h.shadowColor = '#ff5a2a'; h.shadowBlur = 40; h.fillStyle = '#ff4a1f'; h.strokeStyle = '#fff'; h.lineWidth = 7; h.beginPath(); h.arc(b[0], b[1] - 4, r, 0, 7); h.fill(); h.stroke(); h.shadowBlur = 0; h.fillStyle = 'rgba(255,255,255,.8)'; h.beginPath(); h.arc(b[0] - 10 * k, b[1] - 15 * k, 7 * k, 0, 7); h.fill(); } h.globalAlpha = 1; } }
  lineas(s, 0, Z.MARCA - .02, [[[['¿Tu mente puede']], 92], [[['seguir '], ['ESTA BOLITA', '#ff7a4d'], ['?']], 92]]);
  lineas(s, Z.MARCA + .04, Z.V.vaso - .04, [[[['NIVEL '], ['3', '#ff6a5a']], 124], [[['sin luz']], 84]]);
  lineas(s, Z.V.vaso, Z.JUEGA - .1, [[[['¡Va en']], 104], [[['ESTE VASO', AM], ['!']], 104]]);
  lineas(s, Z.JUEGA + .05, Z.JUEGA + 1.25, [[[['¡No la '], ['PIERDAS', '#ff7a4d'], ['!']], 104]], 330);
  lineas(s, Z.ALTO + .03, Z.ALTO + .92, [[[['¡ALTO!', AM]], 150]], 330);
  lineas(s, Z.V.cual, Z.V.vota - .05, [[[['¿Está en']], 92], [[['el '], ['10', CE], [' o en el '], ['11', AM], ['?']], 104]]);
  lineas(s, Z.V.vota, Z.V.perfil - .05, [[[['¡VOTA', VE], [' aquí abajo!']], 104]], 330);
  lineas(s, Z.V.perfil, 99, [[[['La '], ['RESPUESTA', AM], [', en el']], 84], [[['video de '], ['MI PERFIL', VE]], 92]], 370);
  // numeros: los dos se tratan igual, para no delatar
  Z.OPCIONES.forEach((i, q) => { const t0 = Z.NUMEROS + q * .08; if (s < t0) return; const c = proj(V[i][0], .62 + A[i], V[i][1] + .62), di = Z.V.cual + (q ? 1.25 : .62); txt(q ? '11' : '10', c[0], c[1], 104, q ? AM : CE, { k: back((s - t0) / .22) * (1 + .35 * golpe(s, di, .5)) }); });
  if (s > Z.V.vota + .05 && s < Z.V.perfil) for (const q of [-1, 1]) flecha(W / 2 + q * 330, 1050 + 16 * Math.abs(Math.sin((s - Z.V.vota) * 6.2)), 0, back((s - Z.V.vota - .05) / .25), VE);
  if (s > Z.V.perfil + .1) flecha(150, 262 - 16 * Math.abs(Math.sin((s - Z.V.perfil) * 6.2)), Math.PI, back((s - Z.V.perfil - .1) / .25), VE, .9);
  for (const [q, a] of [[Z.MARCA, .7], [Z.JUEGA, .14], [Z.ALTO + .1, .5]]) if (s >= q && s < q + .22) { h.fillStyle = `rgba(255,255,255,${a * (1 - (s - q) / .22)})`; h.fillRect(0, 0, W, H); }
}

const clave = (t, K) => { let v = K[0][1]; for (const [a, d, x] of K.slice(1).map(q => q.length === 3 ? q : [q[0], 1, q[1]])) v += (x - v) * sm((t - a) / d); return v; };
const q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), pv = new THREE.Vector3(), sv = new THREE.Vector3();
// los diez vasos que no tienen la bolita se levantan vacios y se van; los dos en duda dan un saltito igual cuando se los nombra
const ORDEN = [3, 7, 9, 2, 4, 6, 8, 11, 0, 10].filter(i => !Z.OPCIONES.includes(i)), sale = (s, i) => { const q = Z.OPCIONES.indexOf(i); if (q >= 0) return .55 * Math.max(0, golpe(s, Z.V.cual + (q ? 1.25 : .62), .5)) * 0; const u = s - Z.VACIOS - .035 * ORDEN.indexOf(i); return u < 0 ? 0 : 1.1 * back(u / .22) + 24 * cl((u - .16) / .5) ** 2; };
// la camara de la historia: la escena se sube y se achica para dejar libre el hueco de la encuesta
const encuadra = s => { const f = sm((s - Z.VACIOS - .25) / .9), k = s < Z.MARCA ? .80 : lerp(.74 + .012 * sm((s - Z.MARCA) / 4), 1.08 + .02 * golpe(s, Z.V.vota, .6), f), y = s < Z.MARCA ? 735 : lerp(728, 768, f); cam.setViewOffset(W, H, W / 2 - W / 2 / k, H / 2 - y / k, W / k, H / k); return f; };
function frame(s, solo) {
  const t = Z.enJuego(s), F = encuadra(s), extra = 32 * (cl(s, Z.MARCA, Z.JUEGA) - Z.MARCA) + 9 * Math.max(0, s - Z.ALTO - 4.4);   // el mundo sigue corriendo mientras se señala el vaso
  const LB = t >= p.bucleT, u = t - p.bucleT, tl = t - p.duration, kL = LB ? sm((u - .1) / 2.4) : 0, vai = (f, g = 0) => lerp(Math.sin(s * f + g), 0, 0), bt = beatAt(p, t), beat = Math.exp(-bt.f * 5) * (bt.fase === 'mix' || bt.fase === 'show' ? 1 : .35), D = distAt(p, t) + extra, Dm = D % L, m = tono(t), osc = 1 - luzAt(t), [f3, f0] = p.filas, enc = p.filas.concat({ b: p.stopT + .1 }).reduce((a, f) => a + (t > f.b - .02 ? Math.exp(-(t - f.b) * 9) : 0), 0);
  mez(UN.fog.value, m, e => e.fog); sc.background.copy(UN.fog.value); UN.pal.value.forEach((c, i) => mez(c, m, e => e.pal[i])); mez(UN.edge.value, m, e => e.edge); mez(UN.bed.value, m, e => e.bed); mez(UN.line.value, m, e => e.line); UN.lk.value = num(m, e => e.lk); UN.ek.value = num(m, e => e.ek); UN.beat.value = beat; UN.dist.value = D;
  recorrido.position.set(-X(Dm), 0, Dm); mundo.rotation.y = Math.atan(dX(Dm)); const curva = Math.atan(dX((Dm + 6) % L)) - Math.atan(dX((Dm - 6 + L) % L));
  const rev = LB ? 1 - sm((u - .1) / 1.4) : sm((t - p.revealT - .1) / .8), dim = rev * .55; mez(key.color, m, e => e.key); key.intensity = num(m, e => e.ki) * (1 - dim); sc.environmentIntensity = num(m, e => e.amb) * (1 - dim * .8);
  // camara: sigue el centro del tablero, se aleja cuando crece o gira
  const zc = clave(t, [[0, 0], [f3.a, 1.6, S / 2], [f0.a, 1.4, 0]]) * (LB ? 0 : 1), g1 = p.pasos.filter(s => s.tipo === 'giro'), en = g => sm((t - g.a + .4) / .8) * (1 - sm((t - g.b + .3) / .8));
  let dist = clave(t, [[0, 16.2], [p.goT - .9, 1.1, 19.1], [f3.a, 1.8, 19.6], [f0.a, 1.6, 21.6]]) + 2.2 * en(g1[0]) + 2.6 * en(g1[1]) - .35 * cl(1 - (t - p.goT) / .5) * (t >= p.goT) + .25 * enc; const T = V => vasoAt(p, p.target, t); const cv = T();
  const bx = bolaAt(p, t)[0], cerca = LB ? 0 : 1 - sm((t - p.goT + 1.0) / .9); let cx = lerp(bx * .16 * cerca, cv[0] * .75, rev), cz = lerp(zc, cv[1] - .55, rev), sub = lerp(clave(t, [[0, 1.35], [p.goT - .2, 1.6, .45]]), 2.2, rev); dist = lerp(dist, 15.5, rev); cx = lerp(cx, -S / 2, F); cz = lerp(cz, 3.05, F); sub = lerp(sub, 0, F); dist = lerp(dist, 15.2, F); if (LB) { const k = sm((u - .2) / 2.7); cx *= 1 - k; dist = lerp(15.5, 16.2, k); const z1 = cv[1] - .55; cz = lerp(z1, 0, k); sub = lerp(2.2, 1.35, k); }
  const an = (50 + 1.2 * vai(.5)) * Math.PI / 180, yw = .035 * vai(.37, 0) + curva * .12, te = osc * .02 * (t < p.eventT + 1 ? 3 * Math.exp(-(t - p.eventT) * 4) : 1) + .05 * enc; pv.set(cx, 0, cz); cam.position.set(cx + Math.sin(yw) * dist * Math.cos(an) + Math.sin(t * 61) * te, dist * Math.sin(an) + Math.sin(t * 53) * te, cz + Math.cos(yw) * dist * Math.cos(an)); cam.lookAt(pv.x, 0, pv.z - sub); cam.rotation.z += cl(curva * .16, -.05, .05); cam.updateMatrixWorld();
  key.position.set(cx * .3 - 5.5, 13, zc + 5); key.target.position.set(0, 0, zc); foco.position.set(cv[0], 12, cv[1] + 4); foco.target.position.set(cv[0], 0, cv[1]); foco.intensity = 2.4 * rev;
  // tablero
  const [w, zp] = giroAt(p, t); tablero.position.set(0, .06 * vai(1.3), zp); tablero.rotation.y = -w; const yT = tablero.position.y;
  filas.forEach((f, k) => { const o = filaOff(p, k, t); f.position.set(0, o[0], o[1] - zp); f.visible = o[0] > -12.9; }); matBorde.opacity = .75 * osc + .5 * enc * (1 - osc); matBorde.color.set(osc > .5 ? '#5468ff' : '#ff8a5c'); matAro.opacity = 1 - .6 * osc;
  const V = p.T.map((_, i) => vasoAt(p, i, t)), A = p.T.map((_, i) => alzaAt(p, i, t) + sale(s, i)), B = bolaAt(p, t), glow = osc * (.62 + .25 * beat);
  matVaso.emissiveIntensity = glow; const oscuro = (i) => 1;
  vasos.forEach((o, i) => { const v = V[i], a = vasoAt(p, i, t - .025), b = vasoAt(p, i, t + .025), vx = (b[0] - a[0]) / .05, vz = (b[1] - a[1]) / .05, sp = Math.hypot(vx, vz), a2 = vasoAt(p, i, t - .075), ax = (vx - (a[0] - a2[0]) / .05) / .05, az = (vz - (a[1] - a2[1]) / .05) / .05, g = w > 0 && t < p.revealT; o.visible = v[2] > -12.9; o.position.set(v[0], v[2] + yT + A[i], v[1]); const f = g ? .15 : 1; o.rotation.set(cl(az * .0011 * f, -.13, .13) - .1 * cl(A[i] / 2), 0, cl(-ax * .0011 * f, -.13, .13)); if (s > Z.NUMEROS && Z.OPCIONES.includes(i)) o.rotation.z += .10 * Math.sin((s - Z.NUMEROS) * 11 + (Z.OPCIONES.indexOf(i) ? Math.PI : 0)) * (.35 + .65 * Math.max(0, Math.sin((s - Z.NUMEROS) * 2.4))); const est = g ? 0 : cl(sp / 16) * .06, pl = sp < .4 && A[i] < .01 ? .035 * beat : 0; o.scale.set(1 + pl * .5 - est * .3, 1 - pl + est, 1 + pl * .5 - est * .3);
    const e = estelas[i], P = e.geometry.attributes.position, K = e.geometry.attributes.color; e.visible = sp > .5 && v[2] > -.01 && t < p.stopT + .2; if (e.visible) { c1.set(osc > .5 ? '#8e9aff' : '#4456f5'); for (let q = 0; q < NE; q++) { const tt = t - q * .013, x = vasoAt(p, i, tt), y = vasoAt(p, i, tt - .01); let dx = x[0] - y[0], dz = x[1] - y[1]; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n; const an = VASO.r * (1 - q / NE * .75), al = (1 - q / NE) ** 1.5 * .5 * cl(n / .1) * (q ? 1 : 1); P.setXYZ(q * 2, x[0] - dz * an, .03 + yT, x[1] + dx * an); P.setXYZ(q * 2 + 1, x[0] + dz * an, .03 + yT, x[1] - dx * an); for (const s of [0, 1]) K.setXYZW(q * 2 + s, c1.r, c1.g, c1.b, al); } P.needsUpdate = K.needsUpdate = true; } });
  const ve = Math.max(0, B[3]) * .16; const du = LB ? p.target : dueno(p, t), sal = !LB && brinco(p, t); bola.visible = A[du] > .02 || LB || !!sal; bola.material.emissiveIntensity = .32 + .30 * osc; luzB.position.set(B[0], B[1] + 1.1, B[2]); luzB.intensity = bola.visible && (LB || !sal) ? 6 * osc : 0; bola.position.set(B[0], B[1] + BOLA * (1 - ve) + yT, B[2]); { const gr = 1 + .22 * Math.max(1 - sm((t - p.tapaT + .5) / .5), LB ? sm((t - p.salto.b) / .8) : 0); bola.position.y += BOLA * (gr - 1); bola.scale.set((1 + ve * .6) * gr, (1 - ve) * gr, (1 + ve * .6) * gr); } brillo.position.set(B[0], .02 + yT, B[2]); brillo.visible = bola.visible && B[1] < 1.3; brillo.material.opacity = .5 * cl(A[du] / 1.2 + (LB ? 1 : 0)) * cl(1.3 - B[1]) * (1 - .55 * osc) * (sal && !sal.demo ? .25 : 1);
  cola.forEach((m, k) => { const tt = t - .016 * (k + 1), q = !LB && t > p.goT && p.brincos.find(q => q.demo && t >= q.a && t < q.b + .12), v = q && tt > q.a ? bolaAt(p, Math.min(tt, q.b - .001)) : null; m.visible = !!v; if (v) { m.position.set(v[0], v[1] + BOLA + yT, v[2]); m.quaternion.copy(cam.quaternion); m.scale.setScalar(1 - k / cola.length * .65); m.material.opacity = (.42 - .2 * osc) * (1 - k / cola.length); } });
  polvo.userData.forEach(([x, y, z, r], i) => { const zz = 14 - (((z - D * 1.0) % 60) + 60) % 60; M4.compose(pv.set(x + (Math.abs(x) < 4.6 ? Math.sign(x) * 4.6 : 0), y - (Math.abs(x) < 5 ? 3 : 0), zz), q0.setFromAxisAngle(sv.set(.6, .8, 0), r + D * .15), sv.set(1, 1, 1)); polvo.setMatrixAt(i, M4); }); polvo.instanceMatrix.needsUpdate = true; polvo.material.color.copy(UN.line.value).multiplyScalar(.9); polvo.material.opacity = .55;
  if (solo) return V.map((v, i) => { const q = [-1, 1].map(k => proj(v[0] + k * .72, .1, v[1])); return [q[0][0], q[1][0], proj(v[0], 1.5, v[1])[1], q[0][1], v[2]]; });
  bloom.strength = .1 + .38 * osc; bloom.threshold = lerp(1, .5, osc); comp.render(1 / 60); drawHud(s, t, V, A, B);
}
const out = document.createElement('canvas'); out.width = W; out.height = H; const oc = out.getContext('2d', { alpha: false }); document.body.append(out);
window.encuadre = t => frame(t, true);
window.shot = async (t, q = .95) => { frame(t); oc.drawImage(gl.domElement, 0, 0); oc.drawImage(hud, 0, 0); const b = await new Promise(f => out.toBlob(f, 'image/jpeg', q)); return await new Promise(f => { const R = new FileReader(); R.onload = () => f(R.result.split(',')[1]); R.readAsDataURL(b); }); };
window.answers = ['encuesta']; window.ready = true;
