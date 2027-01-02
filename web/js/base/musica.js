// Una canción por mundo, en bucle sin corte. Se hacen con herramientas/musica.py. Empieza con el primer toque, porque los teléfonos no dejan sonar antes.
const DURA = {"menu": 40.0, "mapache": 38.4, "pinguinos": 32.0, "bolita": 34.285714, "ene": 41.73913, "baldosas": 41.73913, "autos": 31.47541, "cartas": 40.0, "agua": 36.923077, "volcan": 31.47541}, ANTES = .25, NIVEL = .15; // cada archivo trae medio segundo de más a cada lado
let ctx = null, salida = null, pedida = '', suena = null, activa = true, baja = 1, turno = 0;
const guardadas = new Map();
export const temas = Object.keys(DURA);
export const encendida = v => { activa = v; if (!v) callar(); else if (pedida) { const p = pedida; pedida = ''; poner(p); } };
export function abrir(c) { // recibe el mismo motor de audio de los efectos
  if (!c || ctx) return; ctx = c; salida = ctx.createGain(); salida.gain.value = 0; salida.connect(ctx.destination); volumen(); if (pedida) { const p = pedida; pedida = ''; poner(p); }
}
function volumen(seg = .4) { if (salida) { const t = ctx.currentTime; salida.gain.cancelScheduledValues(t); salida.gain.setTargetAtTime(document.hidden ? 0 : NIVEL * baja, t, seg / 3); } }
export const bajar = v => { baja = v; volumen(); }; // en pausa o mientras algo importante suena
document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); volumen(); });
function callar(seg = .5) { if (!suena) return; const { f, g } = suena, t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, seg / 3); f.stop(t + seg * 1.6); suena = null; }
async function traer(n) {
  if (!guardadas.has(n)) { if (guardadas.size > 2) guardadas.delete([...guardadas.keys()].find(k => k !== 'menu') ); guardadas.set(n, fetch(`musica/${n}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).catch(e => { guardadas.delete(n); throw e; })); }
  return guardadas.get(n);
}
export async function poner(n) {
  if (!DURA[n] || n === pedida && (suena || !ctx)) return;
  pedida = n; if (!ctx || !activa) return;
  const yo = ++turno;
  try {
    const b = await traer(n); if (yo !== turno || !activa) return;
    callar(); const f = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime;
    f.buffer = b; f.loop = true; f.loopStart = ANTES; f.loopEnd = ANTES + DURA[n]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .7); f.connect(g).connect(salida); f.start(t, ANTES + .25); suena = { f, g, n };
  } catch { if (yo === turno) pedida = ''; }
}
export const estado = () => ({ pedida, suena: suena?.n || null, activa, ctx: ctx?.state || null });
