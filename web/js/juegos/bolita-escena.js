// La escena 3D de la bolita: vasos, tablero, pista de rayas y ciudad de cubos.
import * as T from '../../vendor/three.min.js';

const PASO = 1.12;
const AZUL = 0x2029e6, CREMA = 0xf3ece2, NARANJA = 0xff5426, MARINO = 0x0d1030;

const CIUDADES = [
  { fondo: 0x156b78, cubos: [0x2b9492, 0x19737f, 0xc79934, 0x273dae, 0x52aa9c] },
  { fondo: 0x45206b, cubos: [0x643494, 0xd66d38, 0x3c2484, 0xca9438, 0x7c4bac] },
  { fondo: 0xa75542, cubos: [0xca7f44, 0xb8493a, 0xd2aa5a, 0x246975, 0x9e3848] },
];

const suave = t => t * t * (3 - 2 * t);

export function crearEscena(lienzo, reloj, quieto, alCambiar) {
  const r = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  let pixeles = Math.min(devicePixelRatio || 1, 2);
  r.setPixelRatio(pixeles);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;

  const esc = new T.Scene();
  esc.background = new T.Color(CIUDADES[0].fondo);
  esc.fog = new T.Fog(CIUDADES[0].fondo, 16, 44);
  const cam = new T.PerspectiveCamera(38, 1, 0.1, 80);

  const cielo = new T.HemisphereLight(0xffffff, 0x8a86c8, 1.5);
  const sol = new T.DirectionalLight(0xfff1dc, 1.75);
  sol.position.set(-4, 9, 3);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22 });
  sol.shadow.normalBias = 0.03;
  const contra = new T.DirectionalLight(0xffb070, 0.9); contra.position.set(5, 4, -7);
  esc.add(cielo, sol, contra);

  // --- Pista: las tres rayas del logo de Nejo Shorts ---
  const TRAMOS_PISTA = 60, LARGO = 58, ANCHO = 3.7;
  const lona = document.createElement('canvas');
  lona.width = 256; lona.height = 256;
  const g = lona.getContext('2d');
  g.fillStyle = '#0f3569'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#f3ece2';
  for (const x of [16, 98, 180]) g.fillRect(x, 0, 60, 256);
  g.fillStyle = 'rgba(15,53,105,.16)';
  for (const x of [16, 98, 180]) g.fillRect(x + 54, 0, 6, 256);
  g.fillStyle = 'rgba(255,255,255,.6)';
  for (const x of [16, 98, 180]) g.fillRect(x, 0, 4, 256);
  const rayas = new T.CanvasTexture(lona);
  rayas.colorSpace = T.SRGBColorSpace;
  rayas.wrapT = T.RepeatWrapping;
  rayas.repeat.y = LARGO / 4;
  rayas.anisotropy = 4;
  const geoPista = new T.PlaneGeometry(ANCHO, LARGO, 1, TRAMOS_PISTA);
  const matPista = new T.MeshLambertMaterial({ map: rayas, side: T.DoubleSide });
  const pista = new T.Mesh(geoPista, matPista);
  pista.receiveShadow = true;
  pista.frustumCulled = false;
  esc.add(pista);

  let curva = 0.014;
  const curvaX = z => curva * z * z * (z < 0 ? 1 : -0.6);
  const curvaY = z => (z < 0 ? 0.004 * z * z : 0);
  function doblarPista() {
    const p = geoPista.attributes.position;
    for (let i = 0; i <= TRAMOS_PISTA; i++) {
      const z = -44 + (i / TRAMOS_PISTA) * LARGO;
      for (let k = 0; k < 2; k++)
        p.setXYZ(i * 2 + k, curvaX(z) + (k - 0.5) * ANCHO, curvaY(z) - 0.42, z);
    }
    p.needsUpdate = true;
    geoPista.computeVertexNormals();
  }

  // --- Cubos ---
  const cuadra = new T.Shape(), lc = 0.68, rc = 0.2;
  cuadra.moveTo(-lc + rc, -lc); cuadra.lineTo(lc - rc, -lc); cuadra.quadraticCurveTo(lc, -lc, lc, -lc + rc); cuadra.lineTo(lc, lc - rc); cuadra.quadraticCurveTo(lc, lc, lc - rc, lc); cuadra.lineTo(-lc + rc, lc); cuadra.quadraticCurveTo(-lc, lc, -lc, lc - rc); cuadra.lineTo(-lc, -lc + rc); cuadra.quadraticCurveTo(-lc, -lc, -lc + rc, -lc);
  const geoCubo = new T.ExtrudeGeometry(cuadra, { depth: 2.7, bevelSize: 0.13, bevelThickness: 0.13, bevelSegments: 3, curveSegments: 4 }); geoCubo.rotateX(-Math.PI / 2); geoCubo.translate(0, -1.35, 0);
  const FILAS_C = 30, POR_LADO = 4, PASO_C = 1.75, LARGO_C = FILAS_C * PASO_C;
  const cubos = new T.InstancedMesh(geoCubo, new T.MeshPhongMaterial({ shininess: 14, specular: 0x1c1c26 }), FILAS_C * POR_LADO * 2);
  cubos.frustumCulled = false;
  esc.add(cubos);
  const datos = [];
  for (let f = 0; f < FILAS_C; f++) for (let l = -1; l <= 1; l += 2) for (let k = 0; k < POR_LADO; k++)
    datos.push({ z: f * PASO_C, x: l * (2.95 + k * PASO_C), y: -2.5 + Math.random() * (0.5 + k * 0.4), f: Math.random() * 6 });
  const M = new T.Matrix4(), col = new T.Color();
  function pintar(ciudad) {
    datos.forEach((_, i) => cubos.setColorAt(i, col.setHex(ciudad.cubos[Math.floor(Math.random() * ciudad.cubos.length)])));
    cubos.instanceColor.needsUpdate = true;
  }

  // --- Tablero ---
  const tablero = new T.Group();
  esc.add(tablero);
  const forma = new T.Shape();
  const h = 0.51, q = 0.12;
  forma.moveTo(-h + q, -h); forma.lineTo(h - q, -h); forma.quadraticCurveTo(h, -h, h, -h + q);
  forma.lineTo(h, h - q); forma.quadraticCurveTo(h, h, h - q, h); forma.lineTo(-h + q, h);
  forma.quadraticCurveTo(-h, h, -h, h - q); forma.lineTo(-h, -h + q); forma.quadraticCurveTo(-h, -h, -h + q, -h);
  const geoLosa = new T.ExtrudeGeometry(forma, { depth: 0.22, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 3, curveSegments: 6 });
  geoLosa.rotateX(-Math.PI / 2); geoLosa.translate(0, -0.257, 0);
  const matLosa = new T.MeshPhongMaterial({ color: CREMA, shininess: 25, specular: 0x333333 });
  const geoAro = new T.RingGeometry(0.4, 0.425, 40); geoAro.rotateX(-Math.PI / 2);
  const matAro = new T.MeshBasicMaterial({ color: 0xaab0cc });
  const geoMarca = new T.RingGeometry(0.4, 0.49, 40); geoMarca.rotateX(-Math.PI / 2);
  const marca = new T.Mesh(geoMarca, new T.MeshBasicMaterial({ color: NARANJA }));
  marca.visible = false;

  // --- Vasos ---
  const ALTO = 0.86, radio = y => 0.385 - 0.115 * (y / ALTO);
  const perfil = [[0.34, 0.02], [0.4, 0], [0.41, 0.04], [0.39, 0.08]];
  for (let y = 0.12; y <= 0.76; y += 0.16) perfil.push([radio(y), y]);
  perfil.push([0.268, 0.8], [0.25, 0.845], [0.215, 0.865], [0.19, 0.85], [0, 0.85]);
  const geoVaso = new T.LatheGeometry(perfil.map(([x, y]) => new T.Vector2(x, y)), 36);
  const bandas = [0.2, 0.3, 0.4].map(y => new T.LatheGeometry(
    [[radio(y), y], [radio(y) + 0.012, y + 0.006], [radio(y + 0.052) + 0.012, y + 0.046], [radio(y + 0.052), y + 0.052]]
      .map(([x, yy]) => new T.Vector2(x, yy)), 36));
  const lsom = document.createElement('canvas'); lsom.width = lsom.height = 64; { const q = lsom.getContext('2d'), z = q.createRadialGradient(32, 32, 8, 32, 32, 32); z.addColorStop(0, 'rgba(20,12,40,.62)'); z.addColorStop(.6, 'rgba(20,12,40,.36)'); z.addColorStop(1, 'rgba(20,12,40,0)'); q.fillStyle = z; q.fillRect(0, 0, 64, 64); }
  const geoSom = new T.PlaneGeometry(1.16, 1.16); geoSom.rotateX(-Math.PI / 2); const matSom = new T.MeshBasicMaterial({ map: new T.CanvasTexture(lsom), transparent: true, depthWrite: false });
  const matVaso = new T.MeshPhongMaterial({ color: 0x2a35ff, shininess: 95, specular: 0x9aa4ff, side: T.DoubleSide });
  const matBanda = new T.MeshPhongMaterial({ color: 0xffffff, emissive: 0xc9b8ff, emissiveIntensity: 0 });
  const bola = new T.Mesh(new T.SphereGeometry(0.235, 32, 20), new T.MeshPhongMaterial({ color: NARANJA, emissive: 0x661400, shininess: 110, specular: 0xffffff }));
  bola.castShadow = true;
  let vasos = [], cfg = null;

  const lugar = (casilla, v = new T.Vector3()) => v.set(
    ((casilla % cfg.cols) - (cfg.cols - 1) / 2) * PASO, 0.04,
    (Math.floor(casilla / cfg.cols) - (cfg.filas - 1) / 2) * PASO);

  function armar(c, partida) {
    cfg = c;
    tablero.clear();
    tablero.rotation.y = 0;
    const total = c.cols * c.filas;
    const losas = new T.InstancedMesh(geoLosa, matLosa, total);
    const aros = new T.InstancedMesh(geoAro, matAro, total);
    losas.receiveShadow = losas.castShadow = true;
    for (let i = 0; i < total; i++) {
      const p = lugar(i);
      losas.setMatrixAt(i, M.makeTranslation(p.x, 0, p.z));
      aros.setMatrixAt(i, M.makeTranslation(p.x, 0.012, p.z));
    }
    tablero.add(losas, aros, marca, bola);
    vasos = [];
    partida.inicio.forEach((v, casilla) => {
      if (v < 0) return;
      const grupo = new T.Group();
      const cuerpo = new T.Mesh(geoVaso, matVaso);
      cuerpo.castShadow = true;
      const piso = new T.Mesh(geoSom, matSom); piso.position.y = -0.022; piso.renderOrder = 1;
      grupo.add(piso, cuerpo, ...bandas.map(b => new T.Mesh(b, matBanda)));
      lugar(casilla, grupo.position);
      grupo.userData.casilla = casilla;
      vasos[v] = grupo;
      tablero.add(grupo);
    });
    bola.visible = marca.visible = false;
    const ciudad = CIUDADES[Math.floor((c.n - 1) / 3) % CIUDADES.length];
    esc.userData.fondo = new T.Color(ciudad.fondo);
    pintar(ciudad);
    apagar(0);
    encuadrar();
  }

  // Acerca la cámara todo lo posible sin que el tablero se salga, aunque gire.
  const V = new T.Vector3();
  let vista = null, paso = null;
  function mirar(s) {
    const d = paso ? paso.de : vista, m = (x, y) => x + (y - x) * s;
    cam.position.lerpVectors(d.p, vista.p, s); cam.lookAt(0, 0, 0);
    cam.setViewOffset(vista.w, vista.a, m(d.vx, vista.vx), m(d.vy, vista.vy), vista.w, vista.a);
    cam.updateMatrixWorld(); cam.userData.base = cam.position.clone();
  }
  function encuadrar() {
    const w = lienzo.clientWidth, a = lienzo.clientHeight;
    if (!w || !a) return;
    r.setSize(w, a, false);
    cam.aspect = w / a;
    const x = (cfg ? cfg.cols : 3) * PASO / 2, z = (cfg ? cfg.filas : 2) * PASO / 2;
    const puntos = [];
    for (const [px, pz] of [[x, z], [-x, z], [x, -z], [-x, -z]]) for (const y of [0, 0.95]) puntos.push([px, y, pz]);
    if (cfg && cfg.giros) { const d = Math.hypot(x, z) * 0.94; for (let k = 0; k < 8; k++) puntos.push([Math.cos(k * Math.PI / 4) * d, 0.4, Math.sin(k * Math.PI / 4) * d]); }
    // En el inicio, el panel tapa una parte: el tablero se encuadra en lo que queda a la vista.
    const f = document.body.dataset.fase, final = f.startsWith('final'), acostado = w > a && a < 521, panel = f === 'inicio' ? document.getElementById('p-inicio') : final ? document.getElementById('p-final') : null;
    const techo = final ? 178 : 60, alto = panel && !acostado ? Math.max(a - panel.offsetHeight - techo + 34, 120) : 0, topeX = panel && acostado ? 0.42 : 0.93, topeY = alto ? Math.min(0.5, alto / a) : 0.5;
    cam.clearViewOffset(); // si no, el encuadre anterior se suma a la cuenta
    let cerca = 4, lejos = alto ? 70 : 40;
    for (let i = 0; i < 18; i++) {
      const d = (cerca + lejos) / 2;
      cam.position.set(0, d * 0.8, d * 0.6);
      cam.lookAt(0, 0, 0);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const cabe = puntos.every(p => { V.set(...p).project(cam); return Math.abs(V.x) < topeX && Math.abs(V.y) < topeY; });
      if (cabe) lejos = d; else cerca = d;
    }
    // El tablero va un poco por debajo del centro: arriba está el marcador.
    const vx = panel && acostado ? w * 0.25 : 0, vy = alto ? a / 2 - (techo + alto / 2) : -a * 0.045, antes = vista;
    vista = { w, a, vx, vy, p: cam.position.clone() };
    // Al terminar, la cámara se aleja con calma en vez de saltar.
    paso = final && antes && !quieto && antes.w === w && antes.a === a ? { de: antes, t: 0 } : null;
    mirar(paso ? 0 : 1);
  }

  const oscuro = new T.Color(0x0a0820), cVaso = new T.Color(AZUL), cVasoN = new T.Color(0x3a34a0), cLosa = new T.Color(CREMA), cLosaN = new T.Color(0x8078c8), cPista = new T.Color(0xbfc2db), cPistaN = new T.Color(0x4a4a90);
  function apagar(t) {
    cielo.intensity = 1.5 - 1.2 * t;
    sol.intensity = 1.75 - 1.6 * t;
    matPista.color.copy(cPista).lerp(cPistaN, t);
    matVaso.color.copy(cVaso).lerp(cVasoN, t);
    matLosa.color.copy(cLosa).lerp(cLosaN, t);
    matBanda.emissiveIntensity = t * 0.95;
    if (esc.userData.fondo) { esc.background.copy(esc.userData.fondo).lerp(oscuro, t); esc.fog.color.copy(esc.background); }
  }

  const animar = reloj.animar;

  const A = new T.Vector3(), B = new T.Vector3();
  async function mover(movimientos, ms) {
    await animar(ms, t => {
      const s = suave(t);
      for (const m of movimientos) {
        lugar(m.de, A); lugar(m.a, B);
        const p = vasos[m.vaso].position.lerpVectors(A, B, s);
        if (m.cruce) { // cada uno se abre hacia su derecha y no se tocan
          const lado = Math.sin(Math.PI * s) * 0.4 / PASO;
          p.x += (B.z - A.z) * lado; p.z -= (B.x - A.x) * lado;
        }
      }
    });
    for (const m of movimientos) vasos[m.vaso].userData.casilla = m.a;
  }
  function girar(cuartos, ms) {
    const de = tablero.rotation.y, a = de + cuartos * Math.PI / 2;
    return animar(ms, t => { tablero.rotation.y = de + (a - de) * suave(t); });
  }
  function levantar(v, alto, ms, conBola) {
    const vaso = vasos[v], de = vaso.position.y, a = 0.04 + alto;
    if (conBola) {
      bola.position.set(vaso.position.x, 0.25, vaso.position.z);
      marca.position.set(vaso.position.x, 0.016, vaso.position.z);
      bola.visible = marca.visible = true;
    }
    return animar(ms, t => {
      const s = alto ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : t * t;
      vaso.position.y = de + (a - de) * s;
      vaso.rotation.z = alto ? 0.16 * s : 0.16 * (1 - s) * (de > 0.1 ? 1 : 0);
      if (!alto && t === 1) bola.visible = marca.visible = false;
    });
  }

  // --- Confeti ---
  const N = 90, geoPapel = new T.PlaneGeometry(0.11, 0.16);
  const papel = new T.InstancedMesh(geoPapel, new T.MeshBasicMaterial({ side: T.DoubleSide }), N);
  papel.frustumCulled = false; papel.visible = false; esc.add(papel);
  const tonos = [NARANJA, 0xffcf3f, 0xffffff, 0x3fc4bd, AZUL].map(x => new T.Color(x));
  for (let i = 0; i < N; i++) papel.setColorAt(i, tonos[i % 5]);
  const Q = new T.Quaternion(), E = new T.Euler(), UNO = new T.Vector3(1, 1, 1), P = new T.Vector3();
  function confeti(v) {
    if (quieto) return;
    const o = vasos[v].getWorldPosition(new T.Vector3());
    const pz = Array.from({ length: N }, () => { const a = Math.random() * 6.283, f = 0.8 + Math.random() * 2.2; return [Math.cos(a) * f, 3.5 + Math.random() * 4, Math.sin(a) * f, Math.random() * 9]; });
    papel.visible = true;
    animar(1900, t => {
      const s = t * 1.9;
      pz.forEach((d, i) => { P.set(o.x + d[0] * s, 0.6 + d[1] * s - 4.4 * s * s, o.z + d[2] * s); Q.setFromEuler(E.set(d[3] + s * 7, d[3] * 2 + s * 5, 0)); papel.setMatrixAt(i, M.compose(P, Q, UNO)); });
      papel.instanceMatrix.needsUpdate = true;
      if (t === 1) papel.visible = false;
    });
  }

  // Vasos ordenados como se leen en pantalla, con su punto en píxeles.
  function enPantalla() {
    cam.position.copy(cam.userData.base); cam.updateMatrixWorld(); tablero.updateMatrixWorld(true);
    return vasos.map((g, vaso) => {
      const p = g.getWorldPosition(new T.Vector3()), fila = Math.round(p.z / PASO * 2), x = p.x;
      p.y += 0.5; p.project(cam);
      return { vaso, fila, x, px: (p.x + 1) / 2 * lienzo.clientWidth, py: (1 - p.y) / 2 * lienzo.clientHeight };
    }).sort((a, b) => a.fila - b.fila || a.x - b.x);
  }

  // --- Bucle ---
  let hora = 0, avance = 0, lentos = 0, cuadros = 0;
  reloj.cadaCuadro((dt, real) => {
    // Si el teléfono no llega, baja la resolución antes que la fluidez.
    if (real < 400 && ++cuadros > 40) {
      lentos = lentos * 0.95 + real * 0.05;
      if (lentos > 27 && pixeles > 1) { pixeles = Math.max(1, pixeles - 0.5); r.setPixelRatio(pixeles); encuadrar(); cuadros = lentos = 0; }
    }
    if (!quieto) { hora += dt / 1000; avance += dt / 1000 * 2.6; }
    curva = 0.014 * Math.cos(hora * 0.22) + 0.004;
    doblarPista();
    rayas.offset.y = avance / 4 % 1;
    datos.forEach((d, i) => {
      const z = ((d.z + avance) % LARGO_C) - 43;
      M.makeTranslation(curvaX(z) + d.x, curvaY(z) + d.y + Math.sin(hora + d.f) * 0.12, z);
      cubos.setMatrixAt(i, M);
    });
    cubos.instanceMatrix.needsUpdate = true;
    if (paso) { paso.t = Math.min(1, paso.t + Math.min(real, 50) / 520); mirar(suave(paso.t)); alCambiar?.(); if (paso.t === 1) paso = null; }
    r.render(esc, cam);
  });
  const ojo = new ResizeObserver(() => { encuadrar(); alCambiar?.(); });
  ojo.observe(lienzo); ojo.observe(document.getElementById('p-final'));

  function destruir() {
    ojo.disconnect();
    esc.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); });
    [geoVaso, geoLosa, geoAro, ...bandas, matVaso, matBanda, matLosa, matAro].forEach(x => x.dispose());
    r.dispose(); r.forceContextLoss();
  }
  return { armar, mover, girar, levantar, apagar, confeti, enPantalla, destruir };
}
