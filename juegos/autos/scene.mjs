import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CAR, carAt, beatAt, distAt, speedAt, rng, BAR_W } from './plan.mjs';
import * as logoHud from '/motor/comun/hud.mjs';
import { ENV3, entorno, autoPro, avenida, ASFALTO, Velocidad, pistaCanal, portal } from './pro.mjs';
import { ciudadLimpia, NEON_LIMPIO } from './ciudad.mjs';
import { ENVL, acuario, litoral, oceano, faro } from './litoral.mjs';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { ENV2, terreno, decorado, volcanLejos, roca, erupcion } from './temas.mjs';

await document.fonts.load('40px Russo');
const W = 1080, H = 1920, plan = await (await fetch(`/out/plan-${new URLSearchParams(location.search).get('v')}.json`)).json(), [ZA, ZT, ZB, ZE] = plan.ruta, HIELO = ZA === 'artico', MARCHA = plan.marcha, PRO = plan.pro, ES = +(new URLSearchParams(location.search).get('e') || 1);
const lerp = (a, b, u) => a + (b - a) * u, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
const back = u => { u = cl(u); const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };

const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
gl.setSize(W * ES, H * ES, false); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15 * (new URLSearchParams(location.search).get('v') === 'autos-09' ? 1.7 : 1);
const cam = new THREE.PerspectiveCamera(56, W / H, .5, 700);
const U = { trk: { value: new THREE.Vector4() }, boc: { value: new THREE.Vector2(1e6, 1e6) }, lp: { value: new THREE.Vector4(1e6, 2e6, 3e6, 1e6) }, lpc: { value: new THREE.Vector2() }, dist: { value: 0 }, time: { value: 0 }, beat: { value: 0 } };

// Trazado de la pista: curvas y desniveles reales. Todo (pista, decorado y autos) sigue la misma linea central.
const S0 = 13, K2 = 2.17, PISTA = `uniform vec4 trk; uniform float dist; uniform vec2 boc,lpc; uniform vec4 lp; vec2 T0_(float s){ vec2 u=(s-boc+vec2(70.,40.))/vec2(135.,110.); float A=1.-.86*exp(-u.x*u.x)-.6*exp(-u.y*u.y); return A*vec2(trk.x*(sin(s*trk.y)+.35*sin(s*trk.y*${K2}+1.3)), trk.z*(sin(s*trk.w+.6)+.3*sin(s*trk.w*${K2}))); }
vec2 T_(float s){ float k=smoothstep(lp.y,lp.z,s); return k<=0. ? T0_(s) : k>=1. ? T0_(s-lp.x)+lpc : mix(T0_(s),T0_(s-lp.x)+lpc,k); }
vec3 pista(float z){ float a=dist+${S0}.,b=dist-z; vec2 g=(T_(a+.5)-T_(a-.5)); return vec3(T_(b)-T_(a)-g*(b-a),0.); }\n`;
const T0_ = s => { const v = U.trk.value, b = U.boc.value, A = 1 - .86 * Math.exp(-(((s - b.x + 70) / 135) ** 2)) - .6 * Math.exp(-(((s - b.y + 40) / 110) ** 2)); return [A * v.x * (Math.sin(s * v.y) + .35 * Math.sin(s * v.y * K2 + 1.3)), A * v.z * (Math.sin(s * v.w + .6) + .3 * Math.sin(s * v.w * K2))]; };
const T_ = s => { const l = U.lp.value, k = THREE.MathUtils.smoothstep(s, l.y, l.z), a = T0_(s); if (k <= 0) return a; const b = T0_(s - l.x); return [a[0] + (b[0] + U.lpc.value.x - a[0]) * k, a[1] + (b[1] + U.lpc.value.y - a[1]) * k]; };
const pista = z => { const a = U.dist.value + S0, b = U.dist.value - z, A = T_(a), B = T_(b), p = T_(a + .5), q = T_(a - .5); return [0, 1].map(i => B[i] - A[i] - (p[i] - q[i]) * (b - a)); };
const rumbo = z => { const p = pista(z - 1), q = pista(z + 1); return [(p[0] - q[0]) / 2, (p[1] - q[1]) / 2]; };
function bendy(m) {
  m.onBeforeCompile = s => {
    s.uniforms.trk = U.trk; s.uniforms.boc = U.boc; s.uniforms.lp = U.lp; s.uniforms.lpc = U.lpc; s.uniforms.dist = U.dist; s.vertexShader = PISTA + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nmvPosition.xyz += mat3(viewMatrix) * pista((modelMatrix * vec4(transformed, 1.)).z); gl_Position = projectionMatrix * mvPosition;');
  }; m.customProgramCacheKey = () => 'pista'; return m;
}
const basic = o => bendy(new THREE.MeshBasicMaterial(o)), lam = o => bendy(new THREE.MeshLambertMaterial(o));
const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/* ---------- auto ---------- */
function box(w, h, l, x, y, z, taper = 1) {
  const g = new THREE.BoxGeometry(w, h, l, 1, 1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * taper); }
  g.translate(x, y, z); return g.toNonIndexed();
}
function profile(pts, w, bevel) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: w - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 });
  g.translate(0, 0, -(w - bevel * 2) / 2); g.rotateY(Math.PI / 2); g.deleteAttribute('uv'); return g;
}
const strip = g => { g.deleteAttribute('uv'); return g; };
const wheel = (x, z) => { const g = new THREE.CylinderGeometry(.43, .43, .36, 16); g.rotateZ(Math.PI / 2); g.translate(x, .43, z); return strip(g.toNonIndexed()); };
// perfil lateral: x+ = frente
const G = {
  body: mergeGeometries([
    profile([[-1.9, .35], [-1.95, .85], [-1.75, 1.0], [-.9, 1.02], [.6, .92], [1.75, .72], [1.95, .5], [1.9, .33]], 1.82, .09),
    strip(box(.5, .34, 1.0, -.82, .78, 1.22)), strip(box(.5, .34, 1.0, .82, .78, 1.22)),
    strip(box(.42, .24, .9, -.82, .68, -1.2)), strip(box(.42, .24, .9, .82, .68, -1.2)),
    strip(box(2.0, .09, .42, 0, 1.42, 1.82)),
  ]),
  roof: profile([[-.85, 1.38], [-.8, 1.47], [.05, 1.47], [.15, 1.38]], 1.28, .04),
  glass: profile([[-1.35, .98], [-.82, 1.4], [.1, 1.4], [.85, .92]], 1.42, .05),
  dark: mergeGeometries([wheel(-.86, 1.2), wheel(.86, 1.2), wheel(-.86, -1.2), wheel(.86, -1.2), strip(box(.1, .42, .2, -.62, 1.2, 1.82)), strip(box(.1, .42, .2, .62, 1.2, 1.82)), strip(box(1.6, .24, .1, 0, .45, 2.03))]),
  stripe: mergeGeometries([strip(box(.24, .02, .82, -.24, 1.535, .37)), strip(box(.24, .02, .82, .24, 1.535, .37))]),
  tail: strip(box(1.62, .16, .08, 0, .84, 2.05)),
  jet: mergeGeometries([strip(box(.22, .16, .1, -.42, .45, 2.1)), strip(box(.22, .16, .1, .42, .45, 2.1))]),
};
const glowTex = tex(128, 128, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.4, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
const trailTex = tex(32, 256, (c, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = Math.sin(Math.PI * (x + .5) / w) ** 2 * (1 - y / h) ** 1.7; c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, 1, 1); } });
const add = (map, o = 1) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });

function makeCar() {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b);
  const paint = new THREE.MeshPhongMaterial({ color: '#fff', shininess: 25, specular: '#222833', flatShading: false });
  const m = (geo, mat) => { const x = new THREE.Mesh(geo, mat); b.add(x); return x; };
  m(G.body, paint); m(G.roof, paint);
  m(G.glass, new THREE.MeshPhongMaterial({ color: '#0a1024', shininess: 30, specular: '#1c2a44' }));
  m(G.dark, new THREE.MeshLambertMaterial({ color: '#0b0c14' })); m(G.stripe, new THREE.MeshLambertMaterial({ color: '#10142a' }));
  const tail = m(G.tail, new THREE.MeshBasicMaterial({ color: '#ff1830' })), jet = m(G.jet, new THREE.MeshBasicMaterial({ color: '#fff' }));
  const flat = (w, l, mat, z, x = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat); p.rotation.x = -Math.PI / 2; p.position.set(x, .05, z); p.renderOrder = 3; g.add(p); return p; };
  const shadow = flat(3, 5.4, new THREE.MeshBasicMaterial({ map: glowTex, color: '#000', transparent: true, opacity: .8, depthWrite: false }), 0);
  const glow = flat(5.2, 8, add(glowTex, .55), 0); glow.position.y = .06;
  const trails = [-.55, .55].map(x => { const t = flat(.42, 1, add(trailTex, .95), 0, x); t.position.y = .3; return t; });
  const beam = flat(2.6, 7, add(trailTex, .35), -5.3); beam.rotation.z = Math.PI; beam.rotation.x = -Math.PI / 2;  beam.position.y = .08; beam.scale.y = -1; beam.rotation.z = 0;
  beam.material.side = THREE.DoubleSide;
  return { g, b, paint, tail, jet, glow, trails, beam, shadow };
}

/* ---------- mundos ---------- */
const ENV = {
  costa: { top: '#1b0b4b', mid: '#e0317f', low: '#ffb45a', fog: '#7a1f6e', road: '#1a0f33', edge: '#ff4fa0', edge2: '#ffc56b', amb: '#b58cff', sun: '#ffb070' },
  ciudad: { top: '#030a24', mid: '#0b3a78', low: '#17c3d6', fog: '#08274f', road: '#081226', edge: '#19e6ff', edge2: '#ff3fb4', amb: '#7fb0ff', sun: '#bfe4ff' },
  espacio: { top: '#05010f', mid: '#24106e', low: '#3a1bb0', fog: '#1d0d55', road: '#0c0618', edge: '#a06bff', edge2: '#36d6ff', amb: '#c0a0ff', sun: '#ffd0e0' },
};
Object.assign(ENV, {
  tormenta: { base: 'ciudad', top: '#05070f', mid: '#1b2438', low: '#3b4a66', fog: '#1a2336', road: '#070a12', edge: '#ff7a2a', edge2: '#ffd23a', amb: '#8fa6cc', sun: '#cfe0ff', dim: .38 },
  tunel: { base: 'tunel', top: '#12021f', mid: '#3a0a5e', low: '#120424', fog: '#4b0f78', road: '#140720', edge: '#ff3fb4', edge2: '#19e6ff', amb: '#d0a0ff', sun: '#ffd0f0', hue: .82 },
  volcan: { base: 'espacio', top: '#120404', mid: '#5a1405', low: '#7a2206', fog: '#4c1506', road: '#150807', edge: '#ff8a1f', edge2: '#ffd23a', amb: '#ffc090', sun: '#ffe0b0', hue: .04, cols: ['#3b1410', '#ff7a1a', '#5a2016', '#ffb52e'] },
  aurora: { base: 'espacio', top: '#010a1a', mid: '#062f55', low: '#05303f', fog: '#052c44', road: '#030c18', edge: '#16b87c', edge2: '#5f8bff', amb: '#7d9cc4', sun: '#cfe0ea', hue: .42, cols: ['#1fae7c', '#2f7fd0', '#8a50d0', '#58c8c0'] },
});
const EST = !!plan.estable; Object.assign(ENV, ENV2, ENV3, PRO ? ENVL : {}); if (plan.limpia) ENV.neon = { ...ENV.neon, ...NEON_LIMPIO };
const ROADW = 8.2, NEON = .5;   // NEON: la escena nueva va con mas luz general (exposicion 1.7) y con menos brillo de neon
function roadMat(e, mirrorAlpha) {
  return new THREE.ShaderMaterial({
    transparent: true, uniforms: { ...U, base: { value: new THREE.Color(e.road) }, c1: { value: new THREE.Color(e.edge) }, c2: { value: new THREE.Color(e.edge2) }, fogc: { value: new THREE.Color(e.fog) }, ZB: { value: plan.ruta.map(n => new THREE.Color(ENV[n].road)) }, Z1: { value: plan.ruta.map(n => new THREE.Color(ENV[n].edge)) }, Z2: { value: plan.ruta.map(n => new THREE.Color(ENV[n].edge2)) }, tun: { value: new THREE.Vector2(TUN0, TUN1) }, kS: { value: 0 }, lanes: { value: 4 }, line: { value: -999 }, slots: { value: 0 } },
    vertexShader: PISTA + `varying vec3 w; varying float dep; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vec4 mvPosition=viewMatrix*vec4(w+pista(w.z),1.); dep=-mvPosition.z; gl_Position=projectionMatrix*mvPosition; }`,
    defines: { BL: MARCHA ? '.62' : '1.' }, fragmentShader: `uniform vec4 lp; uniform float dist,time,beat,lanes,line; uniform vec3 fogc,ZB[4],Z1[4],Z2[4]; uniform vec2 tun; uniform float kS; varying vec3 w; varying float dep;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){ float s=w.z-dist; s+=step(lp.w,-s)*lp.x; float S=-s; vec3 base,c1,c2; if(S<tun.x){base=ZB[0];c1=Z1[0];c2=Z2[0];} else if(S<tun.y){base=ZB[1];c1=Z1[1];c2=Z2[1];${PRO ? 'float sal=smoothstep(tun.y-42.,tun.y,S); base=mix(base,ZB[2],sal);c1=mix(c1,Z1[2],sal);c2=mix(c2,Z2[2],sal);' : ''}} else {base=mix(ZB[2],ZB[3],kS);c1=mix(Z1[2],Z1[3],kS);c2=mix(Z2[2],Z2[3],kS);} float ax=abs(w.x); float aa=dep*.0011;
      float wet=n(vec2(w.x*.35,s*.06)); vec3 c=base*(.75+.6*n(vec2(w.x*6.,s*.5))); float a=mix(.62,.93,wet);
      ${PRO ? ASFALTO : ''}
      float L=3.15; float lx=abs(fract(w.x/L+.5+ .5)-.5)*L; float dash=${plan.limpia ? 'smoothstep(.0,.05,fract(s/15.))*smoothstep(.50,.42,fract(s/15.))' : 'step(fract(s/11.),.42)'};
      float ln=smoothstep(.09+aa,.05,lx)*dash*step(ax,7.); c=mix(c,vec3(.95),ln*.85); a=max(a,ln);
      float ed=smoothstep(.16+aa,.08,abs(ax-7.35)); c+=c1*ed*${PRO ? (2.2 * NEON).toFixed(3) : '2.2'}; a=max(a,ed);
      float curb=step(7.6,ax); vec3 cc=${plan.limpia ? 'mix(c1,vec3(.95),.62*smoothstep(.0,.16,abs(fract(s/15.)-.5)-.17))' : 'mix(c1,vec3(.95),step(.5,fract(s/5.)))'}; c=mix(c,cc*.55,curb); a=max(a,curb);
      float ch=mod(s,150.)-ax*.9; float v=mod(ch,5.); float chev=step(0.,ch)*step(ch,20.5)*step(2.4,v)*step(ax,6.6); ${PRO ? 'float gas=smoothstep(.25,.6,n(vec2(w.x*2.2,s*.9))); c+=c2*chev*(.16+.22*beat)*(.35+.65*gas); a=max(a,chev*.7*gas);' : 'c+=c2*chev*(.35+.35*beat); a=max(a,chev*.85);'}
      float lz=w.z-line; if(lz>0.&&lz<3.2&&ax<7.3){ float k=mod(floor(w.x/.8)+floor(lz/.8),2.); c=mix(vec3(.03),vec3(BL),k); a=1.; }
      float f=1.-exp(-pow(max(0.,dep-40.)*.0085,1.6)); c=mix(c,fogc,f); gl_FragColor=vec4(c,mix(a,1.,f)); 
      #include <colorspace_fragment>
    }`.replace('#include <colorspace_fragment>', ''),
  });
}
function sky(e, stars) {
  const m = new THREE.ShaderMaterial({
    depthWrite: false, side: THREE.BackSide, uniforms: { ...U, a: { value: new THREE.Color(e.top) }, b: { value: new THREE.Color(e.mid) }, c: { value: new THREE.Color(e.low) }, st: { value: stars }, au: { value: 0 } },
    vertexShader: `varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }`,
    fragmentShader: `uniform vec3 a,b,c; uniform float st,time,au; varying vec3 d; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec3 n=normalize(d); float y=${PRO ? 'n.y<0.?-n.y*1.6+.05:n.y' : 'n.y'}; vec3 k=mix(c,b,smoothstep(-.12,.10,y)); k=mix(k,a,smoothstep(.06,.42,y)); vec2 g=vec2(atan(n.x,-n.z),y)*70.; vec2 i=floor(g); float r=h(i); vec2 o=fract(g)-.5; k+=st*step(.9,r)*smoothstep(.12,.0,length(o))*(.6+.4*sin(time*4.+r*90.)); if(au>0.){ float x=atan(n.x,-n.z); for(int i=0;i<3;i++){ float f=float(i); float w=.085+.075*f+.022*sin(x*(4.+f)+time*.5+f*2.)+.012*sin(x*11.-time*.7+f); float h_=y-w; float ray=.55+.45*sin(x*(46.+f*13.)+sin(x*9.+time*.8)*2.5+f); float v=(h_<0.? exp(h_*70.): exp(-h_*(13.+f*4.)))*ray; k+=au*v*mix(vec3(.10,.95,.62),vec3(.50,.32,1.),clamp(h_*9.+f*.22,0.,1.))*(.62-.12*f); } } gl_FragColor=vec4(k,1.); }`,
  }); const s = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}

// ---------- recorrido continuo: costa -> tunel -> ciudad -> tormenta, todo en la misma pista ----------
U.trk.value.set(17, .018, 3.8, .023);
const inicio = env => plan.segs.find(q => q.env === env).t, alinear = d => Math.round((d + 26) / 9.5) * 9.5 - 26 - 4.75;
const TUN0 = alinear(distAt(plan, inicio(ZT)) + 12), TUN1 = alinear(distAt(plan, inicio(ZB)) + 12);
// Cada prop se recicla a lo largo de la pista; se dibuja tambien su reflejo.
U.boc.value.set(TUN0, TUN1);
const FIN = plan.finD, VUELTA = FIN - 110; U.lp.value.set(FIN, plan.metaD + 25, FIN - 38, VUELTA); { const m = (plan.metaD + FIN) / 2, a = T0_(m), b = T0_(m - FIN); U.lpc.value.set(a[0] - b[0], a[1] - b[1]); }
const sc = new THREE.Scene(), real = new THREE.Group(), mir = new THREE.Group(); mir.scale.y = -1; sc.add(real, mir); sc.fog = new THREE.Fog(ENV[ZA].fog, 60, 330);
const cielo = sky(ENV[ZA], .5), hemi = new THREE.HemisphereLight('#fff', '#000', 1.9), dirL = new THREE.DirectionalLight('#fff', 2.4), rimL = new THREE.DirectionalLight('#fff', 1.6); dirL.position.set(-6, 14, 10); rimL.position.set(8, 6, -14); sc.add(cielo, hemi, dirL, rimL);
const soloCosta = [], tint = { rail: [], ventana: [], arco: [], casa: [], palma: [] };
function makeZona(name, s0, s1, off = 0) {
  const e = ENV[name], kind = e.base || name, items = [];
  const R = rng(name.length * 77);
  const put = (make, count, gap, mirror = true, pad = kind === 'tunel' || kind === 'acuario' ? 0 : 9) => { const L = count * gap; for (let i = 0; i < count; i++) { const o = make(i, R); const it = { off, o, z0: i * gap, L, m: null, a: s0 + pad, b: s1 - (name === ZA && pad ? 62 : pad) }; real.add(o); if (mirror) { it.m = o.clone(); mir.add(it.m); } items.push(it); } };
  const side = i => i % 2 ? 1 : -1;
  // barandas
  const rail = basic({ color: PRO ? new THREE.Color(e.edge).multiplyScalar(NEON) : e.edge }), rail2 = lam({ color: '#221a44' });
  put(i => { const g = new THREE.Group(); for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.22, .22, 8.05, 1, 1, 3), rail); a.position.set(s * (ROADW + .3), 1.25, 0); const b = new THREE.Mesh(new THREE.BoxGeometry(.5, 1, 8.05, 1, 1, 3), rail2); b.position.set(s * (ROADW + .35), .5, 0); g.add(a, b); } return g; }, 40, 8, true, 0);
  if (name === ZB) tint.rail.push(rail);
  if (kind === 'hielo' || kind === 'lava') decorado(kind, put, side, lam, basic, tex);
  if (kind === 'neon') (plan.limpia ? ciudadLimpia : avenida)(put, side, basic, lam, add, glowTex);
  if (kind === 'acuario' && PRO) acuario(put, side, basic, lam, add, glowTex, U, TUN1 - TUN0);
  if (kind === 'costa') {
    if (!off) {
    const sun = new THREE.Mesh(new THREE.PlaneGeometry(210, 210), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: U, vertexShader: `varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 u; uniform float beat; void main(){ float r=length(u)*1.6; float k=smoothstep(1.,.985,r); float s=fract(u.y*7.); float cut=step(u.y,.12)*step(s,clamp(.12-u.y,.0,1.)*.95); vec3 c=mix(vec3(.75,.03,.2),vec3(.95,.38,.05),smoothstep(-.5,.55,u.y)); float g=exp(-max(0.,r-1.)*5.)*.45*(1.-k)*smoothstep(1.6,1.1,r); gl_FragColor=vec4(c*(.8+.12*beat),max(k*(1.-cut),g)); }` }));
    sun.position.set(0, 14, -420); sun.renderOrder = -5; sc.add(sun); soloCosta.push(sun); }
    if (PRO) { litoral(put, basic, lam, add, glowTex, U); return items; }
    const trunk = lam({ color: '#4a2168' }), leaf = lam({ color: '#1fbf8e', side: THREE.DoubleSide });
    const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [.3, 4, 0], [1.1, 8, 0], [2.4, 11.5, 0]].map(p => new THREE.Vector3(...p))), 10, .34, 7);
    const lg = new THREE.PlaneGeometry(1.5, 6, 2, 6); { const p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 3, x = p.getX(i) * Math.sin(Math.PI * cl(y / 6 * .93 + .07)); p.setXYZ(i, x, -.085 * y * y + .55 * y - Math.abs(x) * .4, y); } lg.computeVertexNormals(); }
    const leaves = mergeGeometries([...Array(9)].map((_, i) => lg.clone().rotateY(i / 9 * 6.283 + .2)));
    put((i, R) => { const g = new THREE.Group(), s = side(i); const p = new THREE.Group(); p.add(new THREE.Mesh(tg, trunk)); const l = new THREE.Mesh(leaves, leaf); l.position.set(2.4, 11.4, 0); p.add(l); p.position.x = s * (12.5 + R() * 2.5); p.rotation.y = (s > 0 ? Math.PI : 0) + (R() - .5); p.scale.setScalar(.85 + R() * .4); g.add(p); return g; }, 26, 11);
    const cols = ['#ff5fa8', '#ffb14d', '#56e0d0', '#9a6bff'];
    const win = cols.map(c => tex(128, 128, (x, w) => { x.fillStyle = c; x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(30,8,60,.45)'; x.fillRect(0, 0, w, 14); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { x.fillStyle = (a + b) % 2 ? '#fff3b8' : '#432064'; x.fillRect(12 + a * 40, 28 + b * 48, 26, 32); } })).map(t => lam({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .45 })); if (off) { tint.casa.push(...win); tint.palma.push([trunk, '#4a2168'], [leaf, '#1fbf8e']); }
    put((i, R) => { const g = new THREE.Group(), s = side(i), h = 7 + R() * 9; const b = new THREE.Mesh(new THREE.BoxGeometry(11, h, 14, 1, 1, 4), win[Math.floor(R() * 4)]); b.position.set(s * (24 + R() * 5), h / 2, 0); g.add(b); return g; }, 34, 9);
    if (off) return items;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial({ color: '#3a1160', fog: true })); sea.rotation.x = -Math.PI / 2; sea.position.y = -30; sc.add(sea); soloCosta.push(sea);
  }
  if (kind === 'ciudad') {
    const mk = (c1, seed) => { const r = rng(seed); const t = tex(128, 256, (x, w, h) => { x.fillStyle = '#071433'; x.fillRect(0, 0, w, h); for (let a = 0; a < 6; a++) for (let b = 0; b < 14; b++) if (r() < .55) { x.fillStyle = r() < .72 ? c1 : r() < .5 ? '#ffe39a' : '#ff5fc0'; x.globalAlpha = .5 + r() * .5; x.fillRect(8 + a * 20, 8 + b * 18, 13, 10); } x.globalAlpha = 1; }); return basic({ map: t, color: new THREE.Color().setScalar(e.dim || 1) }); };
    const mats = [mk('#28d7ff', 1), mk('#4f8dff', 2), mk('#7cf5e0', 3), mk('#b07bff', 4)]; tint.ventana.push(...mats);
    put((i, R) => { const g = new THREE.Group(), s = side(i), h = 26 + R() * 46, w = 11 + R() * 5; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 15, 1, 4, 4), mats[Math.floor(R() * 4)]); b.position.set(s * (19 + w / 2 + R() * 3), h / 2, 0); g.add(b); const n = new THREE.Mesh(new THREE.BoxGeometry(.5, h * .8, .5), basic({ color: ['#ff3fb4', '#19e6ff', '#ffd84a'][i % 3] })); n.position.set(s * 18.8, h * .45, 7.6); g.add(n); return g; }, 40, 8.5);
    const words = ['TURBO', 'NEÓN', 'RETO', 'FOCO', 'OJO', 'RÁPIDO'], hues = ['#ff3fb4', '#19e6ff', '#ffd84a', '#7dff9b'];
    put((i, R) => { const word = words[i % 6], c = hues[i % 4]; const t = tex(128, 512, (x, w, h) => { x.fillStyle = '#0a0a24'; x.fillRect(0, 0, w, h); x.strokeStyle = c; x.lineWidth = 9; x.strokeRect(9, 9, w - 18, h - 18); x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; const k = (h - 50) / word.length; x.font = `${Math.min(80, k * .9)}px Russo`; [...word].forEach((q, j) => x.fillText(q, w / 2, 25 + k * (j + .5))); }); const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(3, 11, .5), basic({ map: t })); b.position.set(side(i) * 14, 11, 0); g.add(b); const p = new THREE.Mesh(new THREE.BoxGeometry(.3, 6, .3), rail2); p.position.set(side(i) * 14, 3, 0); g.add(p); return g; }, 12, 28);
    const arch = c => { const g = new THREE.Group(), m = basic({ color: c }); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.5, 17, .5), m); p.position.set(s * 10.4, 8.5, 0); g.add(p); } const t = new THREE.Mesh(new THREE.BoxGeometry(21.3, .5, .5, 8), m); t.position.y = 17; g.add(t); return g; };
    put(i => { const a = arch('#fff'); tint.arco.push([a.children[0].material, i % 2 ? '#ff3fb4' : '#19e6ff', i % 2 ? '#ff5a1f' : '#ffb52e']); return a; }, 5, 68);
  }
  if (kind === 'tunel') {
    const rib = new THREE.TorusGeometry(19.4, .34, 6, 30, Math.PI), panel = new THREE.CylinderGeometry(20.4, 20.4, 9.6, 30, 3, true, -Math.PI / 2, Math.PI); panel.rotateX(-Math.PI / 2);
    const wall = [0, 1].map(k => { const t = tex(512, 128, (x, w, h) => { x.fillStyle = k ? '#1c0a33' : '#240c40'; x.fillRect(0, 0, w, h); x.strokeStyle = '#4a1f78'; x.lineWidth = 3; for (let a = 0; a <= 16; a++) { x.beginPath(); x.moveTo(a * 32, 0); x.lineTo(a * 32, h); x.stroke(); } for (const a of [3, 5, 11, 13]) { x.fillStyle = (a + k) % 2 ? '#ff5fc8' : '#35e6ff'; x.fillRect(a * 32 - 5, 12, 10, h - 24); } }); return basic({ map: t, side: THREE.DoubleSide }); });
    put(i => { const g = new THREE.Group(); g.add(new THREE.Mesh(panel, wall[i % 2])); return g; }, 30, 9.5);
    put(i => { const g = new THREE.Group(); g.add(new THREE.Mesh(rib, basic({ color: ['#ff3fb4', '#19e6ff', '#ffffff'][i % 3] }))); return g; }, 15, 19);
  }
  if (kind === 'espacio') {
    const ring = new THREE.TorusGeometry(15.5, .28, 6, 4, Math.PI * 4 / 3); ring.rotateZ(-Math.PI / 6);
    put(i => { const g = new THREE.Group(); const m = new THREE.Mesh(ring, basic({ color: new THREE.Color().setHSL(((e.hue ?? .5) + i * (e.hue ? .008 : .025)) % 1, e.hue ? .85 : 1, e.hue ? .42 : .58) })); m.position.y = 4; g.add(m); return g; }, 18, 19, false);
    const rock = [0, 1, 2, 3].map(i => new THREE.OctahedronGeometry(1, 0).scale(1, 2.4 + i * .5, 1)), cm = (e.cols || ['#ff4d85', '#8f5bff', '#39d6ff', '#ffb04d']).map(c => lam({ color: c, emissive: c, emissiveIntensity: .45, flatShading: true }));
    put((i, R) => { const g = new THREE.Group(), s = side(i), k = 1.2 + R() * 2.6; const m = new THREE.Mesh(rock[i % 4], cm[Math.floor(R() * 4)]); m.scale.setScalar(k); m.position.set(s * (20 + R() * 16), -2 + R() * 22, 0); m.rotation.set(R() - .5, R() * 3, R() - .5); g.add(m); return g; }, 60, 6);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: U, vertexShader: `varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 u; void main(){ vec2 q=vec2(u.x*.94+u.y*.34,u.y*.94-u.x*.34); float r=length(u)/.5; float k=smoothstep(1.,.98,r); float z=sqrt(max(0.,1.-r*r)); vec3 n=vec3(u/.5,z); float l=max(0.,dot(n,normalize(vec3(-.6,.7,.4)))); float b=.5+.5*sin(q.y*34.+sin(q.x*7.)*1.3); vec3 c=mix(vec3(1.,.28,.42),vec3(1.,.72,.4),b)*(l*1.1+.08); float rr=length(vec2(q.x,q.y*4.6)); float ri=smoothstep(.62,.64,rr)*smoothstep(.95,.93,rr)*(.55+.45*sin(rr*70.)); float front=step(q.y,0.); float a=max(k,ri*.8*max(front,1.-k)); c=mix(c,vec3(.8,.6,1.),ri*max(front,1.-k)*.8); c+=vec3(.6,.1,.4)*exp(-max(0.,r-1.)*6.)*(1.-k)*.3; gl_FragColor=vec4(c,a);} ` }));
    pl.position.set(-60, 105, -430); pl.renderOrder = -5; sc.add(pl);
  }
  return items;
}
const zonas = [...makeZona(ZA, -1e9, TUN0), ...makeZona(ZT, TUN0, TUN1), ...makeZona(ZB, TUN1, VUELTA), ...makeZona(ZA, VUELTA - FIN, TUN0, FIN)];
// montana con la boca del tunel: se ve a lo lejos y los autos se acercan hasta entrar
const boca = (() => {
  const g = new THREE.Group(), R = rng(5), NA = 34, NR = 13, P = [], rad = [22, 25, 30, 37, 46, 57, 70, 86, 105, 128, 155, 190, 230, 280];
  for (let j = 0; j <= NR; j++) for (let i = 0; i <= NA; i++) { const a = Math.PI * i / NA, q = rad[j], n = j ? (R() - .5) * q * .16 : 0, y0 = Math.sin(a) * (q + n), y = y0 < 34 ? y0 : 34 + 46 * (1 - Math.exp(-(y0 - 34) / 60)) + n * .7; P.push([Math.cos(a) * (q + n * .6), y - (i % NA ? 0 : 3), -Math.min(150, (q - 22) * .62) + (j ? (R() - .5) * 9 * Math.min(1, j / 3) : 0)]); }
  const pos = [], colr = [], c = new THREE.Color(); for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, q = [[a, a + NA + 1, a + 1], [a + 1, a + NA + 1, a + NA + 2]]; for (const t of q) { const y = (P[t[0]][1] + P[t[1]][1] + P[t[2]][1]) / 3; HIELO ? c.setHSL(.57 + R() * .02, .5, .3 + .5 * cl(y / 60) + R() * .09) : c.setHSL(.8 - .06 * cl(y / 80) + R() * .02, .52, .24 + .2 * cl(y / 70) + R() * .07); for (const k of t) { pos.push(...P[k]); colr.push(c.r, c.g, c.b); } } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); geo.computeVertexNormals();
  const roca = lam({ vertexColors: true, side: THREE.DoubleSide, transparent: true }); g.add(new THREE.Mesh(geo, roca));
  const arcoG = (r0, r1, d, z, mat) => { const f = new THREE.Shape(); f.absarc(0, 0, r1, 0, Math.PI, false); f.absarc(0, 0, r0, Math.PI, 0, true); const q = new THREE.ExtrudeGeometry(f, { depth: d, bevelEnabled: false, curveSegments: 40 }); q.translate(0, 0, z); const m = new THREE.Mesh(q, mat); g.add(m); return m; };
  arcoG(19.3, 24.5, 7, -4.5, lam({ color: '#5a4390' })); arcoG(19.2, 20.4, .8, 2.6, basic({ color: '#ffd23a', fog: false })); arcoG(23.3, 24.5, .8, 2.6, basic({ color: '#35e6ff', fog: false }));
  const t = tex(1024, 256, (x, w, h) => { x.fillStyle = '#150a2c'; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 40); x.fill(); x.strokeStyle = '#ffd23a'; x.lineWidth = 14; x.stroke(); x.fillStyle = '#ffd23a'; x.font = '170px Russo'; x.textAlign = 'center'; x.textBaseline = 'middle'; if (PRO) { x.font = '104px Russo'; x.fillText('BAJO EL MAR', w / 2, h / 2 + 8); } else x.fillText('TÚNEL', w / 2, h / 2 + 10); });
  const l = new THREE.Mesh(new THREE.PlaneGeometry(20, 5), basic({ map: t, transparent: true, fog: false })); l.position.set(0, 28, 3.2); g.add(l); sc.add(g); return { g, roca };
})();
const fondo = new THREE.Mesh(new THREE.CircleGeometry(20.6, 40), basic({ color: '#1a0730' })); sc.add(fondo); // fondo oscuro del tunel mientras no se ve la salida
const road = new THREE.Mesh(new THREE.PlaneGeometry(ROADW * 2 + .4, 420, 1, 140), roadMat(ENV[ZA])); road.rotation.x = -Math.PI / 2; road.position.z = -180; road.renderOrder = 1; sc.add(road);
const suelo = new THREE.Mesh(new THREE.PlaneGeometry(400, 420, HIELO ? 40 : 1, 140), basic({ color: '#fff', transparent: true, opacity: .9 })); suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, -.06, -180); suelo.renderOrder = 0; sc.add(suelo);
const piso = HIELO ? suelo.material = terreno(U, PISTA, TUN0, TUN1) : null, volcan = HIELO ? volcanLejos(U) : null; if (volcan) sc.add(volcan);
const w = (() => { const R = rng(462);
  // lineas de velocidad
  const sg = new THREE.PlaneGeometry(.07, 9), streaks = [...Array(46)].map((_, i) => { const m = new THREE.Mesh(sg, add(trailTex, .5)); m.rotation.x = -Math.PI / 2; m.userData = { x: (R() < .5 ? -1 : 1) * (8.8 + R() * 9), y: .5 + R() * 9, z: R() * 160 }; sc.add(m); return m; });
  const franja = tex(256, 64, (x, w, h) => { x.fillStyle = '#ffd21f'; x.fillRect(0, 0, w, h); x.fillStyle = '#15101c'; for (let i = -1; i < 6; i++) { x.beginPath(); x.moveTo(i * 52, h); x.lineTo(i * 52 + 26, h); x.lineTo(i * 52 + 26 + h, 0); x.lineTo(i * 52 + h, 0); x.fill(); } });
  const barreras = plan.obs.map(() => { if (HIELO) { const g = roca(), hl = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 9), add(glowTex, .6)); hl.position.y = .07; hl.rotation.x = -Math.PI / 2; hl.renderOrder = 3; hl.material.color.set('#ff5a1f'); g.add(hl); g.visible = false; sc.add(g); return { g, hl }; } const g = new THREE.Group(), M = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
    M(new THREE.BoxGeometry(BAR_W, .85, .7), new THREE.MeshLambertMaterial({ color: '#e8e6f0' }), 0, .42, 0); M(new THREE.BoxGeometry(BAR_W, 1.15, .35), new THREE.MeshBasicMaterial({ map: franja }), 0, 1.55, 0);
    for (const x of [-1, 1]) M(new THREE.SphereGeometry(.38, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff7a10' }), x * .95, 2.45, 0); const hl = M(new THREE.PlaneGeometry(7.5, 9), add(glowTex, .6), 0, .07, 0); hl.rotation.x = -Math.PI / 2; hl.renderOrder = 3; hl.material.color.set('#ff8a1f'); g.visible = false; sc.add(g); return { g, hl }; });
  const humo = [...Array(72)].map(() => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false })); m.renderOrder = 4; sc.add(m); return m; });
  let lluvia = null; { const n = 1500, pos = new Float32Array(n * 6), base = [...Array(n)].map(() => [R() * 44 - 22, R() * 24, R() * 95]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); lluvia = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#a9c8ff', transparent: true, opacity: .75, fog: false, depthWrite: false })); lluvia.frustumCulled = false; lluvia.renderOrder = 5; lluvia.userData.base = base; sc.add(lluvia); }
  // portico de salida con semaforo de carrera
  let salida = null; {
    const g = new THREE.Group(), M = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; }, metal = new THREE.MeshLambertMaterial({ color: '#2a2440' });
    for (const x of [-1, 1]) M(new THREE.BoxGeometry(.7, 8, .7), metal, x * 9.3, 4, 0); M(new THREE.BoxGeometry(19.3, .6, .8), metal, 0, 8, 0);
    const cuadros = tex(512, 32, (x, w, h) => { for (let i = 0; i < 32; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#fff' : '#111'; x.fillRect(i * 16, j * 16, 16, 16); } }); M(new THREE.BoxGeometry(19.3, .7, .3), new THREE.MeshBasicMaterial({ map: cuadros }), 0, 8.55, .4);
    M(new THREE.BoxGeometry(12.6, 3.7, .7), new THREE.MeshLambertMaterial({ color: '#0c0a16' }), 0, 6.1, .2);
    const focos = [-4, 0, 4].map(x => { const l = M(new THREE.CircleGeometry(1.35, 28), new THREE.MeshBasicMaterial({ color: '#200' }), x, 6.1, .6), a = M(new THREE.PlaneGeometry(9, 9), add(glowTex, 0), x, 6.1, .75), s = M(new THREE.PlaneGeometry(9, 20), add(glowTex, 0), x, .08, 6); s.rotation.x = -Math.PI / 2; a.renderOrder = 6; s.renderOrder = 3; return { l, a, s }; });
    sc.add(g); salida = { g, focos }; }
  const luz = new THREE.DirectionalLight('#dfe9ff', 0); luz.position.set(5, 20, -20); sc.add(luz);
  return { streaks, barreras, humo, lluvia, luz, salida };
})();
const reflejo = PRO ? entorno(gl) : null, cars = [...Array(8)].map(() => PRO ? autoPro(reflejo, add, glowTex, trailTex, EST) : makeCar()), ghost = cars.map(() => 0);

const rt = new THREE.WebGLRenderTarget(W * ES, H * ES, { type: THREE.HalfFloatType, samples: 4 });
const comp = new EffectComposer(gl, rt), rp = new RenderPass(new THREE.Scene(), cam), bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .5, .55, .82);
// mundos nuevos: mar, faro, ballena, espuma y los haces que marcan a los dos autos al final
const L3 = PRO ? { mar: oceano(sc, U, PISTA, TUN1 + 4, VUELTA), faro: faro(sc, add, glowTex), SF: distAt(plan, plan.stopT) + 120, haces: plan.par.map((_, n) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.5, 30, 30, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(plan.duo[n]) }, a: { value: 0 }, time: U.time }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c; uniform float a,time; varying vec2 u; void main(){ float v=pow(1.-u.y,1.3)*smoothstep(.05,.3,u.y); float q=.6+.4*sin(u.x*44.+time*2.); gl_FragColor=vec4(mix(c,vec3(1.),.25)*v*q*a,1.); }' })); g.renderOrder = 6; g.visible = false; sc.add(g); return g; }) } : null;
// la electricidad del paseo: parpadea y se corta con el primer trueno; vuelve al revelar
const puerta = PRO ? portal(sc, U, 'SIN COLOR', EST) : null, puerta2 = EST ? portal(sc, U, 'COLORES FALSOS', true) : null, vel_ = PRO ? new ShaderPass(Velocidad) : null; comp.addPass(rp); if (vel_) comp.addPass(vel_); comp.addPass(bloom); comp.addPass(new OutputPass());

/* ---------- fisica de la carrera ---------- */
const rayos = []; { const s = plan.segs.find(s => s.evento); for (const b of EST ? [0, 6, 11, 15] : [0, 4, 9.5, 14, 17, 21.5, 26]) rayos.push(s.t + b * s.beat); }
const rayoAt = t => { let k = 0; for (const q of rayos) if (t >= q) { const u = t - q; k = Math.max(k, Math.exp(-u * 9) * (u > .09 && u < .13 ? .25 : 1)); } return k; };
const HOT_ = plan.auto?.hex || '#ff0a10', HOT = HOT_, SAME = ['#eaf0ff'], CYCLE = plan.auto?.comunes || ['#eaf0ff', '#ffd23a', '#39f0d0', '#ff6fd0', '#9d7bff', '#7dff6a'];
const lava = HIELO ? erupcion(sc, add, glowTex, rng, plan, rayos.slice(1)) : null;
const hud = document.createElement('canvas'); hud.width = W; hud.height = H; const h = hud.getContext('2d');
const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

function txt(s, x, y, size, col = '#fff', o = {}) {
  h.save(); h.translate(x, y); h.scale(o.k ?? 1, o.k ?? 1); h.globalAlpha = o.a ?? 1; h.font = `${size}px Russo`; h.textBaseline = 'middle'; h.lineJoin = 'round';
  const parts = Array.isArray(s) ? s : [[s, col]], tot = parts.reduce((a, p) => a + h.measureText(p[0]).width, 0); let cx = -tot / 2; h.textAlign = 'left';
  const fit = Math.min(1, 940 / tot); h.scale(fit, fit);
  h.strokeStyle = '#0a0618'; h.lineWidth = size * .24; let q = cx; for (const p of parts) { h.strokeText(p[0], q, size * .05); q += h.measureText(p[0]).width; }
  q = cx; for (const p of parts) { h.fillStyle = p[1] || col; h.fillText(p[0], q, 0); q += h.measureText(p[0]).width; } h.restore();
}
const pop = (t, a, b) => t < a || t > b ? null : { k: back((t - a) / .22) * (1 - .0 * t), a: cl((b - t) / .12) };
const rr = (x, y, w, hh, r) => { h.beginPath(); h.roundRect(x, y, w, hh, r); };

// cartel de nivel: crece al subir de nivel; los tres bloquecitos muestran la dificultad (igual que en los vasos)
function nivel(N, t, u) {
  const [tn, n] = N.filter(q => t >= q[0]).at(-1), sube = n > 1 && tn > 0, y = t - tn, lab = ['', 'NIVEL NORMAL', 'NIVEL DIFÍCIL', 'NIVEL EXTREMO'][n], c = ['', '#5dff8f', '#ffd23a', '#ff4438'][n], fg = n === 3 ? '#fff' : '#0d0820';
  const k = sube ? back(y / .25) * (1 + .5 * (1 - sm((y - 1.1) / .3))) : u >= 0 ? back(u / .25) : 1; h.font = '40px Russo'; const tw = h.measureText(lab).width, lw = tw + 156;
  h.save(); h.translate(W / 2 + (sube && y < .5 ? Math.sin(y * 70) * 10 * (1 - y / .5) : 0), 178); h.scale(k, k); if (sube && y < .7) { const w = y / .7; h.globalAlpha = 1 - w; h.strokeStyle = c; h.lineWidth = 8; rr(-lw / 2 - 60 * w, -36 - 40 * w, lw + 120 * w, 72 + 80 * w, 36 + 40 * w); h.stroke(); h.globalAlpha = 1; }
  h.fillStyle = c; rr(-lw / 2, -36, lw, 72, 36); h.fill(); h.fillStyle = fg; h.textAlign = 'left'; h.textBaseline = 'middle'; h.fillText(lab, -lw / 2 + 32, 3); for (let i = 0; i < 3; i++) { const v = i < n ? (sube && i === n - 1 ? back((y - .2) / .25) : 1) : 0, x = -lw / 2 + 32 + tw + 30 + i * 26, a = 16 + i * 9; h.globalAlpha = .28; h.fillRect(x - 9, 17 - a, 18, a); h.globalAlpha = 1; if (v > 0) h.fillRect(x - 9, 17 - a * v, 18, a * v); } h.restore(); return c;
}
function drawHud(r, t, P) {
  h.clearRect(0, 0, W, H);
  const g = h.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(5,2,20,.62)'); g.addColorStop(1, 'rgba(5,2,20,0)'); h.fillStyle = g; h.fillRect(0, 0, W, 640);
  const v = h.createRadialGradient(W / 2, H / 2, 700, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, PRO ? 'rgba(0,0,10,.26)' : 'rgba(0,0,10,.55)'); h.fillStyle = v; h.fillRect(0, 0, W, H);
  const LB = t >= r.bucleT, u = t - r.bucleT, tl = t - r.duration, resta = r.duration - t, ev = t >= r.eventT && t < r.guessT; let tono = ev ? '#ff4438' : '#ffd23a';
  if (PRO) pistaCanal(h, r, t, LB ? 1 - sm((u - .15) / 2.6) : cl((t - r.goT) / (r.stopT + r.stopD * .5 - r.goT)), LB ? tl : t); else if (r.niveles.length) tono = nivel(r.niveles, t, LB ? u : -1); else {
  const u0 = ev ? r.eventT : 0, lab = ev ? '¡ALERTA! TORMENTA' : 'NIVEL DIFÍCIL'; h.font = '40px Russo'; const lw = h.measureText(lab).width + 64, lk = back((t - u0) / .25) * (LB ? 1 - sm((.42 - resta) / .3) : 1);
  h.save(); h.translate(W / 2, 178); h.scale(lk, lk); h.fillStyle = tono; rr(-lw / 2, -36, lw, 72, 36); h.fill(); h.fillStyle = ev ? '#fff' : '#0d0820'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(lab, 0, 3); h.restore();
  }
  if (!PRO) { // progreso: un autito que avanza hasta la meta
    const x0 = 150, x1 = 884, y = 268, p = LB ? 1 - sm((u - .15) / 2.6) : cl((t - r.goT) / (r.stopT + r.stopD * .5 - r.goT)), tf = LB ? tl : t, x = x0 + (x1 - x0) * p, bot = Math.sin(t * 26) * 1.6 * (p > 0 && p < 1);
    h.fillStyle = 'rgba(10,6,24,.6)'; rr(x0 - 6, y - 14, x1 - x0 + 12, 28, 14); h.fill(); h.fillStyle = 'rgba(255,255,255,.28)'; rr(x0, y - 8, x1 - x0, 16, 8); h.fill();
    h.fillStyle = tono; rr(x0, y - 8, Math.max(16, x - x0), 16, 8); h.fill(); h.fillStyle = 'rgba(255,255,255,.85)'; for (let k = x0 + 20; k < x1 - 60; k += 46) if (k > x + 60) h.fillRect(k, y - 2, 20, 4);
    // bandera de meta
    const fx = 900, fy = y - 50, ll = p >= 1 ? 1 + .12 * Math.abs(Math.sin(tf * 9)) : 1; h.save(); h.translate(fx, y + 18); h.scale(ll, ll); h.fillStyle = '#fff'; rr(-4, -76, 8, 78, 4); h.fill(); for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { const wv = Math.sin(tf * 7 - a * .9) * 3 * (a / 4); h.fillStyle = (a + b) % 2 ? '#fff' : '#14101f'; h.fillRect(4 + a * 13, -74 + b * 13 + wv, 13.6, 13.6); } h.restore();
    // autito
    h.save(); h.translate(x, y - 6 + bot); h.scale(1.12, 1.12); if (p > 0 && p < 1) { h.strokeStyle = 'rgba(255,255,255,.75)'; h.lineWidth = 4; h.lineCap = 'round'; for (let k = 0; k < (LB ? 0 : 3); k++) { const l = 16 + 12 * Math.abs(Math.sin(t * 17 + k * 2)); h.beginPath(); h.moveTo(-50, -12 + k * 11); h.lineTo(-50 - l, -12 + k * 11); h.stroke(); } }
    h.lineJoin = 'round'; h.fillStyle = MARCHA ? HOT : '#ff2a2a'; h.strokeStyle = '#0a0618'; h.lineWidth = 7; h.beginPath(); h.moveTo(-43, 8); h.lineTo(-43, -9); h.lineTo(-27, -12); h.lineTo(-14, -28); h.lineTo(9, -28); h.lineTo(23, -11); h.lineTo(41, -6); h.lineTo(43, 8); h.closePath(); h.stroke(); h.fill();
    h.fillStyle = '#bfe9ff'; h.beginPath(); h.moveTo(-18, -12); h.lineTo(-10, -23); h.lineTo(-1, -23); h.lineTo(-1, -12); h.fill(); h.beginPath(); h.moveTo(4, -12); h.lineTo(4, -23); h.lineTo(8, -23); h.lineTo(16, -12); h.fill(); h.fillStyle = '#ffd84a'; h.fillRect(36, -4, 7, 6);
    for (const k of [-24, 24]) { h.fillStyle = '#0a0618'; h.beginPath(); h.arc(k, 9, 11, 0, 7); h.fill(); h.fillStyle = '#d8d8e6'; h.beginPath(); h.arc(k, 9, 5, 0, 7); h.fill(); } h.restore();
  }
  if (MARCHA && t >= r.goT && t < r.goT + .5) { h.fillStyle = `rgba(60,255,130,${.16 * (1 - (t - r.goT) / .5)})`; h.fillRect(0, 0, W, H); }
  if (!MARCHA && t < r.goT + .5) { const n = Math.min(3, Math.floor(t + 1e-6)), ya = t >= r.goT, u = ya ? 1 - (t - r.goT) / .5 : Math.exp(-(t - n) * 3) * (n > 0) * .6 + n * .13; h.fillStyle = `rgba(4,2,16,${ya ? .16 * u : .16})`; h.fillRect(0, 0, W, H); const q = h.createRadialGradient(W / 2, 600, 60, W / 2, 600, 1150), c = ya ? '60,255,130' : '255,30,40'; q.addColorStop(0, `rgba(${c},${.2 * u})`); q.addColorStop(1, `rgba(${c},0)`); h.globalCompositeOperation = 'lighter'; h.fillStyle = q; h.fillRect(0, 0, W, H); h.globalCompositeOperation = 'source-over'; }
  if (LB && !MARCHA) { h.fillStyle = `rgba(4,2,16,${.16 * sm((u - .6) / 2)})`; h.fillRect(0, 0, W, H); }
  if (t >= r.eventT && t < r.stopT) { const k = (.5 + .5 * Math.cos((t - r.eventT) * 9)) * Math.exp(-(t - r.eventT) * .55) * (PRO ? .35 : .75) + (PRO ? 0 : .1), q = h.createRadialGradient(W / 2, H / 2, 560, W / 2, H / 2, 1120); q.addColorStop(0, 'rgba(255,40,20,0)'); q.addColorStop(1, `rgba(255,40,20,${k})`); h.fillStyle = q; h.fillRect(0, 0, W, H); const z = HIELO ? 0 : rayoAt(t); if (HIELO) { const z = rayoAt(t); if (z > .03) { h.fillStyle = `rgba(255,120,40,${z * .13})`; h.fillRect(0, 0, W, H); } } if (z > .03) { h.fillStyle = `rgba(215,230,255,${z * .16})`; h.fillRect(0, 0, W, H); const n = rayos.filter(q => q <= t).length, R = rng(n * 31), dibuja = (x, y, fin, g) => { h.beginPath(); h.moveTo(x, y); while (y < fin) { x += (R() - .5) * 90; y += 24 + R() * 34; h.lineTo(x, y); if (g > 5 && R() < .16) { const X = x, Y = y; h.stroke(); dibuja(x, y, y + 150, 3); h.lineWidth = g; h.beginPath(); h.moveTo(X, Y); } } h.lineWidth = g; h.stroke(); }; if (z > .2) { h.save(); h.globalAlpha = Math.min(1, z * 1.3); h.strokeStyle = '#f2f6ff'; h.shadowColor = '#7fa8ff'; h.shadowBlur = 40; h.lineJoin = 'round'; h.lineWidth = 8; dibuja(n % 2 ? 170 : 900, -10, 560, 8); h.restore(); } } }
  if (EST) { const fi = r.cues.find(c => c.fiesta); fuegos(t - r.revealT, LB ? 1 - sm(u / .8) : 1); if (fi) { fuegos(t - fi.a + .42, LB ? 1 - sm((u - .3) / .8) : 1, .26, 11, 200); dosmil(t - fi.a, LB ? 1 - sm(u / .25) : 1); } chapa(r, t, LB ? u : -1); }
  const bt = beatAt(plan, t), pulse = Math.sin((bt.b + bt.f) * Math.PI);
  for (const c of r.cues) { const o = pop(t, c.a, c.b); if (o) c.ve.forEach((l, i) => txt(l, W / 2, (EST ? 396 : 372) + i * 96, c.z, '#fff', MARCHA && c.a === 0 ? { k: 1, a: o.a } : o)); if (o && c.vis) llamado(c.vis, t - c.a, o.a); }
  // flechas del comienzo: apuntan a los dos autos mientras suena la pregunta (y ya estan en el ultimo cuadro, para el bucle)
  if (PRO && (t < 3.6 || r.duration - t < .4)) r.par.forEach((i, n) => { const p = P[i], y = n ? .1 : 1.75, z = p[1] + (n ? 1.75 : 0), o = pista(z), c = proj(p[0] + o[0], y + o[1], z), e = proj(p[0] + o[0] + 1, y + o[1], z), a = LB ? sm((.35 - (r.duration - t)) / .25) : 1 - sm((t - 2.85 - .5 * n) / .15); if (a <= 0) return;
    const k = cl((e[0] - c[0]) / 150, .62, 1.15), b = 16 * Math.abs(Math.sin((LB ? tl : t) * 6.2)) * k; h.save(); h.globalAlpha = a; h.translate(c[0], c[1] + (12 * k + b) * (n ? 1 : -1)); h.scale(k, n ? -k : k); h.lineJoin = 'round'; h.beginPath(); h.moveTo(0, 0); h.lineTo(-62, -66); h.lineTo(-26, -66); h.lineTo(-26, -150); h.lineTo(26, -150); h.lineTo(26, -66); h.lineTo(62, -66); h.closePath(); h.shadowColor = 'rgba(0,0,0,.6)'; h.shadowBlur = 16; h.strokeStyle = '#12152b'; h.lineWidth = 26; h.stroke(); h.shadowBlur = 0; h.strokeStyle = '#fff'; h.lineWidth = 14; h.stroke(); h.fillStyle = r.duo[n]; h.fill(); h.restore(); });
  // anillo objetivo
  if (t < r.drain + (EST ? .6 : 0) || u > 1.5) for (const i of r.par || [r.target]) { const p = P[i], o = pista(p[1]), c = proj(p[0] + o[0], .8 + o[1], p[1]), e = proj(p[0] + o[0] + 1.6, .8 + o[1], p[1]), rad = (e[0] - c[0]) * (1.05 + .07 * pulse) * (PRO ? 1 + 1.6 * Math.exp(-Math.max(0, t - 2.95 - .5 * r.par.indexOf(i)) * 9) : 1), a = PRO ? (EST ? cl((p[1] - (-24 + distAt(r, t) - distAt(r, r.drain)) - .5) / 3) : cl((r.drain - t) / .25)) * cl((t - 2.95 - .5 * r.par.indexOf(i)) / .1) * !LB : LB ? sm((u - 1.5) / .7) : cl((r.drain - t) / .25), cA = PRO ? r.duo[r.par.indexOf(i)] : '#fff'; if (PRO) { h.globalAlpha = a * .10; h.fillStyle = cA; h.beginPath(); h.arc(c[0], c[1], rad, 0, 7); h.fill(); } h.globalAlpha = a; if (PRO) { h.lineWidth = 17; h.strokeStyle = cA; h.beginPath(); h.arc(c[0], c[1], rad, 0, 7); h.stroke(); } h.lineWidth = PRO ? 6 : 9; h.strokeStyle = '#fff'; h.beginPath(); h.arc(c[0], c[1], rad, 0, 7); h.stroke(); const by = c[1] - rad - 24 - 12 * Math.abs(pulse); h.fillStyle = cA; if (PRO) { h.strokeStyle = '#fff'; h.lineWidth = 10; h.lineJoin = 'round'; } h.beginPath(); h.moveTo(c[0] - 26, by - 34); h.lineTo(c[0] + 26, by - 34); h.lineTo(c[0], by); if (PRO) { h.closePath(); h.stroke(); } h.fill(); h.globalAlpha = 1; }
  // numeros
  const nt = r.stopT + r.stopD * .8; if (t > nt && u < .35) P.forEach((p, i) => { const num = r.numberOf[i], k = back((t - nt - num * .035) / .2); if (t < nt + num * .035) return; const o = pista(p[1]), c = proj(p[0] + o[0], 1.3 + o[1], p[1] + .5), el = r.par ? r.par.indexOf(i) : i === r.target ? 0 : -1, win = t >= r.revealT + (r.par ? .12 + .25 * el : 0) && el >= 0, tw = t - r.revealT - (r.par ? .12 + .25 * el : 0); const dim = t >= r.revealT && !win; txt(String(num), c[0], c[1] - (win ? (r.par ? 70 : 95) * sm(tw / .2) : 0), win ? (r.par ? 142 : 128) : 64, win ? (r.par ? (EST ? ['#ff4a4a', '#4b9bff'] : ['#ff4a4a', '#ffd21f'])[el] : '#ffd84a') : '#fff', { k: win ? back(tw / .25) : k, a: (dim ? .4 : 1) * (LB ? 1 - sm(u / .35) : 1) }); });
  if (t >= r.guessT && t < r.revealT) {
    const q = r.revealT - t, left = Math.ceil(q), f = 1 - (q % 1 || 1), y = 1540, k = back((t - r.guessT) / .25);
    h.save(); h.translate(W / 2, y); h.scale(k, k); h.lineWidth = 20; h.strokeStyle = 'rgba(10,6,24,.8)'; h.fillStyle = 'rgba(10,6,24,.75)'; h.beginPath(); h.arc(0, 0, 104, 0, 7); h.fill(); h.stroke(); h.strokeStyle = '#ffd23a'; h.lineCap = 'round'; h.beginPath(); h.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + 6.283 * cl(q / r.guessD)); h.stroke(); h.restore();
    txt(left > 3 ? '?' : String(left), W / 2, y + 4, 120, '#fff', { k: 1 + .4 * (1 - sm(f * 3)) });
  }
  if (t >= r.revealT) {
    for (const i of r.par || [r.target]) { const R = rng(9 + i), u = t - r.revealT, p = P[i], o = pista(p[1]), c = proj(p[0] + o[0], 1.5 + o[1], p[1]);
    for (let i = 0; i < (r.par ? 60 : 90); i++) { const a = R() * 6.283, s = 300 + R() * 900, x = c[0] + Math.cos(a) * s * (1 - Math.exp(-2.5 * u)) * .7, y = c[1] + Math.sin(a) * s * (1 - Math.exp(-2.5 * u)) * .7 + 420 * u * u - 160 * u; h.save(); h.translate(x, y); h.rotate(a + u * 7 * (R() - .5)); h.globalAlpha = cl(2.4 - u); h.fillStyle = ['#ffd84a', '#ff4d85', '#3df5c6', '#7f9bff', '#fff'][i % 5]; h.fillRect(-11, -7 * Math.cos(u * 9 + i), 22, 14 * Math.cos(u * 9 + i)); h.restore(); }
  } }
  // destello en los cortes
  for (const [q, a] of [...r.segs.filter(m => m.fase === 'mix').map(m => [m.t, m.evento ? .3 : .1]), [r.revealT, .6]]) if (t >= q && t < q + .22) { h.fillStyle = `rgba(255,255,255,${a * (1 - (t - q) / .22)})`; h.fillRect(0, 0, W, H); }
}

// nivel: insignia chica bajo la pista del canal; crece al cambiar
function chapa(r, t, u) { const [tn, n] = r.niveles.filter(q => t >= q[0]).at(-1), col = ['', '#5dff8f', '#ffd23a', '#ff4438'][n], y = t - tn, k = (n > 1 ? back(y / .25) * (1 + .35 * (1 - sm((y - .9) / .3))) : u >= 0 ? back(u / .25) : 1); h.save(); h.translate(W / 2, 286); h.scale(k, k); h.fillStyle = col; h.strokeStyle = '#0a0618'; h.lineWidth = 7; rr(-88, -25, 176, 50, 25); h.stroke(); h.fill(); h.fillStyle = n === 3 ? '#fff' : '#0d0820'; h.font = '33px Russo'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText('NIVEL ' + n, 0, 3); h.restore(); }
// fuegos artificiales de la meta, detras de los textos
function dosmil(u, a) { if (u < 0 || a <= 0) return; h.save(); h.font = '250px Russo'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.lineJoin = 'round'; h.globalAlpha = a; [...'2027'].forEach((q, i) => { const v = u - .07 * i; if (v < 0) return; const k = back(v / .32) * (1 + .03 * Math.sin(u * 5 - i * .8)); h.save(); h.translate(W / 2 + (i - 1.5) * 182, 735 - 46 * Math.max(0, Math.sin(Math.PI * cl(v / .45))) + 7 * Math.sin(u * 3.4 - i * .7)); h.scale(k, k); h.shadowColor = 'rgba(255,190,40,.75)'; h.shadowBlur = 46; h.strokeStyle = '#2a1204'; h.lineWidth = 40; h.strokeText(q, 0, 10); h.shadowBlur = 0; h.strokeStyle = '#fff3c4'; h.lineWidth = 16; h.strokeText(q, 0, 0); const g = h.createLinearGradient(0, -105, 0, 105); g.addColorStop(0, '#fff6cf'); g.addColorStop(.42, '#ffd23a'); g.addColorStop(.55, '#f39a12'); g.addColorStop(1, '#ffe27a'); h.fillStyle = g; h.fillText(q, 0, 0); h.restore(); }); h.restore(); }
function fuegos(u, a, paso = .62, n = 9, sem = 70) { if (u < 0 || a <= 0) return; const C = ['#ff4a5a', '#5aa6ff', '#ffd84a', '#ff9ad8', '#8dffd8'], XY = [[200, 620], [880, 560], [560, 300], [930, 800], [150, 880], [720, 240], [300, 330], [900, 420], [180, 560]]; h.save(); h.lineCap = 'round'; for (let k = 0; k < n; k++) { const R = rng(sem + k), t0 = .05 + k * paso, [x, y] = XY[(k * (n > 9 ? 4 : 1)) % 9], v = u - t0, sube = v / .5; if (v < 0 || v > 2.4) continue; const c = C[k % 5]; if (sube < 1) { h.strokeStyle = '#fff3d0'; h.globalAlpha = a * .9; h.lineWidth = 7; const yy = lerp(y + 420, y, 1 - (1 - sube) ** 2); h.beginPath(); h.moveTo(x, yy); h.lineTo(x, yy + 90 * (1 - sube)); h.stroke(); continue; }
    const e = v - .5, r0 = 300 * (1 - Math.exp(-3.4 * e)), ap = cl(1 - e / 1.8) ** 1.3; if (e < .22) { const g = h.createRadialGradient(x, y, 0, x, y, 260); g.addColorStop(0, 'rgba(255,250,230,.85)'); g.addColorStop(1, 'rgba(255,250,230,0)'); h.globalAlpha = a * (1 - e / .22); h.fillStyle = g; h.fillRect(x - 260, y - 260, 520, 520); }
    for (let i = 0; i < 42; i++) { const g = i / 42 * 6.283 + R() * .1, q = r0 * (i % 2 ? .55 : 1) * (.85 + .15 * R()), X = x + Math.cos(g) * q, Y = y + Math.sin(g) * q + 90 * e * e, l = 46 * ap; h.globalAlpha = a * ap; h.strokeStyle = h.fillStyle = i % 3 ? c : '#fff6e0'; h.lineWidth = 8 * (.4 + .6 * ap); h.beginPath(); h.moveTo(X - Math.cos(g) * l, Y - Math.sin(g) * l); h.lineTo(X, Y); h.stroke(); h.beginPath(); h.arc(X, Y, 7 * (.4 + .6 * ap), 0, 7); h.fill(); } } h.restore(); }
// llamados a la accion: compartir y seguir
function llamado(que, u, a) {
  if (MARCHA) { logoHud.h.clearRect(0, 0, W, H); logoHud.llamado(que, u, a, EST ? 'todo' : undefined); h.drawImage(logoHud.hud, 0, PRO && que === 'compartir' ? 100 : 0); return; }   // version con el logo de la marca
  const y = 655; h.save(); h.translate(W / 2, y); h.globalAlpha = a;
  if (que === 'compartir') {
    const k = back((u - .12) / .28), g = 1 + .07 * Math.max(0, Math.sin((u - .5) * 9)) * (u > .5); if (u < .12) { h.restore(); return; }
    for (let i = 0; i < 2; i++) { const w = ((u - .35 - i * .45) / .9); if (w > 0 && w < 1) { h.globalAlpha = a * (1 - w) * .7; h.strokeStyle = '#fff'; h.lineWidth = 8; h.beginPath(); h.arc(0, 0, 96 + 95 * w, 0, 7); h.stroke(); } } h.globalAlpha = a;
    h.scale(k * g, k * g); h.fillStyle = '#fff'; h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 30; h.beginPath(); h.arc(0, 0, 96, 0, 7); h.fill(); h.shadowBlur = 0;
    const d = 5 * Math.sin(u * 9); h.translate(d, 0); h.fillStyle = '#1f7bff'; h.beginPath(); h.moveTo(62, -8); h.lineTo(8, -54); h.lineTo(8, -27); h.bezierCurveTo(-34, -24, -56, 4, -58, 46); h.bezierCurveTo(-42, 22, -20, 13, 8, 12); h.lineTo(8, 38); h.closePath(); h.fill(); h.lineJoin = 'round'; h.lineWidth = 7; h.strokeStyle = '#1f7bff'; h.stroke();
  } else {
    const k = back((u - .1) / .28), tap = .86, ya = u > tap, ap = 1 - .1 * Math.exp(-(((u - tap) / .07) ** 2)) + (ya ? .1 * Math.exp(-(u - tap) * 7) * Math.sin((u - tap) * 24) : 0); if (u < .1) { h.restore(); return; }
    if (ya) { const w = (u - tap) / .55; if (w < 1) { h.globalAlpha = a * (1 - w); h.strokeStyle = '#ffd23a'; h.lineWidth = 9; for (let i = 0; i < 14; i++) { const g = i / 14 * 6.283, q = 1 - (1 - w) ** 3, ex = Math.cos(g), ey = Math.sin(g); h.beginPath(); h.moveTo(ex * (235 + 60 * q), ey * (70 + 60 * q)); h.lineTo(ex * (255 + 110 * q), ey * (85 + 105 * q)); h.stroke(); } h.globalAlpha = a; } }
    h.save(); h.scale(k * ap, k * ap); const an = ya ? 500 : 400; h.fillStyle = ya ? '#f4f4fa' : '#ff2440'; h.shadowColor = 'rgba(0,0,0,.55)'; h.shadowBlur = 30; h.beginPath(); h.roundRect(-an / 2, -66, an, 132, 66); h.fill(); h.shadowBlur = 0;
    h.font = '64px Russo'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillStyle = ya ? '#120c24' : '#fff'; h.fillText(ya ? 'SIGUIENDO' : 'SEGUIR', ya ? -34 : 0, 5);
    if (ya) { const v = cl((u - tap - .05) / .2); h.strokeStyle = '#12b76a'; h.lineWidth = 13; h.lineCap = h.lineJoin = 'round'; h.beginPath(); h.moveTo(172, 2); h.lineTo(172 + 16 * Math.min(1, v * 2), 2 + 17 * Math.min(1, v * 2)); if (v > .5) h.lineTo(188 + 28 * (v * 2 - 1), 19 - 38 * (v * 2 - 1)); h.stroke(); } h.restore();
    const e = sm((u - .3) / .45), s = sm((u - 1.15) / .3); h.globalAlpha = a * cl((u - .3) / .15) * (1 - s); h.translate(120 + 190 * (1 - e) + 60 * s, 30 + 230 * (1 - e) + 90 * s); const z = 1.5 * (1 - .14 * Math.exp(-(((u - tap) / .07) ** 2))); h.scale(z, z);
    h.fillStyle = '#fff'; h.strokeStyle = '#120c24'; h.lineWidth = 6; h.lineJoin = 'round'; h.beginPath(); h.moveTo(0, 0); h.lineTo(0, 58); h.lineTo(14, 45); h.lineTo(24, 68); h.lineTo(36, 63); h.lineTo(26, 41); h.lineTo(44, 40); h.closePath(); h.stroke(); h.fill();
  }
  h.restore();
}

let kCam = 0; const col = new THREE.Color(), col2 = new THREE.Color(), c3 = new THREE.Color();
// el sol de siempre, al fondo de la avenida y de la costa, con su reflejo en la pista
const soles = PRO ? soloCosta.filter(o => o.geometry.parameters.width === 210) : []; if (PRO) { soles[0].scale.setScalar(.8); suelo.material.opacity = .62; suelo.material.needsUpdate = true; }
function solPro(D, kS) { const c = D > TUN1 - 200 && t_ < plan.bucleT; soles[0].visible = D < TUN0 - 6 || D > TUN1 - 170; soles[0].position.set(c ? 42 + pista(-300)[0] * .12 : cl(pista(-230)[0] * 1.25, -150, 150), c ? 30 - 210 * (1 - sm((D - TUN1 + 165) / 150)) - 190 * kS : 34, -420); }
let t_ = 0, CAM = null, cruda = null;
const camAt = t => { const n = CAM.length, u = ((t / plan.duration) % 1 + 1) % 1 * n, i = Math.floor(u) % n, f = u - Math.floor(u), a = CAM[i], b = CAM[(i + 1) % n]; return a.map((x, k) => x + (b[k] - x) * f); };
function estabiliza() { // muestrea la camara a 120 por segundo y la promedia con una campana de .2 s (cierra sobre si misma, para que el final empalme)
  const n = Math.round(plan.duration * 120), A = []; for (let i = 0; i < n; i++) { frame(i / n * plan.duration, true); const q = cruda; if (i) { const p = A[i - 1]; if (p[3] * q[3] + p[4] * q[4] + p[5] * q[5] + p[6] * q[6] < 0) for (let k = 3; k < 7; k++) q[k] *= -1; } A.push(q); }
  const s = .2 * 120, R = Math.ceil(s * 3), G = [...Array(2 * R + 1)].map((_, k) => Math.exp(-(((k - R) / s) ** 2) / 2)), T = G.reduce((a, b) => a + b); CAM = A.map((_, i) => { const o = Array(8).fill(0); for (let k = -R; k <= R; k++) { const q = A[((i + k) % n + n) % n], g = G[k + R] / T; for (let j = 0; j < 8; j++) o[j] += q[j] * g; } return o; });
  const sac = B => { let m = 0, mx = 0; for (let i = 6; i < n - 6; i += 2) { const j = k => B[i + k], a = [0, 1, 2, 3, 4, 5, 6].map(k => (j(4)[k] - 3 * j(2)[k] + 3 * j(0)[k] - j(-2)[k]) * (k > 2 ? 30 : 1)), v = Math.hypot(...a); m += v; mx = Math.max(mx, v); } return [(m / n * 2).toFixed(4), mx.toFixed(3)]; }; window.tirones = { antes: sac(A), ahora: sac(CAM) };
}
function frame(t, solo) { t_ = t;
  const r = plan; let gi = 0; r.segs.forEach((q, i) => { if (t >= q.t - 1e-6) gi = i; }); while (!r.segs[gi].env) gi--; const sg = r.segs[gi], ev = !!sg.evento;
  const D = distAt(r, t), v = speedAt(r, t), vn = v / r.segs[0].v, bf = beatAt(r, t).f, beat = Math.exp(-bf * 5), stop = t >= r.stopT, rayo = ev ? rayoAt(t) : 0;
  const LB = t >= r.bucleT, u = t - r.bucleT, tl = t - r.duration, kL = LB ? sm((u - .1) / 2.2) : 0, DL = LB ? D - FIN : D, tt = MARCHA && LB ? tl : t, vaiven = (f, g = 0) => lerp(Math.sin(t * f + g), Math.sin(tl * f + g), kL);
  U.dist.value = D; U.time.value = LB ? tl : t; U.beat.value = beat;
  const kT = sm((D - TUN0 + 45) / 62), kC = sm((D - TUN1 + 42) / 60), kS = sm((t - r.eventT) / 1.5) * (PRO ? 1 - sm((t - r.revealT - .15) / 1.5) : 1), cT = sm((D - TUN0 - 18) / 30), cC = PRO ? sm((D - TUN1 + 120) / 100) : sm((D - TUN1 + 330) / 70), E = ENV;
  const mez = (o, k, a = kT, b = kC) => o.set(E[ZA][k]).lerp(c3.set(E[ZT][k]), a).lerp(c3.set(E[ZB][k]), b).lerp(c3.set(E[ZE][k]), kS).lerp(c3.set(E[ZA][k]), kL);
  mez(sc.fog.color, 'fog'); road.material.uniforms.fogc.value.copy(sc.fog.color); road.material.uniforms.kS.value = kS; if (piso) { piso.uniforms.fogc.value.copy(sc.fog.color); piso.uniforms.kE.value = kS * (1 - kL) * (.75 + .5 * rayo); } else mez(suelo.material.color, 'road'); if (PRO) { const q = LB ? 1 - sm(u / 2) : sm((D - TUN0 + 330) / 130); suelo.material.opacity = lerp(.62, 1, q); suelo.material.color.lerp(sc.fog.color, .34 * q); }   // antes del tunel el suelo se vuelve firme: nada se asoma por debajo
  if (volcan) { const q = volcan.material.uniforms, sale = LB ? 1 - sm((u - .2) / 2) : 1; volcan.visible = D > TUN1 - 150 && sale > 0; volcan.scale.setScalar(.5); volcan.position.set(pista(-150)[0] * .35, 62 + pista(-300)[1] * .3 - 150 * (1 - sale), -425); q.alfa.value = sm((D - TUN1 + 150) / 60); q.kE.value = kS; q.eT.value = Math.max(0, t - r.eventT); cielo.material.uniforms.au.value = LB ? kL : 1 - cT; } mez(hemi.color, 'amb'); mez(hemi.groundColor, 'road'); mez(dirL.color, 'sun'); mez(rimL.color, 'edge');
  const cu = cielo.material.uniforms; mez(cu.a.value, 'top', cT, cC); mez(cu.b.value, 'mid', cT, cC); mez(cu.c.value, 'low', cT, cC); cu.st.value = lerp(lerp(.5, 1, cC), .5, kL); if (PRO) solPro(D, kS * (1 - kL)); else soloCosta.forEach((o, i) => { o.visible = D < TUN0 + 22 || kL > 0; if (!i) o.position.y = 14 - 190 * (LB ? 1 - sm((u - .2) / 2.5) : 0); });
  { const k = LB ? sm((u - .1) / 1.5) : 0; tint.casa.forEach(m => { m.color.setScalar(lerp(.12, 1, k)); m.emissiveIntensity = lerp(.1, .45, k); }); tint.palma.forEach(([m, c]) => m.color.set(c).multiplyScalar(lerp(.2, 1, k))); }
  if (PRO) {
    const M = L3.mar, on = D > TUN1 - 330 && (!LB || D < VUELTA + 60), z = D - L3.SF, paso = 420 / 190; M.m.visible = on; M.m.position.z = -180 + D % paso; M.u.fogc.value.copy(sc.fog.color); mez(M.u.alto.value, 'mid'); mez(M.u.bajo.value, 'low'); M.u.kS.value = kS; M.u.sol.value = soles[0].position.x;
const F = L3.faro, o = pista(z), cerca = cl((z + 420) / 220); F.g.visible = z > -420 && z < 40; F.g.position.set(58 + o[0], o[1], z); F.haz.rotation.y = t * 1.15; F.haz.children.forEach(q => { q.children[0].material.opacity = (.16 + .5 * kS) * cerca; }); F.halo.material.opacity = (.45 + .4 * kS) * cerca;
  }
  tint.rail.forEach(m => { m.color.set(E[ZB].edge).lerp(c3.set(E[ZE].edge), kS); if (PRO) m.color.multiplyScalar(NEON); }); tint.ventana.forEach(m => m.color.setScalar(lerp(1, E[ZE].dim ?? 1, kS))); tint.arco.forEach(([m, a, b]) => m.color.set(a).lerp(c3.set(b), kS));
  { const S = Math.max(D + 238, TUN0 + 30); fondo.visible = !PRO && S < TUN1 - 4; fondo.position.z = D - S; }
  { const z = D - TUN0; boca.g.visible = z > -430 && z < 24; boca.g.position.z = z; boca.roca.opacity = cl((z + 430) / 90); }
  const curva = (rumbo(-S0 - 12)[0] - rumbo(-S0 + 12)[0]) * 1.0, o17 = pista(17), mira = pista(-26), tv = ev && !stop ? .11 + .5 * Math.exp(-(t - r.eventT) * 3) : .035;
  cam.fov = 58 + 5.5 * cl(vn - 1, 0, 1.2) - .9 * beat * cl(vn) + (t > r.revealT ? -3.5 * sm((t - r.revealT) / .4) * (LB ? 1 - sm(u / .9) : 1) : 0);
  cam.position.set(o17[0] * .8 + vaiven(.6) * .5 + Math.sin(tt * 37) * tv * vn, (EST ? 13.1 : 14.2) + o17[1] * .9 + vaiven(.45) * .5 + Math.sin(tt * 43 + 1) * tv * vn, EST ? 15.7 : 17.2);
  const asoma = sm((D - TUN0 + 250) / 110) * (1 - sm((D - TUN0 + 20) / 60)) + .6 * sm((D - TUN1 + 200) / 100) * (1 - sm((D - TUN1 + 10) / 60)) + (HIELO ? .95 * sm((t - r.eventT + .5) / .6) * (1 - sm((t - r.eventT - 1.5) / .9)) + .55 * sm((D - TUN1 - 10) / 60) * (1 - sm((t - r.stopT) / .8)) : 0);
  if (PRO) { // entra a ras de pista entre los dos autos y sube hasta la vista de juego; al final baja y empalma
    const k = LB ? sm((u - .5) / (r.duration - r.bucleT - .9)) : 1 - sm((t - 1.35) / 2.1), [A, B] = r.par.map(i => carAt(r, i, t)), mx = (A[0] + B[0]) / 2, mz = Math.max(A[1], B[1]), ab = Math.max(0, Math.abs(A[0] - B[0]) - 3) + .4 * Math.max(0, Math.abs(A[1] - B[1]) - 4), lej = (EST ? 8.9 : 8.2) + 1.35 * ab, q = pista(mz + lej);
    cam.position.lerp(new THREE.Vector3(mx + (EST ? .75 : 0) + q[0] + (EST ? .25 : .5) * Math.sin(tt * .9), 2.55 + .55 * ab + q[1] + .04 * Math.sin(tt * 31), mz + lej), k); const o = pista(-20), a = [lerp(mira[0] * .55, mx * .8 + (EST ? .9 : 0) + o[0] * .5, k), lerp(mira[1] * .55 + 2.9 + 3 * asoma, 2.5 + o[1] * .5, k), lerp(-17.5, -20, k)]; cam.fov += 6 * k; cam.lookAt(...a); kCam = k;
    const ya = t >= r.goT && !LB ? Math.exp(-(t - r.goT) * 3.2) : 0, por = !LB && t > r.drain - .1 ? Math.exp(-Math.abs(t - r.drain - .1) * 5) : 0; cam.fov += 7 * ya * cl((t - r.goT) / .08) - 3 * por; cam.position.x += Math.sin(t * 71) * .16 * (ya + por); cam.position.y += Math.sin(t * 83) * .14 * (ya + por);
    vel_.uniforms.c.value.set(.5, lerp(.40, .52, k)); vel_.uniforms.k.value = (lerp(.004, .009, k) + .012 * ya) * cl(vn) * (1 + .6 * cl(vn - 1)) * (stop && !LB ? cl(vn) : 1); vel_.uniforms.s.value = (t * 60) % 97;
  } else cam.lookAt(mira[0] * .55, mira[1] * .55 + 4.6 * asoma, -17.5); cam.rotation.z += cl(-curva * .42, -.13, .13) * cl(vn); 
  if (EST) { // camara estabilizada: toda la trayectoria ya esta calculada y suavizada; encima solo van golpes con entrada y salida en curva
    if (!CAM) { cruda = [...cam.position.toArray(), ...cam.quaternion.toArray(), cam.fov]; return; }
    const q = camAt(t); cam.position.set(q[0], q[1], q[2]); cam.quaternion.set(q[3], q[4], q[5], q[6]).normalize(); const g = (a, d) => { const v = (t - a) / d; return v <= 0 ? 0 : v * Math.exp(1 - v); }; cam.fov = q[7] + 4.5 * g(r.goT, .16) + 2.2 * g(r.falsoT + .2, .14) + 3.5 * g(r.eventT, .16) + 2.6 * g(r.cambioT, .12) - 2.5 * g(r.stopT, .22) * !LB; }
  cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  for (const it of zonas) { const Di = D - it.off, z = 26 - (((it.z0 - Di) % it.L) + it.L) % it.L, S = Di - z, v = S >= it.a && S < it.b; it.o.visible = v; it.o.position.z = z; if (it.m) { it.m.visible = v; it.m.position.z = z; } }
  road.material.uniforms.line.value = !MARCHA && LB && D - r.metaD > 28 ? DL - 25 : !MARCHA && D < 90 ? D - 25 : D - r.dist[Math.round((r.stopT + r.stopD * .62) * 120)] - 2.2;
  const previa = !MARCHA && t < r.goT, luces = previa ? Math.min(3, Math.floor(t + 1e-6)) : 0;
  if (w.salida) { const { g, focos } = w.salida, z = DL - 28, o = pista(z), a = rumbo(z); g.visible = !MARCHA && z < 12 && (!LB || z > -262); g.position.set(o[0], o[1] + (LB ? 0 : 26 * Math.max(0, t - r.goT - .45) ** 2), z); g.rotation.set(0, -Math.atan(a[0]), 0); focos.forEach((f, i) => { const on = !LB && (!previa || i < luces), c = !on ? '#2a0508' : previa ? '#ff0812' : '#14f060', k = previa && i === luces - 1 ? 1 + .8 * Math.exp(-(t - luces) * 6) : 1; f.l.material.color.set(c).multiplyScalar(on ? 1.35 * k : 1); f.a.material.color.set(c); f.a.material.opacity = on ? .5 * k * cl(1 - (t - r.goT - .4) / .5) : 0; f.s.material.color.set(c); f.s.material.opacity = on ? .38 * k * cl(1 - (t - r.goT - .3) / .5) : 0; }); }
  for (const q of w.streaks) { const u = q.userData, z = 14 - (((u.z - (MARCHA ? DL : D) * 1.5) % 160) + 160) % 160, o = pista(z); q.position.set(u.x + o[0], u.y + o[1], z); q.scale.y = .2 + vn * 1.1; q.material.opacity = (PRO ? .2 : .4) * cl(vn - .1); q.visible = vn > .1 && !(PRO && w.streaks.indexOf(q) > 11); }
  w.barreras.forEach((b, i) => { const q = r.obs[i], z = -13 + D - q.D; b.g.visible = z > -230 && z < 22; const o = pista(z), a = rumbo(z); b.g.position.set(q.x + o[0], o[1], z); b.g.rotation.set(Math.atan(a[1]), -Math.atan(a[0]), 0); b.hl.material.opacity = .35 + .45 * (Math.sin(t * 22) > 0 ? 1 : 0); });
  w.luz.intensity = previa ? luces * .9 : ev ? rayo * 2.2 : t >= r.goT && t < r.goT + .8 ? (MARCHA ? 1.2 : 3) * (1 - (t - r.goT) / .8) : 0; w.luz.color.set(previa ? '#ff2030' : ev ? (HIELO ? '#ff9a50' : '#dfe9ff') : '#40ff90');
  const kR = kS * (LB && !PRO ? 1 - sm(u / 1.5) : 1); w.lluvia.visible = kR > 0 && !HIELO; if (lava) lava(t, D, q => distAt(r, q), pista, kR); w.lluvia.material.opacity = (EST ? .3 : PRO ? .5 : .75) * kR; if (kS > 0 && !HIELO) { const { base } = w.lluvia.userData, a = w.lluvia.geometry.attributes.position; base.forEach(([x, y, z], i) => { const yy = ((y - t * 34) % 24 + 24) % 24, zz = 14 - (((z - D * .75) % 95) + 95) % 95, k = .045 * (.3 + v * .75) * .5; a.setXYZ(i * 2, x, yy, zz); a.setXYZ(i * 2 + 1, x + .12, yy + 1.5, zz - k); }); a.needsUpdate = true; }
  const vel = (i, t) => { const a = carAt(r, i, t - .04), b = carAt(r, i, t + .04); return [(b[0] - a[0]) / .08, (b[1] - a[1]) / .08]; };
  const P = r.T.map((_, i) => carAt(r, i, t)), k0 = sg.fase === 'mix' ? gi * 2 + Math.floor((t - sg.t + 1e-6) / (sg.beat * 8)) : 0, common = PRO && t < r.drain + 1.9 ? CYCLE[0] : stop ? SAME[0] : CYCLE[(k0 + 4) % CYCLE.length === 0 || k0 < 3 ? 0 : k0 % CYCLE.length];
  let nh = 0; const gz = PRO ? -24 + D - distAt(r, r.drain) : 0; if (puerta) { const o = pista(gz), a = rumbo(gz); puerta.c.value = cl((12 - gz) / 14) * .8; puerta.g.visible = !LB && gz > -235 && gz < 24; puerta.g.position.set(o[0], o[1], gz); puerta.alto.position.y = 46 * cl((gz + 16) / 38) ** 1.7; puerta.g.rotation.set(Math.atan(a[1]) * .3, -Math.atan(a[0]), 0); }
  const gz2 = EST ? -24 + D - distAt(r, r.falsoT) : 0; if (EST) { puerta.alto.position.y = 0; for (const [pu, z] of [[puerta, gz], [puerta2, gz2]]) { const o = pista(z), a = rumbo(z); pu.c.value = .95; pu.g.visible = !LB && z > -235 && z < 15; pu.g.position.set(o[0], o[1], z); pu.g.rotation.set(0, -Math.atan(a[0]), 0); const ve = 1 - sm((z + 15) / 9); pu.alto.visible = ve > 0; pu.alto.traverse(q => { if (q.material) q.material.opacity = ve; }); } }
  cars.forEach((c, i) => {
    if (c.g.parent !== sc) sc.add(c.g);
    const p = P[i], [vx, vz] = vel(i, t), [px, pz] = vel(i, t - .12), az = (vz - pz) / .12, o = pista(p[1]), a = rumbo(p[1]), firme = LB ? 1 : 1 - sm((t - r.stopT - r.stopD * .5) / (r.stopD * .3));
    c.g.scale.setScalar(CAR.k); c.g.position.set(p[0] + o[0], o[1], p[1]); c.g.rotation.set(Math.atan(a[1]), -Math.atan(a[0]), cl(curva * .05, -.05, .05), 'YXZ');
    c.b.rotation.y = cl(-(vx * .036 + (vx - px) / .12 * .0035) * firme, -.62, .62); c.b.rotation.z = cl((vx - px) / .12 * .0032 + vx * .006, -.17, .17); c.b.rotation.x = cl(-az * .0016 - vz * .002, -.07, .07) - (stop && !LB ? .05 * firme * cl(vn) : 0); c.b.position.y = Math.abs(Math.sin(tt * 23 + i * 2)) * .03 * vn + (previa || LB ? Math.abs(Math.sin((LB ? tl : t) * 41 + i * 1.7)) * .035 * (LB ? sm(u / .3) : 1) : 0);
    const el = r.par ? r.par.indexOf(i) : i === r.target ? 0 : -1, HOT = PRO ? r.duo[Math.max(0, el)] : HOT_, pasa = PRO ? sm((gz - p[1] + 1.4) / 2.8) : 0, hot = el >= 0 && ((PRO ? pasa < 1 : t < r.drain) || t >= r.revealT), dim = t >= r.revealT && !hot ? (LB ? 1 - sm(u / .6) : 1) : 0; col.set(hot ? HOT : common); if (PRO && pasa > 0 && pasa < 1 && el >= 0) col.lerp(c3.set(common), pasa); if (MARCHA && !PRO && el >= 0 && t >= r.drain && t < r.drain + .4) col.set(HOT).lerp(c3.set(common), sm((t - r.drain) / .4)); if (dim) col.multiplyScalar(lerp(1, .22, dim));
    const nitro = cl((-vz - 3) / 9), freno = LB ? sm((r.duration - t < 1.5 ? 1.5 - (r.duration - t) : 0) / .2) : stop || previa ? 1 : cl((vz - 1.5) / 5);
    c.paint.color.copy(col); c.paint.emissive.copy(col).multiplyScalar(lerp(hot ? (MARCHA ? .5 : .32) : ev ? .2 : MARCHA ? .07 : .13, .02, dim)); c.tail.material.color.set('#ff1830').multiplyScalar(.9 + 2.2 * freno);
    c.glow.material.color.copy(col2.copy(col)); c.glow.material.opacity = lerp(hot ? .8 : (.3 + .16 * beat) * (PRO ? .3 : MARCHA ? .55 : 1), .05, dim); if (PRO && hot) c.glow.material.opacity *= .5 + .5 * dim; c.jet.material.color.setRGB(1, .75, .45).multiplyScalar((.2 + 1.4 * cl(vn)) * (.5 + 1.8 * nitro));
    const len = (5.5 + 8 * nitro) * cl(vn, 0, 1.3) * (.92 + .08 * Math.sin(tt * 60 + i)); c.trails.forEach(q => { q.visible = len > .3; q.scale.y = len; q.position.z = 2.1 + len / 2; q.position.y = .4; q.material.color.copy(col); q.material.opacity = .5 + .4 * nitro; }); c.beam.material.opacity = lerp(ev ? .55 : .3, .03, dim) * (PRO ? .4 : 1);
    const chispa = PRO && !LB ? Math.exp(-(((gz - p[1]) / 4.5) ** 2)) : 0; if (chispa > .01) { c.glow.material.opacity = Math.min(1.6, c.glow.material.opacity + 1.3 * chispa); c.glow.material.color.lerp(c3.set('#ffffff'), chispa); c.paint.emissive.lerp(c3.set('#ffffff'), .5 * chispa); }
    if (PRO) { c.mb.rotation.copy(c.b.rotation); c.mb.position.copy(c.b.position); c.ruedas.forEach(q => { q.rotation.x = -D * 2.38 * (1 / CAR.k) % 6.283; }); c.paint.emissive.multiplyScalar(hot ? .35 : .5); { const v = hot ? 1 - pasa * (t < r.revealT ? 1 : 0) : 0; c.paint.color.multiplyScalar(1 - .42 * v); if (v) { c3.set(HOT); const y = Math.min(c3.r, c3.g, c3.b); c.paint.color.r = Math.max(0, c.paint.color.r - y * v); c.paint.color.g = Math.max(0, c.paint.color.g - y * v); c.paint.color.b = Math.max(0, c.paint.color.b - y * v); } c.paint.envMapIntensity = c.liso.envMapIntensity = lerp(.8, .3, v); } c.liso.color.copy(c.paint.color); c.liso.emissive.copy(c.paint.emissive); c.rojo.material.opacity = (.22 + .5 * freno) * (1 - .9 * dim); c.trails.forEach(q => { q.position.y = .8; q.material.color.set('#ff2038').lerp(col2, .55); }); c.llamas.forEach(q => { q.material.opacity = .9 * nitro * cl(vn); q.scale.setScalar(.35 + .9 * nitro * (.8 + .2 * Math.sin(t * 90 + i))); }); }
    if (EST) { // cada auto tiene un color antes y otro despues de la pantalla; el corte lo hace la pantalla misma, a lo largo de la carroceria
      const fa = t >= r.falsoT - 2 && t < r.revealT ? (t >= r.cambioT ? r.falsos[1] : r.falsos[0]).indexOf(i) : -1, tras = t >= r.cambioT, p2 = t > (r.drain + r.falsoT) / 2, zz = p2 ? gz2 : gz, blanco = '#eef1ff', rev = t >= r.revealT;
      const A = rev ? (el >= 0 ? r.duo[el] : null) : p2 ? null : el >= 0 ? r.duo[el] : null, B = rev ? A : p2 ? (fa >= 0 ? r.duo[fa] : null) : null, on = !rev && !tras && t < r.falsoT + 1.2 && Math.abs(zz - p[1]) < 30;
      const pinta = (c, C, E) => { C.set(c || blanco); if (c) { E.copy(C).multiplyScalar(.30); C.multiplyScalar(.82); } else E.copy(C).multiplyScalar(ev ? .12 : .05); if (dim) { C.multiplyScalar(lerp(1, .22, dim)); E.multiplyScalar(lerp(1, .1, dim)); } };
      const o2 = pista(zz), a2 = rumbo(zz), th = -Math.atan(a2[0]); c.corte.uP.value.set(o2[0], o2[1], zz); c.corte.uN.value.set(Math.sin(th), 0, Math.cos(th)); c.corte.uOn.value = on ? 1 : 0;
      const cruzo = zz > p[1], actual = on ? (cruzo ? B : A) : rev ? A : p2 ? (t >= r.falsoT + .2 ? B : A) : cruzo ? B : A; if (on) { pinta(A, c.paint.color, c.paint.emissive); pinta(B, c.corte.uB.value, c.corte.uBE.value); } else pinta(actual, c.paint.color, c.paint.emissive);
      c.liso.color.copy(c.paint.color); c.liso.emissive.copy(c.paint.emissive); c.paint.envMapIntensity = c.liso.envMapIntensity = actual ? .4 : .8; col2.set(actual || blanco); c.glow.material.color.copy(col2); c.glow.material.opacity = lerp(actual ? .62 : .09, .03, dim); c.trails.forEach(q => q.material.color.set('#ff2038').lerp(col2, .55)); }
    // humo de derrape: cada bocanada nace donde el auto derrapo y se queda atras
    for (let k = 1; k <= 9; k++) { const m = w.humo[nh++], q = t - (k - 1 + (t * 28 % 1)) / 28, u = t - q, [hx] = q > 0 ? vel(i, q) : [0], lat = cl((Math.abs(hx) - 5) / 6) + (q > r.stopT && q < r.stopT + r.stopD * .6 ? .8 : 0) + (q > r.goT - .5 && q < r.goT + .8 ? .9 : 0) + (q > r.bucleT + .05 && q < r.bucleT + 1 ? .9 : 0) + (q > r.duration - 1.5 && q < r.duration - .5 ? .7 * cl((r.duration - .5 - q) / .3) : 0); if (lat <= .02 || q <= 0) { m.visible = false; continue; } const b = carAt(r, i, q), z = b[1] + 1.3 + (D - distAt(r, q)) * .55, oo = pista(z); m.visible = z < 13; m.position.set(b[0] + oo[0] + Math.sin(k * 7 + i) * .3, .45 + u * 2 + oo[1], z); m.scale.setScalar(.9 + u * 7.5); m.material.opacity = .34 * cl(lat) * cl(1 - u / .32); m.material.color.set(HIELO ? (D > TUN1 && !LB ? '#c9a49a' : '#e6f6ff') : ev ? '#9fb6dd' : '#e9dcff'); }
  });
  if (PRO) L3.haces.forEach((q, n) => { const c = P[r.par[n]], o = pista(c[1]), a = sm((t - r.revealT - .05 - .25 * n) / .3) * (LB ? 1 - sm(u / .7) : 1); q.visible = a > 0; q.position.set(c[0] + o[0], 15 + o[1], c[1]); q.scale.set(1 - .25 * a, 1, 1 - .25 * a); q.material.uniforms.a.value = a * (.42 + .1 * beat); });
  if (solo) return cars.map((c, i) => { const q = pista(P[i][1]), f = [-1, 1].map(k => proj(P[i][0] + q[0] + k, .8 + q[1], P[i][1])); return [f[0][0], f[1][0], f[0][1]]; });
  rp.scene = sc; bloom.strength = (.42 + .14 * beat) * (PRO ? NEON : 1); comp.render(1 / 60); drawHud(r, t, P);
}

const out = document.createElement('canvas'); out.width = W * ES; out.height = H * ES; const oc = out.getContext('2d', { alpha: false });
document.body.append(out);
if (EST) { estabiliza(); } window.escena = { sc, real, mir, road, suelo, U, pista };
window.encuadre = t => frame(t, true);
window.shot = async (t, q = .95) => { frame(t); oc.drawImage(gl.domElement, 0, 0); oc.drawImage(hud, 0, 0, W * ES, H * ES); const b = await new Promise(f => out.toBlob(f, 'image/jpeg', q)); return await new Promise(f => { const R = new FileReader(); R.onload = () => f(R.result.split(',')[1]); R.readAsDataURL(b); }); };
await document.fonts.load('40px Russo'); { const f = carAt(plan, plan.target, plan.revealEnd - .02); window.answers = [plan.finals.findIndex(q => Math.hypot(q[0] - f[0], q[1] - f[1]) < .05) + 1]; } window.ready = true;
